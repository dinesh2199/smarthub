/**
 * Shared reusable workspace factory helpers for SmartHub tools
 */
function makeRetroFilterTool(opts) {
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="${opts.prefix}-drop">
            <input type="file" id="${opts.prefix}-file" accept="image/jpeg,image/png,image/webp">
            <div class="dropzone-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>
            <div class="dropzone-title">Upload Photo for ${opts.title}</div>
            <div class="dropzone-subtitle">Supports JPG, PNG, WEBP • Instant Browser Processing</div>
          </div>
          <div class="form-group" style="margin-top:1.25rem;">
            <div class="range-header"><label class="form-label">${opts.sliderLabel}</label><strong id="${opts.prefix}-val">${opts.defVal}</strong></div>
            <input type="range" class="range-slider" id="${opts.prefix}-slider" min="${opts.min}" max="${opts.max}" value="${opts.defVal}">
          </div>
          ${opts.extraControls || ''}
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-secondary" id="${opts.prefix}-demo" style="flex:1;">✨ Demo Photo</button>
            <button type="button" class="btn btn-primary" id="${opts.prefix}-dl" style="flex:1;" disabled>⬇ Download PNG</button>
          </div>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;">
            <div class="result-header"><span class="result-title">${opts.title} Preview</span><span class="badge badge-primary" id="${opts.prefix}-badge">Ready</span></div>
            <canvas id="${opts.prefix}-canvas" style="max-width:100%; max-height:480px; border-radius:8px; border:1px solid var(--border-color); display:none; margin:0 auto;"></canvas>
            <div id="${opts.prefix}-ph" style="padding:3rem 1rem; color:var(--text-muted);">Upload a photo or click Demo Photo to apply ${opts.title}.</div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.prefix}';
        var fileEl = document.getElementById(p + '-file');
        var drop = document.getElementById(p + '-drop');
        var slider = document.getElementById(p + '-slider');
        var valEl = document.getElementById(p + '-val');
        var canvas = document.getElementById(p + '-canvas');
        var ctx = canvas.getContext('2d');
        var ph = document.getElementById(p + '-ph');
        var dlBtn = document.getElementById(p + '-dl');
        var srcImg = null;

        drop.addEventListener('click', function() { fileEl.click(); });
        fileEl.addEventListener('change', function(e) {
          if (e.target.files.length) {
            var r = new FileReader();
            r.onload = function(ev) { loadSrc(ev.target.result); };
            r.readAsDataURL(e.target.files[0]);
          }
        });

        document.getElementById(p + '-demo').addEventListener('click', function() {
          var c = document.createElement('canvas'); c.width = 900; c.height = 600;
          var x = c.getContext('2d');
          var g = x.createLinearGradient(0, 0, 900, 600);
          g.addColorStop(0, '#1d4ed8'); g.addColorStop(0.5, '#ec4899'); g.addColorStop(1, '#f59e0b');
          x.fillStyle = g; x.fillRect(0, 0, 900, 600);
          x.fillStyle = '#fef08a'; x.beginPath(); x.arc(620, 200, 90, 0, Math.PI * 2); x.fill();
          x.fillStyle = '#312e81'; x.beginPath(); x.moveTo(0, 450); x.lineTo(250, 260); x.lineTo(520, 400); x.lineTo(750, 230); x.lineTo(900, 380); x.lineTo(900, 600); x.lineTo(0, 600); x.fill();
          loadSrc(c.toDataURL('image/png'));
        });

        function loadSrc(url) {
          var img = new Image();
          img.onload = function() {
            srcImg = img;
            canvas.style.display = 'block';
            ph.style.display = 'none';
            dlBtn.disabled = false;
            render();
          };
          img.src = url;
        }

        function render() {
          if (!srcImg) return;
          var val = parseInt(slider.value, 10);
          valEl.textContent = val;
          var maxW = 1200;
          var scale = Math.min(1, maxW / Math.max(srcImg.naturalWidth, srcImg.naturalHeight));
          var w = Math.round(srcImg.naturalWidth * scale);
          var h = Math.round(srcImg.naturalHeight * scale);
          canvas.width = w; canvas.height = h;
          ${opts.renderBody}
        }

        slider.addEventListener('input', render);
        document.querySelectorAll('[data-' + p + '-ctrl]').forEach(function(el) {
          el.addEventListener('input', render);
          el.addEventListener('change', render);
        });
        dlBtn.addEventListener('click', function() {
          var a = document.createElement('a');
          a.download = 'smarthub-' + p + '.png';
          a.href = canvas.toDataURL('image/png');
          a.click();
          showToast('Image downloaded! 🎉', 'success');
        });
      })();
    `
  };
}

module.exports = { makeRetroFilterTool };
