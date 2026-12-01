/**
 * Workspace definitions & client-side scripts for 28 Chat, DM, Call Screen & Dating Profile Tools
 */

function makeChatStudioTool(opts) {
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">${opts.nameLabel || 'Contact / Channel Name'}</label><input type="text" class="form-control" id="${opts.p}-contact" value="${opts.defContact || 'Aarav'}"></div>
            <div class="form-group"><label class="form-label">Status / Subtitle</label><input type="text" class="form-control" id="${opts.p}-status" value="${opts.defStatus || 'online'}"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Avatar Photo (Optional)</label><input type="file" class="form-control" id="${opts.p}-av" accept="image/*"></div>
            <div class="form-group"><label class="form-label">Theme</label><select class="form-control" id="${opts.p}-theme"><option value="light">Light Mode</option><option value="dark">Dark Mode</option></select></div>
          </div>
          <div class="form-group">
            <label class="form-label">Add New Message</label>
            <div style="display:flex; gap:0.4rem;">
              <select class="form-control" id="${opts.p}-side" style="width:120px;"><option value="right">Me (Sent)</option><option value="left">Them (Recv)</option></select>
              <input type="text" class="form-control" id="${opts.p}-msg-in" placeholder="Type message..." value="Looks amazing! Let's do it 🔥">
              <button type="button" class="btn btn-primary" id="${opts.p}-add">+</button>
            </div>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-secondary" id="${opts.p}-clear" style="flex:1;">Clear Chat</button>
            <button type="button" class="btn btn-primary" id="${opts.p}-dl" style="flex:2;">⬇ Download Chat PNG</button>
          </div>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;">
            <div class="result-header"><span class="result-title">${opts.title}</span><span class="badge badge-primary">${opts.app}</span></div>
            <canvas id="${opts.p}-canvas" width="540" height="860" style="max-width:100%; max-height:540px; width:auto; border-radius:16px; box-shadow:var(--shadow-md); margin:0 auto;"></canvas>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.p}', app = '${opts.app}', headerCol = '${opts.headerCol || '#075e54'}', sentCol = '${opts.sentCol || '#dcf8c6'}', bgCol = '${opts.bgCol || '#efeae2'}';
        var canvas = document.getElementById(p + '-canvas'), ctx = canvas.getContext('2d'), avImg = null;
        var msgs = [
          { side: 'left', text: '${opts.m1 || 'Hey! Did you check out the new SmartHub update?'}', time: '10:12 AM' },
          { side: 'right', text: '${opts.m2 || 'Yes! Everything works right in the browser, super fast 🚀'}', time: '10:13 AM' },
          { side: 'left', text: '${opts.m3 || 'Sending you the link right now ✨'}', time: '10:14 AM' }
        ];
        document.getElementById(p + '-av').addEventListener('change', function(e) {
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ var i=new Image(); i.onload=function(){ avImg=i; draw(); }; i.src=ev.target.result; };
          r.readAsDataURL(e.target.files[0]);
        });
        function roundR(x,y,w,h,r) {
          ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath();
        }
        function draw() {
          var w = canvas.width, h = canvas.height;
          var dark = document.getElementById(p + '-theme').value === 'dark';
          var contact = document.getElementById(p + '-contact').value || 'User';
          var status = document.getElementById(p + '-status').value || 'online';

          ctx.fillStyle = dark ? '#0b141a' : bgCol;
          ctx.fillRect(0, 0, w, h);

          // Top App Header
          ctx.fillStyle = dark ? '#1f2c34' : headerCol;
          ctx.fillRect(0, 0, w, 92);
          ctx.fillStyle = '#ffffff'; ctx.font = '14px sans-serif'; ctx.fillText('9:41', 22, 22);
          ctx.fillText('5G  100%', w - 82, 22);
          ctx.save(); ctx.beginPath(); ctx.arc(54, 58, 22, 0, Math.PI*2); ctx.clip();
          if (avImg) ctx.drawImage(avImg, 32, 36, 44, 44);
          else { ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(32, 36, 44, 44); ctx.fillStyle='#fff'; ctx.font='bold 18px sans-serif'; ctx.textAlign='center'; ctx.fillText(contact.charAt(0).toUpperCase(), 54, 65); }
          ctx.restore();
          ctx.textAlign = 'left'; ctx.fillStyle = '#ffffff'; ctx.font = 'bold 20px sans-serif'; ctx.fillText(contact, 90, 56);
          ctx.font = '14px sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.fillText(status + ' • ' + app, 90, 76);

          // Messages
          var y = 122;
          msgs.forEach(function(m) {
            ctx.font = '17px sans-serif';
            var words = m.text.split(' '), lines = [], line = '';
            words.forEach(function(wd) {
              var t = line + (line ? ' ' : '') + wd;
              if (ctx.measureText(t).width > 310 && line) { lines.push(line); line = wd; } else line = t;
            });
            if (line) lines.push(line);
            var bw = Math.min(340, Math.max(110, Math.max.apply(null, lines.map(function(l){ return ctx.measureText(l).width; })) + 34));
            var bh = lines.length * 24 + 28;
            var bx = m.side === 'right' ? (w - bw - 18) : 18;
            ctx.fillStyle = m.side === 'right' ? (dark ? '#005c4b' : sentCol) : (dark ? '#202c33' : '#ffffff');
            roundR(bx, y, bw, bh, 14); ctx.fill();
            ctx.fillStyle = (m.side === 'right' && sentCol === '#007aff') || dark ? '#ffffff' : '#111827';
            lines.forEach(function(ln, li){ ctx.fillText(ln, bx + 14, y + 26 + li*24); });
            ctx.font = '11px sans-serif'; ctx.fillStyle = 'rgba(148,163,184,0.9)';
            ctx.fillText(m.time + (m.side === 'right' ? ' ✓✓' : ''), bx + bw - 68, y + bh - 8);
            y += bh + 14;
          });

          // Bottom Input Bar
          ctx.fillStyle = dark ? '#1f2c34' : '#ffffff';
          ctx.fillRect(0, h - 64, w, 64);
          ctx.fillStyle = dark ? '#2a3942' : '#f1f5f9';
          roundR(18, h - 50, w - 90, 38, 19); ctx.fill();
          ctx.fillStyle = '#94a3b8'; ctx.font = '15px sans-serif'; ctx.fillText('Message...', 36, h - 26);
          ctx.fillStyle = headerCol; ctx.beginPath(); ctx.arc(w - 38, h - 31, 19, 0, Math.PI*2); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = 'bold 16px sans-serif'; ctx.fillText('➤', w - 45, h - 25);
        }
        document.getElementById(p + '-add').addEventListener('click', function() {
          var txt = document.getElementById(p + '-msg-in').value.trim();
          if (!txt) return;
          msgs.push({ side: document.getElementById(p + '-side').value, text: txt, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
          document.getElementById(p + '-msg-in').value = '';
          draw();
        });
        document.getElementById(p + '-clear').addEventListener('click', function(){ msgs = []; draw(); });
        [p+'-contact', p+'-status', p+'-theme'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); document.getElementById(id).addEventListener('change', draw); });
        document.getElementById(p + '-dl').addEventListener('click', function(){ var a = document.createElement('a'); a.download = 'smarthub-' + p + '.png'; a.href = canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  };
}

function makeCallScreenTool(opts) {
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Caller Name</label><input type="text" class="form-control" id="${opts.p}-name" value="${opts.defName || 'Riya Verma'}"></div>
            <div class="form-group"><label class="form-label">Call State / Duration</label><input type="text" class="form-control" id="${opts.p}-dur" value="${opts.defDur || '04:28 • HD Voice'}"></div>
          </div>
          <div class="form-group"><label class="form-label">Caller Photo (Optional)</label><input type="file" class="form-control" id="${opts.p}-av" accept="image/*"></div>
          <button type="button" class="btn btn-primary" id="${opts.p}-dl" style="width:100%;">⬇ Download Call Screen PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="${opts.p}-canvas" width="540" height="880" style="max-width:100%; max-height:520px; width:auto; border-radius:16px; margin:0 auto;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.p}', app = '${opts.app}', bg1 = '${opts.bg1 || '#0f172a'}', bg2 = '${opts.bg2 || '#1e3a8a'}';
        var canvas = document.getElementById(p + '-canvas'), ctx = canvas.getContext('2d'), av = null;
        document.getElementById(p + '-av').addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ var im=new Image(); im.onload=function(){ av=im; draw(); }; im.src=ev.target.result; }; r.readAsDataURL(e.target.files[0]);
        });
        function draw() {
          var w = canvas.width, h = canvas.height, name = document.getElementById(p+'-name').value || 'Caller', dur = document.getElementById(p+'-dur').value || 'Calling...';
          var g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, bg1); g.addColorStop(1, bg2);
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
          if (av) { ctx.save(); ctx.globalAlpha = 0.25; ctx.filter = 'blur(18px)'; ctx.drawImage(av, 0, 0, w, h); ctx.restore(); }
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = '15px sans-serif'; ctx.fillText(app + ' Encrypted Call', w/2, 60);
          ctx.save(); ctx.beginPath(); ctx.arc(w/2, 240, 88, 0, Math.PI*2); ctx.clip();
          if (av) ctx.drawImage(av, w/2-88, 152, 176, 176); else { ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fillRect(w/2-88, 152, 176, 176); ctx.font='bold 64px sans-serif'; ctx.fillStyle='#fff'; ctx.fillText(name.charAt(0).toUpperCase(), w/2, 262); }
          ctx.restore();
          ctx.fillStyle = '#fff'; ctx.font = 'bold 34px sans-serif'; ctx.fillText(name, w/2, 380);
          ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '20px sans-serif'; ctx.fillText(dur, w/2, 418);
          // Bottom call action circles
          [{x:130,c:'rgba(255,255,255,0.2)',t:'🔇'},{x:270,c:'#ef4444',t:'📞'},{x:410,c:'rgba(255,255,255,0.2)',t:'🔊'}].forEach(function(b){
            ctx.fillStyle = b.c; ctx.beginPath(); ctx.arc(b.x, h - 120, 38, 0, Math.PI*2); ctx.fill();
            ctx.font = '28px sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText(b.t, b.x, h - 110);
          });
        }
        [p+'-name', p+'-dur'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById(p + '-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='smarthub-'+p+'.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  };
}

function makeDatingProfileTool(opts) {
  return {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group"><label class="form-label">Name &amp; Age</label><input type="text" class="form-control" id="${opts.p}-name" value="Ananya, 24"></div>
            <div class="form-group"><label class="form-label">Job / City</label><input type="text" class="form-control" id="${opts.p}-sub" value="Product Designer • 3 km away"></div>
          </div>
          <div class="form-group"><label class="form-label">Bio / Prompt Answer</label><textarea class="form-control" id="${opts.p}-bio" rows="3">Coffee lover ☕ Weekend mountain hiker 🏔️ Looking for someone who laughs at bad puns.</textarea></div>
          <div class="form-group"><label class="form-label">Profile Photo</label><input type="file" class="form-control" id="${opts.p}-photo" accept="image/*"></div>
          <button type="button" class="btn btn-primary" id="${opts.p}-dl" style="width:100%;">⬇ Download Profile Card PNG</button>
        </div>
        <div class="workspace-col"><div class="result-box" style="text-align:center;"><canvas id="${opts.p}-canvas" width="560" height="820" style="max-width:100%; max-height:520px; width:auto; border-radius:16px; margin:0 auto;"></canvas></div></div>
      </div>
    `,
    script: `
      (function() {
        var p = '${opts.p}', accent = '${opts.accent}', app = '${opts.app}';
        var canvas = document.getElementById(p + '-canvas'), ctx = canvas.getContext('2d'), img = null;
        document.getElementById(p + '-photo').addEventListener('change', function(e){
          if (!e.target.files.length) return;
          var r = new FileReader(); r.onload = function(ev){ var im=new Image(); im.onload=function(){ img=im; draw(); }; im.src=ev.target.result; }; r.readAsDataURL(e.target.files[0]);
        });
        function draw() {
          var w = canvas.width, h = canvas.height;
          var g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, accent); g.addColorStop(1, '#1e1b4b');
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
          if (img) ctx.drawImage(img, 0, 0, w, h * 0.72);
          var ov = ctx.createLinearGradient(0, h*0.45, 0, h); ov.addColorStop(0, 'rgba(0,0,0,0)'); ov.addColorStop(0.55, 'rgba(15,23,42,0.92)'); ov.addColorStop(1, '#0f172a');
          ctx.fillStyle = ov; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = accent; ctx.font = 'bold 16px sans-serif'; ctx.fillText(app + ' Profile', 28, 38);
          ctx.fillStyle = '#ffffff'; ctx.font = 'bold 34px sans-serif'; ctx.fillText(document.getElementById(p+'-name').value || 'Name', 28, h - 220);
          ctx.fillStyle = '#cbd5e1'; ctx.font = '18px sans-serif'; ctx.fillText(document.getElementById(p+'-sub').value || '', 28, h - 188);
          var words = (document.getElementById(p+'-bio').value || '').split(' '), line = '', y = h - 140;
          ctx.font = '19px sans-serif'; ctx.fillStyle = '#f8fafc';
          words.forEach(function(wd){ var t=line+(line?' ':'')+wd; if(ctx.measureText(t).width>w-56&&line){ctx.fillText(line,28,y);y+=26;line=wd;} else line=t; });
          if (line) ctx.fillText(line, 28, y);
          ctx.textAlign = 'center'; ctx.font = '28px sans-serif'; ctx.fillText('❌      ⭐      ❤️', w/2, h - 32); ctx.textAlign = 'left';
        }
        [p+'-name', p+'-sub', p+'-bio'].forEach(function(id){ document.getElementById(id).addEventListener('input', draw); });
        document.getElementById(p + '-dl').addEventListener('click', function(){ var a=document.createElement('a'); a.download='smarthub-'+p+'.png'; a.href=canvas.toDataURL('image/png'); a.click(); });
        draw();
      })();
    `
  };
}

module.exports = {
  "fake-chat-generator": makeChatStudioTool({ p: 'fcg', title: 'Fake Chat Generator', app: 'Universal Chat', headerCol: '#2563eb', sentCol: '#2563eb', bgCol: '#f1f5f9' }),
  "whatsapp-chat-generator": makeChatStudioTool({ p: 'wac', title: 'WhatsApp Chat Generator', app: 'WhatsApp', headerCol: '#075e54', sentCol: '#dcf8c6', bgCol: '#efeae2' }),
  "imessage-chat-generator": makeChatStudioTool({ p: 'imc', title: 'iMessage Chat Generator', app: 'iMessage', headerCol: '#f8fafc', sentCol: '#007aff', bgCol: '#ffffff' }),
  "android-text-message-generator": makeChatStudioTool({ p: 'andm', title: 'Android SMS Generator', app: 'Google Messages', headerCol: '#1d4ed8', sentCol: '#dbeafe', bgCol: '#f8fafc' }),
  "telegram-chat-generator": makeChatStudioTool({ p: 'tgc', title: 'Telegram Chat Generator', app: 'Telegram', headerCol: '#0088cc', sentCol: '#effdde', bgCol: '#d6e9c6' }),
  "discord-message-generator": makeChatStudioTool({ p: 'dcm', title: 'Discord Message Generator', app: 'Discord', headerCol: '#5865f2', sentCol: '#5865f2', bgCol: '#313338' }),
  "discord-dm-generator": makeChatStudioTool({ p: 'dcdm', title: 'Discord DM Generator', app: 'Discord DM', headerCol: '#5865f2', sentCol: '#5865f2', bgCol: '#2b2d31' }),
  "discord-profile-generator": makeChatStudioTool({ p: 'dcpr', title: 'Discord Profile Generator', app: 'Discord Profile', headerCol: '#5865f2', sentCol: '#5865f2', bgCol: '#1e1f22', defStatus: 'Playing Valorant • Custom Bio' }),
  "instagram-dm-generator": makeChatStudioTool({ p: 'igdm', title: 'Instagram DM Generator', app: 'Instagram Direct', headerCol: '#e1306c', sentCol: '#007aff', bgCol: '#ffffff' }),
  "tiktok-dm-generator": makeChatStudioTool({ p: 'ttdm', title: 'TikTok DM Generator', app: 'TikTok Messages', headerCol: '#111827', sentCol: '#fe2c55', bgCol: '#ffffff' }),
  "twitter-dm-generator": makeChatStudioTool({ p: 'twdm', title: 'Twitter / X DM Generator', app: 'X Direct', headerCol: '#1d9bf0', sentCol: '#1d9bf0', bgCol: '#ffffff' }),
  "messenger-chat-generator": makeChatStudioTool({ p: 'msgc', title: 'Messenger Chat Generator', app: 'Messenger', headerCol: '#0084ff', sentCol: '#0084ff', bgCol: '#ffffff' }),
  "snapchat-chat-generator": makeChatStudioTool({ p: 'scc', title: 'Snapchat Chat Generator', app: 'Snapchat', headerCol: '#eab308', sentCol: '#ef4444', bgCol: '#ffffff' }),
  "snapchat-caption-maker": makeChatStudioTool({ p: 'sccm', title: 'Snapchat Caption Maker', app: 'Snap Caption', headerCol: '#eab308', sentCol: '#111827', bgCol: '#fef9c3' }),
  "teams-chat-generator": makeChatStudioTool({ p: 'tmc', title: 'Microsoft Teams Chat Generator', app: 'MS Teams', headerCol: '#4f46e5', sentCol: '#e0e7ff', bgCol: '#f8fafc' }),
  "chatgpt-conversation-generator": makeChatStudioTool({ p: 'cgpt', title: 'ChatGPT Conversation Generator', app: 'ChatGPT', headerCol: '#10a37f', sentCol: '#10a37f', bgCol: '#ffffff', defContact: 'ChatGPT-4', defStatus: 'AI Assistant', m1: 'How can I help you today?', m2: 'Write a viral caption for my travel photo!', m3: 'Here are 3 crisp travel captions for you ✨' }),
  "fake-twitch-chat-generator": makeChatStudioTool({ p: 'ftwc', title: 'Fake Twitch Chat Generator', app: 'Twitch Chat', headerCol: '#9146ff', sentCol: '#9146ff', bgCol: '#18181b' }),
  "tinder-chat-generator": makeChatStudioTool({ p: 'tdc', title: 'Tinder Chat Generator', app: 'Tinder Match', headerCol: '#fe3c72', sentCol: '#fe3c72', bgCol: '#ffffff' }),

  "whatsapp-call-screen-generator": makeCallScreenTool({ p: 'wacall', title: 'WhatsApp Call Screen', app: 'WhatsApp', bg1: '#075e54', bg2: '#128c7e' }),
  "whatsapp-status-generator": makeCallScreenTool({ p: 'wast', title: 'WhatsApp Status Maker', app: 'WhatsApp Status', bg1: '#065f46', bg2: '#0f172a', defDur: 'Today, 12:45 PM' }),
  "instagram-call-screen-generator": makeCallScreenTool({ p: 'igcall', title: 'Instagram Call Screen', app: 'Instagram Audio', bg1: '#833ab4', bg2: '#fd1d1d' }),
  "facetime-call-screen-generator": makeCallScreenTool({ p: 'ftcall', title: 'FaceTime Call Screen', app: 'FaceTime', bg1: '#15803d', bg2: '#0f172a' }),
  "discord-call-screen-generator": makeCallScreenTool({ p: 'dccall', title: 'Discord Call Screen', app: 'Discord Voice', bg1: '#313338', bg2: '#5865f2' }),
  "iphone-call-screen-generator": makeCallScreenTool({ p: 'ipcall', title: 'iPhone Call Screen', app: 'iOS Phone', bg1: '#1e293b', bg2: '#0f172a' }),
  "iphone-call-history-generator": makeChatStudioTool({ p: 'ipch', title: 'iPhone Call History Generator', app: 'Recents', headerCol: '#0f172a', sentCol: '#2563eb', bgCol: '#ffffff', defContact: 'Recent Calls', defStatus: 'All • Missed', m1: 'Incoming Call — Mom (12m)', m2: 'Outgoing Call — Alex (4m)', m3: 'Missed Call — Office' }),

  "hinge-profile-generator": makeDatingProfileTool({ p: 'hinge', title: 'Hinge Profile Generator', app: 'Hinge', accent: '#6d28d9' }),
  "tinder-profile-generator": makeDatingProfileTool({ p: 'tinder', title: 'Tinder Profile Generator', app: 'Tinder', accent: '#fe3c72' }),
  "bumble-profile-generator": makeDatingProfileTool({ p: 'bumble', title: 'Bumble Profile Generator', app: 'Bumble', accent: '#f59e0b' })
};
