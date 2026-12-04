/**
 * Workspace definitions & client-side scripts for PDF Tools
 * Includes: pdf-to-jpg, jpg-to-pdf, merge-pdf, split-pdf, compress-pdf,
 * rotate-pdf, pdf-to-word, word-to-pdf, protect-pdf, unlock-pdf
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
  }
};
