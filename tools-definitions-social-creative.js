/**
 * Workspace definitions & client-side scripts for 30 Sports, Gaming, Minecraft, Emoji & Photo Craft Tools
 */

const { makeRetroFilterTool } = require('./tools-shared-helpers.js');

function makeOverlayPosterTool(opts) {
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="${opts.p}-drop"><input type="file" id="${opts.p}-file" accept="image/*"><div class="dropzone-title">Upload Photo for ${opts.title}</div></div>
          <div class="form-row" style="margin-top:1rem;">
            <div class="form-group"><label class="form-label">${opts.l1 || 'Main Text'}</label><input type="text" class="form-control" id="${opts.p}-t1" value="${opts.d1}"></div>
            <div class="form-group"><label class="form-label">${opts.l2 || 'Subtitle / Bounty'}</label><input type="text" class="form-control" id="${opts.p}-t2" value="${opts.d2}"></div>
          </div>
          <button type="button" class="btn btn-primary" id="${opts.p}-dl" style="width:100%;">⬇ Download Poster PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="${opts.p}-canvas" width="${opts.w || 680}" height="${opts.h || 820}" style="max-width:100%; max-height:520px; width:auto; border-radius:10px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.p}', mode = '${opts.mode}';
        var canvas = document.getElementById(p+'-canvas'), ctx = canvas.getContext('2d'), img = null;
        document.getElementById(p+'-drop').addEventListener('click', function(){ document.getElementById(p+'-file').click(); });
        document.getElementById(p+'-file').addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ var i=new Image(); i.onload=function(){ img=i; draw(); }; i.src=ev.target.result; };
          r.readAsDataURL(e.target.files[0]);
        });
        function draw() {
          var w = canvas.width, h = canvas.height, t1 = document.getElementById(p+'-t1').value, t2 = document.getElementById(p+'-t2').value;
          if (mode === 'gta-wasted' || mode === 'gta-passed' || mode === 'youdied') {
            ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, w, h);
            if (img) {
              ctx.save();
              ctx.filter = mode === 'gta-wasted' ? 'grayscale(90%) contrast(1.25)' : (mode === 'youdied' ? 'brightness(0.55) contrast(1.3)' : 'saturate(1.2)');
              ctx.drawImage(img, 0, 0, w, h); ctx.restore();
            }
            ctx.fillStyle = 'rgba(0,0,0,0.62)'; ctx.fillRect(0, h/2 - 68, w, 136);
            ctx.textAlign = 'center';
            ctx.fillStyle = mode === 'gta-wasted' ? '#ef4444' : (mode === 'gta-passed' ? '#facc15' : '#b91c1c');
            ctx.font = '900 58px Georgia, serif'; ctx.fillText(t1, w/2, h/2 + 8);
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 24px sans-serif'; ctx.fillText(t2, w/2, h/2 + 48);
          } else {
            ctx.fillStyle = mode === 'onepiece' ? '#e7d4a8' : (mode === 'missing' ? '#ffffff' : '#f3e5c3');
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = mode === 'missing' ? '#dc2626' : '#3e2723'; ctx.lineWidth = 8; ctx.strokeRect(20, 20, w-40, h-40);
            ctx.textAlign = 'center';
            ctx.fillStyle = mode === 'missing' ? '#dc2626' : '#2c1810';
            ctx.font = '900 56px Georgia, serif'; ctx.fillText(mode === 'missing' ? 'MISSING' : 'WANTED', w/2, 92);
            ctx.font = 'bold 22px Georgia, serif'; ctx.fillText(mode === 'onepiece' ? 'DEAD OR ALIVE' : (mode === 'missing' ? 'HAVE YOU SEEN THIS PERSON?' : 'REWARD FOR CAPTURE'), w/2, 128);
            ctx.fillStyle = '#d6c39c'; ctx.fillRect(68, 152, w - 136, 380);
            if (img) { ctx.save(); if (mode !== 'missing') ctx.filter = 'sepia(35%) contrast(1.1)'; ctx.drawImage(img, 68, 152, w-136, 380); ctx.restore(); }
            ctx.strokeStyle = '#2c1810'; ctx.lineWidth = 4; ctx.strokeRect(68, 152, w-136, 380);
            ctx.fillStyle = '#1c1917'; ctx.font = '900 40px Georgia, serif'; ctx.fillText(t1.toUpperCase(), w/2, 598);
            ctx.font = 'bold 34px Georgia, serif'; ctx.fillStyle = mode === 'missing' ? '#dc2626' : '#3e2723'; ctx.fillText(t2, w/2, 656);
            ctx.font = '15px Georgia, serif'; ctx.fillStyle = '#57534e'; ctx.fillText('SMARTHUB POSTER STUDIO', w/2, h - 42);
          }
        }
        [p+'-t1', p+'-t2'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById(p+'-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='smarthub-'+p+'.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  };
}

function makeMinecraftGridTool(opts) {
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">${opts.dimLabel}: <strong id="${opts.p}-dv">17</strong> blocks</label><input type="range" class="range-slider" id="${opts.p}-d" min="5" max="41" step="2" value="17"></div>
          ${opts.hasLayer ? `<div class="form-group"><label class="form-label">Sphere / Dome Layer Height (Y): <strong id="${opts.p}-yv">4</strong></label><input type="range" class="range-slider" id="${opts.p}-y" min="0" max="20" value="4"></div>` : ''}
          <div class="stats-grid"><div class="stat-card"><div class="stat-value" id="${opts.p}-blocks">0</div><div class="stat-label">Total Blocks on Layer</div></div></div>
          <button type="button" class="btn btn-primary" id="${opts.p}-dl" style="width:100%; margin-top:1rem;">⬇ Download Blueprint PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="${opts.p}-canvas" width="560" height="560" style="max-width:100%; background:#0f172a; border-radius:10px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.p}', mode = '${opts.mode}';
        var canvas = document.getElementById(p+'-canvas'), ctx = canvas.getContext('2d');
        var dEl = document.getElementById(p+'-d'), yEl = document.getElementById(p+'-y');
        function draw() {
          var dia = parseInt(dEl.value, 10);
          document.getElementById(p+'-dv').textContent = dia;
          var r = (dia - 1) / 2, effR = r;
          if (yEl) {
            var maxY = Math.floor(r);
            yEl.max = maxY;
            var yVal = Math.min(maxY, parseInt(yEl.value, 10) || 0);
            document.getElementById(p+'-yv').textContent = yVal;
            effR = Math.sqrt(Math.max(0, r*r - yVal*yVal));
          }
          var w = canvas.width, cell = Math.floor((w - 20) / dia), off = Math.floor((w - cell*dia)/2), count = 0;
          ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, w, w);
          for (var gy = 0; gy < dia; gy++) {
            for (var gx = 0; gx < dia; gx++) {
              var dx = gx - r, dy = gy - r, dist = Math.sqrt(dx*dx + dy*dy);
              var isEdge = Math.abs(dist - effR) <= 0.58;
              ctx.fillStyle = isEdge ? '#22c55e' : ((gx===Math.floor(r)||gy===Math.floor(r)) ? '#334155' : '#1e293b');
              if (isEdge) count++;
              ctx.fillRect(off + gx*cell + 1, off + gy*cell + 1, cell - 2, cell - 2);
            }
          }
          document.getElementById(p+'-blocks').textContent = count;
        }
        dEl.addEventListener('input', draw);
        if (yEl) yEl.addEventListener('input', draw);
        document.getElementById(p+'-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='minecraft-'+mode+'.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  };
}

function makeEmojiMixerTool(opts) {
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Base Emoji 1</label><select class="form-control" id="${opts.p}-e1"><option>😀</option><option>😎</option><option>🥳</option><option>🤖</option><option>👻</option><option>🐱</option><option>🔥</option><option>❤️</option><option>👑</option><option>🦄</option></select></div>
            <div class="form-group"><label class="form-label">Mix With Emoji 2</label><select class="form-control" id="${opts.p}-e2"><option>🔥</option><option>✨</option><option>💖</option><option>🕶️</option><option>👑</option><option>🎉</option><option>⚡</option><option>🌈</option><option>🚀</option><option>💎</option></select></div>
          </div>
          ${opts.isGame ? `<button type="button" class="btn btn-secondary" id="${opts.p}-rnd" style="width:100%; margin-bottom:0.5rem;">🎲 New Mystery Mashup Challenge</button>` : ''}
          <button type="button" class="btn btn-primary" id="${opts.p}-dl" style="width:100%;">⬇ Download Mixed Emoji PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="${opts.p}-canvas" width="420" height="420" style="max-width:100%; background:#ffffff; border-radius:16px; border:1px solid var(--border-color);"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.p}', canvas = document.getElementById(p+'-canvas'), ctx = canvas.getContext('2d');
        var e1 = document.getElementById(p+'-e1'), e2 = document.getElementById(p+'-e2');
        function draw() {
          ctx.clearRect(0, 0, 420, 420);
          var g = ctx.createRadialGradient(210, 210, 20, 210, 210, 190);
          g.addColorStop(0, '#fef9c3'); g.addColorStop(1, '#ffffff');
          ctx.fillStyle = g; ctx.fillRect(0, 0, 420, 420);
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.font = '210px sans-serif'; ctx.fillText(e1.value, 195, 225);
          ctx.font = '120px sans-serif'; ctx.fillText(e2.value, 290, 130);
          ctx.fillText(e2.value, 110, 310);
        }
        e1.addEventListener('change', draw); e2.addEventListener('change', draw);
        var rnd = document.getElementById(p+'-rnd');
        if (rnd) rnd.addEventListener('click', function(){ e1.selectedIndex = Math.floor(Math.random()*e1.options.length); e2.selectedIndex = Math.floor(Math.random()*e2.options.length); draw(); });
        document.getElementById(p+'-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='emoji-mashup.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  };
}

function makeAchievementTool(opts) {
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Header Label</label><input type="text" class="form-control" id="${opts.p}-h" value="${opts.dh}"></div>
            <div class="form-group"><label class="form-label">Achievement Title</label><input type="text" class="form-control" id="${opts.p}-t" value="${opts.dt}"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Icon Emoji</label><input type="text" class="form-control" id="${opts.p}-i" value="${opts.di}"></div>
            <div class="form-group"><label class="form-label">Points / Rarity</label><input type="text" class="form-control" id="${opts.p}-s" value="${opts.ds}"></div>
          </div>
          <button type="button" class="btn btn-primary" id="${opts.p}-dl" style="width:100%;">⬇ Download Achievement Banner PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="${opts.p}-canvas" width="760" height="220" style="width:100%; border-radius:12px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.p}', bg = '${opts.bg}', acc = '${opts.acc}', canvas = document.getElementById(p+'-canvas'), ctx = canvas.getContext('2d');
        function draw() {
          ctx.fillStyle = bg; ctx.fillRect(0, 0, 760, 220);
          ctx.strokeStyle = acc; ctx.lineWidth = 4; ctx.strokeRect(8, 8, 744, 204);
          ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.arc(105, 110, 62, 0, Math.PI*2); ctx.fill();
          ctx.textAlign = 'center'; ctx.font = '56px sans-serif'; ctx.fillText(document.getElementById(p+'-i').value || '🏆', 105, 128);
          ctx.textAlign = 'left';
          ctx.fillStyle = acc; ctx.font = 'bold 22px sans-serif'; ctx.fillText(document.getElementById(p+'-h').value || '', 195, 76);
          ctx.fillStyle = '#ffffff'; ctx.font = 'bold 34px sans-serif'; ctx.fillText(document.getElementById(p+'-t').value || '', 195, 126);
          ctx.fillStyle = '#94a3b8'; ctx.font = '18px sans-serif'; ctx.fillText(document.getElementById(p+'-s').value || '', 195, 166);
        }
        [p+'-h', p+'-t', p+'-i', p+'-s'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById(p+'-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='smarthub-'+p+'.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  };
}

module.exports = {
  // 1. Football Player Card Maker (FUT Style)
  "football-player-card-maker": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Player Name</label><input type="text" class="form-control" id="fpc-name" value="RANA"></div>
            <div class="form-group"><label class="form-label">OVR Rating &amp; Pos</label><div style="display:flex;gap:0.4rem;"><input type="number" class="form-control" id="fpc-ovr" value="94" min="40" max="99"><input type="text" class="form-control" id="fpc-pos" value="ST"></div></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Card Tier</label><select class="form-control" id="fpc-tier"><option value="gold">Icon Gold</option><option value="toty">Blue TOTY</option><option value="hero">Purple Hero</option></select></div>
            <div class="form-group"><label class="form-label">Player Photo</label><input type="file" class="form-control" id="fpc-img" accept="image/*"></div>
          </div>
          <div class="form-group"><label class="form-label">Stats (PAC,SHO,PAS,DRI,DEF,PHY)</label><input type="text" class="form-control" id="fpc-stats" value="95,94,88,96,45,82"></div>
          <button type="button" class="btn btn-primary" id="fpc-dl" style="width:100%;">⬇ Download Player Card PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="fpc-canvas" width="520" height="740" style="max-width:100%; max-height:520px; width:auto;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('fpc-canvas'), ctx = canvas.getContext('2d'), img = null;
        document.getElementById('fpc-img').addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ var im=new Image(); im.onload=function(){ img=im; draw(); }; im.src=ev.target.result; }; r.readAsDataURL(e.target.files[0]);
        });
        function draw() {
          var tier = document.getElementById('fpc-tier').value;
          var g = ctx.createLinearGradient(0, 0, 520, 740);
          if (tier === 'toty') { g.addColorStop(0, '#1e3a8a'); g.addColorStop(1, '#0f172a'); }
          else if (tier === 'hero') { g.addColorStop(0, '#6d28d9'); g.addColorStop(1, '#1e1b4b'); }
          else { g.addColorStop(0, '#fef08a'); g.addColorStop(0.5, '#d97706'); g.addColorStop(1, '#78350f'); }
          ctx.clearRect(0, 0, 520, 740);
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.moveTo(40, 40); ctx.lineTo(480, 40); ctx.lineTo(480, 620); ctx.lineTo(260, 710); ctx.lineTo(40, 620); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#fde047'; ctx.lineWidth = 6; ctx.stroke();

          var txtCol = tier === 'gold' ? '#1c1917' : '#ffffff';
          ctx.fillStyle = txtCol; ctx.font = '900 72px sans-serif'; ctx.fillText(document.getElementById('fpc-ovr').value || '94', 76, 136);
          ctx.font = 'bold 30px sans-serif'; ctx.fillText((document.getElementById('fpc-pos').value || 'ST').toUpperCase(), 82, 174);
          if (img) ctx.drawImage(img, 170, 72, 270, 290);
          ctx.textAlign = 'center'; ctx.font = '900 44px sans-serif'; ctx.fillText((document.getElementById('fpc-name').value || 'PLAYER').toUpperCase(), 260, 420);
          ctx.strokeStyle = txtCol; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(85, 438); ctx.lineTo(435, 438); ctx.stroke();
          var labs = ['PAC','SHO','PAS','DRI','DEF','PHY'], vals = (document.getElementById('fpc-stats').value || '90,90,90,90,90,90').split(',');
          ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'left';
          for (var i = 0; i < 6; i++) {
            var x = i < 3 ? 105 : 295, y = 490 + (i % 3) * 48;
            ctx.fillText((vals[i] || '85').trim() + '  ' + labs[i], x, y);
          }
          ctx.textAlign = 'left';
        }
        ['fpc-name','fpc-ovr','fpc-pos','fpc-tier','fpc-stats'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById('fpc-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='football-card.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  },

  // 2. Football Manager Profile Generator
  "football-manager-profile-generator": makeAchievementTool({ p: 'fmgr', bg: '#1e1b4b', acc: '#a855f7', dh: 'FOOTBALL MANAGER PROFILE', dt: 'DINESH RANA • HEAD COACH', di: '📋', ds: 'Win Rate: 74% • Trophies: 12 • Formation: 4-3-3' }),
  // 3. Transfermarkt Profile Generator
  "transfermarkt-profile-generator": makeAchievementTool({ p: 'tmk', bg: '#00193f', acc: '#38bdf8', dh: 'MARKET VALUE PROFILE', dt: '€85.00m • STRIKER (CF)', di: '⚽', ds: 'Club: SmartHub FC • Contract until 2029' }),
  // 4. Jersey Font Generator
  "jersey-font-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Player Back Name</label><input type="text" class="form-control" id="jf-name" value="MESSI"></div>
            <div class="form-group"><label class="form-label">Jersey Number</label><input type="text" class="form-control" id="jf-num" value="10"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Shirt Color</label><input type="color" class="form-control" id="jf-bg" value="#1d4ed8" style="height:44px;"></div>
            <div class="form-group"><label class="form-label">Text Color</label><input type="color" class="form-control" id="jf-fg" value="#ffffff" style="height:44px;"></div>
          </div>
          <button type="button" class="btn btn-primary" id="jf-dl" style="width:100%;">⬇ Download Jersey PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="jf-canvas" width="540" height="600" style="max-width:100%; border-radius:12px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('jf-canvas'), ctx = canvas.getContext('2d');
        function draw() {
          var bg = document.getElementById('jf-bg').value, fg = document.getElementById('jf-fg').value;
          ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 540, 600);
          ctx.fillStyle = bg;
          ctx.beginPath(); ctx.moveTo(140, 60); ctx.lineTo(400, 60); ctx.lineTo(500, 170); ctx.lineTo(440, 240); ctx.lineTo(400, 200); ctx.lineTo(400, 540); ctx.lineTo(140, 540); ctx.lineTo(140, 200); ctx.lineTo(100, 240); ctx.lineTo(40, 170); ctx.closePath(); ctx.fill();
          ctx.textAlign = 'center'; ctx.fillStyle = fg;
          ctx.font = '900 44px Impact, sans-serif'; ctx.fillText((document.getElementById('jf-name').value || '').toUpperCase(), 270, 165);
          ctx.font = '900 210px Impact, sans-serif'; ctx.fillText(document.getElementById('jf-num').value || '10', 270, 415);
        }
        ['jf-name','jf-num','jf-bg','jf-fg'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById('jf-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='football-jersey.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  },
  // 5. Football Shirt Font Generator
  "football-shirt-font-generator": makeAchievementTool({ p: 'fsf', bg: '#991b1b', acc: '#fde047', dh: 'CUSTOM SHIRT PRINT', dt: 'RONALDO  #7', di: '👕', ds: 'Bold Block Athletic Print Style' }),

  // 6. Football Tactics Board (Interactive Click & Draw Pitch!)
  "football-tactics-board": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Tool Mode</label><select class="form-control" id="ftb-mode"><option value="drag">Move Players (Drag circles)</option><option value="draw">Draw Tactical Arrow / Line</option></select></div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-secondary" id="ftb-reset" style="flex:1;">Reset Pitch</button>
            <button type="button" class="btn btn-primary" id="ftb-dl" style="flex:1;">⬇ Download Tactics PNG</button>
          </div>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="ftb-canvas" width="760" height="500" style="width:100%; border-radius:10px; touch-action:none;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('ftb-canvas'), ctx = canvas.getContext('2d');
        var players = [], lines = [], dragIdx = -1, drawingLine = null;
        function reset() {
          lines = []; players = [];
          [[80,250],[190,110],[190,200],[190,300],[190,390],[330,150],[330,250],[330,350],[490,120],[490,250],[490,380]].forEach(function(p,i){ players.push({ x:p[0], y:p[1], col:'#ef4444', num:i+1 }); });
          draw();
        }
        function draw() {
          ctx.fillStyle = '#15803d'; ctx.fillRect(0, 0, 760, 500);
          ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3;
          ctx.strokeRect(20, 20, 720, 460);
          ctx.beginPath(); ctx.moveTo(380, 20); ctx.lineTo(380, 480); ctx.stroke();
          ctx.beginPath(); ctx.arc(380, 250, 68, 0, Math.PI*2); ctx.stroke();
          ctx.strokeRect(20, 140, 95, 220); ctx.strokeRect(645, 140, 95, 220);
          lines.forEach(function(l){ ctx.strokeStyle='#fde047'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(l.x1,l.y1); ctx.lineTo(l.x2,l.y2); ctx.stroke(); });
          players.forEach(function(pl){
            ctx.fillStyle = pl.col; ctx.beginPath(); ctx.arc(pl.x, pl.y, 16, 0, Math.PI*2); ctx.fill();
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(pl.num, pl.x, pl.y + 5);
          });
        }
        function pt(e){ var r=canvas.getBoundingClientRect(); return { x:(e.clientX-r.left)*(760/r.width), y:(e.clientY-r.top)*(500/r.height) }; }
        canvas.addEventListener('pointerdown', function(e){
          var p = pt(e);
          if (document.getElementById('ftb-mode').value === 'draw') { drawingLine = { x1:p.x, y1:p.y, x2:p.x, y2:p.y }; lines.push(drawingLine); }
          else { dragIdx = players.findIndex(function(pl){ return Math.hypot(pl.x-p.x, pl.y-p.y) < 22; }); }
          canvas.setPointerCapture(e.pointerId);
        });
        canvas.addEventListener('pointermove', function(e){
          var p = pt(e);
          if (drawingLine) { drawingLine.x2 = p.x; drawingLine.y2 = p.y; draw(); }
          else if (dragIdx >= 0) { players[dragIdx].x = p.x; players[dragIdx].y = p.y; draw(); }
        });
        canvas.addEventListener('pointerup', function(){ dragIdx = -1; drawingLine = null; });
        document.getElementById('ftb-reset').addEventListener('click', reset);
        document.getElementById('ftb-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='tactics-board.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        reset();
      })();
    `
  },

  // 7. Football Lineup Builder
  "football-lineup-builder": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Team Name</label><input type="text" class="form-control" id="flb-team" value="SMARTHUB XI"></div>
            <div class="form-group"><label class="form-label">Formation</label><select class="form-control" id="flb-form"><option value="4-3-3">4-3-3 Attack</option><option value="4-4-2">4-4-2 Classic</option><option value="4-2-3-1">4-2-3-1 Modern</option></select></div>
          </div>
          <div class="form-group"><label class="form-label">11 Player Names (Comma separated, GK first)</label><textarea class="form-control" id="flb-names" rows="3">GK, RB, CB1, CB2, LB, CM1, CDM, CM2, RW, ST, LW</textarea></div>
          <button type="button" class="btn btn-primary" id="flb-dl" style="width:100%;">⬇ Download Starting XI Lineup PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="flb-canvas" width="580" height="760" style="max-width:100%; max-height:520px; width:auto; border-radius:12px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('flb-canvas'), ctx = canvas.getContext('2d');
        var coords = {
          '4-3-3': [[290,670],[490,540],[360,550],[220,550],[90,540],[410,380],[290,410],[170,380],[470,190],[290,145],[110,190]],
          '4-4-2': [[290,670],[490,540],[360,550],[220,550],[90,540],[480,360],[350,380],[230,380],[100,360],[370,165],[210,165]],
          '4-2-3-1': [[290,670],[490,550],[360,560],[220,560],[90,550],[370,430],[210,430],[470,285],[290,285],[110,285],[290,145]]
        };
        function draw() {
          ctx.fillStyle = '#166534'; ctx.fillRect(0, 0, 580, 760);
          ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 3; ctx.strokeRect(24, 68, 532, 668);
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = 'bold 28px sans-serif';
          ctx.fillText((document.getElementById('flb-team').value || 'STARTING XI') + ' (' + document.getElementById('flb-form').value + ')', 290, 44);
          var names = (document.getElementById('flb-names').value || '').split(',');
          (coords[document.getElementById('flb-form').value] || coords['4-3-3']).forEach(function(pos, i) {
            ctx.fillStyle = i === 0 ? '#eab308' : '#2563eb'; ctx.beginPath(); ctx.arc(pos[0], pos[1], 24, 0, Math.PI*2); ctx.fill();
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
            ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.fillText(i+1, pos[0], pos[1]+5);
            ctx.fillStyle = 'rgba(15,23,42,0.8)'; ctx.fillRect(pos[0]-46, pos[1]+28, 92, 22);
            ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.fillText((names[i]||('P'+(i+1))).trim().slice(0,12), pos[0], pos[1]+43);
          });
        }
        ['flb-team','flb-form','flb-names'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById('flb-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='football-lineup.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  },

  // 8..10: Achievement Generators
  "achievement-generator": makeAchievementTool({ p: 'achg', bg: '#0f172a', acc: '#22c55e', dh: 'ACHIEVEMENT UNLOCKED', dt: 'Master Creator • 100G', di: '🏆', ds: 'Unlocked on SmartHub Today' }),
  "playstation-trophy-generator": makeAchievementTool({ p: 'pst', bg: '#0b1120', acc: '#38bdf8', dh: 'PLATINUM TROPHY EARNED', dt: '100% Completionist', di: '🏆', ds: 'PlayStation Network • Ultra Rare 0.8%' }),
  "steam-achievement-generator": makeAchievementTool({ p: 'stma', bg: '#1b2838', acc: '#66c0f4', dh: 'STEAM ACHIEVEMENT UNLOCKED', dt: 'All-Nighter Legend', di: '🎮', ds: 'Only 2.4% of players have this achievement' }),
  "minecraft-achievement-generator": makeAchievementTool({ p: 'mca', bg: '#212121', acc: '#ffff55', dh: 'Advancement Made!', dt: 'Cover Me With Diamonds', di: '💎', ds: 'Minecraft Java & Bedrock Style' }),

  // 11. Steam Account Value Calculator
  "steam-account-value-calculator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Total Games Owned</label><input type="number" class="form-control" id="sav-games" value="85" min="0"></div>
            <div class="form-group"><label class="form-label">Avg Game Price ($)</label><input type="number" class="form-control" id="sav-price" value="24" min="0"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Total Hours Played</label><input type="number" class="form-control" id="sav-hrs" value="1420" min="0"></div>
            <div class="form-group"><label class="form-label">Steam Account Age (Years)</label><input type="number" class="form-control" id="sav-yrs" value="6" min="0"></div>
          </div>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header"><span class="result-title">Estimated Account Value</span></div>
            <div class="stats-grid">
              <div class="stat-card"><div class="stat-value" id="sav-full">$2,040</div><div class="stat-label">Full Store Value</div></div>
              <div class="stat-card"><div class="stat-value" id="sav-sale">$714</div><div class="stat-label">Lowest Sale Value</div></div>
              <div class="stat-card"><div class="stat-value" id="sav-cph">$1.44/hr</div><div class="stat-label">Cost Per Hour</div></div>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        function calc() {
          var g = parseFloat(document.getElementById('sav-games').value)||0, p = parseFloat(document.getElementById('sav-price').value)||0, h = Math.max(1, parseFloat(document.getElementById('sav-hrs').value)||1);
          var tot = g * p, sale = tot * 0.35;
          document.getElementById('sav-full').textContent = '$' + Math.round(tot).toLocaleString();
          document.getElementById('sav-sale').textContent = '$' + Math.round(sale).toLocaleString();
          document.getElementById('sav-cph').textContent = '$' + (tot / h).toFixed(2) + '/hr';
        }
        ['sav-games','sav-price','sav-hrs','sav-yrs'].forEach(function(id){ document.getElementById(id).addEventListener('input', calc); });
        calc();
      })();
    `
  },

  // 12. Steam Random Game Picker
  "steam-random-game-picker": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Your Backlog Games (1 per line)</label><textarea class="form-control" id="srg-list" rows="7">Elden Ring
Cyberpunk 2077
Red Dead Redemption 2
Hades II
Hollow Knight
Stardew Valley
Counter-Strike 2
Portal 2</textarea></div>
          <button type="button" class="btn btn-primary" id="srg-pick" style="width:100%;">🎲 Pick Random Game to Play!</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center; padding:3rem 1rem;"><div style="font-size:0.9rem; color:var(--text-muted); margin-bottom:0.5rem;">Tonight You Should Play:</div><div id="srg-out" style="font-size:2rem; font-weight:900; color:var(--primary);">Elden Ring</div></div></div>
      </div>
    `,
    script: `
      (function() {
        document.getElementById('srg-pick').addEventListener('click', function() {
          var arr = (document.getElementById('srg-list').value || '').split('\\n').map(function(s){return s.trim();}).filter(Boolean);
          if (!arr.length) return;
          document.getElementById('srg-out').textContent = '🎮 ' + arr[Math.floor(Math.random()*arr.length)];
        });
      })();
    `
  },

  // 13..18: GTA, Dark Souls, Wanted & Missing Posters
  "gta-wasted-generator": makeOverlayPosterTool({ p: 'gtaw', title: 'GTA Wasted Generator', mode: 'gta-wasted', d1: 'WASTED', d2: 'You lost all your snacks', w: 800, h: 520 }),
  "mission-passed-generator": makeOverlayPosterTool({ p: 'gtap', title: 'Mission Passed Generator', mode: 'gta-passed', d1: 'MISSION PASSED!', d2: 'RESPECT +99', w: 800, h: 520 }),
  "you-died-generator": makeOverlayPosterTool({ p: 'youd', title: 'You Died Generator', mode: 'youdied', d1: 'YOU DIED', d2: 'Dark Souls Classic Banner', w: 800, h: 520 }),
  "wanted-poster-maker": makeOverlayPosterTool({ p: 'want', title: 'Wanted Poster Maker', mode: 'wanted', l1: 'Outlaw Name', l2: 'Reward Amount', d1: 'BILLY THE CODER', d2: '$50,000 REWARD' }),
  "one-piece-wanted-poster-maker": makeOverlayPosterTool({ p: 'opw', title: 'One Piece Wanted Poster', mode: 'onepiece', l1: 'Pirate Name', l2: 'Bounty (Berries)', d1: 'MONKEY D. LUFFY', d2: '3,000,000,000 -' }),
  "missing-poster-generator": makeOverlayPosterTool({ p: 'miss', title: 'Missing Poster Generator', mode: 'missing', l1: 'Name / Pet Name', l2: 'Contact Info', d1: 'MAX THE CAT', d2: 'CALL: 555-0199' }),

  // 19..21: Minecraft Circle / Sphere / Dome Generators
  "minecraft-circle-generator": makeMinecraftGridTool({ p: 'mcc', mode: 'circle', dimLabel: 'Circle Diameter', hasLayer: false }),
  "minecraft-sphere-generator": makeMinecraftGridTool({ p: 'mcs', mode: 'sphere', dimLabel: 'Sphere Diameter', hasLayer: true }),
  "minecraft-dome-generator": makeMinecraftGridTool({ p: 'mcd', mode: 'dome', dimLabel: 'Dome Diameter', hasLayer: true }),

  // 22..24: Emoji Kitchen / Mixer / Game
  "emoji-kitchen": makeEmojiMixerTool({ p: 'emk', isGame: false }),
  "emoji-mixer": makeEmojiMixerTool({ p: 'emm', isGame: false }),
  "emoji-kitchen-game": makeEmojiMixerTool({ p: 'emg', isGame: true }),

  // 25. Photo Dump Maker (2x2 Aesthetic Collage)
  "photo-dump-maker": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Photo Dump Title</label><input type="text" class="form-control" id="pdm-t" value="DECEMBER PHOTO DUMP ✨"></div>
          <div class="form-group"><label class="form-label">Upload 4 Photos</label><input type="file" class="form-control" id="pdm-files" multiple accept="image/*"></div>
          <button type="button" class="btn btn-primary" id="pdm-dl" style="width:100%;">⬇ Download Collage PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="pdm-canvas" width="760" height="840" style="max-width:100%; border-radius:12px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('pdm-canvas'), ctx = canvas.getContext('2d'), imgs = [];
        document.getElementById('pdm-files').addEventListener('change', function(e){
          imgs = [];
          Array.prototype.slice.call(e.target.files, 0, 4).forEach(function(f, i){
            var r = new FileReader(); r.onload = function(ev){ var im=new Image(); im.onload=function(){ imgs[i]=im; draw(); }; im.src=ev.target.result; }; r.readAsDataURL(f);
          });
        });
        function draw() {
          ctx.fillStyle = '#faf5ff'; ctx.fillRect(0, 0, 760, 840);
          ctx.fillStyle = '#1e1b4b'; ctx.font = 'bold 30px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(document.getElementById('pdm-t').value || 'PHOTO DUMP', 380, 56);
          for (var i = 0; i < 4; i++) {
            var x = 32 + (i%2)*356, y = 90 + Math.floor(i/2)*356;
            ctx.fillStyle = '#e2e8f0'; ctx.fillRect(x, y, 340, 340);
            if (imgs[i]) ctx.drawImage(imgs[i], x, y, 340, 340);
          }
        }
        document.getElementById('pdm-t').addEventListener('input', draw);
        document.getElementById('pdm-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='photo-dump.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  },

  // 26. Signature Generator
  "signature-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Ink Color</label><input type="color" class="form-control" id="sg-col" value="#0f172a" style="height:44px;"></div>
            <div class="form-group"><label class="form-label">Pen Thickness</label><input type="range" class="range-slider" id="sg-sz" min="2" max="12" value="4"></div>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-secondary" id="sg-clear" style="flex:1;">Clear Pad</button>
            <button type="button" class="btn btn-primary" id="sg-dl" style="flex:2;">⬇ Download Transparent PNG</button>
          </div>
        </div>
        <div class="workspace-col"><div class="result-box"><canvas id="sg-canvas" width="600" height="280" style="width:100%; background:#ffffff; border:2px dashed var(--primary); border-radius:12px; touch-action:none;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('sg-canvas'), ctx = canvas.getContext('2d'), drawing = false;
        function pt(e){ var r=canvas.getBoundingClientRect(); return { x:(e.clientX-r.left)*(600/r.width), y:(e.clientY-r.top)*(280/r.height) }; }
        canvas.addEventListener('pointerdown', function(e){ drawing=true; var p=pt(e); ctx.strokeStyle=document.getElementById('sg-col').value; ctx.lineWidth=parseInt(document.getElementById('sg-sz').value,10); ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(p.x,p.y); canvas.setPointerCapture(e.pointerId); });
        canvas.addEventListener('pointermove', function(e){ if(!drawing) return; var p=pt(e); ctx.lineTo(p.x,p.y); ctx.stroke(); });
        canvas.addEventListener('pointerup', function(){ drawing=false; });
        document.getElementById('sg-clear').addEventListener('click', function(){ ctx.clearRect(0,0,600,280); });
        document.getElementById('sg-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='signature-transparent.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
      })();
    `
  },

  // 27. Photo to Signature (Transparent Background Extractor!)
  "photo-to-signature": makeRetroFilterTool({
    prefix: 'p2s', title: 'Photo to Transparent Signature', sliderLabel: 'Ink Threshold', min: 80, max: 220, defVal: 155,
    renderBody: `
      ctx.drawImage(srcImg, 0, 0, w, h);
      var id = ctx.getImageData(0, 0, w, h), d = id.data;
      for (var i = 0; i < d.length; i += 4) {
        var lum = 0.299*d[i] + 0.587*d[i+1] + 0.114*d[i+2];
        if (lum > val) { d[i+3] = 0; }
        else { d[i] = 15; d[i+1] = 23; d[i+2] = 42; d[i+3] = 255; }
      }
      ctx.putImageData(id, 0, 0);
    `
  }),

  // 28. Polaroid Maker
  "polaroid-maker": makeRetroFilterTool({
    prefix: 'pol', title: 'Polaroid Photo Maker', sliderLabel: 'Vintage Warmth (%)', min: 0, max: 100, defVal: 35,
    extraControls: `<div class="form-group"><label class="form-label">Bottom Caption</label><input type="text" class="form-control" id="pol-cap" data-pol-ctrl="1" value="Summer Memories ✨"></div>`,
    renderBody: `
      var pad = 44, bot = 140;
      canvas.width = w + pad*2; canvas.height = h + pad + bot;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.save(); ctx.filter = 'sepia(' + (val*0.4) + '%) contrast(1.06)';
      ctx.drawImage(srcImg, pad, pad, w, h); ctx.restore();
      ctx.fillStyle = '#1e293b'; ctx.font = 'italic bold 32px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(document.getElementById('pol-cap').value || '', canvas.width/2, h + pad + 82);
    `
  }),

  // 29. Print Polaroid Pictures (4-up A4 Sheet)
  "print-polaroid-pictures": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Select up to 4 Photos for Printable Sheet</label><input type="file" class="form-control" id="ppp-files" multiple accept="image/*"></div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-primary" id="ppp-dl" style="flex:1;">⬇ Download Printable A4 PNG</button>
            <button type="button" class="btn btn-secondary" id="ppp-print" style="flex:1;">🖨️ Print Sheet</button>
          </div>
        </div>
        <div class="workspace-col"><div class="result-box"><canvas id="ppp-canvas" width="800" height="1100" style="width:100%; border-radius:8px; border:1px solid var(--border-color);"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('ppp-canvas'), ctx = canvas.getContext('2d'), imgs = [];
        document.getElementById('ppp-files').addEventListener('change', function(e){
          imgs = [];
          Array.prototype.slice.call(e.target.files, 0, 4).forEach(function(f, i){
            var r = new FileReader(); r.onload = function(ev){ var im=new Image(); im.onload=function(){ imgs[i]=im; draw(); }; im.src=ev.target.result; }; r.readAsDataURL(f);
          });
        });
        function draw() {
          ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, 800, 1100);
          for (var i = 0; i < 4; i++) {
            var x = 44 + (i%2)*372, y = 44 + Math.floor(i/2)*516;
            ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, 340, 460);
            ctx.strokeStyle = '#cbd5e1'; ctx.strokeRect(x, y, 340, 460);
            ctx.fillStyle = '#e2e8f0'; ctx.fillRect(x+20, y+20, 300, 340);
            if (imgs[i]) ctx.drawImage(imgs[i], x+20, y+20, 300, 340);
            ctx.fillStyle = '#64748b'; ctx.font = 'italic 18px Georgia, serif'; ctx.textAlign = 'center';
            ctx.fillText('Photo #' + (i+1), x + 170, y + 415);
          }
        }
        document.getElementById('ppp-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='printable-polaroids.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        document.getElementById('ppp-print').addEventListener('click', function(){
          var w = window.open('','_blank'); if(!w) return;
          w.document.write('<img src="'+canvas.toDataURL('image/png')+'" style="width:100%;max-width:800px;" onload="window.print();">'); w.document.close();
        });
        draw();
      })();
    `
  }
};
