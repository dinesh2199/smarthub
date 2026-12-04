/**
 * Workspace definitions & client-side scripts for 33 New Image, Camera, SVG, Color, ASCII & Video-Frame Tools
 */

const { makeRetroFilterTool } = require('./tools-shared-helpers.js');

function makeVideoTool(opts) {
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="${opts.prefix}-drop">
            <input type="file" id="${opts.prefix}-file" accept="${opts.accept}">
            <div class="dropzone-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg></div>
            <div class="dropzone-title">${opts.dropTitle}</div>
            <div class="dropzone-subtitle">${opts.dropSub}</div>
          </div>
          ${opts.controlsHtml}
          <button type="button" class="btn btn-primary" id="${opts.prefix}-run" style="width:100%; margin-top:1rem;" disabled>${opts.btnLabel}</button>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header"><span class="result-title">${opts.outTitle}</span><span class="badge badge-primary" id="${opts.prefix}-status">Waiting</span></div>
            <video id="${opts.prefix}-video" controls muted playsinline style="width:100%; max-height:260px; border-radius:8px; display:none; margin-bottom:0.75rem;"></video>
            <div id="${opts.prefix}-output" style="text-align:center; color:var(--text-muted); padding:1rem;">Upload a file to begin processing locally in your browser.</div>
          </div>
        </div>
      </div>
    `,
    script: opts.script
  };
}

module.exports = {
  // 1. Online Photo Booth
  "online-photo-booth": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div style="background:#0f172a; border-radius:12px; overflow:hidden; position:relative; min-height:260px; display:flex; align-items:center; justify-content:center;">
            <video id="pb-video" autoplay playsinline muted style="width:100%; max-height:320px; object-fit:cover; display:none;"></video>
            <div id="pb-cam-ph" style="color:#cbd5e1; text-align:center; padding:2rem;">
              <p style="margin-bottom:0.75rem;">Click Start Camera or Upload Photos for a 4-shot Photo Strip!</p>
              <button type="button" class="btn btn-primary" id="pb-start-cam">📸 Start Webcam</button>
            </div>
            <div id="pb-countdown" style="position:absolute; inset:0; display:none; align-items:center; justify-content:center; font-size:5rem; font-weight:800; color:#fff; background:rgba(0,0,0,0.4);">3</div>
          </div>
          <div class="form-row" style="margin-top:1rem;">
            <div class="form-group">
              <label class="form-label">Strip Filter</label>
              <select class="form-control" id="pb-filter">
                <option value="none">Original Color</option>
                <option value="grayscale(100%) contrast(1.15)">Classic B&amp;W</option>
                <option value="sepia(80%) contrast(1.1)">Vintage Sepia</option>
                <option value="saturate(1.4) brightness(1.08)">Vivid Pop</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Frame Color</label>
              <select class="form-control" id="pb-frame">
                <option value="#ffffff">Classic White</option>
                <option value="#111827">Midnight Black</option>
                <option value="#fce7f3">K-Pop Pink</option>
                <option value="#dbeafe">Pastel Blue</option>
              </select>
            </div>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="pb-snap" style="flex:1;">📷 Snap 4-Photo Strip</button>
            <label class="btn btn-secondary" style="flex:1; cursor:pointer; text-align:center;">📁 Upload 4 Photos<input type="file" id="pb-upload" multiple accept="image/*" style="display:none;"></label>
          </div>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;">
            <div class="result-header"><span class="result-title">Photo Strip Preview</span><button type="button" class="btn btn-sm btn-success" id="pb-dl" disabled>⬇ Download Strip</button></div>
            <canvas id="pb-canvas" width="380" height="1060" style="max-height:520px; width:auto; margin:0 auto; border-radius:8px; box-shadow:var(--shadow-md);"></canvas>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var video = document.getElementById('pb-video');
        var ph = document.getElementById('pb-cam-ph');
        var canvas = document.getElementById('pb-canvas');
        var ctx = canvas.getContext('2d');
        var shots = [];
        var stream = null;

        document.getElementById('pb-start-cam').addEventListener('click', function() {
          if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            showToast('Camera unavailable. Please upload photos instead!', 'error');
            return;
          }
          navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } }).then(function(s) {
            stream = s;
            video.srcObject = s;
            video.style.display = 'block';
            ph.style.display = 'none';
          }).catch(function() {
            showToast('Camera permission denied. Upload 4 photos instead!', 'error');
          });
        });

        function renderStrip() {
          var bg = document.getElementById('pb-frame').value;
          var flt = document.getElementById('pb-filter').value;
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          for (var i = 0; i < 4; i++) {
            var y = 24 + i * 240;
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(24, y, 332, 220);
            if (shots[i]) {
              ctx.save();
              ctx.filter = flt;
              ctx.drawImage(shots[i], 24, y, 332, 220);
              ctx.restore();
            }
          }
          ctx.fillStyle = (bg === '#111827') ? '#f8fafc' : '#0f172a';
          ctx.font = 'bold 18px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('SMARTHUB PHOTO BOOTH • ' + new Date().toLocaleDateString(), 190, 1022);
          document.getElementById('pb-dl').disabled = shots.length === 0;
        }

        document.getElementById('pb-snap').addEventListener('click', function() {
          if (!stream) {
            showToast('Start webcam first or upload 4 photos!', 'error');
            return;
          }
          shots = [];
          var count = 0;
          var cd = document.getElementById('pb-countdown');
          function nextShot() {
            if (count >= 4) { cd.style.display = 'none'; renderStrip(); showToast('4-shot strip ready! 📸', 'success'); return; }
            var sec = 2;
            cd.style.display = 'flex';
            cd.textContent = sec;
            var iv = setInterval(function() {
              sec--;
              if (sec > 0) { cd.textContent = sec; }
              else {
                clearInterval(iv);
                var c = document.createElement('canvas'); c.width = 640; c.height = 424;
                c.getContext('2d').drawImage(video, 0, 0, 640, 424);
                shots.push(c);
                renderStrip();
                count++;
                nextShot();
              }
            }, 600);
          }
          nextShot();
        });

        document.getElementById('pb-upload').addEventListener('change', function(e) {
          var files = Array.prototype.slice.call(e.target.files, 0, 4);
          if (!files.length) return;
          shots = [];
          var loaded = 0;
          files.forEach(function(f, idx) {
            var r = new FileReader();
            r.onload = function(ev) {
              var im = new Image();
              im.onload = function() {
                shots[idx] = im;
                loaded++;
                if (loaded === files.length) {
                  while (shots.length < 4) shots.push(shots[shots.length - 1]);
                  renderStrip();
                }
              };
              im.src = ev.target.result;
            };
            r.readAsDataURL(f);
          });
        });

        document.getElementById('pb-filter').addEventListener('change', renderStrip);
        document.getElementById('pb-frame').addEventListener('change', renderStrip);
        document.getElementById('pb-dl').addEventListener('click', function() {
          var a = document.createElement('a'); a.download = 'smarthub-photobooth-strip.png'; a.href = canvas.toDataURL('image/png'); a.click();
        });
        renderStrip();
      })();
    `
  },

  // 2. Newspaper Generator
  "newspaper-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Newspaper Name</label><input type="text" class="form-control" id="np-paper" value="THE SMARTHUB TIMES"></div>
          <div class="form-group"><label class="form-label">Main Headline</label><input type="text" class="form-control" id="np-head" value="EXTRA! LOCAL CREATOR BREAKS THE INTERNET"></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Date / Edition</label><input type="text" class="form-control" id="np-date" value="TUESDAY, DECEMBER 1, 2026 • PRICE 5¢"></div>
            <div class="form-group"><label class="form-label">Photo Upload</label><input type="file" class="form-control" id="np-photo" accept="image/*"></div>
          </div>
          <div class="form-group"><label class="form-label">Story Text</label><textarea class="form-control" id="np-body" rows="4">In a remarkable display of creativity, visitors around the world celebrated the launch of instant browser-based editing tools. Experts confirmed zero server uploads were required.</textarea></div>
          <button type="button" class="btn btn-primary" id="np-dl" style="width:100%;">⬇ Download Vintage Newspaper PNG</button>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;"><canvas id="np-canvas" width="800" height="1040" style="width:100%; border-radius:8px; border:1px solid var(--border-color);"></canvas></div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('np-canvas');
        var ctx = canvas.getContext('2d');
        var photoImg = null;
        document.getElementById('np-photo').addEventListener('change', function(e) {
          if (!e.target.files.length) return;
          var r = new FileReader();
          r.onload = function(ev) {
            var im = new Image(); im.onload = function() { photoImg = im; draw(); }; im.src = ev.target.result;
          };
          r.readAsDataURL(e.target.files[0]);
        });
        function draw() {
          var w = canvas.width, h = canvas.height;
          ctx.fillStyle = '#f3ead3'; ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = '#1c1917'; ctx.lineWidth = 4; ctx.strokeRect(24, 24, w - 48, h - 48);
          ctx.fillStyle = '#1c1917'; ctx.textAlign = 'center';
          ctx.font = 'bold 54px Georgia, serif';
          ctx.fillText((document.getElementById('np-paper').value || 'THE DAILY TIMES').toUpperCase(), w / 2, 92);
          ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(40, 112); ctx.lineTo(w - 40, 112); ctx.stroke();
          ctx.font = 'bold 14px Georgia, serif';
          ctx.fillText(document.getElementById('np-date').value || '', w / 2, 134);
          ctx.beginPath(); ctx.moveTo(40, 146); ctx.lineTo(w - 40, 146); ctx.stroke();

          ctx.font = 'bold 38px Georgia, serif';
          var words = (document.getElementById('np-head').value || '').split(' ');
          var line = '', hy = 196;
          words.forEach(function(wd) {
            var t = line + (line ? ' ' : '') + wd;
            if (ctx.measureText(t).width > w - 100 && line) { ctx.fillText(line, w/2, hy); hy += 44; line = wd; }
            else line = t;
          });
          if (line) { ctx.fillText(line, w/2, hy); hy += 28; }

          var py = hy + 10, ph = 380;
          ctx.fillStyle = '#d6ceb5'; ctx.fillRect(48, py, w - 96, ph);
          if (photoImg) {
            ctx.save(); ctx.filter = 'grayscale(100%) contrast(1.25) sepia(20%)';
            ctx.drawImage(photoImg, 48, py, w - 96, ph);
            ctx.restore();
          } else {
            ctx.fillStyle = '#57534e'; ctx.font = 'italic 22px Georgia, serif';
            ctx.fillText('Upload a photo on the left to feature here', w/2, py + ph/2);
          }
          ctx.strokeRect(48, py, w - 96, ph);

          ctx.textAlign = 'left'; ctx.fillStyle = '#1c1917'; ctx.font = '19px Georgia, serif';
          var bodyWords = (document.getElementById('np-body').value || '').split(' ');
          var bl = '', by = py + ph + 44;
          bodyWords.forEach(function(wd) {
            var t = bl + (bl ? ' ' : '') + wd;
            if (ctx.measureText(t).width > w - 96 && bl) { ctx.fillText(bl, 48, by); by += 28; bl = wd; }
            else bl = t;
          });
          if (bl) ctx.fillText(bl, 48, by);
        }
        ['np-paper','np-head','np-date','np-body'].forEach(function(id) { document.getElementById(id).addEventListener('input', draw); });
        draw();
        document.getElementById('np-dl').addEventListener('click', function() {
          var a = document.createElement('a'); a.download = 'vintage-newspaper.png'; a.href = canvas.toDataURL('image/png'); a.click();
        });
      })();
    `
  },

  // 3. Add Date Stamp to Photo
  "add-date-stamp": makeRetroFilterTool({
    prefix: 'ds',
    title: 'Date Stamp Photo',
    sliderLabel: 'Glow Intensity',
    min: 0, max: 20, defVal: 8,
    extraControls: `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Date Text</label><input type="text" class="form-control" id="ds-text" data-ds-ctrl="1" value="'26 12 01"></div>
        <div class="form-group"><label class="form-label">Stamp Color</label><select class="form-control" id="ds-color" data-ds-ctrl="1"><option value="#ff6b1a">90s Amber Orange</option><option value="#ef4444">Digital Red</option><option value="#fde047">Warm Yellow</option><option value="#ffffff">Classic White</option></select></div>
      </div>
    `,
    renderBody: `
      ctx.drawImage(srcImg, 0, 0, w, h);
      var txt = document.getElementById('ds-text').value || "'26 12 01";
      var col = document.getElementById('ds-color').value;
      var fs = Math.max(20, Math.round(w * 0.045));
      ctx.save();
      ctx.font = 'bold ' + fs + 'px "Courier New", monospace';
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = val;
      ctx.textAlign = 'right';
      ctx.fillText(txt, w - Math.round(w * 0.05), h - Math.round(h * 0.05));
      ctx.restore();
    `
  }),

  // 4. Ten Year Challenge (10 Year Challenge)
  "ten-year-challenge": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Then Photo (Left)</label><input type="file" class="form-control" id="tyc-f1" accept="image/*"></div>
            <div class="form-group"><label class="form-label">Now Photo (Right)</label><input type="file" class="form-control" id="tyc-f2" accept="image/*"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Left Year Label</label><input type="text" class="form-control" id="tyc-y1" value="2016"></div>
            <div class="form-group"><label class="form-label">Right Year Label</label><input type="text" class="form-control" id="tyc-y2" value="2026"></div>
          </div>
          <button type="button" class="btn btn-primary" id="tyc-dl" style="width:100%;">⬇ Download 10-Year Collage PNG</button>
        </div>
        <div class="workspace-col">
          <div class="result-box"><canvas id="tyc-canvas" width="1080" height="600" style="width:100%; border-radius:8px; border:1px solid var(--border-color);"></canvas></div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('tyc-canvas'), ctx = canvas.getContext('2d');
        var im1 = null, im2 = null;
        function load(inp, cb) {
          inp.addEventListener('change', function(e) {
            if (!e.target.files.length) return;
            var r = new FileReader(); r.onload = function(ev) { var i = new Image(); i.onload = function(){ cb(i); draw(); }; i.src = ev.target.result; };
            r.readAsDataURL(e.target.files[0]);
          });
        }
        load(document.getElementById('tyc-f1'), function(i){ im1 = i; });
        load(document.getElementById('tyc-f2'), function(i){ im2 = i; });
        function draw() {
          ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, 1080, 600);
          ctx.fillStyle = '#1e293b'; ctx.fillRect(20, 20, 510, 500); ctx.fillRect(550, 20, 510, 500);
          if (im1) { ctx.save(); ctx.filter = 'sepia(35%) contrast(1.08)'; ctx.drawImage(im1, 20, 20, 510, 500); ctx.restore(); }
          if (im2) { ctx.save(); ctx.filter = 'saturate(1.12) contrast(1.06)'; ctx.drawImage(im2, 550, 20, 510, 500); ctx.restore(); }
          ctx.fillStyle = '#ffffff'; ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(document.getElementById('tyc-y1').value || '2016', 275, 570);
          ctx.fillText(document.getElementById('tyc-y2').value || '2026', 805, 570);
        }
        document.getElementById('tyc-y1').addEventListener('input', draw);
        document.getElementById('tyc-y2').addEventListener('input', draw);
        draw();
        document.getElementById('tyc-dl').addEventListener('click', function() {
          var a = document.createElement('a'); a.download = '10-year-challenge.png'; a.href = canvas.toDataURL('image/png'); a.click();
        });
      })();
    `
  },

  // 5. Disposable Camera
  "disposable-camera": makeRetroFilterTool({
    prefix: 'disp', title: 'Disposable Camera', sliderLabel: 'Film & Light Leak Intensity (%)', min: 10, max: 100, defVal: 75,
    renderBody: `
      var k = val / 100;
      ctx.filter = 'contrast(' + (1 + 0.14*k) + ') saturate(' + (1 + 0.2*k) + ') sepia(' + (0.28*k) + ')';
      ctx.drawImage(srcImg, 0, 0, w, h);
      ctx.filter = 'none';
      var leak = ctx.createLinearGradient(0, 0, w * 0.45, h * 0.5);
      leak.addColorStop(0, 'rgba(255, 110, 30, ' + (0.42 * k) + ')');
      leak.addColorStop(1, 'rgba(255, 110, 30, 0)');
      ctx.fillStyle = leak; ctx.fillRect(0, 0, w, h);
      var vig = ctx.createRadialGradient(w/2, h/2, w*0.28, w/2, h/2, w*0.7);
      vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(0,0,0,' + (0.55*k) + ')');
      ctx.fillStyle = vig; ctx.fillRect(0, 0, w, h);
    `
  }),

  // 6. Digicam Filter
  "digicam-filter": makeRetroFilterTool({
    prefix: 'digi', title: 'Y2K Digicam Filter', sliderLabel: 'CCD Flash & Glow (%)', min: 10, max: 100, defVal: 70,
    renderBody: `
      var k = val / 100;
      ctx.filter = 'brightness(' + (1 + 0.12*k) + ') contrast(' + (1 + 0.22*k) + ') saturate(' + (1 + 0.15*k) + ') hue-rotate(-6deg)';
      ctx.drawImage(srcImg, 0, 0, w, h);
      ctx.filter = 'none';
      ctx.fillStyle = 'rgba(180, 225, 255, ' + (0.09*k) + ')'; ctx.fillRect(0, 0, w, h);
      ctx.font = 'bold ' + Math.max(18, Math.round(w*0.032)) + 'px monospace';
      ctx.fillStyle = '#ff7b00'; ctx.textAlign = 'right';
      ctx.fillText('2004/08/14', w - 22, h - 22);
    `
  }),

  // 7. Fisheye Filter
  "fisheye-filter": makeRetroFilterTool({
    prefix: 'fish', title: 'Fisheye Lens Filter', sliderLabel: 'Fisheye Bulge (%)', min: 10, max: 100, defVal: 65,
    renderBody: `
      var sc = document.createElement('canvas'); sc.width = w; sc.height = h;
      var sctx = sc.getContext('2d'); sctx.drawImage(srcImg, 0, 0, w, h);
      var src = sctx.getImageData(0, 0, w, h);
      var dst = ctx.createImageData(w, h);
      var sd = src.data, dd = dst.data;
      var strength = 0.6 + (val / 100) * 1.4;
      var halfW = w / 2, halfH = h / 2, radius = Math.sqrt(halfW*halfW + halfH*halfH);
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          var nx = (x - halfW) / radius, ny = (y - halfH) / radius;
          var r = Math.sqrt(nx*nx + ny*ny);
          var nr = r < 1 ? Math.pow(r, strength) : r;
          var theta = Math.atan2(ny, nx);
          var sx = Math.round(halfW + nr * radius * Math.cos(theta));
          var sy = Math.round(halfH + nr * radius * Math.sin(theta));
          var di = (y * w + x) * 4;
          if (sx >= 0 && sx < w && sy >= 0 && sy < h) {
            var si = (sy * w + sx) * 4;
            dd[di] = sd[si]; dd[di+1] = sd[si+1]; dd[di+2] = sd[si+2]; dd[di+3] = 255;
          } else { dd[di+3] = 255; }
        }
      }
      ctx.putImageData(dst, 0, 0);
    `
  }),

  // 8. Image Filters (Quick Preset Lab)
  "image-filters": makeRetroFilterTool({
    prefix: 'imf', title: 'Quick Image Filters', sliderLabel: 'Filter Strength (%)', min: 0, max: 100, defVal: 100,
    extraControls: `
      <div class="form-group"><label class="form-label">Choose Filter</label>
        <select class="form-control" id="imf-mode" data-imf-ctrl="1">
          <option value="contrast(1.2) saturate(1.3)">Vivid Pop</option>
          <option value="grayscale(100%) contrast(1.25)">Noir B&amp;W</option>
          <option value="sepia(85%) contrast(1.08)">Warm Vintage</option>
          <option value="hue-rotate(180deg) saturate(1.4)">Cyber Invert</option>
          <option value="brightness(1.12) saturate(1.25) sepia(15%)">Golden Hour</option>
          <option value="contrast(0.9) brightness(1.1) saturate(0.8)">Matte Pastel</option>
        </select>
      </div>
    `,
    renderBody: `
      ctx.drawImage(srcImg, 0, 0, w, h);
      ctx.save(); ctx.globalAlpha = val / 100;
      ctx.filter = document.getElementById('imf-mode').value;
      ctx.drawImage(srcImg, 0, 0, w, h);
      ctx.restore();
    `
  }),

  // 9. Photo Censor
  "photo-censor": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="pc-drop"><input type="file" id="pc-file" accept="image/*"><div class="dropzone-title">Upload Photo to Blur / Censor</div><div class="dropzone-subtitle">Click &amp; drag boxes over faces, plates, or private text</div></div>
          <div style="display:flex; gap:0.5rem; margin-top:0.75rem;">
            <button type="button" class="btn btn-sm btn-secondary" id="pc-demo" style="flex:1;">✨ Load Demo Photo</button>
          </div>
          <div class="form-row" style="margin-top:0.85rem;">
            <div class="form-group"><label class="form-label">Blur / Censor Style</label><select class="form-control" id="pc-style"><option value="blur">Smooth Heavy Blur</option><option value="pixel">Pixelate Mosaic</option><option value="black">Solid Black Bar</option></select></div>
            <div class="form-group"><label class="form-label">Blur / Block Size (<span id="pc-size-val">18</span>px)</label><input type="range" class="range-slider" id="pc-size" min="6" max="48" value="18"></div>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-secondary" id="pc-undo" style="flex:1;">Undo Box</button>
            <button type="button" class="btn btn-secondary" id="pc-clear" style="flex:1;">Clear All</button>
            <button type="button" class="btn btn-primary" id="pc-dl" style="flex:1.4;" disabled>⬇ Download PNG</button>
          </div>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;">
            <canvas id="pc-canvas" style="max-width:100%; max-height:460px; cursor:crosshair; touch-action:none; border-radius:8px; display:none; margin:0 auto;"></canvas>
            <div id="pc-ph" style="padding:3rem 1rem; color:var(--text-muted);">Upload a photo (or click Demo Photo) then drag boxes on the image to blur or censor any part.</div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var fileEl = document.getElementById('pc-file'), canvas = document.getElementById('pc-canvas'), ctx = canvas.getContext('2d');
        var boxes = [], img = null, start = null, curBox = null;
        document.getElementById('pc-drop').addEventListener('click', function(e){ if (e.target !== fileEl) fileEl.click(); });
        function loadImgSrc(src) {
          img = new Image();
          img.onload = function() {
            canvas.width = img.naturalWidth || img.width;
            canvas.height = img.naturalHeight || img.height;
            canvas.style.display = 'block';
            document.getElementById('pc-ph').style.display = 'none';
            document.getElementById('pc-dl').disabled = false;
            boxes = [];
            render();
          };
          img.src = src;
        }
        fileEl.addEventListener('change', function(e) {
          if (!e.target.files.length) return;
          var r = new FileReader();
          r.onload = function(ev) { loadImgSrc(ev.target.result); };
          r.readAsDataURL(e.target.files[0]);
        });
        document.getElementById('pc-demo').addEventListener('click', function() {
          var dc = document.createElement('canvas'); dc.width = 640; dc.height = 420;
          var dx = dc.getContext('2d');
          var g = dx.createLinearGradient(0, 0, 640, 420); g.addColorStop(0, '#1e3a8a'); g.addColorStop(1, '#0ea5e9');
          dx.fillStyle = g; dx.fillRect(0, 0, 640, 420);
          dx.fillStyle = '#fde047'; dx.beginPath(); dx.arc(200, 170, 60, 0, Math.PI * 2); dx.fill();
          dx.fillStyle = '#ffffff'; dx.fillRect(320, 130, 260, 90);
          dx.fillStyle = '#0f172a'; dx.font = 'bold 28px monospace'; dx.fillText('MH-01-AB-1234', 340, 185);
          dx.fillStyle = '#e2e8f0'; dx.font = '600 18px sans-serif'; dx.fillText('Drag mouse on face or number plate to blur', 130, 340);
          loadImgSrc(dc.toDataURL('image/png'));
        });
        function render() {
          if (!img) return;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          var all = curBox ? boxes.concat([curBox]) : boxes;
          var defaultBs = parseInt(document.getElementById('pc-size').value, 10) || 18;
          all.forEach(function(b) {
            var x = Math.max(0, Math.round(Math.min(b.x1, b.x2)));
            var y = Math.max(0, Math.round(Math.min(b.y1, b.y2)));
            var bw = Math.min(canvas.width - x, Math.round(Math.abs(b.x2 - b.x1)));
            var bh = Math.min(canvas.height - y, Math.round(Math.abs(b.y2 - b.y1)));
            var bs = b.size || defaultBs;
            if (bw < 4 || bh < 4) return;
            if (b.style === 'black') {
              ctx.fillStyle = '#000000';
              ctx.fillRect(x, y, bw, bh);
            } else if (b.style === 'blur') {
              ctx.save();
              ctx.beginPath();
              ctx.rect(x, y, bw, bh);
              ctx.clip();
              if ('filter' in ctx) {
                ctx.filter = 'blur(' + bs + 'px)';
                ctx.drawImage(img, 0, 0);
                ctx.filter = 'none';
              } else {
                var ds = document.createElement('canvas');
                var scaleF = Math.max(6, Math.round(bs * 0.7));
                ds.width = Math.max(2, Math.round(bw / scaleF));
                ds.height = Math.max(2, Math.round(bh / scaleF));
                ds.getContext('2d').drawImage(img, x, y, bw, bh, 0, 0, ds.width, ds.height);
                ctx.imageSmoothingEnabled = true;
                ctx.drawImage(ds, 0, 0, ds.width, ds.height, x, y, bw, bh);
              }
              ctx.restore();
            } else {
              var id = ctx.getImageData(x, y, bw, bh), d = id.data, rw = id.width, rh = id.height;
              for (var py = 0; py < rh; py += bs) {
                for (var px = 0; px < rw; px += bs) {
                  var si = (py * rw + px) * 4, r = d[si], g = d[si+1], bl = d[si+2];
                  for (var yy = py; yy < Math.min(rh, py + bs); yy++) {
                    for (var xx = px; xx < Math.min(rw, px + bs); xx++) {
                      var di = (yy * rw + xx) * 4; d[di] = r; d[di+1] = g; d[di+2] = bl;
                    }
                  }
                }
              }
              ctx.putImageData(id, x, y);
            }
          });
        }
        function pt(e) { var r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) }; }
        canvas.addEventListener('pointerdown', function(e) { if (!img) return; start = pt(e); curBox = { x1: start.x, y1: start.y, x2: start.x, y2: start.y, style: document.getElementById('pc-style').value, size: parseInt(document.getElementById('pc-size').value, 10) }; canvas.setPointerCapture(e.pointerId); });
        canvas.addEventListener('pointermove', function(e) { if (!curBox) return; var p = pt(e); curBox.x2 = p.x; curBox.y2 = p.y; render(); });
        canvas.addEventListener('pointerup', function() { if (curBox) { boxes.push(curBox); curBox = null; render(); } });
        canvas.addEventListener('pointercancel', function() { curBox = null; render(); });
        document.getElementById('pc-size').addEventListener('input', function(e) {
          var v = parseInt(e.target.value, 10) || 18;
          document.getElementById('pc-size-val').textContent = v;
          if (boxes.length) { boxes[boxes.length - 1].size = v; render(); }
        });
        document.getElementById('pc-style').addEventListener('change', function(e) {
          if (boxes.length) { boxes[boxes.length - 1].style = e.target.value; render(); }
        });
        document.getElementById('pc-undo').addEventListener('click', function() { boxes.pop(); render(); });
        document.getElementById('pc-clear').addEventListener('click', function() { boxes = []; render(); });
        document.getElementById('pc-dl').addEventListener('click', function() {
          var a = document.createElement('a'); a.download = 'censored-photo.png'; a.href = canvas.toDataURL('image/png');
          document.body.appendChild(a); a.click(); a.remove();
        });
      })();
    `
  },

  // 10. Screenshot Stitcher
  "screenshot-stitcher": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="ss-drop"><input type="file" id="ss-files" multiple accept="image/*"><div class="dropzone-title">Select Multiple Screenshots</div><div class="dropzone-subtitle">Stitch chats or long pages into 1 seamless image</div></div>
          <div class="form-row" style="margin-top:1rem;">
            <div class="form-group"><label class="form-label">Direction</label><select class="form-control" id="ss-dir"><option value="vertical">Vertical (Top to Bottom)</option><option value="horizontal">Horizontal (Side by Side)</option></select></div>
            <div class="form-group"><label class="form-label">Gap (px)</label><input type="number" class="form-control" id="ss-gap" value="0" min="0" max="100"></div>
          </div>
          <button type="button" class="btn btn-primary" id="ss-dl" style="width:100%;" disabled>⬇ Download Stitched PNG</button>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;"><canvas id="ss-canvas" style="max-width:100%; max-height:480px; border-radius:8px;"></canvas></div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('ss-files'), canvas = document.getElementById('ss-canvas'), ctx = canvas.getContext('2d'), imgs = [];
        document.getElementById('ss-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e) {
          imgs = [];
          var files = Array.prototype.slice.call(e.target.files);
          if (!files.length) return;
          var done = 0;
          files.forEach(function(f, idx) {
            var r = new FileReader();
            r.onload = function(ev) {
              var im = new Image();
              im.onload = function() { imgs[idx] = im; done++; if (done === files.length) { document.getElementById('ss-dl').disabled = false; stitch(); } };
              im.src = ev.target.result;
            };
            r.readAsDataURL(f);
          });
        });
        function stitch() {
          if (!imgs.length) return;
          var dir = document.getElementById('ss-dir').value, gap = parseInt(document.getElementById('ss-gap').value, 10) || 0;
          if (dir === 'vertical') {
            var maxW = Math.max.apply(null, imgs.map(function(i){ return i.naturalWidth; }));
            var totH = imgs.reduce(function(s, i){ return s + Math.round(i.naturalHeight * (maxW / i.naturalWidth)); }, 0) + gap * (imgs.length - 1);
            canvas.width = maxW; canvas.height = totH;
            ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, maxW, totH);
            var y = 0;
            imgs.forEach(function(im) { var nh = Math.round(im.naturalHeight * (maxW / im.naturalWidth)); ctx.drawImage(im, 0, y, maxW, nh); y += nh + gap; });
          } else {
            var maxH = Math.max.apply(null, imgs.map(function(i){ return i.naturalHeight; }));
            var totW = imgs.reduce(function(s, i){ return s + Math.round(i.naturalWidth * (maxH / i.naturalHeight)); }, 0) + gap * (imgs.length - 1);
            canvas.width = totW; canvas.height = maxH;
            ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, totW, maxH);
            var x = 0;
            imgs.forEach(function(im) { var nw = Math.round(im.naturalWidth * (maxH / im.naturalHeight)); ctx.drawImage(im, x, 0, nw, maxH); x += nw + gap; });
          }
        }
        document.getElementById('ss-dir').addEventListener('change', stitch);
        document.getElementById('ss-gap').addEventListener('input', stitch);
        document.getElementById('ss-dl').addEventListener('click', function() { var a = document.createElement('a'); a.download = 'stitched-screenshot.png'; a.href = canvas.toDataURL('image/png'); a.click(); });
      })();
    `
  },

  // 11. Screenshot Editor (Beautifier)
  "screenshot-editor": makeRetroFilterTool({
    prefix: 'se', title: 'Screenshot Mockup Editor', sliderLabel: 'Padding (px)', min: 20, max: 140, defVal: 64,
    extraControls: `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Background Gradient</label><select class="form-control" id="se-bg" data-se-ctrl="1"><option value="#6366f1,#ec4899">Indigo Pink</option><option value="#0ea5e9,#22d3ee">Ocean Cyan</option><option value="#f97316,#facc15">Sunset Gold</option><option value="#111827,#334155">Dark Slate</option></select></div>
        <div class="form-group"><label class="form-label">Window Chrome</label><select class="form-control" id="se-bar" data-se-ctrl="1"><option value="mac">macOS Traffic Lights</option><option value="none">Clean Rounded Only</option></select></div>
      </div>
    `,
    renderBody: `
      var cols = document.getElementById('se-bg').value.split(',');
      var pad = val;
      var barH = document.getElementById('se-bar').value === 'mac' ? 36 : 0;
      canvas.width = w + pad * 2; canvas.height = h + pad * 2 + barH;
      var gr = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gr.addColorStop(0, cols[0]); gr.addColorStop(1, cols[1]);
      ctx.fillStyle = gr; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 32; ctx.shadowOffsetY = 14;
      ctx.fillStyle = '#1e293b'; ctx.fillRect(pad, pad, w, h + barH);
      ctx.restore();
      if (barH > 0) {
        ctx.fillStyle = '#1e293b'; ctx.fillRect(pad, pad, w, barH);
        ['#ef4444','#f59e0b','#10b981'].forEach(function(c, idx){
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(pad + 20 + idx*20, pad + 18, 6, 0, Math.PI*2); ctx.fill();
        });
      }
      ctx.drawImage(srcImg, pad, pad + barH, w, h);
    `
  }),

  // 12. Image Average Color Finder
  "image-average-color": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="iac-drop"><input type="file" id="iac-file" accept="image/*"><div class="dropzone-title">Upload Image</div><div class="dropzone-subtitle">Compute exact average RGB, HEX &amp; HSL</div></div>
          <img id="iac-preview" style="display:none; max-height:260px; margin:1rem auto 0; border-radius:8px;">
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header"><span class="result-title">Average Color</span></div>
            <div id="iac-swatch" style="height:120px; border-radius:12px; border:1px solid var(--border-color); margin-bottom:1rem; background:var(--bg-surface-alt);"></div>
            <div class="form-group"><label class="form-label">HEX Code</label><input type="text" class="form-control" id="iac-hex" readonly></div>
            <div class="form-group"><label class="form-label">RGB Value</label><input type="text" class="form-control" id="iac-rgb" readonly></div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('iac-file');
        document.getElementById('iac-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e) {
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev) {
            var im = new Image(); im.onload = function() {
              document.getElementById('iac-preview').src = ev.target.result;
              document.getElementById('iac-preview').style.display = 'block';
              var c = document.createElement('canvas'); c.width = 100; c.height = 100;
              var cx = c.getContext('2d'); cx.drawImage(im, 0, 0, 100, 100);
              var d = cx.getImageData(0, 0, 100, 100).data, sr = 0, sg = 0, sb = 0, n = d.length / 4;
              for (var i = 0; i < d.length; i += 4) { sr += d[i]; sg += d[i+1]; sb += d[i+2]; }
              var ar = Math.round(sr/n), ag = Math.round(sg/n), ab = Math.round(sb/n);
              var hex = '#' + [ar,ag,ab].map(function(v){ return ('0'+v.toString(16)).slice(-2); }).join('');
              document.getElementById('iac-swatch').style.background = hex;
              document.getElementById('iac-hex').value = hex.toUpperCase();
              document.getElementById('iac-rgb').value = 'rgb(' + ar + ', ' + ag + ', ' + ab + ')';
            }; im.src = ev.target.result;
          }; r.readAsDataURL(e.target.files[0]);
        });
      })();
    `
  },

  // 13. Image Color Extractor
  "image-color-extractor": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="ice-drop"><input type="file" id="ice-file" accept="image/*"><div class="dropzone-title">Upload Image to Extract Palette</div><div class="dropzone-subtitle">Get dominant color swatches &amp; HEX codes</div></div>
          <img id="ice-preview" style="display:none; max-height:260px; margin:1rem auto 0; border-radius:8px;">
        </div>
        <div class="workspace-col">
          <div class="result-box"><div class="result-header"><span class="result-title">Dominant Color Palette</span></div><div id="ice-palette" style="display:grid; grid-template-columns:repeat(2, 1fr); gap:0.75rem;"></div></div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('ice-file');
        document.getElementById('ice-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e) {
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev) {
            var im = new Image(); im.onload = function() {
              document.getElementById('ice-preview').src = ev.target.result;
              document.getElementById('ice-preview').style.display = 'block';
              var c = document.createElement('canvas'); c.width = 64; c.height = 64;
              var cx = c.getContext('2d'); cx.drawImage(im, 0, 0, 64, 64);
              var d = cx.getImageData(0, 0, 64, 64).data, buckets = {};
              for (var i = 0; i < d.length; i += 4) {
                var qr = Math.round(d[i]/32)*32, qg = Math.round(d[i+1]/32)*32, qb = Math.round(d[i+2]/32)*32;
                var key = Math.min(255,qr)+','+Math.min(255,qg)+','+Math.min(255,qb);
                buckets[key] = (buckets[key] || 0) + 1;
              }
              var top = Object.keys(buckets).sort(function(a,b){ return buckets[b]-buckets[a]; }).slice(0, 8);
              var pal = document.getElementById('ice-palette'); pal.innerHTML = '';
              top.forEach(function(k) {
                var parts = k.split(',').map(Number);
                var hex = ('#' + parts.map(function(v){ return ('0'+v.toString(16)).slice(-2); }).join('')).toUpperCase();
                var card = document.createElement('button'); card.type = 'button'; card.className = 'btn btn-secondary';
                card.style.justifyContent = 'flex-start'; card.style.gap = '0.6rem';
                card.innerHTML = '<span style="width:24px;height:24px;border-radius:6px;background:' + hex + ';border:1px solid rgba(0,0,0,0.15);"></span><span>' + hex + '</span>';
                card.addEventListener('click', function(){ copyToClipboard(hex, card); });
                pal.appendChild(card);
              });
            }; im.src = ev.target.result;
          }; r.readAsDataURL(e.target.files[0]);
        });
      })();
    `
  },

  // 14. Image Color Picker
  "image-color-picker": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="icp-drop"><input type="file" id="icp-file" accept="image/*"><div class="dropzone-title">Upload Photo &amp; Click Any Pixel</div></div>
          <canvas id="icp-canvas" style="max-width:100%; max-height:420px; cursor:crosshair; display:none; margin-top:1rem; border-radius:8px;"></canvas>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header"><span class="result-title">Picked Color</span></div>
            <div id="icp-swatch" style="height:100px; border-radius:12px; border:1px solid var(--border-color); margin-bottom:1rem;"></div>
            <div class="form-group"><label class="form-label">HEX</label><input type="text" class="form-control" id="icp-hex" readonly></div>
            <div class="form-group"><label class="form-label">RGB</label><input type="text" class="form-control" id="icp-rgb" readonly></div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('icp-file'), canvas = document.getElementById('icp-canvas'), ctx = canvas.getContext('2d');
        document.getElementById('icp-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e) {
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev) {
            var im = new Image(); im.onload = function() {
              canvas.width = im.naturalWidth; canvas.height = im.naturalHeight;
              ctx.drawImage(im, 0, 0); canvas.style.display = 'block';
            }; im.src = ev.target.result;
          }; r.readAsDataURL(e.target.files[0]);
        });
        canvas.addEventListener('click', function(e) {
          var r = canvas.getBoundingClientRect();
          var x = Math.floor((e.clientX - r.left) * (canvas.width / r.width));
          var y = Math.floor((e.clientY - r.top) * (canvas.height / r.height));
          var p = ctx.getImageData(x, y, 1, 1).data;
          var hex = ('#' + [p[0],p[1],p[2]].map(function(v){ return ('0'+v.toString(16)).slice(-2); }).join('')).toUpperCase();
          document.getElementById('icp-swatch').style.background = hex;
          document.getElementById('icp-hex').value = hex;
          document.getElementById('icp-rgb').value = 'rgb(' + p[0] + ', ' + p[1] + ', ' + p[2] + ')';
          copyToClipboard(hex);
        });
      })();
    `
  },

  // 15. SVG Blob Generator
  "svg-blob-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Complexity (Points): <span id="sb-pts-v">8</span></label><input type="range" class="range-slider" id="sb-pts" min="4" max="16" value="8"></div>
          <div class="form-group"><label class="form-label">Randomness: <span id="sb-rnd-v">35</span></label><input type="range" class="range-slider" id="sb-rnd" min="10" max="70" value="35"></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Fill Color 1</label><input type="color" class="form-control" id="sb-c1" value="#2563eb" style="height:44px;"></div>
            <div class="form-group"><label class="form-label">Fill Color 2</label><input type="color" class="form-control" id="sb-c2" value="#7c3aed" style="height:44px;"></div>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-primary" id="sb-gen" style="flex:1;">🎲 Randomize Blob</button>
            <button type="button" class="btn btn-secondary" id="sb-copy" style="flex:1;">Copy SVG</button>
            <button type="button" class="btn btn-success" id="sb-dl" style="flex:1;">Download SVG</button>
          </div>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;" id="sb-preview"></div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var curSvg = '';
        function makeBlob() {
          var n = parseInt(document.getElementById('sb-pts').value, 10);
          var rnd = parseInt(document.getElementById('sb-rnd').value, 10);
          document.getElementById('sb-pts-v').textContent = n;
          document.getElementById('sb-rnd-v').textContent = rnd;
          var c1 = document.getElementById('sb-c1').value, c2 = document.getElementById('sb-c2').value;
          var pts = [];
          for (var i = 0; i < n; i++) {
            var ang = (i / n) * Math.PI * 2;
            var r = 130 + (Math.random() - 0.5) * rnd * 2;
            pts.push([200 + Math.cos(ang)*r, 200 + Math.sin(ang)*r]);
          }
          var d = 'M ' + ((pts[0][0]+pts[n-1][0])/2).toFixed(1) + ' ' + ((pts[0][1]+pts[n-1][1])/2).toFixed(1);
          for (var j = 0; j < n; j++) {
            var p1 = pts[j], p2 = pts[(j+1)%n];
            d += ' Q ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ', ' + ((p1[0]+p2[0])/2).toFixed(1) + ' ' + ((p1[1]+p2[1])/2).toFixed(1);
          }
          d += ' Z';
          curSvg = '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="'+c1+'"/><stop offset="100%" stop-color="'+c2+'"/></linearGradient></defs><path fill="url(#g)" d="'+d+'"/></svg>';
          document.getElementById('sb-preview').innerHTML = curSvg;
        }
        ['sb-pts','sb-rnd','sb-c1','sb-c2'].forEach(function(id){ document.getElementById(id).addEventListener('input', makeBlob); });
        document.getElementById('sb-gen').addEventListener('click', makeBlob);
        document.getElementById('sb-copy').addEventListener('click', function(){ copyToClipboard(curSvg, this); });
        document.getElementById('sb-dl').addEventListener('click', function(){
          var a = document.createElement('a'); a.download = 'smarthub-blob.svg';
          a.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(curSvg); a.click();
        });
        makeBlob();
      })();
    `
  },

  // 16. SVG Pattern Generator
  "svg-pattern-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Pattern Style</label><select class="form-control" id="sp-type"><option value="dots">Polka Dots</option><option value="grid">Blueprint Grid</option><option value="diag">Diagonal Stripes</option><option value="cross">Plus Crosses</option></select></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Pattern Color</label><input type="color" class="form-control" id="sp-fg" value="#2563eb" style="height:44px;"></div>
            <div class="form-group"><label class="form-label">Background Color</label><input type="color" class="form-control" id="sp-bg" value="#eff6ff" style="height:44px;"></div>
          </div>
          <div class="form-group"><label class="form-label">Tile Size (px)</label><input type="range" class="range-slider" id="sp-size" min="12" max="64" value="28"></div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-primary" id="sp-copy" style="flex:1;">Copy CSS Background</button>
            <button type="button" class="btn btn-secondary" id="sp-dl" style="flex:1;">Download SVG</button>
          </div>
        </div>
        <div class="workspace-col"><div class="result-box"><div id="sp-preview" style="height:320px; border-radius:12px; border:1px solid var(--border-color);"></div></div></div>
      </div>
    `,
    script: `
      (function() {
        var curSvg = '';
        function update() {
          var t = document.getElementById('sp-type').value, fg = document.getElementById('sp-fg').value, bg = document.getElementById('sp-bg').value, s = parseInt(document.getElementById('sp-size').value, 10);
          var inner = '';
          if (t === 'dots') inner = '<circle cx="'+(s/2)+'" cy="'+(s/2)+'" r="'+(s*0.14)+'" fill="'+fg+'"/>';
          else if (t === 'grid') inner = '<path d="M '+s+' 0 L 0 0 0 '+s+'" fill="none" stroke="'+fg+'" stroke-width="1"/>';
          else if (t === 'diag') inner = '<path d="M0 '+s+' L'+s+' 0 M-'+(s/4)+' '+(s/4)+' L'+(s/4)+' -'+(s/4)+' M'+(s*0.75)+' '+(s*1.25)+' L'+(s*1.25)+' '+(s*0.75)+'" stroke="'+fg+'" stroke-width="2"/>';
          else inner = '<path d="M'+(s/2)+' '+(s*0.25)+' V'+(s*0.75)+' M'+(s*0.25)+' '+(s/2)+' H'+(s*0.75)+'" stroke="'+fg+'" stroke-width="2"/>';
          curSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="'+s+'" height="'+s+'">'+inner+'</svg>';
          var pv = document.getElementById('sp-preview');
          pv.style.backgroundColor = bg;
          pv.style.backgroundImage = 'url("data:image/svg+xml;utf8,' + encodeURIComponent(curSvg) + '")';
        }
        ['sp-type','sp-fg','sp-bg','sp-size'].forEach(function(id){ document.getElementById(id).addEventListener('input', update); });
        document.getElementById('sp-copy').addEventListener('click', function(){
          var css = 'background-color: ' + document.getElementById('sp-bg').value + '; background-image: url("data:image/svg+xml;utf8,' + encodeURIComponent(curSvg) + '");';
          copyToClipboard(css, this);
        });
        document.getElementById('sp-dl').addEventListener('click', function(){
          var a = document.createElement('a'); a.download = 'pattern.svg'; a.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(curSvg); a.click();
        });
        update();
      })();
    `
  },

  // 17. SVG to PNG Converter
  "svg-to-png-converter": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Upload .SVG or Paste SVG Markup</label><input type="file" class="form-control" id="s2p-file" accept=".svg,image/svg+xml" style="margin-bottom:0.5rem;"><textarea class="form-control" id="s2p-code" rows="6"><svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="80" fill="#2563eb"/><text x="100" y="112" font-size="36" fill="#fff" text-anchor="middle" font-family="sans-serif">SVG</text></svg></textarea></div>
          <div class="form-group"><label class="form-label">Export Scale</label><select class="form-control" id="s2p-scale"><option value="1">1x</option><option value="2" selected>2x HD</option><option value="4">4x Ultra HD</option></select></div>
          <button type="button" class="btn btn-primary" id="s2p-dl" style="width:100%;">⬇ Convert &amp; Download PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="s2p-canvas" style="max-width:100%; max-height:360px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var codeEl = document.getElementById('s2p-code'), canvas = document.getElementById('s2p-canvas'), ctx = canvas.getContext('2d');
        document.getElementById('s2p-file').addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ codeEl.value = ev.target.result; render(); }; r.readAsText(e.target.files[0]);
        });
        function render() {
          var blob = new Blob([codeEl.value], { type: 'image/svg+xml;charset=utf-8' });
          var url = URL.createObjectURL(blob);
          var im = new Image();
          im.onload = function() {
            var sc = parseInt(document.getElementById('s2p-scale').value, 10);
            canvas.width = (im.naturalWidth || 400) * sc; canvas.height = (im.naturalHeight || 400) * sc;
            ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(im, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);
          };
          im.src = url;
        }
        codeEl.addEventListener('input', render);
        document.getElementById('s2p-scale').addEventListener('change', render);
        document.getElementById('s2p-dl').addEventListener('click', function(){ var a = document.createElement('a'); a.download = 'converted-svg.png'; a.href = canvas.toDataURL('image/png'); a.click(); });
        render();
      })();
    `
  },

  // 18. SVG Stroke to Fill Converter
  "svg-stroke-to-fill": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Input SVG Markup</label><textarea class="form-control" id="ssf-in" rows="7"><svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="35" fill="none" stroke="#2563eb" stroke-width="8"/><line x1="20" y1="50" x2="80" y2="50" stroke="#7c3aed" stroke-width="6"/></svg></textarea></div>
          <button type="button" class="btn btn-primary" id="ssf-run" style="width:100%;">Convert Strokes to Filled Geometry</button>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header"><span class="result-title">Converted SVG Output</span><button type="button" class="btn btn-sm btn-secondary" id="ssf-copy">Copy SVG</button></div>
            <div id="ssf-pv" style="text-align:center; padding:1rem; background:#fff; border-radius:8px; margin-bottom:0.75rem;"></div>
            <textarea class="form-control" id="ssf-out" rows="5" readonly></textarea>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        function convert() {
          var raw = document.getElementById('ssf-in').value;
          var doc = new DOMParser().parseFromString(raw, 'image/svg+xml');
          var svg = doc.querySelector('svg');
          if (!svg) return;
          var vb = svg.getAttribute('viewBox') || '0 0 100 100';
          var outSvg = '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg">';
          svg.querySelectorAll('circle').forEach(function(c) {
            var cx = parseFloat(c.getAttribute('cx')||50), cy = parseFloat(c.getAttribute('cy')||50), r = parseFloat(c.getAttribute('r')||20), sw = parseFloat(c.getAttribute('stroke-width')||4);
            var col = c.getAttribute('stroke') || '#000';
            var ro = r + sw/2, ri = Math.max(0, r - sw/2);
            outSvg += '<path fill="'+col+'" fill-rule="evenodd" d="M '+(cx-ro)+' '+cy+' A '+ro+' '+ro+' 0 1 0 '+(cx+ro)+' '+cy+' A '+ro+' '+ro+' 0 1 0 '+(cx-ro)+' '+cy+' Z M '+(cx-ri)+' '+cy+' A '+ri+' '+ri+' 0 1 0 '+(cx+ri)+' '+cy+' A '+ri+' '+ri+' 0 1 0 '+(cx-ri)+' '+cy+' Z"/>';
          });
          svg.querySelectorAll('line').forEach(function(l) {
            var x1 = parseFloat(l.getAttribute('x1')||0), y1 = parseFloat(l.getAttribute('y1')||0), x2 = parseFloat(l.getAttribute('x2')||50), y2 = parseFloat(l.getAttribute('y2')||0), sw = parseFloat(l.getAttribute('stroke-width')||4)/2;
            var col = l.getAttribute('stroke') || '#000';
            var ang = Math.atan2(y2-y1, x2-x1) + Math.PI/2, dx = Math.cos(ang)*sw, dy = Math.sin(ang)*sw;
            outSvg += '<polygon fill="'+col+'" points="'+(x1+dx).toFixed(1)+','+(y1+dy).toFixed(1)+' '+(x2+dx).toFixed(1)+','+(y2+dy).toFixed(1)+' '+(x2-dx).toFixed(1)+','+(y2-dy).toFixed(1)+' '+(x1-dx).toFixed(1)+','+(y1-dy).toFixed(1)+'"/>';
          });
          svg.querySelectorAll('rect,path').forEach(function(el) {
            var clone = el.cloneNode(true);
            if (!clone.getAttribute('fill') || clone.getAttribute('fill') === 'none') clone.setAttribute('fill', clone.getAttribute('stroke') || '#000');
            clone.removeAttribute('stroke'); clone.removeAttribute('stroke-width');
            outSvg += clone.outerHTML;
          });
          outSvg += '</svg>';
          document.getElementById('ssf-out').value = outSvg;
          document.getElementById('ssf-pv').innerHTML = outSvg;
        }
        document.getElementById('ssf-run').addEventListener('click', convert);
        document.getElementById('ssf-copy').addEventListener('click', function(){ copyToClipboard(document.getElementById('ssf-out').value, this); });
        convert();
      })();
    `
  },

  // 19. Image to Base64 Converter
  "image-to-base64": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="i2b-drop"><input type="file" id="i2b-file" accept="image/*"><div class="dropzone-title">Upload Image for Base64</div><div class="dropzone-subtitle">Instant Data URI, HTML &amp; CSS snippets</div></div>
          <img id="i2b-img" style="display:none; max-height:220px; margin:1rem auto 0; border-radius:8px;">
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header"><span class="result-title">Base64 Data URI</span><button type="button" class="btn btn-sm btn-primary" id="i2b-copy">Copy Base64</button></div>
            <textarea class="form-control" id="i2b-out" rows="8" readonly></textarea>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('i2b-file');
        document.getElementById('i2b-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e) {
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev) {
            document.getElementById('i2b-out').value = ev.target.result;
            var im = document.getElementById('i2b-img'); im.src = ev.target.result; im.style.display = 'block';
          }; r.readAsDataURL(e.target.files[0]);
        });
        document.getElementById('i2b-copy').addEventListener('click', function(){ copyToClipboard(document.getElementById('i2b-out').value, this); });
      })();
    `
  },

  // 20. Image Caption Generator
  "image-caption-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="icg-drop"><input type="file" id="icg-file" accept="image/*"><div class="dropzone-title">Upload Photo for Captions</div></div>
          <div class="form-row" style="margin-top:1rem;">
            <div class="form-group"><label class="form-label">Caption Vibe</label><select class="form-control" id="icg-vibe"><option value="aesthetic">Aesthetic &amp; Minimal</option><option value="travel">Travel &amp; Adventure</option><option value="motivational">Motivational</option><option value="funny">Witty &amp; Funny</option></select></div>
            <div class="form-group"><label class="form-label">Optional Topic</label><input type="text" class="form-control" id="icg-topic" placeholder="e.g. sunset, coffee, friends"></div>
          </div>
          <button type="button" class="btn btn-primary" id="icg-gen" style="width:100%;">✨ Generate Captions &amp; Hashtags</button>
        </div>
        <div class="workspace-col"><div class="result-box"><div class="result-header"><span class="result-title">Ready-to-Post Captions</span></div><div id="icg-list" style="display:flex; flex-direction:column; gap:0.6rem;"></div></div></div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('icg-file'), bright = 'golden';
        document.getElementById('icg-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){
            var im = new Image(); im.onload = function(){
              var c = document.createElement('canvas'); c.width = 20; c.height = 20;
              var cx = c.getContext('2d'); cx.drawImage(im, 0, 0, 20, 20);
              var d = cx.getImageData(0,0,20,20).data, avg = 0;
              for (var i=0;i<d.length;i+=4) avg += (d[i]+d[i+1]+d[i+2])/3;
              avg /= (d.length/4);
              bright = avg > 150 ? 'bright sunny' : (avg < 85 ? 'moody twilight' : 'vibrant');
              gen();
            }; im.src = ev.target.result;
          }; r.readAsDataURL(e.target.files[0]);
        });
        var bank = {
          aesthetic: ['Chasing that '+bright+' glow ✨', 'Soft moments & '+bright+' frames.', 'Less noise, more pure '+bright+' energy. 🌿'],
          travel: ['Postcards from a '+bright+' state of mind ✈️', 'Collecting '+bright+' views over things.', 'Take only memories, leave only footprints. 🌍'],
          motivational: ['Keep shining even when the road is '+bright+' 💪', 'Every day is a fresh canvas. Make it count.', 'Dream big, start small, stay consistent. 🚀'],
          funny: ['My camera roll is 99% '+bright+' photos like this 📸', 'Smiling because nobody knows I took 47 tries.', 'Serving '+bright+' energy with zero filter (okay maybe one). 😎']
        };
        function gen() {
          var v = document.getElementById('icg-vibe').value, topic = document.getElementById('icg-topic').value.trim();
          var tags = topic ? (' #' + topic.replace(/\\s+/g,'') + ' #photography #smarthub') : ' #photography #instadaily #aesthetic';
          var out = document.getElementById('icg-list'); out.innerHTML = '';
          (bank[v] || bank.aesthetic).forEach(function(line) {
            var full = line + (topic ? ' (' + topic + ')' : '') + tags;
            var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-secondary'; b.style.textAlign = 'left'; b.style.whiteSpace = 'normal';
            b.textContent = full; b.addEventListener('click', function(){ copyToClipboard(full, b); });
            out.appendChild(b);
          });
        }
        document.getElementById('icg-gen').addEventListener('click', gen);
        gen();
      })();
    `
  },

  // 21. Image Metadata Viewer
  "image-metadata-viewer": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col"><div class="dropzone" id="imv-drop"><input type="file" id="imv-file" accept="image/*"><div class="dropzone-title">Upload Image to Inspect Metadata</div><div class="dropzone-subtitle">Inspect resolution, size, MIME, &amp; EXIF markers locally</div></div></div>
        <div class="workspace-col"><div class="result-box"><div class="result-header"><span class="result-title">Metadata Report</span></div><pre id="imv-out" style="white-space:pre-wrap; font-size:0.85rem;"></pre></div></div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('imv-file');
        document.getElementById('imv-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e) {
          if (!e.target.files.length) return;
          var f = e.target.files[0];
          var r = new FileReader();
          r.onload = function(ev) {
            var buf = new Uint8Array(ev.target.result);
            var hasExif = false, exifTxt = '';
            for (var i = 0; i < Math.min(buf.length - 4, 65000); i++) {
              if (buf[i] === 69 && buf[i+1] === 120 && buf[i+2] === 105 && buf[i+3] === 102) { hasExif = true; break; }
            }
            var blobUrl = URL.createObjectURL(f);
            var im = new Image();
            im.onload = function() {
              document.getElementById('imv-out').textContent =
                'File Name: ' + f.name + '\\n' +
                'MIME Type: ' + (f.type || 'Unknown') + '\\n' +
                'File Size: ' + (f.size / 1024).toFixed(2) + ' KB (' + f.size + ' bytes)\\n' +
                'Dimensions: ' + im.naturalWidth + ' × ' + im.naturalHeight + ' px\\n' +
                'Aspect Ratio: ' + (im.naturalWidth / im.naturalHeight).toFixed(3) + '\\n' +
                'Last Modified: ' + new Date(f.lastModified).toLocaleString() + '\\n' +
                'EXIF Header Found: ' + (hasExif ? 'Yes (Camera/Device metadata present)' : 'No EXIF detected');
              URL.revokeObjectURL(blobUrl);
            };
            im.src = blobUrl;
          };
          r.readAsArrayBuffer(f);
        });
      })();
    `
  },

  // 22. Remove Metadata from Image
  "remove-metadata-image": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col"><div class="dropzone" id="rmi-drop"><input type="file" id="rmi-file" accept="image/jpeg,image/png,image/webp"><div class="dropzone-title">Upload Photo to Strip EXIF &amp; GPS</div><div class="dropzone-subtitle">100% private clean image re-encoding</div></div></div>
        <div class="workspace-col"><div class="result-box"><div class="result-header"><span class="result-title">Clean Metadata-Free Image</span></div><div id="rmi-info" style="margin-bottom:1rem; color:var(--text-muted);">Upload an image to remove camera, date, and GPS tags.</div><button type="button" class="btn btn-primary" id="rmi-dl" style="width:100%;" disabled>⬇ Download Clean Photo</button></div></div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('rmi-file'), cleanUrl = '', fname = 'clean-photo.jpg';
        document.getElementById('rmi-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e) {
          if (!e.target.files.length) return;
          var f = e.target.files[0]; fname = 'clean-' + f.name;
          var r = new FileReader(); r.onload = function(ev) {
            var im = new Image(); im.onload = function() {
              var c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
              c.getContext('2d').drawImage(im, 0, 0);
              var mime = f.type === 'image/png' ? 'image/png' : 'image/jpeg';
              cleanUrl = c.toDataURL(mime, 0.98);
              document.getElementById('rmi-info').innerHTML = '<strong>EXIF, GPS &amp; Camera Tags Stripped!</strong><br>Dimensions: ' + c.width + ' × ' + c.height + ' px';
              document.getElementById('rmi-dl').disabled = false;
            }; im.src = ev.target.result;
          }; r.readAsDataURL(f);
        });
        document.getElementById('rmi-dl').addEventListener('click', function(){ var a = document.createElement('a'); a.download = fname; a.href = cleanUrl; a.click(); });
      })();
    `
  },

  // 23. Halftone Generator
  "halftone-generator": makeRetroFilterTool({
    prefix: 'ht', title: 'Halftone Dot Generator', sliderLabel: 'Dot Grid Size (px)', min: 6, max: 28, defVal: 12,
    extraControls: `<div class="form-group"><label class="form-label">Mode</label><select class="form-control" id="ht-mode" data-ht-ctrl="1"><option value="mono">Classic Black &amp; White</option><option value="color">Color Pop Halftone</option></select></div>`,
    renderBody: `
      var sc = document.createElement('canvas'); sc.width = w; sc.height = h;
      var sctx = sc.getContext('2d'); sctx.drawImage(srcImg, 0, 0, w, h);
      var d = sctx.getImageData(0, 0, w, h).data;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
      var step = val, mode = document.getElementById('ht-mode').value;
      for (var y = 0; y < h; y += step) {
        for (var x = 0; x < w; x += step) {
          var i = (Math.min(h-1, y + Math.floor(step/2)) * w + Math.min(w-1, x + Math.floor(step/2))) * 4;
          var r = d[i], g = d[i+1], b = d[i+2];
          var lum = (0.299*r + 0.587*g + 0.114*b) / 255;
          var rad = (1 - lum) * (step * 0.52);
          if (rad > 0.5) {
            ctx.fillStyle = mode === 'color' ? ('rgb('+r+','+g+','+b+')') : '#111827';
            ctx.beginPath(); ctx.arc(x + step/2, y + step/2, rad, 0, Math.PI*2); ctx.fill();
          }
        }
      }
    `
  }),

  // 24. Image Dithering
  "image-dithering": makeRetroFilterTool({
    prefix: 'dith', title: 'Retro Image Dithering', sliderLabel: 'Contrast Boost (%)', min: 80, max: 160, defVal: 110,
    extraControls: `<div class="form-group"><label class="form-label">Palette</label><select class="form-control" id="dith-pal" data-dith-ctrl="1"><option value="bw">1-Bit Black &amp; White (Atkinson/FS)</option><option value="gb">GameBoy Green 4-Shade</option></select></div>`,
    renderBody: `
      var maxD = 640, scRatio = Math.min(1, maxD / Math.max(w, h));
      w = Math.round(w * scRatio); h = Math.round(h * scRatio);
      canvas.width = w; canvas.height = h;
      ctx.filter = 'contrast(' + (val/100) + ')';
      ctx.drawImage(srcImg, 0, 0, w, h);
      ctx.filter = 'none';
      var imgD = ctx.getImageData(0, 0, w, h), d = imgD.data;
      var lum = new Float32Array(w * h);
      for (var i = 0; i < w*h; i++) lum[i] = 0.299*d[i*4] + 0.587*d[i*4+1] + 0.114*d[i*4+2];
      var gb = [[15,56,15],[48,98,48],[139,172,15],[155,188,15]];
      var isGb = document.getElementById('dith-pal').value === 'gb';
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          var idx = y * w + x, oldP = lum[idx], newP;
          if (isGb) {
            var q = Math.max(0, Math.min(3, Math.round(oldP / 85)));
            newP = q * 85;
            var col = gb[q]; d[idx*4]=col[0]; d[idx*4+1]=col[1]; d[idx*4+2]=col[2];
          } else {
            newP = oldP < 128 ? 0 : 255;
            d[idx*4]=newP; d[idx*4+1]=newP; d[idx*4+2]=newP;
          }
          var err = oldP - newP;
          if (x+1 < w) lum[idx+1] += err * 7/16;
          if (y+1 < h) {
            if (x > 0) lum[idx+w-1] += err * 3/16;
            lum[idx+w] += err * 5/16;
            if (x+1 < w) lum[idx+w+1] += err * 1/16;
          }
        }
      }
      ctx.putImageData(imgD, 0, 0);
    `
  }),

  // 25. Pixel Sorting
  "pixel-sorting": makeRetroFilterTool({
    prefix: 'psort', title: 'Glitch Pixel Sorting', sliderLabel: 'Brightness Threshold', min: 20, max: 220, defVal: 95,
    renderBody: `
      var scRatio = Math.min(1, 700 / Math.max(w, h));
      w = Math.round(w * scRatio); h = Math.round(h * scRatio);
      canvas.width = w; canvas.height = h;
      ctx.drawImage(srcImg, 0, 0, w, h);
      var imgD = ctx.getImageData(0, 0, w, h), d = imgD.data;
      for (var y = 0; y < h; y++) {
        var x = 0;
        while (x < w) {
          var lum = function(px){ var k=(y*w+px)*4; return 0.299*d[k]+0.587*d[k+1]+0.114*d[k+2]; };
          while (x < w && lum(x) < val) x++;
          var start = x;
          while (x < w && lum(x) >= val) x++;
          if (x - start > 1) {
            var seg = [];
            for (var s = start; s < x; s++) { var k=(y*w+s)*4; seg.push([d[k],d[k+1],d[k+2],lum(s)]); }
            seg.sort(function(a,b){ return a[3]-b[3]; });
            for (var s2 = start; s2 < x; s2++) { var k2=(y*w+s2)*4, p=seg[s2-start]; d[k2]=p[0]; d[k2+1]=p[1]; d[k2+2]=p[2]; }
          }
        }
      }
      ctx.putImageData(imgD, 0, 0);
    `
  }),

  // 26. Image to ASCII Art
  "image-to-ascii-art": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="ita-drop"><input type="file" id="ita-file" accept="image/*"><div class="dropzone-title">Upload Photo for ASCII Art</div></div>
          <div class="form-group" style="margin-top:1rem;"><label class="form-label">Width (Columns): <span id="ita-w-v">80</span></label><input type="range" class="range-slider" id="ita-w" min="30" max="140" value="80"></div>
          <button type="button" class="btn btn-primary" id="ita-copy" style="width:100%;" disabled>Copy ASCII Text</button>
        </div>
        <div class="workspace-col"><div class="result-box"><pre id="ita-out" style="font-family:monospace; font-size:7px; line-height:7px; overflow:auto; max-height:420px; background:#0f172a; color:#f8fafc; padding:0.75rem; border-radius:8px;">Upload an image to generate ASCII art.</pre></div></div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('ita-file'), img = null, chars = '@%#*+=-:. ';
        document.getElementById('ita-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ img = new Image(); img.onload = function(){ document.getElementById('ita-copy').disabled = false; render(); }; img.src = ev.target.result; };
          r.readAsDataURL(e.target.files[0]);
        });
        function render() {
          if (!img) return;
          var cols = parseInt(document.getElementById('ita-w').value, 10);
          document.getElementById('ita-w-v').textContent = cols;
          var rows = Math.max(10, Math.round(cols * (img.naturalHeight / img.naturalWidth) * 0.5));
          var c = document.createElement('canvas'); c.width = cols; c.height = rows;
          var cx = c.getContext('2d'); cx.drawImage(img, 0, 0, cols, rows);
          var d = cx.getImageData(0, 0, cols, rows).data, txt = '';
          for (var y = 0; y < rows; y++) {
            for (var x = 0; x < cols; x++) {
              var i = (y*cols + x)*4;
              var l = (0.299*d[i] + 0.587*d[i+1] + 0.114*d[i+2]) / 255;
              txt += chars[Math.min(chars.length - 1, Math.floor(l * chars.length))];
            }
            txt += '\\n';
          }
          document.getElementById('ita-out').textContent = txt;
        }
        document.getElementById('ita-w').addEventListener('input', render);
        document.getElementById('ita-copy').addEventListener('click', function(){ copyToClipboard(document.getElementById('ita-out').textContent, this); });
      })();
    `
  },

  // 27. Video to ASCII Art
  "video-to-ascii-art": makeVideoTool({
    prefix: 'vta', accept: 'video/*', dropTitle: 'Upload Video for Live ASCII Art', dropSub: 'Plays MP4 / WebM as real-time ASCII characters',
    controlsHtml: `<div class="form-group" style="margin-top:1rem;"><label class="form-label">ASCII Width</label><input type="range" class="range-slider" id="vta-cols" min="40" max="110" value="72"></div>`,
    btnLabel: '▶ Play / Capture ASCII Frame', outTitle: 'Live Video ASCII Output',
    script: `
      (function() {
        var inp = document.getElementById('vta-file'), vid = document.getElementById('vta-video'), out = document.getElementById('vta-output'), btn = document.getElementById('vta-run');
        var chars = '@%#*+=-:. ', pre = document.createElement('pre');
        pre.style.cssText = 'font-family:monospace; font-size:7px; line-height:7px; background:#0f172a; color:#22d3ee; padding:0.75rem; border-radius:8px; overflow:auto; text-align:left;';
        document.getElementById('vta-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          vid.src = URL.createObjectURL(e.target.files[0]); vid.style.display = 'block';
          out.innerHTML = ''; out.appendChild(pre); btn.disabled = false;
          document.getElementById('vta-status').textContent = 'Ready';
        });
        function loop() {
          if (vid.paused || vid.ended) return;
          var cols = parseInt(document.getElementById('vta-cols').value, 10);
          var rows = Math.max(10, Math.round(cols * (vid.videoHeight / Math.max(1, vid.videoWidth)) * 0.5));
          var c = document.createElement('canvas'); c.width = cols; c.height = rows;
          var cx = c.getContext('2d'); cx.drawImage(vid, 0, 0, cols, rows);
          var d = cx.getImageData(0, 0, cols, rows).data, txt = '';
          for (var y = 0; y < rows; y++) {
            for (var x = 0; x < cols; x++) {
              var i = (y*cols+x)*4, l = (0.299*d[i]+0.587*d[i+1]+0.114*d[i+2])/255;
              txt += chars[Math.min(chars.length-1, Math.floor(l*chars.length))];
            }
            txt += '\\n';
          }
          pre.textContent = txt;
          requestAnimationFrame(loop);
        }
        vid.addEventListener('play', loop);
        btn.addEventListener('click', function(){ vid.paused ? vid.play() : copyToClipboard(pre.textContent, btn); });
      })();
    `
  }),

  // 28. Video to Frames
  "video-to-frames": makeVideoTool({
    prefix: 'v2f', accept: 'video/*', dropTitle: 'Upload Video to Extract Frames', dropSub: 'Extract PNG frames from MP4 / WebM in browser',
    controlsHtml: `<div class="form-group" style="margin-top:1rem;"><label class="form-label">Number of Frames to Extract</label><input type="number" class="form-control" id="v2f-count" value="6" min="1" max="24"></div>`,
    btnLabel: '🎞️ Extract PNG Frames', outTitle: 'Extracted Video Frames',
    script: `
      (function() {
        var inp = document.getElementById('v2f-file'), vid = document.getElementById('v2f-video'), out = document.getElementById('v2f-output'), btn = document.getElementById('v2f-run');
        vid.muted = true; vid.playsInline = true; vid.preload = 'auto';
        document.getElementById('v2f-drop').addEventListener('click', function(e){ if (e.target !== inp) inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          btn.disabled = true;
          document.getElementById('v2f-status').textContent = 'Loading...';
          vid.onloadeddata = function() {
            btn.disabled = false;
            document.getElementById('v2f-status').textContent = 'Ready';
          };
          vid.src = URL.createObjectURL(e.target.files[0]); vid.style.display = 'block';
        });
        function seekFrame(t, cb) {
          if (Math.abs(vid.currentTime - t) < 0.02 && vid.readyState >= 2) { cb(); return; }
          var done = false;
          function fin() { if (done) return; done = true; vid.removeEventListener('seeked', fin); cb(); }
          vid.addEventListener('seeked', fin);
          vid.currentTime = t;
          setTimeout(fin, 1200);
        }
        btn.addEventListener('click', function(){
          if (vid.readyState < 2) return;
          var n = Math.max(1, Math.min(24, parseInt(document.getElementById('v2f-count').value, 10) || 6));
          var dur = (vid.duration && isFinite(vid.duration)) ? vid.duration : 1;
          out.innerHTML = ''; out.style.display = 'grid'; out.style.gridTemplateColumns = 'repeat(auto-fill, minmax(140px, 1fr))'; out.style.gap = '0.5rem';
          btn.disabled = true;
          var idx = 0;
          function grab() {
            if (idx >= n) { btn.disabled = false; document.getElementById('v2f-status').textContent = n + ' Frames'; return; }
            var t = n === 1 ? 0 : Math.min(Math.max(0, dur - 0.05), (dur * idx) / n);
            seekFrame(t, function() {
              var c = document.createElement('canvas'); c.width = vid.videoWidth || 640; c.height = vid.videoHeight || 360;
              c.getContext('2d').drawImage(vid, 0, 0, c.width, c.height);
              var url = c.toDataURL('image/png');
              var wrap = document.createElement('a'); wrap.href = url; wrap.download = 'frame-' + (idx+1) + '.png';
              wrap.innerHTML = '<img src="' + url + '" style="width:100%;border-radius:6px;border:1px solid var(--border-color);">';
              out.appendChild(wrap);
              idx++; grab();
            });
          }
          grab();
        });
      })();
    `
  }),

  // 29. Video to Live Photo
  "video-to-live-photo": makeVideoTool({
    prefix: 'v2lp', accept: 'video/*', dropTitle: 'Upload Video for Live Photo Bundle', dropSub: 'Creates Keyframe Still (JPG) + Loop Clip (WebM/MP4)',
    controlsHtml: `<div class="form-group" style="margin-top:1rem;"><label class="form-label">Keyframe Time (sec)</label><input type="number" class="form-control" id="v2lp-sec" value="0" min="0" step="0.5"></div>`,
    btnLabel: '📸 Generate Live Photo Pair', outTitle: 'Live Photo Keyframe + Motion',
    script: `
      (function() {
        var inp = document.getElementById('v2lp-file'), vid = document.getElementById('v2lp-video'), out = document.getElementById('v2lp-output'), btn = document.getElementById('v2lp-run'), curFile = null;
        vid.muted = true; vid.playsInline = true; vid.preload = 'auto';
        document.getElementById('v2lp-drop').addEventListener('click', function(e){ if (e.target !== inp) inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          curFile = e.target.files[0]; btn.disabled = true;
          vid.onloadeddata = function() { btn.disabled = false; document.getElementById('v2lp-status').textContent = 'Loaded'; };
          vid.src = URL.createObjectURL(curFile); vid.style.display = 'block';
        });
        btn.addEventListener('click', function(){
          if (!curFile || vid.readyState < 2) return;
          var dur = (vid.duration && isFinite(vid.duration)) ? vid.duration : 0;
          var targetT = Math.max(0, Math.min(dur, parseFloat(document.getElementById('v2lp-sec').value) || 0));
          function capture() {
            var c = document.createElement('canvas'); c.width = vid.videoWidth || 640; c.height = vid.videoHeight || 360;
            c.getContext('2d').drawImage(vid, 0, 0, c.width, c.height);
            var jpgUrl = c.toDataURL('image/jpeg', 0.96);
            var vUrl = URL.createObjectURL(curFile);
            var ext = (curFile.name && curFile.name.split('.').pop()) || 'mp4';
            out.innerHTML = '<img src="'+jpgUrl+'" style="max-height:180px;border-radius:8px;margin:0 auto 0.75rem;"><div style="display:flex;gap:0.5rem;"><a class="btn btn-primary" style="flex:1;" href="'+jpgUrl+'" download="live-photo-still.jpg">Download Still JPG</a><a class="btn btn-secondary" style="flex:1;" href="'+vUrl+'" download="live-photo-motion.'+ext+'">Download Motion Clip</a></div>';
            document.getElementById('v2lp-status').textContent = 'Ready';
          }
          if (Math.abs(vid.currentTime - targetT) < 0.02) { capture(); return; }
          var done = false;
          function fin() { if (done) return; done = true; vid.removeEventListener('seeked', fin); capture(); }
          vid.addEventListener('seeked', fin);
          vid.currentTime = targetT;
          setTimeout(fin, 1000);
        });
      })();
    `
  }),

  // 30. Video to Motion Photo
  "video-to-motion-photo": makeVideoTool({
    prefix: 'v2mp', accept: 'video/*', dropTitle: 'Upload Video for Motion Photo', dropSub: 'Extracts crisp cover image + motion loop',
    controlsHtml: ``, btnLabel: '✨ Create Motion Photo Output', outTitle: 'Motion Photo Preview',
    script: `
      (function() {
        var inp = document.getElementById('v2mp-file'), vid = document.getElementById('v2mp-video'), out = document.getElementById('v2mp-output'), btn = document.getElementById('v2mp-run'), curFile = null;
        vid.muted = true; vid.playsInline = true; vid.preload = 'auto';
        document.getElementById('v2mp-drop').addEventListener('click', function(e){ if (e.target !== inp) inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          curFile = e.target.files[0]; btn.disabled = true;
          vid.onloadeddata = function() { btn.disabled = false; document.getElementById('v2mp-status').textContent = 'Loaded'; };
          vid.src = URL.createObjectURL(curFile); vid.style.display = 'block';
        });
        btn.addEventListener('click', function(){
          if (vid.readyState < 2) return;
          var c = document.createElement('canvas'); c.width = vid.videoWidth || 640; c.height = vid.videoHeight || 360;
          c.getContext('2d').drawImage(vid, 0, 0, c.width, c.height);
          var still = c.toDataURL('image/jpeg', 0.96);
          out.innerHTML = '<img src="'+still+'" style="max-height:180px;border-radius:8px;margin:0 auto 0.75rem;"><a class="btn btn-primary" style="display:block;" href="'+still+'" download="motion-photo-cover.jpg">Download Motion Still JPG</a>';
          document.getElementById('v2mp-status').textContent = 'Done';
        });
      })();
    `
  }),

  // 31. Live Photo to Video
  "live-photo-to-video": makeVideoTool({
    prefix: 'lp2v', accept: 'video/*', dropTitle: 'Upload Live Photo Video (.MOV / .MP4)', dropSub: 'Re-encode & loop Live Photo into standard WebM video',
    controlsHtml: `<div class="form-group" style="margin-top:1rem;"><label class="form-label">Loop Repeats</label><select class="form-control" id="lp2v-loops"><option value="1">1x Play</option><option value="2">2x Loop</option><option value="3">3x Loop</option></select></div>`,
    btnLabel: '🎬 Export Video Clip', outTitle: 'Converted Video',
    script: `
      (function() {
        var inp = document.getElementById('lp2v-file'), vid = document.getElementById('lp2v-video'), out = document.getElementById('lp2v-output'), btn = document.getElementById('lp2v-run'), curFile = null;
        vid.muted = true; vid.playsInline = true; vid.preload = 'auto';
        document.getElementById('lp2v-drop').addEventListener('click', function(e){ if (e.target !== inp) inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          curFile = e.target.files[0]; btn.disabled = true;
          vid.onloadeddata = function() { btn.disabled = false; document.getElementById('lp2v-status').textContent = 'Loaded'; };
          vid.src = URL.createObjectURL(curFile); vid.style.display = 'block';
        });
        btn.addEventListener('click', function(){
          if (!curFile || vid.readyState < 2) return;
          var loops = parseInt(document.getElementById('lp2v-loops').value, 10) || 1;
          var c = document.createElement('canvas');
          c.width = vid.videoWidth || 640; c.height = vid.videoHeight || 360;
          if (!c.captureStream || typeof MediaRecorder === 'undefined') {
            var urlFallback = URL.createObjectURL(curFile);
            out.innerHTML = '<a class="btn btn-primary" href="'+urlFallback+'" download="live-photo-video.mp4">⬇ Download Playable Video</a>';
            document.getElementById('lp2v-status').textContent = 'Ready';
            return;
          }
          var cx = c.getContext('2d');
          var stream = c.captureStream(30);
          var mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
          var rec = new MediaRecorder(stream, { mimeType: mime });
          var chunks = [], remLoops = loops, rafId = 0;
          rec.ondataavailable = function(e){ if (e.data && e.data.size) chunks.push(e.data); };
          rec.onstop = function(){
            cancelAnimationFrame(rafId);
            btn.disabled = false;
            var blob = new Blob(chunks, { type: 'video/webm' });
            var url = URL.createObjectURL(blob);
            out.innerHTML = '<video controls autoplay loop muted playsinline src="'+url+'" style="width:100%;max-height:240px;border-radius:8px;margin-bottom:0.75rem;"></video><a class="btn btn-primary" style="display:block;" href="'+url+'" download="live-photo-' + loops + 'x.webm">⬇ Download Looping WebM ('+(blob.size/1024).toFixed(1)+' KB)</a>';
            document.getElementById('lp2v-status').textContent = 'Ready';
          };
          function drawLoop() {
            cx.drawImage(vid, 0, 0, c.width, c.height);
            if (rec.state === 'recording') rafId = requestAnimationFrame(drawLoop);
          }
          vid.onended = function() {
            remLoops--;
            if (remLoops > 0) { vid.currentTime = 0; vid.play(); }
            else { rec.stop(); }
          };
          btn.disabled = true;
          document.getElementById('lp2v-status').textContent = 'Encoding ' + loops + 'x...';
          vid.currentTime = 0;
          rec.start();
          drawLoop();
          vid.play();
        });
      })();
    `
  }),

  // 32. Live Photo to GIF (Real binary Animated GIF Encoder in pure JS!)
  "live-photo-to-gif": makeVideoTool({
    prefix: 'lp2g', accept: 'video/*', dropTitle: 'Upload Live Photo / Short Video', dropSub: 'Encodes a real animated .GIF directly in browser',
    controlsHtml: `<div class="form-row" style="margin-top:1rem;"><div class="form-group"><label class="form-label">Width (px)</label><input type="number" class="form-control" id="lp2g-w" value="320" min="120" max="600"></div><div class="form-group"><label class="form-label">Frames</label><input type="number" class="form-control" id="lp2g-frames" value="10" min="3" max="24"></div></div>`,
    btnLabel: '🎞️ Convert to Animated GIF', outTitle: 'Animated GIF Output',
    script: `
      (function() {
        var inp = document.getElementById('lp2g-file'), vid = document.getElementById('lp2g-video'), out = document.getElementById('lp2g-output'), btn = document.getElementById('lp2g-run');
        vid.muted = true; vid.playsInline = true; vid.preload = 'auto';
        document.getElementById('lp2g-drop').addEventListener('click', function(e){ if (e.target !== inp) inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          btn.disabled = true;
          vid.onloadeddata = function() { btn.disabled = false; document.getElementById('lp2g-status').textContent = 'Loaded'; };
          vid.src = URL.createObjectURL(e.target.files[0]); vid.style.display = 'block';
        });
        // Minimal 6x6x6 Web-safe 216-color LZW GIF89a Encoder
        function encodeGif(frames, w, h, delayCs) {
          var bytes = [];
          function wStr(s){ for(var i=0;i<s.length;i++) bytes.push(s.charCodeAt(i)); }
          function w16(v){ bytes.push(v & 255, (v >> 8) & 255); }
          wStr('GIF89a'); w16(w); w16(h); bytes.push(0xF7, 0, 0);
          var pal = [];
          for (var r=0;r<6;r++) for (var g=0;g<6;g++) for (var b=0;b<6;b++) pal.push(r*51,g*51,b*51);
          while (pal.length < 256*3) pal.push(0);
          for (var p=0;p<pal.length;p++) bytes.push(pal[p]);
          bytes.push(0x21, 0xFF, 11); wStr('NETSCAPE2.0'); bytes.push(3, 1, 0, 0, 0);
          frames.forEach(function(rgba) {
            bytes.push(0x21, 0xF9, 4, 0); w16(delayCs); bytes.push(0, 0);
            bytes.push(0x2C); w16(0); w16(0); w16(w); w16(h); bytes.push(0);
            bytes.push(8); // LZW min code size 8
            var idxArr = new Uint8Array(w*h);
            for (var i=0;i<w*h;i++) {
              var ri = Math.round(rgba[i*4]/51), gi = Math.round(rgba[i*4+1]/51), bi = Math.round(rgba[i*4+2]/51);
              idxArr[i] = ri*36 + gi*6 + bi;
            }
            var bits = 0, bitBuf = 0, sub = [];
            function emit(code) {
              bitBuf |= (code << bits); bits += 9;
              while (bits >= 8) {
                sub.push(bitBuf & 255); bitBuf >>= 8; bits -= 8;
                if (sub.length === 250) { bytes.push(250); for(var k=0;k<250;k++) bytes.push(sub[k]); sub = []; }
              }
            }
            emit(256);
            for (var q=0;q<idxArr.length;q++) {
              emit(idxArr[q]);
              if (q % 120 === 119) emit(256);
            }
            emit(257);
            if (bits > 0) sub.push(bitBuf & 255);
            if (sub.length) { bytes.push(sub.length); for(var k2=0;k2<sub.length;k2++) bytes.push(sub[k2]); }
            bytes.push(0);
          });
          bytes.push(0x3B);
          return new Blob([new Uint8Array(bytes)], { type: 'image/gif' });
        }
        function seekFrame(t, cb) {
          if (Math.abs(vid.currentTime - t) < 0.02 && vid.readyState >= 2) { cb(); return; }
          var done = false;
          function fin() { if (done) return; done = true; vid.removeEventListener('seeked', fin); cb(); }
          vid.addEventListener('seeked', fin);
          vid.currentTime = t;
          setTimeout(fin, 1200);
        }
        btn.addEventListener('click', function() {
          if (vid.readyState < 2) return;
          var tw = Math.max(120, Math.min(600, parseInt(document.getElementById('lp2g-w').value, 10) || 320));
          var th = Math.max(60, Math.round(tw * ((vid.videoHeight || 240) / Math.max(1, vid.videoWidth || 320))));
          var n = Math.max(3, Math.min(24, parseInt(document.getElementById('lp2g-frames').value, 10) || 10));
          var dur = (vid.duration && isFinite(vid.duration)) ? vid.duration : 1, captured = [], idx = 0;
          var c = document.createElement('canvas'); c.width = tw; c.height = th;
          var cx = c.getContext('2d');
          btn.disabled = true;
          document.getElementById('lp2g-status').textContent = 'Encoding...';
          function next() {
            if (idx >= n) {
              btn.disabled = false;
              var blob = encodeGif(captured, tw, th, 10);
              var url = URL.createObjectURL(blob);
              out.innerHTML = '<img src="'+url+'" style="max-width:100%;border-radius:8px;margin-bottom:0.75rem;"><a class="btn btn-primary" style="display:block;" href="'+url+'" download="smarthub-live.gif">⬇ Download Animated GIF ('+(blob.size/1024).toFixed(1)+' KB)</a>';
              document.getElementById('lp2g-status').textContent = 'Ready';
              return;
            }
            var t = Math.min(Math.max(0, dur - 0.05), (dur * idx) / n);
            seekFrame(t, function() { cx.drawImage(vid, 0, 0, tw, th); captured.push(cx.getImageData(0,0,tw,th).data); idx++; next(); });
          }
          next();
        });
      })();
    `
  }),

  // 33. Motion Photo to Video (Real Android Motion Photo MP4 Binary Extractor)
  "motion-photo-to-video": makeVideoTool({
    prefix: 'mp2v', accept: 'image/jpeg,image/*', dropTitle: 'Upload Android Motion Photo (.JPG)', dropSub: 'Extracts the hidden embedded MP4 video stream directly in browser',
    controlsHtml: ``, btnLabel: '🔍 Extract Embedded MP4 Video', outTitle: 'Extracted Video',
    script: `
      (function() {
        var inp = document.getElementById('mp2v-file'), out = document.getElementById('mp2v-output'), btn = document.getElementById('mp2v-run'), fileData = null;
        document.getElementById('mp2v-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ fileData = new Uint8Array(ev.target.result); btn.disabled = false; document.getElementById('mp2v-status').textContent = 'Loaded'; };
          r.readAsArrayBuffer(e.target.files[0]);
        });
        btn.addEventListener('click', function(){
          if (!fileData) return;
          var mp4Start = -1;
          for (var i = 0; i < fileData.length - 8; i++) {
            if (fileData[i+4] === 0x66 && fileData[i+5] === 0x74 && fileData[i+6] === 0x79 && fileData[i+7] === 0x70) { mp4Start = i; break; }
          }
          if (mp4Start === -1) {
            out.innerHTML = '<p style="color:var(--danger);">No embedded MP4 stream found in this JPG. Make sure it is a Google/Samsung Motion Photo JPG.</p>';
            return;
          }
          var blob = new Blob([fileData.slice(mp4Start)], { type: 'video/mp4' });
          var url = URL.createObjectURL(blob);
          out.innerHTML = '<video controls autoplay loop muted playsinline src="'+url+'" style="width:100%;max-height:280px;border-radius:8px;margin-bottom:0.75rem;"></video><a class="btn btn-primary" style="display:block;" href="'+url+'" download="motion-photo-video.mp4">⬇ Download Extracted MP4 ('+(blob.size/1024).toFixed(1)+' KB)</a>';
          document.getElementById('mp2v-status').textContent = 'Extracted';
        });
      })();
    `
  })
};
