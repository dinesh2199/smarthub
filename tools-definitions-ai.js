/**
 * Workspace definitions & client-side scripts for AI Tools (5 tools)
 * 100% Client-side browser processing with zero server dependencies.
 */

module.exports = {
  // 1. AI Email Writer
  "ai-email-writer": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="ai-privacy-banner" style="background:rgba(59,130,246,0.08); border:1px solid rgba(59,130,246,0.25); border-radius:var(--radius-md); padding:0.65rem 0.9rem; margin-bottom:1.25rem; display:flex; align-items:center; gap:0.6rem; font-size:0.8125rem; color:var(--text-main);">
        <span style="font-size:1.15rem; flex-shrink:0;">🔒</span>
        <span><strong>100% Client-Side Privacy:</strong> Generated locally inside your browser using smart algorithmic templates. No external API key required &amp; zero data sent to external servers.</span>
      </div>
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" for="email-type">Email Purpose / Type</label>
            <select class="form-control" id="email-type">
              <option value="job_app">Job Application / Cover Letter Email</option>
              <option value="cold_outreach">Cold Sales / Business Outreach</option>
              <option value="follow_up">Polite Follow-up / Status Reminder</option>
              <option value="resignation">Formal Resignation Notice</option>
              <option value="leave_req">Sick / Annual Leave Request</option>
              <option value="support">Customer Support / Issue Resolution</option>
              <option value="meeting">Meeting Request / Scheduling</option>
              <option value="thank_you">Thank You & Appreciation Note</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="email-tone">Tone of Voice</label>
            <select class="form-control" id="email-tone">
              <option value="professional">Professional & Respectful</option>
              <option value="friendly">Friendly & Warm</option>
              <option value="urgent">Urgent & Direct</option>
              <option value="executive">Executive & Formal</option>
              <option value="persuasive">Persuasive & Confident</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="email-recipient">Recipient Name / Role</label>
            <input type="text" class="form-control" id="email-recipient" placeholder="e.g. Hiring Manager, Sarah, Team Lead">
          </div>

          <div class="form-group">
            <label class="form-label" for="email-points">Key Details & Context to Include</label>
            <textarea class="form-control" id="email-points" rows="4" placeholder="e.g. Applying for Senior Frontend Engineer, 5 years React experience, portfolio link attached, available next week for interview."></textarea>
          </div>

          <div class="form-group">
            <label class="form-label" for="email-sender">Your Name</label>
            <input type="text" class="form-control" id="email-sender" placeholder="e.g. Dinesh Kumar">
          </div>

          <button class="btn btn-primary btn-block" id="btn-generate-email" style="margin-top:0.75rem;">
            <span>✨ Generate Email with AI</span>
          </button>
        </div>

        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
              <span>Suggested Subject Line</span>
              <button class="btn btn-sm btn-secondary" id="btn-copy-subject" style="padding:0.25rem 0.5rem; font-size:0.75rem;">Copy Subject</button>
            </label>
            <input type="text" class="form-control" id="output-subject" readonly placeholder="Subject will appear here...">
          </div>

          <div class="form-group">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
              <span>Generated Email Body</span>
              <span id="email-word-count" style="font-size:0.8rem; color:var(--text-muted);">0 words</span>
            </label>
            <textarea class="form-control" id="output-body" rows="12" readonly placeholder="Your AI-crafted email will generate here instantly..."></textarea>
          </div>

          <div class="form-row" style="margin-top:0.75rem;">
            <button class="btn btn-secondary" id="btn-copy-email">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span>Copy Email</span>
            </button>
            <a href="#" class="btn btn-primary" id="btn-open-mail" target="_blank" style="text-decoration:none; text-align:center;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span>Open in Mail</span>
            </a>
          </div>
        </div>
      </div>
    `,
    script: `
      const emailType = document.getElementById('email-type');
      const emailTone = document.getElementById('email-tone');
      const emailRecipient = document.getElementById('email-recipient');
      const emailPoints = document.getElementById('email-points');
      const emailSender = document.getElementById('email-sender');
      const btnGenerate = document.getElementById('btn-generate-email');
      const outSubject = document.getElementById('output-subject');
      const outBody = document.getElementById('output-body');
      const wordCountEl = document.getElementById('email-word-count');
      const btnCopySub = document.getElementById('btn-copy-subject');
      const btnCopyEmail = document.getElementById('btn-copy-email');
      const btnOpenMail = document.getElementById('btn-open-mail');

      btnGenerate.addEventListener('click', async () => {
        const type = emailType.value;
        const tone = emailTone.value;
        const recipient = emailRecipient.value.trim() || 'Hiring Team / Colleagues';
        const points = emailPoints.value.trim() || 'Discussing upcoming project priorities and schedule.';
        const sender = emailSender.value.trim() || 'Best regards';
        const cfg = typeof window.shGetAIConfig === 'function' ? window.shGetAIConfig() : { isLive: false, lang: 'en' };
        const langSel = document.getElementById('sh-tool-lang');
        const lang = (langSel && langSel.value) || cfg.lang || 'en';

        if (cfg.isLive && typeof window.callSmartHubAI === 'function') {
          btnGenerate.disabled = true;
          outSubject.value = 'Generating with Live Gemini...';
          const livePrompt = 'Write a ' + tone + ' email for purpose "' + type + '". Recipient: ' + recipient + '. Sender: ' + sender + '. Key details: ' + points + '. Format first line strictly as "Subject: <subject line>" followed by a blank line and the email body.';
          const liveOut = await window.callSmartHubAI(livePrompt, 'Expert email copywriter', {
            language: lang,
            tone,
            onChunk: (full) => {
              const sm = full.match(/^Subject:\\s*(.+?)\\r?\\n([\\s\\S]*)$/i);
              if (sm) {
                outSubject.value = sm[1].trim();
                outBody.value = sm[2].trim();
              } else {
                outBody.value = full;
              }
            }
          });
          btnGenerate.disabled = false;
          if (liveOut) {
            const sm = liveOut.match(/^Subject:\\s*(.+?)\\r?\\n([\\s\\S]*)$/i);
            const finalSub = sm ? sm[1].trim() : ('Regarding: ' + points.slice(0, 40));
            const finalBody = sm ? sm[2].trim() : liveOut.trim();
            outSubject.value = finalSub;
            outBody.value = finalBody;
            wordCountEl.textContent = finalBody.split(/\\s+/).filter(Boolean).length + ' words';
            btnOpenMail.href = 'mailto:?subject=' + encodeURIComponent(finalSub) + '&body=' + encodeURIComponent(finalBody);
            if (typeof showToast === 'function') showToast('Email generated with Live Gemini 2.5 Flash! ✨', 'success');
            return;
          }
        }

        let subject = '';
        let body = '';

        const greeting = tone === 'friendly' ? ('Hi ' + recipient + ',') : ('Dear ' + recipient + ',');

        if (type === 'job_app') {
          subject = 'Application for Open Role: ' + (points.slice(0, 30) || 'Job Position') + ' - ' + (sender !== 'Best regards' ? sender : '');
          body = greeting + '\\n\\nI am writing to express my strong interest in the open position. With my relevant background and proven track record, I am confident in my ability to deliver immediate value to your team.\\n\\nKey Highlights & Qualifications:\\n' + points + '\\n\\nI have attached my resume for your review. I would welcome the opportunity to discuss how my skillset aligns with your goals.\\n\\nThank you for your time and consideration.\\n\\nWarm regards,\\n' + sender;
        } else if (type === 'cold_outreach') {
          subject = 'Quick question regarding your growth strategy';
          body = greeting + '\\n\\nI hope you are having a productive week.\\n\\nI came across your work recently and wanted to reach out regarding:\\n' + points + '\\n\\nWe have helped similar leaders optimize their workflow and achieve measurable ROI with zero downtime. Would you be open to a brief 10-minute introductory call next Tuesday or Thursday?\\n\\nBest regards,\\n' + sender;
        } else if (type === 'follow_up') {
          subject = 'Gentle Follow-up: ' + (points.slice(0, 35) || 'Previous Discussion');
          body = greeting + '\\n\\nI hope this email finds you well.\\n\\nI am following up on our previous conversation regarding:\\n' + points + '\\n\\nPlease let me know if you need any additional information or if you have had a chance to review the details. Looking forward to your guidance on the next steps.\\n\\nWarm regards,\\n' + sender;
        } else if (type === 'resignation') {
          subject = 'Formal Resignation Notice - ' + sender;
          body = greeting + '\\n\\nPlease accept this email as formal notification that I am resigning from my position. My last working day will be two weeks from today.\\n\\n' + points + '\\n\\nI am deeply grateful for the opportunities and mentorship I have received during my tenure here. I am committed to ensuring a smooth handover of all my current responsibilities.\\n\\nSincerely,\\n' + sender;
        } else if (type === 'leave_req') {
          subject = 'Leave of Absence Request - ' + sender;
          body = greeting + '\\n\\nI am writing to formally request leave due to the following reasons:\\n' + points + '\\n\\nI have made arrangements to ensure my immediate tasks are covered during my absence. I will monitor critical notifications if urgent matters arise.\\n\\nThank you for your understanding.\\n\\nBest regards,\\n' + sender;
        } else if (type === 'support') {
          subject = 'Resolution regarding your recent inquiry';
          body = greeting + '\\n\\nThank you for reaching out to us. We appreciate your patience while we investigated your issue.\\n\\nRegarding your request:\\n' + points + '\\n\\nPlease let us know if this solves the problem or if you require any further assistance. We are always here to help!\\n\\nBest regards,\\n' + sender;
        } else if (type === 'meeting') {
          subject = 'Meeting Invitation: Discussion on ' + (points.slice(0, 30) || 'Project Updates');
          body = greeting + '\\n\\nI would like to schedule a brief meeting to sync up on:\\n' + points + '\\n\\nPlease let me know your availability over the next few days, or feel free to propose a time that suits your calendar.\\n\\nBest regards,\\n' + sender;
        } else {
          subject = 'Thank you for your partnership and support';
          body = greeting + '\\n\\nI wanted to take a moment to express my sincere appreciation for:\\n' + points + '\\n\\nYour collaboration and dedication have made a tremendous positive impact. Looking forward to our continued success together!\\n\\nWarm regards,\\n' + sender;
        }

        outSubject.value = subject;
        outBody.value = body;
        wordCountEl.textContent = body.split(/\\s+/).filter(Boolean).length + ' words';
        btnOpenMail.href = 'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        if (typeof showToast === 'function') showToast('Email generated successfully! ✨', 'success');
      });

      btnCopySub.addEventListener('click', () => {
        if (!outSubject.value) return;
        copyToClipboard(outSubject.value, btnCopySub);
      });

      btnCopyEmail.addEventListener('click', () => {
        if (!outBody.value) return;
        copyToClipboard('Subject: ' + outSubject.value + '\\n\\n' + outBody.value, btnCopyEmail);
      });
    `
  },

  // 2. AI Paragraph Rewriter
  "ai-paragraph-rewriter": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="ai-privacy-banner" style="background:rgba(59,130,246,0.08); border:1px solid rgba(59,130,246,0.25); border-radius:var(--radius-md); padding:0.65rem 0.9rem; margin-bottom:1.25rem; display:flex; align-items:center; gap:0.6rem; font-size:0.8125rem; color:var(--text-main);">
        <span style="font-size:1.15rem; flex-shrink:0;">🔒</span>
        <span><strong>100% Client-Side Privacy:</strong> Generated locally inside your browser using smart algorithmic templates. No external API key required &amp; zero data sent to external servers.</span>
      </div>
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" for="rewrite-mode">Rewriting Mode & Tone</label>
            <select class="form-control" id="rewrite-mode">
              <option value="fluent">Fluent & Natural (Improves flow & clarity)</option>
              <option value="professional">Professional & Formal (Business ready)</option>
              <option value="simplified">Simplify (Easy to understand for everyone)</option>
              <option value="creative">Creative & Engaging (Captivating vocabulary)</option>
              <option value="shorten">Shorten & Concise (Cuts fluff and filler)</option>
              <option value="academic">Academic & Authoritative (Scholarly tone)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
              <span>Original Text</span>
              <span id="input-stats" style="font-size:0.8rem; color:var(--text-muted);">0 words | 0 chars</span>
            </label>
            <textarea class="form-control" id="input-text" rows="10" placeholder="Paste or type any paragraph here to rewrite and paraphrase..."></textarea>
          </div>

          <button class="btn btn-primary btn-block" id="btn-rewrite">
            <span>🔄 Rewrite Paragraph with AI</span>
          </button>
        </div>

        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
              <span>Rewritten Output</span>
              <span id="output-stats" style="font-size:0.8rem; color:var(--text-muted);">0 words | 0 chars</span>
            </label>
            <textarea class="form-control" id="output-text" rows="12" readonly placeholder="Rewritten content will appear here..."></textarea>
          </div>

          <div class="form-row">
            <button class="btn btn-secondary" id="btn-copy-rewritten">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              <span>Copy Output</span>
            </button>
            <button class="btn btn-secondary" id="btn-download-txt">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span>Download .txt</span>
            </button>
          </div>
        </div>
      </div>
    `,
    script: `
      const inText = document.getElementById('input-text');
      const outText = document.getElementById('output-text');
      const modeSelect = document.getElementById('rewrite-mode');
      const btnRewrite = document.getElementById('btn-rewrite');
      const inStats = document.getElementById('input-stats');
      const outStats = document.getElementById('output-stats');
      const btnCopy = document.getElementById('btn-copy-rewritten');
      const btnDownload = document.getElementById('btn-download-txt');

      inText.addEventListener('input', () => {
        const val = inText.value;
        const words = val.trim().split(/\\s+/).filter(Boolean).length;
        inStats.textContent = words + ' words | ' + val.length + ' chars';
      });

      const SYNONYMS = {
        "very": ["exceptionally", "remarkably", "highly", "notably"],
        "good": ["excellent", "superb", "superior", "commendable"],
        "bad": ["unfavorable", "subpar", "deficient", "inadequate"],
        "big": ["substantial", "extensive", "significant", "considerable"],
        "small": ["compact", "modest", "concise", "minimal"],
        "help": ["assist", "support", "facilitate", "empower"],
        "make": ["produce", "develop", "construct", "formulate"],
        "use": ["utilize", "leverage", "implement", "employ"],
        "get": ["obtain", "acquire", "secure", "receive"],
        "show": ["demonstrate", "illustrate", "exhibit", "reveal"],
        "important": ["crucial", "essential", "vital", "pivotal"],
        "fast": ["rapid", "swift", "expedient", "accelerated"],
        "easy": ["straightforward", "effortless", "seamless", "accessible"],
        "problem": ["challenge", "complication", "obstacle", "impediment"],
        "think": ["consider", "evaluate", "contemplate", "envisage"],
        "start": ["initiate", "commence", "launch", "embark upon"],
        "change": ["transform", "modify", "adapt", "evolve"],
        "need": ["require", "demand", "necessitate"],
        "a lot of": ["numerous", "an abundance of", "multiple", "extensive"],
        "in order to": ["to"],
        "due to the fact that": ["because"],
        "at this point in time": ["currently", "now"]
      };

      btnRewrite.addEventListener('click', () => {
        const text = inText.value.trim();
        if (!text) {
          showToast('Please enter text to rewrite', 'error');
          return;
        }

        const mode = modeSelect.value;
        let sentences = text.split(/([.!?]+)/).filter(Boolean);
        let result = '';

        for (let i = 0; i < sentences.length; i += 2) {
          let s = sentences[i].trim();
          let punct = sentences[i + 1] || '.';
          if (!s) continue;

          // Process words
          let words = s.split(/\\s+/);
          let transformed = words.map(w => {
            let lower = w.toLowerCase().replace(/[^a-z]/g, '');
            if (SYNONYMS[lower]) {
              const synList = SYNONYMS[lower];
              const pick = synList[Math.floor(Math.random() * synList.length)];
              return w[0] === w[0].toUpperCase() ? (pick.charAt(0).toUpperCase() + pick.slice(1)) : pick;
            }
            return w;
          }).join(' ');

          if (mode === 'professional') {
            transformed = transformed.replace(/can't/gi, 'cannot')
              .replace(/won't/gi, 'will not')
              .replace(/don't/gi, 'do not')
              .replace(/it's/gi, 'it is')
              .replace(/\\bawesome\\b/gi, 'exceptional')
              .replace(/\\bcool\\b/gi, 'innovative');
          } else if (mode === 'simplified') {
            transformed = transformed.replace(/utilize/gi, 'use')
              .replace(/implement/gi, 'apply')
              .replace(/subsequently/gi, 'then')
              .replace(/facilitate/gi, 'help');
          } else if (mode === 'shorten') {
            transformed = transformed.replace(/\\bvery\\b/gi, '')
              .replace(/\\breally\\b/gi, '')
              .replace(/\\bbasically\\b/gi, '')
              .replace(/\\bactually\\b/gi, '')
              .replace(/\\s+/g, ' ');
          }

          result += (result ? ' ' : '') + transformed + punct;
        }

        outText.value = result;
        const words = result.trim().split(/\\s+/).filter(Boolean).length;
        outStats.textContent = words + ' words | ' + result.length + ' chars';
        showToast('Paragraph rewritten successfully! 🔄', 'success');
      });

      btnCopy.addEventListener('click', () => {
        if (!outText.value) return;
        copyToClipboard(outText.value, btnCopy);
      });

      btnDownload.addEventListener('click', () => {
        if (!outText.value) return;
        const blob = new Blob([outText.value], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'rewritten-text.txt';
        a.click();
      });
    `
  },

  // 3. AI Grammar Checker
  "ai-grammar-checker": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="ai-privacy-banner" style="background:rgba(59,130,246,0.08); border:1px solid rgba(59,130,246,0.25); border-radius:var(--radius-md); padding:0.65rem 0.9rem; margin-bottom:1.25rem; display:flex; align-items:center; gap:0.6rem; font-size:0.8125rem; color:var(--text-main);">
        <span style="font-size:1.15rem; flex-shrink:0;">🔒</span>
        <span><strong>100% Client-Side Privacy:</strong> Generated locally inside your browser using smart algorithmic templates. No external API key required &amp; zero data sent to external servers.</span>
      </div>
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
              <span>Input Text</span>
              <button class="btn btn-sm btn-secondary" id="btn-load-sample" style="padding:0.2rem 0.5rem; font-size:0.75rem;">Load Sample</button>
            </label>
            <textarea class="form-control" id="grammar-input" rows="12" placeholder="Paste your essay, article, or business draft to check grammar, spelling, and readability..."></textarea>
          </div>

          <div class="form-row">
            <button class="btn btn-primary" id="btn-check-grammar">
              <span>🔍 Check Grammar</span>
            </button>
            <button class="btn btn-secondary" id="btn-auto-fix">
              <span>✨ Fix All Mistakes</span>
            </button>
          </div>
        </div>

        <div class="workspace-col">
          <div class="stats-grid" style="margin-bottom:1rem;">
            <div class="stat-card">
              <div class="stat-value" id="stat-issues" style="color:var(--danger, #ef4444);">0</div>
              <div class="stat-label">Issues Found</div>
            </div>
            <div class="stat-card">
              <div class="stat-value" id="stat-words">0</div>
              <div class="stat-label">Word Count</div>
            </div>
            <div class="stat-card">
              <div class="stat-value" id="stat-readability">Good</div>
              <div class="stat-label">Readability</div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Detected Corrections & Improvements</label>
            <div id="issues-list" style="max-height:220px; overflow-y:auto; border:1px solid var(--border-color); border-radius:var(--radius-md); padding:0.75rem; background:var(--bg-surface-alt);">
              <div style="color:var(--text-muted); font-size:0.875rem; text-align:center; padding:1.5rem;">Click "Check Grammar" to analyze your writing.</div>
            </div>
          </div>

          <button class="btn btn-secondary btn-block" id="btn-copy-grammar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            <span>Copy Polished Text</span>
          </button>
        </div>
      </div>
    `,
    script: `
      const inputEl = document.getElementById('grammar-input');
      const btnCheck = document.getElementById('btn-check-grammar');
      const btnAutoFix = document.getElementById('btn-auto-fix');
      const btnSample = document.getElementById('btn-load-sample');
      const btnCopy = document.getElementById('btn-copy-grammar');
      const statIssues = document.getElementById('stat-issues');
      const statWords = document.getElementById('stat-words');
      const statRead = document.getElementById('stat-readability');
      const issuesList = document.getElementById('issues-list');

      const RULES = [
        { pattern: /\\b(teh)\\b/gi, fix: 'the', type: 'Spelling error', desc: 'Typo detected: "teh" -> "the"' },
        { pattern: /\\b(recieve)\\b/gi, fix: 'receive', type: 'Spelling error', desc: 'Rule: "i" before "e" except after "c"' },
        { pattern: /\\b(beleive)\\b/gi, fix: 'believe', type: 'Spelling error', desc: 'Misspelled: "beleive" -> "believe"' },
        { pattern: /\\b(seperate)\\b/gi, fix: 'separate', type: 'Spelling error', desc: 'Misspelled: "seperate" -> "separate"' },
        { pattern: /\\b(definately)\\b/gi, fix: 'definitely', type: 'Spelling error', desc: 'Misspelled: "definately" -> "definitely"' },
        { pattern: /\\b(occured)\\b/gi, fix: 'occurred', type: 'Spelling error', desc: 'Double "r": "occured" -> "occurred"' },
        { pattern: /\\b(untill)\\b/gi, fix: 'until', type: 'Spelling error', desc: 'Single "l": "untill" -> "until"' },
        { pattern: /\\b(becuase)\\b/gi, fix: 'because', type: 'Spelling error', desc: 'Misspelled: "becuase" -> "because"' },
        { pattern: /\\b(enviroment)\\b/gi, fix: 'environment', type: 'Spelling error', desc: 'Missing "n": "enviroment" -> "environment"' },
        { pattern: /\\b(goverment)\\b/gi, fix: 'government', type: 'Spelling error', desc: 'Missing "n": "goverment" -> "government"' },
        { pattern: /\\b(neccessary)\\b/gi, fix: 'necessary', type: 'Spelling error', desc: 'Single "c", double "s": "necessary"' },
        { pattern: /\\b(tommorow)\\b/gi, fix: 'tomorrow', type: 'Spelling error', desc: 'Single "m", double "r": "tomorrow"' },
        { pattern: /\\b(grammer)\\b/gi, fix: 'grammar', type: 'Spelling error', desc: 'Misspelled: "grammer" -> "grammar"' },
        { pattern: /\\b(wich)\\b/gi, fix: 'which', type: 'Spelling error', desc: 'Misspelled: "wich" -> "which"' },
        { pattern: /\\b(thier)\\b/gi, fix: 'their', type: 'Spelling error', desc: 'Misspelled: "thier" -> "their"' },
        { pattern: /\\b(freind)\\b/gi, fix: 'friend', type: 'Spelling error', desc: 'Misspelled: "freind" -> "friend"' },
        { pattern: /\\b(accomodate)\\b/gi, fix: 'accommodate', type: 'Spelling error', desc: 'Double "c" and double "m": "accommodate"' },
        { pattern: /\\b(begining)\\b/gi, fix: 'beginning', type: 'Spelling error', desc: 'Double "n": "beginning"' },
        { pattern: /\\b(sucess)\\b/gi, fix: 'success', type: 'Spelling error', desc: 'Double "c": "success"' },
        { pattern: /\\b(calender)\\b/gi, fix: 'calendar', type: 'Spelling error', desc: 'Ends in "-ar": "calendar"' },
        { pattern: /\\b(should|could|would)\\s+of\\b/gi, fix: '$1 have', type: 'Grammar error', desc: 'Use "have" instead of "of" after modal verbs' },
        { pattern: /\\b(their)\\s+(are|is)\\b/gi, fix: 'there $2', type: 'Grammar error', desc: 'Confusion of "their" (belonging) with "there"' },
        { pattern: /\\b(your)\\s+(welcome|right|wrong|ready)\\b/gi, fix: "you're $2", type: "Grammar error", desc: "Use contraction you're (you are)" },
        { pattern: /\\b(its)\\s+(a|the|not|going|very)\\b/gi, fix: "it's $2", type: 'Punctuation error', desc: 'Needs apostrophe for "it is"' },
        { pattern: /\\si\\s/g, fix: ' I ', type: 'Capitalization', desc: 'Pronoun "I" should always be capitalized' },
        { pattern: /\\b(\\w+)\\s+\\1\\b/gi, fix: '$1', type: 'Duplicate word', desc: 'Repeated word removed' },
        { pattern: /\\s+,/g, fix: ',', type: 'Punctuation error', desc: 'Extra space before comma' },
        { pattern: /\\s+\\./g, fix: '.', type: 'Punctuation error', desc: 'Extra space before period' },
        { pattern: / {2,}/g, fix: ' ', type: 'Spacing', desc: 'Multiple consecutive spaces' },
        { pattern: /\\b(alot)\\b/gi, fix: 'a lot', type: 'Grammar error', desc: '"a lot" should be two words' }
      ];

      function escGrammar(s) {
        return String(s).replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
      }

      btnSample.addEventListener('click', () => {
        inputEl.value = "Teh team will recieve their report untill tomorrow. It was a alot of work and its very important that your ready. We must not make the the same mistake.";
        btnCheck.click();
      });

      function analyzeText() {
        const text = inputEl.value;
        if (text.length > 25000) {
          showToast('Text exceeds 25,000 character browser limit. Please check in smaller sections.', 'error');
          return;
        }
        const words = text.trim().split(/\\s+/).filter(Boolean).length;
        statWords.textContent = words;

        let detected = [];
        RULES.forEach(r => {
          let match;
          const re = new RegExp(r.pattern.source, r.pattern.flags.includes('g') ? r.pattern.flags : r.pattern.flags + 'g');
          while ((match = re.exec(text)) !== null) {
            detected.push({
              match: match[0],
              fix: r.fix,
              type: r.type,
              desc: r.desc,
              index: match.index
            });
          }
        });

        statIssues.textContent = detected.length;
        statRead.textContent = detected.length === 0 ? 'Excellent' : (detected.length < 4 ? 'Good' : 'Needs Review');
        statIssues.style.color = detected.length === 0 ? 'var(--success, #10b981)' : 'var(--danger, #ef4444)';

        if (detected.length === 0) {
          issuesList.innerHTML = '<div style="color:var(--success, #10b981); text-align:center; padding:1.5rem; font-weight:600;">✨ No grammatical errors detected! Your text looks great.</div>';
        } else {
          issuesList.innerHTML = detected.map(d => \`
            <div style="background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-sm); padding:0.5rem 0.75rem; margin-bottom:0.5rem; display:flex; justify-content:space-between; align-items:center;">
              <div>
                <span class="badge badge-warning" style="font-size:0.75rem;">\${escGrammar(d.type)}</span>
                <span style="font-size:0.875rem; font-weight:600; margin-left:0.5rem; text-decoration:line-through; color:var(--danger, #ef4444);">\${escGrammar(d.match)}</span>
                <span style="font-size:0.875rem; font-weight:600; margin-left:0.25rem; color:var(--success, #10b981);">→ \${escGrammar(d.fix)}</span>
                <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.2rem;">\${escGrammar(d.desc)}</div>
              </div>
            </div>
          \`).join('');
        }
      }

      btnCheck.addEventListener('click', analyzeText);

      btnAutoFix.addEventListener('click', () => {
        let text = inputEl.value;
        if (!text) {
          showToast('Please enter text to fix', 'error');
          return;
        }

        RULES.forEach(r => {
          text = text.replace(r.pattern, r.fix);
        });

        inputEl.value = text;
        analyzeText();
        showToast('All detected mistakes corrected! ✨', 'success');
      });

      btnCopy.addEventListener('click', () => {
        if (!inputEl.value) return;
        copyToClipboard(inputEl.value, btnCopy);
      });
    `
  },

  // 4. AI Resume Builder
  "ai-resume-builder": {
    extraHead: `
      <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
      <style>
        .resume-editor-col {
          max-height: 85vh;
          overflow-y: auto;
          padding-right: 0.5rem;
        }
        .resume-preview-sheet {
          padding: 2rem;
          min-height: 600px;
          box-sizing: border-box;
          width: 100%;
        }
        .mobile-preview-btn {
          display: none;
        }
        .res-field-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }
        .res-field-head .form-label {
          margin-bottom: 0;
        }
        .res-inc-box {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.15rem 0.5rem;
          border-radius: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          cursor: pointer;
          user-select: none;
          border: 1px solid #16a34a;
          background: rgba(22, 163, 74, 0.1);
          color: #15803d;
          white-space: nowrap;
          flex-shrink: 0;
          transition: all 0.15s ease;
        }
        .res-inc-box input[type="checkbox"] {
          width: 13px;
          height: 13px;
          margin: 0;
          accent-color: #16a34a;
          cursor: pointer;
        }
        .res-inc-box.is-no {
          border-color: #dc2626;
          background: rgba(239, 68, 68, 0.08);
          color: #dc2626;
        }
        .res-inc-box.is-no input[type="checkbox"] {
          accent-color: #dc2626;
        }
        .res-custom-card {
          border: 1px solid var(--border-color);
          background: var(--bg-surface-alt);
          border-radius: var(--radius-md);
          padding: 0.75rem;
        }
        .res-custom-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }
        .res-custom-grid {
          display: grid;
          grid-template-columns: minmax(120px, 0.85fr) minmax(160px, 1.35fr);
          gap: 0.6rem;
          align-items: start;
        }
        @media (max-width: 520px) {
          .res-custom-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 768px) {
          .resume-editor-col {
            max-height: none !important;
            overflow-y: visible !important;
            padding-right: 0 !important;
          }
          .resume-preview-sheet {
            padding: 1rem 0.75rem !important;
            min-height: auto !important;
            margin-top: 1.5rem !important;
            box-sizing: border-box !important;
          }
          .mobile-preview-btn {
            display: block !important;
          }
        }
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }
          html, body {
            background: #ffffff !important;
            color: #000000 !important;
            margin: 0 !important;
            padding: 0 !important;
            height: auto !important;
            overflow: visible !important;
          }
          .site-header,
          .site-footer,
          .breadcrumbs,
          .tool-header-section,
          .ai-privacy-banner,
          .workspace-col:first-child,
          .tool-rating-box,
          .tool-seo-content,
          .newsletter-card,
          .ad-slot-wrapper,
          .ad-slot-sticky,
          .toast-container,
          #pwa-install-btn,
          #pwa-install-banner,
          #app-download-modal,
          main .section {
            display: none !important;
          }
          main.section,
          main.section > .container,
          .tool-workspace,
          .workspace-grid,
          #resume-preview-col {
            display: block !important;
            position: static !important;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
            background: transparent !important;
            overflow: visible !important;
          }
          #resume-preview {
            display: block !important;
            position: static !important;
            width: 100% !important;
            min-height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            background: #ffffff !important;
            color: #1e293b !important;
          }
        }
      </style>
    `,
    renderWorkspace: () => `
      <div class="ai-privacy-banner" style="background:rgba(59,130,246,0.08); border:1px solid rgba(59,130,246,0.25); border-radius:var(--radius-md); padding:0.65rem 0.9rem; margin-bottom:1.25rem; display:flex; align-items:center; gap:0.6rem; font-size:0.8125rem; color:var(--text-main);">
        <span style="font-size:1.15rem; flex-shrink:0;">🔒</span>
        <span><strong>100% Client-Side Privacy:</strong> Generated locally inside your browser using smart algorithmic templates. No external API key required &amp; zero data sent to external servers.</span>
      </div>
      <div class="workspace-grid">
        <!-- Left: Form Editor -->
        <div class="workspace-col resume-editor-col">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
            <h3 style="font-size:1.15rem; margin:0;">Resume Details</h3>
            <button class="btn btn-sm btn-secondary" id="btn-load-resume-sample">⚡ Load Sample Data</button>
          </div>

          <div class="form-group">
            <div class="res-field-head">
              <label class="form-label" for="res-name">Full Name</label>
              <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" id="inc-name" checked><span>Yes</span></label>
            </div>
            <input type="text" class="form-control" id="res-name" placeholder="Dinesh Kumar">
          </div>

          <div class="form-group">
            <div class="res-field-head">
              <label class="form-label" for="res-title">Professional Title</label>
              <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" id="inc-title" checked><span>Yes</span></label>
            </div>
            <input type="text" class="form-control" id="res-title" placeholder="Full Stack Web Developer">
          </div>

          <div class="form-row">
            <div class="form-group">
              <div class="res-field-head">
                <label class="form-label" for="res-email">Email</label>
                <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" id="inc-email" checked><span>Yes</span></label>
              </div>
              <input type="email" class="form-control" id="res-email" placeholder="dinesh@example.com">
            </div>
            <div class="form-group">
              <div class="res-field-head">
                <label class="form-label" for="res-phone">Phone</label>
                <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" id="inc-phone" checked><span>Yes</span></label>
              </div>
              <input type="text" class="form-control" id="res-phone" placeholder="+91 98765 43210">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <div class="res-field-head">
                <label class="form-label" for="res-location">City, State</label>
                <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" id="inc-location" checked><span>Yes</span></label>
              </div>
              <input type="text" class="form-control" id="res-location" placeholder="New Delhi, India">
            </div>
            <div class="form-group">
              <div class="res-field-head">
                <label class="form-label" for="res-link">LinkedIn / Portfolio URL</label>
                <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" id="inc-link" checked><span>Yes</span></label>
              </div>
              <input type="text" class="form-control" id="res-link" placeholder="linkedin.com/in/dinesh">
            </div>
          </div>

          <div class="form-group">
            <div class="res-field-head">
              <label class="form-label" for="res-summary">Professional Summary</label>
              <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" id="inc-summary" checked><span>Yes</span></label>
            </div>
            <textarea class="form-control" id="res-summary" rows="3" placeholder="Passionate developer with 4+ years of building web applications, APIs, and modern user experiences..."></textarea>
          </div>

          <div class="form-group">
            <div class="res-field-head">
              <label class="form-label" for="res-experience">Experience (Company, Role, Dates, Achievements)</label>
              <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" id="inc-experience" checked><span>Yes</span></label>
            </div>
            <textarea class="form-control" id="res-experience" rows="4" placeholder="Lead Developer at TechCorp (2022 - Present)&#10;• Led team of 5 engineers delivering high-scale web apps&#10;• Reduced load times by 40% with clean architecture"></textarea>
          </div>

          <div class="form-group">
            <div class="res-field-head">
              <label class="form-label" for="res-education">Education (Degree, University, Year)</label>
              <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" id="inc-education" checked><span>Yes</span></label>
            </div>
            <textarea class="form-control" id="res-education" rows="2" placeholder="B.Tech in Computer Science&#10;Delhi Technological University, 2018 - 2022"></textarea>
          </div>

          <div class="form-group">
            <div class="res-field-head">
              <label class="form-label" for="res-skills">Key Skills (Comma separated)</label>
              <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" id="inc-skills" checked><span>Yes</span></label>
            </div>
            <input type="text" class="form-control" id="res-skills" placeholder="JavaScript, React, Node.js, HTML5, CSS3, Git, SQL, Python">
          </div>

          <div class="form-group">
            <div class="res-field-head">
              <label class="form-label">Other / Custom Fields</label>
              <button type="button" class="btn btn-sm btn-secondary" id="btn-add-custom-field" style="padding:0.25rem 0.65rem; font-size:0.78rem;">+ Add Option</button>
            </div>
            <div id="custom-fields-list" style="display:flex; flex-direction:column; gap:0.75rem;"></div>
          </div>

          <div class="form-row" style="margin-top:1rem;">
            <button class="btn btn-primary" id="btn-download-pdf-resume">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span>📥 Download PDF</span>
            </button>
            <button class="btn btn-secondary" id="btn-download-doc-resume" style="border-color:var(--primary); color:var(--primary);">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              <span>📄 Download Word (.doc)</span>
            </button>
          </div>
          <div class="form-row" style="margin-top:0.75rem;">
            <button class="btn btn-secondary" id="btn-print-resume">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
              <span>🖨️ Print / Save PDF</span>
            </button>
            <button class="btn btn-secondary" id="btn-copy-resume-txt">
              <span>📋 Copy as Text</span>
            </button>
          </div>
          <a href="#resume-preview" class="btn btn-secondary btn-sm mobile-preview-btn" style="width:100%; margin-top:0.75rem; text-align:center;">
            👁️ Jump to Live Resume Preview ↓
          </a>
        </div>

        <!-- Right: Real-time ATS Resume Preview -->
        <div class="workspace-col" id="resume-preview-col">
          <div style="background:#ffffff; color:#1e293b; border:1px solid #cbd5e1; border-radius:var(--radius-md); box-shadow:0 10px 25px rgba(0,0,0,0.06);" id="resume-preview" class="resume-preview-sheet">
          <div id="prev-header" style="border-bottom:2px solid #2563eb; padding-bottom:1rem; margin-bottom:1.25rem;">
            <h1 id="prev-name" style="font-size:1.75rem; font-weight:800; color:#0f172a; margin:0 0 0.25rem;">Dinesh Kumar</h1>
            <div id="prev-title" style="font-size:1.05rem; font-weight:600; color:#2563eb; margin-bottom:0.5rem;">Full Stack Web Developer</div>
            <div id="prev-contact" style="font-size:0.85rem; color:#64748b; display:flex; flex-wrap:wrap; gap:0.75rem;">
              <span>📧 dinesh@example.com</span>
              <span>📞 +91 98765 43210</span>
              <span>📍 New Delhi, India</span>
              <span>🔗 linkedin.com/in/dinesh</span>
            </div>
          </div>

          <div id="prev-summary-sec" style="margin-bottom:1.25rem;">
            <h3 style="font-size:0.95rem; text-transform:uppercase; letter-spacing:0.05em; font-weight:700; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:0.25rem; margin-bottom:0.5rem;">Professional Summary</h3>
            <p id="prev-summary" style="font-size:0.9rem; line-height:1.6; color:#334155; margin:0;">Passionate developer with 4+ years of building web applications, APIs, and modern user experiences.</p>
          </div>

          <div id="prev-experience-sec" style="margin-bottom:1.25rem;">
            <h3 style="font-size:0.95rem; text-transform:uppercase; letter-spacing:0.05em; font-weight:700; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:0.25rem; margin-bottom:0.5rem;">Experience</h3>
            <div id="prev-experience" style="font-size:0.9rem; line-height:1.6; color:#334155; white-space:pre-line;">Lead Developer at TechCorp (2022 - Present)&#10;• Led team of 5 engineers delivering high-scale web apps&#10;• Reduced load times by 40% with clean architecture</div>
          </div>

          <div id="prev-education-sec" style="margin-bottom:1.25rem;">
            <h3 style="font-size:0.95rem; text-transform:uppercase; letter-spacing:0.05em; font-weight:700; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:0.25rem; margin-bottom:0.5rem;">Education</h3>
            <div id="prev-education" style="font-size:0.9rem; line-height:1.6; color:#334155; white-space:pre-line;">B.Tech in Computer Science&#10;Delhi Technological University, 2018 - 2022</div>
          </div>

          <div id="prev-skills-sec">
            <h3 style="font-size:0.95rem; text-transform:uppercase; letter-spacing:0.05em; font-weight:700; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:0.25rem; margin-bottom:0.5rem;">Skills</h3>
            <div id="prev-skills" style="display:flex; flex-wrap:wrap; gap:0.4rem; font-size:0.85rem; color:#334155;">
              <span class="badge" style="background:#f1f5f9; color:#1e293b;">JavaScript</span>
              <span class="badge" style="background:#f1f5f9; color:#1e293b;">React</span>
              <span class="badge" style="background:#f1f5f9; color:#1e293b;">Node.js</span>
            </div>
          </div>
          <div id="prev-custom-sections"></div>
        </div>
      </div>
    `,
    script: `
      const fields = ['name', 'title', 'email', 'phone', 'location', 'link', 'summary', 'experience', 'education', 'skills'];
      
      function escRes(s) {
        return String(s).replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
      }

      function isInc(f) {
        const cb = document.getElementById('inc-' + f);
        return !cb || cb.checked;
      }

      function syncToggleUI(f) {
        const cb = document.getElementById('inc-' + f);
        const inputEl = document.getElementById('res-' + f);
        if (!cb) return;
        const pill = cb.closest('.res-inc-box');
        const txt = pill ? pill.querySelector('span') : null;
        if (pill) pill.classList.toggle('is-no', !cb.checked);
        if (txt) txt.textContent = cb.checked ? 'Yes' : 'No';
        if (inputEl) inputEl.style.opacity = cb.checked ? '' : '0.55';
      }

      function updateResume() {
        fields.forEach(syncToggleUI);

        const name = document.getElementById('res-name').value || 'Dinesh Kumar';
        const title = document.getElementById('res-title').value || 'Full Stack Web Developer';
        const email = document.getElementById('res-email').value || 'dinesh@example.com';
        const phone = document.getElementById('res-phone').value || '+91 98765 43210';
        const loc = document.getElementById('res-location').value || 'New Delhi, India';
        const link = document.getElementById('res-link').value || 'linkedin.com/in/dinesh';
        const summary = document.getElementById('res-summary').value || 'Passionate professional dedicated to delivering excellence and innovative solutions.';
        const exp = document.getElementById('res-experience').value || 'Senior Specialist (2021 - Present)\\n• Delivered key projects on time with high customer satisfaction.';
        const edu = document.getElementById('res-education').value || 'Bachelor Degree in Science & Technology\\nState University, 2017 - 2021';
        const skills = document.getElementById('res-skills').value || 'Problem Solving, Communication, Leadership, Project Management';

        const prevName = document.getElementById('prev-name');
        prevName.textContent = name;
        prevName.style.display = isInc('name') ? '' : 'none';

        const prevTitle = document.getElementById('prev-title');
        prevTitle.textContent = title;
        prevTitle.style.display = isInc('title') ? '' : 'none';

        const contactItems = [];
        if (isInc('email')) contactItems.push(\`<span>📧 \${escRes(email)}</span>\`);
        if (isInc('phone')) contactItems.push(\`<span>📞 \${escRes(phone)}</span>\`);
        if (isInc('location')) contactItems.push(\`<span>📍 \${escRes(loc)}</span>\`);
        if (isInc('link')) contactItems.push(\`<span>🔗 \${escRes(link)}</span>\`);
        const prevContact = document.getElementById('prev-contact');
        prevContact.innerHTML = contactItems.join('');
        prevContact.style.display = contactItems.length ? 'flex' : 'none';

        const prevHeader = document.getElementById('prev-header');
        if (prevHeader) {
          prevHeader.style.display = (isInc('name') || isInc('title') || contactItems.length) ? '' : 'none';
        }

        document.getElementById('prev-summary').textContent = summary;
        document.getElementById('prev-summary-sec').style.display = isInc('summary') ? '' : 'none';

        document.getElementById('prev-experience').textContent = exp;
        document.getElementById('prev-experience-sec').style.display = isInc('experience') ? '' : 'none';

        document.getElementById('prev-education').textContent = edu;
        document.getElementById('prev-education-sec').style.display = isInc('education') ? '' : 'none';

        const skillsArr = skills.split(',').map(s => s.trim()).filter(Boolean);
        document.getElementById('prev-skills').innerHTML = skillsArr.map(s => \`
          <span style="background:#f1f5f9; color:#1e293b; padding:0.2rem 0.6rem; border-radius:4px; font-weight:500;">\${escRes(s)}</span>
        \`).join('');
        document.getElementById('prev-skills-sec').style.display = isInc('skills') ? '' : 'none';

        const customWrap = document.getElementById('prev-custom-sections');
        if (customWrap) {
          const cards = document.querySelectorAll('#custom-fields-list .res-custom-card');
          const htmlParts = [];
          cards.forEach(card => {
            const cb = card.querySelector('.custom-inc-cb');
            const pill = card.querySelector('.res-inc-box');
            const pillTxt = pill ? pill.querySelector('span') : null;
            const titleInput = card.querySelector('.custom-title-input');
            const dataInput = card.querySelector('.custom-data-input');
            const checked = !cb || cb.checked;
            if (pill) pill.classList.toggle('is-no', !checked);
            if (pillTxt) pillTxt.textContent = checked ? 'Yes' : 'No';
            if (titleInput) titleInput.style.opacity = checked ? '' : '0.55';
            if (dataInput) dataInput.style.opacity = checked ? '' : '0.55';
            if (!checked) return;

            const cTitle = (titleInput ? titleInput.value : '').trim();
            const cData = (dataInput ? dataInput.value : '').trim();
            if (!cTitle && !cData) return;

            htmlParts.push(
              '<div style="margin-top:1.25rem;">' +
                (cTitle ? '<h3 style="font-size:0.95rem; text-transform:uppercase; letter-spacing:0.05em; font-weight:700; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:0.25rem; margin-bottom:0.5rem;">' + escRes(cTitle) + '</h3>' : '') +
                (cData ? '<div class="prev-custom-body" style="font-size:0.9rem; line-height:1.6; color:#334155; white-space:pre-line;">' + escRes(cData) + '</div>' : '') +
              '</div>'
            );
          });
          customWrap.innerHTML = htmlParts.join('');
        }
      }

      function addCustomField(initTitle = '', initData = '') {
        const list = document.getElementById('custom-fields-list');
        if (!list) return;
        const card = document.createElement('div');
        card.className = 'res-custom-card';
        card.innerHTML = \`
          <div class="res-custom-card-top">
            <span style="font-size:0.78rem; font-weight:700; color:var(--text-muted);">Custom Field</span>
            <div style="display:flex; align-items:center; gap:0.4rem;">
              <label class="res-inc-box" title="Show in Preview, Print & Download"><input type="checkbox" class="custom-inc-cb" checked><span>Yes</span></label>
              <button type="button" class="btn-remove-custom" title="Remove Field" style="background:none; border:1px solid var(--border-color); color:#ef4444; border-radius:6px; padding:0.1rem 0.45rem; font-size:0.75rem; font-weight:700; cursor:pointer;">✕</button>
            </div>
          </div>
          <div class="res-custom-grid">
            <div>
              <label class="form-label" style="font-size:0.75rem; margin-bottom:0.25rem;">Field Title</label>
              <input type="text" class="form-control custom-title-input" placeholder="e.g. Projects / Languages" value="\${escRes(initTitle)}">
            </div>
            <div>
              <label class="form-label" style="font-size:0.75rem; margin-bottom:0.25rem;">Field Data</label>
              <textarea class="form-control custom-data-input" rows="2" placeholder="Enter details here...">\${escRes(initData)}</textarea>
            </div>
          </div>
        \`;
        card.querySelector('.custom-title-input').addEventListener('input', updateResume);
        card.querySelector('.custom-data-input').addEventListener('input', updateResume);
        card.querySelector('.custom-inc-cb').addEventListener('change', updateResume);
        card.querySelector('.btn-remove-custom').addEventListener('click', () => {
          card.remove();
          updateResume();
        });
        list.appendChild(card);
        updateResume();
      }

      const btnAddCustom = document.getElementById('btn-add-custom-field');
      if (btnAddCustom) {
        btnAddCustom.addEventListener('click', () => addCustomField());
      }

      fields.forEach(f => {
        const el = document.getElementById('res-' + f);
        if (el) el.addEventListener('input', updateResume);
        const cb = document.getElementById('inc-' + f);
        if (cb) cb.addEventListener('change', updateResume);
      });

      document.getElementById('btn-load-resume-sample').addEventListener('click', () => {
        document.getElementById('res-name').value = 'Aman Sharma';
        document.getElementById('res-title').value = 'Senior Product Designer & UI Architect';
        document.getElementById('res-email').value = 'aman.sharma@email.com';
        document.getElementById('res-phone').value = '+91 99887 66554';
        document.getElementById('res-location').value = 'Bengaluru, India';
        document.getElementById('res-link').value = 'portfolio.amansharma.design';
        document.getElementById('res-summary').value = 'Award-winning product designer with 6+ years specializing in design systems, user engagement, and mobile-first responsive architecture.';
        document.getElementById('res-experience').value = 'Lead UI Designer at Nova Labs (2021 - Present)\\n• Spearheaded core design redesign increasing conversion rates by 34%\\n• Built comprehensive Figma design system used across 12 product squads\\n\\nUI/UX Designer at CreativeMinds (2018 - 2021)\\n• Designed cross-platform iOS & Android mobile applications';
        document.getElementById('res-education').value = 'B.Des in Interaction Design\\nNational Institute of Design, 2014 - 2018';
        document.getElementById('res-skills').value = 'Figma, Design Systems, UI/UX, Wireframing, CSS Architecture, User Research, Prototyping';
        updateResume();
        showToast('Sample resume loaded! ⚡', 'success');
      });

      // Direct PDF Download via html2pdf
      const btnPdf = document.getElementById('btn-download-pdf-resume');
      if (btnPdf) {
        btnPdf.addEventListener('click', () => {
          updateResume();
          const rawName = document.getElementById('res-name').value || 'Dinesh_Kumar';
          const filename = rawName.trim().replace(/\\s+/g, '_') + '_Resume.pdf';
          const element = document.getElementById('resume-preview');
          
          if (typeof showToast === 'function') showToast('Generating your PDF resume... ⏳', 'info');

          if (typeof html2pdf !== 'undefined') {
            btnPdf.disabled = true;
            const opt = {
              margin: [10, 10, 10, 10],
              filename: filename,
              image: { type: 'jpeg', quality: 0.98 },
              html2canvas: {
                scale: 2,
                useCORS: true,
                letterRendering: true,
                scrollX: 0,
                scrollY: 0,
                backgroundColor: '#ffffff',
                onclone: (clonedDoc) => {
                  clonedDoc.querySelectorAll('#resume-preview').forEach((cp) => {
                    cp.style.border = 'none';
                    cp.style.borderRadius = '0';
                    cp.style.boxShadow = 'none';
                    cp.style.margin = '0';
                    cp.style.padding = '8px';
                    cp.style.minHeight = 'auto';
                    cp.style.background = '#ffffff';
                    cp.style.color = '#1e293b';
                  });
                }
              },
              jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };
            html2pdf().set(opt).from(element).save().then(() => {
              btnPdf.disabled = false;
              if (typeof showToast === 'function') showToast('PDF downloaded successfully! 🎉', 'success');
            }).catch(() => {
              btnPdf.disabled = false;
              window.print();
            });
          } else {
            window.print();
          }
        });
      }

      // Direct Word .doc Download
      const btnDoc = document.getElementById('btn-download-doc-resume');
      if (btnDoc) {
        btnDoc.addEventListener('click', () => {
          updateResume();
          const rawName = document.getElementById('res-name').value || 'Dinesh_Kumar';
          const filename = rawName.trim().replace(/\\s+/g, '_') + '_Resume.doc';
          const previewClone = document.getElementById('resume-preview').cloneNode(true);
          previewClone.querySelectorAll('[style*="display: none"], [style*="display:none"]').forEach(n => n.remove());
          previewClone.querySelectorAll('#prev-experience, #prev-education, .prev-custom-body').forEach(node => {
            node.innerHTML = escRes(node.textContent).replace(/\\n/g, '<br>');
          });
          const previewHtml = previewClone.innerHTML;

          const docContent = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
            '<head><meta charset="utf-8"><title>' + escRes(rawName) + ' Resume</title>' +
            '<style>' +
            'body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; line-height: 1.5; color: #1e293b; }' +
            'h1 { font-size: 20pt; color: #0f172a; margin-bottom: 4pt; }' +
            'h3 { font-size: 11pt; text-transform: uppercase; border-bottom: 1pt solid #cbd5e1; padding-bottom: 2pt; margin-top: 14pt; color: #0f172a; font-weight: bold; }' +
            'p, div { font-size: 10.5pt; color: #334155; }' +
            'span { font-size: 9.5pt; }' +
            '</style></head><body>' + previewHtml + '</body></html>';

          const blob = new Blob(['\\ufeff', docContent], { type: 'application/msword' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          if (typeof showToast === 'function') showToast('Word document (.doc) downloaded! 🎉', 'success');
        });
      }

      document.getElementById('btn-print-resume').addEventListener('click', () => {
        updateResume();
        window.print();
      });

      document.getElementById('btn-copy-resume-txt').addEventListener('click', () => {
        const prev = document.getElementById('resume-preview').innerText;
        copyToClipboard(prev, document.getElementById('btn-copy-resume-txt'));
      });
    `
  },

  // 5. AI Text & Copy Generator
  "ai-text-generator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="ai-privacy-banner" style="background:rgba(59,130,246,0.08); border:1px solid rgba(59,130,246,0.25); border-radius:var(--radius-md); padding:0.65rem 0.9rem; margin-bottom:1.25rem; display:flex; align-items:center; gap:0.6rem; font-size:0.8125rem; color:var(--text-main);">
        <span style="font-size:1.15rem; flex-shrink:0;">🔒</span>
        <span><strong>100% Client-Side Privacy:</strong> Generated locally inside your browser using smart algorithmic templates. No external API key required &amp; zero data sent to external servers.</span>
      </div>
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" for="gen-type">Content Type to Generate</label>
            <select class="form-control" id="gen-type">
              <option value="blog_intro">Catchy Blog / Article Introduction</option>
              <option value="social_post">Social Media Post (LinkedIn / Instagram / X)</option>
              <option value="product_desc">E-Commerce Product Description</option>
              <option value="slogan">Brand Slogans & Catchy Taglines</option>
              <option value="bullet_benefits">Engaging Bullet Points & Features</option>
              <option value="video_hook">YouTube / Reel Hook & Intro</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="gen-topic">Topic / Product Name / Main Idea</label>
            <input type="text" class="form-control" id="gen-topic" placeholder="e.g. Eco-Friendly Bamboo Coffee Tumbler, SmartHub Online Tools">
          </div>

          <div class="form-group">
            <label class="form-label" for="gen-details">Key Details / Audience / Features</label>
            <textarea class="form-control" id="gen-details" rows="3" placeholder="e.g. Keeps drinks hot for 12 hours, zero plastic, lightweight, target audience is busy professionals and students."></textarea>
          </div>

          <button class="btn btn-primary btn-block" id="btn-generate-copy">
            <span>✨ Generate Creative AI Options</span>
          </button>
        </div>

        <div class="workspace-col">
          <label class="form-label">Generated Options (Click Copy on your favorite)</label>
          <div id="copy-options-container" style="display:flex; flex-direction:column; gap:1rem;">
            <div style="background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.5rem; text-align:center; color:var(--text-muted);">
              Enter your topic on the left and click "Generate Creative AI Options" to get 3 unique copy variations.
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      const genType = document.getElementById('gen-type');
      const genTopic = document.getElementById('gen-topic');
      const genDetails = document.getElementById('gen-details');
      const btnGen = document.getElementById('btn-generate-copy');
      const container = document.getElementById('copy-options-container');

      btnGen.addEventListener('click', () => {
        const topic = genTopic.value.trim() || 'Modern Digital Productivity';
        const details = genDetails.value.trim() || 'Fast, secure, browser-based utilities for creators and professionals.';
        const type = genType.value;

        let options = [];

        if (type === 'blog_intro') {
          options = [
            'In today\\'s fast-paced digital era, ' + topic + ' has transformed from a luxury into an absolute necessity. Whether you\\'re an industry veteran or just getting started, understanding how ' + details + ' can elevate your daily output is the key to staying ahead. Here is everything you need to know.',
            'What if the secret to mastering ' + topic + ' was far simpler than you thought? While most people struggle with outdated workflows, modern techniques focusing on ' + details + ' are revolutionizing results. Let\\'s dive into the core strategies.',
            'We\\'ve all been there: staring at an overwhelming task list wishing for a better way. That\\'s where ' + topic + ' steps in. By harnessing ' + details + ', you can unlock unprecedented efficiency and peace of mind.'
          ];
        } else if (type === 'social_post') {
          options = [
            '🚀 Level up your game with ' + topic + '!\\n\\nMost people overlook this, but focusing on ' + details + ' changes everything.\\n\\n💡 Key takeaway: Work smarter, not harder.\\n\\n👉 What\\'s your favorite strategy? Drop a comment below! #Productivity #Growth #' + topic.replace(/\\s+/g, ''),
            '✨ Stop wasting time on manual work.\\n\\nHere is why ' + topic + ' is a game changer:\\n• Instant results\\n• ' + details + '\\n• 100% private & effortless\\n\\nSave this post for later! 📌 #' + topic.replace(/\\s+/g, ''),
            '🔥 Unpopular opinion: You don\\'t need complex software to achieve big results with ' + topic + '.\\n\\nAll you need is the right approach: ' + details + '.\\n\\nAgree or disagree? Let\\'s discuss below! 👇'
          ];
        } else if (type === 'product_desc') {
          options = [
            'Meet ' + topic + ' — designed for those who demand the highest quality without compromise. Engineered with ' + details + ', this solution delivers unmatched reliability and effortless elegance every single day.',
            'Upgrade your routine with ' + topic + '. Carefully crafted to deliver superior performance, it highlights ' + details + ' so you can focus on what matters most. Experience the difference today.',
            'Discover the future of ' + topic + '. Lightweight, durable, and thoughtfully built around ' + details + ', it\\'s the ultimate companion for creators and professionals alike.'
          ];
        } else if (type === 'slogan') {
          options = [
            topic + ' — Smarter, Faster, Better.',
            'Empowering Your World with ' + topic + '.',
            topic + ': Where Simplicity Meets Power.'
          ];
        } else if (type === 'bullet_benefits') {
          options = [
            '• Lightning-Fast Execution: Experience instant speed with ' + topic + '.\\n• Privacy First: Completely safe with ' + details + '.\\n• Zero Clutter: Clean, intuitive design built for modern workflows.',
            '• 100% Free & Accessible: No subscriptions or hidden fees.\\n• Seamless Usability: ' + details + '.\\n• Guaranteed Precision: Built for reliable, daily excellence.',
            '• Boosted Efficiency: Finish tasks in seconds, not hours.\\n• Tailored for ' + topic + ' enthusiasts.\\n• ' + details + '.'
          ];
        } else {
          options = [
            'Stop scrolling! If you are struggling with ' + topic + ', this one trick will change everything.',
            'Here is the #1 mistake 90% of people make with ' + topic + ' (and how to fix it in 30 seconds):',
            'You won\\'t believe how easy ' + topic + ' becomes once you understand this:'
          ];
        }

        function escOpt(s) {
          return String(s).replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
        }

        container.innerHTML = options.map((opt, idx) => \`
          <div style="background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.25rem; position:relative;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
              <span class="badge badge-primary">Option \${idx + 1}</span>
              <button class="btn btn-sm btn-secondary copy-opt-btn" data-text="\${encodeURIComponent(opt)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                <span>Copy</span>
              </button>
            </div>
            <div style="font-size:0.95rem; line-height:1.6; color:var(--text-main); white-space:pre-line;">\${escOpt(opt)}</div>
          </div>
        \`).join('');

        container.querySelectorAll('.copy-opt-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const raw = decodeURIComponent(btn.dataset.text);
            copyToClipboard(raw, btn);
          });
        });

        showToast('Generated 3 AI options! ✨', 'success');
      });
    `
  },

  // 6. AI Bill, Parchi & Photo Helper (Vision OCR + Invoice Bridge)
  "ai-vision-document-helper": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="sh-ai-toolbar">
        <div class="sh-ai-toolbar-left">
          <span class="sh-ai-mode-badge" id="vis-mode-badge">⚡ Browser OCR + Optional Live Gemini Vision</span>
          <span style="color:var(--text-muted);">Bill, parchi, note ya document ki photo upload karein — items, total, text &amp; summary paayein.</span>
        </div>
        <div class="sh-ai-toolbar-controls">
          <select id="vis-task" aria-label="Task Mode">
            <option value="bill_extract">🧾 Bill / Parchi → Items &amp; Total</option>
            <option value="ocr">📝 Photo → Editable Text (OCR)</option>
            <option value="summary">💡 Smart Document Summary</option>
          </select>
          <select id="vis-lang" aria-label="Output Language">
            <option value="hinglish">Hinglish</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="en">English</option>
          </select>
          <button type="button" class="btn btn-secondary btn-sm" id="vis-connect-btn">⚙️</button>
        </div>
      </div>

      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="dropzone" id="vis-dropzone" style="cursor:pointer; text-align:center; padding:1.75rem 1rem;">
            <input type="file" id="vis-file" accept="image/*" capture="environment" style="display:none;">
            <div style="font-size:2.3rem; margin-bottom:0.4rem;">📸</div>
            <h3 style="margin:0 0 0.3rem; font-size:1.05rem;">Upload Bill / Parchi / Document Photo</h3>
            <p style="margin:0; font-size:0.84rem; color:var(--text-muted);">Tap to open camera/gallery or drag &amp; drop JPG, PNG, WebP</p>
          </div>

          <div id="vis-preview-wrap" style="display:none; margin-top:1rem; text-align:center;">
            <img id="vis-preview-img" alt="Uploaded document preview" style="max-width:100%; max-height:310px; border-radius:12px; border:1px solid var(--border-color); object-fit:contain; background:var(--bg-surface-alt);">
            <div style="margin-top:0.5rem; font-size:0.78rem; color:var(--text-muted);" id="vis-file-info"></div>
          </div>

          <div class="form-group" style="margin-top:1rem;">
            <label class="form-label" for="vis-paste-text">Or Paste Bill / Document Text Directly (Optional)</label>
            <textarea class="form-control" id="vis-paste-text" rows="4" placeholder="e.g.&#10;Chini 2kg 90&#10;Chai Patti 1 180&#10;Oil 1L 165&#10;Total 435"></textarea>
          </div>

          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="vis-analyze-btn" style="flex:1;">✨ Analyze with AI</button>
            <button type="button" class="btn btn-secondary" id="vis-clear-btn">Clear</button>
          </div>
          <div id="vis-status" style="margin-top:0.6rem; font-size:0.82rem; color:var(--primary); font-weight:600;"></div>
        </div>

        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" style="display:flex; justify-content:space-between; align-items:center;">
              <span>AI Result / Extracted Text</span>
              <button type="button" class="btn btn-sm btn-secondary" id="vis-copy-btn">Copy Text</button>
            </label>
            <textarea class="form-control" id="vis-output" rows="9" placeholder="Extracted text, bill breakdown, or summary will appear here..."></textarea>
          </div>

          <div id="vis-bill-section" style="margin-top:0.85rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
              <strong style="font-size:0.9rem;">🧾 Parsed Bill Items (Editable)</strong>
              <button type="button" class="btn btn-sm btn-secondary" id="vis-add-row">+ Add Row</button>
            </div>
            <div class="sh-vision-table-wrap">
              <table class="sh-vision-table" id="vis-table">
                <thead><tr><th>Item</th><th style="width:72px;">Qty</th><th style="width:88px;">Rate (₹)</th><th style="width:92px;">Amount (₹)</th><th style="width:38px;"></th></tr></thead>
                <tbody id="vis-tbody"></tbody>
              </table>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-top:0.65rem; padding:0.65rem 0.85rem; background:var(--bg-surface-alt); border-radius:10px; border:1px solid var(--border-color);">
              <span style="font-size:0.84rem;">Subtotal: <strong id="vis-subtotal">₹0</strong> | Est. GST (18%): <strong id="vis-gst">₹0</strong></span>
              <span style="font-size:0.95rem; font-weight:800; color:var(--primary);">Total: <span id="vis-grand">₹0</span></span>
            </div>
          </div>

          <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-top:0.85rem;">
            <button type="button" class="btn btn-secondary btn-sm" id="vis-dl-csv">📥 Download CSV</button>
            <button type="button" class="btn btn-secondary btn-sm" id="vis-dl-txt">📄 Download .txt</button>
            <button type="button" class="btn btn-secondary btn-sm" id="vis-wa-btn">💬 Share WhatsApp</button>
            <a href="invoice-generator.html" class="btn btn-primary btn-sm" style="text-decoration:none;">🧾 Open Invoice Tool</a>
          </div>
        </div>
      </div>
    `,
    script: `
      const dropzone = document.getElementById('vis-dropzone');
      const fileInput = document.getElementById('vis-file');
      const previewWrap = document.getElementById('vis-preview-wrap');
      const previewImg = document.getElementById('vis-preview-img');
      const fileInfo = document.getElementById('vis-file-info');
      const pasteText = document.getElementById('vis-paste-text');
      const taskSel = document.getElementById('vis-task');
      const langSel = document.getElementById('vis-lang');
      const analyzeBtn = document.getElementById('vis-analyze-btn');
      const clearBtn = document.getElementById('vis-clear-btn');
      const statusEl = document.getElementById('vis-status');
      const outputEl = document.getElementById('vis-output');
      const tbody = document.getElementById('vis-tbody');
      const subtotalEl = document.getElementById('vis-subtotal');
      const gstEl = document.getElementById('vis-gst');
      const grandEl = document.getElementById('vis-grand');
      const badgeEl = document.getElementById('vis-mode-badge');

      let currentDataUrl = '';
      let currentMime = 'image/jpeg';

      function refreshBadge() {
        const cfg = typeof window.shGetAIConfig === 'function' ? window.shGetAIConfig() : { isLive: false };
        if (cfg.isLive) {
          badgeEl.textContent = '✨ Live Gemini 2.5 Flash Vision Ready';
          badgeEl.classList.add('live');
        } else {
          badgeEl.textContent = '⚡ Browser OCR (Free) + Optional Live Gemini';
          badgeEl.classList.remove('live');
        }
      }
      refreshBadge();

      document.getElementById('vis-connect-btn').addEventListener('click', () => {
        if (window.openSmartHubCopilot) {
          window.openSmartHubCopilot();
          const sBtn = document.getElementById('sh-ai-btn-settings');
          if (sBtn) sBtn.click();
        }
      });

      function handleFile(file) {
        if (!file || !file.type.startsWith('image/')) {
          if (typeof showToast === 'function') showToast('Please select a valid image file.', 'warning');
          return;
        }
        currentMime = file.type || 'image/jpeg';
        const reader = new FileReader();
        reader.onload = (e) => {
          currentDataUrl = e.target.result;
          previewImg.src = currentDataUrl;
          previewWrap.style.display = 'block';
          fileInfo.textContent = file.name + ' (' + (file.size / 1024).toFixed(0) + ' KB)';
        };
        reader.readAsDataURL(file);
      }

      dropzone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));
      dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
      });

      function recalcTotals() {
        let sum = 0;
        tbody.querySelectorAll('tr').forEach(tr => {
          const amt = parseFloat(tr.querySelector('.v-amt').value) || 0;
          sum += amt;
        });
        const gst = Math.round(sum * 0.18 * 100) / 100;
        subtotalEl.textContent = '₹' + sum.toLocaleString('en-IN', { maximumFractionDigits: 2 });
        gstEl.textContent = '₹' + gst.toLocaleString('en-IN', { maximumFractionDigits: 2 });
        grandEl.textContent = '₹' + (sum + gst).toLocaleString('en-IN', { maximumFractionDigits: 2 });
      }

      function addBillRow(name, qty, rate, amt) {
        const tr = document.createElement('tr');
        tr.innerHTML = '<td><input class="v-name" value="' + String(name || '').replace(/"/g, '&quot;') + '" placeholder="Item name"></td>'
          + '<td><input class="v-qty" type="number" step="any" value="' + (qty || 1) + '"></td>'
          + '<td><input class="v-rate" type="number" step="any" value="' + (rate || 0) + '"></td>'
          + '<td><input class="v-amt" type="number" step="any" value="' + (amt || 0) + '"></td>'
          + '<td><button type="button" class="sh-ai-mini-btn v-del" title="Remove">✕</button></td>';
        const qIn = tr.querySelector('.v-qty');
        const rIn = tr.querySelector('.v-rate');
        const aIn = tr.querySelector('.v-amt');
        const syncAmt = () => { aIn.value = Math.round((parseFloat(qIn.value) || 0) * (parseFloat(rIn.value) || 0) * 100) / 100; recalcTotals(); };
        qIn.addEventListener('input', syncAmt);
        rIn.addEventListener('input', syncAmt);
        aIn.addEventListener('input', recalcTotals);
        tr.querySelector('.v-del').addEventListener('click', () => { tr.remove(); recalcTotals(); });
        tbody.appendChild(tr);
        recalcTotals();
      }
      document.getElementById('vis-add-row').addEventListener('click', () => addBillRow('', 1, 0, 0));

      function parseBillLines(text) {
        const rows = [];
        String(text || '').split(/\\r?\\n/).forEach(line => {
          const clean = line.trim();
          if (!clean || /^(total|subtotal|grand total|gst|cgst|sgst|tax|date|invoice|bill)/i.test(clean)) return;
          const m = clean.match(/^(.+?)\\s+(?:(\\d+(?:\\.\\d+)?)\\s*(?:kg|g|l|ltr|pcs|pc|x|×)?\\s+)?(?:₹|rs\\.?|inr)?\\s*(\\d+(?:\\.\\d+)?)$/i);
          if (m) {
            const name = m[1].replace(/[\\-–:,]+$/, '').trim();
            const amount = parseFloat(m[3]);
            const qty = m[2] ? parseFloat(m[2]) : 1;
            const rate = qty > 0 ? Math.round((amount / qty) * 100) / 100 : amount;
            if (name.length >= 2 && amount > 0 && amount < 10000000) {
              rows.push({ name, qty, rate, amount });
            }
          }
        });
        return rows;
      }

      function buildLocalSummary(rawText, lang) {
        const lines = String(rawText || '').split(/\\r?\\n/).map(s => s.trim()).filter(Boolean);
        const nums = String(rawText || '').match(/(?:₹|rs\\.?|inr)?\\s*\\d+(?:[.,]\\d+)?/gi) || [];
        const dates = String(rawText || '').match(/\\b\\d{1,2}[\\/\\-.]\\d{1,2}[\\/\\-.]\\d{2,4}\\b/g) || [];
        const header = lang === 'hi' ? '📌 स्मार्ट दस्तावेज़ सारांश' : lang === 'en' ? '📌 Smart Document Summary' : '📌 Smart Document Summary (Local)';
        return header + '\\n'
          + '• Lines found: ' + lines.length + '\\n'
          + '• Dates detected: ' + (dates.length ? dates.join(', ') : 'None found') + '\\n'
          + '• Key numbers/amounts: ' + (nums.slice(0, 8).join(', ') || 'None') + '\\n\\n'
          + '--- Top Highlights ---\\n'
          + lines.slice(0, 6).map(l => '• ' + l).join('\\n')
          + '\\n\\n💡 Tip: Full AI Hindi/Hinglish deep analysis ke liye ⚙️ Settings mein Live Gemini connect karein.';
      }

      function loadTesseract() {
        return new Promise((resolve, reject) => {
          if (window.Tesseract) return resolve(window.Tesseract);
          const s = document.createElement('script');
          s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
          s.onload = () => resolve(window.Tesseract);
          s.onerror = () => reject(new Error('Could not load OCR library'));
          document.head.appendChild(s);
        });
      }

      analyzeBtn.addEventListener('click', async () => {
        refreshBadge();
        const task = taskSel.value;
        const lang = langSel.value;
        const manualText = pasteText.value.trim();

        if (!currentDataUrl && !manualText) {
          if (typeof showToast === 'function') showToast('Pehle photo upload karein ya text paste karein!', 'warning');
          return;
        }

        analyzeBtn.disabled = true;
        statusEl.textContent = 'Analyzing... please wait ⏳';
        let extracted = manualText;

        try {
          const cfg = typeof window.shGetAIConfig === 'function' ? window.shGetAIConfig() : { isLive: false };
          if (cfg.isLive && currentDataUrl) {
            statusEl.textContent = 'Reading image with Live Gemini 2.5 Flash Vision... ✨';
            const liveOut = await window.callSmartHubAI('', 'SmartHub AI Vision Helper', {
              imageBase64: currentDataUrl,
              mimeType: currentMime,
              task,
              language: lang
            });
            if (liveOut) {
              outputEl.value = liveOut;
              const jMatch = liveOut.match(/\`\`\`json([\\s\\S]*?)\`\`\`/i);
              if (jMatch) {
                try {
                  const parsed = JSON.parse(jMatch[1]);
                  if (Array.isArray(parsed.items) && parsed.items.length) {
                    tbody.innerHTML = '';
                    parsed.items.forEach(it => addBillRow(it.name, it.qty || 1, it.rate || it.amount || 0, it.amount || 0));
                  }
                } catch (e) {}
              } else {
                const autoRows = parseBillLines(liveOut);
                if (autoRows.length) {
                  tbody.innerHTML = '';
                  autoRows.forEach(r => addBillRow(r.name, r.qty, r.rate, r.amount));
                }
              }
              statusEl.textContent = '✅ Live Gemini Vision analysis complete!';
              analyzeBtn.disabled = false;
              return;
            }
          }

          if (!extracted && currentDataUrl) {
            statusEl.textContent = 'Loading browser OCR engine (Tesseract.js)...';
            const Tess = await loadTesseract();
            const ocrLang = lang === 'hi' ? 'hin+eng' : 'eng';
            statusEl.textContent = 'Scanning text from photo locally (100% private)...';
            const res = await Tess.recognize(currentDataUrl, ocrLang, {
              logger: (m) => {
                if (m && m.status === 'recognizing text' && typeof m.progress === 'number') {
                  statusEl.textContent = 'Reading text: ' + Math.round(m.progress * 100) + '%';
                }
              }
            });
            extracted = (res && res.data && res.data.text ? res.data.text : '').trim();
          }

          if (!extracted) {
            statusEl.textContent = 'No readable text found. Try a clearer, well-lit photo or paste text manually.';
            analyzeBtn.disabled = false;
            return;
          }

          if (task === 'summary') {
            outputEl.value = buildLocalSummary(extracted, lang);
          } else {
            outputEl.value = extracted;
          }

          const rows = parseBillLines(extracted);
          if (rows.length) {
            tbody.innerHTML = '';
            rows.forEach(r => addBillRow(r.name, r.qty, r.rate, r.amount));
            statusEl.textContent = '✅ Found ' + rows.length + ' bill items! You can edit any cell below.';
          } else {
            statusEl.textContent = '✅ Text extracted! Add/edit items manually in table if needed.';
          }
        } catch (err) {
          statusEl.textContent = '⚠️ Error: ' + (err && err.message ? err.message : 'Unable to process image');
        }
        analyzeBtn.disabled = false;
      });

      clearBtn.addEventListener('click', () => {
        currentDataUrl = '';
        fileInput.value = '';
        previewWrap.style.display = 'none';
        pasteText.value = '';
        outputEl.value = '';
        tbody.innerHTML = '';
        statusEl.textContent = '';
        recalcTotals();
      });

      document.getElementById('vis-copy-btn').addEventListener('click', function() {
        if (outputEl.value) copyToClipboard(outputEl.value, this);
      });

      document.getElementById('vis-dl-txt').addEventListener('click', () => {
        if (!outputEl.value) return;
        const blob = new Blob([outputEl.value], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'smarthub-bill-ocr.txt';
        a.click();
      });

      document.getElementById('vis-dl-csv').addEventListener('click', () => {
        const lines = ['Item,Qty,Rate,Amount'];
        tbody.querySelectorAll('tr').forEach(tr => {
          const n = '"' + (tr.querySelector('.v-name').value || '').replace(/"/g, '""') + '"';
          lines.push([n, tr.querySelector('.v-qty').value, tr.querySelector('.v-rate').value, tr.querySelector('.v-amt').value].join(','));
        });
        const blob = new Blob([lines.join('\\n')], { type: 'text/csv;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'smarthub-bill-items.csv';
        a.click();
      });

      document.getElementById('vis-wa-btn').addEventListener('click', () => {
        const items = [];
        tbody.querySelectorAll('tr').forEach(tr => {
          items.push('• ' + (tr.querySelector('.v-name').value || 'Item') + ' x' + tr.querySelector('.v-qty').value + ' = ₹' + tr.querySelector('.v-amt').value);
        });
        const msg = items.length
          ? '🧾 *Bill Summary (SmartHub AI)*\\n' + items.join('\\n') + '\\n*Subtotal:* ' + subtotalEl.textContent + '\\n*Total (incl. GST):* ' + grandEl.textContent
          : (outputEl.value || 'SmartHub Bill Helper').slice(0, 1200);
        window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
      });

      addBillRow('Sample Item (edit/delete)', 1, 100, 100);
    `
  },

  // 7. AI Business & Creator Kit (1 Input -> 6 Outputs)
  "ai-business-creator-kit": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="sh-ai-toolbar">
        <div class="sh-ai-toolbar-left">
          <span class="sh-ai-mode-badge" id="kit-mode-badge">⚡ Smart Local + Optional Live Gemini</span>
          <span style="color:var(--text-muted);">Ek input likhein — WhatsApp Promo, Insta Caption, YouTube SEO, Customer Reply, Status Post &amp; Ad Headline sab ek saath!</span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="kit-connect-btn">⚙️ Connect Live AI</button>
      </div>

      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" for="kit-name">Shop / Brand / YouTube Channel Name</label>
            <input type="text" class="form-control" id="kit-name" placeholder="e.g. Sharma Electronics / Kisan Tech Hindi">
          </div>
          <div class="form-group">
            <label class="form-label" for="kit-product">Product / Service / Video Topic *</label>
            <input type="text" class="form-control" id="kit-product" placeholder="e.g. Fresh Desi Ghee, Mobile Repair, Tractor Mileage Guide">
          </div>
        </div>
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" for="kit-offer">Offer / Key Highlight / USP</label>
            <input type="text" class="form-control" id="kit-offer" placeholder="e.g. Flat 20% Off today, Free Home Delivery, 100% Pure">
          </div>
          <div class="form-row">
            <div class="form-group" style="flex:1;">
              <label class="form-label" for="kit-city">City / Area</label>
              <input type="text" class="form-control" id="kit-city" placeholder="e.g. Jaipur / India">
            </div>
            <div class="form-group" style="flex:1;">
              <label class="form-label" for="kit-contact">WhatsApp / Contact / Link</label>
              <input type="text" class="form-control" id="kit-contact" placeholder="e.g. 98765-43210">
            </div>
          </div>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:center; margin-top:0.5rem;">
        <select class="form-control" id="kit-lang" style="width:auto; min-width:140px;">
          <option value="hinglish">Hinglish (Best for India)</option>
          <option value="hi">हिंदी (Hindi)</option>
          <option value="en">English</option>
        </select>
        <select class="form-control" id="kit-tone" style="width:auto; min-width:160px;">
          <option value="friendly">Friendly &amp; Warm</option>
          <option value="short_whatsapp">Short WhatsApp Style</option>
          <option value="persuasive">Persuasive / Sales Offer</option>
          <option value="professional">Professional Brand</option>
        </select>
        <button type="button" class="btn btn-primary" id="kit-generate-btn" style="flex:1; min-width:220px;">🚀 Generate All 6 Marketing Assets</button>
        <button type="button" class="btn btn-secondary" id="kit-copy-all">📋 Copy All</button>
        <button type="button" class="btn btn-secondary" id="kit-dl-all">📥 Download .txt</button>
      </div>
      <div id="kit-status" style="margin-top:0.6rem; font-size:0.82rem; color:var(--primary); font-weight:600;"></div>

      <div class="sh-kit-grid" id="kit-grid">
        <div class="sh-kit-card">
          <div class="sh-kit-card-head"><span>💬 1. WhatsApp Promo</span><div style="display:flex; gap:0.3rem;"><button type="button" class="sh-ai-mini-btn kit-copy" data-target="kit-wa">Copy</button><button type="button" class="sh-ai-mini-btn" id="kit-send-wa">Send</button></div></div>
          <textarea id="kit-wa" placeholder="Your WhatsApp Business broadcast message..."></textarea>
        </div>
        <div class="sh-kit-card">
          <div class="sh-kit-card-head"><span>📸 2. Instagram Caption + Tags</span><button type="button" class="sh-ai-mini-btn kit-copy" data-target="kit-ig">Copy</button></div>
          <textarea id="kit-ig" placeholder="Engaging Instagram Reel/Post caption with hashtags..."></textarea>
        </div>
        <div class="sh-kit-card">
          <div class="sh-kit-card-head"><span>▶️ 3. YouTube Title &amp; Description</span><button type="button" class="sh-ai-mini-btn kit-copy" data-target="kit-yt">Copy</button></div>
          <textarea id="kit-yt" placeholder="SEO-ready YouTube title, description & tags..."></textarea>
        </div>
        <div class="sh-kit-card">
          <div class="sh-kit-card-head"><span>🤝 4. Customer Reply &amp; Follow-up</span><button type="button" class="sh-ai-mini-btn kit-copy" data-target="kit-reply">Copy</button></div>
          <textarea id="kit-reply" placeholder="Ready reply for price/order/payment inquiries..."></textarea>
        </div>
        <div class="sh-kit-card">
          <div class="sh-kit-card-head"><span>⭐ 5. Google / Status Update Post</span><button type="button" class="sh-ai-mini-btn kit-copy" data-target="kit-gmb">Copy</button></div>
          <textarea id="kit-gmb" placeholder="Short Google Business & WhatsApp Status post..."></textarea>
        </div>
        <div class="sh-kit-card">
          <div class="sh-kit-card-head"><span>🎯 6. Ad Headlines &amp; Hook CTAs</span><button type="button" class="sh-ai-mini-btn kit-copy" data-target="kit-ads">Copy</button></div>
          <textarea id="kit-ads" placeholder="5 punchy headlines & call-to-action lines..."></textarea>
        </div>
      </div>
    `,
    script: `
      const badgeEl = document.getElementById('kit-mode-badge');
      const statusEl = document.getElementById('kit-status');
      const fields = {
        wa: document.getElementById('kit-wa'),
        ig: document.getElementById('kit-ig'),
        yt: document.getElementById('kit-yt'),
        reply: document.getElementById('kit-reply'),
        gmb: document.getElementById('kit-gmb'),
        ads: document.getElementById('kit-ads')
      };

      function refreshBadge() {
        const cfg = typeof window.shGetAIConfig === 'function' ? window.shGetAIConfig() : { isLive: false };
        badgeEl.textContent = cfg.isLive ? '✨ Live Gemini 2.5 Flash Connected' : '⚡ Smart Local + Optional Live Gemini';
        badgeEl.classList.toggle('live', cfg.isLive);
      }
      refreshBadge();

      document.getElementById('kit-connect-btn').addEventListener('click', () => {
        if (window.openSmartHubCopilot) {
          window.openSmartHubCopilot();
          const sBtn = document.getElementById('sh-ai-btn-settings');
          if (sBtn) sBtn.click();
        }
      });

      function buildLocalKit(d) {
        const tag = d.product.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 18) || 'smarthub';
        const brandTag = d.name.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 18) || 'localbusiness';
        const cityLine = d.city ? (' (' + d.city + ')') : '';
        const cta = d.contact ? ('Order / Contact: ' + d.contact) : 'Reply YES or DM us now!';
        if (d.lang === 'hi') {
          return {
            wa: '🎉 *' + d.name + '*' + cityLine + '\\n\\nअब पाएं *' + d.product + '* — ' + d.offer + '!\\n✅ भरोसेमंद क्वालिटी\\n✅ तेज़ सर्विस\\n\\n📲 ' + cta + '\\nआज ही ऑर्डर करें!',
            ig: '✨ ' + d.product + ' — अब और भी बेहतर!' + cityLine + '\\n\\n' + d.offer + '। ' + d.name + ' के साथ पाएं बेस्ट क्वालिटी और पूरा भरोसा।\\n\\n📩 ' + cta + '\\n\\n#' + tag + ' #' + brandTag + ' #IndiaBusiness #VocalForLocal #BestOffer #TrendingIndia',
            yt: 'TITLE: ' + d.product + ' | ' + d.offer + ' — ' + d.name + '\\n\\nDESCRIPTION:\\nनमस्ते दोस्तों! इस वीडियो में हम बात करेंगे ' + d.product + ' के बारे में। ' + d.offer + '।\\n\\nसंपर्क करें: ' + (d.contact || d.name) + '\\n\\nTAGS: ' + d.product + ', ' + d.name + ', ' + d.city + ', hindi guide',
            reply: 'नमस्ते जी! ' + d.name + ' में संपर्क करने के लिए धन्यवाद 🙏\\n\\n' + d.product + ' उपलब्ध है (' + d.offer + ')।\\nकृपया अपना नाम, मात्रा और पता भेज दें — हम तुरंत कन्फर्म कर देंगे!\\n📞 ' + (d.contact || ''),
            gmb: '⭐ ताज़ा अपडेट — ' + d.name + cityLine + '\\n' + d.product + ' पर शानदार ऑफर: ' + d.offer + '! आज ही पधारें या कॉल करें: ' + (d.contact || 'In-store'),
            ads: '1) ' + d.product + ' पर ' + d.offer + '!\\n2) ' + d.city + ' में सबसे भरोसेमंद ' + d.name + '\\n3) देर न करें — सीमित समय ऑफर!\\n4) एक कॉल में घर तक सर्विस।\\n5) क्वालिटी ऐसी जो बार-बार बुलाए!'
          };
        }
        if (d.lang === 'en') {
          return {
            wa: '🔥 *' + d.name + '*' + cityLine + '\\n\\nUpgrade with *' + d.product + '* — ' + d.offer + '!\\n✅ Trusted Quality\\n✅ Fast Support\\n\\n📲 ' + cta,
            ig: 'Ready for the best ' + d.product + '?' + cityLine + ' ✨\\n\\n' + d.name + ' brings you ' + d.offer + '. Save this post & share with someone who needs it!\\n\\n📩 ' + cta + '\\n\\n#' + tag + ' #' + brandTag + ' #SmallBusiness #BestDeal #QualityFirst #ShopNow',
            yt: 'TITLE: ' + d.product + ' — ' + d.offer + ' | ' + d.name + '\\n\\nDESCRIPTION:\\nDiscover everything about ' + d.product + ' by ' + d.name + cityLine + '. Special highlight: ' + d.offer + '.\\n\\nConnect with us: ' + (d.contact || d.name) + '\\n\\nTAGS: ' + d.product + ', ' + d.name + ', ' + d.city + ', best offer',
            reply: 'Hello! Thank you for contacting ' + d.name + ' 😊\\n\\nYes, ' + d.product + ' is currently available — ' + d.offer + '.\\nShare your requirement/quantity and we will confirm instantly!\\n📞 ' + (d.contact || ''),
            gmb: '⭐ New Update from ' + d.name + cityLine + '\\nDon\\'t miss out on ' + d.product + ': ' + d.offer + '. Visit us today or reach out at ' + (d.contact || 'our store') + '!',
            ads: '1) ' + d.product + ' — ' + d.offer + '!\\n2) Trusted by Happy Customers in ' + (d.city || 'India') + '\\n3) Limited-Time Deal at ' + d.name + '\\n4) Book/Order in 60 Seconds\\n5) Top Quality. Fair Price. Guaranteed.'
          };
        }
        return {
          wa: '🎉 *' + d.name + '*' + cityLine + '\\n\\nAb *' + d.product + '* par zabardast offer: *' + d.offer + '*!\\n✅ Best Quality & Bharosa\\n✅ Fast Delivery / Service\\n\\n📲 ' + cta + '\\nAaj hi message karein!',
          ig: '✨ ' + d.product + ' chahiye best rate aur quality mein?' + cityLine + '\\n\\n' + d.name + ' lekar aaya hai: ' + d.offer + '! 😍\\nDoston ke saath share karein aur abhi order karein.\\n\\n📩 ' + cta + '\\n\\n#' + tag + ' #' + brandTag + ' #IndiaBusiness #LocalOffer #ReelIndia #BestQuality',
          yt: 'TITLE: ' + d.product + ' | ' + d.offer + ' — ' + d.name + '\\n\\nDESCRIPTION:\\nNamaste dosto! Is video mein dekhiye ' + d.product + ' ke baare mein poori jaankari. ' + d.offer + '.\\n\\nContact / Order: ' + (d.contact || d.name) + '\\n\\nTAGS: ' + d.product + ', ' + d.name + ', ' + d.city + ', hinglish, review',
          reply: 'Namaste ji! ' + d.name + ' mein message karne ke liye dhanyawad 🙏\\n\\nHaan ji, *' + d.product + '* available hai — ' + d.offer + '.\\nApna naam, quantity aur city bhej dein, hum turant confirm kar dete hain!\\n📞 ' + (d.contact || ''),
          gmb: '⭐ Latest Update — ' + d.name + cityLine + '\\n' + d.product + ' par khaas offer: ' + d.offer + '! Aaj hi visit karein ya contact karein: ' + (d.contact || 'DM / Call'),
          ads: '1) ' + d.product + ' — ' + d.offer + '!\\n2) ' + (d.city || 'Aapke shehar') + ' ka trusted ' + d.name + '\\n3) Limited Time Offer — Aaj Hi Book Karein!\\n4) Sahi Rate, Pakki Quality!\\n5) Seedha WhatsApp Par Order Karein!'
        };
      }

      document.getElementById('kit-generate-btn').addEventListener('click', async () => {
        refreshBadge();
        const name = document.getElementById('kit-name').value.trim() || 'SmartHub Partner';
        const product = document.getElementById('kit-product').value.trim();
        const offer = document.getElementById('kit-offer').value.trim() || 'Best quality & special price';
        const city = document.getElementById('kit-city').value.trim() || 'India';
        const contact = document.getElementById('kit-contact').value.trim();
        const lang = document.getElementById('kit-lang').value;
        const tone = document.getElementById('kit-tone').value;

        if (!product) {
          if (typeof showToast === 'function') showToast('Pehle Product / Service / Topic likhein!', 'warning');
          document.getElementById('kit-product').focus();
          return;
        }

        const btn = document.getElementById('kit-generate-btn');
        btn.disabled = true;
        statusEl.textContent = 'Generating all 6 marketing assets... ✨';

        const cfg = typeof window.shGetAIConfig === 'function' ? window.shGetAIConfig() : { isLive: false };
        let result = null;

        if (cfg.isLive) {
          const prompt = 'Create a complete 6-part marketing kit as strictly valid JSON with keys: wa, ig, yt, reply, gmb, ads (each a formatted multi-line string). Details:\\nBrand/Channel: ' + name + '\\nProduct/Topic: ' + product + '\\nOffer/USP: ' + offer + '\\nCity: ' + city + '\\nContact: ' + (contact || 'DM us');
          const out = await window.callSmartHubAI(prompt, 'Expert Indian digital marketing copywriter', { language: lang, tone, maxTokens: 1600 });
          if (out) {
            const jm = out.match(/\\{[\\s\\S]*\\}/);
            if (jm) {
              try {
                const p = JSON.parse(jm[0]);
                if (p.wa && p.ig) result = p;
              } catch (e) {}
            }
          }
        }

        const usedLive = Boolean(result);
        if (!result) result = buildLocalKit({ name, product, offer, city, contact, lang, tone });

        Object.keys(fields).forEach(k => {
          fields[k].value = String(result[k] || '');
        });
        statusEl.textContent = usedLive
          ? '✅ All 6 assets generated with Live Gemini 2.5 Flash!'
          : '✅ All 6 assets generated instantly! (Connect Live Gemini in ⚙️ for custom AI rewrites.)';
        btn.disabled = false;
        if (typeof showToast === 'function') showToast('Business & Creator Kit ready! 🚀', 'success');
      });

      document.querySelectorAll('.kit-copy').forEach(b => {
        b.addEventListener('click', () => {
          const el = document.getElementById(b.dataset.target);
          if (el && el.value) copyToClipboard(el.value, b);
        });
      });

      document.getElementById('kit-send-wa').addEventListener('click', () => {
        const msg = fields.wa.value.trim();
        if (!msg) return;
        window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
      });

      function compileAll() {
        return [
          '=== 1. WHATSAPP PROMO ===\\n' + fields.wa.value,
          '=== 2. INSTAGRAM CAPTION ===\\n' + fields.ig.value,
          '=== 3. YOUTUBE SEO ===\\n' + fields.yt.value,
          '=== 4. CUSTOMER REPLY ===\\n' + fields.reply.value,
          '=== 5. GOOGLE / STATUS POST ===\\n' + fields.gmb.value,
          '=== 6. AD HEADLINES ===\\n' + fields.ads.value
        ].join('\\n\\n');
      }

      document.getElementById('kit-copy-all').addEventListener('click', function() {
        const all = compileAll();
        if (fields.wa.value) copyToClipboard(all, this);
      });

      document.getElementById('kit-dl-all').addEventListener('click', () => {
        if (!fields.wa.value) return;
        const blob = new Blob([compileAll()], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'smarthub-business-creator-kit.txt';
        a.click();
      });
    `
  }
};
