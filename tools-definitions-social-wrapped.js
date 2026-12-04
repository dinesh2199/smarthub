/**
 * Workspace definitions & client-side scripts for 22 Wrapped, Music, Receipt & Screen Time Tools
 */

function makeWrappedTool(opts) {
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Card Title / Year</label><input type="text" class="form-control" id="${opts.p}-title" value="${opts.defTitle}"></div>
            <div class="form-group"><label class="form-label">Your Name / Handle</label><input type="text" class="form-control" id="${opts.p}-user" value="@creator"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">${opts.s1Label || 'Top Highlight / Artist'}</label><input type="text" class="form-control" id="${opts.p}-s1" value="${opts.defS1}"></div>
            <div class="form-group"><label class="form-label">${opts.s2Label || 'Total Time / Score'}</label><input type="text" class="form-control" id="${opts.p}-s2" value="${opts.defS2}"></div>
          </div>
          <div class="form-group"><label class="form-label">Top 5 List (One per line)</label><textarea class="form-control" id="${opts.p}-list" rows="4">${opts.defList}</textarea></div>
          <div class="form-group"><label class="form-label">Cover Photo (Optional)</label><input type="file" class="form-control" id="${opts.p}-photo" accept="image/*"></div>
          <button type="button" class="btn btn-primary" id="${opts.p}-dl" style="width:100%;">⬇ Download Wrapped Story PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="${opts.p}-canvas" width="600" height="1000" style="max-width:100%; max-height:540px; width:auto; border-radius:16px; margin:0 auto;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.p}', c1 = '${opts.c1}', c2 = '${opts.c2}', brand = '${opts.brand}';
        var canvas = document.getElementById(p + '-canvas'), ctx = canvas.getContext('2d'), img = null;
        document.getElementById(p + '-photo').addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ var im=new Image(); im.onload=function(){ img=im; draw(); }; im.src=ev.target.result; }; r.readAsDataURL(e.target.files[0]);
        });
        function draw() {
          var w = canvas.width, h = canvas.height;
          var g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, c1); g.addColorStop(1, c2);
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = 'rgba(255,255,255,0.12)';
          ctx.beginPath(); ctx.arc(w*0.85, h*0.18, 170, 0, Math.PI*2); ctx.fill();
          ctx.beginPath(); ctx.arc(w*0.15, h*0.85, 200, 0, Math.PI*2); ctx.fill();

          ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
          ctx.font = 'bold 20px sans-serif'; ctx.fillText(brand.toUpperCase(), w/2, 60);
          ctx.font = '900 44px sans-serif'; ctx.fillText(document.getElementById(p+'-title').value || '2026 Wrapped', w/2, 118);
          ctx.font = '18px sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText(document.getElementById(p+'-user').value || '', w/2, 152);

          if (img) {
            ctx.save(); ctx.beginPath(); ctx.arc(w/2, 290, 105, 0, Math.PI*2); ctx.clip();
            ctx.drawImage(img, w/2-105, 185, 210, 210); ctx.restore();
          } else {
            ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(w/2-105, 185, 210, 210);
            ctx.fillStyle = '#fff'; ctx.font = 'bold 58px sans-serif'; ctx.fillText('★', w/2, 310);
          }

          ctx.fillStyle = 'rgba(15,23,42,0.45)';
          ctx.fillRect(42, 430, w - 84, 140);
          ctx.fillStyle = '#fde047'; ctx.font = 'bold 28px sans-serif'; ctx.fillText(document.getElementById(p+'-s1').value || '', w/2, 488);
          ctx.fillStyle = '#ffffff'; ctx.font = 'bold 24px sans-serif'; ctx.fillText(document.getElementById(p+'-s2').value || '', w/2, 536);

          var items = (document.getElementById(p+'-list').value || '').split('\\n').filter(Boolean).slice(0, 5);
          ctx.textAlign = 'left'; ctx.font = 'bold 22px sans-serif';
          items.forEach(function(it, idx){
            var y = 640 + idx * 56;
            ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(42, y - 32, w - 84, 44);
            ctx.fillStyle = '#ffffff'; ctx.fillText((idx+1) + '.  ' + it, 60, y - 3);
          });
          ctx.textAlign = 'center'; ctx.font = '16px sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.8)';
          ctx.fillText('Generated with SmartHub.online', w/2, h - 32);
        }
        [p+'-title', p+'-user', p+'-s1', p+'-s2', p+'-list'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById(p+'-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='smarthub-'+p+'.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  };
}

module.exports = {
  "instagram-wrapped": makeWrappedTool({ p: 'igw', brand: 'Instagram Wrapped', defTitle: '2026 IG Wrapped', defS1: '412 Posts & Reels Shared', defS2: '1.8M Total Views', defList: '@bestie_one\n@design.daily\n@travel.diaries\n@food.lovers\n@smarthub', c1: '#833ab4', c2: '#fd1d1d' }),
  "tiktok-wrapped": makeWrappedTool({ p: 'ttw', brand: 'TikTok Wrapped', defTitle: '2026 TikTok Recap', defS1: '328 Hours Watched', defS2: '14,200 Likes Given', defList: '#fyp\n#aesthetic\n#photoediting\n#music\n#comedy', c1: '#0f172a', c2: '#fe2c55' }),
  "youtube-wrapped": makeWrappedTool({ p: 'ytw', brand: 'YouTube Wrapped', defTitle: '2026 Watch Recap', defS1: 'Tech & Music Channels', defS2: '642 Hours Watched', defList: 'SmartHub Tech\nLofi Girl\nMarques Brownlee\nVeritasium\nFireship', c1: '#991b1b', c2: '#dc2626' }),
  "whatsapp-wrapped": makeWrappedTool({ p: 'waw', brand: 'WhatsApp Wrapped', defTitle: '2026 Chat Wrapped', defS1: '48,520 Messages Sent', defS2: '312 Voice Notes', defList: 'Family Group\nCollege Friends\nBestie ❤️\nWork Team\nWeekend Cricket', c1: '#065f46', c2: '#10b981' }),
  "spotify-wrapped": makeWrappedTool({ p: 'spw', brand: 'Spotify Wrapped', defTitle: '2026 Listening Wrapped', defS1: '62,480 Minutes Listened', defS2: 'Top 0.5% Listener', defList: 'Blinding Lights\nLevitating\nMidnight City\nStarboy\nAs It Was', c1: '#059669', c2: '#1e1b4b' }),
  "apple-music-wrapped": makeWrappedTool({ p: 'amw', brand: 'Apple Music Replay', defTitle: 'Replay 2026', defS1: '44,120 Minutes Played', defS2: '185 Artists Discovered', defList: 'Anti-Hero\nCruel Summer\nFlowers\nVampire\nDaylight', c1: '#be123c', c2: '#fb7185' }),
  "netflix-wrapped": makeWrappedTool({ p: 'nfw', brand: 'Netflix Wrapped', defTitle: '2026 Watch History', defS1: '1,120 Episodes Binged', defS2: 'Top Genre: Sci-Fi Thriller', defList: 'Stranger Things\nWednesday\nDark\nBlack Mirror\nSquid Game', c1: '#7f1d1d', c2: '#0f172a' }),
  "letterboxd-wrapped": makeWrappedTool({ p: 'lbw', brand: 'Letterboxd Wrapped', defTitle: '2026 Film Diary', defS1: '142 Films Logged', defS2: 'Avg Rating: 4.1 ★', defList: 'Interstellar\nDune: Part Two\nInception\nParasite\nSpider-Verse', c1: '#14532d', c2: '#1e3a8a' }),
  "strava-wrapped": makeWrappedTool({ p: 'stw', brand: 'Strava Year in Sport', defTitle: '2026 Activity Recap', defS1: '1,840 km Distance', defS2: '198 Active Days', defList: 'Morning 5K Run\nSunday Cycling 40K\nTrail Hike\nTrack Sprints\nEvening Walk', c1: '#c2410c', c2: '#f97316' }),
  "steam-wrapped": makeWrappedTool({ p: 'smw', brand: 'Steam Replay', defTitle: 'Steam Replay 2026', defS1: '780 Hours Played', defS2: '142 Achievements Unlocked', defList: 'Counter-Strike 2\nElden Ring\nMinecraft\nGTA V\nCyberpunk 2077', c1: '#0f172a', c2: '#1d4ed8' }),
  "year-in-review-maker": makeWrappedTool({ p: 'yir', brand: 'Year In Review', defTitle: 'My 2026 Recap', defS1: '365 Days of Growth', defS2: '12 Trips • 24 Goals Hit', defList: 'Launched New Project\nLearned Photography\nVisited Mountains\nRead 20 Books\nStayed Healthy', c1: '#4f46e5', c2: '#ec4899' }),

  // 12. Spotify Receipt Generator (Receiptify Style!)
  "spotify-receipt-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Receipt Title</label><input type="text" class="form-control" id="spr-title" value="RECEIPTIFY"></div>
            <div class="form-group"><label class="form-label">Customer / Listener Name</label><input type="text" class="form-control" id="spr-user" value="AARAV RANA"></div>
          </div>
          <div class="form-group"><label class="form-label">Tracks (Format: Song Title - Length)</label><textarea class="form-control" id="spr-tracks" rows="7">01 MIDNIGHT CITY - 4:03
02 BLINDING LIGHTS - 3:20
03 STARBOY - 3:50
04 CRUEL SUMMER - 2:58
05 DAYLIGHT - 3:32
06 SUNFLOWER - 2:38
07 AS IT WAS - 2:47</textarea></div>
          <button type="button" class="btn btn-primary" id="spr-dl" style="width:100%;">⬇ Download Receipt PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="spr-canvas" width="520" height="820" style="max-width:100%; max-height:520px; width:auto; margin:0 auto; box-shadow:var(--shadow-md);"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('spr-canvas'), ctx = canvas.getContext('2d');
        function draw() {
          var w = canvas.width, h = canvas.height;
          ctx.fillStyle = '#faf8f2'; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#111827'; ctx.textAlign = 'center';
          ctx.font = 'bold 34px "Courier New", monospace';
          ctx.fillText(document.getElementById('spr-title').value || 'RECEIPTIFY', w/2, 64);
          ctx.font = '15px "Courier New", monospace';
          ctx.fillText('ORDER #0026 FOR ' + (document.getElementById('spr-user').value || 'LISTENER').toUpperCase(), w/2, 98);
          ctx.fillText(new Date().toDateString().toUpperCase(), w/2, 122);
          ctx.fillText('------------------------------------------', w/2, 148);
          ctx.textAlign = 'left'; ctx.font = 'bold 16px "Courier New", monospace';
          ctx.fillText('QTY   ITEM                         AMT', 36, 174);
          ctx.fillText('------------------------------------------', 36, 196);
          var lines = (document.getElementById('spr-tracks').value || '').split('\\n').filter(Boolean);
          var y = 228;
          ctx.font = '17px "Courier New", monospace';
          lines.slice(0, 12).forEach(function(ln) {
            var parts = ln.split('-');
            var name = (parts[0] || ln).trim().slice(0, 26), dur = (parts[1] || '3:15').trim();
            ctx.fillText(name, 36, y); ctx.textAlign = 'right'; ctx.fillText(dur, w - 36, y); ctx.textAlign = 'left';
            y += 38;
          });
          ctx.fillText('------------------------------------------', 36, y + 10);
          ctx.font = 'bold 18px "Courier New", monospace';
          ctx.fillText('ITEM COUNT: ' + lines.length, 36, y + 42);
          ctx.fillText('TOTAL:      100% VIBES', 36, y + 70);
          ctx.textAlign = 'center'; ctx.font = '14px "Courier New", monospace';
          ctx.fillText('THANK YOU FOR LISTENING!', w/2, h - 74);
          for (var b = 0; b < 42; b++) { ctx.fillStyle = '#111827'; ctx.fillRect(110 + b*7, h - 56, (b%3===0?4:2), 28); }
        }
        ['spr-title','spr-user','spr-tracks'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById('spr-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='spotify-receipt.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  },

  // 13. iOS Screen Time Generator
  "screen-time-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Daily Average</label><input type="text" class="form-control" id="st-avg" value="6h 42m"></div>
            <div class="form-group"><label class="form-label">Pickups</label><input type="text" class="form-control" id="st-pick" value="94 Pickups"></div>
          </div>
          <div class="form-group"><label class="form-label">Top Apps (Name:Hours, 1 per line)</label><textarea class="form-control" id="st-apps" rows="5">Instagram:3.2
YouTube:1.8
WhatsApp:1.1
SmartHub:0.6</textarea></div>
          <button type="button" class="btn btn-primary" id="st-dl" style="width:100%;">⬇ Download Screen Time PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="st-canvas" width="560" height="720" style="max-width:100%; border-radius:16px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('st-canvas'), ctx = canvas.getContext('2d');
        function draw() {
          var w = canvas.width, h = canvas.height;
          ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 28px sans-serif'; ctx.fillText('Screen Time', 32, 54);
          ctx.fillStyle = '#64748b'; ctx.font = '15px sans-serif'; ctx.fillText('DAILY AVERAGE', 32, 92);
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 46px sans-serif'; ctx.fillText(document.getElementById('st-avg').value || '6h 42m', 32, 142);
          ctx.fillStyle = '#10b981'; ctx.font = '15px sans-serif'; ctx.fillText('▲ 12% from last week • ' + (document.getElementById('st-pick').value || ''), 32, 170);
          var days = ['M','T','W','T','F','S','S'], vals = [120, 150, 95, 175, 140, 190, 155];
          days.forEach(function(d, idx){
            var bx = 46 + idx*70, bh = vals[idx];
            ctx.fillStyle = '#3b82f6'; ctx.fillRect(bx, 390 - bh, 32, bh);
            ctx.fillStyle = '#64748b'; ctx.font = '14px sans-serif'; ctx.fillText(d, bx + 10, 415);
          });
          var apps = (document.getElementById('st-apps').value || '').split('\\n').filter(Boolean);
          var y = 468;
          apps.slice(0, 4).forEach(function(a) {
            var p = a.split(':'), nm = p[0] || 'App', hrs = parseFloat(p[1]) || 1;
            ctx.fillStyle = '#ffffff'; ctx.fillRect(28, y - 24, w - 56, 48);
            ctx.fillStyle = '#0f172a'; ctx.font = 'bold 17px sans-serif'; ctx.fillText(nm, 44, y + 4);
            ctx.fillStyle = '#3b82f6'; ctx.fillRect(200, y - 6, Math.min(240, hrs * 60), 12);
            ctx.fillStyle = '#64748b'; ctx.textAlign = 'right'; ctx.fillText(hrs + 'h', w - 44, y + 4); ctx.textAlign = 'left';
            y += 58;
          });
        }
        ['st-avg','st-pick','st-apps'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById('st-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='ios-screen-time.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  },

  // 14. Android Screen Time Generator
  "android-screen-time-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Total Time Today</label><input type="text" class="form-control" id="ast-tot" value="5h 18m"></div>
            <div class="form-group"><label class="form-label">Unlocks</label><input type="text" class="form-control" id="ast-unl" value="62"></div>
          </div>
          <div class="form-group"><label class="form-label">Notifications</label><input type="text" class="form-control" id="ast-not" value="148"></div>
          <button type="button" class="btn btn-primary" id="ast-dl" style="width:100%;">⬇ Download Digital Wellbeing PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="ast-canvas" width="540" height="680" style="max-width:100%; border-radius:16px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('ast-canvas'), ctx = canvas.getContext('2d');
        function draw() {
          var w = canvas.width, h = canvas.height;
          ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 26px sans-serif'; ctx.fillText('Digital Wellbeing', 32, 54);
          var cx = w/2, cy = 260, r = 130;
          var segs = [['#3b82f6',0.4],['#10b981',0.25],['#f59e0b',0.2],['#ec4899',0.15]], ang = -Math.PI/2;
          segs.forEach(function(s){
            ctx.beginPath(); ctx.strokeStyle = s[0]; ctx.lineWidth = 26;
            ctx.arc(cx, cy, r, ang, ang + s[1]*Math.PI*2 - 0.06); ctx.stroke();
            ang += s[1]*Math.PI*2;
          });
          ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = 'bold 38px sans-serif'; ctx.fillText(document.getElementById('ast-tot').value || '5h 18m', cx, cy + 8);
          ctx.font = '15px sans-serif'; ctx.fillStyle = '#94a3b8'; ctx.fillText('Today', cx, cy + 36);
          ctx.fillStyle = '#1e293b'; ctx.fillRect(40, 460, 210, 120); ctx.fillRect(290, 460, 210, 120);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 36px sans-serif';
          ctx.fillText(document.getElementById('ast-unl').value || '62', 145, 520);
          ctx.fillText(document.getElementById('ast-not').value || '148', 395, 520);
          ctx.font = '15px sans-serif'; ctx.fillStyle = '#94a3b8';
          ctx.fillText('Unlocks', 145, 554); ctx.fillText('Notifications', 395, 554);
          ctx.textAlign = 'left';
        }
        ['ast-tot','ast-unl','ast-not'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById('ast-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='android-wellbeing.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  },

  // 15. Lyrics Card Generator
  "lyrics-card-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Song Title</label><input type="text" class="form-control" id="lc-song" value="Midnight Dreams"></div>
            <div class="form-group"><label class="form-label">Artist Name</label><input type="text" class="form-control" id="lc-art" value="The Starlights"></div>
          </div>
          <div class="form-group"><label class="form-label">Highlighted Lyrics</label><textarea class="form-control" id="lc-txt" rows="3">Under neon skies we chase the light,
Every heartbeat turns the dark to bright.</textarea></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Card Color</label><input type="color" class="form-control" id="lc-col" value="#7c3aed" style="height:44px;"></div>
            <div class="form-group"><label class="form-label">Album Art (Optional)</label><input type="file" class="form-control" id="lc-img" accept="image/*"></div>
          </div>
          <button type="button" class="btn btn-primary" id="lc-dl" style="width:100%;">⬇ Download Lyrics Card PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="lc-canvas" width="720" height="720" style="max-width:100%; border-radius:16px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('lc-canvas'), ctx = canvas.getContext('2d'), art = null;
        document.getElementById('lc-img').addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ var im=new Image(); im.onload=function(){ art=im; draw(); }; im.src=ev.target.result; }; r.readAsDataURL(e.target.files[0]);
        });
        function draw() {
          var w = canvas.width, h = canvas.height, col = document.getElementById('lc-col').value;
          var g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, col); g.addColorStop(1, '#0f172a');
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(48, 48, 100, 100);
          if (art) ctx.drawImage(art, 48, 48, 100, 100);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 28px sans-serif'; ctx.fillText(document.getElementById('lc-song').value || '', 168, 92);
          ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '20px sans-serif'; ctx.fillText(document.getElementById('lc-art').value || '', 168, 126);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 38px sans-serif';
          var words = (document.getElementById('lc-txt').value || '').split(/\\s+/), line = '', y = 260;
          words.forEach(function(wd){ var t=line+(line?' ':'')+wd; if(ctx.measureText(t).width>w-100&&line){ctx.fillText(line,48,y);y+=54;line=wd;} else line=t; });
          if (line) ctx.fillText(line, 48, y);
          ctx.font = 'bold 18px sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillText('♪ SPOTIFY LYRICS • SMARTHUB', 48, h - 48);
        }
        ['lc-song','lc-art','lc-txt','lc-col'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById('lc-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='lyrics-card.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  },

  // 16. Lyrics Video Maker (Animated Canvas + WebM Video Recorder!)
  "lyrics-video-maker": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Song / Title</label><input type="text" class="form-control" id="lvm-title" value="Golden Hour"></div>
          <div class="form-group"><label class="form-label">Lyrics Lines (1 line per scene)</label><textarea class="form-control" id="lvm-lines" rows="4">It was just two lovers
Sitting in the car
Listening to Blonde
Fallin' for each other</textarea></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Animation Style</label><select class="form-control" id="lvm-anim"><option value="wave">Gradient Wave</option><option value="neon">Neon Pulse &amp; Particles</option><option value="zoom">Cinematic Zoom Fade</option><option value="slide">Typewriter Slide Up</option></select></div>
            <div class="form-group"><label class="form-label">Video Length</label><select class="form-control" id="lvm-dur"><option value="4000">4 Seconds</option><option value="8000" selected>8 Seconds</option><option value="12000">12 Seconds</option></select></div>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-secondary" id="lvm-play" style="flex:1;">▶ Preview Animation</button>
            <button type="button" class="btn btn-primary" id="lvm-rec" style="flex:1;">⬇ Record &amp; Save Video</button>
          </div>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="lvm-canvas" width="720" height="405" style="width:100%; border-radius:12px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('lvm-canvas'), ctx = canvas.getContext('2d'), t = 0, running = true;
        var particles = Array.from({length: 22}, function(_, i){ return { x: (i*97)%720, y: (i*53)%405, r: 2+(i%4), sp: 0.4+(i%5)*0.25 }; });
        function frame() {
          var lines = (document.getElementById('lvm-lines').value || 'Hello').split('\\n').filter(Boolean);
          var anim = document.getElementById('lvm-anim').value || 'wave';
          var sceneLen = 90;
          var idx = Math.floor(t / sceneLen) % Math.max(1, lines.length);
          var prog = (t % sceneLen) / sceneLen;
          var g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
          if (anim === 'neon') {
            g.addColorStop(0, '#090d1f'); g.addColorStop(0.5, 'hsl(' + ((t*1.2)%360) + ', 75%, 22%)'); g.addColorStop(1, '#1e1b4b');
          } else if (anim === 'zoom') {
            g.addColorStop(0, '#1e293b'); g.addColorStop(1, 'hsl(' + ((200+t*0.4)%360) + ', 65%, 24%)');
          } else {
            g.addColorStop(0, 'hsl(' + ((t*0.8)%360) + ', 75%, 35%)'); g.addColorStop(1, '#0f172a');
          }
          ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);

          if (anim === 'neon') {
            particles.forEach(function(p){
              p.y -= p.sp; if (p.y < -10) p.y = 415;
              ctx.fillStyle = 'rgba(56,189,248,0.45)';
              ctx.beginPath(); ctx.arc(p.x, p.y, p.r + Math.sin(t*0.08 + p.x)*1.2, 0, Math.PI*2); ctx.fill();
            });
          }

          ctx.fillStyle = 'rgba(255,255,255,0.68)'; ctx.textAlign = 'center'; ctx.font = 'bold 18px sans-serif';
          ctx.fillText('♪ ' + (document.getElementById('lvm-title').value || ''), canvas.width/2, 46);

          var line = lines[idx] || '';
          ctx.save();
          if (anim === 'zoom') {
            var sc = 0.92 + prog * 0.16;
            ctx.translate(canvas.width/2, canvas.height/2); ctx.scale(sc, sc);
            ctx.globalAlpha = prog < 0.15 ? prog/0.15 : (prog > 0.85 ? (1-prog)/0.15 : 1);
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 34px sans-serif';
            ctx.fillText(line, 0, 10);
          } else if (anim === 'slide') {
            var yOff = Math.max(0, (1 - Math.min(1, prog*3.5)) * 45);
            var shown = line.slice(0, Math.max(1, Math.ceil(line.length * Math.min(1, prog * 2.2))));
            ctx.globalAlpha = Math.min(1, prog * 3);
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 34px sans-serif';
            ctx.fillText(shown, canvas.width/2, canvas.height/2 + yOff);
          } else if (anim === 'neon') {
            ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 18 + Math.sin(t*0.15)*8;
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 36px sans-serif';
            ctx.fillText(line, canvas.width/2, canvas.height/2 + Math.sin(t*0.1)*5);
          } else {
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 34px sans-serif';
            ctx.fillText(line, canvas.width/2, canvas.height/2 + Math.sin(t*0.08)*6);
          }
          ctx.restore();

          t++;
          if (running) requestAnimationFrame(frame);
        }
        frame();
        document.getElementById('lvm-play').addEventListener('click', function(){ t = 0; if (typeof showToast === 'function') showToast('Preview restarted!', 'info'); });
        document.getElementById('lvm-rec').addEventListener('click', function() {
          if (!canvas.captureStream || typeof MediaRecorder === 'undefined') { if (typeof showToast === 'function') showToast('Video recording unsupported in this browser.', 'error'); return; }
          var btnRec = document.getElementById('lvm-rec');
          var durMs = parseInt(document.getElementById('lvm-dur').value, 10) || 8000;
          var mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : (MediaRecorder.isTypeSupported('video/webm;codecs=vp8') ? 'video/webm;codecs=vp8' : 'video/webm');
          var stream = canvas.captureStream(30), rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined), chunks = [];
          t = 0; btnRec.disabled = true;
          rec.ondataavailable = function(e){ if (e.data && e.data.size) chunks.push(e.data); };
          rec.onstop = function(){
            btnRec.disabled = false;
            var url = URL.createObjectURL(new Blob(chunks, { type: 'video/webm' }));
            var a = document.createElement('a'); a.href = url; a.download = 'lyrics-video.webm';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function(){ URL.revokeObjectURL(url); }, 3000);
            if (typeof showToast === 'function') showToast('Lyrics video saved (.webm)! 🎬', 'success');
          };
          rec.start();
          if (typeof showToast === 'function') showToast('Recording ' + (durMs/1000) + 's animated video...', 'info');
          setTimeout(function(){ if (rec.state === 'recording') rec.stop(); }, durMs);
        });
      })();
    `
  },

  // 17. Album Chart Maker (Topster 3x3)
  "album-chart-maker": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Chart Title</label><input type="text" class="form-control" id="acm-title" value="MY TOP 9 ALBUMS OF 2026"></div>
          <div class="form-group"><label class="form-label">Upload up to 9 Album Covers</label><input type="file" class="form-control" id="acm-files" multiple accept="image/*"></div>
          <button type="button" class="btn btn-primary" id="acm-dl" style="width:100%;">⬇ Download 3×3 Album Chart PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="acm-canvas" width="760" height="840" style="max-width:100%; border-radius:12px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('acm-canvas'), ctx = canvas.getContext('2d'), imgs = [];
        document.getElementById('acm-files').addEventListener('change', function(e){
          imgs = [];
          Array.prototype.slice.call(e.target.files, 0, 9).forEach(function(f, idx){
            var r = new FileReader(); r.onload = function(ev){ var i=new Image(); i.onload=function(){ imgs[idx]=i; draw(); }; i.src=ev.target.result; };
            r.readAsDataURL(f);
          });
        });
        function draw() {
          ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 28px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(document.getElementById('acm-title').value || 'TOP ALBUMS', canvas.width/2, 52);
          var colors = ['#ef4444','#f59e0b','#10b981','#2563eb','#7c3aed','#ec4899','#06b6d4','#84cc16','#f97316'];
          for (var i = 0; i < 9; i++) {
            var r = Math.floor(i/3), c = i%3, x = 40 + c*232, y = 84 + r*232;
            if (imgs[i]) ctx.drawImage(imgs[i], x, y, 216, 216);
            else { ctx.fillStyle = colors[i]; ctx.fillRect(x, y, 216, 216); ctx.fillStyle='rgba(255,255,255,0.85)'; ctx.font='bold 36px sans-serif'; ctx.fillText('#'+(i+1), x+108, y+118); }
          }
        }
        document.getElementById('acm-title').addEventListener('input', draw);
        document.getElementById('acm-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='album-chart.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  },

  // 18. Album Cover Maker
  "album-cover-maker": makeWrappedTool({ p: 'alcm', brand: 'Explicit / Parental Advisory', defTitle: 'NEON NIGHTS', defS1: 'DELUXE EDITION', defS2: 'PROD. BY SMARTHUB', defList: '', c1: '#1e1b4b', c2: '#db2777' }),

  // 19. Line Distribution Maker
  "line-distribution-maker": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Song Name</label><input type="text" class="form-control" id="ld-song" value="Line Distribution – Debut Single"></div>
          <div class="form-group"><label class="form-label">Members &amp; Seconds (Name:Seconds)</label><textarea class="form-control" id="ld-data" rows="6">Member A:48
Member B:42
Member C:35
Member D:28</textarea></div>
          <button type="button" class="btn btn-primary" id="ld-dl" style="width:100%;">⬇ Download Chart PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box"><canvas id="ld-canvas" width="700" height="460" style="width:100%; border-radius:12px;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var canvas = document.getElementById('ld-canvas'), ctx = canvas.getContext('2d');
        function draw() {
          ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 24px sans-serif'; ctx.fillText(document.getElementById('ld-song').value || '', 32, 48);
          var rows = (document.getElementById('ld-data').value || '').split('\\n').map(function(l){ var p=l.split(':'); return { n:(p[0]||'').trim(), v:parseFloat(p[1])||0 }; }).filter(function(r){ return r.n; });
          var tot = rows.reduce(function(s,r){ return s+r.v; }, 0) || 1;
          var cols = ['#ec4899','#3b82f6','#10b981','#f59e0b','#a855f7','#ef4444'];
          rows.slice(0, 7).forEach(function(r, idx) {
            var y = 96 + idx * 50, pct = (r.v / tot * 100);
            ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 16px sans-serif'; ctx.fillText(r.n, 32, y + 18);
            ctx.fillStyle = '#1e293b'; ctx.fillRect(160, y, 420, 26);
            ctx.fillStyle = cols[idx % cols.length]; ctx.fillRect(160, y, 420 * (pct/100), 26);
            ctx.fillStyle = '#fff'; ctx.fillText(r.v + 's (' + pct.toFixed(1) + '%)', 592, y + 18);
          });
        }
        ['ld-song','ld-data'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById('ld-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='line-distribution.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  },

  // 20. Bias Sorter (Interactive 1-vs-1 Tournament!)
  "bias-sorter": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Enter Candidates (1 per line)</label><textarea class="form-control" id="bs-list" rows="6">Jungkook
V (Taehyung)
Jimin
Suga
RM
Jin
J-Hope</textarea></div>
          <button type="button" class="btn btn-primary" id="bs-start" style="width:100%;">Start / Restart Bias Sorter</button>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;">
            <div class="result-header"><span class="result-title">Pick Your Favorite!</span><span class="badge badge-primary" id="bs-progress">Ready</span></div>
            <div id="bs-arena" style="display:flex; gap:1rem; justify-content:center; padding:1.5rem 0;">
              <button type="button" class="btn btn-primary" id="bs-left" style="flex:1; padding:1.25rem; font-size:1.1rem;">Option A</button>
              <button type="button" class="btn btn-secondary" id="bs-right" style="flex:1; padding:1.25rem; font-size:1.1rem;">Option B</button>
            </div>
            <div id="bs-rank" style="text-align:left; margin-top:1rem;"></div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var items = [], scores = {}, pairs = [], idx = 0;
        function init() {
          items = (document.getElementById('bs-list').value || '').split('\\n').map(function(s){return s.trim();}).filter(Boolean);
          scores = {}; pairs = []; idx = 0;
          items.forEach(function(it){ scores[it] = 0; });
          for (var i=0;i<items.length;i++) for (var j=i+1;j<items.length;j++) pairs.push([items[i], items[j]]);
          document.getElementById('bs-rank').innerHTML = '';
          showPair();
        }
        function showPair() {
          if (idx >= pairs.length) {
            document.getElementById('bs-progress').textContent = 'Finished!';
            var sorted = items.slice().sort(function(a,b){ return scores[b]-scores[a]; });
            document.getElementById('bs-rank').innerHTML = '<h4>Your Final Ranking:</h4>' + sorted.map(function(s,i){ return '<div style="padding:0.35rem 0.6rem; border-bottom:1px solid var(--border-color);"><strong>#'+(i+1)+'</strong> '+s+' ('+scores[s]+' pts)</div>'; }).join('');
            return;
          }
          document.getElementById('bs-progress').textContent = (idx+1) + ' / ' + pairs.length;
          document.getElementById('bs-left').textContent = pairs[idx][0];
          document.getElementById('bs-right').textContent = pairs[idx][1];
        }
        document.getElementById('bs-left').addEventListener('click', function(){ if (idx < pairs.length) { scores[pairs[idx][0]] += 1; idx++; showPair(); } });
        document.getElementById('bs-right').addEventListener('click', function(){ if (idx < pairs.length) { scores[pairs[idx][1]] += 1; idx++; showPair(); } });
        document.getElementById('bs-start').addEventListener('click', init);
        init();
      })();
    `
  },

  // 21. Photocard Maker
  "photocard-maker": makeWrappedTool({ p: 'pcm', brand: 'Collector Photocard', defTitle: 'LIMITED EDITION', defS1: 'SPECIAL HOLOGRAPHIC CARD', defS2: '001 / 100', defList: '', c1: '#f472b6', c2: '#818cf8' }),

  // 22. K-pop Photobooth
  "kpop-photobooth": makeWrappedTool({ p: 'kpb', brand: 'K-Pop 4-Cut Studio', defTitle: '4-CUT PHOTOBOOTH', defS1: 'IDOL FRAME COLLECTION', defS2: 'SEOUL • 2026', defList: 'Frame 1: Smile ✨\nFrame 2: Peace ✌️\nFrame 3: Heart 🫶\nFrame 4: Wink 😉', c1: '#ec4899', c2: '#3b82f6' })
};
