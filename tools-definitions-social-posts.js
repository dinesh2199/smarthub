/**
 * Workspace definitions & client-side scripts for Social Posts, Stories, Profiles & Media Utilities (37 tools)
 */

function makeSocialMockupTool(opts) {
  const aspectW = opts.w || 720;
  const aspectH = opts.h || 840;
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Display Name</label><input type="text" class="form-control" id="${opts.p}-name" value="${opts.defName || 'SmartHub Official'}"></div>
            <div class="form-group"><label class="form-label">Handle / Username</label><input type="text" class="form-control" id="${opts.p}-handle" value="${opts.defHandle || '@smarthub.tools'}"></div>
          </div>
          <div class="form-group"><label class="form-label">${opts.bodyLabel || 'Post Caption / Content'}</label><textarea class="form-control" id="${opts.p}-body" rows="3">${opts.defBody || 'Creating awesome content with free browser tools! ✨🚀 #SmartHub #Design'}</textarea></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Metric 1 (${opts.m1 || 'Likes'})</label><input type="text" class="form-control" id="${opts.p}-m1" value="${opts.defM1 || '12.4K'}"></div>
            <div class="form-group"><label class="form-label">Metric 2 (${opts.m2 || 'Comments'})</label><input type="text" class="form-control" id="${opts.p}-m2" value="${opts.defM2 || '482'}"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Upload Avatar (Optional)</label><input type="file" class="form-control" id="${opts.p}-avatar" accept="image/*"></div>
            <div class="form-group"><label class="form-label">Upload Media Photo (Optional)</label><input type="file" class="form-control" id="${opts.p}-media" accept="image/*"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Theme</label><select class="form-control" id="${opts.p}-theme"><option value="light">Light Mode</option><option value="dark">Dark Mode</option></select></div>
            <div class="form-group" style="display:flex;align-items:flex-end;"><label style="display:flex;align-items:center;gap:0.45rem;padding-bottom:0.6rem;cursor:pointer;"><input type="checkbox" id="${opts.p}-verified" checked> Verified Badge ✓</label></div>
          </div>
          <button type="button" class="btn btn-primary" id="${opts.p}-dl" style="width:100%;">⬇ Download HD Mockup PNG</button>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;">
            <div class="result-header"><span class="result-title">${opts.title} Preview</span><span class="badge badge-primary">${opts.platform}</span></div>
            <canvas id="${opts.p}-canvas" width="${aspectW}" height="${aspectH}" style="max-width:100%; max-height:540px; width:auto; border-radius:12px; box-shadow:var(--shadow-md); margin:0 auto;"></canvas>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.p}', accent = '${opts.accent || '#2563eb'}', layout = '${opts.layout || 'post'}', plat = '${opts.platform}';
        var canvas = document.getElementById(p + '-canvas'), ctx = canvas.getContext('2d');
        var avImg = null, medImg = null;
        function loadImg(el, cb) {
          el.addEventListener('change', function(e) {
            if (!e.target.files.length) return;
            var r = new FileReader(); r.onload = function(ev) { var im = new Image(); im.onload = function(){ cb(im); draw(); }; im.src = ev.target.result; };
            r.readAsDataURL(e.target.files[0]);
          });
        }
        loadImg(document.getElementById(p + '-avatar'), function(i){ avImg = i; });
        loadImg(document.getElementById(p + '-media'), function(i){ medImg = i; });

        function wrapText(txt, x, y, maxW, lh) {
          var words = (txt || '').split(' '), line = '', cy = y;
          words.forEach(function(w) {
            var test = line + (line ? ' ' : '') + w;
            if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, cy); cy += lh; line = w; }
            else line = test;
          });
          if (line) { ctx.fillText(line, x, cy); cy += lh; }
          return cy;
        }

        function draw() {
          var w = canvas.width, h = canvas.height;
          var dark = document.getElementById(p + '-theme').value === 'dark';
          var name = document.getElementById(p + '-name').value || 'User';
          var handle = document.getElementById(p + '-handle').value || '@user';
          var body = document.getElementById(p + '-body').value || '';
          var m1 = document.getElementById(p + '-m1').value || '0';
          var m2 = document.getElementById(p + '-m2').value || '0';
          var ver = document.getElementById(p + '-verified').checked;

          if (layout === 'story' || layout === 'reel') {
            var g = ctx.createLinearGradient(0, 0, w, h);
            g.addColorStop(0, '#0f172a'); g.addColorStop(0.5, accent); g.addColorStop(1, '#1e1b4b');
            ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
            if (medImg) ctx.drawImage(medImg, 0, 0, w, h);
            var ov = ctx.createLinearGradient(0, 0, 0, h);
            ov.addColorStop(0, 'rgba(0,0,0,0.55)'); ov.addColorStop(0.3, 'rgba(0,0,0,0)'); ov.addColorStop(1, 'rgba(0,0,0,0.75)');
            ctx.fillStyle = ov; ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(24, 22, w-48, 5);
            ctx.fillStyle = '#ffffff'; ctx.fillRect(24, 22, (w-48)*0.65, 5);
            ctx.save(); ctx.beginPath(); ctx.arc(58, 72, 24, 0, Math.PI*2); ctx.clip();
            if (avImg) ctx.drawImage(avImg, 34, 48, 48, 48); else { ctx.fillStyle = accent; ctx.fillRect(34, 48, 48, 48); }
            ctx.restore();
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 20px sans-serif'; ctx.fillText(handle + (ver ? ' ✓' : ''), 96, 78);
            ctx.font = 'bold 24px sans-serif';
            wrapText(body, 32, h - 135, w - 90, 32);
            ctx.font = 'bold 18px sans-serif'; ctx.fillText('❤️ ' + m1 + '    💬 ' + m2 + '    ➤ Share', 32, h - 36);
            return;
          }

          ctx.fillStyle = dark ? '#0f172a' : '#ffffff';
          ctx.fillRect(0, 0, w, h);

          // Top Brand Strip
          ctx.fillStyle = accent; ctx.fillRect(0, 0, w, 10);

          // Avatar + Name
          ctx.save(); ctx.beginPath(); ctx.arc(64, 68, 30, 0, Math.PI*2); ctx.clip();
          if (avImg) ctx.drawImage(avImg, 34, 38, 60, 60);
          else { ctx.fillStyle = accent; ctx.fillRect(34, 38, 60, 60); ctx.fillStyle = '#fff'; ctx.font = 'bold 24px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(name.charAt(0).toUpperCase(), 64, 76); }
          ctx.restore();

          ctx.textAlign = 'left';
          ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
          ctx.font = 'bold 22px sans-serif';
          ctx.fillText(name + (ver ? ' ✓' : ''), 110, 62);
          ctx.fillStyle = dark ? '#94a3b8' : '#64748b';
          ctx.font = '16px sans-serif';
          ctx.fillText(handle + ' • ' + plat, 110, 86);

          var nextY = 132;
          if (layout === 'post' || layout === 'video' || layout === 'profile') {
            var mh = Math.min(380, h - 290);
            var mg = ctx.createLinearGradient(32, nextY, w - 32, nextY + mh);
            mg.addColorStop(0, accent); mg.addColorStop(1, '#7c3aed');
            ctx.fillStyle = mg; ctx.fillRect(32, nextY, w - 64, mh);
            if (medImg) ctx.drawImage(medImg, 32, nextY, w - 64, mh);
            else {
              ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.font = 'bold 28px sans-serif'; ctx.textAlign = 'center';
              ctx.fillText(plat + ' Preview', w/2, nextY + mh/2);
              ctx.textAlign = 'left';
            }
            nextY += mh + 32;
          }

          ctx.fillStyle = dark ? '#e2e8f0' : '#1e293b';
          ctx.font = '21px sans-serif';
          nextY = wrapText(body, 34, nextY, w - 68, 30);

          ctx.strokeStyle = dark ? '#1e293b' : '#e2e8f0'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(32, h - 72); ctx.lineTo(w - 32, h - 72); ctx.stroke();
          ctx.fillStyle = dark ? '#94a3b8' : '#475569';
          ctx.font = 'bold 19px sans-serif';
          ctx.fillText('❤️ ' + m1 + '     💬 ' + m2 + '     ↗ Share', 36, h - 32);
        }

        [p+'-name', p+'-handle', p+'-body', p+'-m1', p+'-m2', p+'-theme', p+'-verified'].forEach(function(id) {
          var el = document.getElementById(id);
          if (el) { el.addEventListener('input', draw); el.addEventListener('change', draw); }
        });
        document.getElementById(p + '-dl').addEventListener('click', function() {
          var a = document.createElement('a'); a.download = 'smarthub-' + p + '.png'; a.href = canvas.toDataURL('image/png'); a.click();
        });
        draw();
      })();
    `
  };
}

module.exports = {
  // 1. Instagram Unfollowers Checker (100% Private Export Comparison)
  "instagram-unfollowers-checker": {
    extraHead: `<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>`,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="iguf-drop"><input type="file" id="iguf-zip" accept=".zip,.json"><div class="dropzone-title">Upload Instagram Data Export (.ZIP)</div><div class="dropzone-subtitle">100% private in-browser check • No password or login required</div></div>
          <div style="margin-top:1rem; padding:0.75rem; background:var(--bg-surface-alt); border-radius:8px; font-size:0.82rem; color:var(--text-muted);">
            <strong>Or paste lists manually:</strong>
            <div class="form-row" style="margin-top:0.5rem;">
              <div class="form-group"><label class="form-label">Followers (1 per line)</label><textarea class="form-control" id="iguf-followers" rows="5">alice
bob
charlie</textarea></div>
              <div class="form-group"><label class="form-label">Following (1 per line)</label><textarea class="form-control" id="iguf-following" rows="5">alice
bob
david
emma</textarea></div>
            </div>
            <button type="button" class="btn btn-primary" id="iguf-check" style="width:100%;">Compare &amp; Find Non-Followers</button>
          </div>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header"><span class="result-title">Not Following Back</span><span class="badge badge-warning" id="iguf-count">0</span></div>
            <div id="iguf-out" style="max-height:360px; overflow-y:auto; display:flex; flex-direction:column; gap:0.4rem;"></div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var drop = document.getElementById('iguf-drop'), inp = document.getElementById('iguf-zip');
        drop.addEventListener('click', function(){ inp.click(); });
        function parseIgJson(txt) {
          var out = [];
          try {
            var j = JSON.parse(txt);
            var arr = Array.isArray(j) ? j : (j.relationships_following || j.relationships_followers || []);
            arr.forEach(function(item){
              if (item.string_list_data && item.string_list_data[0] && item.string_list_data[0].value) out.push(item.string_list_data[0].value);
              else if (item.title) out.push(item.title);
            });
          } catch(e){}
          return out;
        }
        inp.addEventListener('change', async function(e) {
          if (!e.target.files.length) return;
          var zip = await JSZip.loadAsync(e.target.files[0]);
          var flw = [], flg = [];
          var keys = Object.keys(zip.files);
          for (var i = 0; i < keys.length; i++) {
            var k = keys[i];
            if (/followers_.*\\.json$/i.test(k)) flw = flw.concat(parseIgJson(await zip.files[k].async('text')));
            if (/following\\.json$/i.test(k)) flg = flg.concat(parseIgJson(await zip.files[k].async('text')));
          }
          if (flw.length) document.getElementById('iguf-followers').value = flw.join('\\n');
          if (flg.length) document.getElementById('iguf-following').value = flg.join('\\n');
          compare();
        });
        function compare() {
          var fSet = {};
          (document.getElementById('iguf-followers').value || '').split(/\\r?\\n/).forEach(function(s){ var t=s.trim().toLowerCase(); if(t) fSet[t]=true; });
          var unfollowers = (document.getElementById('iguf-following').value || '').split(/\\r?\\n/).map(function(s){return s.trim();}).filter(function(s){ return s && !fSet[s.toLowerCase()]; });
          document.getElementById('iguf-count').textContent = unfollowers.length + ' Users';
          var out = document.getElementById('iguf-out');
          out.innerHTML = unfollowers.length ? unfollowers.map(function(u){ return '<div style="padding:0.45rem 0.75rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:6px; font-weight:600;">@' + u + '</div>'; }).join('') : '<p style="color:var(--success);">Everyone you follow follows you back!</p>';
        }
        document.getElementById('iguf-check').addEventListener('click', compare);
        compare();
      })();
    `
  },

  // 2. Instagram Grid Maker (Real 3x1 / 3x2 / 3x3 Image Slicer!)
  "instagram-grid-maker": {
    extraHead: `<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>`,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="igg-drop"><input type="file" id="igg-file" accept="image/*"><div class="dropzone-title">Upload Photo to Split for IG Grid</div><div class="dropzone-subtitle">Slice into 3×1, 3×2, or 3×3 seamless Instagram tiles</div></div>
          <div class="form-group" style="margin-top:1rem;"><label class="form-label">Grid Layout</label><select class="form-control" id="igg-rows"><option value="3">3 × 3 (9 Posts)</option><option value="2">3 × 2 (6 Posts)</option><option value="1">3 × 1 (3 Posts)</option></select></div>
          <button type="button" class="btn btn-primary" id="igg-dl-zip" style="width:100%;" disabled>⬇ Download All Grid Tiles (.ZIP)</button>
        </div>
        <div class="workspace-col"><div class="result-box"><div class="result-header"><span class="result-title">Grid Preview</span></div><div id="igg-grid" style="display:grid; grid-template-columns:repeat(3, 1fr); gap:4px;"></div></div></div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('igg-file'), img = null, tiles = [];
        document.getElementById('igg-drop').addEventListener('click', function(){ inp.click(); });
        inp.addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ img = new Image(); img.onload = function(){ document.getElementById('igg-dl-zip').disabled = false; slice(); }; img.src = ev.target.result; };
          r.readAsDataURL(e.target.files[0]);
        });
        function slice() {
          if (!img) return;
          var rows = parseInt(document.getElementById('igg-rows').value, 10), cols = 3;
          var tw = Math.floor(img.naturalWidth / cols), th = Math.floor(img.naturalHeight / rows);
          var grid = document.getElementById('igg-grid'); grid.innerHTML = ''; tiles = [];
          for (var r = 0; r < rows; r++) {
            for (var c = 0; c < cols; c++) {
              var cv = document.createElement('canvas'); cv.width = tw; cv.height = th;
              cv.getContext('2d').drawImage(img, c*tw, r*th, tw, th, 0, 0, tw, th);
              var url = cv.toDataURL('image/png'); tiles.push(url);
              var a = document.createElement('a'); a.href = url; a.download = 'ig-tile-' + (r*3+c+1) + '.png';
              a.innerHTML = '<img src="' + url + '" style="width:100%; border-radius:4px;">';
              grid.appendChild(a);
            }
          }
        }
        document.getElementById('igg-rows').addEventListener('change', slice);
        document.getElementById('igg-dl-zip').addEventListener('click', async function(){
          var zip = new JSZip();
          tiles.forEach(function(u, i){ zip.file('tile-' + (i+1) + '.png', u.split(',')[1], { base64: true }); });
          var b = await zip.generateAsync({ type: 'blob' });
          var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'instagram-grid-tiles.zip'; a.click();
        });
      })();
    `
  },

  // 3. YouTube Thumbnail Grabber (Real HD i.ytimg.com Extractor!)
  "youtube-thumbnail-grabber": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Paste YouTube Video or Shorts URL</label><input type="text" class="form-control" id="ytg-url" value="https://www.youtube.com/watch?v=dQw4w9WgXcQ" placeholder="https://www.youtube.com/watch?v=..."></div>
          <button type="button" class="btn btn-primary" id="ytg-go" style="width:100%;">🔍 Grab HD Thumbnails</button>
        </div>
        <div class="workspace-col"><div class="result-box"><div class="result-header"><span class="result-title">Available Thumbnails</span></div><div id="ytg-out" style="display:flex; flex-direction:column; gap:0.75rem;"></div></div></div>
      </div>
    `,
    script: `
      (function() {
        function getVid(u) {
          var m = (u || '').match(/(?:v=|youtu\\.be\\/|shorts\\/|embed\\/)([A-Za-z0-9_-]{11})/);
          return m ? m[1] : null;
        }
        function grab() {
          var id = getVid(document.getElementById('ytg-url').value);
          var out = document.getElementById('ytg-out');
          if (!id) { out.innerHTML = '<p style="color:var(--danger);">Enter a valid YouTube link or 11-char Video ID.</p>'; return; }
          var sizes = [
            { label: 'Max Resolution HD (1280×720)', file: 'maxresdefault.jpg' },
            { label: 'SD Quality (640×480)', file: 'sddefault.jpg' },
            { label: 'High Quality (480×360)', file: 'hqdefault.jpg' }
          ];
          out.innerHTML = sizes.map(function(s){
            var url = 'https://i.ytimg.com/vi/' + id + '/' + s.file;
            return '<div><div style="font-size:0.82rem;font-weight:700;margin-bottom:0.25rem;">' + s.label + '</div><img src="' + url + '" style="width:100%;border-radius:8px;margin-bottom:0.35rem;"><a href="' + url + '" target="_blank" rel="noopener" class="btn btn-sm btn-secondary" download="yt-' + s.file + '">Open / Save ' + s.file + '</a></div>';
          }).join('');
        }
        document.getElementById('ytg-go').addEventListener('click', grab);
        grab();
      })();
    `
  },

  // 4. Vimeo Thumbnail Grabber
  "vimeo-thumbnail-grabber": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Paste Vimeo Video URL</label><input type="text" class="form-control" id="vmg-url" value="https://vimeo.com/76979871" placeholder="https://vimeo.com/12345678"></div>
          <button type="button" class="btn btn-primary" id="vmg-go" style="width:100%;">🔍 Fetch Vimeo Thumbnail</button>
        </div>
        <div class="workspace-col"><div class="result-box"><div class="result-header"><span class="result-title">Vimeo Thumbnail Preview</span></div><div id="vmg-out" style="text-align:center;color:var(--text-muted);">Click Fetch to load thumbnail via Vimeo oEmbed.</div></div></div>
      </div>
    `,
    script: `
      (function() {
        document.getElementById('vmg-go').addEventListener('click', function() {
          var u = document.getElementById('vmg-url').value.trim();
          var out = document.getElementById('vmg-out');
          out.textContent = 'Loading...';
          fetch('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent(u))
            .then(function(r){ return r.json(); })
            .then(function(d){
              if (d && d.thumbnail_url) {
                var hd = d.thumbnail_url.replace(/_\\d+x\\d+/, '_1280x720');
                out.innerHTML = '<div style="font-weight:700;margin-bottom:0.5rem;">' + (d.title || 'Vimeo Video') + '</div><img src="' + hd + '" style="width:100%;border-radius:8px;margin-bottom:0.5rem;"><a href="' + hd + '" target="_blank" rel="noopener" class="btn btn-sm btn-primary">Open Full Image</a>';
              } else { out.textContent = 'Thumbnail not found for this URL.'; }
            })
            .catch(function(){ out.textContent = 'Could not fetch Vimeo oEmbed from browser. Check URL or network.'; });
        });
      })();
    `
  },

  // 5. Open Graph Meta Generator
  "open-graph-meta-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Page Title (og:title)</label><input type="text" class="form-control" id="og-t" value="SmartHub – Free Online Tools"></div>
          <div class="form-group"><label class="form-label">Description (og:description)</label><textarea class="form-control" id="og-d" rows="3">Edit photos, convert PDFs, and calculate everything 100% free in your browser.</textarea></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Page URL (og:url)</label><input type="text" class="form-control" id="og-u" value="https://smarthub.rk-solutions.co.in"></div>
            <div class="form-group"><label class="form-label">Image URL (og:image)</label><input type="text" class="form-control" id="og-i" value="https://smarthub.rk-solutions.co.in/assets/images/icon-512.png"></div>
          </div>
          <button type="button" class="btn btn-primary" id="og-copy" style="width:100%;">Copy Meta HTML Tags</button>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header"><span class="result-title">Generated Open Graph HTML</span></div>
            <pre id="og-out" style="font-size:0.78rem; padding:0.75rem; background:var(--bg-surface-alt); border-radius:8px; overflow-x:auto;"></pre>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        function update() {
          var t = document.getElementById('og-t').value, d = document.getElementById('og-d').value, u = document.getElementById('og-u').value, im = document.getElementById('og-i').value;
          document.getElementById('og-out').textContent =
            '<meta property="og:type" content="website">\\n' +
            '<meta property="og:title" content="' + t + '">\\n' +
            '<meta property="og:description" content="' + d + '">\\n' +
            '<meta property="og:url" content="' + u + '">\\n' +
            '<meta property="og:image" content="' + im + '">\\n' +
            '<meta name="twitter:card" content="summary_large_image">';
        }
        ['og-t','og-d','og-u','og-i'].forEach(function(id){ document.getElementById(id).addEventListener('input', update); });
        document.getElementById('og-copy').addEventListener('click', function(){ copyToClipboard(document.getElementById('og-out').textContent, this); });
        update();
      })();
    `
  },

  // 6. Instagram Photo Downloader (Media Link & Caption Card Helper)
  "instagram-photo-downloader": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Instagram Post / Reel URL</label><input type="text" class="form-control" id="igdl-url" placeholder="https://www.instagram.com/p/..."></div>
          <button type="button" class="btn btn-primary" id="igdl-go" style="width:100%;">Parse Link &amp; Open Embed Preview</button>
          <p style="font-size:0.8rem; color:var(--text-muted); margin-top:0.75rem;">Note: Instagram restricts direct browser scraping via CORS. Use this helper to validate the post shortcode, inspect the public embed frame, or export your own Instagram archive media safely.</p>
        </div>
        <div class="workspace-col"><div class="result-box"><div class="result-header"><span class="result-title">Post Details</span></div><div id="igdl-out" style="color:var(--text-muted);">Paste an Instagram post URL to inspect its shortcode and public embed URL.</div></div></div>
      </div>
    `,
    script: `
      (function() {
        document.getElementById('igdl-go').addEventListener('click', function() {
          var u = document.getElementById('igdl-url').value.trim();
          var m = u.match(/instagram\\.com\\/(?:p|reel|tv)\\/([A-Za-z0-9_-]+)/);
          var out = document.getElementById('igdl-out');
          if (!m) { out.innerHTML = '<p style="color:var(--danger);">Enter a valid Instagram Post or Reel URL.</p>'; return; }
          var embed = 'https://www.instagram.com/p/' + m[1] + '/embed/';
          out.innerHTML = '<p><strong>Post Shortcode:</strong> ' + m[1] + '</p><a href="' + embed + '" target="_blank" rel="noopener" class="btn btn-primary">Open Public Embed View ↗</a>';
        });
      })();
    `
  },

  // 7..37: Social Post / Story / Reel / Comment / Profile / Notification Mockup Studios
  "instagram-post-generator": makeSocialMockupTool({ p: 'igp', title: 'Instagram Post Generator', platform: 'Instagram', accent: '#e1306c', layout: 'post', defName: 'Aarav Sharma', defHandle: '@aarav.creates' }),
  "instagram-story-generator": makeSocialMockupTool({ p: 'igs', title: 'Instagram Story Generator', platform: 'Instagram Story', accent: '#e1306c', layout: 'story', w: 600, h: 1000, defHandle: '@aarav.creates' }),
  "instagram-reel-generator": makeSocialMockupTool({ p: 'igr', title: 'Instagram Reel Generator', platform: 'Instagram Reels', accent: '#c13584', layout: 'reel', w: 600, h: 1000, defHandle: '@reels.creator', defM1: '95.2K', defM2: '1.8K' }),
  "instagram-live-generator": makeSocialMockupTool({ p: 'igl', title: 'Instagram Live Generator', platform: 'IG LIVE', accent: '#fd1d1d', layout: 'reel', w: 600, h: 1000, defHandle: '@live.host', defM1: '4.2K Watching', defM2: 'Live Chat' }),
  "instagram-notes-generator": makeSocialMockupTool({ p: 'ign', title: 'Instagram Notes Generator', platform: 'Instagram Notes', accent: '#833ab4', layout: 'text', w: 700, h: 480, defBody: 'Listening to midnight lo-fi beats 🎧✨' }),
  "instagram-comment-generator": makeSocialMockupTool({ p: 'igc', title: 'Instagram Comment Generator', platform: 'IG Comment', accent: '#e1306c', layout: 'text', w: 720, h: 440, defBody: 'This edit looks straight out of a movie! 🔥😍' }),
  "instagram-profile-generator": makeSocialMockupTool({ p: 'igpr', title: 'Instagram Profile Generator', platform: 'IG Profile', accent: '#e1306c', layout: 'profile', defM1: '24.8K Followers', defM2: '142 Posts' }),
  "instagram-filters": makeSocialMockupTool({ p: 'igfl', title: 'Instagram Filters Studio', platform: 'IG Filters', accent: '#f56040', layout: 'post', defBody: 'Clarendon • Juno • Lark • Valencia • Gingham ✨' }),
  "instagram-feed-generator": makeSocialMockupTool({ p: 'igfd', title: 'Instagram Feed Planner', platform: 'IG Feed', accent: '#833ab4', layout: 'post', defBody: 'Cohesive aesthetic grid & feed preview mockup' }),

  "tiktok-post-generator": makeSocialMockupTool({ p: 'ttp', title: 'TikTok Post Generator', platform: 'TikTok', accent: '#fe2c55', layout: 'reel', w: 600, h: 1000, defHandle: '@tiktok.star', defM1: '240K', defM2: '3.4K' }),
  "tiktok-live-generator": makeSocialMockupTool({ p: 'ttl', title: 'TikTok LIVE Generator', platform: 'TikTok LIVE', accent: '#fe2c55', layout: 'reel', w: 600, h: 1000, defHandle: '@live.creator', defM1: '18.5K Live', defM2: 'Gifts On' }),
  "tiktok-profile-generator": makeSocialMockupTool({ p: 'ttpr', title: 'TikTok Profile Generator', platform: 'TikTok Profile', accent: '#25f4ee', layout: 'profile', defM1: '1.2M Likes', defM2: '84K Followers' }),
  "tiktok-comment-generator": makeSocialMockupTool({ p: 'ttc', title: 'TikTok Comment Generator', platform: 'TikTok Comment', accent: '#fe2c55', layout: 'text', w: 720, h: 440, defBody: 'Wait for the end!! 😭🔥' }),

  "tweet-generator": makeSocialMockupTool({ p: 'twg', title: 'Tweet / X Post Generator', platform: 'X (Twitter)', accent: '#1d9bf0', layout: 'text', w: 740, h: 480, defBody: 'Just built 200+ free tools on SmartHub — 100% private and fast! 🚀' }),
  "tweet-to-image-converter": makeSocialMockupTool({ p: 't2i', title: 'Tweet to Image Converter', platform: 'X Card', accent: '#1d9bf0', layout: 'text', w: 760, h: 500, defBody: 'Good design is as little design as possible. Share clean tweet cards anywhere!' }),
  "twitter-ad-revenue-generator": makeSocialMockupTool({ p: 'twad', title: 'Twitter / X Ad Revenue Card', platform: 'X Payout', accent: '#10b981', layout: 'text', w: 720, h: 460, defName: 'Creator Payouts', defHandle: '@creator', defBody: 'Estimated Creator Ad Revenue Sharing Payout: $1,482.50 USD deposited to your account! 💰', defM1: '8.4M Impressions', defM2: 'Verified Payout' }),

  "youtube-video-page-generator": makeSocialMockupTool({ p: 'ytvp', title: 'YouTube Video Page Generator', platform: 'YouTube', accent: '#ff0000', layout: 'post', defName: 'SmartHub Tech', defHandle: '1.4M Subscribers', defM1: '85K Likes', defM2: '2.1K Comments' }),
  "youtube-shorts-generator": makeSocialMockupTool({ p: 'yts', title: 'YouTube Shorts Generator', platform: 'YT Shorts', accent: '#ff0000', layout: 'reel', w: 600, h: 1000, defHandle: '@shorts.hub', defM1: '310K', defM2: '1.9K' }),
  "youtube-channel-generator": makeSocialMockupTool({ p: 'ytch', title: 'YouTube Channel Generator', platform: 'YouTube Channel', accent: '#ff0000', layout: 'profile', defName: 'SmartHub Official', defHandle: '@smarthub', defM1: '500K Subscribers', defM2: '180 Videos' }),
  "youtube-comment-generator": makeSocialMockupTool({ p: 'ytcm', title: 'YouTube Comment Generator', platform: 'YouTube Comment', accent: '#ff0000', layout: 'text', w: 720, h: 440, defBody: 'Who else is watching this in 2026? Best tutorial on the internet! 👍' }),

  "facebook-post-generator": makeSocialMockupTool({ p: 'fbp', title: 'Facebook Post Generator', platform: 'Facebook', accent: '#1877f2', layout: 'post', defName: 'Rohan Patel', defHandle: 'Just now • 🌍' }),
  "facebook-story-generator": makeSocialMockupTool({ p: 'fbs', title: 'Facebook Story Generator', platform: 'FB Story', accent: '#1877f2', layout: 'story', w: 600, h: 1000 }),
  "facebook-comment-generator": makeSocialMockupTool({ p: 'fbc', title: 'Facebook Comment Generator', platform: 'FB Comment', accent: '#1877f2', layout: 'text', w: 720, h: 440, defBody: 'Congratulations! Wishing you all the very best 🎉👏' }),

  "linkedin-post-generator": makeSocialMockupTool({ p: 'lip', title: 'LinkedIn Post Generator', platform: 'LinkedIn', accent: '#0a66c2', layout: 'text', w: 740, h: 520, defName: 'Dinesh Rana', defHandle: 'Founder • RK Solutions', defBody: 'Thrilled to share our latest milestone! Building privacy-first browser tools for everyone. #Tech #Innovation' }),
  "threads-post-generator": makeSocialMockupTool({ p: 'thp', title: 'Threads Post Generator', platform: 'Threads', accent: '#111827', layout: 'text', w: 720, h: 480, defBody: 'Hot take: Fast client-side web apps beat bloated software every single time. 🧵✨' }),
  "bluesky-post-generator": makeSocialMockupTool({ p: 'bsp', title: 'Bluesky Post Generator', platform: 'Bluesky', accent: '#0285ff', layout: 'text', w: 720, h: 480, defHandle: '@creator.bsky.social', defBody: 'Hello Bluesky! Sharing clean sky-blue creative cards from SmartHub. 🦋' }),
  "reddit-post-generator": makeSocialMockupTool({ p: 'rdp', title: 'Reddit Post Generator', platform: 'Reddit', accent: '#ff4500', layout: 'text', w: 740, h: 500, defName: 'r/webdev', defHandle: 'u/smarthub • 2h ago', defBody: 'Showoff Saturday: Built 200+ completely free client-side tools with zero server uploads!', defM1: '4.8K Upvotes', defM2: '312 Comments' }),
  "pinterest-post-generator": makeSocialMockupTool({ p: 'pnp', title: 'Pinterest Pin Generator', platform: 'Pinterest', accent: '#e60023', layout: 'post', w: 620, h: 900, defName: 'Aesthetic Inspo', defHandle: 'Saved to Design Ideas' }),
  "twitch-chat-overlay": makeSocialMockupTool({ p: 'tco', title: 'Twitch Chat Overlay Maker', platform: 'Twitch Overlay', accent: '#9146ff', layout: 'text', w: 620, h: 680, defName: 'StreamChat Overlay', defHandle: 'OBS Transparent Style', defBody: 'PogChamp! Welcome to the stream everyone! 🔥 Purple hype train incoming!' }),
  "fake-notification-generator": makeSocialMockupTool({ p: 'fng', title: 'Fake Notification Generator', platform: 'iOS Lockscreen', accent: '#2563eb', layout: 'text', w: 720, h: 360, defName: 'Messages', defHandle: 'now', defBody: 'Hey! Your package has arrived at the front door 📦✨' }),
  "iphone-notes-app-generator": makeSocialMockupTool({ p: 'ipn', title: 'iPhone Notes App Generator', platform: 'Apple Notes', accent: '#eab308', layout: 'text', w: 680, h: 720, defName: 'Notes', defHandle: 'Today at 2:30 PM', defBody: 'Things I want to tell everyone:\\n1. Drink more water\\n2. Create more art\\n3. Stay kind always.' })
};
