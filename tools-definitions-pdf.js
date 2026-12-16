/**
 * Workspace definitions & client-side scripts for PDF Tools
 * Includes: pdf-to-jpg, jpg-to-pdf, merge-pdf, split-pdf, compress-pdf,
 * rotate-pdf, pdf-to-word, word-to-pdf, pdf-to-excel, excel-to-pdf, protect-pdf, unlock-pdf
 */

module.exports = {
  // 1. PDF to JPG Converter
  "pdf-to-jpg": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="p2j-dropzone">
            <input type="file" id="p2j-file" accept="application/pdf,.pdf">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18l4-4-4-4"/><line x1="8" y1="14" x2="16" y2="14"/></svg>
            </div>
            <div class="dropzone-title">Upload PDF File</div>
            <div class="dropzone-subtitle">Convert every page into high-res JPG photos (Max 100MB)</div>
          </div>

          <div id="p2j-file-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              <div>
                <div class="file-name" id="p2j-name">document.pdf</div>
                <div class="file-meta" id="p2j-pages">0 Pages</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-p2j-reset">Reset</button>
          </div>

          <div class="form-group" style="margin-top:1.5rem;">
            <label class="form-label" for="p2j-dpi">Render Resolution Quality</label>
            <select class="form-control" id="p2j-dpi">
              <option value="1.5">Standard HD (1.5x - Fast)</option>
              <option value="2.0" selected>High Resolution (2x - Recommended)</option>
              <option value="3.0">Ultra Crisp (3x - Best Details)</option>
            </select>
          </div>

          <button type="button" class="btn btn-primary" id="btn-p2j-convert" style="width:100%;" disabled>
            Extract &amp; Convert All Pages
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Converted Pages</span>
                <span class="badge badge-success" id="p2j-badge" style="display:none;">0 Pages Ready</span>
              </div>

              <div id="p2j-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload a PDF to render and extract every page as standalone JPG images.</p>
              </div>

              <div id="p2j-progress-box" style="display:none; text-align:center; padding:2rem 0;">
                <p style="font-weight:600; margin-bottom:0.5rem;" id="p2j-status-text">Rendering pages...</p>
                <div style="background:var(--border-color); height:8px; border-radius:4px; overflow:hidden;">
                  <div id="p2j-progress-bar" style="width:0%; height:100%; background:var(--primary); transition:width 0.2s;"></div>
                </div>
              </div>

              <div id="p2j-gallery" style="display:none; max-height:350px; overflow-y:auto; gap:1rem; flex-direction:column;"></div>
            </div>

            <div id="p2j-zip-download" style="display:none; margin-top:1.5rem;">
              <button type="button" class="btn btn-success" id="btn-download-all-zip" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download All Pages (ZIP)
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

        let currentPdfDoc = null;
        let convertedImages = [];
        let baseDocName = 'pdf-page';

        const fileInput = document.getElementById('p2j-file');
        const dropzone = document.getElementById('p2j-dropzone');
        const btnConvert = document.getElementById('btn-p2j-convert');
        const btnReset = document.getElementById('btn-p2j-reset');
        const gallery = document.getElementById('p2j-gallery');
        const btnZip = document.getElementById('btn-download-all-zip');

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) loadPdfFile(e.dataTransfer.files[0]);
        });

        fileInput.addEventListener('change', (e) => {
          if (e.target.files.length) loadPdfFile(e.target.files[0]);
        });

        async function loadPdfFile(file) {
          if (file.type !== 'application/pdf' && !/\\.pdf$/i.test(file.name)) {
            showToast('Please select a valid PDF file (.pdf).', 'error');
            return;
          }
          if (file.size > 100 * 1024 * 1024) {
            showToast('File is too large (>100MB). Please use a smaller PDF.', 'error');
            return;
          }
          baseDocName = file.name.replace(/\\.[^/.]+$/, '');
          document.getElementById('p2j-name').textContent = file.name;
          try {
            const arrayBuffer = await file.arrayBuffer();
            currentPdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            document.getElementById('p2j-pages').textContent = currentPdfDoc.numPages + ' Page(s) • ' + (file.size / 1024).toFixed(1) + ' KB';
            dropzone.style.display = 'none';
            document.getElementById('p2j-file-info').style.display = 'flex';
            btnConvert.disabled = false;
            showToast('PDF loaded (' + currentPdfDoc.numPages + ' pages). Click Convert!', 'info');
          } catch (err) {
            showToast('Could not open PDF. If it is password-protected, unlock it first.', 'error');
          }
        }

        btnReset.addEventListener('click', () => {
          currentPdfDoc = null;
          convertedImages = [];
          fileInput.value = '';
          dropzone.style.display = 'flex';
          document.getElementById('p2j-file-info').style.display = 'none';
          btnConvert.disabled = true;
          btnConvert.textContent = 'Extract & Convert All Pages';
          document.getElementById('p2j-placeholder').style.display = 'block';
          document.getElementById('p2j-progress-box').style.display = 'none';
          gallery.style.display = 'none';
          gallery.innerHTML = '';
          document.getElementById('p2j-zip-download').style.display = 'none';
          document.getElementById('p2j-badge').style.display = 'none';
        });

        btnConvert.addEventListener('click', async () => {
          if (!currentPdfDoc) return;
          convertedImages = [];
          gallery.innerHTML = '';
          gallery.style.display = 'none';
          document.getElementById('p2j-placeholder').style.display = 'none';
          document.getElementById('p2j-progress-box').style.display = 'block';
          btnConvert.disabled = true;
          btnConvert.textContent = 'Converting...';

          try {
            const scale = parseFloat(document.getElementById('p2j-dpi').value) || 2.0;
            const total = currentPdfDoc.numPages;

            for (let p = 1; p <= total; p++) {
              document.getElementById('p2j-status-text').textContent = 'Rendering page ' + p + ' of ' + total + '...';
              document.getElementById('p2j-progress-bar').style.width = Math.round((p / total) * 100) + '%';

              const page = await currentPdfDoc.getPage(p);
              const viewport = page.getViewport({ scale: scale });
              const canvas = document.createElement('canvas');
              canvas.width = viewport.width;
              canvas.height = viewport.height;
              const ctx = canvas.getContext('2d');
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(0, 0, canvas.width, canvas.height);

              await page.render({ canvasContext: ctx, viewport: viewport }).promise;
              const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
              convertedImages.push({ pageNumber: p, dataUrl: dataUrl });
            }

            document.getElementById('p2j-progress-box').style.display = 'none';
            renderGallery();
            document.getElementById('p2j-zip-download').style.display = 'block';
            document.getElementById('p2j-badge').textContent = total + ' Pages Ready';
            document.getElementById('p2j-badge').style.display = 'inline-block';
            showToast('Converted all ' + total + ' pages to JPG!', 'success');
            if (typeof trackToolEvent === 'function') trackToolEvent('tool_use', 'pdf-to-jpg');
          } catch (err) {
            document.getElementById('p2j-progress-box').style.display = 'none';
            document.getElementById('p2j-placeholder').style.display = 'block';
            showToast('Conversion failed: ' + (err.message || 'Unknown error'), 'error');
          } finally {
            btnConvert.disabled = false;
            btnConvert.textContent = 'Extract & Convert All Pages';
          }
        });

        function renderGallery() {
          gallery.style.display = 'flex';
          gallery.innerHTML = convertedImages.map(item => \`
            <div class="file-preview-card" style="margin:0; padding:0.75rem 1rem;">
              <div class="file-preview-info">
                <img src="\${item.dataUrl}" alt="Page \${item.pageNumber}" style="width:48px; height:60px; object-fit:cover; border-radius:4px; border:1px solid var(--border-color);">
                <div>
                  <div class="file-name">Page \${item.pageNumber}</div>
                  <div class="file-meta">JPG Format</div>
                </div>
              </div>
              <a href="\${item.dataUrl}" download="\${baseDocName}-page-\${item.pageNumber}.jpg" class="btn btn-sm btn-primary">Download JPG</a>
            </div>
          \`).join('');
        }

        btnZip.addEventListener('click', async () => {
          if (convertedImages.length === 0) return;
          const zip = new JSZip();
          for (let item of convertedImages) {
            const base64Data = item.dataUrl.split(',')[1];
            zip.file(baseDocName + '-page-' + item.pageNumber + '.jpg', base64Data, { base64: true });
          }
          const zipBlob = await zip.generateAsync({ type: 'blob' });
          const url = URL.createObjectURL(zipBlob);
          const link = document.createElement('a');
          link.href = url;
          link.download = baseDocName + '-pages.zip';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
          showToast('ZIP archive downloaded!', 'success');
        });
      })();
    `
  },

  // 2. JPG to PDF Converter
  "jpg-to-pdf": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="j2p-dropzone">
            <input type="file" id="j2p-file" multiple accept="image/jpeg,image/jpg,image/png,image/webp">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 12v6m-3-3l3 3 3-3"/></svg>
            </div>
            <div class="dropzone-title">Upload JPG / PNG Photos</div>
            <div class="dropzone-subtitle">Batch convert images into a unified PDF (Max 50MB total)</div>
          </div>

          <div id="j2p-list-box" style="display:none; margin-top:1.5rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
              <span class="form-label" style="margin:0;">Files Selected (<span id="j2p-count">0</span>)</span>
              <button type="button" class="btn btn-sm btn-secondary" id="btn-j2p-clear">Reset / Clear</button>
            </div>
            <div id="j2p-items" style="display:flex; flex-direction:column; gap:0.5rem; max-height:220px; overflow-y:auto;"></div>
          </div>

          <div class="form-row" style="margin-top:1.5rem;">
            <div class="form-group">
              <label class="form-label" for="j2p-orientation">Orientation</label>
              <select class="form-control" id="j2p-orientation">
                <option value="p">Portrait</option>
                <option value="l">Landscape</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="j2p-size">Page Size</label>
              <select class="form-control" id="j2p-size">
                <option value="a4">A4</option>
                <option value="letter">Letter</option>
              </select>
            </div>
          </div>

          <button type="button" class="btn btn-primary" id="btn-j2p-action" style="width:100%;" disabled>
            Generate PDF
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">PDF Preview</span>
                <span class="badge badge-success" id="j2p-badge" style="display:none;">Ready</span>
              </div>

              <div id="j2p-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Add JPG or PNG pictures to merge and format them into a single PDF document.</p>
              </div>

              <div id="j2p-progress-box" style="display:none; text-align:center; padding:2rem 0;">
                <p id="j2p-progress-text" style="font-weight:600; margin-bottom:0.5rem;">Building PDF...</p>
                <div style="background:var(--border-color); height:8px; border-radius:4px; overflow:hidden;">
                  <div id="j2p-progress-bar" style="width:0%; height:100%; background:var(--primary); transition:width 0.2s;"></div>
                </div>
              </div>

              <div id="j2p-result-view" style="display:none; text-align:center; padding:1.5rem 0;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.5" style="margin:0 auto 1rem;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                <h4 style="font-size:1.15rem; font-weight:700;" id="j2p-doc-title">converted.pdf</h4>
                <p class="file-meta" id="j2p-doc-details">Ready to download</p>
              </div>
            </div>

            <div id="j2p-dl-wrap" style="display:none; margin-top:1.5rem;">
              <button type="button" class="btn btn-success" id="btn-j2p-download" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Converted PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        let jpgFiles = [];
        let pdfOutputBlob = null;

        const fileInput = document.getElementById('j2p-file');
        const dropzone = document.getElementById('j2p-dropzone');
        const itemsContainer = document.getElementById('j2p-items');
        const countLabel = document.getElementById('j2p-count');
        const listBox = document.getElementById('j2p-list-box');
        const btnAction = document.getElementById('btn-j2p-action');
        const btnClear = document.getElementById('btn-j2p-clear');
        const btnDownload = document.getElementById('btn-j2p-download');

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
        });

        fileInput.addEventListener('change', (e) => {
          if (e.target.files.length) addFiles(e.target.files);
        });

        function addFiles(files) {
          let skipped = 0;
          for (let f of files) {
            if (!f.type.startsWith('image/')) { skipped++; continue; }
            jpgFiles.push(f);
          }
          if (skipped > 0) showToast('Skipped ' + skipped + ' non-image file(s).', 'info');
          updateList();
        }

        btnClear.addEventListener('click', () => {
          jpgFiles = [];
          pdfOutputBlob = null;
          fileInput.value = '';
          updateList();
          document.getElementById('j2p-placeholder').style.display = 'block';
          document.getElementById('j2p-progress-box').style.display = 'none';
          document.getElementById('j2p-result-view').style.display = 'none';
          document.getElementById('j2p-dl-wrap').style.display = 'none';
          document.getElementById('j2p-badge').style.display = 'none';
        });

        function escName(s) {
          return String(s).replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
        }

        function updateList() {
          countLabel.textContent = jpgFiles.length;
          if (jpgFiles.length === 0) {
            listBox.style.display = 'none';
            btnAction.disabled = true;
            return;
          }
          listBox.style.display = 'block';
          btnAction.disabled = false;
          itemsContainer.innerHTML = jpgFiles.map((f, i) => \`
            <div class="file-preview-card" style="margin:0; padding:0.4rem 0.75rem;">
              <div class="file-preview-info">
                <span class="badge badge-primary">\${i+1}</span>
                <span class="file-name" style="max-width:180px;">\${escName(f.name)}</span>
              </div>
              <button type="button" class="btn btn-sm" style="color:var(--danger);" onclick="removeJpg(\${i})">✕</button>
            </div>
          \`).join('');
        }

        window.removeJpg = function(i) {
          jpgFiles.splice(i, 1);
          updateList();
        };

        btnAction.addEventListener('click', async () => {
          if (jpgFiles.length === 0) return;
          btnAction.disabled = true;
          btnAction.textContent = 'Generating PDF...';
          document.getElementById('j2p-placeholder').style.display = 'none';
          document.getElementById('j2p-result-view').style.display = 'none';
          document.getElementById('j2p-progress-box').style.display = 'block';

          try {
            const { jsPDF } = window.jspdf;
            const orientation = document.getElementById('j2p-orientation').value;
            const format = document.getElementById('j2p-size').value;
            const doc = new jsPDF({ orientation, unit: 'mm', format });
            const pW = doc.internal.pageSize.getWidth();
            const pH = doc.internal.pageSize.getHeight();
            const margin = 10;

            for (let i = 0; i < jpgFiles.length; i++) {
              document.getElementById('j2p-progress-text').textContent = 'Processing image ' + (i + 1) + ' of ' + jpgFiles.length + '...';
              document.getElementById('j2p-progress-bar').style.width = Math.round(((i + 1) / jpgFiles.length) * 100) + '%';

              if (i > 0) doc.addPage(format, orientation);
              const dataUrl = await new Promise((res, rej) => {
                const r = new FileReader();
                r.onload = ev => res(ev.target.result);
                r.onerror = () => rej(new Error('Could not read ' + jpgFiles[i].name));
                r.readAsDataURL(jpgFiles[i]);
              });
              const img = await new Promise((res, rej) => {
                const im = new Image();
                im.onload = () => res(im);
                im.onerror = () => rej(new Error('Invalid image: ' + jpgFiles[i].name));
                im.src = dataUrl;
              });

              // Normalize to clean white-background JPEG via Canvas so PNG/WebP never fail
              const c = document.createElement('canvas');
              c.width = img.naturalWidth;
              c.height = img.naturalHeight;
              const cx = c.getContext('2d');
              cx.fillStyle = '#ffffff';
              cx.fillRect(0, 0, c.width, c.height);
              cx.drawImage(img, 0, 0);
              const safeJpg = c.toDataURL('image/jpeg', 0.92);

              const maxW = pW - (margin * 2);
              const maxH = pH - (margin * 2);
              let w = maxW;
              let h = (img.naturalHeight * w) / img.naturalWidth;
              if (h > maxH) {
                h = maxH;
                w = (img.naturalWidth * h) / img.naturalHeight;
              }
              const x = (pW - w) / 2;
              const y = (pH - h) / 2;
              doc.addImage(safeJpg, 'JPEG', x, y, w, h);
            }

            pdfOutputBlob = doc.output('blob');
            document.getElementById('j2p-progress-box').style.display = 'none';
            document.getElementById('j2p-doc-title').textContent = 'smarthub-jpgs.pdf';
            document.getElementById('j2p-doc-details').textContent = jpgFiles.length + ' page(s) • ' + (pdfOutputBlob.size / 1024).toFixed(1) + ' KB';
            document.getElementById('j2p-result-view').style.display = 'block';
            document.getElementById('j2p-dl-wrap').style.display = 'block';
            document.getElementById('j2p-badge').style.display = 'inline-block';
            showToast('Generated PDF successfully!', 'success');
          } catch (err) {
            document.getElementById('j2p-progress-box').style.display = 'none';
            document.getElementById('j2p-placeholder').style.display = 'block';
            showToast(err.message || 'Failed to build PDF.', 'error');
          } finally {
            btnAction.disabled = jpgFiles.length === 0;
            btnAction.textContent = 'Generate PDF';
          }
        });

        btnDownload.addEventListener('click', () => {
          if (!pdfOutputBlob) return;
          const url = URL.createObjectURL(pdfOutputBlob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'smarthub-document.pdf';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
        });
      })();
    `
  },

  // 3. Merge PDF
  "merge-pdf": {
    extraHead: `
      <script src="https://cdn.jsdelivr.net/npm/pdf-lib/dist/pdf-lib.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="merge-dropzone">
            <input type="file" id="merge-file-input" multiple accept="application/pdf,.pdf">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 7h8m-8 4h8m-8 4h5"/><rect x="4" y="3" width="16" height="18" rx="2"/></svg>
            </div>
            <div class="dropzone-title">Select 2 or More PDFs to Merge</div>
            <div class="dropzone-subtitle">Reorder files and unite into one PDF (Max 100MB total)</div>
          </div>

          <div id="merge-list-wrap" style="display:none; margin-top:1.5rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
              <span class="form-label" style="margin:0;">PDFs to Merge (<span id="merge-file-count">0</span>)</span>
              <button type="button" class="btn btn-sm btn-secondary" id="btn-merge-clear">Reset / Clear All</button>
            </div>
            <div id="merge-files-list" style="display:flex; flex-direction:column; gap:0.5rem; max-height:240px; overflow-y:auto;"></div>
          </div>

          <button type="button" class="btn btn-primary" id="btn-merge-action" style="width:100%; margin-top:1.5rem;" disabled>
            Merge PDFs Now
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Merged PDF Document</span>
                <span class="badge badge-success" id="merge-badge" style="display:none;">Merged</span>
              </div>

              <div id="merge-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload at least two PDF files and click merge to produce a single document.</p>
              </div>

              <div id="merge-progress-box" style="display:none; text-align:center; padding:2rem 0;">
                <p id="merge-progress-text" style="font-weight:600; margin-bottom:0.5rem;">Merging PDFs...</p>
                <div style="background:var(--border-color); height:8px; border-radius:4px; overflow:hidden;">
                  <div id="merge-progress-bar" style="width:0%; height:100%; background:var(--primary); transition:width 0.2s;"></div>
                </div>
              </div>

              <div id="merge-result-view" style="display:none; text-align:center; padding:1.5rem 0;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.5" style="margin:0 auto 1rem;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                <h4 style="font-size:1.15rem; font-weight:700;">merged-document.pdf</h4>
                <p class="file-meta" id="merge-result-meta" style="margin-top:0.35rem;">0 Pages</p>
              </div>
            </div>

            <div id="merge-dl-wrap" style="display:none; margin-top:1.5rem;">
              <button type="button" class="btn btn-success" id="btn-download-merged" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Merged PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        let pdfDocs = [];
        let mergedBlob = null;

        const fileInput = document.getElementById('merge-file-input');
        const dropzone = document.getElementById('merge-dropzone');
        const filesList = document.getElementById('merge-files-list');
        const listWrap = document.getElementById('merge-list-wrap');
        const countSpan = document.getElementById('merge-file-count');
        const btnMerge = document.getElementById('btn-merge-action');
        const btnClear = document.getElementById('btn-merge-clear');
        const btnDownload = document.getElementById('btn-download-merged');

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) addPdfs(e.dataTransfer.files);
        });

        fileInput.addEventListener('change', (e) => {
          if (e.target.files.length) addPdfs(e.target.files);
        });

        function addPdfs(files) {
          let skipped = 0;
          for (let f of files) {
            if (f.type !== 'application/pdf' && !/\\.pdf$/i.test(f.name)) { skipped++; continue; }
            pdfDocs.push(f);
          }
          if (skipped > 0) showToast('Skipped ' + skipped + ' non-PDF file(s).', 'info');
          renderList();
        }

        btnClear.addEventListener('click', () => {
          pdfDocs = [];
          mergedBlob = null;
          fileInput.value = '';
          renderList();
          document.getElementById('merge-placeholder').style.display = 'block';
          document.getElementById('merge-progress-box').style.display = 'none';
          document.getElementById('merge-result-view').style.display = 'none';
          document.getElementById('merge-dl-wrap').style.display = 'none';
          document.getElementById('merge-badge').style.display = 'none';
        });

        function escName(s) {
          return String(s).replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
        }

        function renderList() {
          countSpan.textContent = pdfDocs.length;
          if (pdfDocs.length < 2) {
            listWrap.style.display = pdfDocs.length > 0 ? 'block' : 'none';
            btnMerge.disabled = true;
          } else {
            listWrap.style.display = 'block';
            btnMerge.disabled = false;
          }

          filesList.innerHTML = pdfDocs.map((f, i) => \`
            <div class="file-preview-card" style="margin:0; padding:0.5rem 0.75rem;">
              <div class="file-preview-info">
                <span class="badge badge-primary">\${i+1}</span>
                <div>
                  <div class="file-name" style="max-width:160px;">\${escName(f.name)}</div>
                  <div class="file-meta">\${(f.size/1024).toFixed(1)} KB</div>
                </div>
              </div>
              <div style="display:flex; gap:4px;">
                \${i > 0 ? '<button type="button" class="btn btn-sm btn-secondary" onclick="movePdf('+i+', -1)">↑</button>' : ''}
                \${i < pdfDocs.length - 1 ? '<button type="button" class="btn btn-sm btn-secondary" onclick="movePdf('+i+', 1)">↓</button>' : ''}
                <button type="button" class="btn btn-sm" style="color:var(--danger);" onclick="removePdf('+i+')">✕</button>
              </div>
            </div>
          \`).join('');
        }

        window.movePdf = function(index, dir) {
          const item = pdfDocs.splice(index, 1)[0];
          pdfDocs.splice(index + dir, 0, item);
          renderList();
        };

        window.removePdf = function(index) {
          pdfDocs.splice(index, 1);
          renderList();
        };

        btnMerge.addEventListener('click', async () => {
          if (pdfDocs.length < 2) return;
          btnMerge.disabled = true;
          btnMerge.textContent = 'Merging...';
          document.getElementById('merge-placeholder').style.display = 'none';
          document.getElementById('merge-result-view').style.display = 'none';
          document.getElementById('merge-progress-box').style.display = 'block';

          try {
            const { PDFDocument } = PDFLib;
            const mergedPdf = await PDFDocument.create();
            let totalPages = 0;

            for (let i = 0; i < pdfDocs.length; i++) {
              const file = pdfDocs[i];
              document.getElementById('merge-progress-text').textContent = 'Merging file ' + (i + 1) + ' of ' + pdfDocs.length + '...';
              document.getElementById('merge-progress-bar').style.width = Math.round(((i + 1) / pdfDocs.length) * 100) + '%';

              const arrayBuffer = await file.arrayBuffer();
              const srcPdf = await PDFDocument.load(arrayBuffer, { ignoreEncryption: false });
              const copiedPages = await mergedPdf.copyPages(srcPdf, srcPdf.getPageIndices());
              copiedPages.forEach(p => mergedPdf.addPage(p));
              totalPages += srcPdf.getPageCount();
            }

            const pdfBytes = await mergedPdf.save();
            mergedBlob = new Blob([pdfBytes], { type: 'application/pdf' });

            document.getElementById('merge-progress-box').style.display = 'none';
            document.getElementById('merge-result-meta').textContent = totalPages + ' total pages • ' + (mergedBlob.size / 1024).toFixed(1) + ' KB';
            document.getElementById('merge-result-view').style.display = 'block';
            document.getElementById('merge-dl-wrap').style.display = 'block';
            document.getElementById('merge-badge').style.display = 'inline-block';
            showToast('Successfully merged ' + pdfDocs.length + ' PDF files!', 'success');
          } catch (err) {
            document.getElementById('merge-progress-box').style.display = 'none';
            document.getElementById('merge-placeholder').style.display = 'block';
            showToast('Could not merge PDFs (one may be encrypted or corrupted).', 'error');
          } finally {
            btnMerge.disabled = pdfDocs.length < 2;
            btnMerge.textContent = 'Merge PDFs Now';
          }
        });

        btnDownload.addEventListener('click', () => {
          if (!mergedBlob) return;
          const url = URL.createObjectURL(mergedBlob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'smarthub-merged.pdf';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
        });
      })();
    `
  },

  // 4. Split PDF
  "split-pdf": {
    extraHead: `
      <script src="https://cdn.jsdelivr.net/npm/pdf-lib/dist/pdf-lib.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="split-dropzone">
            <input type="file" id="split-file" accept="application/pdf,.pdf">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8l-5-5z"/><line x1="4" y1="12" x2="20" y2="12"/></svg>
            </div>
            <div class="dropzone-title">Upload PDF to Split</div>
            <div class="dropzone-subtitle">Extract single pages or custom ranges (Max 100MB)</div>
          </div>

          <div id="split-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              <div>
                <div class="file-name" id="split-filename">doc.pdf</div>
                <div class="file-meta" id="split-pagecount">Total Pages: 0</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-split-reset">Reset</button>
          </div>

          <div class="form-group" style="margin-top:1.5rem;">
            <label class="form-label" for="split-range">Page Range to Extract</label>
            <input type="text" class="form-control" id="split-range" placeholder="e.g. 1-3, 5, 7-9">
            <div class="form-hint">Enter comma-separated page numbers or ranges (e.g. 1-3, 5).</div>
          </div>

          <button type="button" class="btn btn-primary" id="btn-split-action" style="width:100%;" disabled>
            Extract Pages &amp; Prepare PDF
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Extracted PDF</span>
                <span class="badge badge-success" id="split-badge" style="display:none;">Ready</span>
              </div>

              <div id="split-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload a document and specify the page range you want to extract.</p>
              </div>

              <div id="split-result-view" style="display:none; text-align:center; padding:1.5rem 0;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.5" style="margin:0 auto 1rem;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                <h4 style="font-size:1.15rem; font-weight:700;">extracted-pages.pdf</h4>
                <p class="file-meta" id="split-result-meta">Ready</p>
              </div>
            </div>

            <div id="split-dl-wrap" style="display:none; margin-top:1.5rem;">
              <button type="button" class="btn btn-success" id="btn-download-split" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Extracted PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        let splitPdfBytes = null;
        let totalDocPages = 0;
        let splitResultBlob = null;

        const fileInput = document.getElementById('split-file');
        const dropzone = document.getElementById('split-dropzone');
        const rangeInput = document.getElementById('split-range');
        const btnAction = document.getElementById('btn-split-action');
        const btnReset = document.getElementById('btn-split-reset');
        const btnDownload = document.getElementById('btn-download-split');

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) loadSplitPdf(e.dataTransfer.files[0]);
        });

        fileInput.addEventListener('change', (e) => {
          if (e.target.files.length) loadSplitPdf(e.target.files[0]);
        });

        async function loadSplitPdf(file) {
          if (file.type !== 'application/pdf' && !/\\.pdf$/i.test(file.name)) {
            showToast('Please select a valid PDF file.', 'error');
            return;
          }
          try {
            splitPdfBytes = await file.arrayBuffer();
            const { PDFDocument } = PDFLib;
            const pdf = await PDFDocument.load(splitPdfBytes);
            totalDocPages = pdf.getPageCount();
            document.getElementById('split-filename').textContent = file.name;
            document.getElementById('split-pagecount').textContent = 'Total Pages: ' + totalDocPages;
            rangeInput.value = '1-' + Math.min(totalDocPages, 3);
            dropzone.style.display = 'none';
            document.getElementById('split-info').style.display = 'flex';
            btnAction.disabled = false;
          } catch (err) {
            splitPdfBytes = null;
            showToast('Could not read PDF (it may be encrypted or corrupted).', 'error');
          }
        }

        btnReset.addEventListener('click', () => {
          splitPdfBytes = null;
          splitResultBlob = null;
          totalDocPages = 0;
          fileInput.value = '';
          rangeInput.value = '';
          dropzone.style.display = 'flex';
          document.getElementById('split-info').style.display = 'none';
          btnAction.disabled = true;
          document.getElementById('split-placeholder').style.display = 'block';
          document.getElementById('split-result-view').style.display = 'none';
          document.getElementById('split-dl-wrap').style.display = 'none';
          document.getElementById('split-badge').style.display = 'none';
        });

        btnAction.addEventListener('click', async () => {
          if (!splitPdfBytes) return;
          const rangeText = rangeInput.value.trim();
          const pagesToExtract = parsePageRange(rangeText, totalDocPages);

          if (pagesToExtract.length === 0) {
            showToast('Please specify valid pages within 1 to ' + totalDocPages, 'error');
            return;
          }

          btnAction.disabled = true;
          btnAction.textContent = 'Extracting...';
          try {
            const { PDFDocument } = PDFLib;
            const srcPdf = await PDFDocument.load(splitPdfBytes);
            const outPdf = await PDFDocument.create();
            const indices = pagesToExtract.map(p => p - 1);
            const copied = await outPdf.copyPages(srcPdf, indices);
            copied.forEach(p => outPdf.addPage(p));
            const bytes = await outPdf.save();
            splitResultBlob = new Blob([bytes], { type: 'application/pdf' });

            document.getElementById('split-result-meta').textContent = pagesToExtract.length + ' page(s) extracted • ' + (splitResultBlob.size / 1024).toFixed(1) + ' KB';
            document.getElementById('split-placeholder').style.display = 'none';
            document.getElementById('split-result-view').style.display = 'block';
            document.getElementById('split-dl-wrap').style.display = 'block';
            document.getElementById('split-badge').style.display = 'inline-block';
            showToast('Extracted ' + pagesToExtract.length + ' page(s)!', 'success');
          } catch (err) {
            showToast('Split failed: ' + (err.message || 'Unknown error'), 'error');
          } finally {
            btnAction.disabled = false;
            btnAction.textContent = 'Extract Pages & Prepare PDF';
          }
        });

        function parsePageRange(str, max) {
          const pages = new Set();
          const parts = str.split(',');
          for (let part of parts) {
            part = part.trim();
            if (part.includes('-')) {
              const [s, e] = part.split('-').map(x => parseInt(x.trim(), 10));
              if (!isNaN(s) && !isNaN(e) && s <= e) {
                for (let i = Math.max(1, s); i <= Math.min(max, e); i++) pages.add(i);
              }
            } else {
              const p = parseInt(part, 10);
              if (!isNaN(p) && p >= 1 && p <= max) pages.add(p);
            }
          }
          return Array.from(pages).sort((a, b) => a - b);
        }

        btnDownload.addEventListener('click', () => {
          if (!splitResultBlob) return;
          const url = URL.createObjectURL(splitResultBlob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'smarthub-extracted-pages.pdf';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
        });
      })();
    `
  },

  // 5. Compress PDF
  "compress-pdf": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="cpdf-dropzone">
            <input type="file" id="cpdf-file" accept="application/pdf,.pdf">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 13l3 3 3-3"/><path d="M9 17l3-3 3 3"/></svg>
            </div>
            <div class="dropzone-title">Upload PDF to Compress</div>
            <div class="dropzone-subtitle">Reduce file size while preserving legibility (Max 100MB)</div>
          </div>

          <div id="cpdf-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              <div>
                <div class="file-name" id="cpdf-filename">doc.pdf</div>
                <div class="file-meta" id="cpdf-meta">0 KB</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-cpdf-reset">Reset</button>
          </div>

          <div class="form-group" style="margin-top:1.5rem;">
            <label class="form-label" for="cpdf-level">Compression Level</label>
            <select class="form-control" id="cpdf-level">
              <option value="0.72" selected>Recommended Compression (Good quality, smaller size)</option>
              <option value="0.50">High Compression (Smallest size)</option>
              <option value="0.88">Low Compression (High quality)</option>
            </select>
          </div>

          <button type="button" class="btn btn-primary" id="btn-cpdf-action" style="width:100%;" disabled>
            Compress PDF Now
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Compression Results</span>
                <span class="badge badge-success" id="cpdf-badge" style="display:none;">Saved 0%</span>
              </div>

              <div id="cpdf-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload your PDF document to compare size before and after compression.</p>
              </div>

              <div id="cpdf-progress-box" style="display:none; text-align:center; padding:2rem 0;">
                <p id="cpdf-progress-text" style="font-weight:600; margin-bottom:0.5rem;">Compressing pages...</p>
                <div style="background:var(--border-color); height:8px; border-radius:4px; overflow:hidden;">
                  <div id="cpdf-progress-bar" style="width:0%; height:100%; background:var(--primary); transition:width 0.2s;"></div>
                </div>
              </div>

              <div id="cpdf-result-content" style="display:none;">
                <div class="stats-grid">
                  <div class="stat-card">
                    <div class="stat-value" id="cpdf-orig-val" style="font-size:1.35rem; color:var(--text-main);">0 KB</div>
                    <div class="stat-label">Original</div>
                  </div>
                  <div class="stat-card">
                    <div class="stat-value" id="cpdf-comp-val" style="font-size:1.35rem;">0 KB</div>
                    <div class="stat-label">Compressed</div>
                  </div>
                  <div class="stat-card">
                    <div class="stat-value" id="cpdf-saved-pct" style="font-size:1.35rem; color:var(--success);">0%</div>
                    <div class="stat-label">Savings</div>
                  </div>
                </div>
                <p id="cpdf-note" style="font-size:0.8125rem; color:var(--text-muted); margin-top:0.5rem;"></p>
              </div>
            </div>

            <div id="cpdf-dl-wrap" style="display:none; margin-top:1.5rem;">
              <button type="button" class="btn btn-success" id="btn-download-cpdf" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Compressed PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

        let origPdfFile = null;
        let compressedPdfBlob = null;

        const fileInput = document.getElementById('cpdf-file');
        const dropzone = document.getElementById('cpdf-dropzone');
        const btnAction = document.getElementById('btn-cpdf-action');
        const btnReset = document.getElementById('btn-cpdf-reset');
        const btnDownload = document.getElementById('btn-download-cpdf');

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) selectFile(e.dataTransfer.files[0]);
        });

        fileInput.addEventListener('change', (e) => {
          if (e.target.files.length) selectFile(e.target.files[0]);
        });

        function selectFile(file) {
          if (file.type !== 'application/pdf' && !/\\.pdf$/i.test(file.name)) {
            showToast('Please select a valid PDF file.', 'error');
            return;
          }
          origPdfFile = file;
          document.getElementById('cpdf-filename').textContent = origPdfFile.name;
          document.getElementById('cpdf-meta').textContent = (origPdfFile.size / 1024).toFixed(1) + ' KB';
          dropzone.style.display = 'none';
          document.getElementById('cpdf-info').style.display = 'flex';
          btnAction.disabled = false;
        }

        btnReset.addEventListener('click', () => {
          origPdfFile = null;
          compressedPdfBlob = null;
          fileInput.value = '';
          dropzone.style.display = 'flex';
          document.getElementById('cpdf-info').style.display = 'none';
          btnAction.disabled = true;
          document.getElementById('cpdf-placeholder').style.display = 'block';
          document.getElementById('cpdf-progress-box').style.display = 'none';
          document.getElementById('cpdf-result-content').style.display = 'none';
          document.getElementById('cpdf-dl-wrap').style.display = 'none';
          document.getElementById('cpdf-badge').style.display = 'none';
        });

        btnAction.addEventListener('click', async () => {
          if (!origPdfFile) return;
          btnAction.disabled = true;
          btnAction.textContent = 'Compressing...';
          document.getElementById('cpdf-placeholder').style.display = 'none';
          document.getElementById('cpdf-result-content').style.display = 'none';
          document.getElementById('cpdf-progress-box').style.display = 'block';

          try {
            const quality = parseFloat(document.getElementById('cpdf-level').value) || 0.72;
            const scale = quality <= 0.55 ? 1.15 : 1.4;
            const arrayBuffer = await origPdfFile.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            const total = pdf.numPages;

            const { jsPDF } = window.jspdf;
            let outDoc = null;

            for (let p = 1; p <= total; p++) {
              document.getElementById('cpdf-progress-text').textContent = 'Compressing page ' + p + ' of ' + total + '...';
              document.getElementById('cpdf-progress-bar').style.width = Math.round((p / total) * 100) + '%';

              const page = await pdf.getPage(p);
              const viewport = page.getViewport({ scale });
              const canvas = document.createElement('canvas');
              canvas.width = viewport.width;
              canvas.height = viewport.height;
              const ctx = canvas.getContext('2d');
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(0, 0, canvas.width, canvas.height);

              await page.render({ canvasContext: ctx, viewport: viewport }).promise;
              const imgData = canvas.toDataURL('image/jpeg', quality);

              const orientation = viewport.width > viewport.height ? 'l' : 'p';
              if (!outDoc) {
                outDoc = new jsPDF({ orientation, unit: 'px', format: [viewport.width, viewport.height] });
              } else {
                outDoc.addPage([viewport.width, viewport.height], orientation);
              }
              outDoc.addImage(imgData, 'JPEG', 0, 0, viewport.width, viewport.height);
            }

            compressedPdfBlob = outDoc.output('blob');
            const savedBytes = origPdfFile.size - compressedPdfBlob.size;
            const savedPct = Math.max(0, Math.round((savedBytes / origPdfFile.size) * 100));

            document.getElementById('cpdf-orig-val').textContent = (origPdfFile.size / 1024).toFixed(1) + ' KB';
            document.getElementById('cpdf-comp-val').textContent = (compressedPdfBlob.size / 1024).toFixed(1) + ' KB';
            document.getElementById('cpdf-saved-pct').textContent = savedPct + '%';

            const noteEl = document.getElementById('cpdf-note');
            if (savedBytes <= 0) {
              noteEl.textContent = 'Note: Your original PDF is already text-optimized. Try High Compression for scanned/image-heavy PDFs.';
            } else {
              noteEl.textContent = 'Reduced by ' + (savedBytes / 1024).toFixed(1) + ' KB locally in your browser.';
            }

            const badge = document.getElementById('cpdf-badge');
            badge.textContent = savedPct > 0 ? 'Saved ' + savedPct + '%' : 'Optimized';
            badge.style.display = 'inline-block';

            document.getElementById('cpdf-progress-box').style.display = 'none';
            document.getElementById('cpdf-result-content').style.display = 'block';
            document.getElementById('cpdf-dl-wrap').style.display = 'block';
            showToast('PDF compressed successfully!', 'success');
          } catch (err) {
            document.getElementById('cpdf-progress-box').style.display = 'none';
            document.getElementById('cpdf-placeholder').style.display = 'block';
            showToast('Compression failed: ' + (err.message || 'File may be encrypted.'), 'error');
          } finally {
            btnAction.disabled = false;
            btnAction.textContent = 'Compress PDF Now';
          }
        });

        btnDownload.addEventListener('click', () => {
          if (!compressedPdfBlob) return;
          const url = URL.createObjectURL(compressedPdfBlob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'smarthub-compressed.pdf';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
        });
      })();
    `
  },

  // 6. Rotate PDF
  "rotate-pdf": {
    extraHead: `
      <script src="https://cdn.jsdelivr.net/npm/pdf-lib/dist/pdf-lib.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="rot-dropzone">
            <input type="file" id="rot-file" accept="application/pdf,.pdf">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><polyline points="21 3 21 8 16 8"/></svg>
            </div>
            <div class="dropzone-title">Upload PDF to Rotate</div>
            <div class="dropzone-subtitle">Rotate pages by 90°, 180°, or 270°</div>
          </div>

          <div id="rot-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              <div>
                <div class="file-name" id="rot-filename">document.pdf</div>
                <div class="file-meta" id="rot-pagecount">0 Pages</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-rot-reset">Reset</button>
          </div>

          <div class="form-group" style="margin-top:1.5rem;">
            <label class="form-label" for="rot-angle">Rotation Angle</label>
            <select class="form-control" id="rot-angle">
              <option value="90">90° Clockwise</option>
              <option value="180">180° Flip</option>
              <option value="270">270° (90° Counter-Clockwise)</option>
            </select>
          </div>

          <button type="button" class="btn btn-primary" id="btn-rot-action" style="width:100%;" disabled>
            Rotate Pages &amp; Save
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Rotated Document</span>
                <span class="badge badge-success" id="rot-badge" style="display:none;">Ready</span>
              </div>

              <div id="rot-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload a document and select the rotation angle to adjust your PDF pages.</p>
              </div>

              <div id="rot-result-view" style="display:none; text-align:center; padding:1.5rem 0;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.5" style="margin:0 auto 1rem;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                <h4 style="font-size:1.15rem; font-weight:700;">rotated-document.pdf</h4>
                <p class="file-meta" id="rot-meta-text">Ready for download</p>
              </div>
            </div>

            <div id="rot-dl-wrap" style="display:none; margin-top:1.5rem;">
              <button type="button" class="btn btn-success" id="btn-download-rot" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Rotated PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        let origPdfBytes = null;
        let rotatedPdfBlob = null;

        const fileInput = document.getElementById('rot-file');
        const dropzone = document.getElementById('rot-dropzone');
        const btnAction = document.getElementById('btn-rot-action');
        const btnReset = document.getElementById('btn-rot-reset');
        const btnDownload = document.getElementById('btn-download-rot');

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) loadRotPdf(e.dataTransfer.files[0]);
        });

        fileInput.addEventListener('change', (e) => {
          if (e.target.files.length) loadRotPdf(e.target.files[0]);
        });

        async function loadRotPdf(file) {
          if (file.type !== 'application/pdf' && !/\\.pdf$/i.test(file.name)) {
            showToast('Please select a valid PDF file.', 'error');
            return;
          }
          try {
            origPdfBytes = await file.arrayBuffer();
            const { PDFDocument } = PDFLib;
            const pdf = await PDFDocument.load(origPdfBytes);
            document.getElementById('rot-filename').textContent = file.name;
            document.getElementById('rot-pagecount').textContent = pdf.getPageCount() + ' Page(s)';
            dropzone.style.display = 'none';
            document.getElementById('rot-info').style.display = 'flex';
            btnAction.disabled = false;
          } catch (err) {
            origPdfBytes = null;
            showToast('Could not read PDF (it may be encrypted or corrupted).', 'error');
          }
        }

        btnReset.addEventListener('click', () => {
          origPdfBytes = null;
          rotatedPdfBlob = null;
          fileInput.value = '';
          dropzone.style.display = 'flex';
          document.getElementById('rot-info').style.display = 'none';
          btnAction.disabled = true;
          document.getElementById('rot-placeholder').style.display = 'block';
          document.getElementById('rot-result-view').style.display = 'none';
          document.getElementById('rot-dl-wrap').style.display = 'none';
          document.getElementById('rot-badge').style.display = 'none';
        });

        btnAction.addEventListener('click', async () => {
          if (!origPdfBytes) return;
          btnAction.disabled = true;
          btnAction.textContent = 'Rotating...';
          try {
            const angle = parseInt(document.getElementById('rot-angle').value, 10);
            const { PDFDocument, degrees } = PDFLib;
            const pdf = await PDFDocument.load(origPdfBytes);
            const pages = pdf.getPages();
            pages.forEach(p => {
              const currentRotation = p.getRotation().angle;
              p.setRotation(degrees((currentRotation + angle) % 360));
            });
            const bytes = await pdf.save();
            rotatedPdfBlob = new Blob([bytes], { type: 'application/pdf' });

            document.getElementById('rot-meta-text').textContent = pages.length + ' page(s) rotated by ' + angle + '° • ' + (rotatedPdfBlob.size / 1024).toFixed(1) + ' KB';
            document.getElementById('rot-placeholder').style.display = 'none';
            document.getElementById('rot-result-view').style.display = 'block';
            document.getElementById('rot-dl-wrap').style.display = 'block';
            document.getElementById('rot-badge').style.display = 'inline-block';
            showToast('PDF rotated by ' + angle + '° successfully!', 'success');
          } catch (err) {
            showToast('Rotation failed: ' + (err.message || 'Unknown error'), 'error');
          } finally {
            btnAction.disabled = false;
            btnAction.textContent = 'Rotate Pages & Save';
          }
        });

        btnDownload.addEventListener('click', () => {
          if (!rotatedPdfBlob) return;
          const url = URL.createObjectURL(rotatedPdfBlob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'smarthub-rotated.pdf';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
        });
      })();
    `
  },

  // 7. PDF to Word / Text Extractor
  "pdf-to-word": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
      <script>if(window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';</script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="p2w-dropzone">
            <input type="file" id="p2w-file" accept="application/pdf,.pdf">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            </div>
            <div class="dropzone-title">Upload PDF to Convert to Word</div>
            <div class="dropzone-subtitle">Extract text, paragraphs, and content into .doc document</div>
          </div>

          <div id="p2w-stats-card" style="display:none; margin-top:1.25rem;">
            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-value" id="p2w-pages">0</div>
                <div class="stat-label">Pages Extracted</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="p2w-words">0</div>
                <div class="stat-label">Total Words</div>
              </div>
            </div>

            <div class="form-row" style="margin-top:1rem;">
              <button type="button" class="btn btn-primary" id="btn-download-doc">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                <span>Download .doc (Word)</span>
              </button>
              <button type="button" class="btn btn-secondary" id="btn-download-txt-p2w">
                <span>Download .txt</span>
              </button>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-p2w-reset" style="width:100%; margin-top:0.75rem;">Reset / Upload Another PDF</button>
          </div>
        </div>

        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
              <span>Extracted Document Preview</span>
              <button type="button" class="btn btn-sm btn-secondary" id="btn-copy-p2w">Copy Text</button>
            </label>
            <div id="p2w-preview" style="min-height:360px; max-height:480px; overflow-y:auto; padding:1.25rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-md); font-size:0.9rem; line-height:1.7; color:var(--text-main); white-space:pre-wrap;">
              Upload a PDF to view and download extracted Word content.
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        const dropzone = document.getElementById('p2w-dropzone');
        const fileInput = document.getElementById('p2w-file');
        const statsCard = document.getElementById('p2w-stats-card');
        const pagesEl = document.getElementById('p2w-pages');
        const wordsEl = document.getElementById('p2w-words');
        const previewEl = document.getElementById('p2w-preview');
        const btnDoc = document.getElementById('btn-download-doc');
        const btnTxt = document.getElementById('btn-download-txt-p2w');
        const btnCopy = document.getElementById('btn-copy-p2w');
        const btnReset = document.getElementById('btn-p2w-reset');

        let extractedText = '';
        let extractedDocHtml = '';
        let pdfFilename = 'document';

        function escHtml(s) {
          return String(s).replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
        }

        fileInput.addEventListener('change', (e) => {
          if (e.target.files.length) processPdf(e.target.files[0]);
        });

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) processPdf(e.dataTransfer.files[0]);
        });

        btnReset.addEventListener('click', () => {
          extractedText = '';
          extractedDocHtml = '';
          fileInput.value = '';
          dropzone.style.display = 'flex';
          statsCard.style.display = 'none';
          previewEl.textContent = 'Upload a PDF to view and download extracted Word content.';
        });

        async function processPdf(file) {
          if (file.type !== 'application/pdf' && !/\\.pdf$/i.test(file.name)) {
            showToast('Please select a valid PDF file.', 'error');
            return;
          }
          pdfFilename = file.name.replace(/\\.pdf$/i, '');
          previewEl.innerHTML = '<div style="color:var(--text-muted); text-align:center; padding:2rem;">Reading and extracting PDF content...</div>';

          try {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            const numPages = pdf.numPages;

            pagesEl.textContent = numPages;
            let fullText = '';
            let docHtml = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>' + escHtml(pdfFilename) + '</title><style>body{font-family:Calibri,Arial,sans-serif; font-size:11pt; line-height:1.5;} h2{color:#2563eb; border-bottom:1px solid #ccc; margin-top:20pt;}</style></head><body>';

            for (let i = 1; i <= numPages; i++) {
              previewEl.textContent = 'Extracting page ' + i + ' of ' + numPages + '...';
              const page = await pdf.getPage(i);
              const textContent = await page.getTextContent();
              let pageText = '';
              let lastY = null;

              textContent.items.forEach(item => {
                if (lastY !== null && Math.abs(item.transform[5] - lastY) > 8) {
                  pageText += '\\n';
                }
                pageText += item.str + ' ';
                lastY = item.transform[5];
              });

              fullText += '--- Page ' + i + ' ---\\n' + pageText.trim() + '\\n\\n';
              docHtml += '<h2>Page ' + i + '</h2><p>' + escHtml(pageText.trim()).replace(/\\n/g, '<br>') + '</p><br clear="all" style="mso-special-character:line-break;page-break-before:always">';
            }

            docHtml += '</body></html>';
            extractedText = fullText;
            extractedDocHtml = docHtml;

            const words = fullText.replace(/--- Page \\d+ ---/g, '').trim().split(/\\s+/).filter(Boolean).length;
            wordsEl.textContent = words;
            if (words === 0) {
              previewEl.textContent = 'No selectable text found in this PDF. It appears to be a scanned image PDF — try our PDF to JPG or Document Scanner tool!';
              showToast('No selectable text found (scanned PDF).', 'info');
            } else {
              previewEl.textContent = fullText;
              showToast('Converted PDF successfully! (' + numPages + ' pages, ' + words + ' words)', 'success');
            }
            dropzone.style.display = 'none';
            statsCard.style.display = 'block';
          } catch (err) {
            previewEl.textContent = 'Error parsing PDF: ' + err.message;
            showToast('Failed to parse PDF (it may be password-protected).', 'error');
          }
        }

        btnDoc.addEventListener('click', () => {
          if (!extractedDocHtml) return;
          const blob = new Blob(['\\ufeff', extractedDocHtml], { type: 'application/msword' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = pdfFilename + '.doc';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
        });

        btnTxt.addEventListener('click', () => {
          if (!extractedText) return;
          const blob = new Blob([extractedText], { type: 'text/plain;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = pdfFilename + '.txt';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
        });

        btnCopy.addEventListener('click', () => {
          if (!extractedText) return;
          copyToClipboard(extractedText, btnCopy);
        });
      })();
    `
  },

  // 8. Word to PDF Converter
  "word-to-pdf": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="w2p-dropzone">
            <input type="file" id="w2p-file" accept=".docx,.txt,.html,.htm,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            </div>
            <div class="dropzone-title">Upload Word (.docx) or Text File</div>
            <div class="dropzone-subtitle">Or type / paste your document below to convert to clean PDF</div>
          </div>

          <div id="w2p-file-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              <div>
                <div class="file-name" id="w2p-filename">document.docx</div>
                <div class="file-meta" id="w2p-filesize">0 KB</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-w2p-reset">Reset</button>
          </div>

          <div class="form-group" style="margin-top:1.25rem;">
            <label class="form-label" for="w2p-editor">Document Content (Editable before PDF export)</label>
            <textarea class="form-control" id="w2p-editor" rows="8" placeholder="Upload a .docx file above or type/paste your document text here..."></textarea>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="w2p-pagesize">Page Size</label>
              <select class="form-control" id="w2p-pagesize">
                <option value="a4" selected>A4</option>
                <option value="letter">US Letter</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="w2p-orient">Orientation</label>
              <select class="form-control" id="w2p-orient">
                <option value="portrait" selected>Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </div>
          </div>

          <button type="button" class="btn btn-primary" id="btn-w2p-convert" style="width:100%;">
            ⬇ Convert &amp; Download PDF
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column;">
            <div class="result-header">
              <span class="result-title">Formatted Document Preview</span>
              <span class="badge badge-primary" id="w2p-badge">Live Preview</span>
            </div>
            <div id="w2p-preview" style="background:#ffffff; color:#0f172a; border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.75rem; min-height:380px; max-height:520px; overflow-y:auto; font-family:Georgia, 'Times New Roman', serif; font-size:0.95rem; line-height:1.7;">
              <p style="color:#64748b; font-family:sans-serif;">Upload a <strong>.docx</strong> / <strong>.txt</strong> document or start typing on the left to preview your PDF page layout.</p>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        const dropzone = document.getElementById('w2p-dropzone');
        const fileInput = document.getElementById('w2p-file');
        const editor = document.getElementById('w2p-editor');
        const preview = document.getElementById('w2p-preview');
        const btnConvert = document.getElementById('btn-w2p-convert');
        const btnReset = document.getElementById('btn-w2p-reset');
        let docBaseName = 'smarthub-word-document';
        let richHtmlMode = false;

        function escHtml(s) {
          return String(s).replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
        }

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) handleDocFile(e.dataTransfer.files[0]);
        });

        fileInput.addEventListener('change', (e) => {
          if (e.target.files.length) handleDocFile(e.target.files[0]);
        });

        async function handleDocFile(file) {
          docBaseName = file.name.replace(/\\.[^/.]+$/, '');
          document.getElementById('w2p-filename').textContent = file.name;
          document.getElementById('w2p-filesize').textContent = (file.size / 1024).toFixed(1) + ' KB';

          try {
            if (/\\.docx$/i.test(file.name)) {
              if (typeof mammoth === 'undefined') {
                showToast('DOCX parser is loading, please try again in a second.', 'error');
                return;
              }
              const buf = await file.arrayBuffer();
              const res = await mammoth.convertToHtml({ arrayBuffer: buf });
              richHtmlMode = true;
              preview.innerHTML = res.value || '<p>(Empty document)</p>';
              editor.value = preview.innerText;
              dropzone.style.display = 'none';
              document.getElementById('w2p-file-info').style.display = 'flex';
              document.getElementById('w2p-badge').textContent = 'DOCX Loaded';
              showToast('Word (.docx) parsed successfully!', 'success');
            } else if (/\\.(txt|html|htm|md)$/i.test(file.name)) {
              const txt = await file.text();
              richHtmlMode = false;
              editor.value = txt;
              updateTextPreview();
              dropzone.style.display = 'none';
              document.getElementById('w2p-file-info').style.display = 'flex';
              document.getElementById('w2p-badge').textContent = 'Text Loaded';
              showToast('Document loaded!', 'success');
            } else {
              showToast('Please upload a .docx, .txt, or .html file.', 'error');
            }
          } catch (err) {
            showToast('Failed to parse file: ' + (err.message || 'Invalid DOCX'), 'error');
          }
        }

        function updateTextPreview() {
          richHtmlMode = false;
          const val = editor.value.trim();
          if (!val) {
            preview.innerHTML = '<p style="color:#64748b; font-family:sans-serif;">Upload a <strong>.docx</strong> / <strong>.txt</strong> document or start typing on the left to preview your PDF page layout.</p>';
            return;
          }
          preview.innerHTML = val.split(/\\n{2,}/).map(p => '<p style="margin-bottom:0.85rem;">' + escHtml(p).replace(/\\n/g, '<br>') + '</p>').join('');
        }

        editor.addEventListener('input', updateTextPreview);

        btnReset.addEventListener('click', () => {
          fileInput.value = '';
          editor.value = '';
          richHtmlMode = false;
          docBaseName = 'smarthub-word-document';
          dropzone.style.display = 'flex';
          document.getElementById('w2p-file-info').style.display = 'none';
          document.getElementById('w2p-badge').textContent = 'Live Preview';
          updateTextPreview();
        });

        btnConvert.addEventListener('click', async () => {
          if (!editor.value.trim() && !richHtmlMode) {
            showToast('Please upload a Word file or enter text first.', 'error');
            return;
          }
          btnConvert.disabled = true;
          btnConvert.textContent = 'Generating PDF...';
          try {
            const opt = {
              margin: [14, 14, 14, 14],
              filename: docBaseName + '.pdf',
              image: { type: 'jpeg', quality: 0.96 },
              html2canvas: {
                scale: 2,
                useCORS: true,
                scrollX: 0,
                scrollY: 0,
                backgroundColor: '#ffffff',
                onclone: (clonedDoc) => {
                  clonedDoc.querySelectorAll('#w2p-preview').forEach(p => {
                    p.style.maxHeight = 'none';
                    p.style.height = 'auto';
                    p.style.overflow = 'visible';
                    p.style.border = 'none';
                    p.style.padding = '4px';
                  });
                }
              },
              jsPDF: {
                unit: 'mm',
                format: document.getElementById('w2p-pagesize').value,
                orientation: document.getElementById('w2p-orient').value
              }
            };
            await html2pdf().set(opt).from(preview).save();
            showToast('PDF downloaded successfully!', 'success');
          } catch (err) {
            showToast('PDF generation failed: ' + (err.message || 'Try Print -> Save as PDF'), 'error');
          } finally {
            btnConvert.disabled = false;
            btnConvert.textContent = '⬇ Convert & Download PDF';
          }
        });
      })();
    `
  },

  // 9. Protect PDF (Password Encrypt)
  "protect-pdf": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="ppdf-dropzone">
            <input type="file" id="ppdf-file" accept="application/pdf,.pdf">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </div>
            <div class="dropzone-title">Upload PDF to Password Protect</div>
            <div class="dropzone-subtitle">Encrypt PDF locally with open password &amp; permissions</div>
          </div>

          <div id="ppdf-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              <div>
                <div class="file-name" id="ppdf-filename">document.pdf</div>
                <div class="file-meta" id="ppdf-meta">0 Pages</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-ppdf-reset">Reset</button>
          </div>

          <div class="form-group" style="margin-top:1.25rem;">
            <label class="form-label" for="ppdf-pass">Set Open Password *</label>
            <input type="password" class="form-control" id="ppdf-pass" placeholder="Enter strong password (min 4 chars)">
          </div>
          <div class="form-group">
            <label class="form-label" for="ppdf-pass2">Confirm Password *</label>
            <input type="password" class="form-control" id="ppdf-pass2" placeholder="Re-enter password">
          </div>

          <div class="form-group">
            <label class="form-label">Permissions</label>
            <div style="display:flex; flex-wrap:wrap; gap:1rem; font-size:0.875rem;">
              <label style="display:flex; align-items:center; gap:0.4rem; cursor:pointer;"><input type="checkbox" id="ppdf-perm-print" checked> Allow Printing</label>
              <label style="display:flex; align-items:center; gap:0.4rem; cursor:pointer;"><input type="checkbox" id="ppdf-perm-copy"> Allow Copying</label>
            </div>
          </div>

          <button type="button" class="btn btn-primary" id="btn-ppdf-action" style="width:100%;" disabled>
            🔒 Encrypt &amp; Protect PDF
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Protected PDF Output</span>
                <span class="badge badge-success" id="ppdf-badge" style="display:none;">Encrypted</span>
              </div>
              <div id="ppdf-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload a PDF and enter a password to create an encrypted PDF file locally in your browser.</p>
              </div>
              <div id="ppdf-progress-box" style="display:none; text-align:center; padding:2rem 0;">
                <p id="ppdf-progress-text" style="font-weight:600; margin-bottom:0.5rem;">Encrypting pages...</p>
                <div style="background:var(--border-color); height:8px; border-radius:4px; overflow:hidden;">
                  <div id="ppdf-progress-bar" style="width:0%; height:100%; background:var(--primary); transition:width 0.2s;"></div>
                </div>
              </div>
              <div id="ppdf-result-view" style="display:none; text-align:center; padding:1.5rem 0;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.5" style="margin:0 auto 1rem;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <h4 style="font-size:1.15rem; font-weight:700;" id="ppdf-out-name">protected.pdf</h4>
                <p class="file-meta" id="ppdf-out-meta">Password encrypted</p>
              </div>
            </div>
            <div id="ppdf-dl-wrap" style="display:none; margin-top:1.5rem;">
              <button type="button" class="btn btn-success" id="btn-ppdf-dl" style="width:100%;">
                ⬇ Download Protected PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        let srcFile = null, protectedBlob = null;
        const fileInput = document.getElementById('ppdf-file');
        const dropzone = document.getElementById('ppdf-dropzone');
        const btnAction = document.getElementById('btn-ppdf-action');
        const btnReset = document.getElementById('btn-ppdf-reset');
        const btnDl = document.getElementById('btn-ppdf-dl');

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) pickPdf(e.dataTransfer.files[0]);
        });
        fileInput.addEventListener('change', (e) => { if (e.target.files.length) pickPdf(e.target.files[0]); });

        async function pickPdf(file) {
          if (file.type !== 'application/pdf' && !/\\.pdf$/i.test(file.name)) {
            showToast('Please upload a valid PDF file.', 'error');
            return;
          }
          srcFile = file;
          document.getElementById('ppdf-filename').textContent = file.name;
          document.getElementById('ppdf-meta').textContent = (file.size / 1024).toFixed(1) + ' KB';
          dropzone.style.display = 'none';
          document.getElementById('ppdf-info').style.display = 'flex';
          btnAction.disabled = false;
        }

        btnReset.addEventListener('click', () => {
          srcFile = null; protectedBlob = null; fileInput.value = '';
          document.getElementById('ppdf-pass').value = '';
          document.getElementById('ppdf-pass2').value = '';
          dropzone.style.display = 'flex';
          document.getElementById('ppdf-info').style.display = 'none';
          btnAction.disabled = true;
          document.getElementById('ppdf-placeholder').style.display = 'block';
          document.getElementById('ppdf-progress-box').style.display = 'none';
          document.getElementById('ppdf-result-view').style.display = 'none';
          document.getElementById('ppdf-dl-wrap').style.display = 'none';
          document.getElementById('ppdf-badge').style.display = 'none';
        });

        btnAction.addEventListener('click', async () => {
          if (!srcFile) return;
          const p1 = document.getElementById('ppdf-pass').value;
          const p2 = document.getElementById('ppdf-pass2').value;
          if (!p1 || p1.length < 4) { showToast('Password must be at least 4 characters.', 'error'); return; }
          if (p1 !== p2) { showToast('Passwords do not match!', 'error'); return; }

          btnAction.disabled = true;
          btnAction.textContent = 'Encrypting...';
          document.getElementById('ppdf-placeholder').style.display = 'none';
          document.getElementById('ppdf-result-view').style.display = 'none';
          document.getElementById('ppdf-progress-box').style.display = 'block';

          try {
            const buf = await srcFile.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
            const total = pdf.numPages;
            const perms = [];
            if (document.getElementById('ppdf-perm-print').checked) perms.push('print');
            if (document.getElementById('ppdf-perm-copy').checked) perms.push('copy');

            const { jsPDF } = window.jspdf;
            let outDoc = null;
            for (let i = 1; i <= total; i++) {
              document.getElementById('ppdf-progress-text').textContent = 'Encrypting page ' + i + ' of ' + total + '...';
              document.getElementById('ppdf-progress-bar').style.width = Math.round((i / total) * 100) + '%';
              const page = await pdf.getPage(i);
              const vp = page.getViewport({ scale: 1.8 });
              const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
              const cx = c.getContext('2d'); cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, c.width, c.height);
              await page.render({ canvasContext: cx, viewport: vp }).promise;
              const imgData = c.toDataURL('image/jpeg', 0.92);
              const orient = vp.width > vp.height ? 'l' : 'p';
              if (!outDoc) {
                outDoc = new jsPDF({
                  orientation: orient,
                  unit: 'px',
                  format: [vp.width, vp.height],
                  encryption: {
                    userPassword: p1,
                    ownerPassword: p1 + '_owner',
                    userPermissions: perms
                  }
                });
              } else {
                outDoc.addPage([vp.width, vp.height], orient);
              }
              outDoc.addImage(imgData, 'JPEG', 0, 0, vp.width, vp.height);
            }
            protectedBlob = outDoc.output('blob');
            document.getElementById('ppdf-progress-box').style.display = 'none';
            document.getElementById('ppdf-out-name').textContent = srcFile.name.replace(/\\.pdf$/i, '') + '-protected.pdf';
            document.getElementById('ppdf-out-meta').textContent = total + ' page(s) • ' + (protectedBlob.size / 1024).toFixed(1) + ' KB';
            document.getElementById('ppdf-result-view').style.display = 'block';
            document.getElementById('ppdf-dl-wrap').style.display = 'block';
            document.getElementById('ppdf-badge').style.display = 'inline-block';
            showToast('PDF password-protected successfully!', 'success');
          } catch (err) {
            document.getElementById('ppdf-progress-box').style.display = 'none';
            document.getElementById('ppdf-placeholder').style.display = 'block';
            showToast('Encryption failed: ' + (err.message || 'Check PDF file'), 'error');
          } finally {
            btnAction.disabled = false;
            btnAction.textContent = '🔒 Encrypt & Protect PDF';
          }
        });

        btnDl.addEventListener('click', () => {
          if (!protectedBlob) return;
          const url = URL.createObjectURL(protectedBlob);
          const a = document.createElement('a');
          a.href = url;
          a.download = srcFile.name.replace(/\\.pdf$/i, '') + '-protected.pdf';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
        });
      })();
    `
  },

  // 10. Unlock PDF (Remove Known Password)
  "unlock-pdf": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="updf-dropzone">
            <input type="file" id="updf-file" accept="application/pdf,.pdf">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>
            </div>
            <div class="dropzone-title">Upload Password-Protected PDF</div>
            <div class="dropzone-subtitle">Enter the PDF password to remove protection permanently</div>
          </div>

          <div id="updf-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              <div>
                <div class="file-name" id="updf-filename">locked.pdf</div>
                <div class="file-meta" id="updf-meta">0 KB</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-updf-reset">Reset</button>
          </div>

          <div class="form-group" style="margin-top:1.25rem;">
            <label class="form-label" for="updf-pass">Current PDF Password</label>
            <input type="password" class="form-control" id="updf-pass" placeholder="Enter your PDF password">
            <div class="form-hint">For authorized PDFs only. Processing occurs 100% locally in your browser.</div>
          </div>

          <button type="button" class="btn btn-primary" id="btn-updf-action" style="width:100%;" disabled>
            🔓 Unlock &amp; Export Clean PDF
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Unlocked PDF Output</span>
                <span class="badge badge-success" id="updf-badge" style="display:none;">Unlocked</span>
              </div>
              <div id="updf-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload your locked PDF and supply its password to save an unrestricted copy.</p>
              </div>
              <div id="updf-progress-box" style="display:none; text-align:center; padding:2rem 0;">
                <p id="updf-progress-text" style="font-weight:600; margin-bottom:0.5rem;">Unlocking pages...</p>
                <div style="background:var(--border-color); height:8px; border-radius:4px; overflow:hidden;">
                  <div id="updf-progress-bar" style="width:0%; height:100%; background:var(--primary); transition:width 0.2s;"></div>
                </div>
              </div>
              <div id="updf-result-view" style="display:none; text-align:center; padding:1.5rem 0;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.5" style="margin:0 auto 1rem;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>
                <h4 style="font-size:1.15rem; font-weight:700;" id="updf-out-name">unlocked.pdf</h4>
                <p class="file-meta" id="updf-out-meta">Password removed</p>
              </div>
            </div>
            <div id="updf-dl-wrap" style="display:none; margin-top:1.5rem;">
              <button type="button" class="btn btn-success" id="btn-updf-dl" style="width:100%;">
                ⬇ Download Unlocked PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        let srcFile = null, unlockedBlob = null;
        const fileInput = document.getElementById('updf-file');
        const dropzone = document.getElementById('updf-dropzone');
        const btnAction = document.getElementById('btn-updf-action');
        const btnReset = document.getElementById('btn-updf-reset');
        const btnDl = document.getElementById('btn-updf-dl');

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) pickPdf(e.dataTransfer.files[0]);
        });
        fileInput.addEventListener('change', (e) => { if (e.target.files.length) pickPdf(e.target.files[0]); });

        function pickPdf(file) {
          if (file.type !== 'application/pdf' && !/\\.pdf$/i.test(file.name)) {
            showToast('Please upload a valid PDF file.', 'error');
            return;
          }
          srcFile = file;
          document.getElementById('updf-filename').textContent = file.name;
          document.getElementById('updf-meta').textContent = (file.size / 1024).toFixed(1) + ' KB';
          dropzone.style.display = 'none';
          document.getElementById('updf-info').style.display = 'flex';
          btnAction.disabled = false;
        }

        btnReset.addEventListener('click', () => {
          srcFile = null; unlockedBlob = null; fileInput.value = '';
          document.getElementById('updf-pass').value = '';
          dropzone.style.display = 'flex';
          document.getElementById('updf-info').style.display = 'none';
          btnAction.disabled = true;
          document.getElementById('updf-placeholder').style.display = 'block';
          document.getElementById('updf-progress-box').style.display = 'none';
          document.getElementById('updf-result-view').style.display = 'none';
          document.getElementById('updf-dl-wrap').style.display = 'none';
          document.getElementById('updf-badge').style.display = 'none';
        });

        btnAction.addEventListener('click', async () => {
          if (!srcFile) return;
          const pwd = document.getElementById('updf-pass').value;
          btnAction.disabled = true;
          btnAction.textContent = 'Unlocking...';
          document.getElementById('updf-placeholder').style.display = 'none';
          document.getElementById('updf-result-view').style.display = 'none';
          document.getElementById('updf-progress-box').style.display = 'block';

          try {
            const buf = await srcFile.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: buf, password: pwd }).promise;
            const total = pdf.numPages;
            const { jsPDF } = window.jspdf;
            let outDoc = null;
            for (let i = 1; i <= total; i++) {
              document.getElementById('updf-progress-text').textContent = 'Rendering page ' + i + ' of ' + total + '...';
              document.getElementById('updf-progress-bar').style.width = Math.round((i / total) * 100) + '%';
              const page = await pdf.getPage(i);
              const vp = page.getViewport({ scale: 1.8 });
              const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
              const cx = c.getContext('2d'); cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, c.width, c.height);
              await page.render({ canvasContext: cx, viewport: vp }).promise;
              const imgData = c.toDataURL('image/jpeg', 0.92);
              const orient = vp.width > vp.height ? 'l' : 'p';
              if (!outDoc) outDoc = new jsPDF({ orientation: orient, unit: 'px', format: [vp.width, vp.height] });
              else outDoc.addPage([vp.width, vp.height], orient);
              outDoc.addImage(imgData, 'JPEG', 0, 0, vp.width, vp.height);
            }
            unlockedBlob = outDoc.output('blob');
            document.getElementById('updf-progress-box').style.display = 'none';
            document.getElementById('updf-out-name').textContent = srcFile.name.replace(/\\.pdf$/i, '') + '-unlocked.pdf';
            document.getElementById('updf-out-meta').textContent = total + ' page(s) • ' + (unlockedBlob.size / 1024).toFixed(1) + ' KB';
            document.getElementById('updf-result-view').style.display = 'block';
            document.getElementById('updf-dl-wrap').style.display = 'block';
            document.getElementById('updf-badge').style.display = 'inline-block';
            showToast('PDF unlocked successfully!', 'success');
          } catch (err) {
            document.getElementById('updf-progress-box').style.display = 'none';
            document.getElementById('updf-placeholder').style.display = 'block';
            if (err && err.name === 'PasswordException') {
              showToast('Incorrect password. Please enter the exact PDF password.', 'error');
            } else {
              showToast('Unlock failed: ' + (err.message || 'Check PDF file'), 'error');
            }
          } finally {
            btnAction.disabled = false;
            btnAction.textContent = '🔓 Unlock & Export Clean PDF';
          }
        });

        btnDl.addEventListener('click', () => {
          if (!unlockedBlob) return;
          const url = URL.createObjectURL(unlockedBlob);
          const a = document.createElement('a');
          a.href = url;
          a.download = srcFile.name.replace(/\\.pdf$/i, '') + '-unlocked.pdf';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
        });
      })();
    `
  },

  // 11. PDF to Excel Converter
  "pdf-to-excel": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
      <script>if(window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';</script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="p2e-dropzone">
            <input type="file" id="p2e-file" accept="application/pdf,.pdf">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><rect x="7" y="12" width="10" height="6" rx="1"/><line x1="12" y1="12" x2="12" y2="18"/><line x1="7" y1="15" x2="17" y2="15"/></svg>
            </div>
            <div class="dropzone-title">Upload PDF to Convert to Excel</div>
            <div class="dropzone-subtitle">Extract tables, rows &amp; columns into .xlsx or .csv locally (Max 100MB)</div>
          </div>

          <div id="p2e-file-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              <div>
                <div class="file-name" id="p2e-filename">document.pdf</div>
                <div class="file-meta" id="p2e-filesize">0 Pages</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-p2e-reset">Reset</button>
          </div>

          <div class="form-row" style="margin-top:1.25rem;">
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" for="p2e-mode">Table Detection Mode</label>
              <select class="form-control" id="p2e-mode">
                <option value="auto" selected>Smart Table Alignment (Auto Columns)</option>
                <option value="gap">Gap-Based Column Split</option>
                <option value="line">Single Column (Line by Line)</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" for="p2e-layout">Excel Sheet Layout</label>
              <select class="form-control" id="p2e-layout">
                <option value="combined" selected>Combine All Pages in 1 Sheet</option>
                <option value="per-page">One Sheet per PDF Page</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" for="p2e-gap">Column Gap Sensitivity</label>
              <select class="form-control" id="p2e-gap">
                <option value="8">Tight (Close Columns)</option>
                <option value="14" selected>Normal (Recommended)</option>
                <option value="24">Wide (Loose Spacing)</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" for="p2e-pages-range">Page Range (Optional)</label>
              <input type="text" class="form-control" id="p2e-pages-range" placeholder="All (or e.g. 1-5, 8)">
            </div>
          </div>

          <label style="display:flex; align-items:center; gap:0.5rem; font-size:0.875rem; margin-bottom:1rem; cursor:pointer; color:var(--text-main);">
            <input type="checkbox" id="p2e-parse-num" checked>
            <span>Auto-detect numbers &amp; amounts for Excel formulas</span>
          </label>

          <button type="button" class="btn btn-primary" id="btn-p2e-extract" style="width:100%;" disabled>
            🔍 Extract &amp; Preview Tables
          </button>

          <div id="p2e-stats-wrap" style="display:none; margin-top:1.25rem;">
            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-value" id="p2e-stat-pages">0</div>
                <div class="stat-label">Pages</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="p2e-stat-rows">0</div>
                <div class="stat-label">Rows Found</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="p2e-stat-cols">0</div>
                <div class="stat-label">Max Columns</div>
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:0.6rem; margin-top:1rem;">
              <button type="button" class="btn btn-success" id="btn-p2e-xlsx" style="flex:1 1 180px;">
                ⬇ Download Excel (.xlsx)
              </button>
              <button type="button" class="btn btn-secondary" id="btn-p2e-csv" style="flex:1 1 130px;">
                📄 Download .csv
              </button>
              <button type="button" class="btn btn-secondary" id="btn-p2e-copy" style="flex:1 1 130px;">
                📋 Copy Table
              </button>
            </div>
          </div>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column;">
            <div class="result-header">
              <span class="result-title">Extracted Spreadsheet Editor &amp; Preview</span>
              <span class="badge badge-primary" id="p2e-badge">Waiting for PDF</span>
            </div>

            <div id="p2e-sheet-tabs" style="display:none; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.6rem;"></div>

            <div id="p2e-edit-bar" style="display:none; flex-direction:column; gap:0.5rem; margin-bottom:0.65rem; padding:0.6rem; background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:var(--radius-md);">
              <div style="display:flex; flex-wrap:wrap; gap:0.35rem; align-items:center;">
                <button type="button" class="btn btn-sm btn-secondary" id="btn-p2e-add-row">➕ Add Row</button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-p2e-add-col">➕ Add Column</button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-p2e-all-rows">☑ All</button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-p2e-none-rows">☐ None</button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-p2e-purge-rows">🗑 Remove Unchecked</button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-p2e-restore">↺ Restore</button>
              </div>
              <div id="p2e-col-bar" style="display:flex; flex-wrap:wrap; gap:0.35rem; align-items:center; font-size:0.76rem;"></div>
              <div style="font-size:0.74rem; color:var(--text-muted);">Click any cell to edit • Uncheck or click ✕ to remove rows/columns before downloading Excel/CSV.</div>
            </div>

            <div id="p2e-preview" style="flex:1; min-height:360px; max-height:500px; overflow:auto; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:0.75rem; color:var(--text-muted); font-size:0.84rem;">
              <div style="text-align:center; padding:3rem 1rem;">
                Upload a PDF document to automatically detect rows &amp; columns, edit or remove items, and export to Microsoft Excel (.xlsx) or CSV.
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

        const dropzone = document.getElementById('p2e-dropzone');
        const fileInput = document.getElementById('p2e-file');
        const btnExtract = document.getElementById('btn-p2e-extract');
        const btnReset = document.getElementById('btn-p2e-reset');
        const btnXlsx = document.getElementById('btn-p2e-xlsx');
        const btnCsv = document.getElementById('btn-p2e-csv');
        const btnCopy = document.getElementById('btn-p2e-copy');
        const previewEl = document.getElementById('p2e-preview');
        const tabsEl = document.getElementById('p2e-sheet-tabs');
        const editBar = document.getElementById('p2e-edit-bar');
        const colBar = document.getElementById('p2e-col-bar');
        const badgeEl = document.getElementById('p2e-badge');

        let currentPdf = null;
        let baseName = 'smarthub-extracted';
        let extractedSheets = []; // [{ name, rows, origRows, rowKeep, colKeep }]
        let activeSheetIdx = 0;

        function escHtml(s) {
          return String(s == null ? '' : s).replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
        }

        function initSheetState(name, rows) {
          const cloned = rows.map(r => r.slice());
          const maxCols = cloned.reduce((m, r) => Math.max(m, r.length), 1);
          return {
            name: name,
            rows: cloned,
            origRows: rows.map(r => r.slice()),
            rowKeep: cloned.map(() => true),
            colKeep: new Array(maxCols).fill(true)
          };
        }

        function getKeptSheets() {
          return extractedSheets.map(s => {
            const keptColIdxs = [];
            for (let c = 0; c < s.colKeep.length; c++) {
              if (s.colKeep[c]) keptColIdxs.push(c);
            }
            const keptRows = [];
            for (let r = 0; r < s.rows.length; r++) {
              if (!s.rowKeep[r]) continue;
              keptRows.push(keptColIdxs.map(c => s.rows[r][c] !== undefined ? s.rows[r][c] : ''));
            }
            return { name: s.name, rows: keptRows };
          }).filter(s => s.rows.length > 0 && s.rows[0].length > 0);
        }

        function updateLiveStats() {
          const kept = getKeptSheets();
          const totalRows = kept.reduce((sum, s) => sum + s.rows.length, 0);
          const maxCols = kept.reduce((m, s) => Math.max(m, s.rows.reduce((rm, r) => Math.max(rm, r.length), 0)), 0);
          document.getElementById('p2e-stat-rows').textContent = totalRows;
          document.getElementById('p2e-stat-cols').textContent = maxCols;
          badgeEl.textContent = totalRows + ' Kept Rows';
          badgeEl.className = totalRows > 0 ? 'badge badge-success' : 'badge badge-warning';
        }

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) loadPdf(e.dataTransfer.files[0]);
        });
        fileInput.addEventListener('change', (e) => {
          if (e.target.files.length) loadPdf(e.target.files[0]);
        });

        async function loadPdf(file) {
          if (file.type !== 'application/pdf' && !/\\.pdf$/i.test(file.name)) {
            showToast('Please select a valid PDF file (.pdf).', 'error');
            return;
          }
          if (file.size > 100 * 1024 * 1024) {
            showToast('PDF is larger than 100MB. Please choose a smaller file.', 'error');
            return;
          }
          baseName = file.name.replace(/\\.pdf$/i, '') || 'pdf-table';
          document.getElementById('p2e-filename').textContent = file.name;
          try {
            const buf = await file.arrayBuffer();
            currentPdf = await pdfjsLib.getDocument({ data: buf }).promise;
            document.getElementById('p2e-filesize').textContent = currentPdf.numPages + ' Page(s) • ' + (file.size / 1024).toFixed(1) + ' KB';
            dropzone.style.display = 'none';
            document.getElementById('p2e-file-info').style.display = 'flex';
            btnExtract.disabled = false;
            await runExtraction();
          } catch (err) {
            currentPdf = null;
            showToast('Could not read PDF. If password-protected, unlock it first.', 'error');
          }
        }

        btnReset.addEventListener('click', () => {
          currentPdf = null;
          extractedSheets = [];
          activeSheetIdx = 0;
          fileInput.value = '';
          dropzone.style.display = 'flex';
          document.getElementById('p2e-file-info').style.display = 'none';
          document.getElementById('p2e-stats-wrap').style.display = 'none';
          tabsEl.style.display = 'none';
          tabsEl.innerHTML = '';
          editBar.style.display = 'none';
          btnExtract.disabled = true;
          badgeEl.textContent = 'Waiting for PDF';
          badgeEl.className = 'badge badge-primary';
          previewEl.innerHTML = '<div style="text-align:center; padding:3rem 1rem;">Upload a PDF document to automatically detect rows &amp; columns, edit or remove items, and export to Microsoft Excel (.xlsx) or CSV.</div>';
        });

        function parsePageSelection(rangeStr, total) {
          const clean = (rangeStr || '').trim();
          if (!clean || /^all$/i.test(clean)) {
            const arr = [];
            for (let i = 1; i <= total; i++) arr.push(i);
            return arr;
          }
          const set = new Set();
          clean.split(',').forEach(part => {
            const m = part.trim().match(/^(\\d+)\\s*-\\s*(\\d+)$/);
            if (m) {
              const a = Math.max(1, parseInt(m[1], 10));
              const b = Math.min(total, parseInt(m[2], 10));
              for (let p = Math.min(a, b); p <= Math.max(a, b); p++) set.add(p);
            } else {
              const n = parseInt(part.trim(), 10);
              if (n >= 1 && n <= total) set.add(n);
            }
          });
          const res = Array.from(set).sort((a, b) => a - b);
          if (!res.length) {
            for (let i = 1; i <= total; i++) res.push(i);
          }
          return res;
        }

        function buildRowsFromTextContent(textContent, mode, gapPx) {
          const items = [];
          (textContent.items || []).forEach(it => {
            if (!it.str || !it.str.trim()) return;
            items.push({
              str: it.str,
              x: it.transform[4],
              y: it.transform[5],
              w: Math.max(it.width || 0, 1)
            });
          });
          if (!items.length) return [];

          items.sort((a, b) => (b.y - a.y) || (a.x - b.x));

          const rawRows = [];
          items.forEach(it => {
            let target = rawRows.find(r => Math.abs(r.y - it.y) <= 4.5);
            if (!target) {
              target = { y: it.y, items: [] };
              rawRows.push(target);
            }
            target.items.push(it);
          });
          rawRows.sort((a, b) => b.y - a.y);

          const tokenizedRows = rawRows.map(r => {
            r.items.sort((a, b) => a.x - b.x);
            const cells = [];
            r.items.forEach(it => {
              const txt = it.str.replace(/\\s+/g, ' ');
              if (!cells.length) {
                cells.push({ x: it.x, endX: it.x + it.w, text: txt.trim() });
                return;
              }
              const prev = cells[cells.length - 1];
              const gap = it.x - prev.endX;
              if (mode !== 'line' && gap > gapPx) {
                cells.push({ x: it.x, endX: it.x + it.w, text: txt.trim() });
              } else {
                const needSpace = gap > 1.5 && prev.text && !prev.text.endsWith(' ') && !txt.startsWith(' ');
                prev.text += (needSpace ? ' ' : '') + txt.trim();
                prev.endX = Math.max(prev.endX, it.x + it.w);
              }
            });
            return cells.filter(c => c.text.length > 0);
          }).filter(r => r.length > 0);

          if (mode === 'line') {
            return tokenizedRows.map(r => [r.map(c => c.text).join(' ').trim()]);
          }

          if (mode === 'gap') {
            return tokenizedRows.map(r => r.map(c => c.text));
          }

          const allXs = [];
          tokenizedRows.forEach(r => r.forEach(c => allXs.push(c.x)));
          allXs.sort((a, b) => a - b);

          const anchors = [];
          const clusterTol = Math.max(12, gapPx * 1.1);
          allXs.forEach(x => {
            if (!anchors.length || (x - anchors[anchors.length - 1]) > clusterTol) {
              anchors.push(x);
            }
          });

          const grid = tokenizedRows.map(r => {
            const rowArr = new Array(anchors.length).fill('');
            r.forEach(cell => {
              let bestIdx = 0;
              let bestDist = Infinity;
              for (let i = 0; i < anchors.length; i++) {
                const d = Math.abs(cell.x - anchors[i]);
                if (d < bestDist) {
                  bestDist = d;
                  bestIdx = i;
                }
              }
              while (bestIdx < rowArr.length && rowArr[bestIdx] !== '') {
                bestIdx++;
              }
              if (bestIdx >= rowArr.length) rowArr.push(cell.text);
              else rowArr[bestIdx] = cell.text;
            });
            return rowArr;
          });

          const maxCols = grid.reduce((m, r) => Math.max(m, r.length), 0);
          const keepCol = [];
          for (let c = 0; c < maxCols; c++) {
            const hasVal = grid.some(r => r[c] && String(r[c]).trim() !== '');
            if (hasVal) keepCol.push(c);
          }
          return grid.map(r => keepCol.map(c => r[c] || ''));
        }

        function formatCellValue(val, autoNum) {
          const s = String(val == null ? '' : val).trim();
          if (!autoNum || !s) return s;
          if (/^0\\d+$/.test(s)) return s;
          const noComma = s.replace(/,/g, '');
          if (/^-?\\d+(\\.\\d+)?$/.test(noComma)) {
            const num = Number(noComma);
            if (Number.isFinite(num) && Math.abs(num) < 1e15) return num;
          }
          return s;
        }

        async function runExtraction() {
          if (!currentPdf) return;
          const mode = document.getElementById('p2e-mode').value;
          const layout = document.getElementById('p2e-layout').value;
          const gapPx = parseFloat(document.getElementById('p2e-gap').value) || 14;
          const autoNum = document.getElementById('p2e-parse-num').checked;
          const pagesToRead = parsePageSelection(document.getElementById('p2e-pages-range').value, currentPdf.numPages);

          btnExtract.disabled = true;
          btnExtract.textContent = 'Extracting Tables...';
          previewEl.innerHTML = '<div style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">Scanning PDF layout and aligning columns...</div>';

          try {
            const pageTables = [];
            for (let idx = 0; idx < pagesToRead.length; idx++) {
              const pNum = pagesToRead[idx];
              const page = await currentPdf.getPage(pNum);
              const tc = await page.getTextContent();
              const rows = buildRowsFromTextContent(tc, mode, gapPx).map(r => r.map(c => formatCellValue(c, autoNum)));
              if (rows.length) {
                pageTables.push({ pageNum: pNum, rows: rows });
              }
            }

            if (!pageTables.length) {
              extractedSheets = [];
              document.getElementById('p2e-stats-wrap').style.display = 'none';
              tabsEl.style.display = 'none';
              editBar.style.display = 'none';
              badgeEl.textContent = 'No Text Found';
              badgeEl.className = 'badge badge-warning';
              previewEl.innerHTML = '<div style="text-align:center; padding:2.5rem 1rem; color:var(--text-muted);"><strong>No selectable text or table data found.</strong><br>This PDF may be a scanned image. Try our <em>PDF to JPG</em> or <em>Document Scanner</em> tool.</div>';
              showToast('No selectable table text found in PDF.', 'info');
              return;
            }

            if (layout === 'combined') {
              const allRows = [];
              pageTables.forEach((pt, idx) => {
                if (idx > 0 && pageTables.length > 1) {
                  allRows.push(['--- Page ' + pt.pageNum + ' ---']);
                }
                pt.rows.forEach(r => allRows.push(r));
              });
              extractedSheets = [initSheetState('Extracted Data', allRows)];
            } else {
              extractedSheets = pageTables.map(pt => initSheetState('Page ' + pt.pageNum, pt.rows));
            }

            activeSheetIdx = 0;
            document.getElementById('p2e-stat-pages').textContent = pageTables.length;
            document.getElementById('p2e-stats-wrap').style.display = 'block';
            editBar.style.display = 'flex';

            renderTabsAndPreview();
            const keptRowsCount = getKeptSheets().reduce((s, sh) => s + sh.rows.length, 0);
            showToast('Extracted ' + keptRowsCount + ' rows! Edit or remove any rows/columns before exporting.', 'success');
            if (typeof trackToolEvent === 'function') trackToolEvent('tool_use', 'pdf-to-excel');
          } catch (err) {
            previewEl.innerHTML = '<div style="color:#ef4444; padding:1.5rem;">Extraction failed: ' + escHtml(err.message || 'Unknown error') + '</div>';
            showToast('Failed to extract PDF tables.', 'error');
          } finally {
            btnExtract.disabled = false;
            btnExtract.textContent = '🔄 Re-Extract & Refresh Preview';
          }
        }

        function renderTabsAndPreview() {
          if (!extractedSheets.length) return;
          if (extractedSheets.length > 1) {
            tabsEl.style.display = 'flex';
            tabsEl.innerHTML = extractedSheets.map((s, idx) =>
              '<button type="button" class="btn btn-sm ' + (idx === activeSheetIdx ? 'btn-primary' : 'btn-secondary') + '" data-sheet-idx="' + idx + '">' + escHtml(s.name) + ' (' + s.rows.length + ')</button>'
            ).join('');
            tabsEl.querySelectorAll('button').forEach(btn => {
              btn.addEventListener('click', () => {
                activeSheetIdx = parseInt(btn.getAttribute('data-sheet-idx'), 10);
                renderTabsAndPreview();
              });
            });
          } else {
            tabsEl.style.display = 'none';
            tabsEl.innerHTML = '';
          }

          const sheet = extractedSheets[activeSheetIdx];
          const maxCols = sheet.colKeep.length;
          colBar.innerHTML = '<span style="font-weight:700; color:var(--text-main); margin-right:0.25rem;">Columns:</span>' +
            sheet.colKeep.map((keep, c) => {
              const rawLbl = sheet.rows[0] && sheet.rows[0][c] !== undefined && String(sheet.rows[0][c]).trim() ? String(sheet.rows[0][c]).trim().slice(0, 18) : ('Col ' + (c + 1));
              return '<span style="display:inline-flex; align-items:center; gap:0.25rem; padding:2px 7px; border-radius:999px; border:1px solid var(--border-color); background:' + (keep ? 'var(--bg-surface)' : 'transparent') + '; opacity:' + (keep ? '1' : '0.5') + ';">' +
                '<label style="display:inline-flex; align-items:center; gap:0.25rem; cursor:pointer; margin:0;">' +
                '<input type="checkbox" class="p2e-col-chk" data-col="' + c + '"' + (keep ? ' checked' : '') + '>' +
                '<span>' + escHtml(rawLbl) + '</span></label>' +
                '<button type="button" class="p2e-col-del" data-col="' + c + '" title="Remove column permanently" style="border:none; background:none; color:#ef4444; font-weight:700; cursor:pointer; padding:0 2px; line-height:1;">✕</button></span>';
            }).join('');

          function removeColumnAt(c) {
            if (sheet.colKeep.length <= 1) {
              showToast('At least 1 column is required.', 'info');
              return;
            }
            sheet.rows.forEach(r => { if (c < r.length) r.splice(c, 1); });
            sheet.colKeep.splice(c, 1);
            renderTabsAndPreview();
          }

          colBar.querySelectorAll('.p2e-col-chk').forEach(chk => {
            chk.addEventListener('change', () => {
              const c = parseInt(chk.getAttribute('data-col'), 10);
              sheet.colKeep[c] = chk.checked;
              renderTabsAndPreview();
            });
          });
          colBar.querySelectorAll('.p2e-col-del').forEach(btn => {
            btn.addEventListener('click', () => {
              removeColumnAt(parseInt(btn.getAttribute('data-col'), 10));
            });
          });

          const limit = Math.min(sheet.rows.length, 300);
          let html = '<table style="width:100%; border-collapse:collapse; font-size:0.8rem; color:var(--text-main);">';
          html += '<thead><tr style="background:var(--bg-surface-alt); font-size:0.72rem; color:var(--text-muted);">';
          html += '<th style="border:1px solid var(--border-color); padding:3px 6px; text-align:center;">Row</th>';
          for (let c = 0; c < maxCols; c++) {
            if (!sheet.colKeep[c]) continue;
            html += '<th style="border:1px solid var(--border-color); padding:3px 6px; text-align:left; white-space:nowrap;">' +
              '<div style="display:flex; align-items:center; justify-content:space-between; gap:0.35rem;">' +
              '<span>Col ' + (c + 1) + '</span>' +
              '<button type="button" class="p2e-col-del-tbl" data-col="' + c + '" title="Remove column" style="border:none; background:none; color:#ef4444; font-weight:700; cursor:pointer; padding:0 2px;">✕</button>' +
              '</div></th>';
          }
          html += '</tr></thead><tbody>';
          for (let r = 0; r < limit; r++) {
            const row = sheet.rows[r];
            const isFirst = r === 0;
            const keepRow = sheet.rowKeep[r];
            html += '<tr style="background:' + (isFirst ? 'rgba(37,99,235,0.08)' : (r % 2 === 1 ? 'var(--bg-surface-alt)' : 'transparent')) + '; opacity:' + (keepRow ? '1' : '0.4') + '; ' + (keepRow ? '' : 'text-decoration:line-through;') + '">';
            html += '<td style="border:1px solid var(--border-color); padding:4px 6px; white-space:nowrap; width:1%; text-align:center;">' +
              '<input type="checkbox" class="p2e-row-chk" data-row="' + r + '"' + (keepRow ? ' checked' : '') + ' title="Keep or exclude row" style="vertical-align:middle; cursor:pointer;"> ' +
              '<button type="button" class="p2e-row-del" data-row="' + r + '" title="Remove row" style="border:none; background:none; color:#ef4444; font-weight:700; cursor:pointer; padding:0 3px;">✕</button></td>';
            for (let c = 0; c < maxCols; c++) {
              if (!sheet.colKeep[c]) continue;
              const val = row[c] !== undefined ? row[c] : '';
              const tag = isFirst ? 'th' : 'td';
              html += '<' + tag + ' contenteditable="true" data-r="' + r + '" data-c="' + c + '" class="p2e-cell" style="border:1px solid var(--border-color); padding:5px 8px; text-align:left; min-width:70px; outline:none;">' + escHtml(val) + '</' + tag + '>';
            }
            html += '</tr>';
          }
          html += '</tbody></table>';
          if (sheet.rows.length > limit) {
            html += '<div style="padding:0.65rem; text-align:center; font-size:0.78rem; color:var(--text-muted);">Showing first ' + limit + ' of ' + sheet.rows.length + ' rows. All kept rows will be exported.</div>';
          }
          previewEl.innerHTML = html;

          previewEl.querySelectorAll('.p2e-col-del-tbl').forEach(btn => {
            btn.addEventListener('click', () => {
              removeColumnAt(parseInt(btn.getAttribute('data-col'), 10));
            });
          });

          previewEl.querySelectorAll('.p2e-cell').forEach(cell => {
            cell.addEventListener('input', () => {
              const r = parseInt(cell.getAttribute('data-r'), 10);
              const c = parseInt(cell.getAttribute('data-c'), 10);
              const autoNum = document.getElementById('p2e-parse-num').checked;
              sheet.rows[r][c] = formatCellValue(cell.textContent, autoNum);
            });
          });
          previewEl.querySelectorAll('.p2e-row-chk').forEach(chk => {
            chk.addEventListener('change', () => {
              const r = parseInt(chk.getAttribute('data-row'), 10);
              sheet.rowKeep[r] = chk.checked;
              renderTabsAndPreview();
            });
          });
          previewEl.querySelectorAll('.p2e-row-del').forEach(btn => {
            btn.addEventListener('click', () => {
              const r = parseInt(btn.getAttribute('data-row'), 10);
              sheet.rows.splice(r, 1);
              sheet.rowKeep.splice(r, 1);
              renderTabsAndPreview();
            });
          });

          updateLiveStats();
        }

        document.getElementById('btn-p2e-add-row').addEventListener('click', () => {
          const s = extractedSheets[activeSheetIdx];
          if (!s) return;
          s.rows.push(new Array(s.colKeep.length).fill(''));
          s.rowKeep.push(true);
          renderTabsAndPreview();
        });
        document.getElementById('btn-p2e-add-col').addEventListener('click', () => {
          const s = extractedSheets[activeSheetIdx];
          if (!s) return;
          const newIdx = s.colKeep.length + 1;
          if (!s.rows.length) {
            s.rows.push(['Column ' + newIdx]);
            s.rowKeep.push(true);
          } else {
            s.rows.forEach((r, idx) => {
              while (r.length < s.colKeep.length) r.push('');
              r.push(idx === 0 ? ('Column ' + newIdx) : '');
            });
          }
          s.colKeep.push(true);
          renderTabsAndPreview();
          showToast('Added Column ' + newIdx + '!', 'success');
        });
        document.getElementById('btn-p2e-all-rows').addEventListener('click', () => {
          const s = extractedSheets[activeSheetIdx];
          if (!s) return;
          s.rowKeep = s.rows.map(() => true);
          s.colKeep = s.colKeep.map(() => true);
          renderTabsAndPreview();
        });
        document.getElementById('btn-p2e-none-rows').addEventListener('click', () => {
          const s = extractedSheets[activeSheetIdx];
          if (!s) return;
          s.rowKeep = s.rows.map(() => false);
          renderTabsAndPreview();
        });
        document.getElementById('btn-p2e-purge-rows').addEventListener('click', () => {
          const s = extractedSheets[activeSheetIdx];
          if (!s) return;
          const keptCols = [];
          s.colKeep.forEach((k, c) => { if (k) keptCols.push(c); });
          if (!keptCols.length) {
            showToast('Keep at least 1 column before removing unchecked items.', 'error');
            return;
          }
          const nextRows = [], nextKeep = [];
          s.rows.forEach((r, idx) => {
            if (s.rowKeep[idx]) {
              nextRows.push(keptCols.map(c => r[c] !== undefined ? r[c] : ''));
              nextKeep.push(true);
            }
          });
          s.rows = nextRows;
          s.rowKeep = nextKeep;
          s.colKeep = keptCols.map(() => true);
          renderTabsAndPreview();
          showToast('Removed unchecked rows & columns.', 'info');
        });
        document.getElementById('btn-p2e-restore').addEventListener('click', () => {
          const s = extractedSheets[activeSheetIdx];
          if (!s) return;
          s.rows = s.origRows.map(r => r.slice());
          const maxCols = s.rows.reduce((m, r) => Math.max(m, r.length), 1);
          s.rowKeep = s.rows.map(() => true);
          s.colKeep = new Array(maxCols).fill(true);
          renderTabsAndPreview();
          showToast('Restored original extracted rows & columns.', 'success');
        });

        btnExtract.addEventListener('click', runExtraction);
        ['p2e-mode', 'p2e-layout', 'p2e-gap', 'p2e-parse-num'].forEach(id => {
          document.getElementById(id).addEventListener('change', () => { if (currentPdf) runExtraction(); });
        });

        btnXlsx.addEventListener('click', () => {
          const kept = getKeptSheets();
          if (!kept.length) {
            showToast('No kept rows or columns selected to export.', 'error');
            return;
          }
          if (typeof XLSX === 'undefined') {
            showToast('Excel library is still loading. Try again in a moment.', 'error');
            return;
          }
          const wb = XLSX.utils.book_new();
          kept.forEach((s, idx) => {
            const ws = XLSX.utils.aoa_to_sheet(s.rows);
            const maxCols = s.rows.reduce((m, r) => Math.max(m, r.length), 0);
            const colWidths = [];
            for (let c = 0; c < maxCols; c++) {
              let maxLen = 10;
              for (let r = 0; r < Math.min(s.rows.length, 200); r++) {
                const len = String(s.rows[r][c] || '').length;
                if (len + 2 > maxLen) maxLen = len + 2;
              }
              colWidths.push({ wch: Math.min(48, maxLen) });
            }
            ws['!cols'] = colWidths;
            const safeName = (s.name || ('Sheet ' + (idx + 1))).replace(/[\\\\/:*?\\[\\]]/g, '_').slice(0, 31);
            XLSX.utils.book_append_sheet(wb, ws, safeName);
          });
          XLSX.writeFile(wb, baseName + '.xlsx');
          showToast('Excel (.xlsx) downloaded!', 'success');
        });

        btnCsv.addEventListener('click', () => {
          const kept = getKeptSheets();
          if (!kept.length) {
            showToast('No kept rows or columns selected to export.', 'error');
            return;
          }
          const sheet = kept[Math.min(activeSheetIdx, kept.length - 1)] || kept[0];
          const csv = sheet.rows.map(r => r.map(cell => {
            const str = String(cell == null ? '' : cell);
            return /[",\\n\\r]/.test(str) ? '"' + str.replace(/"/g, '""') + '"' : str;
          }).join(',')).join('\\r\\n');
          const blob = new Blob(['\\ufeff', csv], { type: 'text/csv;charset=utf-8;' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = baseName + (kept.length > 1 ? '-' + sheet.name.toLowerCase().replace(/\\s+/g, '-') : '') + '.csv';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
          showToast('CSV downloaded!', 'success');
        });

        btnCopy.addEventListener('click', () => {
          const kept = getKeptSheets();
          if (!kept.length) {
            showToast('No kept rows or columns selected to copy.', 'error');
            return;
          }
          const sheet = kept[Math.min(activeSheetIdx, kept.length - 1)] || kept[0];
          const tsv = sheet.rows.map(r => r.map(c => String(c == null ? '' : c).replace(/\\t|\\n/g, ' ')).join('\\t')).join('\\n');
          copyToClipboard(tsv, btnCopy);
        });
      })();
    `
  },

  // 12. Excel to PDF Converter
  "excel-to-pdf": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="e2p-dropzone">
            <input type="file" id="e2p-file" accept=".xlsx,.xls,.csv,.tsv,.ods,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>
            </div>
            <div class="dropzone-title">Upload Excel (.xlsx / .xls) or CSV File</div>
            <div class="dropzone-subtitle">Convert multi-sheet spreadsheets into formatted, printable PDFs</div>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:0.75rem;">
            <button type="button" class="btn btn-sm btn-secondary" id="btn-e2p-sample" style="flex:1;">🧪 Load Sample Sheet</button>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-e2p-toggle-paste" style="flex:1;">📋 Paste CSV / Excel Data</button>
          </div>

          <div id="e2p-paste-wrap" style="display:none; margin-top:0.75rem;">
            <textarea class="form-control" id="e2p-paste-text" rows="5" placeholder="Paste Excel cells or CSV rows here (comma or tab separated)..."></textarea>
            <button type="button" class="btn btn-sm btn-primary" id="btn-e2p-load-paste" style="margin-top:0.5rem; width:100%;">Load Pasted Data into Preview</button>
          </div>

          <div id="e2p-file-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
              <div>
                <div class="file-name" id="e2p-filename">spreadsheet.xlsx</div>
                <div class="file-meta" id="e2p-meta">0 Sheets</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-e2p-reset">Reset</button>
          </div>

          <div class="form-row" style="margin-top:1.25rem;">
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" for="e2p-sheets-mode">Sheets to Export</label>
              <select class="form-control" id="e2p-sheets-mode">
                <option value="all" selected>All Sheets in Workbook</option>
                <option value="active">Active Sheet Only</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" for="e2p-pagesize">Page Size</label>
              <select class="form-control" id="e2p-pagesize">
                <option value="a4" selected>A4</option>
                <option value="letter">US Letter</option>
                <option value="legal">Legal</option>
                <option value="a3">A3 (Wide Tables)</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" for="e2p-orient">Orientation</label>
              <select class="form-control" id="e2p-orient">
                <option value="auto" selected>Auto-Fit (Landscape if Wide)</option>
                <option value="landscape">Landscape</option>
                <option value="portrait">Portrait</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" for="e2p-theme">Table Style Theme</label>
              <select class="form-control" id="e2p-theme">
                <option value="striped" selected>Modern Striped (Blue Header)</option>
                <option value="grid">Classic Excel Grid</option>
                <option value="plain">Minimal Clean</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" for="e2p-fontsize">Font Size</label>
              <select class="form-control" id="e2p-fontsize">
                <option value="8">Compact (8pt)</option>
                <option value="9.5" selected>Standard (9.5pt)</option>
                <option value="11">Large (11pt)</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label" for="e2p-engine">PDF Rendering Mode</label>
              <select class="form-control" id="e2p-engine">
                <option value="auto" selected>Auto (Vector / Unicode Safe)</option>
                <option value="vector">Crisp Vector Text (English)</option>
                <option value="visual">Visual Mode (Hindi / Gujarati / Emoji)</option>
              </select>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.45rem; margin-bottom:1.15rem; font-size:0.875rem; color:var(--text-main);">
            <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
              <input type="checkbox" id="e2p-header" checked>
              <span>Use first row as repeated table header</span>
            </label>
            <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
              <input type="checkbox" id="e2p-title" checked>
              <span>Show sheet title &amp; page numbers on PDF</span>
            </label>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
            <button type="button" class="btn btn-primary" id="btn-e2p-convert" style="flex:2 1 200px;" disabled>
              ⬇ Convert &amp; Download PDF
            </button>
            <button type="button" class="btn btn-secondary" id="btn-e2p-print" style="flex:1 1 130px;" disabled>
              🖨️ Print PDF
            </button>
          </div>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column;">
            <div class="result-header">
              <span class="result-title">Edit &amp; Preview Before PDF Download</span>
              <span class="badge badge-primary" id="e2p-badge">Upload Excel / CSV</span>
            </div>

            <div id="e2p-sheet-tabs" style="display:none; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.6rem;"></div>

            <div id="e2p-edit-bar" style="display:none; flex-direction:column; gap:0.5rem; margin-bottom:0.65rem; padding:0.6rem; background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:var(--radius-md);">
              <div style="display:flex; flex-wrap:wrap; gap:0.4rem; align-items:center;">
                <input type="text" class="form-control" id="e2p-sheet-title" placeholder="PDF Sheet Title..." style="flex:1 1 160px; padding:0.35rem 0.6rem; font-size:0.82rem;">
                <label style="display:inline-flex; align-items:center; gap:0.3rem; font-size:0.78rem; color:var(--text-main); cursor:pointer;">
                  <input type="checkbox" id="e2p-sheet-keep" checked>
                  <span>Include Sheet</span>
                </label>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:0.35rem; align-items:center;">
                <button type="button" class="btn btn-sm btn-secondary" id="btn-e2p-add-row">➕ Add Row</button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-e2p-add-col">➕ Add Column</button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-e2p-all-rows">☑ All</button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-e2p-none-rows">☐ None</button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-e2p-purge-rows">🗑 Remove Unchecked</button>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-e2p-restore">↺ Restore</button>
              </div>
              <div id="e2p-col-bar" style="display:flex; flex-wrap:wrap; gap:0.35rem; align-items:center; font-size:0.76rem;"></div>
              <div style="font-size:0.74rem; color:var(--text-muted);">Click any cell to edit text • Uncheck or click ✕ to remove rows/columns, then download PDF.</div>
            </div>

            <div id="e2p-preview" style="flex:1; background:#ffffff; color:#0f172a; border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1rem; min-height:380px; max-height:520px; overflow:auto; font-size:0.82rem;">
              <div style="text-align:center; padding:3rem 1rem; color:#64748b;">
                Upload an <strong>.xlsx</strong>, <strong>.xls</strong>, or <strong>.csv</strong> spreadsheet (or load sample data) to edit rows/columns and download a clean PDF.
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        const dropzone = document.getElementById('e2p-dropzone');
        const fileInput = document.getElementById('e2p-file');
        const btnConvert = document.getElementById('btn-e2p-convert');
        const btnPrint = document.getElementById('btn-e2p-print');
        const btnReset = document.getElementById('btn-e2p-reset');
        const btnSample = document.getElementById('btn-e2p-sample');
        const btnTogglePaste = document.getElementById('btn-e2p-toggle-paste');
        const btnLoadPaste = document.getElementById('btn-e2p-load-paste');
        const pasteWrap = document.getElementById('e2p-paste-wrap');
        const previewEl = document.getElementById('e2p-preview');
        const tabsEl = document.getElementById('e2p-sheet-tabs');
        const editBar = document.getElementById('e2p-edit-bar');
        const colBar = document.getElementById('e2p-col-bar');
        const sheetTitleInp = document.getElementById('e2p-sheet-title');
        const sheetKeepChk = document.getElementById('e2p-sheet-keep');
        const badgeEl = document.getElementById('e2p-badge');

        let sheets = []; // [{ name, origName, keep, rows, origRows, rowKeep, colKeep }]
        let activeIdx = 0;
        let baseName = 'smarthub-spreadsheet';

        function escHtml(s) {
          return String(s == null ? '' : s).replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
        }

        function cleanRows(aoa) {
          const rows = (aoa || []).map(r => Array.isArray(r) ? r.map(c => c == null ? '' : String(c)) : []);
          while (rows.length && rows[rows.length - 1].every(c => !c.trim())) rows.pop();
          const maxCols = rows.reduce((m, r) => {
            let last = r.length - 1;
            while (last >= 0 && !String(r[last] || '').trim()) last--;
            return Math.max(m, last + 1);
          }, 0);
          return rows.map(r => {
            const out = [];
            for (let i = 0; i < maxCols; i++) out.push(r[i] !== undefined ? r[i] : '');
            return out;
          });
        }

        function initSheet(name, rows) {
          const cloned = rows.map(r => r.slice());
          const maxCols = cloned.reduce((m, r) => Math.max(m, r.length), 1);
          return {
            name: name,
            origName: name,
            keep: true,
            rows: cloned,
            origRows: rows.map(r => r.slice()),
            rowKeep: cloned.map(() => true),
            colKeep: new Array(maxCols).fill(true)
          };
        }

        function getKeptSheetData(s) {
          const keptCols = [];
          for (let c = 0; c < s.colKeep.length; c++) {
            if (s.colKeep[c]) keptCols.push(c);
          }
          const keptRows = [];
          for (let r = 0; r < s.rows.length; r++) {
            if (!s.rowKeep[r]) continue;
            keptRows.push(keptCols.map(c => s.rows[r][c] !== undefined ? s.rows[r][c] : ''));
          }
          return { name: s.name, rows: keptRows };
        }

        function getExportSheets() {
          const sheetsMode = document.getElementById('e2p-sheets-mode').value;
          const list = sheetsMode === 'active' ? (sheets[activeIdx] ? [sheets[activeIdx]] : []) : sheets.filter(s => s.keep !== false);
          return list.map(getKeptSheetData).filter(s => s.rows.length > 0 && s.rows[0].length > 0);
        }

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) handleExcelFile(e.dataTransfer.files[0]);
        });
        fileInput.addEventListener('change', (e) => {
          if (e.target.files.length) handleExcelFile(e.target.files[0]);
        });

        async function handleExcelFile(file) {
          if (typeof XLSX === 'undefined') {
            showToast('Spreadsheet parser is still loading. Try again in a moment.', 'error');
            return;
          }
          if (!/\\.(xlsx|xls|csv|tsv|ods|txt)$/i.test(file.name)) {
            showToast('Please upload a valid .xlsx, .xls, .csv, or .ods file.', 'error');
            return;
          }
          baseName = file.name.replace(/\\.[^/.]+$/, '') || 'spreadsheet';
          try {
            const buf = await file.arrayBuffer();
            const wb = XLSX.read(buf, { type: 'array' });
            const parsed = [];
            wb.SheetNames.forEach(name => {
              const ws = wb.Sheets[name];
              const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '', raw: false });
              const rows = cleanRows(aoa);
              if (rows.length) parsed.push(initSheet(name, rows));
            });
            if (!parsed.length) {
              showToast('This spreadsheet appears to be empty.', 'error');
              return;
            }
            sheets = parsed;
            activeIdx = 0;
            document.getElementById('e2p-filename').textContent = file.name;
            document.getElementById('e2p-meta').textContent = sheets.length + ' Sheet(s) • ' + (file.size / 1024).toFixed(1) + ' KB';
            dropzone.style.display = 'none';
            document.getElementById('e2p-file-info').style.display = 'flex';
            pasteWrap.style.display = 'none';
            editBar.style.display = 'flex';
            btnConvert.disabled = false;
            btnPrint.disabled = false;
            renderPreview();
            showToast('Loaded ' + sheets.length + ' sheet(s)! Edit or remove rows/columns before downloading PDF.', 'success');
          } catch (err) {
            showToast('Failed to read file: ' + (err.message || 'Invalid spreadsheet'), 'error');
          }
        }

        btnTogglePaste.addEventListener('click', () => {
          pasteWrap.style.display = pasteWrap.style.display === 'none' ? 'block' : 'none';
        });

        btnLoadPaste.addEventListener('click', () => {
          const raw = document.getElementById('e2p-paste-text').value.trim();
          if (!raw) {
            showToast('Please paste CSV or tab-separated data first.', 'error');
            return;
          }
          const lines = raw.split(/\\r?\\n/).filter(Boolean);
          const sep = lines[0].includes('\\t') ? '\\t' : ',';
          const aoa = lines.map(line => {
            if (sep === '\\t') return line.split('\\t');
            const res = [];
            let cur = '', inQ = false;
            for (let i = 0; i < line.length; i++) {
              const ch = line[i];
              if (ch === '"') {
                if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
                else inQ = !inQ;
              } else if (ch === ',' && !inQ) {
                res.push(cur); cur = '';
              } else {
                cur += ch;
              }
            }
            res.push(cur);
            return res;
          });
          const rows = cleanRows(aoa);
          sheets = [initSheet('Pasted Sheet', rows)];
          activeIdx = 0;
          baseName = 'pasted-spreadsheet';
          editBar.style.display = 'flex';
          btnConvert.disabled = false;
          btnPrint.disabled = false;
          renderPreview();
          showToast('Loaded ' + rows.length + ' pasted rows!', 'success');
        });

        btnSample.addEventListener('click', () => {
          sheets = [
            initSheet('Monthly Sales Report', [
              ['Invoice #', 'Date', 'Customer Name', 'Product / Service', 'Qty', 'Unit Price', 'GST (18%)', 'Total'],
              ['INV-101', '2026-12-01', 'Patel Agro Traders', 'Rotavator Blades Set', '4', '3500', '2520', '16520'],
              ['INV-102', '2026-12-03', 'Sharma Hardware', 'Hydraulic Pipe Kit', '2', '4800', '1728', '11328'],
              ['INV-103', '2026-12-05', 'Kisan Seva Kendra', 'NPK Fertilizer 50kg', '25', '1350', '1687.5', '35437.5'],
              ['INV-104', '2026-12-08', 'Verma Dairy Farm', 'Chaff Cutter Motor', '1', '14500', '2610', '17110'],
              ['INV-105', '2026-12-12', 'Rana Transport', 'Tractor Service Pack', '3', '2200', '1188', '7788']
            ]),
            initSheet('Summary', [
              ['Category', 'Orders', 'Total Revenue'],
              ['Agri Machinery', '3', '41418'],
              ['Farm Inputs', '1', '35437.5'],
              ['Transport Service', '1', '7788']
            ])
          ];
          activeIdx = 0;
          baseName = 'sample-sales-report';
          document.getElementById('e2p-filename').textContent = 'sample-sales-report.xlsx';
          document.getElementById('e2p-meta').textContent = '2 Sheets • Sample Data';
          dropzone.style.display = 'none';
          document.getElementById('e2p-file-info').style.display = 'flex';
          editBar.style.display = 'flex';
          btnConvert.disabled = false;
          btnPrint.disabled = false;
          renderPreview();
          showToast('Sample multi-sheet workbook loaded!', 'success');
        });

        btnReset.addEventListener('click', () => {
          sheets = [];
          activeIdx = 0;
          fileInput.value = '';
          dropzone.style.display = 'flex';
          document.getElementById('e2p-file-info').style.display = 'none';
          tabsEl.style.display = 'none';
          tabsEl.innerHTML = '';
          editBar.style.display = 'none';
          btnConvert.disabled = true;
          btnPrint.disabled = true;
          badgeEl.textContent = 'Upload Excel / CSV';
          badgeEl.className = 'badge badge-primary';
          previewEl.innerHTML = '<div style="text-align:center; padding:3rem 1rem; color:#64748b;">Upload an <strong>.xlsx</strong>, <strong>.xls</strong>, or <strong>.csv</strong> spreadsheet (or load sample data) to edit rows/columns and download a clean PDF.</div>';
        });

        function buildCleanTableHtml(sheet, theme, useHeader, maxRows) {
          const rows = sheet.rows;
          const cols = rows.reduce((m, r) => Math.max(m, r.length), 1);
          const limit = maxRows ? Math.min(rows.length, maxRows) : rows.length;
          const borderCss = theme === 'plain' ? 'border-bottom:1px solid #e2e8f0;' : 'border:1px solid #cbd5e1;';
          let html = '<table style="width:100%; border-collapse:collapse; font-family:Inter,Arial,sans-serif; font-size:12px; color:#0f172a;">';
          for (let r = 0; r < limit; r++) {
            const isHead = useHeader && r === 0;
            let rowBg = '#ffffff';
            if (isHead) rowBg = theme === 'plain' ? '#f8fafc' : '#2563eb';
            else if (theme === 'striped' && r % 2 === 1) rowBg = '#f1f5f9';
            const textColor = isHead && theme !== 'plain' ? '#ffffff' : '#0f172a';
            const tag = isHead ? 'th' : 'td';
            html += '<tr style="background:' + rowBg + '; color:' + textColor + ';">';
            for (let c = 0; c < cols; c++) {
              const v = rows[r][c] !== undefined ? rows[r][c] : '';
              html += '<' + tag + ' style="' + borderCss + ' padding:6px 8px; text-align:left; vertical-align:top; word-break:break-word;">' + escHtml(v) + '</' + tag + '>';
            }
            html += '</tr>';
          }
          html += '</table>';
          return html;
        }

        function updateBadge(s) {
          const kept = getKeptSheetData(s);
          const kCols = kept.rows.length ? kept.rows[0].length : 0;
          badgeEl.textContent = kept.rows.length + ' Kept Rows × ' + kCols + ' Cols';
          badgeEl.className = kept.rows.length && kCols ? 'badge badge-success' : 'badge badge-warning';
        }

        function renderPreview() {
          if (!sheets.length) return;
          if (sheets.length > 1) {
            tabsEl.style.display = 'flex';
            tabsEl.innerHTML = sheets.map((s, idx) =>
              '<button type="button" class="btn btn-sm ' + (idx === activeIdx ? 'btn-primary' : 'btn-secondary') + '" style="' + (s.keep ? '' : 'opacity:0.5; text-decoration:line-through;') + '" data-idx="' + idx + '">' + escHtml(s.name) + ' (' + s.rows.length + ')</button>'
            ).join('');
            tabsEl.querySelectorAll('button').forEach(b => {
              b.addEventListener('click', () => {
                activeIdx = parseInt(b.getAttribute('data-idx'), 10);
                renderPreview();
              });
            });
          } else {
            tabsEl.style.display = 'none';
            tabsEl.innerHTML = '';
          }

          const s = sheets[activeIdx];
          sheetTitleInp.value = s.name;
          sheetKeepChk.checked = s.keep !== false;
          sheetKeepChk.parentElement.style.display = sheets.length > 1 ? 'inline-flex' : 'none';

          const maxCols = s.colKeep.length;
          colBar.innerHTML = '<span style="font-weight:700; color:var(--text-main); margin-right:0.25rem;">Columns:</span>' +
            s.colKeep.map((keep, c) => {
              const rawLbl = s.rows[0] && s.rows[0][c] !== undefined && String(s.rows[0][c]).trim() ? String(s.rows[0][c]).trim().slice(0, 18) : ('Col ' + (c + 1));
              return '<span style="display:inline-flex; align-items:center; gap:0.25rem; padding:2px 7px; border-radius:999px; border:1px solid var(--border-color); background:' + (keep ? 'var(--bg-surface)' : 'transparent') + '; opacity:' + (keep ? '1' : '0.5') + ';">' +
                '<label style="display:inline-flex; align-items:center; gap:0.25rem; cursor:pointer; margin:0;">' +
                '<input type="checkbox" class="e2p-col-chk" data-col="' + c + '"' + (keep ? ' checked' : '') + '>' +
                '<span>' + escHtml(rawLbl) + '</span></label>' +
                '<button type="button" class="e2p-col-del" data-col="' + c + '" title="Remove column permanently" style="border:none; background:none; color:#ef4444; font-weight:700; cursor:pointer; padding:0 2px; line-height:1;">✕</button></span>';
            }).join('');

          function removeColumnAt(c) {
            if (s.colKeep.length <= 1) {
              showToast('At least 1 column is required.', 'info');
              return;
            }
            s.rows.forEach(r => { if (c < r.length) r.splice(c, 1); });
            s.colKeep.splice(c, 1);
            renderPreview();
          }

          colBar.querySelectorAll('.e2p-col-chk').forEach(chk => {
            chk.addEventListener('change', () => {
              const c = parseInt(chk.getAttribute('data-col'), 10);
              s.colKeep[c] = chk.checked;
              renderPreview();
            });
          });
          colBar.querySelectorAll('.e2p-col-del').forEach(btn => {
            btn.addEventListener('click', () => {
              removeColumnAt(parseInt(btn.getAttribute('data-col'), 10));
            });
          });

          const theme = document.getElementById('e2p-theme').value;
          const useHeader = document.getElementById('e2p-header').checked;
          const showTitle = document.getElementById('e2p-title').checked;
          updateBadge(s);

          const borderCss = theme === 'plain' ? 'border-bottom:1px solid #e2e8f0;' : 'border:1px solid #cbd5e1;';
          const limit = Math.min(s.rows.length, 250);
          let html = '';
          if (showTitle) {
            html += '<div id="e2p-live-title" style="font-weight:700; font-size:15px; margin-bottom:8px; color:#0f172a;">' + escHtml(s.name) + '</div>';
          }
          html += '<table style="width:100%; border-collapse:collapse; font-family:Inter,Arial,sans-serif; font-size:12px; color:#0f172a;">';
          html += '<thead><tr style="background:#f1f5f9; font-size:11px; color:#475569;">';
          html += '<th style="border:1px solid #cbd5e1; padding:3px 6px; text-align:center;">Row</th>';
          for (let c = 0; c < maxCols; c++) {
            if (!s.colKeep[c]) continue;
            html += '<th style="border:1px solid #cbd5e1; padding:3px 6px; text-align:left; white-space:nowrap;">' +
              '<div style="display:flex; align-items:center; justify-content:space-between; gap:0.35rem;">' +
              '<span>Col ' + (c + 1) + '</span>' +
              '<button type="button" class="e2p-col-del-tbl" data-col="' + c + '" title="Remove column" style="border:none; background:none; color:#ef4444; font-weight:700; cursor:pointer; padding:0 2px;">✕</button>' +
              '</div></th>';
          }
          html += '</tr></thead><tbody>';
          for (let r = 0; r < limit; r++) {
            const isHead = useHeader && r === 0;
            const keepRow = s.rowKeep[r];
            let rowBg = '#ffffff';
            if (isHead) rowBg = theme === 'plain' ? '#f8fafc' : '#2563eb';
            else if (theme === 'striped' && r % 2 === 1) rowBg = '#f1f5f9';
            const textColor = isHead && theme !== 'plain' ? '#ffffff' : '#0f172a';
            const tag = isHead ? 'th' : 'td';
            html += '<tr style="background:' + rowBg + '; color:' + textColor + '; opacity:' + (keepRow ? '1' : '0.35') + '; ' + (keepRow ? '' : 'text-decoration:line-through;') + '">';
            html += '<td style="border:1px solid #cbd5e1; background:#f8fafc; color:#0f172a; padding:4px 6px; white-space:nowrap; width:1%; text-align:center;">' +
              '<input type="checkbox" class="e2p-row-chk" data-row="' + r + '"' + (keepRow ? ' checked' : '') + ' title="Keep or remove row from PDF" style="vertical-align:middle; cursor:pointer;"> ' +
              '<button type="button" class="e2p-row-del" data-row="' + r + '" title="Delete row" style="border:none; background:none; color:#ef4444; font-weight:700; cursor:pointer; padding:0 3px;">✕</button></td>';
            for (let c = 0; c < maxCols; c++) {
              if (!s.colKeep[c]) continue;
              const v = s.rows[r][c] !== undefined ? s.rows[r][c] : '';
              html += '<' + tag + ' contenteditable="true" data-r="' + r + '" data-c="' + c + '" class="e2p-cell" style="' + borderCss + ' padding:6px 8px; text-align:left; vertical-align:top; min-width:65px; word-break:break-word; outline:none;">' + escHtml(v) + '</' + tag + '>';
            }
            html += '</tr>';
          }
          html += '</tbody></table>';
          if (s.rows.length > limit) {
            html += '<div style="padding:8px; text-align:center; color:#64748b; font-size:12px;">Showing first ' + limit + ' of ' + s.rows.length + ' rows. All kept rows will be exported to PDF.</div>';
          }
          previewEl.innerHTML = html;

          previewEl.querySelectorAll('.e2p-col-del-tbl').forEach(btn => {
            btn.addEventListener('click', () => {
              removeColumnAt(parseInt(btn.getAttribute('data-col'), 10));
            });
          });

          previewEl.querySelectorAll('.e2p-cell').forEach(cell => {
            cell.addEventListener('input', () => {
              const r = parseInt(cell.getAttribute('data-r'), 10);
              const c = parseInt(cell.getAttribute('data-c'), 10);
              s.rows[r][c] = cell.textContent;
            });
          });
          previewEl.querySelectorAll('.e2p-row-chk').forEach(chk => {
            chk.addEventListener('change', () => {
              const r = parseInt(chk.getAttribute('data-row'), 10);
              s.rowKeep[r] = chk.checked;
              renderPreview();
            });
          });
          previewEl.querySelectorAll('.e2p-row-del').forEach(btn => {
            btn.addEventListener('click', () => {
              const r = parseInt(btn.getAttribute('data-row'), 10);
              s.rows.splice(r, 1);
              s.rowKeep.splice(r, 1);
              renderPreview();
            });
          });
        }

        sheetTitleInp.addEventListener('input', () => {
          const s = sheets[activeIdx];
          if (!s) return;
          s.name = sheetTitleInp.value;
          const liveT = document.getElementById('e2p-live-title');
          if (liveT) liveT.textContent = s.name;
        });
        sheetKeepChk.addEventListener('change', () => {
          const s = sheets[activeIdx];
          if (!s) return;
          s.keep = sheetKeepChk.checked;
          renderPreview();
        });
        document.getElementById('btn-e2p-add-row').addEventListener('click', () => {
          const s = sheets[activeIdx];
          if (!s) return;
          s.rows.push(new Array(s.colKeep.length).fill(''));
          s.rowKeep.push(true);
          renderPreview();
        });
        document.getElementById('btn-e2p-add-col').addEventListener('click', () => {
          const s = sheets[activeIdx];
          if (!s) return;
          const newIdx = s.colKeep.length + 1;
          if (!s.rows.length) {
            s.rows.push(['Column ' + newIdx]);
            s.rowKeep.push(true);
          } else {
            s.rows.forEach((r, idx) => {
              while (r.length < s.colKeep.length) r.push('');
              r.push(idx === 0 ? ('Column ' + newIdx) : '');
            });
          }
          s.colKeep.push(true);
          renderPreview();
          showToast('Added Column ' + newIdx + '!', 'success');
        });
        document.getElementById('btn-e2p-all-rows').addEventListener('click', () => {
          const s = sheets[activeIdx];
          if (!s) return;
          s.rowKeep = s.rows.map(() => true);
          s.colKeep = s.colKeep.map(() => true);
          renderPreview();
        });
        document.getElementById('btn-e2p-none-rows').addEventListener('click', () => {
          const s = sheets[activeIdx];
          if (!s) return;
          s.rowKeep = s.rows.map(() => false);
          renderPreview();
        });
        document.getElementById('btn-e2p-purge-rows').addEventListener('click', () => {
          const s = sheets[activeIdx];
          if (!s) return;
          const keptCols = [];
          s.colKeep.forEach((k, c) => { if (k) keptCols.push(c); });
          if (!keptCols.length) {
            showToast('Keep at least 1 column before removing unchecked items.', 'error');
            return;
          }
          const nextRows = [], nextKeep = [];
          s.rows.forEach((r, idx) => {
            if (s.rowKeep[idx]) {
              nextRows.push(keptCols.map(c => r[c] !== undefined ? r[c] : ''));
              nextKeep.push(true);
            }
          });
          s.rows = nextRows;
          s.rowKeep = nextKeep;
          s.colKeep = keptCols.map(() => true);
          renderPreview();
          showToast('Removed unchecked rows & columns.', 'info');
        });
        document.getElementById('btn-e2p-restore').addEventListener('click', () => {
          const s = sheets[activeIdx];
          if (!s) return;
          s.name = s.origName;
          s.keep = true;
          s.rows = s.origRows.map(r => r.slice());
          const maxCols = s.rows.reduce((m, r) => Math.max(m, r.length), 1);
          s.rowKeep = s.rows.map(() => true);
          s.colKeep = new Array(maxCols).fill(true);
          renderPreview();
          showToast('Restored original sheet rows & columns.', 'success');
        });

        ['e2p-theme', 'e2p-header', 'e2p-title', 'e2p-sheets-mode'].forEach(id => {
          document.getElementById(id).addEventListener('change', () => { if (sheets.length) renderPreview(); });
        });

        function hasUnicodeChars(sheetList) {
          for (let i = 0; i < sheetList.length; i++) {
            const s = sheetList[i];
            if (/[^\\u0000-\\u00FF]/.test(s.name)) return true;
            for (let r = 0; r < s.rows.length; r++) {
              for (let c = 0; c < s.rows[r].length; c++) {
                if (/[^\\u0000-\\u00FF]/.test(String(s.rows[r][c] || ''))) return true;
              }
            }
          }
          return false;
        }

        async function exportVisualPdf(targetSheets, pageSize, orient, theme, useHeader, showTitle, fontSize) {
          const { jsPDF } = window.jspdf;
          const doc = new jsPDF({ orientation: orient, unit: 'mm', format: pageSize });
          const pageW = doc.internal.pageSize.getWidth();
          const pageH = doc.internal.pageSize.getHeight();
          const margin = 10;
          const usableW = pageW - margin * 2;
          const usableH = pageH - margin * 2;
          const pxWidth = orient === 'landscape' ? 1120 : 790;

          let firstPage = true;
          for (let i = 0; i < targetSheets.length; i++) {
            const s = targetSheets[i];
            const host = document.createElement('div');
            host.style.cssText = 'position:fixed; left:-9999px; top:0; width:' + pxWidth + 'px; background:#ffffff; color:#0f172a; padding:16px; font-family:Inter,Arial,sans-serif;';
            let inner = '';
            if (showTitle && s.name.trim()) inner += '<h2 style="margin:0 0 10px; font-size:18px; color:#0f172a;">' + escHtml(s.name) + '</h2>';
            inner += buildCleanTableHtml(s, theme, useHeader, null);
            host.innerHTML = inner;
            host.querySelectorAll('th, td').forEach(cell => {
              cell.style.fontSize = Math.max(10, Math.round(fontSize * 1.25)) + 'px';
            });
            document.body.appendChild(host);

            const canvas = await html2canvas(host, { scale: 2, backgroundColor: '#ffffff', useCORS: true });
            document.body.removeChild(host);

            const pxPerMm = canvas.width / usableW;
            const pagePxH = Math.floor(usableH * pxPerMm);
            let yOffset = 0;
            while (yOffset < canvas.height) {
              if (!firstPage) doc.addPage(pageSize, orient);
              firstPage = false;
              const sliceH = Math.min(pagePxH, canvas.height - yOffset);
              const sliceCanvas = document.createElement('canvas');
              sliceCanvas.width = canvas.width;
              sliceCanvas.height = sliceH;
              const sctx = sliceCanvas.getContext('2d');
              sctx.fillStyle = '#ffffff';
              sctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
              sctx.drawImage(canvas, 0, yOffset, canvas.width, sliceH, 0, 0, canvas.width, sliceH);
              const imgData = sliceCanvas.toDataURL('image/jpeg', 0.94);
              const sliceMmH = sliceH / pxPerMm;
              doc.addImage(imgData, 'JPEG', margin, margin, usableW, sliceMmH);
              yOffset += sliceH;
            }
          }
          doc.save(baseName + '.pdf');
        }

        btnConvert.addEventListener('click', async () => {
          const targetSheets = getExportSheets();
          if (!targetSheets.length) {
            showToast('No kept rows or columns selected for PDF export.', 'error');
            return;
          }
          if (!window.jspdf || !window.jspdf.jsPDF) {
            showToast('PDF engine is loading. Please try again in a second.', 'error');
            return;
          }
          const pageSize = document.getElementById('e2p-pagesize').value;
          const orientOpt = document.getElementById('e2p-orient').value;
          const maxCols = targetSheets.reduce((m, s) => Math.max(m, s.rows.reduce((rm, r) => Math.max(rm, r.length), 0)), 0);
          const orient = orientOpt === 'auto' ? (maxCols >= 6 ? 'landscape' : 'portrait') : orientOpt;
          const theme = document.getElementById('e2p-theme').value;
          const fontSize = parseFloat(document.getElementById('e2p-fontsize').value) || 9.5;
          const useHeader = document.getElementById('e2p-header').checked;
          const showTitle = document.getElementById('e2p-title').checked;
          const engineOpt = document.getElementById('e2p-engine').value;

          const useVisual = engineOpt === 'visual' || (engineOpt === 'auto' && hasUnicodeChars(targetSheets));

          btnConvert.disabled = true;
          btnConvert.textContent = 'Generating PDF...';

          try {
            if (useVisual) {
              await exportVisualPdf(targetSheets, pageSize, orient, theme, useHeader, showTitle, fontSize);
            } else {
              const { jsPDF } = window.jspdf;
              const doc = new jsPDF({ orientation: orient, unit: 'mm', format: pageSize });
              targetSheets.forEach((s, idx) => {
                if (idx > 0) doc.addPage(pageSize, orient);
                let startY = 12;
                if (showTitle && s.name.trim()) {
                  doc.setFontSize(13);
                  doc.setTextColor(15, 23, 42);
                  doc.text(s.name, 10, 11);
                  startY = 16;
                }
                const head = useHeader && s.rows.length ? [s.rows[0]] : undefined;
                const body = useHeader && s.rows.length ? s.rows.slice(1) : s.rows;
                doc.autoTable({
                  head: head,
                  body: body,
                  startY: startY,
                  margin: { top: 12, right: 10, bottom: 14, left: 10 },
                  theme: theme,
                  styles: { fontSize: fontSize, cellPadding: 2.2, overflow: 'linebreak', textColor: [15, 23, 42] },
                  headStyles: theme === 'plain'
                    ? { fillColor: [248, 250, 252], textColor: [15, 23, 42], fontStyle: 'bold' }
                    : { fillColor: [37, 99, 235], textColor: [255, 255, 255], fontStyle: 'bold' },
                  didDrawPage: function(data) {
                    if (showTitle) {
                      const pgNum = doc.internal.getCurrentPageInfo().pageNumber;
                      const h = doc.internal.pageSize.getHeight();
                      doc.setFontSize(8);
                      doc.setTextColor(100, 116, 139);
                      doc.text('Generated by SmartHub • Page ' + pgNum, 10, h - 6);
                    }
                  }
                });
              });
              doc.save(baseName + '.pdf');
            }
            showToast('Edited PDF downloaded successfully!', 'success');
            if (typeof trackToolEvent === 'function') trackToolEvent('tool_use', 'excel-to-pdf');
          } catch (err) {
            showToast('PDF conversion failed: ' + (err.message || 'Try Visual Mode or Print PDF'), 'error');
          } finally {
            btnConvert.disabled = false;
            btnConvert.textContent = '⬇ Convert & Download PDF';
          }
        });

        btnPrint.addEventListener('click', () => {
          const targetSheets = getExportSheets();
          if (!targetSheets.length) {
            showToast('No kept rows or columns selected to print.', 'error');
            return;
          }
          const theme = document.getElementById('e2p-theme').value;
          const useHeader = document.getElementById('e2p-header').checked;
          const showTitle = document.getElementById('e2p-title').checked;
          const orientOpt = document.getElementById('e2p-orient').value;
          const maxCols = targetSheets.reduce((m, s) => Math.max(m, s.rows.reduce((rm, r) => Math.max(rm, r.length), 0)), 0);
          const orient = orientOpt === 'auto' ? (maxCols >= 6 ? 'landscape' : 'portrait') : orientOpt;
          const w = window.open('', '_blank', 'width=960,height=720');
          if (!w) { showToast('Please allow popups to print PDF.', 'error'); return; }
          let body = '';
          targetSheets.forEach((s, idx) => {
            if (idx > 0) body += '<div style="page-break-before:always;"></div>';
            if (showTitle && s.name.trim()) body += '<h2 style="font-family:Arial,sans-serif; margin:0 0 10px;">' + escHtml(s.name) + '</h2>';
            body += buildCleanTableHtml(s, theme, useHeader, null);
          });
          w.document.write('<!DOCTYPE html><html><head><title>' + escHtml(baseName) + '</title><style>@page{size:' + orient + ';margin:10mm;}body{margin:0;padding:12px;font-family:Arial,sans-serif;}table{width:100%;border-collapse:collapse;}@media print{body{padding:0;}}</style></head><body>' + body + '</body></html>');
          w.document.close();
          w.focus();
          setTimeout(() => { w.print(); }, 350);
        });
      })();
    `
  }
};
