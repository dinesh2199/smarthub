/**
 * Workspace definitions & client-side scripts for 10 New PDF & Document Tools
 */

const PDF_HEAD = `
  <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/pdf-lib/dist/pdf-lib.min.js"></script>
`;

function makePdfOverlayTool(opts) {
  return {
    extraHead: PDF_HEAD,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="${opts.prefix}-drop">
            <input type="file" id="${opts.prefix}-file" accept="application/pdf">
            <div class="dropzone-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
            <div class="dropzone-title">${opts.dropTitle}</div>
            <div class="dropzone-subtitle">${opts.dropSub}</div>
          </div>

          <div id="${opts.prefix}-controls" style="display:none; margin-top:1.25rem;">
            <div class="form-row" style="align-items:center;">
              <div class="form-group" style="margin-bottom:0.75rem;">
                <label class="form-label">Page (<span id="${opts.prefix}-page-info">1 / 1</span>)</label>
                <div style="display:flex; gap:0.4rem;">
                  <button type="button" class="btn btn-sm btn-secondary" id="${opts.prefix}-prev">← Prev</button>
                  <button type="button" class="btn btn-sm btn-secondary" id="${opts.prefix}-next">Next →</button>
                </div>
              </div>
              <div class="form-group" style="margin-bottom:0.75rem;">
                <label class="form-label">Action Mode</label>
                <select class="form-control" id="${opts.prefix}-mode">${opts.modesHtml}</select>
              </div>
            </div>
            ${opts.extraHtml}
            <div style="display:flex; gap:0.5rem; margin-top:0.75rem;">
              <button type="button" class="btn btn-secondary" id="${opts.prefix}-undo" style="flex:1;">Undo Last</button>
              <button type="button" class="btn btn-primary" id="${opts.prefix}-save" style="flex:2;">⬇ Save &amp; Download PDF</button>
            </div>
          </div>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;">
            <div class="result-header"><span class="result-title">${opts.title} Preview</span><span class="badge badge-primary" id="${opts.prefix}-badge">Upload PDF</span></div>
            <canvas id="${opts.prefix}-canvas" style="max-width:100%; border:1px solid var(--border-color); border-radius:8px; cursor:crosshair; touch-action:none; display:none; margin:0 auto;"></canvas>
            <div id="${opts.prefix}-ph" style="padding:3rem 1rem; color:var(--text-muted);">Upload a PDF file to view pages and click/drag on the page to edit.</div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.prefix}';
        if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        var fileEl = document.getElementById(p + '-file');
        var canvas = document.getElementById(p + '-canvas');
        var ctx = canvas.getContext('2d');
        var pdfBytes = null, pdfDoc = null, curPage = 1, totalPages = 1;
        var baseSnap = null;
        var ops = []; // { page, type, x, y, w, h, text, color, size, dataUrl }
        var sigCanvasEl = document.getElementById(p + '-sig-pad');
        var sigDataUrl = null;

        document.getElementById(p + '-drop').addEventListener('click', function(){ fileEl.click(); });
        fileEl.addEventListener('change', function(e) {
          if (!e.target.files.length) return;
          var r = new FileReader();
          r.onload = function(ev) {
            pdfBytes = new Uint8Array(ev.target.result);
            ops = []; curPage = 1;
            pdfjsLib.getDocument({ data: pdfBytes.slice() }).promise.then(function(doc) {
              pdfDoc = doc; totalPages = doc.numPages;
              document.getElementById(p + '-controls').style.display = 'block';
              document.getElementById(p + '-ph').style.display = 'none';
              canvas.style.display = 'block';
              document.getElementById(p + '-badge').textContent = totalPages + ' Page(s)';
              renderPage();
            });
          };
          r.readAsArrayBuffer(e.target.files[0]);
        });

        function renderPage() {
          if (!pdfDoc) return;
          document.getElementById(p + '-page-info').textContent = curPage + ' / ' + totalPages;
          pdfDoc.getPage(curPage).then(function(page) {
            var vp = page.getViewport({ scale: 1.5 });
            canvas.width = vp.width; canvas.height = vp.height;
            page.render({ canvasContext: ctx, viewport: vp }).promise.then(function() {
              baseSnap = ctx.getImageData(0, 0, canvas.width, canvas.height);
              redrawOps();
            });
          });
        }

        function redrawOps() {
          if (!baseSnap) return;
          ctx.putImageData(baseSnap, 0, 0);
          ops.filter(function(o){ return o.page === curPage; }).forEach(function(o) {
            if (o.type === 'whiteout' || o.type === 'rect') {
              ctx.fillStyle = o.color || '#ffffff';
              ctx.fillRect(o.x * canvas.width, o.y * canvas.height, o.w * canvas.width, o.h * canvas.height);
            } else if (o.type === 'text') {
              ctx.fillStyle = o.color || '#0f172a';
              ctx.font = 'bold ' + Math.round((o.size || 18) * 1.5) + 'px sans-serif';
              ctx.fillText(o.text, o.x * canvas.width, o.y * canvas.height);
            } else if (o.type === 'sig' && o.img) {
              ctx.drawImage(o.img, o.x * canvas.width, o.y * canvas.height, o.w * canvas.width, o.h * canvas.height);
            }
          });
        }

        if (sigCanvasEl) {
          var sctx = sigCanvasEl.getContext('2d');
          var sDrawing = false;
          function sPt(e) { var r = sigCanvasEl.getBoundingClientRect(); return { x: (e.clientX - r.left)*(sigCanvasEl.width/r.width), y: (e.clientY - r.top)*(sigCanvasEl.height/r.height) }; }
          sigCanvasEl.addEventListener('pointerdown', function(e) { sDrawing = true; var pt = sPt(e); sctx.strokeStyle = '#0f172a'; sctx.lineWidth = 3; sctx.lineCap = 'round'; sctx.beginPath(); sctx.moveTo(pt.x, pt.y); sigCanvasEl.setPointerCapture(e.pointerId); });
          sigCanvasEl.addEventListener('pointermove', function(e) { if (!sDrawing) return; var pt = sPt(e); sctx.lineTo(pt.x, pt.y); sctx.stroke(); });
          sigCanvasEl.addEventListener('pointerup', function() { sDrawing = false; sigDataUrl = sigCanvasEl.toDataURL('image/png'); });
          var clrSig = document.getElementById(p + '-sig-clear');
          if (clrSig) clrSig.addEventListener('click', function(){ sctx.clearRect(0, 0, sigCanvasEl.width, sigCanvasEl.height); sigDataUrl = null; });
        }

        var dragStart = null;
        function cPt(e) { var r = canvas.getBoundingClientRect(); return { x: Math.max(0, Math.min(1, (e.clientX - r.left)/r.width)), y: Math.max(0, Math.min(1, (e.clientY - r.top)/r.height)) }; }
        canvas.addEventListener('pointerdown', function(e) {
          if (!pdfDoc) return;
          var pt = cPt(e), mode = document.getElementById(p + '-mode').value;
          if (mode === 'text') {
            var txtEl = document.getElementById(p + '-text');
            var colEl = document.getElementById(p + '-color');
            var szEl = document.getElementById(p + '-size');
            var txt = (txtEl && txtEl.value.trim()) || 'Sample Text';
            ops.push({ page: curPage, type: 'text', x: pt.x, y: pt.y, text: txt, color: colEl ? colEl.value : '#0f172a', size: szEl ? parseInt(szEl.value,10) : 18 });
            redrawOps();
          } else if (mode === 'sig') {
            if (!sigDataUrl) { showToast('Please draw your signature in the pad first!', 'error'); return; }
            var im = new Image();
            im.onload = function() {
              ops.push({ page: curPage, type: 'sig', x: Math.max(0, pt.x - 0.12), y: Math.max(0, pt.y - 0.05), w: 0.24, h: 0.1, dataUrl: sigDataUrl, img: im });
              redrawOps();
            };
            im.src = sigDataUrl;
          } else {
            dragStart = pt;
            canvas.setPointerCapture(e.pointerId);
          }
        });
        canvas.addEventListener('pointerup', function(e) {
          if (!dragStart) return;
          var pt = cPt(e);
          var x = Math.min(dragStart.x, pt.x), y = Math.min(dragStart.y, pt.y);
          var w = Math.max(0.03, Math.abs(pt.x - dragStart.x)), h = Math.max(0.02, Math.abs(pt.y - dragStart.y));
          var colEl = document.getElementById(p + '-color');
          ops.push({ page: curPage, type: 'whiteout', x: x, y: y, w: w, h: h, color: document.getElementById(p + '-mode').value === 'whiteout' ? '#ffffff' : (colEl ? colEl.value : '#ffffff') });
          dragStart = null;
          redrawOps();
        });

        document.getElementById(p + '-prev').addEventListener('click', function(){ if (curPage > 1) { curPage--; renderPage(); } });
        document.getElementById(p + '-next').addEventListener('click', function(){ if (curPage < totalPages) { curPage++; renderPage(); } });
        document.getElementById(p + '-undo').addEventListener('click', function(){ ops.pop(); redrawOps(); });

        document.getElementById(p + '-save').addEventListener('click', async function() {
          if (!pdfBytes) return;
          var pdf = await PDFLib.PDFDocument.load(pdfBytes);
          var font = await pdf.embedFont(PDFLib.StandardFonts.HelveticaBold);
          var pages = pdf.getPages();
          for (var i = 0; i < ops.length; i++) {
            var o = ops[i], pg = pages[o.page - 1];
            if (!pg) continue;
            var sz = pg.getSize();
            if (o.type === 'whiteout' || o.type === 'rect') {
              var hex = (o.color || '#ffffff').replace('#','');
              var cr = parseInt(hex.slice(0,2),16)/255, cg = parseInt(hex.slice(2,4),16)/255, cb = parseInt(hex.slice(4,6),16)/255;
              pg.drawRectangle({ x: o.x*sz.width, y: sz.height - (o.y + o.h)*sz.height, width: o.w*sz.width, height: o.h*sz.height, color: PDFLib.rgb(cr, cg, cb) });
            } else if (o.type === 'text') {
              var hexT = (o.color || '#0f172a').replace('#','');
              var tr = parseInt(hexT.slice(0,2),16)/255, tg = parseInt(hexT.slice(2,4),16)/255, tb = parseInt(hexT.slice(4,6),16)/255;
              pg.drawText(o.text, { x: o.x*sz.width, y: sz.height - o.y*sz.height, size: o.size || 18, font: font, color: PDFLib.rgb(tr, tg, tb) });
            } else if (o.type === 'sig' && o.dataUrl) {
              var pngImg = await pdf.embedPng(o.dataUrl);
              pg.drawImage(pngImg, { x: o.x*sz.width, y: sz.height - (o.y + o.h)*sz.height, width: o.w*sz.width, height: o.h*sz.height });
            }
          }
          var outBytes = await pdf.save();
          var blob = new Blob([outBytes], { type: 'application/pdf' });
          var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'smarthub-' + p + '.pdf'; a.click();
          showToast('PDF saved successfully! 📄', 'success');
        });
      })();
    `
  };
}

module.exports = {
  // 1. PDF Editor
  "pdf-editor": makePdfOverlayTool({
    prefix: 'ped', title: 'PDF Editor', dropTitle: 'Upload PDF to Edit', dropSub: 'Add text, whiteout, or draw signature on any page',
    modesHtml: `<option value="text">Add Text (Click page)</option><option value="whiteout">Whiteout Eraser (Drag box)</option><option value="sig">Add Signature (Click page)</option>`,
    extraHtml: `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Text to Add</label><input type="text" class="form-control" id="ped-text" value="Approved"></div>
        <div class="form-group"><label class="form-label">Size &amp; Color</label><div style="display:flex;gap:0.4rem;"><input type="number" class="form-control" id="ped-size" value="18" min="8" max="60"><input type="color" id="ped-color" value="#0f172a" style="width:44px;height:40px;border:none;"></div></div>
      </div>
      <div class="form-group"><label class="form-label">Signature Pad (for Signature mode)</label><canvas id="ped-sig-pad" width="360" height="110" style="width:100%;background:#fff;border:1px solid var(--border-color);border-radius:8px;touch-action:none;"></canvas><button type="button" class="btn btn-sm btn-secondary" id="ped-sig-clear" style="margin-top:0.35rem;">Clear Signature</button></div>
    `
  }),

  // 2. Sign PDF
  "sign-pdf": makePdfOverlayTool({
    prefix: 'spdf', title: 'Sign PDF', dropTitle: 'Upload PDF to Sign', dropSub: 'Draw your handwritten signature and click page to place it',
    modesHtml: `<option value="sig">Place Signature (Click page)</option><option value="text">Add Date / Name Text</option>`,
    extraHtml: `
      <div class="form-group"><label class="form-label">Draw Your Signature Here</label><canvas id="spdf-sig-pad" width="360" height="130" style="width:100%;background:#fff;border:2px solid var(--primary);border-radius:8px;touch-action:none;"></canvas><button type="button" class="btn btn-sm btn-secondary" id="spdf-sig-clear" style="margin-top:0.35rem;">Clear Pad</button></div>
      <div class="form-group"><label class="form-label">Optional Text (Date / Full Name)</label><input type="text" class="form-control" id="spdf-text" value="${new Date().toLocaleDateString()}"></div>
    `
  }),

  // 3. Whiteout PDF
  "whiteout-pdf": makePdfOverlayTool({
    prefix: 'wpdf', title: 'Whiteout PDF', dropTitle: 'Upload PDF to Whiteout / Redact', dropSub: 'Drag white boxes over text or numbers to cover them',
    modesHtml: `<option value="whiteout">Whiteout Box (Drag on page)</option><option value="rect">Colored Cover Box (Drag on page)</option>`,
    extraHtml: `<div class="form-group"><label class="form-label">Cover Color (if Colored mode)</label><input type="color" class="form-control" id="wpdf-color" value="#ffffff" style="height:42px;"></div>`
  }),

  // 4. Add Text to PDF
  "add-text-to-pdf": makePdfOverlayTool({
    prefix: 'atpdf', title: 'Add Text to PDF', dropTitle: 'Upload PDF to Type Text On', dropSub: 'Enter text below and click anywhere on a PDF page to place it',
    modesHtml: `<option value="text">Click Page to Place Text</option>`,
    extraHtml: `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Text Content</label><input type="text" class="form-control" id="atpdf-text" value="Your Text Here"></div>
        <div class="form-group"><label class="form-label">Font Size &amp; Color</label><div style="display:flex;gap:0.4rem;"><input type="number" class="form-control" id="atpdf-size" value="18" min="8" max="72"><input type="color" id="atpdf-color" value="#1e3a8a" style="width:44px;height:40px;border:none;"></div></div>
      </div>
    `
  }),

  // 5. Fill PDF Form
  "fill-pdf-form": {
    extraHead: `<script src="https://cdn.jsdelivr.net/npm/pdf-lib/dist/pdf-lib.min.js"></script>`,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="fpf-drop"><input type="file" id="fpf-file" accept="application/pdf"><div class="dropzone-title">Upload Fillable PDF Form</div><div class="dropzone-subtitle">Auto-detects AcroForm text fields &amp; checkboxes locally</div></div>
          <button type="button" class="btn btn-primary" id="fpf-save" style="width:100%; margin-top:1rem;" disabled>⬇ Save Filled PDF</button>
        </div>
        <div class="workspace-col">
          <div class="result-box"><div class="result-header"><span class="result-title">Detected Form Fields</span><span class="badge badge-primary" id="fpf-count">0 Fields</span></div><div id="fpf-fields" style="display:flex; flex-direction:column; gap:0.75rem; max-height:400px; overflow-y:auto;"><p style="color:var(--text-muted);">Upload a fillable PDF to inspect and edit its form fields.</p></div></div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('fpf-file'), pdfBytes = null, pdfDoc = null, fieldList = [];
        document.getElementById('fpf-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', async function(e) {
          if (!e.target.files.length) return;
          var r = new FileReader();
          r.onload = async function(ev) {
            pdfBytes = new Uint8Array(ev.target.result);
            pdfDoc = await PDFLib.PDFDocument.load(pdfBytes);
            var form = pdfDoc.getForm();
            fieldList = form.getFields();
            var wrap = document.getElementById('fpf-fields');
            wrap.innerHTML = '';
            document.getElementById('fpf-count').textContent = fieldList.length + ' Fields';
            if (!fieldList.length) {
              wrap.innerHTML = '<p style="color:var(--text-muted);">No fillable AcroForm fields found in this flat PDF. Use <strong>Add Text to PDF</strong> to type on flat PDFs!</p>';
            } else {
              fieldList.forEach(function(f, idx) {
                var name = f.getName(), row = document.createElement('div');
                row.className = 'form-group'; row.style.marginBottom = '0.5rem';
                var isCheck = f.constructor.name.indexOf('CheckBox') !== -1;
                row.innerHTML = '<label class="form-label">' + name + '</label>' +
                  (isCheck ? '<input type="checkbox" id="fpf-v-' + idx + '" ' + (f.isChecked && f.isChecked() ? 'checked' : '') + '>' :
                  '<input type="text" class="form-control" id="fpf-v-' + idx + '" value="' + ((f.getText && f.getText()) || '') + '">');
                wrap.appendChild(row);
              });
            }
            document.getElementById('fpf-save').disabled = false;
          };
          r.readAsArrayBuffer(e.target.files[0]);
        });
        document.getElementById('fpf-save').addEventListener('click', async function() {
          if (!pdfDoc) return;
          fieldList.forEach(function(f, idx) {
            var el = document.getElementById('fpf-v-' + idx);
            if (!el) return;
            try {
              if (el.type === 'checkbox') { el.checked ? f.check() : f.uncheck(); }
              else if (f.setText) { f.setText(el.value); }
            } catch (err) {}
          });
          var bytes = await pdfDoc.save();
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
          a.download = 'filled-form.pdf'; a.click();
          showToast('Filled PDF saved!', 'success');
        });
      })();
    `
  },

  // 6. Scanned PDF Converter
  "scanned-pdf-converter": {
    extraHead: PDF_HEAD,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="spc-drop"><input type="file" id="spc-file" accept="application/pdf"><div class="dropzone-title">Upload Clean PDF to Make It Look Scanned</div><div class="dropzone-subtitle">Adds realistic scanner grain, slight paper tilt &amp; ink contrast</div></div>
          <div class="form-row" style="margin-top:1rem;">
            <div class="form-group"><label class="form-label">Color Mode</label><select class="form-control" id="spc-color"><option value="bw">Black &amp; White Scan</option><option value="color">Warm Paper Color Scan</option></select></div>
            <div class="form-group"><label class="form-label">Tilt Angle</label><input type="range" class="range-slider" id="spc-tilt" min="0" max="3" step="0.5" value="1"></div>
          </div>
          <button type="button" class="btn btn-primary" id="spc-run" style="width:100%;" disabled>🖨️ Convert to Scanned PDF</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="spc-preview" style="max-width:100%; border-radius:8px; display:none; margin:0 auto;"></canvas><div id="spc-info" style="color:var(--text-muted); padding:2rem;">Upload a PDF and click Convert to generate a realistic scanned PDF.</div></div></div>
      </div>
    `,
    script: `
      (function() {
        if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        var inp = document.getElementById('spc-file'), pdfBytes = null;
        document.getElementById('spc-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ pdfBytes = new Uint8Array(ev.target.result); document.getElementById('spc-run').disabled = false; document.getElementById('spc-info').textContent = 'PDF loaded. Ready to convert.'; };
          r.readAsArrayBuffer(e.target.files[0]);
        });
        document.getElementById('spc-run').addEventListener('click', async function() {
          if (!pdfBytes) return;
          var doc = await pdfjsLib.getDocument({ data: pdfBytes.slice() }).promise;
          var outPdf = await PDFLib.PDFDocument.create();
          var tilt = parseFloat(document.getElementById('spc-tilt').value) || 0;
          var bw = document.getElementById('spc-color').value === 'bw';
          var pv = document.getElementById('spc-preview');
          for (var i = 1; i <= doc.numPages; i++) {
            var page = await doc.getPage(i), vp = page.getViewport({ scale: 1.5 });
            var c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
            var cx = c.getContext('2d');
            await page.render({ canvasContext: cx, viewport: vp }).promise;
            var c2 = document.createElement('canvas'); c2.width = vp.width; c2.height = vp.height;
            var x2 = c2.getContext('2d');
            x2.fillStyle = '#f8f7f2'; x2.fillRect(0, 0, c2.width, c2.height);
            x2.save(); x2.translate(c2.width/2, c2.height/2); x2.rotate(((i%2===0?1:-1)*tilt)*Math.PI/180);
            x2.filter = bw ? 'grayscale(100%) contrast(1.35) brightness(1.04)' : 'contrast(1.15) sepia(12%)';
            x2.drawImage(c, -c2.width/2, -c2.height/2); x2.restore();
            if (i === 1) { pv.width = c2.width; pv.height = c2.height; pv.getContext('2d').drawImage(c2, 0, 0); pv.style.display = 'block'; }
            var jpg = await outPdf.embedJpg(c2.toDataURL('image/jpeg', 0.85));
            var pg = outPdf.addPage([vp.width, vp.height]);
            pg.drawImage(jpg, { x: 0, y: 0, width: vp.width, height: vp.height });
          }
          var bytes = await outPdf.save();
          var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = 'scanned-document.pdf'; a.click();
          showToast('Scanned PDF downloaded!', 'success');
        });
      })();
    `
  },

  // 7. Document Scanner
  "document-scanner": {
    extraHead: `<script src="https://cdn.jsdelivr.net/npm/pdf-lib/dist/pdf-lib.min.js"></script>`,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="dsc-drop"><input type="file" id="dsc-file" accept="image/*" multiple><div class="dropzone-title">Upload Document Photos to Scan</div><div class="dropzone-subtitle">Enhance clarity, remove shadows &amp; export crisp PNG or PDF</div></div>
          <div class="form-row" style="margin-top:1rem;">
            <div class="form-group"><label class="form-label">Scan Filter</label><select class="form-control" id="dsc-mode"><option value="magic">Magic Color Scan</option><option value="bw">Crisp B&amp;W Document</option><option value="orig">Original Enhanced</option></select></div>
            <div class="form-group"><label class="form-label">Contrast: <span id="dsc-c-v">145%</span></label><input type="range" class="range-slider" id="dsc-c" min="100" max="220" value="145"></div>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-secondary" id="dsc-dl-png" style="flex:1;" disabled>Download PNG</button>
            <button type="button" class="btn btn-primary" id="dsc-dl-pdf" style="flex:1;" disabled>⬇ Export Scanned PDF</button>
          </div>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="dsc-canvas" style="max-width:100%; max-height:460px; border-radius:8px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('dsc-file'), canvas = document.getElementById('dsc-canvas'), ctx = canvas.getContext('2d'), imgs = [];
        document.getElementById('dsc-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e){
          imgs = [];
          Array.prototype.slice.call(e.target.files).forEach(function(f){
            var r = new FileReader(); r.onload = function(ev){
              var im = new Image(); im.onload = function(){ imgs.push(im); document.getElementById('dsc-dl-png').disabled = false; document.getElementById('dsc-dl-pdf').disabled = false; renderFirst(); };
              im.src = ev.target.result;
            }; r.readAsDataURL(f);
          });
        });
        function renderImg(im, targetC) {
          targetC.width = im.naturalWidth; targetC.height = im.naturalHeight;
          var cx = targetC.getContext('2d'), cVal = document.getElementById('dsc-c').value, mode = document.getElementById('dsc-mode').value;
          cx.filter = mode === 'bw' ? ('grayscale(100%) contrast(' + cVal + '%) brightness(112%)') : (mode === 'magic' ? ('contrast(' + cVal + '%) saturate(125%) brightness(108%)') : ('contrast(' + cVal + '%)'));
          cx.drawImage(im, 0, 0); cx.filter = 'none';
        }
        function renderFirst() { document.getElementById('dsc-c-v').textContent = document.getElementById('dsc-c').value + '%'; if (imgs[0]) renderImg(imgs[0], canvas); }
        document.getElementById('dsc-mode').addEventListener('change', renderFirst);
        document.getElementById('dsc-c').addEventListener('input', renderFirst);
        document.getElementById('dsc-dl-png').addEventListener('click', function(){ var a = document.createElement('a'); a.download = 'scanned-doc.png'; a.href = canvas.toDataURL('image/png'); a.click(); });
        document.getElementById('dsc-dl-pdf').addEventListener('click', async function(){
          var pdf = await PDFLib.PDFDocument.create();
          for (var i = 0; i < imgs.length; i++) {
            var tc = document.createElement('canvas'); renderImg(imgs[i], tc);
            var jpg = await pdf.embedJpg(tc.toDataURL('image/jpeg', 0.92));
            var pg = pdf.addPage([tc.width, tc.height]); pg.drawImage(jpg, { x: 0, y: 0, width: tc.width, height: tc.height });
          }
          var bytes = await pdf.save();
          var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = 'scanned-documents.pdf'; a.click();
        });
      })();
    `
  },

  // 8. PDF Booklet Maker
  "pdf-booklet-maker": {
    extraHead: `<script src="https://cdn.jsdelivr.net/npm/pdf-lib/dist/pdf-lib.min.js"></script>`,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="pbm-drop"><input type="file" id="pbm-file" accept="application/pdf"><div class="dropzone-title">Upload PDF to Impose as Printable Booklet</div><div class="dropzone-subtitle">Reorders pages (N,1 / 2,N-1...) 2-up on Landscape sheets</div></div>
          <button type="button" class="btn btn-primary" id="pbm-run" style="width:100%; margin-top:1rem;" disabled>📖 Create Saddle-Stitch Booklet PDF</button>
        </div>
        <div class="workspace-col"><div class="result-box"><div class="result-header"><span class="result-title">Booklet Summary</span></div><div id="pbm-info" style="color:var(--text-muted);">Upload any PDF to arrange pages for double-sided folded booklet printing.</div></div></div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('pbm-file'), pdfBytes = null;
        document.getElementById('pbm-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ pdfBytes = new Uint8Array(ev.target.result); document.getElementById('pbm-run').disabled = false; document.getElementById('pbm-info').textContent = 'Ready to generate booklet layout.'; };
          r.readAsArrayBuffer(e.target.files[0]);
        });
        document.getElementById('pbm-run').addEventListener('click', async function() {
          var src = await PDFLib.PDFDocument.load(pdfBytes);
          var n = src.getPageCount(), padded = Math.ceil(n / 4) * 4;
          var out = await PDFLib.PDFDocument.create();
          var sheetW = 842, sheetH = 595; // A4 Landscape
          var embedded = await out.embedPages(src.getPages());
          for (var s = 0; s < padded / 2; s++) {
            var leftIdx = (s % 2 === 0) ? (padded - 1 - s) : s;
            var rightIdx = (s % 2 === 0) ? s : (padded - 1 - s);
            var pg = out.addPage([sheetW, sheetH]);
            if (leftIdx < n) { var eL = embedded[leftIdx]; var scL = Math.min((sheetW/2)/eL.width, sheetH/eL.height); pg.drawPage(eL, { x: (sheetW/2 - eL.width*scL)/2, y: (sheetH - eL.height*scL)/2, width: eL.width*scL, height: eL.height*scL }); }
            if (rightIdx < n) { var eR = embedded[rightIdx]; var scR = Math.min((sheetW/2)/eR.width, sheetH/eR.height); pg.drawPage(eR, { x: sheetW/2 + (sheetW/2 - eR.width*scR)/2, y: (sheetH - eR.height*scR)/2, width: eR.width*scR, height: eR.height*scR }); }
          }
          var bytes = await out.save();
          document.getElementById('pbm-info').innerHTML = '<strong>Booklet Created!</strong><br>Original pages: ' + n + ' → Booklet sheets: ' + (padded/2) + ' landscape pages.';
          var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = 'smarthub-booklet.pdf'; a.click();
        });
      })();
    `
  },

  // 9. Comic Reader
  "comic-reader": {
    extraHead: `<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>`,
    renderWorkspace: () => `
      <div style="display:flex; flex-direction:column; gap:1rem;">
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center; justify-content:space-between;">
          <label class="btn btn-primary" style="cursor:pointer;">📚 Open .CBZ / .ZIP / Images<input type="file" id="cr-file" accept=".cbz,.zip,image/*" multiple style="display:none;"></label>
          <div style="display:flex; gap:0.4rem; align-items:center;">
            <button type="button" class="btn btn-sm btn-secondary" id="cr-prev">← Prev</button>
            <span id="cr-page" style="font-weight:700; font-size:0.88rem;">0 / 0</span>
            <button type="button" class="btn btn-sm btn-secondary" id="cr-next">Next →</button>
            <select class="form-control" id="cr-mode" style="width:auto; padding:0.35rem 0.6rem; font-size:0.82rem;"><option value="single">Single Page</option><option value="webtoon">Vertical Strip</option></select>
          </div>
        </div>
        <div id="cr-stage" style="background:#0f172a; min-height:420px; border-radius:12px; padding:1rem; text-align:center; overflow:auto; max-height:700px;">
          <p style="color:#94a3b8; padding:4rem 1rem;">Upload a .CBZ comic archive or multiple image pages to read seamlessly in your browser.</p>
        </div>
      </div>
    `,
    script: `
      (function() {
        var pages = [], idx = 0, stage = document.getElementById('cr-stage');
        document.getElementById('cr-file').addEventListener('change', async function(e) {
          pages = []; idx = 0;
          var files = Array.prototype.slice.call(e.target.files);
          if (!files.length) return;
          if (files.length === 1 && /\\.(cbz|zip)$/i.test(files[0].name)) {
            var zip = await JSZip.loadAsync(files[0]);
            var names = Object.keys(zip.files).filter(function(n){ return !zip.files[n].dir && /\\.(jpg|jpeg|png|webp|gif)$/i.test(n); }).sort(function(a,b){ return a.localeCompare(b, undefined, { numeric: true }); });
            for (var i = 0; i < names.length; i++) {
              var b = await zip.files[names[i]].async('blob');
              pages.push(URL.createObjectURL(b));
            }
          } else {
            files.sort(function(a,b){ return a.name.localeCompare(b.name, undefined, { numeric: true }); }).forEach(function(f){ pages.push(URL.createObjectURL(f)); });
          }
          render();
        });
        function render() {
          document.getElementById('cr-page').textContent = pages.length ? ((idx+1) + ' / ' + pages.length) : '0 / 0';
          if (!pages.length) return;
          var mode = document.getElementById('cr-mode').value;
          stage.innerHTML = '';
          if (mode === 'webtoon') {
            pages.forEach(function(u){ var im = document.createElement('img'); im.src = u; im.style.cssText = 'max-width:820px;width:100%;margin:0 auto 0.5rem;'; stage.appendChild(im); });
          } else {
            var im = document.createElement('img'); im.src = pages[idx]; im.style.cssText = 'max-height:660px;max-width:100%;margin:0 auto;border-radius:6px;'; stage.appendChild(im);
          }
        }
        document.getElementById('cr-prev').addEventListener('click', function(){ if (idx > 0) { idx--; render(); } });
        document.getElementById('cr-next').addEventListener('click', function(){ if (idx < pages.length - 1) { idx++; render(); } });
        document.getElementById('cr-mode').addEventListener('change', render);
      })();
    `
  },

  // 10. CBZ to PDF Converter
  "cbz-to-pdf": {
    extraHead: `<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script><script src="https://cdn.jsdelivr.net/npm/pdf-lib/dist/pdf-lib.min.js"></script>`,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="c2p-drop"><input type="file" id="c2p-file" accept=".cbz,.zip"><div class="dropzone-title">Upload .CBZ Comic Archive</div><div class="dropzone-subtitle">Unpacks comic pages and compiles a clean PDF</div></div>
          <button type="button" class="btn btn-primary" id="c2p-run" style="width:100%; margin-top:1rem;" disabled>⬇ Convert CBZ to PDF</button>
        </div>
        <div class="workspace-col"><div class="result-box"><div class="result-header"><span class="result-title">Conversion Status</span></div><div id="c2p-info" style="color:var(--text-muted);">Select a .CBZ file to convert all comic pages into a portable PDF.</div></div></div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('c2p-file'), fileObj = null;
        document.getElementById('c2p-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          fileObj = e.target.files[0];
          document.getElementById('c2p-run').disabled = false;
          document.getElementById('c2p-info').textContent = 'Loaded: ' + fileObj.name;
        });
        document.getElementById('c2p-run').addEventListener('click', async function() {
          if (!fileObj) return;
          document.getElementById('c2p-info').textContent = 'Extracting and compiling PDF...';
          var zip = await JSZip.loadAsync(fileObj);
          var names = Object.keys(zip.files).filter(function(n){ return !zip.files[n].dir && /\\.(jpg|jpeg|png|webp)$/i.test(n); }).sort(function(a,b){ return a.localeCompare(b, undefined, { numeric: true }); });
          var pdf = await PDFLib.PDFDocument.create();
          for (var i = 0; i < names.length; i++) {
            var blob = await zip.files[names[i]].async('blob');
            var url = URL.createObjectURL(blob);
            var im = await new Promise(function(res){ var x=new Image(); x.onload=function(){res(x);}; x.src=url; });
            var c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
            c.getContext('2d').drawImage(im, 0, 0);
            var jpg = await pdf.embedJpg(c.toDataURL('image/jpeg', 0.92));
            var pg = pdf.addPage([c.width, c.height]); pg.drawImage(jpg, { x: 0, y: 0, width: c.width, height: c.height });
            URL.revokeObjectURL(url);
          }
          var bytes = await pdf.save();
          document.getElementById('c2p-info').innerHTML = '<strong>Done!</strong> Converted ' + names.length + ' comic pages to PDF.';
          var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = fileObj.name.replace(/\\.(cbz|zip)$/i, '') + '.pdf'; a.click();
        });
      })();
    `
  }
};
