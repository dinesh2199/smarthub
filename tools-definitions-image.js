/**
 * Workspace definitions & client-side scripts for Image Tools (8 tools)
 */

module.exports = {
  // 1. Image Compressor
  "image-compressor": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <!-- Input Area -->
        <div class="workspace-col">
          <div class="dropzone" id="compressor-dropzone">
            <input type="file" id="compressor-file" accept="image/jpeg,image/png,image/webp">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            </div>
            <div class="dropzone-title">Click to upload or drag & drop</div>
            <div class="dropzone-subtitle">Supports JPG, PNG, WEBP (Max 25MB)</div>
          </div>

          <div id="file-info-bar" class="file-preview-card" style="display:none;">
            <div class="file-preview-info">
              <img id="source-thumb" src="" alt="Thumbnail">
              <div>
                <div class="file-name" id="source-name">filename.jpg</div>
                <div class="file-meta" id="source-meta">Original: 0 KB</div>
              </div>
            </div>
            <button class="btn btn-sm btn-secondary" id="btn-remove-file">Change</button>
          </div>

          <div class="form-group" style="margin-top:1.5rem;">
            <div class="range-header">
              <label class="form-label">Compression Quality: <strong id="quality-val" style="color:var(--primary);">75%</strong></label>
              <span class="badge badge-primary">Balanced</span>
            </div>
            <input type="range" class="range-slider" id="quality-slider" min="5" max="95" value="75">
            <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-light); margin-top:4px;">
              <span>Smallest File (Low Quality)</span>
              <span>Best Quality (Large File)</span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Max Width / Resize (Optional)</label>
            <select class="form-control" id="max-dimension">
              <option value="original">Keep Original Dimensions</option>
              <option value="1920">Resize to 1920px (Full HD)</option>
              <option value="1280">Resize to 1280px (HD)</option>
              <option value="800">Resize to 800px (Web)</option>
              <option value="400">Resize to 400px (Thumbnail)</option>
            </select>
          </div>

          <button class="btn btn-primary" id="btn-compress" style="width:100%;" disabled>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 7v6m-3-3l3 3 3-3"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
            Compress Image Now
          </button>
        </div>

        <!-- Output / Preview Area -->
        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Compression Results</span>
                <span class="badge badge-success" id="savings-badge" style="display:none;">Saved 0%</span>
              </div>

              <div id="result-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto 1rem; opacity:0.4;"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                <p>Upload an image and adjust quality to see before/after size comparisons.</p>
              </div>

              <div id="result-content" style="display:none;">
                <div class="stats-grid">
                  <div class="stat-card">
                    <div class="stat-value" id="stat-orig-size" style="font-size:1.35rem; color:var(--text-main);">0 KB</div>
                    <div class="stat-label">Original</div>
                  </div>
                  <div class="stat-card">
                    <div class="stat-value" id="stat-comp-size" style="font-size:1.35rem;">0 KB</div>
                    <div class="stat-label">Compressed</div>
                  </div>
                  <div class="stat-card">
                    <div class="stat-value" id="stat-saved-pct" style="font-size:1.35rem; color:var(--success);">0%</div>
                    <div class="stat-label">Space Saved</div>
                  </div>
                </div>

                <div style="border:1px solid var(--border-color); border-radius:var(--radius-md); overflow:hidden; margin:1rem 0; max-height:260px; text-align:center; background:var(--bg-surface);">
                  <img id="compressed-preview" src="" alt="Compressed Preview" style="max-height:260px; margin:0 auto; object-fit:contain;">
                </div>
              </div>
            </div>

            <div id="download-actions" style="display:none; margin-top:1.5rem;">
              <button class="btn btn-success" id="btn-download" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Compressed Image
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      let currentFile = null;
      let originalImage = null;
      let compressedBlob = null;

      const fileInput = document.getElementById('compressor-file');
      const dropzone = document.getElementById('compressor-dropzone');
      const qualitySlider = document.getElementById('quality-slider');
      const qualityVal = document.getElementById('quality-val');
      const maxDimension = document.getElementById('max-dimension');
      const btnCompress = document.getElementById('btn-compress');
      const btnDownload = document.getElementById('btn-download');
      const btnRemove = document.getElementById('btn-remove-file');

      qualitySlider.addEventListener('input', (e) => {
        qualityVal.textContent = e.target.value + '%';
        if (originalImage) {
          processCompression();
        }
      });

      maxDimension.addEventListener('change', () => {
        if (originalImage) processCompression();
      });

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) handleFile(e.target.files[0]);
      });

      dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
      });

      btnRemove.addEventListener('click', () => {
        currentFile = null;
        originalImage = null;
        compressedBlob = null;
        fileInput.value = '';
        document.getElementById('file-info-bar').style.display = 'none';
        dropzone.style.display = 'flex';
        btnCompress.disabled = true;
        document.getElementById('result-content').style.display = 'none';
        document.getElementById('download-actions').style.display = 'none';
        document.getElementById('result-placeholder').style.display = 'block';
        document.getElementById('savings-badge').style.display = 'none';
      });

      function handleFile(file) {
        if (!file.type.match(/image.*/)) {
          showToast('Please select a valid image file (JPG, PNG, WebP)', 'error');
          return;
        }
        if (file.size > 25 * 1024 * 1024) {
          showToast('Image exceeds 25MB limit. Please choose a smaller image.', 'error');
          return;
        }
        currentFile = file;
        const reader = new FileReader();
        reader.onerror = () => showToast('Failed to read image file.', 'error');
        reader.onload = (e) => {
          originalImage = new Image();
          originalImage.onerror = () => showToast('Could not decode image file.', 'error');
          originalImage.onload = () => {
            document.getElementById('source-thumb').src = e.target.result;
            document.getElementById('source-name').textContent = file.name;
            document.getElementById('source-meta').textContent = formatSize(file.size) + ' • ' + originalImage.naturalWidth + 'x' + originalImage.naturalHeight + 'px';
            dropzone.style.display = 'none';
            document.getElementById('file-info-bar').style.display = 'flex';
            btnCompress.disabled = false;
            processCompression();
          };
          originalImage.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }

      btnCompress.addEventListener('click', () => {
        if (originalImage) processCompression();
      });

      function processCompression() {
        if (!originalImage) return;

        const canvas = document.createElement('canvas');
        let width = originalImage.naturalWidth;
        let height = originalImage.naturalHeight;

        const maxDim = maxDimension.value;
        if (maxDim !== 'original') {
          const max = parseInt(maxDim);
          if (width > max || height > max) {
            if (width > height) {
              height = Math.round((height * max) / width);
              width = max;
            } else {
              width = Math.round((width * max) / height);
              height = max;
            }
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(originalImage, 0, 0, width, height);

        const quality = parseInt(qualitySlider.value) / 100;
        canvas.toBlob((blob) => {
          compressedBlob = blob;
          const url = URL.createObjectURL(blob);
          document.getElementById('compressed-preview').src = url;

          const savedBytes = currentFile.size - blob.size;
          const savedPct = Math.max(0, Math.round((savedBytes / currentFile.size) * 100));

          document.getElementById('stat-orig-size').textContent = formatSize(currentFile.size);
          document.getElementById('stat-comp-size').textContent = formatSize(blob.size);
          document.getElementById('stat-saved-pct').textContent = savedPct + '%';

          const badge = document.getElementById('savings-badge');
          badge.textContent = savedPct > 0 ? 'Saved ' + savedPct + '%' : 'Original Size';
          badge.style.display = 'inline-block';

          document.getElementById('result-placeholder').style.display = 'none';
          document.getElementById('result-content').style.display = 'block';
          document.getElementById('download-actions').style.display = 'block';
          showToast('Image compressed successfully!', 'success');
        }, 'image/jpeg', quality);
      }

      btnDownload.addEventListener('click', () => {
        if (!compressedBlob) return;
        const link = document.createElement('a');
        link.href = URL.createObjectURL(compressedBlob);
        const nameParts = currentFile.name.split('.');
        const ext = nameParts.pop();
        link.download = nameParts.join('.') + '-compressed.jpg';
        link.click();
      });

      function formatSize(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / 1048576).toFixed(2) + ' MB';
      }
    `
  },

  // 2. Image Resizer
  "image-resizer": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="resizer-dropzone">
            <input type="file" id="resizer-file" accept="image/*">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 3H3v18h18V3z"/><path d="M21 9h-6V3"/><path d="M9 21v-6H3"/></svg>
            </div>
            <div class="dropzone-title">Select an Image to Resize</div>
            <div class="dropzone-subtitle">JPG, PNG, WEBP, GIF (Processed Locally)</div>
          </div>

          <div id="resizer-file-info" class="file-preview-card" style="display:none; margin-bottom:1.5rem;">
            <div class="file-preview-info">
              <img id="resizer-thumb" src="" alt="Thumbnail">
              <div>
                <div class="file-name" id="resizer-name">filename.jpg</div>
                <div class="file-meta" id="resizer-original-dims">0 x 0 px</div>
              </div>
            </div>
            <button class="btn btn-sm btn-secondary" id="btn-resizer-reset">Change</button>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Width (px)</label>
              <input type="number" class="form-control" id="resize-w" min="1" max="10000" placeholder="Width">
            </div>
            <div class="form-group">
              <label class="form-label">Height (px)</label>
              <input type="number" class="form-control" id="resize-h" min="1" max="10000" placeholder="Height">
            </div>
          </div>

          <div class="form-group">
            <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
              <input type="checkbox" id="lock-aspect" checked>
              <span style="font-size:0.875rem; font-weight:600;">Lock Aspect Ratio</span>
            </label>
          </div>

          <div class="form-group">
            <label class="form-label">Social &amp; Document Presets</label>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.75rem;">
              <button type="button" class="btn btn-sm btn-secondary doc-preset" data-w="350" data-h="450">📸 Passport Photo (350x450)</button>
              <button type="button" class="btn btn-sm btn-secondary doc-preset" data-w="200" data-h="200">🆔 PAN / Signature (200x200)</button>
              <button type="button" class="btn btn-sm btn-secondary doc-preset" data-w="1080" data-h="1080">📱 Instagram (1080x1080)</button>
              <button type="button" class="btn btn-sm btn-secondary doc-preset" data-w="1280" data-h="720">🎥 YouTube Thumbnail (1280x720)</button>
              <button type="button" class="btn btn-sm btn-secondary doc-preset" data-w="1920" data-h="1080">🖥️ Full HD (1920x1080)</button>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Quick Scale Presets</label>
            <div class="quick-tags">
              <button class="btn btn-sm btn-secondary scale-preset" data-pct="25">25%</button>
              <button class="btn btn-sm btn-secondary scale-preset" data-pct="50">50%</button>
              <button class="btn btn-sm btn-secondary scale-preset" data-pct="75">75%</button>
              <button class="btn btn-sm btn-secondary scale-preset" data-pct="100">100%</button>
              <button class="btn btn-sm btn-secondary scale-preset" data-pct="150">150%</button>
              <button class="btn btn-sm btn-secondary scale-preset" data-pct="200">200%</button>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Output Format</label>
            <select class="form-control" id="resize-format">
              <option value="image/jpeg">JPG / JPEG</option>
              <option value="image/png">PNG (Lossless)</option>
              <option value="image/webp">WEBP (Modern Web)</option>
            </select>
          </div>

          <button class="btn btn-primary" id="btn-resize-action" style="width:100%;" disabled>
            Resize Image
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Resized Preview</span>
                <span class="badge badge-primary" id="resized-badge" style="display:none;">Ready</span>
              </div>

              <div id="resizer-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload an image and specify dimensions to preview the resized result.</p>
              </div>

              <div id="resizer-result-display" style="display:none; text-align:center;">
                <div style="border:1px solid var(--border-color); border-radius:var(--radius-md); overflow:hidden; margin-bottom:1rem; max-height:280px; background:var(--bg-surface);">
                  <img id="resized-preview-img" src="" alt="Resized Preview" style="max-height:280px; margin:0 auto; object-fit:contain;">
                </div>
                <div class="file-meta" id="resized-meta" style="font-size:0.875rem; font-weight:600; color:var(--text-main);"></div>
              </div>
            </div>

            <div id="resizer-download-wrap" style="display:none; margin-top:1.5rem;">
              <button class="btn btn-success" id="btn-download-resized" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Resized Image
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      let origImg = null;
      let origFile = null;
      let naturalAspect = 1;
      let resizedBlob = null;

      const fileInput = document.getElementById('resizer-file');
      const dropzone = document.getElementById('resizer-dropzone');
      const inputW = document.getElementById('resize-w');
      const inputH = document.getElementById('resize-h');
      const lockAspect = document.getElementById('lock-aspect');
      const btnAction = document.getElementById('btn-resize-action');
      const btnReset = document.getElementById('btn-resizer-reset');
      const btnDownload = document.getElementById('btn-download-resized');

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) loadFile(e.target.files[0]);
      });

      dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files.length) loadFile(e.dataTransfer.files[0]);
      });

      btnReset.addEventListener('click', () => {
        origImg = null;
        origFile = null;
        resizedBlob = null;
        fileInput.value = '';
        dropzone.style.display = 'flex';
        document.getElementById('resizer-file-info').style.display = 'none';
        btnAction.disabled = true;
        document.getElementById('resizer-placeholder').style.display = 'block';
        document.getElementById('resizer-result-display').style.display = 'none';
        document.getElementById('resizer-download-wrap').style.display = 'none';
        document.getElementById('resized-badge').style.display = 'none';
      });

      function loadFile(file) {
        if (!file.type.startsWith('image/')) {
          showToast('Please select a valid image file.', 'error');
          return;
        }
        origFile = file;
        const reader = new FileReader();
        reader.onerror = () => showToast('Failed to read image file.', 'error');
        reader.onload = (e) => {
          origImg = new Image();
          origImg.onerror = () => showToast('Could not load image.', 'error');
          origImg.onload = () => {
            naturalAspect = origImg.naturalWidth / origImg.naturalHeight;
            inputW.value = origImg.naturalWidth;
            inputH.value = origImg.naturalHeight;
            document.getElementById('resizer-thumb').src = e.target.result;
            document.getElementById('resizer-name').textContent = file.name;
            document.getElementById('resizer-original-dims').textContent = origImg.naturalWidth + ' x ' + origImg.naturalHeight + ' px (' + (file.size/1024).toFixed(1) + ' KB)';
            dropzone.style.display = 'none';
            document.getElementById('resizer-file-info').style.display = 'flex';
            btnAction.disabled = false;
            applyResize();
          };
          origImg.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }

      inputW.addEventListener('input', () => {
        if (lockAspect.checked && origImg && naturalAspect) {
          const w = parseFloat(inputW.value);
          if (w > 0) inputH.value = Math.round(w / naturalAspect);
        }
      });

      inputH.addEventListener('input', () => {
        if (lockAspect.checked && origImg && naturalAspect) {
          const h = parseFloat(inputH.value);
          if (h > 0) inputW.value = Math.round(h * naturalAspect);
        }
      });

      document.querySelectorAll('.doc-preset').forEach(btn => {
        btn.addEventListener('click', () => {
          inputW.value = btn.dataset.w;
          inputH.value = btn.dataset.h;
          lockAspect.checked = false;
          if (origImg) applyResize();
        });
      });

      document.querySelectorAll('.scale-preset').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!origImg) return;
          const pct = parseFloat(btn.dataset.pct) / 100;
          inputW.value = Math.round(origImg.naturalWidth * pct);
          inputH.value = Math.round(origImg.naturalHeight * pct);
          applyResize();
        });
      });

      btnAction.addEventListener('click', applyResize);

      function applyResize() {
        if (!origImg) return;
        const w = parseInt(inputW.value) || origImg.naturalWidth;
        const h = parseInt(inputH.value) || origImg.naturalHeight;

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        const format = document.getElementById('resize-format').value;

        if (format === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
        }
        ctx.drawImage(origImg, 0, 0, w, h);

        canvas.toBlob((blob) => {
          resizedBlob = blob;
          const url = URL.createObjectURL(blob);
          document.getElementById('resized-preview-img').src = url;
          document.getElementById('resized-meta').textContent = w + ' x ' + h + ' px • ' + (blob.size/1024).toFixed(1) + ' KB';
          document.getElementById('resizer-placeholder').style.display = 'none';
          document.getElementById('resizer-result-display').style.display = 'block';
          document.getElementById('resizer-download-wrap').style.display = 'block';
          document.getElementById('resized-badge').style.display = 'inline-block';
          showToast('Image resized to ' + w + 'x' + h + ' px', 'success');
        }, format, 0.9);
      }

      btnDownload.addEventListener('click', () => {
        if (!resizedBlob) return;
        const link = document.createElement('a');
        link.href = URL.createObjectURL(resizedBlob);
        const ext = document.getElementById('resize-format').value.split('/')[1];
        link.download = 'smarthub-resized-' + inputW.value + 'x' + inputH.value + '.' + (ext === 'jpeg' ? 'jpg' : ext);
        link.click();
      });
    `
  },

  // 3. JPG to PNG Converter
  "jpg-to-png": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="jpg-dropzone">
            <input type="file" id="jpg-input" accept="image/jpeg,image/jpg">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 16V4m0 0L3 8m4-4l4 4"/><path d="M17 8v12m0 0l4-4m-4 4l-4-4"/></svg>
            </div>
            <div class="dropzone-title">Upload JPG Image</div>
            <div class="dropzone-subtitle">Convert JPEG to Lossless Transparent-ready PNG</div>
          </div>

          <div id="jpg-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <img id="jpg-thumb" src="" alt="Thumbnail">
              <div>
                <div class="file-name" id="jpg-name">photo.jpg</div>
                <div class="file-meta" id="jpg-size">0 KB</div>
              </div>
            </div>
            <button class="btn btn-sm btn-secondary" id="btn-jpg-reset">Change</button>
          </div>

          <button class="btn btn-primary" id="btn-convert-png" style="width:100%; margin-top:1.5rem;" disabled>
            Convert to PNG
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Converted PNG Output</span>
                <span class="badge badge-success" id="png-badge" style="display:none;">PNG Ready</span>
              </div>

              <div id="png-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload a JPG file to instantaneously generate a high-quality PNG.</p>
              </div>

              <div id="png-result-view" style="display:none; text-align:center;">
                <div style="border:1px solid var(--border-color); border-radius:var(--radius-md); overflow:hidden; margin-bottom:1rem; max-height:260px; background:repeating-conic-gradient(#f1f5f9 0% 25%, #ffffff 0% 50%) 50% / 16px 16px;">
                  <img id="png-preview" src="" alt="PNG Output" style="max-height:260px; margin:0 auto; object-fit:contain;">
                </div>
                <div class="file-meta" id="png-meta-text" style="font-weight:600; color:var(--text-main);"></div>
              </div>
            </div>

            <div id="png-download-box" style="display:none; margin-top:1.5rem;">
              <button class="btn btn-success" id="btn-download-png" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download PNG Image
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      let origJpg = null;
      let pngBlob = null;
      let rawName = 'image';

      const fileInput = document.getElementById('jpg-input');
      const dropzone = document.getElementById('jpg-dropzone');
      const btnConvert = document.getElementById('btn-convert-png');
      const btnDownload = document.getElementById('btn-download-png');
      const btnReset = document.getElementById('btn-jpg-reset');

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
          const file = e.target.files[0];
          rawName = file.name.replace(/\\.[^/.]+$/, "");
          const reader = new FileReader();
          reader.onload = (ev) => {
            origJpg = new Image();
            origJpg.onload = () => {
              document.getElementById('jpg-thumb').src = ev.target.result;
              document.getElementById('jpg-name').textContent = file.name;
              document.getElementById('jpg-size').textContent = (file.size/1024).toFixed(1) + ' KB';
              dropzone.style.display = 'none';
              document.getElementById('jpg-info').style.display = 'flex';
              btnConvert.disabled = false;
              convert();
            };
            origJpg.src = ev.target.result;
          };
          reader.readAsDataURL(file);
        }
      });

      btnReset.addEventListener('click', () => {
        origJpg = null;
        pngBlob = null;
        fileInput.value = '';
        dropzone.style.display = 'flex';
        document.getElementById('jpg-info').style.display = 'none';
        btnConvert.disabled = true;
        document.getElementById('png-placeholder').style.display = 'block';
        document.getElementById('png-result-view').style.display = 'none';
        document.getElementById('png-download-box').style.display = 'none';
      });

      btnConvert.addEventListener('click', convert);

      function convert() {
        if (!origJpg) return;
        const canvas = document.createElement('canvas');
        canvas.width = origJpg.naturalWidth;
        canvas.height = origJpg.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(origJpg, 0, 0);

        canvas.toBlob((blob) => {
          pngBlob = blob;
          document.getElementById('png-preview').src = URL.createObjectURL(blob);
          document.getElementById('png-meta-text').textContent = 'PNG Image • ' + (blob.size/1024).toFixed(1) + ' KB • ' + canvas.width + 'x' + canvas.height + ' px';
          document.getElementById('png-placeholder').style.display = 'none';
          document.getElementById('png-result-view').style.display = 'block';
          document.getElementById('png-download-box').style.display = 'block';
          document.getElementById('png-badge').style.display = 'inline-block';
          showToast('Converted to PNG successfully!', 'success');
        }, 'image/png');
      }

      btnDownload.addEventListener('click', () => {
        if (!pngBlob) return;
        const link = document.createElement('a');
        link.href = URL.createObjectURL(pngBlob);
        link.download = rawName + '.png';
        link.click();
      });
    `
  },

  // 4. PNG to JPG Converter
  "png-to-jpg": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="png-dropzone">
            <input type="file" id="png-input" accept="image/png">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 16V4m0 0l4 4m-4-4l-4 4"/><path d="M7 8v12m0 0l-4-4m4 4l4-4"/></svg>
            </div>
            <div class="dropzone-title">Upload PNG Image</div>
            <div class="dropzone-subtitle">Converts transparent PNG to standard JPG</div>
          </div>

          <div id="png-file-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <img id="png-source-thumb" src="" alt="Thumbnail">
              <div>
                <div class="file-name" id="png-file-name">graphic.png</div>
                <div class="file-meta" id="png-file-size">0 KB</div>
              </div>
            </div>
            <button class="btn btn-sm btn-secondary" id="btn-png-reset">Change</button>
          </div>

          <div class="form-group" style="margin-top:1.5rem;">
            <label class="form-label">Background Color for Transparency</label>
            <div style="display:flex; gap:0.5rem; align-items:center;">
              <input type="color" id="bg-color" value="#ffffff" style="width:48px; height:40px; padding:0; border:1px solid var(--border-color); border-radius:var(--radius-sm); cursor:pointer;">
              <span style="font-size:0.875rem; color:var(--text-muted);">Default: White (ensures clean background)</span>
            </div>
          </div>

          <div class="form-group">
            <div class="range-header">
              <label class="form-label">JPG Output Quality: <strong id="jpg-quality-val" style="color:var(--primary);">90%</strong></label>
            </div>
            <input type="range" class="range-slider" id="jpg-quality-slider" min="50" max="100" value="90">
          </div>

          <button class="btn btn-primary" id="btn-convert-jpg" style="width:100%;" disabled>
            Convert to JPG
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">JPG Output</span>
                <span class="badge badge-success" id="jpg-badge" style="display:none;">Ready</span>
              </div>

              <div id="jpg-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload a PNG file and click Convert to generate a compact JPG image.</p>
              </div>

              <div id="jpg-result-view" style="display:none; text-align:center;">
                <div style="border:1px solid var(--border-color); border-radius:var(--radius-md); overflow:hidden; margin-bottom:1rem; max-height:260px; background:var(--bg-surface);">
                  <img id="jpg-preview" src="" alt="JPG Output" style="max-height:260px; margin:0 auto; object-fit:contain;">
                </div>
                <div class="file-meta" id="jpg-meta-text" style="font-weight:600; color:var(--text-main);"></div>
              </div>
            </div>

            <div id="jpg-download-box" style="display:none; margin-top:1.5rem;">
              <button class="btn btn-success" id="btn-download-jpg" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download JPG Image
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      let origPng = null;
      let jpgBlob = null;
      let originalBaseName = 'converted-image';

      const fileInput = document.getElementById('png-input');
      const dropzone = document.getElementById('png-dropzone');
      const btnConvert = document.getElementById('btn-convert-jpg');
      const btnDownload = document.getElementById('btn-download-jpg');
      const btnReset = document.getElementById('btn-png-reset');
      const qualitySlider = document.getElementById('jpg-quality-slider');
      const qualityVal = document.getElementById('jpg-quality-val');
      const bgColor = document.getElementById('bg-color');

      qualitySlider.addEventListener('input', (e) => {
        qualityVal.textContent = e.target.value + '%';
        if (origPng) convert();
      });

      bgColor.addEventListener('input', () => {
        if (origPng) convert();
      });

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
          const file = e.target.files[0];
          originalBaseName = file.name.replace(/\\.[^/.]+$/, "");
          const reader = new FileReader();
          reader.onload = (ev) => {
            origPng = new Image();
            origPng.onload = () => {
              document.getElementById('png-source-thumb').src = ev.target.result;
              document.getElementById('png-file-name').textContent = file.name;
              document.getElementById('png-file-size').textContent = (file.size/1024).toFixed(1) + ' KB';
              dropzone.style.display = 'none';
              document.getElementById('png-file-info').style.display = 'flex';
              btnConvert.disabled = false;
              convert();
            };
            origPng.src = ev.target.result;
          };
          reader.readAsDataURL(file);
        }
      });

      btnReset.addEventListener('click', () => {
        origPng = null;
        jpgBlob = null;
        fileInput.value = '';
        dropzone.style.display = 'flex';
        document.getElementById('png-file-info').style.display = 'none';
        btnConvert.disabled = true;
        document.getElementById('jpg-placeholder').style.display = 'block';
        document.getElementById('jpg-result-view').style.display = 'none';
        document.getElementById('jpg-download-box').style.display = 'none';
      });

      btnConvert.addEventListener('click', convert);

      function convert() {
        if (!origPng) return;
        const canvas = document.createElement('canvas');
        canvas.width = origPng.naturalWidth;
        canvas.height = origPng.naturalHeight;
        const ctx = canvas.getContext('2d');

        // Fill background color
        ctx.fillStyle = bgColor.value;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(origPng, 0, 0);

        const quality = parseInt(qualitySlider.value) / 100;
        canvas.toBlob((blob) => {
          jpgBlob = blob;
          document.getElementById('jpg-preview').src = URL.createObjectURL(blob);
          document.getElementById('jpg-meta-text').textContent = 'JPG Image • ' + (blob.size/1024).toFixed(1) + ' KB • ' + canvas.width + 'x' + canvas.height + ' px';
          document.getElementById('jpg-placeholder').style.display = 'none';
          document.getElementById('jpg-result-view').style.display = 'block';
          document.getElementById('jpg-download-box').style.display = 'block';
          document.getElementById('jpg-badge').style.display = 'inline-block';
          showToast('Converted to JPG format!', 'success');
        }, 'image/jpeg', quality);
      }

      btnDownload.addEventListener('click', () => {
        if (!jpgBlob) return;
        const link = document.createElement('a');
        link.href = URL.createObjectURL(jpgBlob);
        link.download = originalBaseName + '.jpg';
        link.click();
      });
    `
  },

  // 5. Image Cropper
  "image-cropper": {
    extraHead: `
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.13/cropper.min.css"/>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.13/cropper.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="crop-dropzone">
            <input type="file" id="crop-input" accept="image/*">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg>
            </div>
            <div class="dropzone-title">Upload Image to Crop</div>
            <div class="dropzone-subtitle">JPG, PNG, WebP supported</div>
          </div>

          <div id="crop-editor-box" style="display:none; margin-top:1rem;">
            <div style="max-height:400px; background:#000; overflow:hidden; border-radius:var(--radius-md);">
              <img id="image-to-crop" src="" alt="Target to Crop" style="max-width:100%;">
            </div>

            <div style="margin-top:1.25rem;">
              <label class="form-label">Aspect Ratio</label>
              <div class="quick-tags" id="aspect-buttons">
                <button class="btn btn-sm btn-primary aspect-btn" data-ratio="NaN">Freeform</button>
                <button class="btn btn-sm btn-secondary aspect-btn" data-ratio="1">1:1 Square</button>
                <button class="btn btn-sm btn-secondary aspect-btn" data-ratio="1.7777777777777777">16:9 Landscape</button>
                <button class="btn btn-sm btn-secondary aspect-btn" data-ratio="1.3333333333333333">4:3 Standard</button>
                <button class="btn btn-sm btn-secondary aspect-btn" data-ratio="0.8">4:5 Portrait</button>
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:1rem;">
              <button type="button" class="btn btn-sm btn-secondary" id="btn-rotate-left">↶ Rotate Left</button>
              <button type="button" class="btn btn-sm btn-secondary" id="btn-rotate-right">↷ Rotate Right</button>
              <button type="button" class="btn btn-sm btn-secondary" id="btn-reset-crop">Reset Box</button>
              <button type="button" class="btn btn-sm btn-secondary" id="btn-change-crop-img">Change Image</button>
            </div>

            <div class="form-group" style="margin-top:1rem; margin-bottom:0.5rem;">
              <label class="form-label" for="crop-format">Output Format</label>
              <select class="form-control" id="crop-format">
                <option value="image/jpeg">JPG (Standard)</option>
                <option value="image/png">PNG (Lossless)</option>
                <option value="image/webp">WEBP (Compact)</option>
              </select>
            </div>

            <button type="button" class="btn btn-primary" id="btn-execute-crop" style="width:100%; margin-top:1rem;">
              Crop &amp; Generate Preview
            </button>
          </div>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Cropped Output</span>
                <span class="badge badge-success" id="cropped-badge" style="display:none;">Cropped</span>
              </div>

              <div id="crop-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload an image and adjust the crop boundaries to preview the result.</p>
              </div>

              <div id="crop-result-view" style="display:none; text-align:center;">
                <div style="border:1px solid var(--border-color); border-radius:var(--radius-md); overflow:hidden; margin-bottom:1rem; max-height:280px; background:var(--bg-surface);">
                  <img id="cropped-preview" src="" alt="Cropped Preview" style="max-height:280px; margin:0 auto; object-fit:contain;">
                </div>
                <div class="file-meta" id="crop-meta-text" style="font-weight:600; color:var(--text-main);"></div>
              </div>
            </div>

            <div id="crop-download-box" style="display:none; margin-top:1.5rem;">
              <button class="btn btn-success" id="btn-download-cropped" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Cropped Image
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      let cropper = null;
      let croppedCanvas = null;

      const fileInput = document.getElementById('crop-input');
      const dropzone = document.getElementById('crop-dropzone');
      const imgElement = document.getElementById('image-to-crop');
      const editorBox = document.getElementById('crop-editor-box');
      const btnCrop = document.getElementById('btn-execute-crop');
      const btnDownload = document.getElementById('btn-download-cropped');

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) loadCropFile(e.target.files[0]);
      });

      dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files.length) loadCropFile(e.dataTransfer.files[0]);
      });

      function loadCropFile(file) {
        if (!file.type.startsWith('image/')) {
          showToast('Please select a valid image file.', 'error');
          return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
          imgElement.src = ev.target.result;
          dropzone.style.display = 'none';
          editorBox.style.display = 'block';

          if (cropper) cropper.destroy();
          cropper = new Cropper(imgElement, {
            aspectRatio: NaN,
            viewMode: 1,
            autoCropArea: 0.8,
            responsive: true
          });
        };
        reader.readAsDataURL(file);
      }

      document.getElementById('btn-change-crop-img').addEventListener('click', () => {
        if (cropper) { cropper.destroy(); cropper = null; }
        croppedCanvas = null;
        fileInput.value = '';
        editorBox.style.display = 'none';
        dropzone.style.display = 'flex';
        document.getElementById('crop-placeholder').style.display = 'block';
        document.getElementById('crop-result-view').style.display = 'none';
        document.getElementById('crop-download-box').style.display = 'none';
        document.getElementById('cropped-badge').style.display = 'none';
      });

      document.querySelectorAll('.aspect-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.aspect-btn').forEach(b => {
            b.classList.remove('btn-primary');
            b.classList.add('btn-secondary');
          });
          btn.classList.add('btn-primary');
          btn.classList.remove('btn-secondary');

          const ratio = parseFloat(btn.dataset.ratio);
          if (cropper) cropper.setAspectRatio(ratio);
        });
      });

      document.getElementById('btn-rotate-left').addEventListener('click', () => {
        if (cropper) cropper.rotate(-90);
      });
      document.getElementById('btn-rotate-right').addEventListener('click', () => {
        if (cropper) cropper.rotate(90);
      });
      document.getElementById('btn-reset-crop').addEventListener('click', () => {
        if (cropper) cropper.reset();
      });

      btnCrop.addEventListener('click', () => {
        if (!cropper) return;
        croppedCanvas = cropper.getCroppedCanvas();
        if (!croppedCanvas) return;

        const fmt = document.getElementById('crop-format').value;
        const dataUrl = fmt === 'image/png' ? croppedCanvas.toDataURL('image/png') : croppedCanvas.toDataURL(fmt, 0.92);
        document.getElementById('cropped-preview').src = dataUrl;
        document.getElementById('crop-meta-text').textContent = croppedCanvas.width + ' x ' + croppedCanvas.height + ' px';

        document.getElementById('crop-placeholder').style.display = 'none';
        document.getElementById('crop-result-view').style.display = 'block';
        document.getElementById('crop-download-box').style.display = 'block';
        document.getElementById('cropped-badge').style.display = 'inline-block';
        showToast('Image cropped successfully!', 'success');
      });

      btnDownload.addEventListener('click', () => {
        if (!croppedCanvas) return;
        const fmt = document.getElementById('crop-format').value;
        const ext = fmt === 'image/png' ? 'png' : (fmt === 'image/webp' ? 'webp' : 'jpg');
        const link = document.createElement('a');
        link.href = fmt === 'image/png' ? croppedCanvas.toDataURL('image/png') : croppedCanvas.toDataURL(fmt, 0.92);
        link.download = 'smarthub-cropped.' + ext;
        link.click();
      });
    `
  },

  // 6. Image to PDF Converter
  "image-to-pdf": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="img2pdf-dropzone">
            <input type="file" id="img2pdf-input" multiple accept="image/jpeg,image/png,image/webp">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="10" cy="13" r="1.5"/><polyline points="15 17 12 14 9 17"/></svg>
            </div>
            <div class="dropzone-title">Select Single or Multiple Images</div>
            <div class="dropzone-subtitle">JPG, PNG, WEBP (Batch to PDF)</div>
          </div>

          <div id="image-queue-wrapper" style="display:none; margin-top:1.5rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
              <span class="form-label" style="margin:0;">Uploaded Images (<span id="queue-count">0</span>)</span>
              <button class="btn btn-sm btn-secondary" id="btn-clear-queue">Clear All</button>
            </div>
            <div id="image-queue-list" style="display:flex; flex-direction:column; gap:0.5rem; max-height:220px; overflow-y:auto; padding-right:4px;"></div>
          </div>

          <div class="form-row" style="margin-top:1.5rem;">
            <div class="form-group">
              <label class="form-label">Page Orientation</label>
              <select class="form-control" id="pdf-orientation">
                <option value="p">Portrait</option>
                <option value="l">Landscape</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Page Format</label>
              <select class="form-control" id="pdf-format">
                <option value="a4">A4 (Standard)</option>
                <option value="letter">US Letter</option>
              </select>
            </div>
          </div>

          <button class="btn btn-primary" id="btn-generate-pdf" style="width:100%;" disabled>
            Convert Images to PDF
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Generated PDF</span>
                <span class="badge badge-success" id="pdf-badge" style="display:none;">Ready</span>
              </div>

              <div id="img2pdf-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Add one or more images on the left and convert to combine them into a single clean PDF.</p>
              </div>

              <div id="img2pdf-result-view" style="display:none; text-align:center; padding:1.5rem 0;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.5" style="margin:0 auto 1rem;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                <h4 style="font-size:1.15rem; font-weight:700;" id="result-pdf-name">smarthub-document.pdf</h4>
                <p class="file-meta" id="result-pdf-meta" style="margin-top:0.35rem; font-size:0.875rem;">1 Page(s)</p>
              </div>
            </div>

            <div id="img2pdf-download-wrap" style="display:none; margin-top:1.5rem;">
              <button class="btn btn-success" id="btn-download-doc" style="width:100%;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download PDF Document
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      let uploadedFiles = [];
      let generatedPdfBlob = null;

      const fileInput = document.getElementById('img2pdf-input');
      const queueList = document.getElementById('image-queue-list');
      const queueWrapper = document.getElementById('image-queue-wrapper');
      const queueCount = document.getElementById('queue-count');
      const btnGenerate = document.getElementById('btn-generate-pdf');
      const btnClear = document.getElementById('btn-clear-queue');
      const btnDownload = document.getElementById('btn-download-doc');

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
          for (let file of e.target.files) {
            if (!file.type.startsWith('image/')) continue;
            uploadedFiles.push(file);
          }
          renderQueue();
        }
      });

      const img2pdfDropzone = document.getElementById('img2pdf-dropzone');
      img2pdfDropzone.addEventListener('dragover', (e) => { e.preventDefault(); img2pdfDropzone.classList.add('dragover'); });
      img2pdfDropzone.addEventListener('dragleave', () => img2pdfDropzone.classList.remove('dragover'));
      img2pdfDropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        img2pdfDropzone.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
          for (let file of e.dataTransfer.files) {
            if (file.type.startsWith('image/')) uploadedFiles.push(file);
          }
          renderQueue();
        }
      });

      btnClear.addEventListener('click', () => {
        uploadedFiles = [];
        generatedPdfBlob = null;
        fileInput.value = '';
        renderQueue();
        document.getElementById('img2pdf-placeholder').style.display = 'block';
        document.getElementById('img2pdf-result-view').style.display = 'none';
        document.getElementById('img2pdf-download-wrap').style.display = 'none';
        document.getElementById('pdf-badge').style.display = 'none';
      });

      function renderQueue() {
        queueCount.textContent = uploadedFiles.length;
        if (uploadedFiles.length === 0) {
          queueWrapper.style.display = 'none';
          btnGenerate.disabled = true;
          return;
        }

        queueWrapper.style.display = 'block';
        btnGenerate.disabled = false;
        queueList.innerHTML = uploadedFiles.map((f, idx) => \`
          <div class="file-preview-card" style="margin:0; padding:0.5rem 0.75rem;">
            <div class="file-preview-info">
              <span class="badge badge-primary">\${idx + 1}</span>
              <span class="file-name" style="max-width:180px;">\${f.name}</span>
            </div>
            <button class="btn btn-sm" style="color:var(--danger); padding:0.2rem 0.5rem;" onclick="removeQueueItem(\${idx})">✕</button>
          </div>
        \`).join('');
      }

      window.removeQueueItem = function(index) {
        uploadedFiles.splice(index, 1);
        renderQueue();
      };

      btnGenerate.addEventListener('click', async () => {
        if (uploadedFiles.length === 0) return;
        btnGenerate.disabled = true;
        btnGenerate.textContent = 'Converting to PDF...';
        try {
          const { jsPDF } = window.jspdf;
          const orientation = document.getElementById('pdf-orientation').value;
          const format = document.getElementById('pdf-format').value;

          const doc = new jsPDF({
            orientation: orientation,
            unit: 'mm',
            format: format
          });

          const pageWidth = doc.internal.pageSize.getWidth();
          const pageHeight = doc.internal.pageSize.getHeight();
          const margin = 10;

          for (let i = 0; i < uploadedFiles.length; i++) {
            if (i > 0) doc.addPage(format, orientation);
            const imgData = await readFileAsDataURL(uploadedFiles[i]);
            const img = await loadImgElement(imgData);

            const c = document.createElement('canvas');
            c.width = img.naturalWidth;
            c.height = img.naturalHeight;
            const cx = c.getContext('2d');
            cx.fillStyle = '#ffffff';
            cx.fillRect(0, 0, c.width, c.height);
            cx.drawImage(img, 0, 0);
            const safeJpg = c.toDataURL('image/jpeg', 0.92);

            const maxW = pageWidth - (margin * 2);
            const maxH = pageHeight - (margin * 2);

            let w = maxW;
            let h = (img.naturalHeight * w) / img.naturalWidth;

            if (h > maxH) {
              h = maxH;
              w = (img.naturalWidth * h) / img.naturalHeight;
            }

            const x = (pageWidth - w) / 2;
            const y = (pageHeight - h) / 2;

            doc.addImage(safeJpg, 'JPEG', x, y, w, h);
          }

          generatedPdfBlob = doc.output('blob');
          document.getElementById('result-pdf-name').textContent = 'smarthub-' + uploadedFiles.length + '-images.pdf';
          document.getElementById('result-pdf-meta').textContent = uploadedFiles.length + ' page(s) • ' + (generatedPdfBlob.size/1024).toFixed(1) + ' KB';
          document.getElementById('img2pdf-placeholder').style.display = 'none';
          document.getElementById('img2pdf-result-view').style.display = 'block';
          document.getElementById('img2pdf-download-wrap').style.display = 'block';
          document.getElementById('pdf-badge').style.display = 'inline-block';
          showToast('PDF created successfully with ' + uploadedFiles.length + ' page(s)!', 'success');
        } catch (err) {
          showToast('Failed to convert images: ' + (err.message || 'Check image files'), 'error');
        } finally {
          btnGenerate.disabled = uploadedFiles.length === 0;
          btnGenerate.textContent = 'Convert Images to PDF';
        }
      });

      btnDownload.addEventListener('click', () => {
        if (!generatedPdfBlob) return;
        const url = URL.createObjectURL(generatedPdfBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'smarthub-document.pdf';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
      });

      function readFileAsDataURL(file) {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target.result);
          reader.onerror = () => reject(new Error('Failed to read ' + file.name));
          reader.readAsDataURL(file);
        });
      }

      function loadImgElement(url) {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error('Invalid image format'));
          img.src = url;
        });
      }
    `
  },

  // 7. Smart Background Remover
  "background-remover": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="bg-dropzone">
            <input type="file" id="bg-file" accept="image/jpeg,image/png,image/webp">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            </div>
            <div class="dropzone-title">Upload Image to Remove Background</div>
            <div class="dropzone-subtitle">Supports JPG, PNG, WEBP (Max 20MB)</div>
          </div>

          <div id="bg-controls" style="display:none; margin-top:1.25rem;">
            <div class="form-group">
              <label class="form-label" for="bg-algo-mode">Removal Method</label>
              <select class="form-control" id="bg-algo-mode">
                <option value="flood" selected>Smart Edge Flood-Fill (Recommended - Protects Subject)</option>
                <option value="global">Global Color Key (Studio / Green Screen)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" style="display:flex; justify-content:space-between;">
                <span>Color Detection Sensitivity / Tolerance</span>
                <span id="tol-val" style="font-weight:700; color:var(--primary);">32%</span>
              </label>
              <input type="range" class="range-slider" id="bg-tolerance" min="5" max="80" value="32">
            </div>

            <div class="form-group">
              <label class="form-label" for="bg-replace-mode">Replacement Background</label>
              <select class="form-control" id="bg-replace-mode">
                <option value="transparent">Transparent (PNG)</option>
                <option value="#ffffff">Solid Pure White</option>
                <option value="#111827">Dark Studio (#111827)</option>
                <option value="#f3f4f6">Soft Light Gray (#F3F4F6)</option>
                <option value="#3b82f6">Vibrant Blue (#3B82F6)</option>
              </select>
            </div>

            <div style="display:flex; gap:0.5rem; margin-top:0.75rem;">
              <button type="button" class="btn btn-primary" id="btn-reprocess-bg" style="flex:2;">
                <span>✨ Re-process Background</span>
              </button>
              <button type="button" class="btn btn-secondary" id="btn-reset-bg" style="flex:1;">Reset</button>
            </div>
          </div>
        </div>

        <div class="workspace-col">
          <div style="background: repeating-conic-gradient(#e2e8f0 0% 25%, #ffffff 0% 50%) 50% / 16px 16px; border:2px dashed var(--border-color); border-radius:var(--radius-md); min-height:360px; display:flex; align-items:center; justify-content:center; overflow:hidden; position:relative;" id="canvas-wrap">
            <div id="bg-placeholder" style="color:var(--text-muted); text-align:center; padding:2rem;">
              Upload an image to see the transparent cutout preview here.
            </div>
            <canvas id="bg-canvas" style="display:none; max-width:100%; max-height:480px; object-fit:contain;"></canvas>
          </div>

          <div id="bg-download-wrap" style="display:none; margin-top:1rem;">
            <button class="btn btn-primary btn-block" id="btn-download-bg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span>Download Cutout PNG</span>
            </button>
          </div>
        </div>
      </div>
    `,
    script: `
      const dropzone = document.getElementById('bg-dropzone');
      const fileInput = document.getElementById('bg-file');
      const controls = document.getElementById('bg-controls');
      const algoMode = document.getElementById('bg-algo-mode');
      const tolSlider = document.getElementById('bg-tolerance');
      const tolVal = document.getElementById('tol-val');
      const replaceMode = document.getElementById('bg-replace-mode');
      const btnReprocess = document.getElementById('btn-reprocess-bg');
      const btnResetBg = document.getElementById('btn-reset-bg');
      const placeholder = document.getElementById('bg-placeholder');
      const canvas = document.getElementById('bg-canvas');
      const ctx = canvas.getContext('2d');
      const dlWrap = document.getElementById('bg-download-wrap');
      const btnDownload = document.getElementById('btn-download-bg');

      let originalImg = null;
      let rawPixels = null;

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) handleImage(e.target.files[0]);
      });

      dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files.length) handleImage(e.dataTransfer.files[0]);
      });

      tolSlider.addEventListener('input', () => {
        tolVal.textContent = tolSlider.value + '%';
      });

      btnResetBg.addEventListener('click', () => {
        originalImg = null;
        rawPixels = null;
        fileInput.value = '';
        dropzone.style.display = 'flex';
        controls.style.display = 'none';
        canvas.style.display = 'none';
        dlWrap.style.display = 'none';
        placeholder.style.display = 'block';
      });

      function handleImage(file) {
        if (!file.type.startsWith('image/')) {
          showToast('Please upload a valid image file (JPG, PNG, WebP).', 'error');
          return;
        }
        if (file.size > 20 * 1024 * 1024) {
          showToast('Image exceeds 20MB limit.', 'error');
          return;
        }
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onerror = () => showToast('Could not decode image.', 'error');
          img.onload = () => {
            originalImg = img;
            const maxEdge = 2400;
            let w = img.naturalWidth, h = img.naturalHeight;
            if (Math.max(w, h) > maxEdge) {
              const s = maxEdge / Math.max(w, h);
              w = Math.round(w * s);
              h = Math.round(h * s);
            }
            canvas.width = w;
            canvas.height = h;
            ctx.drawImage(img, 0, 0, w, h);
            rawPixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
            dropzone.style.display = 'none';
            controls.style.display = 'block';
            placeholder.style.display = 'none';
            canvas.style.display = 'block';
            dlWrap.style.display = 'block';
            removeBackground();
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }

      function removeBackground() {
        if (!originalImg || !rawPixels) return;
        const w = canvas.width;
        const h = canvas.height;
        const src = rawPixels.data;
        const imgData = ctx.createImageData(w, h);
        const dst = imgData.data;
        dst.set(src);

        const corners = [
          0,
          (w - 1) * 4,
          ((h - 1) * w) * 4,
          ((h - 1) * w + (w - 1)) * 4
        ];
        let bgR = 0, bgG = 0, bgB = 0;
        corners.forEach(idx => { bgR += src[idx]; bgG += src[idx + 1]; bgB += src[idx + 2]; });
        bgR /= 4; bgG /= 4; bgB /= 4;

        const tolerance = (parseInt(tolSlider.value, 10) / 100) * 441;
        const tolSq = tolerance * tolerance;
        const bgChoice = replaceMode.value;
        let fillR = 0, fillG = 0, fillB = 0, fillA = 0;
        if (bgChoice !== 'transparent' && bgChoice.startsWith('#')) {
          fillR = parseInt(bgChoice.slice(1, 3), 16);
          fillG = parseInt(bgChoice.slice(3, 5), 16);
          fillB = parseInt(bgChoice.slice(5, 7), 16);
          fillA = 255;
        }

        const totalPx = w * h;
        const isBg = new Uint8Array(totalPx);

        if (algoMode.value === 'flood') {
          const visited = new Uint8Array(totalPx);
          const queue = new Int32Array(totalPx);
          let head = 0, tail = 0;
          const seed = (p) => {
            if (visited[p]) return;
            const idx = p * 4;
            const dr = src[idx] - bgR, dg = src[idx + 1] - bgG, db = src[idx + 2] - bgB;
            if (dr * dr + dg * dg + db * db <= tolSq) {
              visited[p] = 1;
              isBg[p] = 1;
              queue[tail++] = p;
            }
          };
          for (let x = 0; x < w; x++) { seed(x); seed((h - 1) * w + x); }
          for (let y = 1; y < h - 1; y++) { seed(y * w); seed(y * w + w - 1); }

          while (head < tail) {
            const p = queue[head++];
            const x = p % w, y = (p - x) / w;
            if (x > 0) seed(p - 1);
            if (x + 1 < w) seed(p + 1);
            if (y > 0) seed(p - w);
            if (y + 1 < h) seed(p + w);
          }
        } else {
          for (let p = 0; p < totalPx; p++) {
            const idx = p * 4;
            const dr = src[idx] - bgR, dg = src[idx + 1] - bgG, db = src[idx + 2] - bgB;
            if (dr * dr + dg * dg + db * db <= tolSq) isBg[p] = 1;
          }
        }

        for (let p = 0; p < totalPx; p++) {
          if (isBg[p]) {
            const idx = p * 4;
            if (bgChoice === 'transparent') {
              dst[idx + 3] = 0;
            } else {
              dst[idx] = fillR; dst[idx + 1] = fillG; dst[idx + 2] = fillB; dst[idx + 3] = fillA;
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        showToast('Background processed successfully! ✨', 'success');
      }

      btnReprocess.addEventListener('click', removeBackground);
      replaceMode.addEventListener('change', removeBackground);
      algoMode.addEventListener('change', removeBackground);

      btnDownload.addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = 'cutout-image.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    `
  },

  // 8. Canva-Style All-in-One Photo Editor Studio
  "photo-editor": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="pe-studio" id="pe-studio">
        <input type="file" id="pe-file-input" accept="image/jpeg,image/png,image/webp,image/gif" style="display:none;">

        <!-- Top Studio Toolbar -->
        <div class="pe-topbar">
          <div class="pe-topbar-group">
            <button type="button" class="pe-btn" id="pe-btn-upload" title="Upload Photo">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <span>Upload Photo</span>
            </button>
            <button type="button" class="pe-btn" id="pe-btn-sample" title="Load Demo Photo">
              <span>✨ Demo Photo</span>
            </button>
            <button type="button" class="pe-btn" id="pe-btn-undo" disabled title="Undo (Ctrl+Z)">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>
              <span>Undo</span>
            </button>
            <button type="button" class="pe-btn" id="pe-btn-redo" disabled title="Redo (Ctrl+Y)">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>
              <span>Redo</span>
            </button>
            <button type="button" class="pe-btn" id="pe-btn-compare" disabled title="Compare Original vs Edited">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="3" x2="12" y2="21"/><polyline points="8 8 4 12 8 16"/><polyline points="16 8 20 12 16 16"/></svg>
              <span>Compare</span>
            </button>
            <button type="button" class="pe-btn" id="pe-btn-reset" disabled title="Reset All Edits">
              <span>↺ Reset</span>
            </button>
          </div>

          <div class="pe-topbar-group">
            <select id="pe-export-res" class="form-control" style="width:auto; padding:0.4rem 0.65rem; font-size:0.8rem; font-weight:600;" aria-label="Export Resolution">
              <option value="original">Original Size</option>
              <option value="hd">HD (1920px)</option>
              <option value="4k">4K UHD (3840px)</option>
              <option value="8k">8K UHD (7680px)</option>
              <option value="16k">16K Ultra (15360px)</option>
            </select>
            <select id="pe-export-format" class="form-control" style="width:auto; padding:0.4rem 0.65rem; font-size:0.8rem;" aria-label="Export Format">
              <option value="image/png">PNG (Full Quality)</option>
              <option value="image/jpeg">JPG (Full Quality)</option>
              <option value="image/webp">WEBP (Full Quality)</option>
            </select>
            <div id="pe-quality-wrap" style="display:none; align-items:center; gap:0.35rem; font-size:0.78rem; color:var(--text-muted);">
              <span>Q:</span>
              <input type="range" id="pe-export-quality" min="50" max="100" value="100" style="width:70px;">
              <span id="pe-quality-label">100%</span>
            </div>
            <button type="button" class="pe-btn pe-btn-canva" id="pe-btn-download" disabled>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span id="pe-download-label">Download</span>
            </button>
          </div>
        </div>

        <!-- Main Canva-Style 3-Column Studio Body -->
        <div class="pe-workspace-body">
          <!-- Tool Rail -->
          <div class="pe-rail" role="tablist" aria-label="Photo Editing Tools">
            <button type="button" class="pe-rail-btn active" data-tab="filters" role="tab" aria-selected="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
              <span>Filters</span>
            </button>
            <button type="button" class="pe-rail-btn" data-tab="adjust" role="tab">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
              <span>Adjust</span>
            </button>
            <button type="button" class="pe-rail-btn" data-tab="upscale" role="tab">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>
              <span>HD / 16K</span>
            </button>
            <button type="button" class="pe-rail-btn" data-tab="crop" role="tab">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg>
              <span>Crop</span>
            </button>
            <button type="button" class="pe-rail-btn" data-tab="text" role="tab">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
              <span>Text</span>
            </button>
            <button type="button" class="pe-rail-btn" data-tab="stickers" role="tab">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
              <span>Stickers</span>
            </button>
            <button type="button" class="pe-rail-btn" data-tab="draw" role="tab">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/></svg>
              <span>Draw</span>
            </button>
            <button type="button" class="pe-rail-btn" data-tab="frames" role="tab">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>
              <span>Frames</span>
            </button>
          </div>

          <!-- Active Tool Panel -->
          <div class="pe-panel" id="pe-panel">
            <!-- Panel 1: Filters -->
            <div class="pe-tab-pane" data-pane="filters">
              <div class="pe-panel-header">
                <h3 class="pe-panel-title">Photo Filters</h3>
                <button type="button" class="pe-btn" id="pe-btn-clear-filter" style="padding:0.25rem 0.55rem; font-size:0.72rem;">None</button>
              </div>
              <div class="pe-slider-row">
                <div class="pe-slider-head">
                  <span>Filter Intensity</span>
                  <span class="pe-slider-val" id="pe-val-filterIntensity">100%</span>
                </div>
                <input type="range" class="pe-range" id="pe-filter-intensity" min="0" max="100" value="100">
              </div>
              <div class="pe-section-label">Canva-Style Presets</div>
              <div class="pe-filter-grid" id="pe-filter-grid"></div>
            </div>

            <!-- Panel 2: Adjust (Brightness, Light, Color, Effects) -->
            <div class="pe-tab-pane" data-pane="adjust" style="display:none;">
              <div class="pe-panel-header">
                <h3 class="pe-panel-title">Adjust &amp; Light</h3>
                <button type="button" class="pe-btn" id="pe-btn-reset-adjust" style="padding:0.25rem 0.55rem; font-size:0.72rem;">Reset</button>
              </div>

              <button type="button" class="pe-btn pe-btn-canva" id="pe-btn-auto-enhance" style="width:100%; padding:0.55rem;">
                <span>✨ Auto Enhance (Magic Fix)</span>
              </button>

              <div class="pe-section-label">Light &amp; Exposure</div>
              <div id="pe-adjust-light"></div>

              <div class="pe-section-label">Color &amp; Tone</div>
              <div id="pe-adjust-color"></div>

              <div class="pe-section-label">Clarity &amp; Effects</div>
              <div id="pe-adjust-effects"></div>

              <div class="pe-section-label">Duotone Color Tint</div>
              <div class="pe-chip-grid" id="pe-duotone-grid"></div>
              <div class="pe-slider-row" style="margin-top:0.35rem;">
                <div class="pe-slider-head">
                  <span>Duotone Intensity</span>
                  <span class="pe-slider-val" id="pe-val-duotoneIntensity">60%</span>
                </div>
                <input type="range" class="pe-range" id="pe-duotone-intensity" min="0" max="100" value="60">
              </div>
            </div>

            <!-- Panel 2B: HD / 4K / 8K / 16K Upscaler & Blur Fixer -->
            <div class="pe-tab-pane" data-pane="upscale" style="display:none;">
              <div class="pe-panel-header">
                <h3 class="pe-panel-title">HD / 4K / 8K / 16K &amp; De-Blur</h3>
                <button type="button" class="pe-btn" id="pe-btn-reset-upscale" style="padding:0.25rem 0.55rem; font-size:0.72rem;">Reset</button>
              </div>

              <button type="button" class="pe-btn pe-btn-canva" id="pe-btn-make-16k" style="width:100%; padding:0.6rem;">
                <span>⚡ Convert Blurry Photo to 16K HD</span>
              </button>

              <div class="pe-section-label">Output Resolution Preset</div>
              <div class="pe-chip-grid" id="pe-upscale-presets" style="grid-template-columns:repeat(2, minmax(0, 1fr));">
                <button type="button" class="pe-chip-btn active" data-res="original">Original</button>
                <button type="button" class="pe-chip-btn" data-res="hd">HD (1920px)</button>
                <button type="button" class="pe-chip-btn" data-res="4k">4K UHD (3840px)</button>
                <button type="button" class="pe-chip-btn" data-res="8k">8K UHD (7680px)</button>
                <button type="button" class="pe-chip-btn" data-res="16k" style="grid-column:span 2; font-weight:700;">🚀 16K Ultra HD (15360px)</button>
              </div>

              <div id="pe-upscale-dims-preview" style="padding:0.55rem 0.7rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-md); font-size:0.78rem; color:var(--text-main); font-weight:600; text-align:center;">
                Upload a photo to see target HD / 16K size
              </div>

              <div class="pe-section-label">Fix Blurry Photo (De-Blur)</div>
              <div class="pe-chip-grid" id="pe-deblur-presets" style="grid-template-columns:repeat(2, minmax(0, 1fr));">
                <button type="button" class="pe-chip-btn active" data-deblur="off">Off</button>
                <button type="button" class="pe-chip-btn" data-deblur="soft">Soft Fix</button>
                <button type="button" class="pe-chip-btn" data-deblur="strong">Strong De-Blur</button>
                <button type="button" class="pe-chip-btn" data-deblur="ultra">Ultra Crisp</button>
              </div>

              <div class="pe-slider-row">
                <div class="pe-slider-head">
                  <span>De-Blur / Focus Sharp</span>
                  <span class="pe-slider-val" id="pe-val-deblur">0%</span>
                </div>
                <input type="range" class="pe-range" id="pe-deblur" min="0" max="100" value="0">
              </div>

              <div class="pe-slider-row">
                <div class="pe-slider-head">
                  <span>HD Detail &amp; Texture</span>
                  <span class="pe-slider-val" id="pe-val-detail">0%</span>
                </div>
                <input type="range" class="pe-range" id="pe-detail" min="0" max="100" value="0">
              </div>

              <div class="pe-slider-row">
                <div class="pe-slider-head">
                  <span>Denoise (Clean Grain)</span>
                  <span class="pe-slider-val" id="pe-val-denoise">0%</span>
                </div>
                <input type="range" class="pe-range" id="pe-denoise" min="0" max="100" value="0">
              </div>

              <button type="button" class="pe-btn pe-btn-canva" id="pe-btn-upscale-download" style="width:100%; padding:0.6rem;">
                <span>⬇ Download Full Quality</span>
              </button>
            </div>

            <!-- Panel 3: Crop, Rotate, Flip & Resize -->
            <div class="pe-tab-pane" data-pane="crop" style="display:none;">
              <div class="pe-panel-header">
                <h3 class="pe-panel-title">Crop &amp; Transform</h3>
              </div>

              <div class="pe-section-label">Crop Aspect Ratio</div>
              <div class="pe-chip-grid" id="pe-crop-ratios">
                <button type="button" class="pe-chip-btn active" data-ratio="free">Free</button>
                <button type="button" class="pe-chip-btn" data-ratio="1">1:1 Square</button>
                <button type="button" class="pe-chip-btn" data-ratio="0.8">4:5 Portrait</button>
                <button type="button" class="pe-chip-btn" data-ratio="1.7778">16:9 Wide</button>
                <button type="button" class="pe-chip-btn" data-ratio="0.5625">9:16 Story</button>
                <button type="button" class="pe-chip-btn" data-ratio="1.3333">4:3</button>
                <button type="button" class="pe-chip-btn" data-ratio="1.5">3:2</button>
                <button type="button" class="pe-chip-btn" data-ratio="0.7778">Passport</button>
                <button type="button" class="pe-chip-btn" data-ratio="original">Original</button>
              </div>
              <div style="display:flex; gap:0.5rem;">
                <button type="button" class="pe-btn pe-btn-canva" id="pe-btn-apply-crop" style="flex:1;">✓ Apply Crop</button>
                <button type="button" class="pe-btn" id="pe-btn-toggle-crop" style="flex:1;">Hide Box</button>
              </div>

              <div class="pe-section-label">Rotate &amp; Flip</div>
              <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:0.45rem;">
                <button type="button" class="pe-btn" id="pe-btn-rot-left">↺ Rotate -90°</button>
                <button type="button" class="pe-btn" id="pe-btn-rot-right">↻ Rotate +90°</button>
                <button type="button" class="pe-btn" id="pe-btn-flip-h">⇄ Flip Horiz</button>
                <button type="button" class="pe-btn" id="pe-btn-flip-v">⇅ Flip Vert</button>
              </div>

              <div class="pe-slider-row">
                <div class="pe-slider-head">
                  <span>Straighten Angle</span>
                  <span class="pe-slider-val" id="pe-val-straighten">0°</span>
                </div>
                <input type="range" class="pe-range" id="pe-straighten" min="-45" max="45" value="0">
              </div>

              <div class="pe-section-label">Resize Export Dimensions</div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.45rem;">
                <div>
                  <label class="form-label" style="font-size:0.75rem; margin-bottom:0.2rem;">Width (px)</label>
                  <input type="number" class="form-control" id="pe-resize-w" min="16" max="8000" style="padding:0.45rem 0.6rem; font-size:0.82rem;">
                </div>
                <div>
                  <label class="form-label" style="font-size:0.75rem; margin-bottom:0.2rem;">Height (px)</label>
                  <input type="number" class="form-control" id="pe-resize-h" min="16" max="8000" style="padding:0.45rem 0.6rem; font-size:0.82rem;">
                </div>
              </div>
              <label style="display:flex; align-items:center; gap:0.4rem; font-size:0.78rem; color:var(--text-muted); cursor:pointer;">
                <input type="checkbox" id="pe-resize-lock" checked> Lock Aspect Ratio
              </label>
              <button type="button" class="pe-btn" id="pe-btn-apply-resize" style="width:100%;">Apply Resize</button>
            </div>

            <!-- Panel 4: Text Overlays -->
            <div class="pe-tab-pane" data-pane="text" style="display:none;">
              <div class="pe-panel-header">
                <h3 class="pe-panel-title">Add &amp; Style Text</h3>
              </div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.45rem;">
                <button type="button" class="pe-btn pe-btn-canva" id="pe-btn-add-heading">+ Heading</button>
                <button type="button" class="pe-btn" id="pe-btn-add-sub">+ Subheading</button>
              </div>
              <button type="button" class="pe-btn" id="pe-btn-add-badge" style="width:100%;">+ Stylish Badge Text</button>

              <div id="pe-text-props" style="display:none; flex-direction:column; gap:0.7rem; padding-top:0.4rem; border-top:1px solid var(--border-color);">
                <div>
                  <label class="form-label" style="font-size:0.75rem; margin-bottom:0.2rem;">Text Content</label>
                  <textarea class="form-control" id="pe-text-content" rows="2" style="padding:0.45rem 0.6rem; font-size:0.85rem;"></textarea>
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.45rem;">
                  <div>
                    <label class="form-label" style="font-size:0.75rem; margin-bottom:0.2rem;">Font</label>
                    <select class="form-control" id="pe-text-font" style="padding:0.4rem; font-size:0.8rem;">
                      <option value="Plus Jakarta Sans, sans-serif">Modern Sans</option>
                      <option value="Georgia, serif">Classic Serif</option>
                      <option value="Impact, Arial Black, sans-serif">Bold Display</option>
                      <option value="Brush Script MT, cursive">Script</option>
                      <option value="Courier New, monospace">Monospace</option>
                    </select>
                  </div>
                  <div>
                    <label class="form-label" style="font-size:0.75rem; margin-bottom:0.2rem;">Size</label>
                    <input type="number" class="form-control" id="pe-text-size" min="12" max="220" value="48" style="padding:0.4rem; font-size:0.8rem;">
                  </div>
                </div>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
                  <input type="color" id="pe-text-color" value="#ffffff" title="Text Color" style="width:36px; height:32px; border:none; background:none; cursor:pointer;">
                  <button type="button" class="pe-btn" id="pe-text-bold" style="padding:0.35rem 0.6rem;"><strong>B</strong></button>
                  <button type="button" class="pe-btn" id="pe-text-italic" style="padding:0.35rem 0.6rem;"><em>I</em></button>
                  <button type="button" class="pe-btn" id="pe-text-shadow" style="padding:0.35rem 0.6rem;">Shadow</button>
                  <button type="button" class="pe-btn" id="pe-text-bg-toggle" style="padding:0.35rem 0.6rem;">Pill BG</button>
                  <input type="color" id="pe-text-bg-color" value="#111827" title="Background Pill Color" style="width:32px; height:32px; border:none; background:none; cursor:pointer;">
                </div>
                <div style="display:flex; gap:0.45rem;">
                  <button type="button" class="pe-btn" id="pe-text-dup" style="flex:1;">Duplicate</button>
                  <button type="button" class="pe-btn" id="pe-text-del" style="flex:1; color:var(--danger);">Delete</button>
                </div>
              </div>
              <div id="pe-text-empty-hint" style="font-size:0.78rem; color:var(--text-muted); text-align:center; padding:0.75rem 0;">
                Click a button above to add text, then drag it directly on the photo!
              </div>
            </div>

            <!-- Panel 5: Stickers & Badges -->
            <div class="pe-tab-pane" data-pane="stickers" style="display:none;">
              <div class="pe-panel-header">
                <h3 class="pe-panel-title">Stickers &amp; Elements</h3>
              </div>
              <div class="pe-sticker-grid" id="pe-sticker-grid"></div>

              <div id="pe-sticker-props" style="display:none; flex-direction:column; gap:0.65rem; padding-top:0.5rem; border-top:1px solid var(--border-color);">
                <div class="pe-slider-row">
                  <div class="pe-slider-head">
                    <span>Sticker Size</span>
                    <span class="pe-slider-val" id="pe-val-stickerSize">72px</span>
                  </div>
                  <input type="range" class="pe-range" id="pe-sticker-size" min="24" max="260" value="72">
                </div>
                <div class="pe-slider-row">
                  <div class="pe-slider-head">
                    <span>Rotation</span>
                    <span class="pe-slider-val" id="pe-val-stickerRot">0°</span>
                  </div>
                  <input type="range" class="pe-range" id="pe-sticker-rot" min="-180" max="180" value="0">
                </div>
                <div class="pe-slider-row">
                  <div class="pe-slider-head">
                    <span>Opacity</span>
                    <span class="pe-slider-val" id="pe-val-stickerAlpha">100%</span>
                  </div>
                  <input type="range" class="pe-range" id="pe-sticker-alpha" min="15" max="100" value="100">
                </div>
                <button type="button" class="pe-btn" id="pe-sticker-del" style="color:var(--danger);">Remove Selected Sticker</button>
              </div>
            </div>

            <!-- Panel 6: Draw & Brush -->
            <div class="pe-tab-pane" data-pane="draw" style="display:none;">
              <div class="pe-panel-header">
                <h3 class="pe-panel-title">Draw &amp; Markup</h3>
              </div>
              <div class="pe-chip-grid" id="pe-draw-modes">
                <button type="button" class="pe-chip-btn active" data-mode="pen">✏️ Pen</button>
                <button type="button" class="pe-chip-btn" data-mode="highlighter">🖍️ Marker</button>
                <button type="button" class="pe-chip-btn" data-mode="blur">💧 Blur Brush</button>
                <button type="button" class="pe-chip-btn" data-mode="eraser">🧽 Eraser</button>
              </div>
              <div class="pe-section-label">Brush Color</div>
              <div class="pe-swatch-row" id="pe-draw-swatches">
                <button type="button" class="pe-swatch active" data-color="#ef4444" style="background:#ef4444;"></button>
                <button type="button" class="pe-swatch" data-color="#f59e0b" style="background:#f59e0b;"></button>
                <button type="button" class="pe-swatch" data-color="#10b981" style="background:#10b981;"></button>
                <button type="button" class="pe-swatch" data-color="#2563eb" style="background:#2563eb;"></button>
                <button type="button" class="pe-swatch" data-color="#7c3aed" style="background:#7c3aed;"></button>
                <button type="button" class="pe-swatch" data-color="#ffffff" style="background:#ffffff;"></button>
                <button type="button" class="pe-swatch" data-color="#111827" style="background:#111827;"></button>
                <input type="color" id="pe-draw-color" value="#ef4444" title="Custom Brush Color" style="width:28px; height:28px; border:none; background:none; cursor:pointer;">
              </div>
              <div class="pe-slider-row">
                <div class="pe-slider-head">
                  <span>Brush Size</span>
                  <span class="pe-slider-val" id="pe-val-brushSize">8px</span>
                </div>
                <input type="range" class="pe-range" id="pe-brush-size" min="2" max="60" value="8">
              </div>
              <div class="pe-slider-row">
                <div class="pe-slider-head">
                  <span>Brush Opacity</span>
                  <span class="pe-slider-val" id="pe-val-brushAlpha">100%</span>
                </div>
                <input type="range" class="pe-range" id="pe-brush-alpha" min="10" max="100" value="100">
              </div>
              <div style="display:flex; gap:0.45rem;">
                <button type="button" class="pe-btn" id="pe-draw-undo" style="flex:1;">Undo Stroke</button>
                <button type="button" class="pe-btn" id="pe-draw-clear" style="flex:1; color:var(--danger);">Clear All</button>
              </div>
              <p style="font-size:0.75rem; color:var(--text-muted); margin:0;">
                Drag directly on the photo preview to draw!
              </p>
            </div>

            <!-- Panel 7: Frames & Borders -->
            <div class="pe-tab-pane" data-pane="frames" style="display:none;">
              <div class="pe-panel-header">
                <h3 class="pe-panel-title">Frames &amp; Borders</h3>
              </div>
              <div class="pe-chip-grid" id="pe-frame-presets">
                <button type="button" class="pe-chip-btn active" data-frame="none">None</button>
                <button type="button" class="pe-chip-btn" data-frame="white">Classic White</button>
                <button type="button" class="pe-chip-btn" data-frame="polaroid">Polaroid</button>
                <button type="button" class="pe-chip-btn" data-frame="dark">Dark Studio</button>
                <button type="button" class="pe-chip-btn" data-frame="gold">Gold Frame</button>
                <button type="button" class="pe-chip-btn" data-frame="neon">Canva Neon</button>
                <button type="button" class="pe-chip-btn" data-frame="rounded">Rounded</button>
                <button type="button" class="pe-chip-btn" data-frame="circle">Circle DP</button>
              </div>
              <div class="pe-slider-row">
                <div class="pe-slider-head">
                  <span>Border Width</span>
                  <span class="pe-slider-val" id="pe-val-frameWidth">0px</span>
                </div>
                <input type="range" class="pe-range" id="pe-frame-width" min="0" max="80" value="0">
              </div>
              <div class="pe-slider-row">
                <div class="pe-slider-head">
                  <span>Corner Radius</span>
                  <span class="pe-slider-val" id="pe-val-frameRadius">0%</span>
                </div>
                <input type="range" class="pe-range" id="pe-frame-radius" min="0" max="50" value="0">
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span style="font-size:0.8rem; font-weight:600;">Frame Color</span>
                <input type="color" id="pe-frame-color" value="#ffffff" style="width:40px; height:32px; border:none; background:none; cursor:pointer;">
              </div>
            </div>
          </div>

          <!-- Interactive Canvas Stage -->
          <div class="pe-stage-wrap" id="pe-stage-wrap">
            <div class="pe-empty-stage" id="pe-empty-stage">
              <div class="dropzone" id="pe-dropzone" style="cursor:pointer;">
                <div class="dropzone-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                </div>
                <div class="dropzone-title">Upload Photo to Start Editing</div>
                <div class="dropzone-subtitle">Filters, Brightness, Light, Crop, Text, Stickers, Draw &amp; Frames — Canva Style!</div>
              </div>
              <div style="margin-top:0.85rem; display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" id="pe-empty-upload-btn">📁 Choose Photo</button>
                <button type="button" class="btn btn-secondary" id="pe-empty-sample-btn">✨ Try Demo Photo</button>
              </div>
            </div>

            <div class="pe-canvas-box" id="pe-canvas-box" style="display:none;">
              <canvas id="pe-main-canvas"></canvas>
              <div class="pe-compare-divider" id="pe-compare-divider" style="left:50%;">
                <div class="pe-compare-handle">⇄</div>
              </div>
              <div class="pe-crop-overlay" id="pe-crop-overlay">
                <div class="pe-crop-box" id="pe-crop-box">
                  <div class="pe-crop-grid"></div>
                  <div class="pe-crop-handle nw" data-dir="nw"></div>
                  <div class="pe-crop-handle ne" data-dir="ne"></div>
                  <div class="pe-crop-handle sw" data-dir="sw"></div>
                  <div class="pe-crop-handle se" data-dir="se"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Status Bar -->
        <div class="pe-stage-footer">
          <div style="display:flex; flex-wrap:wrap; gap:0.75rem; align-items:center; font-size:0.8rem; color:var(--text-muted);">
            <span id="pe-status-dims">No photo loaded</span>
            <span id="pe-status-filter" class="badge badge-primary" style="display:none;">Filter: Original</span>
          </div>
          <div style="font-size:0.76rem; color:var(--text-muted);">
            Tip: Double-click any slider value to reset it • 100% private in-browser editing
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var fileInput = document.getElementById('pe-file-input');
        var btnUpload = document.getElementById('pe-btn-upload');
        var btnSample = document.getElementById('pe-btn-sample');
        var emptyUploadBtn = document.getElementById('pe-empty-upload-btn');
        var emptySampleBtn = document.getElementById('pe-empty-sample-btn');
        var dropzone = document.getElementById('pe-dropzone');
        var stageWrap = document.getElementById('pe-stage-wrap');
        var emptyStage = document.getElementById('pe-empty-stage');
        var canvasBox = document.getElementById('pe-canvas-box');
        var mainCanvas = document.getElementById('pe-main-canvas');
        var mainCtx = mainCanvas.getContext('2d');

        var btnUndo = document.getElementById('pe-btn-undo');
        var btnRedo = document.getElementById('pe-btn-redo');
        var btnCompare = document.getElementById('pe-btn-compare');
        var btnReset = document.getElementById('pe-btn-reset');
        var btnDownload = document.getElementById('pe-btn-download');
        var btnUpscaleDownload = document.getElementById('pe-btn-upscale-download');
        var downloadLabel = document.getElementById('pe-download-label');
        var exportRes = document.getElementById('pe-export-res');
        var exportFormat = document.getElementById('pe-export-format');
        var qualityWrap = document.getElementById('pe-quality-wrap');
        var exportQuality = document.getElementById('pe-export-quality');
        var qualityLabel = document.getElementById('pe-quality-label');
        var statusDims = document.getElementById('pe-status-dims');
        var statusFilter = document.getElementById('pe-status-filter');
        var upscaleDimsPreview = document.getElementById('pe-upscale-dims-preview');

        var compareDivider = document.getElementById('pe-compare-divider');
        var cropOverlay = document.getElementById('pe-crop-overlay');
        var cropBoxEl = document.getElementById('pe-crop-box');

        var FILTERS = [
          { id: 'none', name: 'Original', fn: function(r,g,b){ return [r,g,b]; } },
          { id: 'fresco', name: 'Fresco', fn: function(r,g,b){ return [r*1.08+10, g*1.06+8, b*1.02+6]; } },
          { id: 'belvedere', name: 'Belvedere', fn: function(r,g,b){ return [r*1.12+8, g*1.03+2, b*0.86-4]; } },
          { id: 'flint', name: 'Flint', fn: function(r,g,b){ return [r*0.95+4, g*1.0+4, b*1.12+10]; } },
          { id: 'bali', name: 'Bali', fn: function(r,g,b){ var avg=(r+g+b)/3; return [avg+(r-avg)*1.32+6, avg+(g-avg)*1.35+4, avg+(b-avg)*1.22]; } },
          { id: 'capri', name: 'Capri', fn: function(r,g,b){ return [r*1.04+14, g*1.1+14, b*1.15+16]; } },
          { id: 'nordic', name: 'Nordic', fn: function(r,g,b){ var avg=(r+g+b)/3; return [avg+(r-avg)*0.72+2, avg+(g-avg)*0.78+6, avg+(b-avg)*0.88+14]; } },
          { id: 'cali', name: 'Cali', fn: function(r,g,b){ return [r*1.1+14, g*1.04+10, b*0.92+12]; } },
          { id: 'rosy', name: 'Rosy', fn: function(r,g,b){ return [r*1.12+10, g*0.95+6, b*1.05+10]; } },
          { id: 'retro', name: 'Retro', fn: function(r,g,b){ return [r*1.05+18, g*0.96+12, b*0.78+16]; } },
          { id: 'vivid', name: 'Vivid', fn: function(r,g,b){ var avg=(r+g+b)/3; return [avg+(r-avg)*1.45, avg+(g-avg)*1.45, avg+(b-avg)*1.45]; } },
          { id: 'drama', name: 'Drama', fn: function(r,g,b){ var avg=(r+g+b)/3; return [(avg+(r-avg)*0.85-128)*1.32+128, (avg+(g-avg)*0.85-128)*1.32+128, (avg+(b-avg)*0.85-128)*1.32+128]; } },
          { id: 'golden', name: 'Golden', fn: function(r,g,b){ return [r*1.18+12, g*1.06+6, b*0.80]; } },
          { id: 'noir', name: 'Noir B&W', fn: function(r,g,b){ var l=0.299*r+0.587*g+0.114*b; var c=(l-128)*1.38+128; return [c,c,c]; } },
          { id: 'silver', name: 'Silver B&W', fn: function(r,g,b){ var l=0.299*r+0.587*g+0.114*b; var c=(l-128)*1.08+134; return [c,c,c]; } },
          { id: 'sepia', name: 'Sepia', fn: function(r,g,b){ return [r*0.393+g*0.769+b*0.189, r*0.349+g*0.686+b*0.168, r*0.272+g*0.534+b*0.131]; } },
          { id: 'cinema', name: 'Cinema', fn: function(r,g,b){ return [r*1.08-4, g*0.98+4, b*1.14-8]; } },
          { id: 'cyber', name: 'Cyber', fn: function(r,g,b){ return [r*1.12, g*0.88+6, b*1.28+14]; } },
          { id: 'fade', name: 'Matte', fn: function(r,g,b){ return [24+r*0.84, 22+g*0.84, 26+b*0.84]; } },
          { id: 'crisp', name: 'Crisp', fn: function(r,g,b){ return [(r-128)*1.16+132, (g-128)*1.16+132, (b-128)*1.16+132]; } },
          { id: 'dreamy', name: 'Dreamy', fn: function(r,g,b){ return [r*0.92+28, g*0.92+24, b*0.96+30]; } }
        ];

        var DUOTONES = [
          { id: 'none', name: 'None', shadow: [0,0,0], highlight: [255,255,255] },
          { id: 'sunset', name: 'Sunset', shadow: [88,28,135], highlight: [251,146,60] },
          { id: 'ocean', name: 'Ocean', shadow: [15,23,42], highlight: [34,211,238] },
          { id: 'berry', name: 'Berry', shadow: [76,5,25], highlight: [244,114,182] },
          { id: 'forest', name: 'Forest', shadow: [6,78,59], highlight: [163,230,53] },
          { id: 'gold', name: 'Gold', shadow: [41,37,36], highlight: [250,204,21] }
        ];

        var STICKERS = [
          '⭐','✨','❤️','🔥','✅','👑','💯','🎉','📸','🚀',
          '🌸','☀️','🏆','👉','💬','💎','🌈','⚡','🎯','🥳'
        ];

        var ADJUST_CONFIG = {
          light: [
            { key: 'brightness', label: 'Brightness', min: -100, max: 100, def: 0 },
            { key: 'contrast', label: 'Contrast', min: -100, max: 100, def: 0 },
            { key: 'exposure', label: 'Exposure', min: -100, max: 100, def: 0 },
            { key: 'highlights', label: 'Highlights', min: -100, max: 100, def: 0 },
            { key: 'shadows', label: 'Shadows', min: -100, max: 100, def: 0 }
          ],
          color: [
            { key: 'warmth', label: 'Temperature (Warmth)', min: -100, max: 100, def: 0 },
            { key: 'tint', label: 'Tint (Green / Magenta)', min: -100, max: 100, def: 0 },
            { key: 'vibrance', label: 'Vibrance', min: -100, max: 100, def: 0 },
            { key: 'saturation', label: 'Saturation', min: -100, max: 100, def: 0 }
          ],
          effects: [
            { key: 'sharpness', label: 'Sharpness', min: 0, max: 100, def: 0 },
            { key: 'clarity', label: 'Clarity / Punch', min: 0, max: 100, def: 0 },
            { key: 'blur', label: 'Blur', min: 0, max: 20, def: 0, unit: 'px' },
            { key: 'vignette', label: 'Vignette', min: 0, max: 100, def: 0, unit: '%' },
            { key: 'fade', label: 'Fade', min: 0, max: 100, def: 0, unit: '%' },
            { key: 'grain', label: 'Film Grain', min: 0, max: 100, def: 0, unit: '%' }
          ]
        };

        var fullSourceCanvas = document.createElement('canvas');
        var previewSourceCanvas = document.createElement('canvas');
        var hasImage = false;
        var activeTab = 'filters';
        var compareMode = false;
        var compareRatio = 0.5;
        var cropActive = false;
        var cropAspect = 'free';
        var cropNorm = { x: 0.1, y: 0.1, w: 0.8, h: 0.8 };
        var renderPending = false;

        var historyStack = [];
        var historyIndex = -1;

        var state = createDefaultState();

        function createDefaultState() {
          return {
            filter: 'none',
            filterIntensity: 100,
            duotone: 'none',
            duotoneIntensity: 60,
            brightness: 0,
            contrast: 0,
            exposure: 0,
            highlights: 0,
            shadows: 0,
            warmth: 0,
            tint: 0,
            vibrance: 0,
            saturation: 0,
            sharpness: 0,
            clarity: 0,
            deblur: 0,
            detail: 0,
            denoise: 0,
            exportRes: 'original',
            blur: 0,
            vignette: 0,
            fade: 0,
            grain: 0,
            rotate90: 0,
            straighten: 0,
            flipH: false,
            flipV: false,
            frameType: 'none',
            frameWidth: 0,
            frameRadius: 0,
            frameColor: '#ffffff',
            texts: [],
            stickers: [],
            strokes: []
          };
        }

        var selectedTextId = null;
        var selectedStickerId = null;
        var drawMode = 'pen';
        var drawColor = '#ef4444';
        var brushSize = 8;
        var brushAlpha = 100;

        // Build Adjust Sliders UI
        function buildAdjustUI() {
          function buildGroup(containerId, list) {
            var el = document.getElementById(containerId);
            el.innerHTML = '';
            list.forEach(function(item) {
              var row = document.createElement('div');
              row.className = 'pe-slider-row';
              var head = document.createElement('div');
              head.className = 'pe-slider-head';
              var lbl = document.createElement('span');
              lbl.textContent = item.label;
              var valSpan = document.createElement('span');
              valSpan.className = 'pe-slider-val';
              valSpan.id = 'pe-val-' + item.key;
              valSpan.title = 'Double-click to reset';
              valSpan.textContent = item.def + (item.unit || '');
              head.appendChild(lbl);
              head.appendChild(valSpan);

              var input = document.createElement('input');
              input.type = 'range';
              input.className = 'pe-range';
              input.id = 'pe-adj-' + item.key;
              input.min = item.min;
              input.max = item.max;
              input.value = item.def;

              input.addEventListener('input', function() {
                state[item.key] = parseInt(input.value, 10);
                valSpan.textContent = state[item.key] + (item.unit || '');
                scheduleRender();
              });
              input.addEventListener('change', function() {
                pushHistory();
              });
              valSpan.addEventListener('dblclick', function() {
                state[item.key] = item.def;
                input.value = item.def;
                valSpan.textContent = item.def + (item.unit || '');
                pushHistory();
                scheduleRender();
              });

              row.appendChild(head);
              row.appendChild(input);
              el.appendChild(row);
            });
          }
          buildGroup('pe-adjust-light', ADJUST_CONFIG.light);
          buildGroup('pe-adjust-color', ADJUST_CONFIG.color);
          buildGroup('pe-adjust-effects', ADJUST_CONFIG.effects);

          var duoGrid = document.getElementById('pe-duotone-grid');
          duoGrid.innerHTML = '';
          DUOTONES.forEach(function(d) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'pe-chip-btn' + (d.id === 'none' ? ' active' : '');
            b.dataset.duotone = d.id;
            b.textContent = d.name;
            b.addEventListener('click', function() {
              state.duotone = d.id;
              syncUIFromState();
              pushHistory();
              scheduleRender();
            });
            duoGrid.appendChild(b);
          });
        }

        // Build Sticker Grid UI
        function buildStickerGrid() {
          var grid = document.getElementById('pe-sticker-grid');
          grid.innerHTML = '';
          STICKERS.forEach(function(emoji) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'pe-sticker-btn';
            btn.textContent = emoji;
            btn.addEventListener('click', function() {
              if (!hasImage) { showToast('Please upload or load a photo first!', 'error'); return; }
              var id = 'st_' + Date.now() + '_' + Math.floor(Math.random()*999);
              state.stickers.push({
                id: id,
                char: emoji,
                x: 0.5,
                y: 0.5,
                size: 76,
                rot: 0,
                alpha: 100
              });
              selectedStickerId = id;
              selectedTextId = null;
              syncStickerPropsUI();
              pushHistory();
              scheduleRender();
            });
            grid.appendChild(btn);
          });
        }

        buildAdjustUI();
        buildStickerGrid();

        // Tab Switching
        document.querySelectorAll('.pe-rail-btn').forEach(function(btn) {
          btn.addEventListener('click', function() {
            var tab = btn.dataset.tab;
            activeTab = tab;
            document.querySelectorAll('.pe-rail-btn').forEach(function(b) {
              b.classList.toggle('active', b === btn);
              b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
            });
            document.querySelectorAll('.pe-tab-pane').forEach(function(pane) {
              pane.style.display = pane.dataset.pane === tab ? 'flex' : 'none';
              if (pane.dataset.pane === tab) {
                pane.style.flexDirection = 'column';
                pane.style.gap = '0.85rem';
              }
            });
            if (tab === 'crop' && hasImage) {
              cropActive = true;
              updateCropOverlayUI();
            } else {
              cropActive = false;
              cropOverlay.style.display = 'none';
            }
            mainCanvas.style.cursor = tab === 'draw' ? 'crosshair' : 'default';
          });
        });

        // Upload & Sample Photo Handlers
        function triggerUpload() { fileInput.click(); }
        btnUpload.addEventListener('click', triggerUpload);
        emptyUploadBtn.addEventListener('click', triggerUpload);
        dropzone.addEventListener('click', triggerUpload);

        stageWrap.addEventListener('dragover', function(e) {
          e.preventDefault();
          dropzone.classList.add('dragover');
        });
        stageWrap.addEventListener('dragleave', function() {
          dropzone.classList.remove('dragover');
        });
        stageWrap.addEventListener('drop', function(e) {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files && e.dataTransfer.files.length) {
            loadImageFile(e.dataTransfer.files[0]);
          }
        });

        fileInput.addEventListener('change', function(e) {
          if (e.target.files && e.target.files.length) {
            loadImageFile(e.target.files[0]);
          }
        });

        function loadImageFile(file) {
          if (!file.type.startsWith('image/')) {
            showToast('Please select a valid JPG, PNG, or WebP image.', 'error');
            return;
          }
          var reader = new FileReader();
          reader.onload = function(ev) {
            var img = new Image();
            img.onload = function() {
              initLoadedImage(img);
              showToast('Photo loaded into studio! 🎨', 'success');
            };
            img.src = ev.target.result;
          };
          reader.readAsDataURL(file);
        }

        function loadDemoPhoto() {
          var c = document.createElement('canvas');
          c.width = 1200;
          c.height = 800;
          var x = c.getContext('2d');
          var sky = x.createLinearGradient(0, 0, 0, 520);
          sky.addColorStop(0, '#1e3a8a');
          sky.addColorStop(0.45, '#ec4899');
          sky.addColorStop(1, '#fbbf24');
          x.fillStyle = sky;
          x.fillRect(0, 0, 1200, 800);

          // Sun
          var sunGrad = x.createRadialGradient(780, 320, 15, 780, 320, 160);
          sunGrad.addColorStop(0, '#fffbeb');
          sunGrad.addColorStop(0.35, '#fde047');
          sunGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
          x.fillStyle = sunGrad;
          x.beginPath();
          x.arc(780, 320, 160, 0, Math.PI * 2);
          x.fill();

          // Back Mountains
          x.fillStyle = '#4c1d95';
          x.beginPath();
          x.moveTo(0, 520); x.lineTo(240, 330); x.lineTo(500, 480);
          x.lineTo(760, 300); x.lineTo(1040, 460); x.lineTo(1200, 370);
          x.lineTo(1200, 800); x.lineTo(0, 800); x.closePath();
          x.fill();

          // Front Hills
          x.fillStyle = '#312e81';
          x.beginPath();
          x.moveTo(0, 590); x.lineTo(350, 440); x.lineTo(660, 560);
          x.lineTo(960, 450); x.lineTo(1200, 540);
          x.lineTo(1200, 800); x.lineTo(0, 800); x.closePath();
          x.fill();

          // Lake Reflection
          var lake = x.createLinearGradient(0, 560, 0, 800);
          lake.addColorStop(0, '#7c3aed');
          lake.addColorStop(0.5, '#db2777');
          lake.addColorStop(1, '#1e1b4b');
          x.fillStyle = lake;
          x.fillRect(0, 560, 1200, 240);

          // Sun Reflection Ripples
          x.fillStyle = 'rgba(253, 224, 71, 0.55)';
          for (var i = 0; i < 14; i++) {
            var w = 130 - i * 6;
            x.fillRect(780 - w/2 + (i%2===0?6:-6), 575 + i*14, w, 5);
          }

          // Foreground Silhouette Trees
          x.fillStyle = '#0f172a';
          [110, 160, 210, 1050, 1110].forEach(function(tx, idx) {
            var h = 90 + (idx % 2) * 35;
            x.beginPath();
            x.moveTo(tx, 580 - h);
            x.lineTo(tx - 32, 580);
            x.lineTo(tx + 32, 580);
            x.closePath();
            x.fill();
          });

          var img = new Image();
          img.onload = function() {
            initLoadedImage(img);
            showToast('Demo photo loaded! Try Filters, Brightness & Text ✨', 'success');
          };
          img.src = c.toDataURL('image/png');
        }

        btnSample.addEventListener('click', loadDemoPhoto);
        emptySampleBtn.addEventListener('click', loadDemoPhoto);

        function initLoadedImage(img) {
          fullSourceCanvas.width = img.naturalWidth || img.width;
          fullSourceCanvas.height = img.naturalHeight || img.height;
          fullSourceCanvas.getContext('2d').drawImage(img, 0, 0);

          rebuildPreviewSource();
          state = createDefaultState();
          selectedTextId = null;
          selectedStickerId = null;
          compareMode = false;
          btnCompare.classList.remove('active');
          compareDivider.style.display = 'none';
          cropNorm = { x: 0.1, y: 0.1, w: 0.8, h: 0.8 };
          cropActive = (activeTab === 'crop');
          hasImage = true;

          emptyStage.style.display = 'none';
          canvasBox.style.display = 'inline-flex';
          btnCompare.disabled = false;
          btnReset.disabled = false;
          btnDownload.disabled = false;

          historyStack = [];
          historyIndex = -1;
          pushHistory();

          syncUIFromState();
          buildFilterThumbnails();
          renderPreview();
        }

        function rebuildPreviewSource() {
          var fw = fullSourceCanvas.width;
          var fh = fullSourceCanvas.height;
          var maxDim = 960;
          var scale = Math.min(1, maxDim / Math.max(fw, fh));
          previewSourceCanvas.width = Math.max(1, Math.round(fw * scale));
          previewSourceCanvas.height = Math.max(1, Math.round(fh * scale));
          var pctx = previewSourceCanvas.getContext('2d');
          pctx.clearRect(0, 0, previewSourceCanvas.width, previewSourceCanvas.height);
          pctx.drawImage(fullSourceCanvas, 0, 0, previewSourceCanvas.width, previewSourceCanvas.height);
        }

        // Build Live Filter Thumbnails
        function buildFilterThumbnails() {
          var grid = document.getElementById('pe-filter-grid');
          grid.innerHTML = '';

          var thumbCanvas = document.createElement('canvas');
          var tSize = 84;
          thumbCanvas.width = tSize;
          thumbCanvas.height = tSize;
          var tCtx = thumbCanvas.getContext('2d');

          var sw = previewSourceCanvas.width;
          var sh = previewSourceCanvas.height;
          var minSide = Math.min(sw, sh);
          var sx = (sw - minSide) / 2;
          var sy = (sh - minSide) / 2;
          tCtx.drawImage(previewSourceCanvas, sx, sy, minSide, minSide, 0, 0, tSize, tSize);
          var baseData = tCtx.getImageData(0, 0, tSize, tSize);

          FILTERS.forEach(function(flt) {
            var card = document.createElement('button');
            card.type = 'button';
            card.className = 'pe-filter-card' + (state.filter === flt.id ? ' active' : '');
            card.dataset.filter = flt.id;

            var c = document.createElement('canvas');
            c.className = 'pe-filter-thumb';
            c.width = tSize;
            c.height = tSize;
            var cx = c.getContext('2d');
            var imgD = cx.createImageData(tSize, tSize);
            var src = baseData.data;
            var dst = imgD.data;
            for (var i = 0; i < src.length; i += 4) {
              var out = flt.fn(src[i], src[i+1], src[i+2]);
              dst[i] = clamp(out[0]);
              dst[i+1] = clamp(out[1]);
              dst[i+2] = clamp(out[2]);
              dst[i+3] = src[i+3];
            }
            cx.putImageData(imgD, 0, 0);

            var nameSpan = document.createElement('span');
            nameSpan.className = 'pe-filter-name';
            nameSpan.textContent = flt.name;

            card.appendChild(c);
            card.appendChild(nameSpan);
            card.addEventListener('click', function() {
              state.filter = flt.id;
              syncUIFromState();
              pushHistory();
              scheduleRender();
            });
            grid.appendChild(card);
          });
        }

        function clamp(v) {
          return v < 0 ? 0 : (v > 255 ? 255 : v);
        }

        // Core Rendering Pipeline (used for both Preview and Full-Res Export)
        function renderToCanvas(sourceCanvas, targetCanvas, st, isExport) {
          var sw = sourceCanvas.width;
          var sh = sourceCanvas.height;

          var totalAngle = ((st.rotate90 || 0) + (st.straighten || 0)) * Math.PI / 180;
          var rot90Abs = Math.abs(st.rotate90 || 0) % 180;
          var baseW = rot90Abs === 90 ? sh : sw;
          var baseH = rot90Abs === 90 ? sw : sh;

          // Step 1: Geometric Transform (Rotate + Straighten + Flip)
          var geoCanvas = document.createElement('canvas');
          geoCanvas.width = baseW;
          geoCanvas.height = baseH;
          var gctx = geoCanvas.getContext('2d');

          if (st.blur > 0) {
            var blurScale = isExport ? (sw / Math.max(1, previewSourceCanvas.width)) : 1;
            gctx.filter = 'blur(' + (st.blur * blurScale).toFixed(2) + 'px)';
          }

          gctx.save();
          gctx.translate(baseW / 2, baseH / 2);
          gctx.rotate(totalAngle);
          if (st.straighten !== 0) {
            // Slight zoom to hide rotated corners cleanly when straightening
            var rad = Math.abs(st.straighten) * Math.PI / 180;
            var zoomFill = Math.cos(rad) + Math.sin(rad) * Math.max(baseW / baseH, baseH / baseW);
            gctx.scale(zoomFill, zoomFill);
          }
          gctx.scale(st.flipH ? -1 : 1, st.flipV ? -1 : 1);
          gctx.drawImage(sourceCanvas, -sw / 2, -sh / 2);
          gctx.restore();
          gctx.filter = 'none';

          // Step 2: Pixel-Level Filters + Adjustments
          var fltObj = FILTERS.find(function(f) { return f.id === st.filter; }) || FILTERS[0];
          var fltAmt = (st.filter === 'none') ? 0 : (st.filterIntensity / 100);
          var duoObj = DUOTONES.find(function(d) { return d.id === st.duotone; }) || DUOTONES[0];
          var duoAmt = (st.duotone === 'none') ? 0 : (st.duotoneIntensity / 100);

          var needsPixelPass = (
            fltAmt > 0 || duoAmt > 0 ||
            st.brightness !== 0 || st.contrast !== 0 || st.exposure !== 0 ||
            st.highlights !== 0 || st.shadows !== 0 ||
            st.warmth !== 0 || st.tint !== 0 || st.vibrance !== 0 || st.saturation !== 0 ||
            st.fade > 0 || st.grain > 0 || st.clarity > 0 || st.sharpness > 0 ||
            st.deblur > 0 || st.detail > 0 || st.denoise > 0
          );

          if (needsPixelPass) {
            var imgData = gctx.getImageData(0, 0, baseW, baseH);
            var d = imgData.data;

            // Optional Edge-Preserving Denoise (removes blur/JPEG blockiness before sharpening)
            if (st.denoise > 0 && baseW > 2 && baseH > 2) {
              var dnCopy = new Uint8ClampedArray(d);
              var dnBlend = (st.denoise / 100) * 0.78;
              var rowB = baseW * 4;
              var diffThresh = 42;
              for (var dy = 1; dy < baseH - 1; dy++) {
                var rOff = dy * rowB;
                for (var dx = 1; dx < baseW - 1; dx++) {
                  var dIdx = rOff + dx * 4;
                  var cr = dnCopy[dIdx], cg = dnCopy[dIdx + 1], cb = dnCopy[dIdx + 2];
                  var sumR = cr, sumG = cg, sumB = cb, wSum = 1;
                  var offs = [-4, 4, -rowB, rowB];
                  for (var k = 0; k < 4; k++) {
                    var nIdx = dIdx + offs[k];
                    var nr = dnCopy[nIdx], ng = dnCopy[nIdx + 1], nb = dnCopy[nIdx + 2];
                    if (Math.abs(nr - cr) + Math.abs(ng - cg) + Math.abs(nb - cb) < diffThresh) {
                      sumR += nr; sumG += ng; sumB += nb; wSum++;
                    }
                  }
                  if (wSum > 1) {
                    d[dIdx] = cr + ((sumR / wSum) - cr) * dnBlend;
                    d[dIdx + 1] = cg + ((sumG / wSum) - cg) * dnBlend;
                    d[dIdx + 2] = cb + ((sumB / wSum) - cb) * dnBlend;
                  }
                }
              }
            }

            var expMult = Math.pow(2, st.exposure / 80);
            var briAdd = st.brightness * 1.1;
            var conVal = st.contrast * 1.1 + st.clarity * 0.25 + (st.detail || 0) * 0.18;
            var conFactor = (259 * (conVal + 255)) / (255 * (259 - conVal));
            var satMult = 1 + (st.saturation / 100);
            var vibAmt = st.vibrance / 100;
            var fadeFloor = st.fade * 0.52;
            var fadeScale = 1 - st.fade * 0.002;
            var grainAmp = st.grain * 0.85;

            for (var i = 0; i < d.length; i += 4) {
              var r = d[i];
              var g = d[i + 1];
              var b = d[i + 2];

              // Filter preset blend
              if (fltAmt > 0) {
                var fo = fltObj.fn(r, g, b);
                r = r + (fo[0] - r) * fltAmt;
                g = g + (fo[1] - g) * fltAmt;
                b = b + (fo[2] - b) * fltAmt;
              }

              // Exposure + Brightness
              if (st.exposure !== 0) { r *= expMult; g *= expMult; b *= expMult; }
              if (briAdd !== 0) { r += briAdd; g += briAdd; b += briAdd; }

              // Contrast
              if (conVal !== 0) {
                r = conFactor * (r - 128) + 128;
                g = conFactor * (g - 128) + 128;
                b = conFactor * (b - 128) + 128;
              }

              // Highlights & Shadows
              if (st.highlights !== 0 || st.shadows !== 0) {
                var lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
                if (st.highlights !== 0) {
                  var hw = Math.max(0, (lum - 0.5) * 2);
                  var hAdd = hw * st.highlights * 0.85;
                  r += hAdd; g += hAdd; b += hAdd;
                }
                if (st.shadows !== 0) {
                  var swW = Math.max(0, (0.5 - lum) * 2);
                  var sAdd = swW * st.shadows * 0.85;
                  r += sAdd; g += sAdd; b += sAdd;
                }
              }

              // Warmth & Tint
              if (st.warmth !== 0) {
                r += st.warmth * 0.65;
                g += st.warmth * 0.1;
                b -= st.warmth * 0.65;
              }
              if (st.tint !== 0) {
                g -= st.tint * 0.55;
                r += st.tint * 0.25;
                b += st.tint * 0.25;
              }

              // Vibrance
              if (vibAmt !== 0) {
                var mx = Math.max(r, g, b);
                var mn = Math.min(r, g, b);
                var satN = mx > 0 ? (mx - mn) / mx : 0;
                var lumV = 0.299 * r + 0.587 * g + 0.114 * b;
                var vMul = 1 + vibAmt * (1 - satN);
                r = lumV + (r - lumV) * vMul;
                g = lumV + (g - lumV) * vMul;
                b = lumV + (b - lumV) * vMul;
              }

              // Saturation
              if (st.saturation !== 0) {
                var lumS = 0.299 * r + 0.587 * g + 0.114 * b;
                r = lumS + (r - lumS) * satMult;
                g = lumS + (g - lumS) * satMult;
                b = lumS + (b - lumS) * satMult;
              }

              // Duotone
              if (duoAmt > 0) {
                var lD = clamp(0.299 * r + 0.587 * g + 0.114 * b) / 255;
                var dr = duoObj.shadow[0] + (duoObj.highlight[0] - duoObj.shadow[0]) * lD;
                var dg = duoObj.shadow[1] + (duoObj.highlight[1] - duoObj.shadow[1]) * lD;
                var db = duoObj.shadow[2] + (duoObj.highlight[2] - duoObj.shadow[2]) * lD;
                r = r + (dr - r) * duoAmt;
                g = g + (dg - g) * duoAmt;
                b = b + (db - b) * duoAmt;
              }

              // Fade
              if (st.fade > 0) {
                r = fadeFloor + r * fadeScale;
                g = fadeFloor + g * fadeScale;
                b = fadeFloor + b * fadeScale;
              }

              // Grain
              if (grainAmp > 0) {
                var noise = (Math.random() - 0.5) * grainAmp;
                r += noise; g += noise; b += noise;
              }

              d[i] = clamp(r);
              d[i + 1] = clamp(g);
              d[i + 2] = clamp(b);
            }

            // Sharpness / Clarity / Multi-Radius De-Blur Focus Recovery
            var r1Amt = (st.sharpness * 0.012) + (st.clarity * 0.005) + ((st.deblur || 0) * 0.022) + ((st.detail || 0) * 0.012);
            var r2Amt = ((st.deblur || 0) * 0.015) + ((st.detail || 0) * 0.006);
            if ((r1Amt > 0 || r2Amt > 0) && baseW > 4 && baseH > 4) {
              var srcCopy = new Uint8ClampedArray(d);
              var rowBytes = baseW * 4;
              var row2Bytes = rowBytes * 2;
              for (var y = 2; y < baseH - 2; y++) {
                var rowOff = y * rowBytes;
                for (var x = 2; x < baseW - 2; x++) {
                  var idx = rowOff + x * 4;
                  for (var ch = 0; ch < 3; ch++) {
                    var cVal = srcCopy[idx + ch];
                    var avg1 = (
                      srcCopy[idx - 4 + ch] +
                      srcCopy[idx + 4 + ch] +
                      srcCopy[idx - rowBytes + ch] +
                      srcCopy[idx + rowBytes + ch]
                    ) * 0.25;
                    var delta = (cVal - avg1) * r1Amt;
                    if (r2Amt > 0) {
                      var avg2 = (
                        srcCopy[idx - 8 + ch] +
                        srcCopy[idx + 8 + ch] +
                        srcCopy[idx - row2Bytes + ch] +
                        srcCopy[idx + row2Bytes + ch]
                      ) * 0.25;
                      delta += (cVal - avg2) * r2Amt;
                    }
                    // Guard against harsh overshoot halos
                    if (delta > 65) delta = 65;
                    if (delta < -65) delta = -65;
                    d[idx + ch] = clamp(cVal + delta);
                  }
                }
              }
            }

            gctx.putImageData(imgData, 0, 0);
          }

          // Step 3: Vignette
          if (st.vignette > 0) {
            var cxV = baseW / 2;
            var cyV = baseH / 2;
            var outerR = Math.sqrt(cxV * cxV + cyV * cyV);
            var vGrad = gctx.createRadialGradient(cxV, cyV, outerR * 0.35, cxV, cyV, outerR);
            vGrad.addColorStop(0, 'rgba(0,0,0,0)');
            vGrad.addColorStop(1, 'rgba(0,0,0,' + (st.vignette / 100 * 0.85).toFixed(2) + ')');
            gctx.fillStyle = vGrad;
            gctx.fillRect(0, 0, baseW, baseH);
          }

          // Step 4: Draw Strokes & Selective Blur Brush (on image coordinate space)
          if (st.strokes && st.strokes.length) {
            var hasBlurStroke = st.strokes.some(function(s) { return s.mode === 'blur'; });
            var blurredLayer = null;
            if (hasBlurStroke) {
              blurredLayer = document.createElement('canvas');
              blurredLayer.width = baseW;
              blurredLayer.height = baseH;
              var blCtx = blurredLayer.getContext('2d');
              var bPx = Math.max(6, Math.round(14 * (baseW / 600)));
              if ('filter' in blCtx) {
                blCtx.filter = 'blur(' + bPx + 'px)';
                blCtx.drawImage(geoCanvas, 0, 0);
                blCtx.filter = 'none';
              } else {
                var ds = document.createElement('canvas');
                ds.width = Math.max(8, Math.round(baseW / 12));
                ds.height = Math.max(8, Math.round(baseH / 12));
                ds.getContext('2d').drawImage(geoCanvas, 0, 0, ds.width, ds.height);
                blCtx.imageSmoothingEnabled = true;
                blCtx.drawImage(ds, 0, 0, baseW, baseH);
              }
            }
            st.strokes.forEach(function(stroke) {
              if (!stroke.points || !stroke.points.length) return;
              var lw = stroke.size * (baseW / 600);
              if (stroke.mode === 'blur' && blurredLayer) {
                var maskC = document.createElement('canvas');
                maskC.width = baseW;
                maskC.height = baseH;
                var mctx = maskC.getContext('2d');
                mctx.lineCap = 'round';
                mctx.lineJoin = 'round';
                mctx.lineWidth = lw;
                mctx.strokeStyle = 'rgba(255,255,255,' + ((stroke.alpha || 100) / 100) + ')';
                mctx.beginPath();
                mctx.moveTo(stroke.points[0].x * baseW, stroke.points[0].y * baseH);
                if (stroke.points.length === 1) {
                  mctx.lineTo(stroke.points[0].x * baseW + 0.1, stroke.points[0].y * baseH);
                } else {
                  for (var bp = 1; bp < stroke.points.length; bp++) {
                    mctx.lineTo(stroke.points[bp].x * baseW, stroke.points[bp].y * baseH);
                  }
                }
                mctx.stroke();
                mctx.globalCompositeOperation = 'source-in';
                mctx.drawImage(blurredLayer, 0, 0);
                gctx.drawImage(maskC, 0, 0);
                return;
              }
              gctx.save();
              gctx.lineCap = 'round';
              gctx.lineJoin = 'round';
              gctx.lineWidth = lw;
              if (stroke.mode === 'eraser') {
                gctx.globalCompositeOperation = 'destination-out';
                gctx.strokeStyle = 'rgba(0,0,0,1)';
              } else {
                gctx.globalAlpha = stroke.mode === 'highlighter' ? 0.38 : (stroke.alpha / 100);
                gctx.strokeStyle = stroke.color;
              }
              gctx.beginPath();
              gctx.moveTo(stroke.points[0].x * baseW, stroke.points[0].y * baseH);
              if (stroke.points.length === 1) {
                gctx.lineTo(stroke.points[0].x * baseW + 0.1, stroke.points[0].y * baseH);
              } else {
                for (var p = 1; p < stroke.points.length; p++) {
                  gctx.lineTo(stroke.points[p].x * baseW, stroke.points[p].y * baseH);
                }
              }
              gctx.stroke();
              gctx.restore();
            });
          }

          // Step 5: Stickers
          if (st.stickers && st.stickers.length) {
            st.stickers.forEach(function(sk) {
              gctx.save();
              var px = sk.x * baseW;
              var py = sk.y * baseH;
              var fontPx = sk.size * (baseW / 600);
              gctx.translate(px, py);
              gctx.rotate((sk.rot || 0) * Math.PI / 180);
              gctx.globalAlpha = (sk.alpha || 100) / 100;
              gctx.font = fontPx + 'px sans-serif';
              gctx.textAlign = 'center';
              gctx.textBaseline = 'middle';
              gctx.fillText(sk.char, 0, 0);
              if (!isExport && sk.id === selectedStickerId && activeTab === 'stickers') {
                gctx.strokeStyle = '#2563eb';
                gctx.lineWidth = 2;
                gctx.setLineDash([4, 4]);
                gctx.strokeRect(-fontPx * 0.65, -fontPx * 0.65, fontPx * 1.3, fontPx * 1.3);
              }
              gctx.restore();
            });
          }

          // Step 6: Text Layers
          if (st.texts && st.texts.length) {
            st.texts.forEach(function(tx) {
              gctx.save();
              var px = tx.x * baseW;
              var py = tx.y * baseH;
              var fontPx = Math.max(10, tx.size * (baseW / 600));
              var fontStr = (tx.italic ? 'italic ' : '') + (tx.bold ? '700 ' : '400 ') + fontPx + 'px ' + tx.font;
              gctx.font = fontStr;
              gctx.textAlign = 'center';
              gctx.textBaseline = 'middle';
              var lines = (tx.text || '').split('\\n');
              var lineH = fontPx * 1.25;
              var maxW = 0;
              lines.forEach(function(ln) {
                var w = gctx.measureText(ln).width;
                if (w > maxW) maxW = w;
              });
              var totalH = lines.length * lineH;

              if (tx.bgEnabled) {
                var padX = fontPx * 0.45;
                var padY = fontPx * 0.25;
                gctx.fillStyle = tx.bgColor || '#111827';
                roundRectPath(gctx, px - maxW/2 - padX, py - totalH/2 - padY, maxW + padX*2, totalH + padY*2, fontPx * 0.25);
                gctx.fill();
              }

              if (tx.shadow) {
                gctx.shadowColor = 'rgba(0,0,0,0.55)';
                gctx.shadowBlur = fontPx * 0.2;
                gctx.shadowOffsetY = fontPx * 0.08;
              }
              gctx.fillStyle = tx.color || '#ffffff';
              lines.forEach(function(ln, li) {
                var ly = py - totalH/2 + lineH*(li + 0.5);
                gctx.fillText(ln, px, ly);
              });

              if (!isExport && tx.id === selectedTextId && activeTab === 'text') {
                gctx.shadowColor = 'transparent';
                gctx.strokeStyle = '#3b82f6';
                gctx.lineWidth = 2;
                gctx.setLineDash([5, 4]);
                gctx.strokeRect(px - maxW/2 - 10, py - totalH/2 - 8, maxW + 20, totalH + 16);
              }
              gctx.restore();
            });
          }

          // Step 7: Frame & Corner Radius Output
          var pad = Math.round((st.frameWidth || 0) * (baseW / 600));
          var bottomExtra = st.frameType === 'polaroid' ? Math.round(pad * 2.2) : 0;
          var outW = baseW + pad * 2;
          var outH = baseH + pad * 2 + bottomExtra;

          targetCanvas.width = outW;
          targetCanvas.height = outH;
          var octx = targetCanvas.getContext('2d');
          octx.clearRect(0, 0, outW, outH);

          if (st.frameType === 'circle') {
            var side = Math.min(outW, outH);
            octx.save();
            octx.beginPath();
            octx.arc(outW / 2, outH / 2, side / 2, 0, Math.PI * 2);
            octx.clip();
            if (pad > 0) {
              octx.fillStyle = st.frameColor || '#ffffff';
              octx.fillRect(0, 0, outW, outH);
            }
            octx.drawImage(geoCanvas, pad, pad);
            octx.restore();
          } else {
            if (pad > 0) {
              if (st.frameType === 'neon') {
                var nGrad = octx.createLinearGradient(0, 0, outW, outH);
                nGrad.addColorStop(0, '#00c4cc');
                nGrad.addColorStop(0.5, '#5a32fa');
                nGrad.addColorStop(1, '#ec4899');
                octx.fillStyle = nGrad;
              } else if (st.frameType === 'gold') {
                var goGrad = octx.createLinearGradient(0, 0, outW, outH);
                goGrad.addColorStop(0, '#fde047');
                goGrad.addColorStop(0.5, '#ca8a04');
                goGrad.addColorStop(1, '#fef08a');
                octx.fillStyle = goGrad;
              } else {
                octx.fillStyle = st.frameColor || '#ffffff';
              }
              var rOuter = (st.frameRadius / 100) * Math.min(outW, outH) * 0.5;
              if (rOuter > 0) {
                roundRectPath(octx, 0, 0, outW, outH, rOuter);
                octx.fill();
              } else {
                octx.fillRect(0, 0, outW, outH);
              }
            }

            var rInner = (st.frameRadius / 100) * Math.min(baseW, baseH) * 0.5;
            if (rInner > 0) {
              octx.save();
              roundRectPath(octx, pad, pad, baseW, baseH, rInner);
              octx.clip();
              octx.drawImage(geoCanvas, pad, pad);
              octx.restore();
            } else {
              octx.drawImage(geoCanvas, pad, pad);
            }
          }
        }

        function roundRectPath(ctx, x, y, w, h, r) {
          var rad = Math.min(r, w / 2, h / 2);
          ctx.beginPath();
          ctx.moveTo(x + rad, y);
          ctx.arcTo(x + w, y, x + w, y + h, rad);
          ctx.arcTo(x + w, y + h, x, y + h, rad);
          ctx.arcTo(x, y + h, x, y, rad);
          ctx.arcTo(x, y, x + w, y, rad);
          ctx.closePath();
        }

        function scheduleRender() {
          if (!hasImage || renderPending) return;
          renderPending = true;
          requestAnimationFrame(function() {
            renderPending = false;
            renderPreview();
          });
        }

        function renderPreview() {
          if (!hasImage) return;
          var activePreviewSrc = previewSourceCanvas;
          if (state.exportRes && state.exportRes !== 'original') {
            var pMax = Math.max(previewSourceCanvas.width, previewSourceCanvas.height);
            var targetPreviewEdge = (state.exportRes === '16k' || state.exportRes === '8k') ? 1440 : 1200;
            if (pMax < targetPreviewEdge) {
              var pScale = targetPreviewEdge / Math.max(1, pMax);
              activePreviewSrc = progressiveScaleCanvas(
                previewSourceCanvas,
                Math.round(previewSourceCanvas.width * pScale),
                Math.round(previewSourceCanvas.height * pScale)
              );
            }
          }
          renderToCanvas(activePreviewSrc, mainCanvas, state, false);

          if (compareMode) {
            var origPreview = document.createElement('canvas');
            var origState = createDefaultState();
            origState.rotate90 = state.rotate90;
            origState.flipH = state.flipH;
            origState.flipV = state.flipV;
            renderToCanvas(activePreviewSrc, origPreview, origState, false);

            var splitX = Math.round(mainCanvas.width * compareRatio);
            mainCtx.save();
            mainCtx.beginPath();
            mainCtx.rect(0, 0, splitX, mainCanvas.height);
            mainCtx.clip();
            mainCtx.drawImage(origPreview, 0, 0, mainCanvas.width, mainCanvas.height);
            mainCtx.restore();
          }

          var fw = fullSourceCanvas.width;
          var fh = fullSourceCanvas.height;
          var rot90 = Math.abs(state.rotate90 || 0) % 180;
          var expW = rot90 === 90 ? fh : fw;
          var expH = rot90 === 90 ? fw : fh;
          var targetDimInfo = getTargetExportInfo();
          statusDims.textContent = 'Source: ' + expW + ' × ' + expH + ' px | Export: ' + targetDimInfo.w + ' × ' + targetDimInfo.h + ' px (' + targetDimInfo.label + ')';
          if (upscaleDimsPreview) {
            var mp = ((targetDimInfo.w * targetDimInfo.h) / 1000000).toFixed(1);
            upscaleDimsPreview.textContent = 'Target Output: ' + targetDimInfo.w + ' × ' + targetDimInfo.h + ' px (' + mp + ' MP • ' + targetDimInfo.label + ')';
          }
          if (downloadLabel) {
            downloadLabel.textContent = state.exportRes === 'original' ? 'Download' : ('Download ' + targetDimInfo.shortLabel);
          }
          document.getElementById('pe-resize-w').value = expW;
          document.getElementById('pe-resize-h').value = expH;

          var fltObj = FILTERS.find(function(f) { return f.id === state.filter; });
          statusFilter.style.display = 'inline-block';
          statusFilter.textContent = 'Filter: ' + (fltObj ? fltObj.name : 'Original');

          if (cropActive) updateCropOverlayUI();
        }

        function getTargetExportInfo() {
          var fw = fullSourceCanvas.width || 1200;
          var fh = fullSourceCanvas.height || 800;
          var rot90 = Math.abs(state.rotate90 || 0) % 180;
          var baseW = rot90 === 90 ? fh : fw;
          var baseH = rot90 === 90 ? fw : fh;
          var resMap = {
            original: { maxEdge: 0, label: 'Original Size', shortLabel: 'HD' },
            hd: { maxEdge: 1920, label: 'HD 1080p', shortLabel: 'HD' },
            '4k': { maxEdge: 3840, label: '4K UHD', shortLabel: '4K' },
            '8k': { maxEdge: 7680, label: '8K UHD', shortLabel: '8K' },
            '16k': { maxEdge: 15360, label: '16K Ultra HD', shortLabel: '16K' }
          };
          var cfg = resMap[state.exportRes] || resMap.original;
          if (!cfg.maxEdge) {
            return { w: baseW, h: baseH, label: cfg.label, shortLabel: cfg.shortLabel };
          }
          var longEdge = Math.max(baseW, baseH);
          var scale = cfg.maxEdge / Math.max(1, longEdge);
          var tw = Math.max(1, Math.round(baseW * scale));
          var th = Math.max(1, Math.round(baseH * scale));
          // Safe browser canvas area cap (~225MP)
          var maxArea = 225000000;
          if (tw * th > maxArea) {
            var areaScale = Math.sqrt(maxArea / (tw * th));
            tw = Math.floor(tw * areaScale);
            th = Math.floor(th * areaScale);
          }
          return { w: tw, h: th, label: cfg.label, shortLabel: cfg.shortLabel };
        }

        function progressiveScaleCanvas(srcCanvas, targetW, targetH) {
          var cur = srcCanvas;
          var cw = cur.width;
          var ch = cur.height;
          if (cw === targetW && ch === targetH) return cur;

          while (cw < targetW || ch < targetH) {
            var nextW = Math.min(targetW, Math.round(cw * 2));
            var nextH = Math.min(targetH, Math.round(ch * 2));
            if (nextW === cw && nextH === ch) break;
            var step = document.createElement('canvas');
            step.width = nextW;
            step.height = nextH;
            var sctx = step.getContext('2d');
            sctx.imageSmoothingEnabled = true;
            sctx.imageSmoothingQuality = 'high';
            sctx.drawImage(cur, 0, 0, nextW, nextH);
            cur = step;
            cw = nextW;
            ch = nextH;
          }
          if (cw !== targetW || ch !== targetH) {
            var finalC = document.createElement('canvas');
            finalC.width = targetW;
            finalC.height = targetH;
            var fctx = finalC.getContext('2d');
            fctx.imageSmoothingEnabled = true;
            fctx.imageSmoothingQuality = 'high';
            fctx.drawImage(cur, 0, 0, targetW, targetH);
            cur = finalC;
          }
          return cur;
        }

        // Auto Enhance (Histogram Analysis)
        document.getElementById('pe-btn-auto-enhance').addEventListener('click', function() {
          if (!hasImage) { showToast('Upload a photo first!', 'error'); return; }
          var pCtx = previewSourceCanvas.getContext('2d');
          var data = pCtx.getImageData(0, 0, previewSourceCanvas.width, previewSourceCanvas.height).data;
          var sumLum = 0;
          var count = 0;
          var minL = 255, maxL = 0;
          for (var i = 0; i < data.length; i += 16) {
            var l = 0.299 * data[i] + 0.587 * data[i+1] + 0.114 * data[i+2];
            sumLum += l;
            if (l < minL) minL = l;
            if (l > maxL) maxL = l;
            count++;
          }
          var avgLum = sumLum / Math.max(1, count);
          var spread = maxL - minL;

          state.brightness = Math.max(-25, Math.min(28, Math.round((128 - avgLum) * 0.35)));
          state.contrast = spread < 180 ? 22 : 12;
          state.vibrance = 24;
          state.clarity = 18;
          state.sharpness = 16;
          state.shadows = avgLum < 115 ? 18 : 6;
          state.highlights = avgLum > 145 ? -15 : 5;

          syncUIFromState();
          pushHistory();
          scheduleRender();
          showToast('Auto Enhance applied! ✨', 'success');
        });

        // Reset Adjustments & Reset All
        document.getElementById('pe-btn-reset-adjust').addEventListener('click', function() {
          var def = createDefaultState();
          Object.keys(ADJUST_CONFIG).forEach(function(g) {
            ADJUST_CONFIG[g].forEach(function(item) { state[item.key] = def[item.key]; });
          });
          state.duotone = 'none';
          syncUIFromState();
          pushHistory();
          scheduleRender();
        });

        document.getElementById('pe-btn-clear-filter').addEventListener('click', function() {
          state.filter = 'none';
          state.filterIntensity = 100;
          syncUIFromState();
          pushHistory();
          scheduleRender();
        });

        btnReset.addEventListener('click', function() {
          if (!hasImage) return;
          state = createDefaultState();
          selectedTextId = null;
          selectedStickerId = null;
          syncUIFromState();
          pushHistory();
          scheduleRender();
          showToast('All edits reset to original.', 'info');
        });

        // Filter & Duotone Intensity
        var filterIntEl = document.getElementById('pe-filter-intensity');
        filterIntEl.addEventListener('input', function() {
          state.filterIntensity = parseInt(filterIntEl.value, 10);
          document.getElementById('pe-val-filterIntensity').textContent = state.filterIntensity + '%';
          scheduleRender();
        });
        filterIntEl.addEventListener('change', pushHistory);

        var duoIntEl = document.getElementById('pe-duotone-intensity');
        duoIntEl.addEventListener('input', function() {
          state.duotoneIntensity = parseInt(duoIntEl.value, 10);
          document.getElementById('pe-val-duotoneIntensity').textContent = state.duotoneIntensity + '%';
          scheduleRender();
        });
        duoIntEl.addEventListener('change', pushHistory);

        // Rotate, Straighten & Flip
        document.getElementById('pe-btn-rot-left').addEventListener('click', function() {
          if (!hasImage) return;
          state.rotate90 = (state.rotate90 - 90 + 360) % 360;
          pushHistory();
          scheduleRender();
        });
        document.getElementById('pe-btn-rot-right').addEventListener('click', function() {
          if (!hasImage) return;
          state.rotate90 = (state.rotate90 + 90) % 360;
          pushHistory();
          scheduleRender();
        });
        document.getElementById('pe-btn-flip-h').addEventListener('click', function() {
          if (!hasImage) return;
          state.flipH = !state.flipH;
          pushHistory();
          scheduleRender();
        });
        document.getElementById('pe-btn-flip-v').addEventListener('click', function() {
          if (!hasImage) return;
          state.flipV = !state.flipV;
          pushHistory();
          scheduleRender();
        });
        var straightenEl = document.getElementById('pe-straighten');
        straightenEl.addEventListener('input', function() {
          state.straighten = parseInt(straightenEl.value, 10);
          document.getElementById('pe-val-straighten').textContent = state.straighten + '°';
          scheduleRender();
        });
        straightenEl.addEventListener('change', pushHistory);

        // Interactive Crop Overlay
        document.querySelectorAll('#pe-crop-ratios .pe-chip-btn').forEach(function(btn) {
          btn.addEventListener('click', function() {
            document.querySelectorAll('#pe-crop-ratios .pe-chip-btn').forEach(function(b) {
              b.classList.toggle('active', b === btn);
            });
            cropAspect = btn.dataset.ratio;
            if (!hasImage) return;
            cropActive = true;
            if (cropAspect !== 'free') {
              var ratio = cropAspect === 'original' ? (mainCanvas.width / mainCanvas.height) : parseFloat(cropAspect);
              var cRatio = mainCanvas.width / mainCanvas.height;
              var nw = 0.8;
              var nh = (nw * cRatio) / ratio;
              if (nh > 0.85) {
                nh = 0.85;
                nw = (nh * ratio) / cRatio;
              }
              cropNorm = { x: (1 - nw) / 2, y: (1 - nh) / 2, w: nw, h: nh };
            } else {
              cropNorm = { x: 0.1, y: 0.1, w: 0.8, h: 0.8 };
            }
            updateCropOverlayUI();
          });
        });

        document.getElementById('pe-btn-toggle-crop').addEventListener('click', function() {
          if (!hasImage) return;
          cropActive = !cropActive;
          this.textContent = cropActive ? 'Hide Box' : 'Show Box';
          updateCropOverlayUI();
        });

        function updateCropOverlayUI() {
          if (!cropActive || !hasImage) {
            cropOverlay.style.display = 'none';
            return;
          }
          cropOverlay.style.display = 'block';
          cropBoxEl.style.left = (cropNorm.x * 100) + '%';
          cropBoxEl.style.top = (cropNorm.y * 100) + '%';
          cropBoxEl.style.width = (cropNorm.w * 100) + '%';
          cropBoxEl.style.height = (cropNorm.h * 100) + '%';
        }

        // Crop Drag & Corner Resize
        (function initCropPointer() {
          var dragType = null;
          var startX = 0, startY = 0;
          var startCrop = null;

          cropBoxEl.addEventListener('pointerdown', function(e) {
            e.stopPropagation();
            dragType = e.target.dataset.dir || 'move';
            startX = e.clientX;
            startY = e.clientY;
            startCrop = Object.assign({}, cropNorm);
            cropBoxEl.setPointerCapture(e.pointerId);
          });

          cropBoxEl.addEventListener('pointermove', function(e) {
            if (!dragType || !startCrop) return;
            var rect = cropOverlay.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            var dx = (e.clientX - startX) / rect.width;
            var dy = (e.clientY - startY) / rect.height;

            if (dragType === 'move') {
              cropNorm.x = Math.max(0, Math.min(1 - startCrop.w, startCrop.x + dx));
              cropNorm.y = Math.max(0, Math.min(1 - startCrop.h, startCrop.y + dy));
            } else {
              var nx = startCrop.x, ny = startCrop.y, nw = startCrop.w, nh = startCrop.h;
              if (dragType.indexOf('e') !== -1) nw = Math.max(0.08, Math.min(1 - nx, startCrop.w + dx));
              if (dragType.indexOf('s') !== -1) nh = Math.max(0.08, Math.min(1 - ny, startCrop.h + dy));
              if (dragType.indexOf('w') !== -1) {
                var maxDx = startCrop.w - 0.08;
                var clampedDx = Math.max(-startCrop.x, Math.min(maxDx, dx));
                nx = startCrop.x + clampedDx;
                nw = startCrop.w - clampedDx;
              }
              if (dragType.indexOf('n') !== -1) {
                var maxDy = startCrop.h - 0.08;
                var clampedDy = Math.max(-startCrop.y, Math.min(maxDy, dy));
                ny = startCrop.y + clampedDy;
                nh = startCrop.h - clampedDy;
              }
              cropNorm = { x: nx, y: ny, w: nw, h: nh };
            }
            updateCropOverlayUI();
          });

          cropBoxEl.addEventListener('pointerup', function() { dragType = null; });
          cropBoxEl.addEventListener('pointercancel', function() { dragType = null; });
        })();

        document.getElementById('pe-btn-apply-crop').addEventListener('click', function() {
          if (!hasImage) return;
          var fw = fullSourceCanvas.width;
          var fh = fullSourceCanvas.height;
          var rot90Abs = Math.abs(state.rotate90 || 0) % 180;
          var baseW = rot90Abs === 90 ? fh : fw;
          var baseH = rot90Abs === 90 ? fw : fh;

          var rotCanvas = document.createElement('canvas');
          rotCanvas.width = baseW;
          rotCanvas.height = baseH;
          var rctx = rotCanvas.getContext('2d');
          rctx.save();
          rctx.translate(baseW / 2, baseH / 2);
          rctx.rotate(((state.rotate90 || 0) + (state.straighten || 0)) * Math.PI / 180);
          if (state.straighten !== 0) {
            var rad = Math.abs(state.straighten) * Math.PI / 180;
            var zoomFill = Math.cos(rad) + Math.sin(rad) * Math.max(baseW / baseH, baseH / baseW);
            rctx.scale(zoomFill, zoomFill);
          }
          rctx.scale(state.flipH ? -1 : 1, state.flipV ? -1 : 1);
          rctx.drawImage(fullSourceCanvas, -fw / 2, -fh / 2);
          rctx.restore();

          var sx = Math.round(cropNorm.x * baseW);
          var sy = Math.round(cropNorm.y * baseH);
          var sw = Math.max(16, Math.round(cropNorm.w * baseW));
          var sh = Math.max(16, Math.round(cropNorm.h * baseH));

          var cropped = document.createElement('canvas');
          cropped.width = sw;
          cropped.height = sh;
          cropped.getContext('2d').drawImage(rotCanvas, sx, sy, sw, sh, 0, 0, sw, sh);

          fullSourceCanvas.width = sw;
          fullSourceCanvas.height = sh;
          fullSourceCanvas.getContext('2d').drawImage(cropped, 0, 0);
          state.rotate90 = 0;
          state.straighten = 0;
          state.flipH = false;
          state.flipV = false;
          rebuildPreviewSource();
          cropNorm = { x: 0.1, y: 0.1, w: 0.8, h: 0.8 };
          cropActive = false;
          cropOverlay.style.display = 'none';
          syncUIFromState();
          buildFilterThumbnails();
          pushHistory();
          renderPreview();
          showToast('Image cropped to ' + sw + ' × ' + sh + ' px! ✂️', 'success');
        });

        // Resize Controls
        var resizeWEl = document.getElementById('pe-resize-w');
        var resizeHEl = document.getElementById('pe-resize-h');
        var resizeLock = document.getElementById('pe-resize-lock');

        resizeWEl.addEventListener('input', function() {
          if (!hasImage || !resizeLock.checked) return;
          var w = parseInt(resizeWEl.value, 10) || 1;
          var ratio = fullSourceCanvas.height / fullSourceCanvas.width;
          resizeHEl.value = Math.max(1, Math.round(w * ratio));
        });
        resizeHEl.addEventListener('input', function() {
          if (!hasImage || !resizeLock.checked) return;
          var h = parseInt(resizeHEl.value, 10) || 1;
          var ratio = fullSourceCanvas.width / fullSourceCanvas.height;
          resizeWEl.value = Math.max(1, Math.round(h * ratio));
        });

        document.getElementById('pe-btn-apply-resize').addEventListener('click', function() {
          if (!hasImage) return;
          var tw = Math.max(16, Math.min(8000, parseInt(resizeWEl.value, 10) || fullSourceCanvas.width));
          var th = Math.max(16, Math.min(8000, parseInt(resizeHEl.value, 10) || fullSourceCanvas.height));
          var tmp = document.createElement('canvas');
          tmp.width = tw;
          tmp.height = th;
          var tctx = tmp.getContext('2d');
          tctx.imageSmoothingEnabled = true;
          tctx.imageSmoothingQuality = 'high';
          tctx.drawImage(fullSourceCanvas, 0, 0, tw, th);
          fullSourceCanvas.width = tw;
          fullSourceCanvas.height = th;
          fullSourceCanvas.getContext('2d').drawImage(tmp, 0, 0);
          rebuildPreviewSource();
          pushHistory();
          renderPreview();
          showToast('Resized to ' + tw + ' × ' + th + ' px!', 'success');
        });

        // Text Controls
        function addTextLayer(textStr, sizeVal, boldVal, bgVal) {
          if (!hasImage) { showToast('Upload a photo first!', 'error'); return; }
          var id = 'tx_' + Date.now() + '_' + Math.floor(Math.random()*999);
          state.texts.push({
            id: id,
            text: textStr,
            x: 0.5,
            y: 0.5,
            size: sizeVal,
            font: 'Plus Jakarta Sans, sans-serif',
            color: '#ffffff',
            bgColor: '#2563eb',
            bgEnabled: bgVal,
            bold: boldVal,
            italic: false,
            shadow: !bgVal
          });
          selectedTextId = id;
          selectedStickerId = null;
          syncTextPropsUI();
          pushHistory();
          scheduleRender();
        }

        document.getElementById('pe-btn-add-heading').addEventListener('click', function() {
          addTextLayer('Your Heading', 56, true, false);
        });
        document.getElementById('pe-btn-add-sub').addEventListener('click', function() {
          addTextLayer('Add your subtitle text', 34, false, false);
        });
        document.getElementById('pe-btn-add-badge').addEventListener('click', function() {
          addTextLayer('NEW COLLECTION', 30, true, true);
        });

        function getSelectedText() {
          return state.texts.find(function(t) { return t.id === selectedTextId; }) || null;
        }

        function syncTextPropsUI() {
          var tx = getSelectedText();
          var props = document.getElementById('pe-text-props');
          var hint = document.getElementById('pe-text-empty-hint');
          if (!tx) {
            props.style.display = 'none';
            hint.style.display = 'block';
            return;
          }
          props.style.display = 'flex';
          hint.style.display = 'none';
          document.getElementById('pe-text-content').value = tx.text;
          document.getElementById('pe-text-font').value = tx.font;
          document.getElementById('pe-text-size').value = tx.size;
          document.getElementById('pe-text-color').value = tx.color;
          document.getElementById('pe-text-bg-color').value = tx.bgColor;
          document.getElementById('pe-text-bold').classList.toggle('active', tx.bold);
          document.getElementById('pe-text-italic').classList.toggle('active', tx.italic);
          document.getElementById('pe-text-shadow').classList.toggle('active', tx.shadow);
          document.getElementById('pe-text-bg-toggle').classList.toggle('active', tx.bgEnabled);
        }

        document.getElementById('pe-text-content').addEventListener('input', function(e) {
          var tx = getSelectedText(); if (!tx) return;
          tx.text = e.target.value;
          scheduleRender();
        });
        document.getElementById('pe-text-content').addEventListener('change', pushHistory);
        document.getElementById('pe-text-font').addEventListener('change', function(e) {
          var tx = getSelectedText(); if (!tx) return;
          tx.font = e.target.value; pushHistory(); scheduleRender();
        });
        document.getElementById('pe-text-size').addEventListener('input', function(e) {
          var tx = getSelectedText(); if (!tx) return;
          tx.size = Math.max(12, Math.min(220, parseInt(e.target.value, 10) || 36));
          scheduleRender();
        });
        document.getElementById('pe-text-color').addEventListener('input', function(e) {
          var tx = getSelectedText(); if (!tx) return;
          tx.color = e.target.value; scheduleRender();
        });
        document.getElementById('pe-text-bg-color').addEventListener('input', function(e) {
          var tx = getSelectedText(); if (!tx) return;
          tx.bgColor = e.target.value; scheduleRender();
        });
        document.getElementById('pe-text-bold').addEventListener('click', function() {
          var tx = getSelectedText(); if (!tx) return;
          tx.bold = !tx.bold; syncTextPropsUI(); pushHistory(); scheduleRender();
        });
        document.getElementById('pe-text-italic').addEventListener('click', function() {
          var tx = getSelectedText(); if (!tx) return;
          tx.italic = !tx.italic; syncTextPropsUI(); pushHistory(); scheduleRender();
        });
        document.getElementById('pe-text-shadow').addEventListener('click', function() {
          var tx = getSelectedText(); if (!tx) return;
          tx.shadow = !tx.shadow; syncTextPropsUI(); pushHistory(); scheduleRender();
        });
        document.getElementById('pe-text-bg-toggle').addEventListener('click', function() {
          var tx = getSelectedText(); if (!tx) return;
          tx.bgEnabled = !tx.bgEnabled; syncTextPropsUI(); pushHistory(); scheduleRender();
        });
        document.getElementById('pe-text-dup').addEventListener('click', function() {
          var tx = getSelectedText(); if (!tx) return;
          var copy = Object.assign({}, tx, { id: 'tx_' + Date.now(), x: Math.min(0.9, tx.x + 0.05), y: Math.min(0.9, tx.y + 0.05) });
          state.texts.push(copy);
          selectedTextId = copy.id;
          syncTextPropsUI(); pushHistory(); scheduleRender();
        });
        document.getElementById('pe-text-del').addEventListener('click', function() {
          if (!selectedTextId) return;
          state.texts = state.texts.filter(function(t) { return t.id !== selectedTextId; });
          selectedTextId = state.texts.length ? state.texts[state.texts.length - 1].id : null;
          syncTextPropsUI(); pushHistory(); scheduleRender();
        });

        // Sticker Controls
        function getSelectedSticker() {
          return state.stickers.find(function(s) { return s.id === selectedStickerId; }) || null;
        }
        function syncStickerPropsUI() {
          var sk = getSelectedSticker();
          var props = document.getElementById('pe-sticker-props');
          if (!sk) { props.style.display = 'none'; return; }
          props.style.display = 'flex';
          document.getElementById('pe-sticker-size').value = sk.size;
          document.getElementById('pe-val-stickerSize').textContent = sk.size + 'px';
          document.getElementById('pe-sticker-rot').value = sk.rot;
          document.getElementById('pe-val-stickerRot').textContent = sk.rot + '°';
          document.getElementById('pe-sticker-alpha').value = sk.alpha;
          document.getElementById('pe-val-stickerAlpha').textContent = sk.alpha + '%';
        }
        document.getElementById('pe-sticker-size').addEventListener('input', function(e) {
          var sk = getSelectedSticker(); if (!sk) return;
          sk.size = parseInt(e.target.value, 10);
          document.getElementById('pe-val-stickerSize').textContent = sk.size + 'px';
          scheduleRender();
        });
        document.getElementById('pe-sticker-rot').addEventListener('input', function(e) {
          var sk = getSelectedSticker(); if (!sk) return;
          sk.rot = parseInt(e.target.value, 10);
          document.getElementById('pe-val-stickerRot').textContent = sk.rot + '°';
          scheduleRender();
        });
        document.getElementById('pe-sticker-alpha').addEventListener('input', function(e) {
          var sk = getSelectedSticker(); if (!sk) return;
          sk.alpha = parseInt(e.target.value, 10);
          document.getElementById('pe-val-stickerAlpha').textContent = sk.alpha + '%';
          scheduleRender();
        });
        document.getElementById('pe-sticker-del').addEventListener('click', function() {
          if (!selectedStickerId) return;
          state.stickers = state.stickers.filter(function(s) { return s.id !== selectedStickerId; });
          selectedStickerId = state.stickers.length ? state.stickers[state.stickers.length - 1].id : null;
          syncStickerPropsUI(); pushHistory(); scheduleRender();
        });

        // Draw Controls
        document.querySelectorAll('#pe-draw-modes .pe-chip-btn').forEach(function(btn) {
          btn.addEventListener('click', function() {
            drawMode = btn.dataset.mode;
            document.querySelectorAll('#pe-draw-modes .pe-chip-btn').forEach(function(b) {
              b.classList.toggle('active', b === btn);
            });
          });
        });
        document.querySelectorAll('#pe-draw-swatches .pe-swatch').forEach(function(sw) {
          sw.addEventListener('click', function() {
            drawColor = sw.dataset.color;
            document.getElementById('pe-draw-color').value = drawColor;
            document.querySelectorAll('#pe-draw-swatches .pe-swatch').forEach(function(s) {
              s.classList.toggle('active', s === sw);
            });
          });
        });
        document.getElementById('pe-draw-color').addEventListener('input', function(e) {
          drawColor = e.target.value;
        });
        document.getElementById('pe-brush-size').addEventListener('input', function(e) {
          brushSize = parseInt(e.target.value, 10);
          document.getElementById('pe-val-brushSize').textContent = brushSize + 'px';
        });
        document.getElementById('pe-brush-alpha').addEventListener('input', function(e) {
          brushAlpha = parseInt(e.target.value, 10);
          document.getElementById('pe-val-brushAlpha').textContent = brushAlpha + '%';
        });
        document.getElementById('pe-draw-undo').addEventListener('click', function() {
          if (state.strokes.length) {
            state.strokes.pop();
            pushHistory();
            scheduleRender();
          }
        });
        document.getElementById('pe-draw-clear').addEventListener('click', function() {
          state.strokes = [];
          pushHistory();
          scheduleRender();
        });

        // Frames Controls
        document.querySelectorAll('#pe-frame-presets .pe-chip-btn').forEach(function(btn) {
          btn.addEventListener('click', function() {
            var ft = btn.dataset.frame;
            state.frameType = ft;
            if (ft === 'none') { state.frameWidth = 0; state.frameRadius = 0; }
            else if (ft === 'white') { state.frameWidth = 24; state.frameRadius = 0; state.frameColor = '#ffffff'; }
            else if (ft === 'polaroid') { state.frameWidth = 26; state.frameRadius = 0; state.frameColor = '#ffffff'; }
            else if (ft === 'dark') { state.frameWidth = 26; state.frameRadius = 4; state.frameColor = '#0f172a'; }
            else if (ft === 'gold') { state.frameWidth = 22; state.frameRadius = 0; }
            else if (ft === 'neon') { state.frameWidth = 20; state.frameRadius = 12; }
            else if (ft === 'rounded') { state.frameWidth = 0; state.frameRadius = 18; }
            else if (ft === 'circle') { state.frameWidth = 10; state.frameRadius = 50; state.frameColor = '#ffffff'; }
            syncUIFromState();
            pushHistory();
            scheduleRender();
          });
        });
        var frameWEl = document.getElementById('pe-frame-width');
        frameWEl.addEventListener('input', function() {
          state.frameWidth = parseInt(frameWEl.value, 10);
          if (state.frameWidth > 0 && state.frameType === 'none') state.frameType = 'white';
          document.getElementById('pe-val-frameWidth').textContent = state.frameWidth + 'px';
          scheduleRender();
        });
        frameWEl.addEventListener('change', pushHistory);

        var frameREl = document.getElementById('pe-frame-radius');
        frameREl.addEventListener('input', function() {
          state.frameRadius = parseInt(frameREl.value, 10);
          document.getElementById('pe-val-frameRadius').textContent = state.frameRadius + '%';
          scheduleRender();
        });
        frameREl.addEventListener('change', pushHistory);

        document.getElementById('pe-frame-color').addEventListener('input', function(e) {
          state.frameColor = e.target.value;
          if (state.frameWidth === 0) state.frameWidth = 20;
          if (state.frameType === 'none' || state.frameType === 'gold' || state.frameType === 'neon') state.frameType = 'white';
          syncUIFromState();
          scheduleRender();
        });

        // Canvas Interactive Pointer (Draw + Drag Text & Stickers)
        (function initCanvasInteraction() {
          var draggingItem = null;
          var isDrawing = false;
          var currentStroke = null;

          function getNormCoords(e) {
            var rect = mainCanvas.getBoundingClientRect();
            return {
              x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
              y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
            };
          }

          mainCanvas.addEventListener('pointerdown', function(e) {
            if (!hasImage || cropActive) return;
            var pt = getNormCoords(e);

            if (activeTab === 'draw') {
              isDrawing = true;
              currentStroke = {
                mode: drawMode,
                color: drawColor,
                size: brushSize,
                alpha: brushAlpha,
                points: [pt]
              };
              state.strokes.push(currentStroke);
              mainCanvas.setPointerCapture(e.pointerId);
              scheduleRender();
              return;
            }

            // Hit test Text Layers (reverse order)
            for (var ti = state.texts.length - 1; ti >= 0; ti--) {
              var tx = state.texts[ti];
              if (Math.abs(pt.x - tx.x) < 0.16 && Math.abs(pt.y - tx.y) < 0.08) {
                selectedTextId = tx.id;
                selectedStickerId = null;
                draggingItem = { type: 'text', item: tx, ox: pt.x - tx.x, oy: pt.y - tx.y };
                syncTextPropsUI();
                mainCanvas.setPointerCapture(e.pointerId);
                scheduleRender();
                return;
              }
            }

            // Hit test Stickers (reverse order)
            for (var si = state.stickers.length - 1; si >= 0; si--) {
              var sk = state.stickers[si];
              if (Math.abs(pt.x - sk.x) < 0.09 && Math.abs(pt.y - sk.y) < 0.09) {
                selectedStickerId = sk.id;
                selectedTextId = null;
                draggingItem = { type: 'sticker', item: sk, ox: pt.x - sk.x, oy: pt.y - sk.y };
                syncStickerPropsUI();
                mainCanvas.setPointerCapture(e.pointerId);
                scheduleRender();
                return;
              }
            }
          });

          mainCanvas.addEventListener('pointermove', function(e) {
            if (!hasImage) return;
            var pt = getNormCoords(e);
            if (isDrawing && currentStroke) {
              currentStroke.points.push(pt);
              scheduleRender();
            } else if (draggingItem) {
              draggingItem.item.x = Math.max(0.03, Math.min(0.97, pt.x - draggingItem.ox));
              draggingItem.item.y = Math.max(0.03, Math.min(0.97, pt.y - draggingItem.oy));
              scheduleRender();
            }
          });

          function endPointer() {
            if (isDrawing || draggingItem) {
              isDrawing = false;
              currentStroke = null;
              draggingItem = null;
              pushHistory();
            }
          }
          mainCanvas.addEventListener('pointerup', endPointer);
          mainCanvas.addEventListener('pointercancel', endPointer);
        })();

        // Before / After Compare Divider
        btnCompare.addEventListener('click', function() {
          if (!hasImage) return;
          compareMode = !compareMode;
          btnCompare.classList.toggle('active', compareMode);
          compareDivider.style.display = compareMode ? 'block' : 'none';
          compareDivider.style.left = (compareRatio * 100) + '%';
          renderPreview();
        });

        (function initCompareDrag() {
          var dragging = false;
          compareDivider.addEventListener('pointerdown', function(e) {
            dragging = true;
            compareDivider.setPointerCapture(e.pointerId);
          });
          compareDivider.addEventListener('pointermove', function(e) {
            if (!dragging) return;
            var rect = canvasBox.getBoundingClientRect();
            compareRatio = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
            compareDivider.style.left = (compareRatio * 100) + '%';
            scheduleRender();
          });
          compareDivider.addEventListener('pointerup', function() { dragging = false; });
        })();

        // Undo / Redo History
        function pushHistory() {
          var snap = {
            state: JSON.parse(JSON.stringify(state)),
            src: fullSourceCanvas.toDataURL('image/png')
          };
          // Reuse src reference if unchanged? Only store when crop/resize changed or keep compact!
          if (historyIndex >= 0 && historyStack[historyIndex] && historyStack[historyIndex].w === fullSourceCanvas.width && historyStack[historyIndex].h === fullSourceCanvas.height && historyStack[historyIndex].srcTag === currentSrcTag) {
            snap.src = historyStack[historyIndex].src;
          }
          snap.w = fullSourceCanvas.width;
          snap.h = fullSourceCanvas.height;
          snap.srcTag = currentSrcTag;

          historyStack = historyStack.slice(0, historyIndex + 1);
          historyStack.push(snap);
          if (historyStack.length > 25) historyStack.shift();
          historyIndex = historyStack.length - 1;
          updateHistoryButtons();
        }
        var currentSrcTag = 0;

        function updateHistoryButtons() {
          btnUndo.disabled = historyIndex <= 0;
          btnRedo.disabled = historyIndex >= historyStack.length - 1;
        }

        function restoreSnapshot(snap) {
          state = JSON.parse(JSON.stringify(snap.state));
          if (snap.srcTag !== currentSrcTag) {
            currentSrcTag = snap.srcTag;
            var img = new Image();
            img.onload = function() {
              fullSourceCanvas.width = snap.w;
              fullSourceCanvas.height = snap.h;
              fullSourceCanvas.getContext('2d').drawImage(img, 0, 0);
              rebuildPreviewSource();
              buildFilterThumbnails();
              syncUIFromState();
              renderPreview();
            };
            img.src = snap.src;
          } else {
            syncUIFromState();
            renderPreview();
          }
        }

        // Increment srcTag whenever fullSourceCanvas is modified (load / crop / resize)
        var origInitLoaded = initLoadedImage;
        initLoadedImage = function(img) {
          currentSrcTag++;
          origInitLoaded(img);
        };
        var origApplyCropBtn = document.getElementById('pe-btn-apply-crop');
        origApplyCropBtn.addEventListener('click', function() { currentSrcTag++; }, true);
        document.getElementById('pe-btn-apply-resize').addEventListener('click', function() { currentSrcTag++; }, true);

        btnUndo.addEventListener('click', function() {
          if (historyIndex > 0) {
            historyIndex--;
            restoreSnapshot(historyStack[historyIndex]);
            updateHistoryButtons();
          }
        });
        btnRedo.addEventListener('click', function() {
          if (historyIndex < historyStack.length - 1) {
            historyIndex++;
            restoreSnapshot(historyStack[historyIndex]);
            updateHistoryButtons();
          }
        });

        function syncUIFromState() {
          document.querySelectorAll('#pe-filter-grid .pe-filter-card').forEach(function(c) {
            c.classList.toggle('active', c.dataset.filter === state.filter);
          });
          document.getElementById('pe-filter-intensity').value = state.filterIntensity;
          document.getElementById('pe-val-filterIntensity').textContent = state.filterIntensity + '%';

          document.querySelectorAll('#pe-duotone-grid .pe-chip-btn').forEach(function(b) {
            b.classList.toggle('active', b.dataset.duotone === state.duotone);
          });
          document.getElementById('pe-duotone-intensity').value = state.duotoneIntensity;
          document.getElementById('pe-val-duotoneIntensity').textContent = state.duotoneIntensity + '%';

          Object.keys(ADJUST_CONFIG).forEach(function(g) {
            ADJUST_CONFIG[g].forEach(function(item) {
              var inp = document.getElementById('pe-adj-' + item.key);
              var valEl = document.getElementById('pe-val-' + item.key);
              if (inp) inp.value = state[item.key];
              if (valEl) valEl.textContent = state[item.key] + (item.unit || '');
            });
          });

          document.getElementById('pe-straighten').value = state.straighten;
          document.getElementById('pe-val-straighten').textContent = state.straighten + '°';

          document.querySelectorAll('#pe-frame-presets .pe-chip-btn').forEach(function(b) {
            b.classList.toggle('active', b.dataset.frame === state.frameType);
          });
          document.getElementById('pe-frame-width').value = state.frameWidth;
          document.getElementById('pe-val-frameWidth').textContent = state.frameWidth + 'px';
          document.getElementById('pe-frame-radius').value = state.frameRadius;
          document.getElementById('pe-val-frameRadius').textContent = state.frameRadius + '%';
          document.getElementById('pe-frame-color').value = state.frameColor;

          if (exportRes) exportRes.value = state.exportRes || 'original';
          document.querySelectorAll('#pe-upscale-presets .pe-chip-btn').forEach(function(b) {
            b.classList.toggle('active', b.dataset.res === (state.exportRes || 'original'));
          });
          document.getElementById('pe-deblur').value = state.deblur || 0;
          document.getElementById('pe-val-deblur').textContent = (state.deblur || 0) + '%';
          document.getElementById('pe-detail').value = state.detail || 0;
          document.getElementById('pe-val-detail').textContent = (state.detail || 0) + '%';
          document.getElementById('pe-denoise').value = state.denoise || 0;
          document.getElementById('pe-val-denoise').textContent = (state.denoise || 0) + '%';

          syncTextPropsUI();
          syncStickerPropsUI();
        }

        // HD / 4K / 8K / 16K & De-Blur Controls
        function setExportResolution(resKey) {
          state.exportRes = resKey;
          var presetMap = {
            original: { deblur: 0, detail: 0, denoise: 0, clarity: 0, sharpness: 0, deblurPill: 'off' },
            hd: { deblur: 32, detail: 22, denoise: 12, clarity: 10, sharpness: 8, deblurPill: 'soft' },
            '4k': { deblur: 55, detail: 36, denoise: 18, clarity: 16, sharpness: 14, deblurPill: 'strong' },
            '8k': { deblur: 74, detail: 48, denoise: 22, clarity: 20, sharpness: 16, deblurPill: 'strong' },
            '16k': { deblur: 90, detail: 60, denoise: 26, clarity: 24, sharpness: 18, deblurPill: 'ultra' }
          };
          var p = presetMap[resKey] || presetMap.original;
          state.deblur = p.deblur;
          state.detail = p.detail;
          state.denoise = p.denoise;
          if (resKey === 'original') {
            state.clarity = 0;
            state.sharpness = 0;
          } else {
            state.clarity = Math.max(state.clarity, p.clarity);
            state.sharpness = Math.max(state.sharpness, p.sharpness);
          }
          document.querySelectorAll('#pe-deblur-presets .pe-chip-btn').forEach(function(b) {
            b.classList.toggle('active', b.dataset.deblur === p.deblurPill);
          });
          syncUIFromState();
          if (hasImage) {
            renderPreview();
            var info = getTargetExportInfo();
            showToast(info.label + ' (' + info.w + ' × ' + info.h + ' px)' + (resKey === 'original' ? ' restored' : ' + HD Clarity applied! ✨'), 'success');
          }
        }

        if (exportRes) {
          exportRes.addEventListener('change', function() {
            setExportResolution(exportRes.value);
            pushHistory();
          });
        }
        document.querySelectorAll('#pe-upscale-presets .pe-chip-btn').forEach(function(btn) {
          btn.addEventListener('click', function() {
            setExportResolution(btn.dataset.res);
            pushHistory();
          });
        });

        document.querySelectorAll('#pe-deblur-presets .pe-chip-btn').forEach(function(btn) {
          btn.addEventListener('click', function() {
            document.querySelectorAll('#pe-deblur-presets .pe-chip-btn').forEach(function(b) {
              b.classList.toggle('active', b === btn);
            });
            var mode = btn.dataset.deblur;
            if (mode === 'off') { state.deblur = 0; state.detail = 0; state.denoise = 0; }
            else if (mode === 'soft') { state.deblur = 35; state.detail = 22; state.denoise = 15; }
            else if (mode === 'strong') { state.deblur = 70; state.detail = 42; state.denoise = 25; }
            else if (mode === 'ultra') { state.deblur = 92; state.detail = 60; state.denoise = 30; state.clarity = Math.max(state.clarity, 20); }
            syncUIFromState();
            pushHistory();
            scheduleRender();
          });
        });

        [
          { id: 'pe-deblur', valId: 'pe-val-deblur', key: 'deblur' },
          { id: 'pe-detail', valId: 'pe-val-detail', key: 'detail' },
          { id: 'pe-denoise', valId: 'pe-val-denoise', key: 'denoise' }
        ].forEach(function(item) {
          var el = document.getElementById(item.id);
          var valEl = document.getElementById(item.valId);
          el.addEventListener('input', function() {
            state[item.key] = parseInt(el.value, 10);
            valEl.textContent = state[item.key] + '%';
            scheduleRender();
          });
          el.addEventListener('change', pushHistory);
          valEl.addEventListener('dblclick', function() {
            state[item.key] = 0;
            el.value = 0;
            valEl.textContent = '0%';
            pushHistory();
            scheduleRender();
          });
        });

        document.getElementById('pe-btn-reset-upscale').addEventListener('click', function() {
          state.deblur = 0; state.detail = 0; state.denoise = 0; state.exportRes = 'original';
          document.querySelectorAll('#pe-deblur-presets .pe-chip-btn').forEach(function(b) {
            b.classList.toggle('active', b.dataset.deblur === 'off');
          });
          syncUIFromState();
          pushHistory();
          scheduleRender();
        });

        document.getElementById('pe-btn-make-16k').addEventListener('click', function() {
          if (!hasImage) { showToast('Upload a photo first!', 'error'); return; }
          state.exportRes = '16k';
          state.deblur = 80;
          state.detail = 50;
          state.denoise = 25;
          state.clarity = Math.max(state.clarity, 20);
          state.sharpness = Math.max(state.sharpness, 20);
          document.querySelectorAll('#pe-deblur-presets .pe-chip-btn').forEach(function(b) {
            b.classList.toggle('active', b.dataset.deblur === 'ultra');
          });
          syncUIFromState();
          pushHistory();
          renderPreview();
          showToast('16K Ultra HD + Blur Fix enabled! Click Download for 16K export 🚀', 'success');
        });

        // Export & Download (Full Quality + HD/4K/8K/16K Progressive Upscale)
        exportFormat.addEventListener('change', function() {
          var isLossy = exportFormat.value !== 'image/png';
          qualityWrap.style.display = isLossy ? 'flex' : 'none';
        });
        exportQuality.addEventListener('input', function() {
          qualityLabel.textContent = exportQuality.value + '%';
        });

        function performFullQualityDownload() {
          if (!hasImage) return;
          var info = getTargetExportInfo();
          var fmt = exportFormat.value;
          var ext = fmt === 'image/jpeg' ? 'jpg' : (fmt === 'image/webp' ? 'webp' : 'png');
          var q = parseInt(exportQuality.value, 10) / 100;

          btnDownload.disabled = true;
          if (btnUpscaleDownload) btnUpscaleDownload.disabled = true;
          if (downloadLabel) downloadLabel.textContent = 'Processing ' + info.shortLabel + '...';
          showToast('Rendering ' + info.label + ' (' + info.w + '×' + info.h + ') full quality...', 'info');

          setTimeout(function() {
            try {
              var workSrc = fullSourceCanvas;
              // Step 1: Upscale source up to 4K (3840px) before pixel effects so De-Blur, Text & Stickers are ultra crisp
              var interCap = 3840;
              var rot90 = Math.abs(state.rotate90 || 0) % 180;
              var srcW = rot90 === 90 ? fullSourceCanvas.height : fullSourceCanvas.width;
              var srcH = rot90 === 90 ? fullSourceCanvas.width : fullSourceCanvas.height;
              var targetLong = Math.max(info.w, info.h);
              var curLong = Math.max(srcW, srcH);

              if (state.exportRes !== 'original' && curLong < Math.min(targetLong, interCap)) {
                var midScale = Math.min(targetLong, interCap) / Math.max(1, curLong);
                var mw = Math.max(1, Math.round(fullSourceCanvas.width * midScale));
                var mh = Math.max(1, Math.round(fullSourceCanvas.height * midScale));
                workSrc = progressiveScaleCanvas(fullSourceCanvas, mw, mh);
              } else if (curLong > 4096 && state.exportRes !== 'original' && targetLong <= 4096) {
                var downScale = targetLong / curLong;
                workSrc = progressiveScaleCanvas(fullSourceCanvas, Math.round(fullSourceCanvas.width * downScale), Math.round(fullSourceCanvas.height * downScale));
              }

              // Step 2: Render all edits, filters, de-blur, frames, stickers, and text onto stageCanvas
              var stageCanvas = document.createElement('canvas');
              renderToCanvas(workSrc, stageCanvas, state, true);

              // Step 3: Final progressive upscale to exact HD / 4K / 8K / 16K target
              var finalCanvas = stageCanvas;
              if (state.exportRes !== 'original') {
                var padRatioW = stageCanvas.width / Math.max(1, (rot90 === 90 ? workSrc.height : workSrc.width));
                var padRatioH = stageCanvas.height / Math.max(1, (rot90 === 90 ? workSrc.width : workSrc.height));
                var outTargetW = Math.round(info.w * padRatioW);
                var outTargetH = Math.round(info.h * padRatioH);
                var safeArea = 225000000;
                if (outTargetW * outTargetH > safeArea) {
                  var aScale = Math.sqrt(safeArea / (outTargetW * outTargetH));
                  outTargetW = Math.floor(outTargetW * aScale);
                  outTargetH = Math.floor(outTargetH * aScale);
                }
                finalCanvas = progressiveScaleCanvas(stageCanvas, outTargetW, outTargetH);
              }

              function finishBlobDownload(blob, actualW, actualH) {
                var url = URL.createObjectURL(blob);
                var link = document.createElement('a');
                link.download = 'smarthub-' + (state.exportRes || 'hd') + '-photo.' + ext;
                link.href = url;
                link.click();
                setTimeout(function() { URL.revokeObjectURL(url); }, 10000);
                btnDownload.disabled = false;
                if (btnUpscaleDownload) btnUpscaleDownload.disabled = false;
                if (downloadLabel) downloadLabel.textContent = state.exportRes === 'original' ? 'Download' : ('Download ' + info.shortLabel);
                showToast('Downloaded ' + actualW + ' × ' + actualH + ' px (' + info.label + ' Full Quality)! 🎉', 'success');
              }

              function exportCanvasToBlob(canvasEl) {
                if (canvasEl.toBlob) {
                  canvasEl.toBlob(function(blob) {
                    if (blob && blob.size > 0) {
                      finishBlobDownload(blob, canvasEl.width, canvasEl.height);
                    } else if (Math.max(canvasEl.width, canvasEl.height) > 7680) {
                      // Device memory fallback: step down safely to 8K/4K
                      var fbScale = 7680 / Math.max(canvasEl.width, canvasEl.height);
                      var fbCanvas = progressiveScaleCanvas(stageCanvas, Math.round(canvasEl.width * fbScale), Math.round(canvasEl.height * fbScale));
                      exportCanvasToBlob(fbCanvas);
                    } else {
                      btnDownload.disabled = false;
                      if (btnUpscaleDownload) btnUpscaleDownload.disabled = false;
                      if (downloadLabel) downloadLabel.textContent = 'Download';
                      showToast('Device memory limit reached for this size. Try 4K or 8K.', 'error');
                    }
                  }, fmt, fmt === 'image/png' ? undefined : q);
                } else {
                  var link = document.createElement('a');
                  link.download = 'smarthub-' + (state.exportRes || 'hd') + '-photo.' + ext;
                  link.href = fmt === 'image/png' ? canvasEl.toDataURL('image/png') : canvasEl.toDataURL(fmt, q);
                  link.click();
                  btnDownload.disabled = false;
                  if (btnUpscaleDownload) btnUpscaleDownload.disabled = false;
                }
              }

              exportCanvasToBlob(finalCanvas);
            } catch (err) {
              btnDownload.disabled = false;
              if (btnUpscaleDownload) btnUpscaleDownload.disabled = false;
              if (downloadLabel) downloadLabel.textContent = 'Download';
              showToast('Export error: ' + err.message, 'error');
            }
          }, 40);
        }

        btnDownload.addEventListener('click', performFullQualityDownload);
        if (btnUpscaleDownload) btnUpscaleDownload.addEventListener('click', performFullQualityDownload);
      })();
    `
  },

  // 9. Universal Image Converter (JPG / PNG / WebP)
  "image-converter": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="icv-dropzone">
            <input type="file" id="icv-file" accept="image/jpeg,image/png,image/webp,image/gif,image/bmp,image/svg+xml">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            </div>
            <div class="dropzone-title">Upload Any Image to Convert</div>
            <div class="dropzone-subtitle">Supports JPG, PNG, WebP, GIF, BMP, SVG (Max 25MB)</div>
          </div>

          <div id="icv-info" class="file-preview-card" style="display:none; margin-top:1rem;">
            <div class="file-preview-info">
              <img id="icv-thumb" src="" alt="Thumbnail">
              <div>
                <div class="file-name" id="icv-name">image.png</div>
                <div class="file-meta" id="icv-meta">0 KB</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btn-icv-reset">Reset</button>
          </div>

          <div class="form-row" style="margin-top:1.25rem;">
            <div class="form-group">
              <label class="form-label" for="icv-format">Target Format</label>
              <select class="form-control" id="icv-format">
                <option value="image/webp">WEBP (Smallest Web Size)</option>
                <option value="image/png">PNG (Lossless + Transparent)</option>
                <option value="image/jpeg">JPG / JPEG (Universal)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="icv-bg">JPG Transparency Fill</label>
              <input type="color" id="icv-bg" value="#ffffff" style="width:100%; height:42px; border:1px solid var(--border-color); border-radius:var(--radius-sm); cursor:pointer;">
            </div>
          </div>

          <div class="form-group">
            <div class="range-header">
              <label class="form-label" for="icv-quality">Output Quality: <strong id="icv-q-val" style="color:var(--primary);">92%</strong></label>
            </div>
            <input type="range" class="range-slider" id="icv-quality" min="30" max="100" value="92">
          </div>

          <button type="button" class="btn btn-primary" id="btn-icv-convert" style="width:100%;" disabled>
            Convert Image Format
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Converted Output</span>
                <span class="badge badge-success" id="icv-badge" style="display:none;">Ready</span>
              </div>
              <div id="icv-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload any image to convert cleanly between JPG, PNG, and WebP formats.</p>
              </div>
              <div id="icv-result-view" style="display:none; text-align:center;">
                <div style="border:1px solid var(--border-color); border-radius:var(--radius-md); overflow:hidden; margin-bottom:1rem; max-height:260px; background:var(--bg-surface);">
                  <img id="icv-preview" src="" alt="Converted Preview" style="max-height:260px; margin:0 auto; object-fit:contain;">
                </div>
                <div class="file-meta" id="icv-out-meta" style="font-weight:600; color:var(--text-main);"></div>
              </div>
            </div>
            <div id="icv-dl-wrap" style="display:none; margin-top:1.5rem;">
              <button type="button" class="btn btn-success" id="btn-icv-dl" style="width:100%;">
                ⬇ Download Converted Image
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        let srcImg = null, srcFile = null, outBlob = null, baseName = 'converted';
        const dropzone = document.getElementById('icv-dropzone');
        const fileInput = document.getElementById('icv-file');
        const formatSel = document.getElementById('icv-format');
        const bgInput = document.getElementById('icv-bg');
        const qSlider = document.getElementById('icv-quality');
        const qVal = document.getElementById('icv-q-val');
        const btnConvert = document.getElementById('btn-icv-convert');
        const btnReset = document.getElementById('btn-icv-reset');
        const btnDl = document.getElementById('btn-icv-dl');

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) loadIcv(e.dataTransfer.files[0]);
        });
        fileInput.addEventListener('change', (e) => { if (e.target.files.length) loadIcv(e.target.files[0]); });

        qSlider.addEventListener('input', () => { qVal.textContent = qSlider.value + '%'; if (srcImg) convertNow(); });
        formatSel.addEventListener('change', () => { if (srcImg) convertNow(); });
        bgInput.addEventListener('input', () => { if (srcImg) convertNow(); });
        btnConvert.addEventListener('click', convertNow);

        btnReset.addEventListener('click', () => {
          srcImg = null; srcFile = null; outBlob = null; fileInput.value = '';
          dropzone.style.display = 'flex';
          document.getElementById('icv-info').style.display = 'none';
          btnConvert.disabled = true;
          document.getElementById('icv-placeholder').style.display = 'block';
          document.getElementById('icv-result-view').style.display = 'none';
          document.getElementById('icv-dl-wrap').style.display = 'none';
          document.getElementById('icv-badge').style.display = 'none';
        });

        function loadIcv(file) {
          if (!file.type.startsWith('image/')) { showToast('Please select a valid image file.', 'error'); return; }
          if (file.size > 25 * 1024 * 1024) { showToast('Max file size is 25MB.', 'error'); return; }
          srcFile = file;
          baseName = file.name.replace(/\\.[^/.]+$/, '');
          const r = new FileReader();
          r.onload = (ev) => {
            srcImg = new Image();
            srcImg.onerror = () => showToast('Could not decode image.', 'error');
            srcImg.onload = () => {
              document.getElementById('icv-thumb').src = ev.target.result;
              document.getElementById('icv-name').textContent = file.name;
              document.getElementById('icv-meta').textContent = (file.size / 1024).toFixed(1) + ' KB • ' + srcImg.naturalWidth + 'x' + srcImg.naturalHeight + 'px';
              dropzone.style.display = 'none';
              document.getElementById('icv-info').style.display = 'flex';
              btnConvert.disabled = false;
              convertNow();
            };
            srcImg.src = ev.target.result;
          };
          r.readAsDataURL(file);
        }

        function convertNow() {
          if (!srcImg) return;
          const fmt = formatSel.value;
          const q = parseInt(qSlider.value, 10) / 100;
          const c = document.createElement('canvas');
          c.width = srcImg.naturalWidth || 1024;
          c.height = srcImg.naturalHeight || 1024;
          const cx = c.getContext('2d');
          if (fmt === 'image/jpeg') {
            cx.fillStyle = bgInput.value || '#ffffff';
            cx.fillRect(0, 0, c.width, c.height);
          }
          cx.drawImage(srcImg, 0, 0, c.width, c.height);
          c.toBlob((blob) => {
            if (!blob) { showToast('Browser could not encode this format.', 'error'); return; }
            outBlob = blob;
            document.getElementById('icv-preview').src = URL.createObjectURL(blob);
            const extLabel = fmt === 'image/png' ? 'PNG' : (fmt === 'image/webp' ? 'WEBP' : 'JPG');
            document.getElementById('icv-out-meta').textContent = extLabel + ' • ' + (blob.size / 1024).toFixed(1) + ' KB • ' + c.width + 'x' + c.height + 'px';
            document.getElementById('icv-placeholder').style.display = 'none';
            document.getElementById('icv-result-view').style.display = 'block';
            document.getElementById('icv-dl-wrap').style.display = 'block';
            document.getElementById('icv-badge').style.display = 'inline-block';
          }, fmt, fmt === 'image/png' ? undefined : q);
        }

        btnDl.addEventListener('click', () => {
          if (!outBlob) return;
          const fmt = formatSel.value;
          const ext = fmt === 'image/png' ? 'png' : (fmt === 'image/webp' ? 'webp' : 'jpg');
          const url = URL.createObjectURL(outBlob);
          const a = document.createElement('a');
          a.href = url;
          a.download = baseName + '.' + ext;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 3000);
          showToast('Converted image downloaded!', 'success');
        });
      })();
    `
  },

  // 10. Image Enhancer & Sharpener
  "image-enhancer": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="ieh-dropzone">
            <input type="file" id="ieh-file" accept="image/jpeg,image/png,image/webp">
            <div class="dropzone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <div class="dropzone-title">Upload Photo to Enhance Quality</div>
            <div class="dropzone-subtitle">Auto-fix lighting, boost clarity, sharpen blurry photos &amp; upscale</div>
          </div>

          <div id="ieh-controls" style="display:none; margin-top:1rem;">
            <div style="display:flex; gap:0.5rem; margin-bottom:1rem;">
              <button type="button" class="btn btn-primary" id="btn-ieh-auto" style="flex:2;">✨ 1-Click Auto Enhance</button>
              <button type="button" class="btn btn-secondary" id="btn-ieh-reset" style="flex:1;">Reset</button>
            </div>

            <div class="form-group">
              <div class="range-header"><label class="form-label">Sharpness / De-Blur</label><span id="ieh-v-sharp">30%</span></div>
              <input type="range" class="range-slider" id="ieh-sharp" min="0" max="100" value="30">
            </div>
            <div class="form-group">
              <div class="range-header"><label class="form-label">Contrast &amp; Clarity</label><span id="ieh-v-contrast">112%</span></div>
              <input type="range" class="range-slider" id="ieh-contrast" min="70" max="160" value="112">
            </div>
            <div class="form-group">
              <div class="range-header"><label class="form-label">Brightness</label><span id="ieh-v-bright">105%</span></div>
              <input type="range" class="range-slider" id="ieh-bright" min="70" max="150" value="105">
            </div>
            <div class="form-group">
              <div class="range-header"><label class="form-label">Color Vibrance</label><span id="ieh-v-sat">118%</span></div>
              <input type="range" class="range-slider" id="ieh-sat" min="50" max="180" value="118">
            </div>
            <div class="form-group">
              <label class="form-label" for="ieh-scale">Resolution Upscale</label>
              <select class="form-control" id="ieh-scale">
                <option value="1" selected>Original Resolution (1x)</option>
                <option value="2">2x HD Upscale</option>
              </select>
            </div>
          </div>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="result-header">
                <span class="result-title">Enhanced Preview</span>
                <button type="button" class="btn btn-sm btn-secondary" id="btn-ieh-compare" style="display:none;">Hold for Original</button>
              </div>
              <div id="ieh-placeholder" style="text-align:center; padding:3rem 1rem; color:var(--text-muted);">
                <p>Upload a dark, dull, or blurry photo to enhance lighting, sharpness, and color richness in seconds.</p>
              </div>
              <canvas id="ieh-canvas" style="display:none; max-width:100%; max-height:420px; margin:0 auto; border-radius:var(--radius-md);"></canvas>
            </div>
            <div id="ieh-dl-wrap" style="display:none; margin-top:1rem;">
              <div style="display:flex; gap:0.5rem;">
                <button type="button" class="btn btn-success" id="btn-ieh-dl-png" style="flex:1;">⬇ Download HD PNG</button>
                <button type="button" class="btn btn-primary" id="btn-ieh-dl-jpg" style="flex:1;">⬇ Download JPG</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        let srcImg = null, baseName = 'enhanced';
        const dropzone = document.getElementById('ieh-dropzone');
        const fileInput = document.getElementById('ieh-file');
        const canvas = document.getElementById('ieh-canvas');
        const ctx = canvas.getContext('2d');
        const sharpEl = document.getElementById('ieh-sharp');
        const contrastEl = document.getElementById('ieh-contrast');
        const brightEl = document.getElementById('ieh-bright');
        const satEl = document.getElementById('ieh-sat');
        const scaleEl = document.getElementById('ieh-scale');
        const btnCompare = document.getElementById('btn-ieh-compare');

        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
          if (e.dataTransfer.files.length) loadIeh(e.dataTransfer.files[0]);
        });
        fileInput.addEventListener('change', (e) => { if (e.target.files.length) loadIeh(e.target.files[0]); });

        function loadIeh(file) {
          if (!file.type.startsWith('image/')) { showToast('Please select a valid image.', 'error'); return; }
          baseName = file.name.replace(/\\.[^/.]+$/, '');
          const r = new FileReader();
          r.onload = (ev) => {
            srcImg = new Image();
            srcImg.onload = () => {
              dropzone.style.display = 'none';
              document.getElementById('ieh-controls').style.display = 'block';
              document.getElementById('ieh-placeholder').style.display = 'none';
              canvas.style.display = 'block';
              document.getElementById('ieh-dl-wrap').style.display = 'block';
              btnCompare.style.display = 'inline-flex';
              renderEnhanced(false);
            };
            srcImg.src = ev.target.result;
          };
          r.readAsDataURL(file);
        }

        function applySharpen(imgData, amount) {
          if (amount <= 0) return imgData;
          const w = imgData.width, h = imgData.height;
          const src = imgData.data;
          const out = new Uint8ClampedArray(src);
          const mix = amount / 100;
          for (let y = 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
              const i = (y * w + x) * 4;
              for (let c = 0; c < 3; c++) {
                const center = src[i + c] * 5;
                const neighbors = src[i - 4 + c] + src[i + 4 + c] + src[i - w * 4 + c] + src[i + w * 4 + c];
                const sharp = center - neighbors;
                out[i + c] = Math.max(0, Math.min(255, src[i + c] * (1 - mix) + sharp * mix));
              }
            }
          }
          imgData.data.set(out);
          return imgData;
        }

        function renderEnhanced(showOrig) {
          if (!srcImg) return;
          document.getElementById('ieh-v-sharp').textContent = sharpEl.value + '%';
          document.getElementById('ieh-v-contrast').textContent = contrastEl.value + '%';
          document.getElementById('ieh-v-bright').textContent = brightEl.value + '%';
          document.getElementById('ieh-v-sat').textContent = satEl.value + '%';

          const sc = parseInt(scaleEl.value, 10) || 1;
          let w = srcImg.naturalWidth * sc;
          let h = srcImg.naturalHeight * sc;
          const maxDim = 3200;
          if (Math.max(w, h) > maxDim) {
            const f = maxDim / Math.max(w, h);
            w = Math.round(w * f);
            h = Math.round(h * f);
          }
          canvas.width = w;
          canvas.height = h;
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';

          if (showOrig) {
            ctx.filter = 'none';
            ctx.drawImage(srcImg, 0, 0, w, h);
            return;
          }

          ctx.filter = 'brightness(' + brightEl.value + '%) contrast(' + contrastEl.value + '%) saturate(' + satEl.value + '%)';
          ctx.drawImage(srcImg, 0, 0, w, h);
          ctx.filter = 'none';

          const sharpAmt = parseInt(sharpEl.value, 10);
          if (sharpAmt > 0 && w * h <= 4500000) {
            const imgData = ctx.getImageData(0, 0, w, h);
            applySharpen(imgData, sharpAmt * 0.7);
            ctx.putImageData(imgData, 0, 0);
          }
        }

        [sharpEl, contrastEl, brightEl, satEl, scaleEl].forEach(el => {
          el.addEventListener('input', () => renderEnhanced(false));
          el.addEventListener('change', () => renderEnhanced(false));
        });

        document.getElementById('btn-ieh-auto').addEventListener('click', () => {
          sharpEl.value = 45; contrastEl.value = 118; brightEl.value = 107; satEl.value = 122;
          renderEnhanced(false);
          showToast('Auto-enhanced photo clarity & colors! ✨', 'success');
        });

        document.getElementById('btn-ieh-reset').addEventListener('click', () => {
          srcImg = null; fileInput.value = '';
          sharpEl.value = 30; contrastEl.value = 112; brightEl.value = 105; satEl.value = 118; scaleEl.value = '1';
          dropzone.style.display = 'flex';
          document.getElementById('ieh-controls').style.display = 'none';
          document.getElementById('ieh-placeholder').style.display = 'block';
          canvas.style.display = 'none';
          document.getElementById('ieh-dl-wrap').style.display = 'none';
          btnCompare.style.display = 'none';
        });

        btnCompare.addEventListener('pointerdown', () => renderEnhanced(true));
        btnCompare.addEventListener('pointerup', () => renderEnhanced(false));
        btnCompare.addEventListener('pointerleave', () => renderEnhanced(false));

        document.getElementById('btn-ieh-dl-png').addEventListener('click', () => {
          const a = document.createElement('a'); a.download = baseName + '-enhanced.png'; a.href = canvas.toDataURL('image/png'); a.click();
          showToast('Enhanced PNG downloaded!', 'success');
        });
        document.getElementById('btn-ieh-dl-jpg').addEventListener('click', () => {
          const a = document.createElement('a'); a.download = baseName + '-enhanced.jpg'; a.href = canvas.toDataURL('image/jpeg', 0.94); a.click();
          showToast('Enhanced JPG downloaded!', 'success');
        });
      })();
    `
  }
};
