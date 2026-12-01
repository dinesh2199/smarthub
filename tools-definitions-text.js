/**
 * Workspace definitions & client-side scripts for Text Tools (5 tools)
 */

module.exports = {
  // 23. Word Counter
  "word-counter": {
    extraHead: ``,
    renderWorkspace: () => `
      <div style="display:flex; flex-direction:column; gap:1.5rem;">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value" id="wc-words">0</div>
            <div class="stat-label">Words</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="wc-chars">0</div>
            <div class="stat-label">Characters</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="wc-chars-nospace">0</div>
            <div class="stat-label">Chars (No Spaces)</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="wc-sentences">0</div>
            <div class="stat-label">Sentences</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="wc-paragraphs">0</div>
            <div class="stat-label">Paragraphs</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="wc-reading-time">0 min</div>
            <div class="stat-label">Reading Time</div>
          </div>
        </div>

        <div class="editor-wrapper">
          <div class="editor-header">
            <span>Live Text Editor</span>
            <div class="editor-actions">
              <button class="btn btn-sm btn-secondary" id="btn-wc-sample">Sample Text</button>
              <button class="btn btn-sm btn-secondary" id="btn-wc-clear">Clear</button>
              <button class="btn btn-sm btn-primary" id="btn-wc-copy">Copy</button>
            </div>
          </div>
          <textarea class="editor-textarea" id="wc-input" placeholder="Type or paste your content here to inspect words, character count and reading metrics in real time..."></textarea>
        </div>

        <div class="result-box" style="margin-top:1rem;">
          <h4 style="font-size:0.9375rem; font-weight:700; margin-bottom:0.75rem;">Top Repeated Keywords</h4>
          <div id="wc-keywords" style="display:flex; flex-wrap:wrap; gap:0.5rem; color:var(--text-muted); font-size:0.875rem;">
            <span>Start typing to view keyword densities.</span>
          </div>
        </div>
      </div>
    `,
    script: `
      const textarea = document.getElementById('wc-input');
      const btnClear = document.getElementById('btn-wc-clear');
      const btnSample = document.getElementById('btn-wc-sample');
      const btnCopy = document.getElementById('btn-wc-copy');

      textarea.addEventListener('input', updateStats);
      btnClear.addEventListener('click', () => { textarea.value = ''; updateStats(); });
      btnSample.addEventListener('click', () => {
        textarea.value = "SmartHub is an all-in-one suite of modern online tools designed for developers, students, and everyday users. Our tools run directly inside your web browser, ensuring instant performance, zero uploads, and total data privacy. From image manipulation to financial calculators, PDF processing, and QR code generation, SmartHub provides everything you need in one smart place.";
        updateStats();
      });
      btnCopy.addEventListener('click', () => copyToClipboard(textarea.value, btnCopy));

      function updateStats() {
        const text = textarea.value;
        const trimmed = text.trim();

        const words = trimmed ? (trimmed.match(/\\b\\S+\\b/g) || []).length : 0;
        const chars = text.length;
        const charsNoSpace = text.replace(/\\s/g, '').length;
        const sentences = trimmed ? (trimmed.match(/[^.!?]+[.!?]+(\\s|$)/g) || []).length || (trimmed.length ? 1 : 0) : 0;
        const paragraphs = trimmed ? trimmed.split(/\\n+/).filter(p => p.trim().length > 0).length : 0;
        const readingTimeMin = Math.ceil(words / 200);

        document.getElementById('wc-words').textContent = words.toLocaleString();
        document.getElementById('wc-chars').textContent = chars.toLocaleString();
        document.getElementById('wc-chars-nospace').textContent = charsNoSpace.toLocaleString();
        document.getElementById('wc-sentences').textContent = sentences.toLocaleString();
        document.getElementById('wc-paragraphs').textContent = paragraphs.toLocaleString();
        document.getElementById('wc-reading-time').textContent = (readingTimeMin <= 1 ? '< 1' : readingTimeMin) + ' min';

        // Keyword density
        if (words > 0) {
          const rawTokens = (text.toLowerCase().match(/\\b[a-z]{3,}\\b/g) || []);
          const stopWords = new Set(['the','and','for','that','this','with','you','are','from','our','all','one']);
          const freq = {};
          rawTokens.forEach(t => {
            if (!stopWords.has(t)) freq[t] = (freq[t] || 0) + 1;
          });
          const sorted = Object.entries(freq).sort((a,b) => b[1] - a[1]).slice(0, 6);
          const kwContainer = document.getElementById('wc-keywords');
          if (sorted.length > 0) {
            kwContainer.innerHTML = sorted.map(([k, cnt]) => \`
              <span class="badge badge-primary" style="font-size:0.8125rem; text-transform:none;">
                \${k} <strong style="margin-left:4px;">(\${cnt})</strong>
              </span>
            \`).join('');
          } else {
            kwContainer.textContent = 'Keep typing to uncover recurring terms.';
          }
        }
      }
    `
  },

  // 24. Character Counter
  "character-counter": {
    extraHead: ``,
    renderWorkspace: () => `
      <div style="display:flex; flex-direction:column; gap:1.5rem;">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value" id="cc-total">0</div>
            <div class="stat-label">Total Characters</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="cc-nospace">0</div>
            <div class="stat-label">No Spaces</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="cc-letters">0</div>
            <div class="stat-label">Letters</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="cc-digits">0</div>
            <div class="stat-label">Digits</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="cc-spaces">0</div>
            <div class="stat-label">Spaces</div>
          </div>
          <div class="stat-card">
            <div class="stat-value" id="cc-bytes">0 B</div>
            <div class="stat-label">Byte Size</div>
          </div>
        </div>

        <div class="editor-wrapper">
          <div class="editor-header">
            <span>Character Inspector</span>
            <div class="editor-actions">
              <button class="btn btn-sm btn-secondary" id="btn-cc-clear">Clear</button>
              <button class="btn btn-sm btn-primary" id="btn-cc-copy">Copy</button>
            </div>
          </div>
          <textarea class="editor-textarea" id="cc-input" placeholder="Type or paste text to track character counts and social media post length limits..."></textarea>
        </div>

        <div class="result-box">
          <h4 style="font-size:1rem; font-weight:700; margin-bottom:1rem;">Social Media Limit Trackers</h4>
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.875rem; font-weight:600; margin-bottom:0.25rem;">
                <span>Twitter / X (<span id="tw-count">0</span> / 280)</span>
                <span id="tw-rem" style="color:var(--text-muted);">280 left</span>
              </div>
              <div style="height:8px; background:var(--border-color); border-radius:4px; overflow:hidden;">
                <div id="tw-bar" style="height:100%; width:0%; background:var(--primary); transition:width 0.2s;"></div>
              </div>
            </div>

            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.875rem; font-weight:600; margin-bottom:0.25rem;">
                <span>Single SMS (<span id="sms-count">0</span> / 160)</span>
                <span id="sms-rem" style="color:var(--text-muted);">160 left</span>
              </div>
              <div style="height:8px; background:var(--border-color); border-radius:4px; overflow:hidden;">
                <div id="sms-bar" style="height:100%; width:0%; background:var(--secondary); transition:width 0.2s;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      const textarea = document.getElementById('cc-input');
      const btnClear = document.getElementById('btn-cc-clear');
      const btnCopy = document.getElementById('btn-cc-copy');

      textarea.addEventListener('input', updateCounts);
      btnClear.addEventListener('click', () => { textarea.value = ''; updateCounts(); });
      btnCopy.addEventListener('click', () => copyToClipboard(textarea.value, btnCopy));

      function updateCounts() {
        const text = textarea.value;
        const total = text.length;
        const noSpace = text.replace(/\\s/g, '').length;
        const letters = (text.match(/[a-zA-Z]/g) || []).length;
        const digits = (text.match(/[0-9]/g) || []).length;
        const spaces = (text.match(/\\s/g) || []).length;
        const bytes = new Blob([text]).size;

        document.getElementById('cc-total').textContent = total.toLocaleString();
        document.getElementById('cc-nospace').textContent = noSpace.toLocaleString();
        document.getElementById('cc-letters').textContent = letters.toLocaleString();
        document.getElementById('cc-digits').textContent = digits.toLocaleString();
        document.getElementById('cc-spaces').textContent = spaces.toLocaleString();
        document.getElementById('cc-bytes').textContent = bytes + ' B';

        // Twitter tracker
        const twLeft = 280 - total;
        document.getElementById('tw-count').textContent = total;
        const twRemEl = document.getElementById('tw-rem');
        twRemEl.textContent = twLeft >= 0 ? twLeft + ' left' : Math.abs(twLeft) + ' over limit';
        twRemEl.style.color = twLeft >= 0 ? 'var(--text-muted)' : 'var(--danger)';
        const twPct = Math.min(100, Math.round((total / 280) * 100));
        const twBar = document.getElementById('tw-bar');
        twBar.style.width = twPct + '%';
        twBar.style.background = twLeft >= 0 ? 'var(--primary)' : 'var(--danger)';

        // SMS tracker
        const smsLeft = 160 - total;
        document.getElementById('sms-count').textContent = total;
        const smsRemEl = document.getElementById('sms-rem');
        smsRemEl.textContent = smsLeft >= 0 ? smsLeft + ' left' : Math.abs(smsLeft) + ' over';
        smsRemEl.style.color = smsLeft >= 0 ? 'var(--text-muted)' : 'var(--danger)';
        const smsPct = Math.min(100, Math.round((total / 160) * 100));
        const smsBar = document.getElementById('sms-bar');
        smsBar.style.width = smsPct + '%';
        smsBar.style.background = smsLeft >= 0 ? 'var(--secondary)' : 'var(--danger)';
      }
    `
  },

  // 25. Case Converter
  "case-converter": {
    extraHead: ``,
    renderWorkspace: () => `
      <div style="display:flex; flex-direction:column; gap:1.5rem;">
        <div class="editor-wrapper">
          <div class="editor-header">
            <span>Input Text</span>
            <div class="editor-actions">
              <button class="btn btn-sm btn-secondary" id="btn-case-clear">Clear</button>
              <button class="btn btn-sm btn-primary" id="btn-case-copy">Copy Result</button>
            </div>
          </div>
          <textarea class="editor-textarea" id="case-textarea" rows="6" placeholder="Type or paste your text here to transform cases..."></textarea>
        </div>

        <div class="result-box">
          <h4 style="font-size:0.9375rem; font-weight:700; margin-bottom:1rem;">Select Target Case</h4>
          <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
            <button class="btn btn-secondary case-btn" data-mode="upper">UPPERCASE</button>
            <button class="btn btn-secondary case-btn" data-mode="lower">lowercase</button>
            <button class="btn btn-secondary case-btn" data-mode="title">Title Case</button>
            <button class="btn btn-secondary case-btn" data-mode="sentence">Sentence case</button>
            <button class="btn btn-secondary case-btn" data-mode="capitalized">Capitalized Case</button>
            <button class="btn btn-secondary case-btn" data-mode="camel">camelCase</button>
            <button class="btn btn-secondary case-btn" data-mode="snake">snake_case</button>
            <button class="btn btn-secondary case-btn" data-mode="kebab">kebab-case</button>
            <button class="btn btn-secondary case-btn" data-mode="constant">CONSTANT_CASE</button>
          </div>
        </div>
      </div>
    `,
    script: `
      const textarea = document.getElementById('case-textarea');
      const btnClear = document.getElementById('btn-case-clear');
      const btnCopy = document.getElementById('btn-case-copy');

      btnClear.addEventListener('click', () => textarea.value = '');
      btnCopy.addEventListener('click', () => copyToClipboard(textarea.value, btnCopy));

      document.querySelectorAll('.case-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.mode;
          const text = textarea.value;
          if (!text) {
            showToast('Please enter some text first', 'info');
            return;
          }

          let res = text;
          switch (mode) {
            case 'upper':
              res = text.toUpperCase();
              break;
            case 'lower':
              res = text.toLowerCase();
              break;
            case 'title':
              res = text.toLowerCase().replace(/\\b[a-z]/g, c => c.toUpperCase());
              break;
            case 'sentence':
              res = text.toLowerCase().replace(/(^\\s*|[.!?]\\s+)([a-z])/g, (m, p1, p2) => p1 + p2.toUpperCase());
              break;
            case 'capitalized':
              res = text.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
              break;
            case 'camel':
              res = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
              break;
            case 'snake':
              res = text.trim().toLowerCase().replace(/[\\s\\W-]+/g, '_');
              break;
            case 'kebab':
              res = text.trim().toLowerCase().replace(/[\\s\\W_]+/g, '-');
              break;
            case 'constant':
              res = text.trim().toUpperCase().replace(/[\\s\\W-]+/g, '_');
              break;
          }

          textarea.value = res;
          showToast('Converted to ' + btn.textContent, 'success');
        });
      });
    `
  },

  // 26. Remove Extra Spaces
  "remove-extra-spaces": {
    extraHead: ``,
    renderWorkspace: () => `
      <div style="display:flex; flex-direction:column; gap:1.5rem;">
        <div class="editor-wrapper">
          <div class="editor-header">
            <span>Messy Text Input</span>
            <div class="editor-actions">
              <button class="btn btn-sm btn-secondary" id="btn-spaces-sample">Sample</button>
              <button class="btn btn-sm btn-secondary" id="btn-spaces-clear">Clear</button>
              <button class="btn btn-sm btn-primary" id="btn-spaces-copy">Copy Cleaned</button>
            </div>
          </div>
          <textarea class="editor-textarea" id="spaces-input" rows="7" placeholder="Paste your text with unwanted duplicate spaces, trailing lines or tab characters..."></textarea>
        </div>

        <div class="result-box">
          <h4 style="font-size:0.9375rem; font-weight:700; margin-bottom:1rem;">Space Cleaning Options</h4>
          <div style="display:flex; flex-direction:column; gap:0.75rem; margin-bottom:1.5rem;">
            <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
              <input type="checkbox" id="opt-consecutive" checked>
              <span>Collapse consecutive spaces into single space</span>
            </label>
            <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
              <input type="checkbox" id="opt-lines-trim" checked>
              <span>Trim leading and trailing whitespace on each line</span>
            </label>
            <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
              <input type="checkbox" id="opt-blank-lines" checked>
              <span>Remove consecutive blank empty lines</span>
            </label>
            <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
              <input type="checkbox" id="opt-single-line">
              <span>Remove all line breaks (Flatten into one continuous paragraph)</span>
            </label>
          </div>

          <button class="btn btn-primary" id="btn-clean-spaces" style="width:100%;">
            Clean & Remove Extra Spaces
          </button>
        </div>
      </div>
    `,
    script: `
      const textarea = document.getElementById('spaces-input');
      const btnClean = document.getElementById('btn-clean-spaces');
      const btnClear = document.getElementById('btn-spaces-clear');
      const btnSample = document.getElementById('btn-spaces-sample');
      const btnCopy = document.getElementById('btn-spaces-copy');

      btnSample.addEventListener('click', () => {
        textarea.value = "   This    is   a    sample   sentence   with    too   many   spaces.   \\n\\n\\n\\nAnd   several    blank    lines   below  it.   \\n\\n   Clean    it   up   easily!   ";
      });

      btnClear.addEventListener('click', () => textarea.value = '');
      btnCopy.addEventListener('click', () => copyToClipboard(textarea.value, btnCopy));

      btnClean.addEventListener('click', () => {
        let text = textarea.value;
        if (!text) return;

        const origLen = text.length;

        if (document.getElementById('opt-lines-trim').checked) {
          text = text.split('\\n').map(l => l.trim()).join('\\n');
        }

        if (document.getElementById('opt-consecutive').checked) {
          text = text.replace(/[^\\S\\r\\n]+/g, ' ');
        }

        if (document.getElementById('opt-blank-lines').checked) {
          text = text.replace(/\\n\\s*\\n/g, '\\n\\n').replace(/\\n{3,}/g, '\\n\\n').trim();
        }

        if (document.getElementById('opt-single-line').checked) {
          text = text.replace(/\\r?\\n|\\r/g, ' ').replace(/\\s+/g, ' ').trim();
        }

        textarea.value = text;
        const saved = origLen - text.length;
        showToast('Cleaned! Removed ' + Math.max(0, saved) + ' redundant character(s).', 'success');
      });
    `
  },

  // 27. Text to Speech
  "text-to-speech": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label">Text to Read Aloud</label>
            <textarea class="form-control" id="tts-text" rows="6" placeholder="Enter text you want the voice synthesizer to read aloud...">Welcome to SmartHub. Everything You Need, All in One Smart Place.</textarea>
          </div>

          <div class="form-group">
            <label class="form-label">Voice Selection</label>
            <select class="form-control" id="tts-voice"></select>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Speed / Rate: <strong id="tts-rate-val">1.0x</strong></label>
              <input type="range" class="range-slider" id="tts-rate" min="0.5" max="2" step="0.1" value="1">
            </div>
            <div class="form-group">
              <label class="form-label">Pitch: <strong id="tts-pitch-val">1.0</strong></label>
              <input type="range" class="range-slider" id="tts-pitch" min="0.5" max="1.5" step="0.1" value="1">
            </div>
          </div>

          <div style="display:flex; gap:0.5rem; margin-top:1rem;">
            <button class="btn btn-primary" id="btn-tts-play" style="flex:1;">
              ▶ Speak Text
            </button>
            <button class="btn btn-secondary" id="btn-tts-pause" style="width:90px;">
              ⏸ Pause
            </button>
            <button class="btn btn-secondary" id="btn-tts-stop" style="width:90px; color:var(--danger);">
              ⏹ Stop
            </button>
          </div>
        </div>

        <div class="workspace-col">
          <div class="result-box" style="height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
            <div id="tts-visualizer" style="width:64px; height:64px; border-radius:50%; background:var(--gradient-subtle); display:flex; align-items:center; justify-content:center; color:var(--primary); margin-bottom:1rem; transition:transform 0.3s;">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </div>
            <h4 id="tts-status" style="font-size:1.15rem; font-weight:700; margin-bottom:0.25rem;">Voice Engine Ready</h4>
            <p style="font-size:0.875rem; color:var(--text-muted); max-width:280px;" id="tts-current-sentence">Click Speak Text to start audio speech playback.</p>
          </div>
        </div>
      </div>
    `,
    script: `
      const synth = window.speechSynthesis;
      const textInput = document.getElementById('tts-text');
      const voiceSelect = document.getElementById('tts-voice');
      const rateInput = document.getElementById('tts-rate');
      const pitchInput = document.getElementById('tts-pitch');
      const rateVal = document.getElementById('tts-rate-val');
      const pitchVal = document.getElementById('tts-pitch-val');
      const btnPlay = document.getElementById('btn-tts-play');
      const btnPause = document.getElementById('btn-tts-pause');
      const btnStop = document.getElementById('btn-tts-stop');
      const statusEl = document.getElementById('tts-status');
      const visualizer = document.getElementById('tts-visualizer');

      let voices = [];

      function populateVoices() {
        if (!synth) return;
        voices = synth.getVoices();
        voiceSelect.innerHTML = voices.map((v, i) => \`
          <option value="\${i}">\${v.name} (\${v.lang})</option>
        \`).join('');
      }

      populateVoices();
      if (synth && synth.onvoiceschanged !== undefined) {
        synth.onvoiceschanged = populateVoices;
      }

      rateInput.addEventListener('input', e => rateVal.textContent = e.target.value + 'x');
      pitchInput.addEventListener('input', e => pitchVal.textContent = e.target.value);

      btnPlay.addEventListener('click', () => {
        if (!synth) {
          showToast('Speech synthesis not supported in this browser.', 'error');
          return;
        }

        if (synth.paused) {
          synth.resume();
          statusEl.textContent = 'Speaking...';
          visualizer.style.transform = 'scale(1.2)';
          return;
        }

        synth.cancel();
        const text = textInput.value.trim();
        if (!text) {
          showToast('Please type some text to speak', 'error');
          return;
        }

        const utter = new SpeechSynthesisUtterance(text);
        if (voices[voiceSelect.value]) {
          utter.voice = voices[voiceSelect.value];
        }
        utter.rate = parseFloat(rateInput.value);
        utter.pitch = parseFloat(pitchInput.value);

        utter.onstart = () => {
          statusEl.textContent = 'Speaking...';
          visualizer.style.transform = 'scale(1.2)';
        };
        utter.onend = () => {
          statusEl.textContent = 'Finished Speaking';
          visualizer.style.transform = 'scale(1)';
        };
        utter.onerror = () => {
          statusEl.textContent = 'Voice Error';
          visualizer.style.transform = 'scale(1)';
        };

        synth.speak(utter);
      });

      btnPause.addEventListener('click', () => {
        if (synth.speaking && !synth.paused) {
          synth.pause();
          statusEl.textContent = 'Paused';
          visualizer.style.transform = 'scale(1)';
        }
      });

      btnStop.addEventListener('click', () => {
        synth.cancel();
        statusEl.textContent = 'Stopped';
        visualizer.style.transform = 'scale(1)';
      });
    `
  },

  // 6. Text to Handwriting Converter
  "text-to-handwriting": {
    extraHead: `<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Dancing+Script:wght@500;700&family=Indie+Flower&family=Kalam:wght@400;700&family=Shadows+Into+Light&display=swap" rel="stylesheet">`,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label">Enter Text / Assignment Notes</label>
            <textarea class="form-control" id="t2h-text" rows="7" placeholder="Type or paste your text here...">SmartHub makes online learning effortless!
Write assignments, letters, and study notes on realistic ruled notebook pages directly in your browser.</textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Handwriting Style</label>
              <select class="form-control" id="t2h-font">
                <option value="Caveat, cursive">Natural Pen (Caveat)</option>
                <option value="Kalam, cursive">Student Neat (Kalam)</option>
                <option value="Indie Flower, cursive">Casual Print (Indie Flower)</option>
                <option value="Shadows Into Light, cursive">Slim Marker</option>
                <option value="Dancing Script, cursive">Cursive Elegant</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Ink Color</label>
              <select class="form-control" id="t2h-ink">
                <option value="#1e3a8a">Ballpoint Blue</option>
                <option value="#111827">Gel Black</option>
                <option value="#dc2626">Red Pen</option>
                <option value="#15803d">Green Ink</option>
                <option value="#6d28d9">Purple Ink</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Paper Style</label>
              <select class="form-control" id="t2h-paper">
                <option value="ruled">Ruled Notebook + Margin</option>
                <option value="grid">Math Grid Paper</option>
                <option value="plain">Plain Cream Paper</option>
                <option value="white">Clean White A4</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Font Size: <span id="t2h-size-val">26px</span></label>
              <input type="range" class="range-slider" id="t2h-size" min="18" max="42" value="26">
            </div>
          </div>
          <button type="button" class="btn btn-primary" id="t2h-download" style="width:100%;">⬇ Download Handwritten Page (PNG)</button>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="padding:0.75rem; text-align:center;">
            <canvas id="t2h-canvas" width="800" height="1040" style="width:100%; border-radius:8px; border:1px solid var(--border-color); background:#fff;"></canvas>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var textEl = document.getElementById('t2h-text');
        var fontEl = document.getElementById('t2h-font');
        var inkEl = document.getElementById('t2h-ink');
        var paperEl = document.getElementById('t2h-paper');
        var sizeEl = document.getElementById('t2h-size');
        var sizeVal = document.getElementById('t2h-size-val');
        var canvas = document.getElementById('t2h-canvas');
        var ctx = canvas.getContext('2d');

        function renderPage() {
          var w = canvas.width, h = canvas.height;
          var paper = paperEl.value;
          var fontSize = parseInt(sizeEl.value, 10);
          var lineH = Math.round(fontSize * 1.48);
          sizeVal.textContent = fontSize + 'px';

          ctx.fillStyle = (paper === 'white') ? '#ffffff' : '#fefdf5';
          ctx.fillRect(0, 0, w, h);

          if (paper === 'ruled') {
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 1;
            for (var y = 100; y < h - 40; y += lineH) {
              ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
            }
            ctx.strokeStyle = '#fca5a5';
            ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(86, 0); ctx.lineTo(86, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(91, 0); ctx.lineTo(91, h); ctx.stroke();
          } else if (paper === 'grid') {
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1;
            for (var gx = 28; gx < w; gx += 28) {
              ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
            }
            for (var gy = 28; gy < h; gy += 28) {
              ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
            }
          }

          ctx.fillStyle = inkEl.value;
          ctx.font = fontSize + 'px ' + fontEl.value;
          ctx.textBaseline = 'alphabetic';
          var startX = paper === 'ruled' ? 106 : 48;
          var maxW = w - startX - 40;
          var curY = 94;

          var paragraphs = (textEl.value || '').split('\\n');
          paragraphs.forEach(function(para) {
            var words = para.split(' ');
            var line = '';
            for (var i = 0; i < words.length; i++) {
              var test = line + (line ? ' ' : '') + words[i];
              if (ctx.measureText(test).width > maxW && line) {
                if (curY < h - 30) ctx.fillText(line, startX, curY);
                curY += lineH;
                line = words[i];
              } else {
                line = test;
              }
            }
            if (line && curY < h - 30) ctx.fillText(line, startX, curY);
            curY += lineH;
          });
        }

        [textEl, fontEl, inkEl, paperEl, sizeEl].forEach(function(el) {
          el.addEventListener('input', renderPage);
          el.addEventListener('change', renderPage);
        });
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(renderPage);
        }
        renderPage();

        document.getElementById('t2h-download').addEventListener('click', function() {
          var a = document.createElement('a');
          a.download = 'smarthub-handwriting.png';
          a.href = canvas.toDataURL('image/png');
          a.click();
          showToast('Handwritten page downloaded! ✍️', 'success');
        });
      })();
    `
  },

  // 7. Handwriting to Font Converter
  "handwriting-to-font": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label">Select Character to Draw (<span id="h2f-cur-char" style="color:var(--primary); font-weight:800;">A</span>)</label>
            <div id="h2f-glyph-pills" style="display:flex; flex-wrap:wrap; gap:0.3rem; max-height:130px; overflow-y:auto; padding:0.4rem; background:var(--bg-surface-alt); border-radius:var(--radius-md); border:1px solid var(--border-color);"></div>
          </div>
          <div style="text-align:center;">
            <canvas id="h2f-pad" width="240" height="240" style="background:#ffffff; border:2px solid var(--primary); border-radius:12px; cursor:crosshair; touch-action:none; margin:0 auto;"></canvas>
            <div style="display:flex; gap:0.5rem; justify-content:center; margin-top:0.65rem;">
              <button type="button" class="btn btn-sm btn-secondary" id="h2f-clear-char">Clear Glyph</button>
              <button type="button" class="btn btn-sm btn-primary" id="h2f-save-next">Save &amp; Next →</button>
              <button type="button" class="btn btn-sm btn-secondary" id="h2f-auto-fill">Auto Fill Demo</button>
            </div>
          </div>
        </div>
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label">Preview Sentence Using Your Drawn Font</label>
            <input type="text" class="form-control" id="h2f-preview-input" value="HELLO SMARTHUB">
          </div>
          <div class="result-box">
            <div class="result-header">
              <span class="result-title">Your Custom Font Output</span>
              <span class="badge badge-primary" id="h2f-count">0 Glyphs Drawn</span>
            </div>
            <canvas id="h2f-out" width="760" height="320" style="width:100%; background:#ffffff; border:1px solid var(--border-color); border-radius:8px; margin:0.75rem 0;"></canvas>
            <div style="display:flex; gap:0.5rem;">
              <button type="button" class="btn btn-primary" id="h2f-dl-preview" style="flex:1;">Download Preview PNG</button>
              <button type="button" class="btn btn-secondary" id="h2f-dl-sheet" style="flex:1;">Download Font Sheet</button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('');
        var glyphs = {};
        var curIdx = 0;
        var pad = document.getElementById('h2f-pad');
        var pctx = pad.getContext('2d');
        var out = document.getElementById('h2f-out');
        var octx = out.getContext('2d');
        var pills = document.getElementById('h2f-glyph-pills');
        var curCharLabel = document.getElementById('h2f-cur-char');
        var previewInput = document.getElementById('h2f-preview-input');
        var countEl = document.getElementById('h2f-count');

        function drawGuide() {
          pctx.fillStyle = '#ffffff';
          pctx.fillRect(0, 0, pad.width, pad.height);
          pctx.strokeStyle = '#e2e8f0';
          pctx.lineWidth = 1;
          pctx.setLineDash([4, 4]);
          pctx.beginPath(); pctx.moveTo(0, 175); pctx.lineTo(240, 175); pctx.stroke();
          pctx.beginPath(); pctx.moveTo(0, 65); pctx.lineTo(240, 65); pctx.stroke();
          pctx.setLineDash([]);
          pctx.fillStyle = 'rgba(148,163,184,0.22)';
          pctx.font = 'bold 140px sans-serif';
          pctx.textAlign = 'center';
          pctx.textBaseline = 'middle';
          pctx.fillText(chars[curIdx], 120, 125);
        }

        function renderPills() {
          pills.innerHTML = '';
          chars.forEach(function(ch, idx) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'btn btn-sm ' + (idx === curIdx ? 'btn-primary' : (glyphs[ch] ? 'btn-success' : 'btn-secondary'));
            b.style.padding = '0.2rem 0.45rem';
            b.style.fontSize = '0.75rem';
            b.textContent = ch;
            b.addEventListener('click', function() {
              saveCurrentGlyph();
              curIdx = idx;
              loadGlyph();
            });
            pills.appendChild(b);
          });
          countEl.textContent = Object.keys(glyphs).length + ' / ' + chars.length + ' Glyphs';
        }

        function saveCurrentGlyph() {
          var imgD = pctx.getImageData(0, 0, pad.width, pad.height);
          var hasInk = false;
          for (var i = 0; i < imgD.data.length; i += 4) {
            if (imgD.data[i] < 100 && imgD.data[i+1] < 100 && imgD.data[i+2] < 100) { hasInk = true; break; }
          }
          if (hasInk) {
            var c = document.createElement('canvas');
            c.width = pad.width; c.height = pad.height;
            c.getContext('2d').drawImage(pad, 0, 0);
            glyphs[chars[curIdx]] = c;
          }
          renderPreview();
        }

        function loadGlyph() {
          curCharLabel.textContent = chars[curIdx];
          drawGuide();
          if (glyphs[chars[curIdx]]) {
            pctx.drawImage(glyphs[chars[curIdx]], 0, 0);
          }
          renderPills();
        }

        var drawing = false;
        function pt(e) {
          var r = pad.getBoundingClientRect();
          return { x: (e.clientX - r.left) * (pad.width / r.width), y: (e.clientY - r.top) * (pad.height / r.height) };
        }
        pad.addEventListener('pointerdown', function(e) {
          drawing = true;
          var p = pt(e);
          pctx.strokeStyle = '#0f172a';
          pctx.lineWidth = 10;
          pctx.lineCap = 'round';
          pctx.lineJoin = 'round';
          pctx.beginPath();
          pctx.moveTo(p.x, p.y);
          pad.setPointerCapture(e.pointerId);
        });
        pad.addEventListener('pointermove', function(e) {
          if (!drawing) return;
          var p = pt(e);
          pctx.lineTo(p.x, p.y);
          pctx.stroke();
        });
        pad.addEventListener('pointerup', function() {
          if (drawing) { drawing = false; saveCurrentGlyph(); renderPills(); }
        });

        document.getElementById('h2f-clear-char').addEventListener('click', function() {
          delete glyphs[chars[curIdx]];
          drawGuide();
          renderPills();
          renderPreview();
        });

        document.getElementById('h2f-save-next').addEventListener('click', function() {
          saveCurrentGlyph();
          curIdx = (curIdx + 1) % chars.length;
          loadGlyph();
        });

        document.getElementById('h2f-auto-fill').addEventListener('click', function() {
          chars.forEach(function(ch) {
            if (!glyphs[ch]) {
              var c = document.createElement('canvas');
              c.width = 240; c.height = 240;
              var cx = c.getContext('2d');
              cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, 240, 240);
              cx.fillStyle = '#0f172a';
              cx.font = 'italic 135px Georgia, serif';
              cx.textAlign = 'center'; cx.textBaseline = 'middle';
              cx.fillText(ch, 120, 124);
              glyphs[ch] = c;
            }
          });
          loadGlyph();
          renderPreview();
          showToast('Demo handwritten glyph set generated!', 'success');
        });

        function renderPreview() {
          octx.fillStyle = '#ffffff';
          octx.fillRect(0, 0, out.width, out.height);
          var txt = (previewInput.value || '').toUpperCase();
          var x = 24, y = 40, size = 64;
          for (var i = 0; i < txt.length; i++) {
            var ch = txt[i];
            if (ch === ' ') { x += 32; continue; }
            if (x + size > out.width - 20) { x = 24; y += 78; }
            if (glyphs[ch]) {
              octx.drawImage(glyphs[ch], x, y, size, size);
            } else {
              octx.fillStyle = '#64748b';
              octx.font = '42px cursive';
              octx.fillText(ch, x + 16, y + 46);
            }
            x += 54;
          }
        }

        previewInput.addEventListener('input', renderPreview);
        loadGlyph();
        renderPreview();

        document.getElementById('h2f-dl-preview').addEventListener('click', function() {
          var a = document.createElement('a');
          a.download = 'my-handwriting-preview.png';
          a.href = out.toDataURL('image/png');
          a.click();
        });

        document.getElementById('h2f-dl-sheet').addEventListener('click', function() {
          var sc = document.createElement('canvas');
          sc.width = 900; sc.height = 600;
          var sx = sc.getContext('2d');
          sx.fillStyle = '#ffffff'; sx.fillRect(0, 0, 900, 600);
          chars.forEach(function(ch, idx) {
            var col = idx % 9, row = Math.floor(idx / 9);
            var bx = 20 + col * 96, by = 20 + row * 140;
            sx.strokeStyle = '#cbd5e1'; sx.strokeRect(bx, by, 86, 120);
            if (glyphs[ch]) sx.drawImage(glyphs[ch], bx + 3, by + 18, 80, 80);
            sx.fillStyle = '#64748b'; sx.font = '12px sans-serif'; sx.fillText(ch, bx + 6, by + 16);
          });
          var a = document.createElement('a');
          a.download = 'smarthub-font-glyph-sheet.png';
          a.href = sc.toDataURL('image/png');
          a.click();
        });
      })();
    `
  },

  // 8. Handwriting Worksheet Generator
  "handwriting-worksheet-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label">Tracing Words / Letters (One per line)</label>
            <textarea class="form-control" id="hwg-lines" rows="6">A B C D E F G
Apple Ball Cat Dog
1 2 3 4 5 6 7 8 9
SmartHub Practice</textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Worksheet Title</label>
              <input type="text" class="form-control" id="hwg-title" value="Handwriting Practice Sheet">
            </div>
            <div class="form-group">
              <label class="form-label">Tracing Style</label>
              <select class="form-control" id="hwg-style">
                <option value="dotted">Dotted Tracing Outline</option>
                <option value="faint">Faint Solid Trace Guide</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Text Size: <span id="hwg-size-val">44px</span></label>
            <input type="range" class="range-slider" id="hwg-size" min="28" max="68" value="44">
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-primary" id="hwg-dl" style="flex:1;">⬇ Download Printable PNG</button>
            <button type="button" class="btn btn-secondary" id="hwg-print" style="flex:1;">🖨️ Print Worksheet</button>
          </div>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="padding:0.75rem;">
            <canvas id="hwg-canvas" width="820" height="1060" style="width:100%; background:#fff; border:1px solid var(--border-color); border-radius:8px;"></canvas>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var linesEl = document.getElementById('hwg-lines');
        var titleEl = document.getElementById('hwg-title');
        var styleEl = document.getElementById('hwg-style');
        var sizeEl = document.getElementById('hwg-size');
        var sizeVal = document.getElementById('hwg-size-val');
        var canvas = document.getElementById('hwg-canvas');
        var ctx = canvas.getContext('2d');

        function drawSheet() {
          var w = canvas.width, h = canvas.height;
          var fs = parseInt(sizeEl.value, 10);
          sizeVal.textContent = fs + 'px';

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);

          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 28px sans-serif';
          ctx.fillText(titleEl.value || 'Handwriting Practice', 48, 56);
          ctx.font = '15px sans-serif';
          ctx.fillStyle = '#64748b';
          ctx.fillText('Name: ________________________     Date: ____________', 48, 86);

          var rows = (linesEl.value || '').split('\\n').filter(Boolean);
          var rowStep = Math.max(92, fs * 2.15);
          var y = 148;
          while (y < h - 70) {
            var lineText = rows.length ? rows[(Math.floor((y - 148) / rowStep)) % rows.length] : 'A B C';
            // 4-line primary school guides
            ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(48, y - fs * 0.72); ctx.lineTo(w - 48, y - fs * 0.72); ctx.stroke();
            ctx.setLineDash([6, 6]); ctx.strokeStyle = '#fca5a5';
            ctx.beginPath(); ctx.moveTo(48, y - fs * 0.36); ctx.lineTo(w - 48, y - fs * 0.36); ctx.stroke();
            ctx.setLineDash([]);
            ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(48, y); ctx.lineTo(w - 48, y); ctx.stroke();
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(48, y + fs * 0.25); ctx.lineTo(w - 48, y + fs * 0.25); ctx.stroke();

            ctx.font = fs + 'px Georgia, serif';
            if (styleEl.value === 'dotted') {
              ctx.save();
              ctx.setLineDash([2, 3]);
              ctx.strokeStyle = '#64748b';
              ctx.lineWidth = 1.4;
              ctx.strokeText(lineText, 58, y - 2);
              ctx.restore();
            } else {
              ctx.fillStyle = 'rgba(100,116,139,0.32)';
              ctx.fillText(lineText, 58, y - 2);
            }
            y += rowStep;
          }
        }

        [linesEl, titleEl, styleEl, sizeEl].forEach(function(el) {
          el.addEventListener('input', drawSheet);
          el.addEventListener('change', drawSheet);
        });
        drawSheet();

        document.getElementById('hwg-dl').addEventListener('click', function() {
          var a = document.createElement('a');
          a.download = 'handwriting-worksheet.png';
          a.href = canvas.toDataURL('image/png');
          a.click();
        });
        document.getElementById('hwg-print').addEventListener('click', function() {
          var win = window.open('', '_blank');
          if (!win) return;
          win.document.write('<img src="' + canvas.toDataURL('image/png') + '" style="width:100%;max-width:800px;" onload="window.print();">');
          win.document.close();
        });
      })();
    `
  },

  // 9. Bionic Reading Converter
  "bionic-reading-converter": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label">Paste Text to Convert for Fast Reading</label>
            <textarea class="form-control" id="bionic-input" rows="8">Bionic Reading guides your eyes through text with artificial fixation points. By bolding the initial letters of each word, your brain recognizes words much faster and improves reading focus and comprehension.</textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Fixation Strength: <span id="bionic-fix-val">50%</span></label>
              <input type="range" class="range-slider" id="bionic-fix" min="25" max="75" value="50">
            </div>
            <div class="form-group">
              <label class="form-label">Font Size: <span id="bionic-fs-val">18px</span></label>
              <input type="range" class="range-slider" id="bionic-fs" min="14" max="28" value="18">
            </div>
          </div>
          <button type="button" class="btn btn-secondary" id="bionic-copy-html" style="width:100%;">Copy Formatted Text</button>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="height:100%;">
            <div class="result-header">
              <span class="result-title">Bionic Reading Output</span>
              <span class="badge badge-success">Live Reader</span>
            </div>
            <div id="bionic-output" style="line-height:1.85; padding:1rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-md); min-height:260px;"></div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var inp = document.getElementById('bionic-input');
        var fix = document.getElementById('bionic-fix');
        var fs = document.getElementById('bionic-fs');
        var out = document.getElementById('bionic-output');

        function convert() {
          var ratio = parseInt(fix.value, 10) / 100;
          document.getElementById('bionic-fix-val').textContent = fix.value + '%';
          document.getElementById('bionic-fs-val').textContent = fs.value + 'px';
          out.style.fontSize = fs.value + 'px';

          var safe = (inp.value || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
          var html = safe.split(/(\\s+)/).map(function(tok) {
            if (/^\\s+$/.test(tok) || tok.length === 0) return tok === '\\n' ? '<br>' : tok;
            var len = tok.length;
            var boldLen = Math.max(1, Math.ceil(len * ratio));
            if (len === 1) boldLen = 1;
            return '<strong style="font-weight:800; color:var(--text-main);">' + tok.slice(0, boldLen) + '</strong><span style="opacity:0.78;">' + tok.slice(boldLen) + '</span>';
          }).join('');
          out.innerHTML = html.replace(/\\n/g, '<br>');
        }
        [inp, fix, fs].forEach(function(e) { e.addEventListener('input', convert); });
        convert();

        document.getElementById('bionic-copy-html').addEventListener('click', function() {
          copyToClipboard(out.innerText, this);
        });
      })();
    `
  },

  // 10. Lorem Ipsum Generator
  "lorem-ipsum-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Generate Type</label>
              <select class="form-control" id="li-type">
                <option value="paragraphs">Paragraphs</option>
                <option value="sentences">Sentences</option>
                <option value="words">Words</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Count</label>
              <input type="number" class="form-control" id="li-count" min="1" max="50" value="4">
            </div>
          </div>
          <label style="display:flex; align-items:center; gap:0.5rem; margin-bottom:1rem; cursor:pointer;">
            <input type="checkbox" id="li-html"> Wrap in HTML &lt;p&gt; tags
          </label>
          <button type="button" class="btn btn-primary" id="li-gen" style="width:100%;">Generate Lorem Ipsum</button>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header">
              <span class="result-title">Generated Placeholder Text</span>
              <button type="button" class="btn btn-sm btn-secondary" id="li-copy">Copy</button>
            </div>
            <textarea class="form-control" id="li-out" rows="10" readonly></textarea>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var bank = [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          'Curabitur pretium tincidunt lacus, nulla gravida orci a odio.',
          'Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.',
          'Integer in mauris eu nibh euismod gravida, duis ac tellus et risus vulputate vehicula.'
        ];
        function generate() {
          var t = document.getElementById('li-type').value;
          var n = Math.max(1, Math.min(50, parseInt(document.getElementById('li-count').value, 10) || 3));
          var useHtml = document.getElementById('li-html').checked;
          var res = '';
          if (t === 'words') {
            var allW = bank.join(' ').split(/\\s+/);
            var words = [];
            for (var i = 0; i < n; i++) words.push(allW[i % allW.length]);
            res = words.join(' ');
          } else if (t === 'sentences') {
            var sents = [];
            for (var j = 0; j < n; j++) sents.push(bank[j % bank.length]);
            res = sents.join(' ');
          } else {
            var paras = [];
            for (var p = 0; p < n; p++) {
              var body = bank[p % bank.length] + ' ' + bank[(p + 1) % bank.length] + ' ' + bank[(p + 2) % bank.length];
              paras.push(useHtml ? '<p>' + body + '</p>' : body);
            }
            res = paras.join('\\n\\n');
          }
          document.getElementById('li-out').value = res;
        }
        document.getElementById('li-gen').addEventListener('click', generate);
        document.getElementById('li-type').addEventListener('change', generate);
        document.getElementById('li-count').addEventListener('input', generate);
        document.getElementById('li-html').addEventListener('change', generate);
        document.getElementById('li-copy').addEventListener('click', function() {
          copyToClipboard(document.getElementById('li-out').value, this);
        });
        generate();
      })();
    `
  },

  // 11. Google Fonts Pair Finder
  "google-fonts-pair-finder": {
    extraHead: `<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Source+Sans+3:wght@400;600&family=Montserrat:wght@700&family=Open+Sans:wght@400;600&family=Space+Grotesk:wght@700&family=Inter:wght@400;500&family=Lora:wght@700&family=Merriweather:wght@400;700&family=Poppins:wght@700&family=Roboto:wght@400;500&display=swap" rel="stylesheet">`,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label">Filter by Vibe</label>
            <select class="form-control" id="gfp-vibe">
              <option value="all">All Font Pairs</option>
              <option value="modern">Modern SaaS &amp; Tech</option>
              <option value="editorial">Editorial &amp; Blog</option>
              <option value="bold">Bold &amp; Creative</option>
            </select>
          </div>
          <div id="gfp-list" style="display:flex; flex-direction:column; gap:0.5rem; max-height:360px; overflow-y:auto;"></div>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header">
              <span class="result-title" id="gfp-pair-name">Playfair Display + Source Sans 3</span>
              <button type="button" class="btn btn-sm btn-primary" id="gfp-copy-css">Copy CSS</button>
            </div>
            <div style="padding:1.25rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-md); margin-bottom:1rem;">
              <h2 id="gfp-demo-h" contenteditable="true" style="margin:0 0 0.65rem; font-size:1.75rem; line-height:1.25;">Design That Speaks Clearly</h2>
              <p id="gfp-demo-b" contenteditable="true" style="margin:0; font-size:1rem; line-height:1.7; color:var(--text-muted);">Click here to edit preview text. Great typography pairs strong display headings with clean, legible body copy for websites and apps.</p>
            </div>
            <pre id="gfp-code" style="font-size:0.78rem; padding:0.75rem; background:var(--bg-surface-alt); border-radius:var(--radius-sm); overflow-x:auto;"></pre>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var PAIRS = [
          { h: 'Playfair Display', b: 'Source Sans 3', vibe: 'editorial', desc: 'Classic magazine & blog elegance' },
          { h: 'Space Grotesk', b: 'Inter', vibe: 'modern', desc: 'Sharp modern tech & SaaS look' },
          { h: 'Montserrat', b: 'Open Sans', vibe: 'bold', desc: 'Clean startup & portfolio combo' },
          { h: 'Poppins', b: 'Roboto', vibe: 'modern', desc: 'Friendly mobile app & UI standard' },
          { h: 'Lora', b: 'Merriweather', vibe: 'editorial', desc: 'Warm long-form storytelling' },
          { h: 'Playfair Display', b: 'Inter', vibe: 'editorial', desc: 'High-contrast luxury + minimal UI' },
          { h: 'Space Grotesk', b: 'Roboto', vibe: 'bold', desc: 'Geometric developer & agency vibe' }
        ];
        var listEl = document.getElementById('gfp-list');
        var vibeEl = document.getElementById('gfp-vibe');
        var activeIdx = 0;

        function selectPair(idx) {
          activeIdx = idx;
          var p = PAIRS[idx];
          document.getElementById('gfp-pair-name').textContent = p.h + ' + ' + p.b;
          document.getElementById('gfp-demo-h').style.fontFamily = '"' + p.h + '", serif';
          document.getElementById('gfp-demo-b').style.fontFamily = '"' + p.b + '", sans-serif';
          var urlName = function(s){ return s.replace(/ /g, '+'); };
          document.getElementById('gfp-code').textContent =
            "@import url('https://fonts.googleapis.com/css2?family=" + urlName(p.h) + ":wght@700&family=" + urlName(p.b) + ":wght@400;600&display=swap');\\n\\n" +
            "h1, h2 { font-family: '" + p.h + "', serif; }\\n" +
            "body   { font-family: '" + p.b + "', sans-serif; }";
          renderList();
        }

        function renderList() {
          var v = vibeEl.value;
          listEl.innerHTML = '';
          PAIRS.forEach(function(p, idx) {
            if (v !== 'all' && p.vibe !== v) return;
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn ' + (idx === activeIdx ? 'btn-primary' : 'btn-secondary');
            btn.style.justifyContent = 'space-between';
            btn.style.textAlign = 'left';
            btn.innerHTML = '<span><strong>' + p.h + '</strong> + ' + p.b + '</span><span style="font-size:0.75rem; opacity:0.8;">' + p.vibe + '</span>';
            btn.addEventListener('click', function() { selectPair(idx); });
            listEl.appendChild(btn);
          });
        }
        vibeEl.addEventListener('change', renderList);
        document.getElementById('gfp-copy-css').addEventListener('click', function() {
          copyToClipboard(document.getElementById('gfp-code').textContent, this);
        });
        selectPair(0);
      })();
    `
  }
};
