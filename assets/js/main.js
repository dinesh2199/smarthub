/**
 * SMARTHUB - Global Main JavaScript
 * Handles Theme, Real-time Search, Mobile Navigation, Toasts, and UI Helpers.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initDropzoneGuard();
  initMobileMenu();
  initGlobalSearch();
  initNewsletter();
  initStickyAdGuard();
  initAnalytics();
  initToolActionTracking();
  trackCurrentTool();
  initLanguageSwitcher();
  initPWA();
  initSmartHubAICopilot();
  initAIToolsEnhancer();
  initAICalculatorAssistant();
});

/* ===================================================================
   Dropzone Double-Click Picker Fix & Sticky Ad Session Guard
=================================================================== */
function initDropzoneGuard() {
  document.addEventListener('click', (e) => {
    if (e.target && e.target.matches && e.target.matches('.dropzone input[type="file"]')) {
      e.stopPropagation();
    }
  }, true);
}

function initStickyAdGuard() {
  initUnfilledAdCollapser();
  const stickyAd = document.getElementById('sticky-bottom-ad');
  if (!stickyAd) return;
  try {
    if (sessionStorage.getItem('smarthub_hide_sticky_ad') === '1') {
      stickyAd.style.display = 'none';
      document.body.style.paddingBottom = '0';
      return;
    }
    const closeBtn = stickyAd.querySelector('button');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        try { sessionStorage.setItem('smarthub_hide_sticky_ad', '1'); } catch (e) {}
        document.body.style.paddingBottom = '0';
      });
    }
  } catch (e) {}
}

function initUnfilledAdCollapser() {
  function syncAdContainer(ins) {
    if (!ins || !ins.getAttribute) return;
    const status = ins.getAttribute('data-ad-status');
    const wrapper = ins.closest('#sticky-bottom-ad, .ad-slot-wrapper, .ad-infeed-item');
    if (!wrapper) return;
    if (status === 'unfilled') {
      wrapper.style.display = 'none';
      if (wrapper.id === 'sticky-bottom-ad') {
        document.body.style.paddingBottom = '0';
      }
    } else if (status === 'filled') {
      if (wrapper.id === 'sticky-bottom-ad') {
        try {
          if (sessionStorage.getItem('smarthub_hide_sticky_ad') === '1') return;
        } catch (e) {}
      }
      wrapper.style.display = '';
    }
  }

  document.querySelectorAll('ins.adsbygoogle').forEach(syncAdContainer);

  if (typeof MutationObserver === 'function' && document.body) {
    const observer = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'attributes' && m.attributeName === 'data-ad-status') {
          syncAdContainer(m.target);
        } else if (m.type === 'childList' && m.addedNodes) {
          m.addedNodes.forEach((node) => {
            if (!node || node.nodeType !== 1) return;
            if (node.matches && node.matches('ins.adsbygoogle')) {
              syncAdContainer(node);
            }
            if (node.querySelectorAll) {
              node.querySelectorAll('ins.adsbygoogle').forEach(syncAdContainer);
            }
          });
        }
      }
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-ad-status']
    });
  }
}

/* ===================================================================
   Google Analytics 4 (GA4) Integration & Event Tracking
   Set window.SMARTHUB_GA4_ID = 'G-XXXXXXXXXX' to activate live GA4.
=================================================================== */
const SMARTHUB_ANALYTICS_CONFIG = {
  measurementId: (typeof window !== 'undefined' && window.SMARTHUB_GA4_ID) ? window.SMARTHUB_GA4_ID : ''
};

function initAnalytics() {
  const id = SMARTHUB_ANALYTICS_CONFIG.measurementId;
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);
}

function trackToolEvent(eventName, label = '', extra = {}) {
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        event_category: 'SmartHub_Tools',
        event_label: label,
        ...extra
      });
    }
  } catch (e) {}
}

function initToolActionTracking() {
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('.tool-workspace button, .tool-workspace .btn') : null;
    if (!btn) return;
    const txt = (btn.textContent || '').trim().slice(0, 48);
    const match = window.location.pathname.match(/([a-z0-9-]+)\.html$/i);
    const toolId = match ? match[1] : 'unknown';
    if (/download|pdf|csv|excel|whatsapp|print|copy/i.test(txt)) {
      trackToolEvent('tool_output_action', toolId, { action_label: txt });
    } else if (/calculate|convert|generate|merge|split|compress|enhance|save/i.test(txt)) {
      trackToolEvent('tool_run', toolId, { action_label: txt });
    }
  });
}

/* Optional Serverless AI Worker Hook (No API Keys Exposed in Frontend) */
window.SMARTHUB_API_BASE = window.SMARTHUB_API_BASE || '';

function shGetAIConfig() {
  let workerUrl = window.SMARTHUB_API_BASE || '';
  let byokKey = '';
  let lang = 'hinglish';
  let tone = 'friendly';
  try {
    workerUrl = localStorage.getItem('smarthub_ai_worker_url') || workerUrl;
    byokKey = localStorage.getItem('smarthub_ai_byok_key') || '';
    lang = localStorage.getItem('smarthub_ai_lang') || 'hinglish';
    tone = localStorage.getItem('smarthub_ai_tone') || 'friendly';
  } catch (e) {}
  return {
    workerUrl: String(workerUrl || '').trim().replace(/\/$/, ''),
    byokKey: String(byokKey || '').trim(),
    lang,
    tone,
    isLive: Boolean(String(workerUrl || '').trim() || String(byokKey || '').trim())
  };
}
window.shGetAIConfig = shGetAIConfig;

window.streamTypeText = function(targetEl, fullText, opts) {
  if (!targetEl) return Promise.resolve();
  const options = opts || {};
  const isInput = targetEl.tagName === 'TEXTAREA' || targetEl.tagName === 'INPUT';
  const text = String(fullText || '');
  const chunkSize = Math.max(1, options.chunkSize || Math.ceil(text.length / 45));
  const delay = options.delay || 16;
  return new Promise((resolve) => {
    let idx = 0;
    const step = () => {
      idx = Math.min(text.length, idx + chunkSize);
      const slice = text.slice(0, idx);
      if (isInput) targetEl.value = slice;
      else targetEl.textContent = slice;
      if (idx < text.length) {
        setTimeout(step, delay);
      } else {
        if (typeof options.onDone === 'function') options.onDone(text);
        resolve(text);
      }
    };
    step();
  });
};

window.callSmartHubAI = async function(promptText, systemRole, options) {
  const opts = options || {};
  const cfg = shGetAIConfig();
  const language = opts.language || cfg.lang || 'hinglish';
  const tone = opts.tone || cfg.tone || 'friendly';
  const role = systemRole || 'You are SmartHub AI, a helpful assistant for Indian users, students, shopkeepers, creators, and farmers.';
  const prompt = String(promptText || '').trim().slice(0, 8000);
  if (!prompt && !opts.imageBase64) return null;

  // 1. Prefer Cloudflare Worker (keeps owner API key off frontend)
  if (cfg.workerUrl) {
    try {
      if (opts.imageBase64) {
        const vRes = await fetch(cfg.workerUrl + '/api/ai-vision', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: opts.imageBase64,
            mimeType: opts.mimeType || 'image/jpeg',
            task: opts.task || 'bill_extract',
            language,
            prompt
          })
        });
        if (vRes.ok) {
          const vData = await vRes.json();
          if (vData && vData.output) {
            if (typeof opts.onChunk === 'function') opts.onChunk(vData.output);
            return vData.output;
          }
        }
      } else {
        const wantsStream = typeof opts.onChunk === 'function' && opts.stream !== false;
        const res = await fetch(cfg.workerUrl + '/api/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt, role, language, tone, stream: wantsStream, maxTokens: opts.maxTokens || 1200 })
        });
        if (res.ok) {
          const ct = res.headers.get('Content-Type') || '';
          if (wantsStream && ct.includes('text/event-stream') && res.body) {
            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let buf = '';
            let full = '';
            while (true) {
              const { value, done } = await reader.read();
              if (done) break;
              buf += decoder.decode(value, { stream: true });
              const lines = buf.split('\n');
              buf = lines.pop() || '';
              for (const line of lines) {
                if (!line.startsWith('data:')) continue;
                const raw = line.slice(5).trim();
                if (!raw || raw === '[DONE]') continue;
                try {
                  const evt = JSON.parse(raw);
                  const chunk = evt?.candidates?.[0]?.content?.parts?.[0]?.text || '';
                  if (chunk) {
                    full += chunk;
                    opts.onChunk(full, chunk);
                  }
                } catch (e) {}
              }
            }
            if (full) return full;
          } else {
            const data = await res.json();
            if (data && data.output) {
              if (typeof opts.onChunk === 'function') opts.onChunk(data.output);
              return data.output;
            }
          }
        }
      }
    } catch (e) {}
  }

  // 2. Optional user-supplied personal Gemini key (stored ONLY in their own browser localStorage)
  if (cfg.byokKey) {
    try {
      const langLine = language === 'hi'
        ? 'Reply in Hindi (Devanagari).'
        : language === 'hinglish'
          ? 'Reply in natural conversational Hinglish (Roman Hindi).'
          : 'Reply in clear concise English.';
      const toneLine = tone === 'short_whatsapp'
        ? 'Keep it short, WhatsApp-ready with tasteful emojis.'
        : 'Tone: ' + tone + '.';
      const parts = [{ text: prompt || 'Analyze this image.' }];
      if (opts.imageBase64) {
        parts.push({
          inline_data: {
            mime_type: opts.mimeType || 'image/jpeg',
            data: String(opts.imageBase64).replace(/^data:[^;]+;base64,/, '')
          }
        });
      }
      const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(cfg.byokKey);
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: role + ' ' + langLine + ' ' + toneLine }] },
          contents: [{ parts }],
          generationConfig: { maxOutputTokens: opts.maxTokens || 1400, temperature: 0.5 }
        })
      });
      if (res.ok) {
        const json = await res.json();
        const out = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (out) {
          if (typeof opts.onChunk === 'function') opts.onChunk(out);
          return out;
        }
      }
    } catch (e) {}
  }

  return null;
};

/* ===================================================================
   Path Resolver Helpers
=================================================================== */
function isSubPage() {
  return window.location.pathname.includes('/tools/');
}

function getBaseUrl() {
  return isSubPage() ? '../' : './';
}

function getToolUrl(toolId) {
  return `${toolId}.html`;
}

/* ===================================================================
   Theme Management (Light / Dark Mode)
=================================================================== */
function initTheme() {
  const savedTheme = localStorage.getItem('smarthub_theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  applyTheme(currentTheme);

  const toggleBtns = document.querySelectorAll('.theme-toggle');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(activeTheme);
      localStorage.setItem('smarthub_theme', activeTheme);
      showToast(`Switched to ${activeTheme} mode`, 'info');
    });
  });
}

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  updateThemeIcons(theme === 'dark');
}

function updateThemeIcons(isDark) {
  const toggleBtns = document.querySelectorAll('.theme-toggle');
  toggleBtns.forEach(btn => {
    btn.innerHTML = isDark
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  });
}

/* ===================================================================
   Mobile Navigation Drawer
=================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!toggleBtn || !navMenu) return;

  const toggleMenu = (open) => {
    const isOpen = open !== undefined ? open : !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', isOpen);
    document.body.classList.toggle('mobile-menu-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    toggleBtn.setAttribute('aria-expanded', isOpen);
    toggleBtn.innerHTML = isOpen
      ? `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
      : `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
  };

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Mobile dropdown toggles
  const navDropdowns = document.querySelectorAll('.nav-dropdown');
  navDropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector('.nav-link');
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          e.stopPropagation();
          dropdown.classList.toggle('active');
        }
      });
    }
  });

  // Close menu when clicking any nav link (except category dropdown toggle)
  navMenu.querySelectorAll('a:not(.nav-dropdown > .nav-link)').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        toggleMenu(false);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && navMenu.classList.contains('open')) {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        toggleMenu(false);
      }
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('open')) {
      toggleMenu(false);
    }
  });
}

/* ===================================================================
   Live Instant Search & Smart Mobile Suggestion System
=================================================================== */

// Levenshtein Distance for Typo-Tolerance / Fuzzy Match
function getLevenshteinDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

// Extensive Hinglish & Vernacular Synonym Mapping
const SEARCH_SYNONYMS = {
  // Farming / Agriculture / Kisan
  "tractor": ["tractor-calculator", "bigha-calculator"],
  "tracter": ["tractor-calculator"],
  "trector": ["tractor-calculator"],
  "trectar": ["tractor-calculator"],
  "kisan": ["tractor-calculator", "bigha-calculator", "crop-profit-calculator", "fertilizer-calculator", "irrigation-calculator"],
  "kisaan": ["tractor-calculator", "bigha-calculator", "crop-profit-calculator", "fertilizer-calculator", "irrigation-calculator"],
  "farmer": ["tractor-calculator", "bigha-calculator", "crop-profit-calculator", "fertilizer-calculator", "irrigation-calculator"],
  "kisan tool": ["tractor-calculator", "bigha-calculator", "crop-profit-calculator", "fertilizer-calculator", "irrigation-calculator"],
  "kheti": ["tractor-calculator", "bigha-calculator", "crop-profit-calculator", "fertilizer-calculator", "irrigation-calculator"],
  "khet": ["bigha-calculator", "tractor-calculator", "crop-profit-calculator", "irrigation-calculator"],
  "jotai": ["tractor-calculator"],
  "jutai": ["tractor-calculator"],
  "hal": ["tractor-calculator"],
  "rotavator": ["tractor-calculator"],
  "cultivator": ["tractor-calculator"],
  "trolley": ["tractor-calculator"],
  "ploughing": ["tractor-calculator"],
  "diesel": ["tractor-calculator", "irrigation-calculator"],
  "ghanta": ["tractor-calculator", "timer", "stopwatch"],
  "bigha": ["bigha-calculator", "tractor-calculator"],
  "vigha": ["bigha-calculator"],
  "begha": ["bigha-calculator"],
  "zamin": ["bigha-calculator"],
  "jamin": ["bigha-calculator"],
  "napna": ["bigha-calculator"],
  "guntha": ["bigha-calculator"],
  "biswa": ["bigha-calculator"],
  "acre": ["bigha-calculator", "crop-profit-calculator"],
  "hectare": ["bigha-calculator"],
  "rakba": ["bigha-calculator"],
  "patwari": ["bigha-calculator"],
  "fasal": ["crop-profit-calculator", "fertilizer-calculator"],
  "munafa": ["crop-profit-calculator", "profit-loss-calculator"],
  "upaj": ["crop-profit-calculator"],
  "yield": ["crop-profit-calculator"],
  "khad": ["fertilizer-calculator"],
  "urea": ["fertilizer-calculator"],
  "dap": ["fertilizer-calculator"],
  "npk": ["fertilizer-calculator"],
  "potash": ["fertilizer-calculator"],
  "sinchai": ["irrigation-calculator"],
  "tubewell": ["irrigation-calculator"],
  "boring": ["irrigation-calculator"],
  "motor": ["irrigation-calculator"],
  "pani": ["irrigation-calculator"],

  // AI & Writing
  "resume": ["ai-resume-builder"],
  "recume": ["ai-resume-builder"],
  "rezume": ["ai-resume-builder"],
  "cv": ["ai-resume-builder"],
  "biodata": ["ai-resume-builder"],
  "bio data": ["ai-resume-builder"],
  "biodeta": ["ai-resume-builder"],
  "naukri": ["ai-resume-builder", "ai-email-writer"],
  "job": ["ai-resume-builder", "ai-email-writer"],
  "career": ["ai-resume-builder"],
  "fresher": ["ai-resume-builder"],
  "email": ["ai-email-writer"],
  "patra": ["ai-email-writer"],
  "mail": ["ai-email-writer"],
  "application": ["ai-email-writer", "ai-resume-builder"],
  "letter": ["ai-email-writer"],
  "grammar": ["ai-grammar-checker"],
  "spell": ["ai-grammar-checker"],
  "spelling": ["ai-grammar-checker"],
  "angreji": ["ai-grammar-checker", "ai-email-writer"],
  "english": ["ai-grammar-checker", "ai-email-writer"],
  "rewrite": ["ai-paragraph-rewriter"],
  "rewriter": ["ai-paragraph-rewriter"],
  "paraphrase": ["ai-paragraph-rewriter"],
  "text generator": ["ai-text-generator"],
  "content": ["ai-text-generator", "ai-paragraph-rewriter"],

  // Images & Photos
  "photo": ["photo-editor", "image-compressor", "image-resizer", "background-remover", "image-to-pdf", "image-cropper"],
  "photo editor": ["photo-editor"],
  "photo editing": ["photo-editor"],
  "canva": ["photo-editor"],
  "filter": ["photo-editor"],
  "friler": ["photo-editor"],
  "brightness": ["photo-editor"],
  "brishlight": ["photo-editor"],
  "edit photo": ["photo-editor"],
  "4k": ["photo-editor"],
  "8k": ["photo-editor"],
  "16k": ["photo-editor"],
  "hd": ["photo-editor", "image-resizer"],
  "deblur": ["photo-editor"],
  "blur": ["photo-editor"],
  "upscale": ["photo-editor"],
  "foto": ["photo-editor", "image-compressor", "image-resizer", "background-remover"],
  "tasveer": ["photo-editor", "image-compressor", "image-resizer", "background-remover", "image-cropper"],
  "tasvir": ["photo-editor", "image-compressor", "image-resizer", "background-remover"],
  "pic": ["photo-editor", "image-compressor", "image-resizer", "background-remover"],
  "picture": ["photo-editor", "image-compressor", "image-resizer", "background-remover"],
  "dp": ["photo-editor", "image-compressor", "image-cropper", "background-remover", "image-resizer"],
  "compress": ["image-compressor", "compress-pdf"],
  "compres": ["image-compressor", "compress-pdf"],
  "size kam": ["image-compressor", "compress-pdf"],
  "mb to kb": ["image-compressor", "mb-to-gb"],
  "kb": ["image-compressor", "mb-to-gb"],
  "chota": ["image-compressor", "compress-pdf"],
  "resize": ["image-resizer"],
  "crop": ["image-cropper"],
  "katna": ["image-cropper"],
  "background": ["background-remover"],
  "bg": ["background-remover"],
  "remove bg": ["background-remover"],
  "cutout": ["background-remover"],
  "passport": ["image-resizer", "image-compressor"],
  "pasport": ["image-resizer", "image-compressor"],
  "jpg to png": ["jpg-to-png"],
  "png to jpg": ["png-to-jpg"],
  "jpg to pdf": ["jpg-to-pdf", "image-to-pdf"],
  "photo to pdf": ["image-to-pdf", "jpg-to-pdf"],

  // PDF Tools
  "pdf": ["pdf-to-word", "compress-pdf", "merge-pdf", "split-pdf", "image-to-pdf", "pdf-to-jpg", "rotate-pdf"],
  "pdf to word": ["pdf-to-word"],
  "wrd": ["pdf-to-word"],
  "word": ["pdf-to-word"],
  "doc": ["pdf-to-word"],
  "docx": ["pdf-to-word"],
  "merge pdf": ["merge-pdf"],
  "jodna": ["merge-pdf"],
  "combine pdf": ["merge-pdf"],
  "split pdf": ["split-pdf"],
  "alag karna": ["split-pdf"],
  "rotate pdf": ["rotate-pdf"],
  "ghoomana": ["rotate-pdf"],
  "pdf compress": ["compress-pdf"],

  // Finance & Billing & Calculators
  "bill": ["invoice-generator", "tractor-calculator", "gst-calculator"],
  "bil": ["invoice-generator", "tractor-calculator"],
  "invoice": ["invoice-generator"],
  "invoce": ["invoice-generator"],
  "invois": ["invoice-generator"],
  "hisab": ["tractor-calculator", "invoice-generator", "gst-calculator", "profit-loss-calculator"],
  "parchi": ["invoice-generator", "tractor-calculator"],
  "rasid": ["invoice-generator", "tractor-calculator"],
  "receipt": ["invoice-generator", "tractor-calculator"],
  "gst": ["gst-calculator", "invoice-generator"],
  "tax": ["gst-calculator", "invoice-generator"],
  "emi": ["emi-calculator"],
  "loan": ["emi-calculator"],
  "byaj": ["emi-calculator"],
  "vyaj": ["emi-calculator"],
  "interest": ["emi-calculator"],
  "karz": ["emi-calculator"],
  "kist": ["emi-calculator"],
  "percentage": ["percentage-calculator"],
  "persentage": ["percentage-calculator"],
  "pratishat": ["percentage-calculator"],
  "discount": ["discount-calculator"],
  "discont": ["discount-calculator"],
  "chhoot": ["discount-calculator"],
  "offer": ["discount-calculator"],
  "profit": ["profit-loss-calculator", "crop-profit-calculator"],
  "loss": ["profit-loss-calculator"],
  "fayda": ["profit-loss-calculator", "crop-profit-calculator"],
  "nuksan": ["profit-loss-calculator"],

  // Age & Time & Date
  "age": ["age-calculator"],
  "umar": ["age-calculator"],
  "umra": ["age-calculator"],
  "dob": ["age-calculator"],
  "janam": ["age-calculator"],
  "janam tithi": ["age-calculator"],
  "birthday": ["age-calculator"],
  "calendar": ["calendar"],
  "din": ["calendar", "age-calculator"],
  "tarikh": ["calendar", "age-calculator"],
  "stopwatch": ["stopwatch"],
  "timer": ["timer"],
  "samay": ["stopwatch", "timer"],
  "ghadi": ["stopwatch", "timer"],

  // QR Code
  "qr": ["qr-code-generator", "wifi-qr-code", "whatsapp-qr-code", "website-qr-code"],
  "qr code": ["qr-code-generator", "wifi-qr-code", "whatsapp-qr-code", "website-qr-code"],
  "scaner": ["qr-code-generator"],
  "scanner": ["qr-code-generator"],
  "wifi qr": ["wifi-qr-code"],
  "wifi": ["wifi-qr-code"],
  "whatsapp qr": ["whatsapp-qr-code"],
  "link qr": ["website-qr-code"],
  "url qr": ["website-qr-code"],
  "barcode": ["qr-code-generator"],
  "bar code": ["qr-code-generator"],

  // Developer & Utilities
  "password": ["password-generator"],
  "pass": ["password-generator"],
  "pin": ["password-generator"],
  "json": ["json-formatter"],
  "html": ["html-formatter"],
  "css": ["css-minifier"],
  "base64": ["base64-encoder"],
  "random": ["random-number-generator"],
  "lottery": ["random-number-generator"],
  "shabd": ["word-counter", "character-counter"],
  "word counter": ["word-counter"],
  "akshar": ["character-counter"],
  "space": ["remove-extra-spaces"],
  "sound": ["text-to-speech"],
  "bolna": ["text-to-speech"],
  "awaaz": ["text-to-speech"],
  "voice": ["text-to-speech"],

  // Unit Converters
  "kg": ["kg-to-pounds"],
  "kilo": ["kg-to-pounds"],
  "vajan": ["kg-to-pounds"],
  "weight": ["kg-to-pounds"],
  "pounds": ["kg-to-pounds"],
  "km": ["km-to-miles"],
  "kilometer": ["km-to-miles"],
  "duri": ["km-to-miles"],
  "distance": ["km-to-miles"],
  "miles": ["km-to-miles"],
  "celsius": ["celsius-to-fahrenheit"],
  "fahrenheit": ["celsius-to-fahrenheit"],
  "tapman": ["celsius-to-fahrenheit"],
  "temperature": ["celsius-to-fahrenheit"],
  "mb": ["mb-to-gb"],
  "gb": ["mb-to-gb"],
  "data": ["mb-to-gb"]
};

// Similar Search Topics with Tap Suggestions
const SIMILAR_SEARCH_TOPICS = [
  {
    topic: "Farmer Tools (किसान टूल्स)",
    triggerWords: ["tractor", "tracter", "trector", "kisan", "farmer", "kheti", "khet", "bigha", "vigha", "begha", "zamin", "jamin", "jotai", "jutai", "hal", "rotavator", "fasal", "khad", "urea", "dap", "sinchai", "tubewell", "diesel", "rakba"],
    suggestions: [
      { label: "🚜 Tractor Calculator", query: "tractor" },
      { label: "🌾 Bigha Land Calculator", query: "bigha" },
      { label: "🌱 Crop Profit Yield", query: "crop profit" },
      { label: "🌿 Fertilizer NPK", query: "fertilizer" },
      { label: "💧 Tubewell Irrigation", query: "irrigation" }
    ]
  },
  {
    topic: "Resume & Jobs (नौकरी और बायोडाटा)",
    triggerWords: ["resume", "recume", "rezume", "cv", "biodata", "bio data", "naukri", "job", "career", "fresher", "interview", "application", "email", "letter"],
    suggestions: [
      { label: "📄 AI Resume Builder", query: "resume" },
      { label: "✉️ AI Email Writer", query: "email" },
      { label: "📝 AI Grammar Checker", query: "grammar" },
      { label: "🔄 Paragraph Rewriter", query: "paragraph" }
    ]
  },
  {
    topic: "Photo & Image (फोटो और तस्वीर)",
    triggerWords: ["photo", "foto", "pic", "picture", "tasveer", "tasvir", "image", "dp", "passport", "pasport", "compress", "resize", "crop", "bg", "background", "filter", "brightness", "edit", "canva"],
    suggestions: [
      { label: "🎨 Photo Editor (Canva Style)", query: "photo editor" },
      { label: "🖼️ Photo MB to KB", query: "image compressor" },
      { label: "📸 Passport / Resizer", query: "image resizer" },
      { label: "✂️ Remove BG", query: "background remover" },
      { label: "📐 Crop Image", query: "crop" },
      { label: "📑 Image to PDF", query: "image to pdf" }
    ]
  },
  {
    topic: "PDF Documents (पीडीएफ टूल्स)",
    triggerWords: ["pdf", "doc", "docx", "word", "wrd", "merge", "split", "combine", "rotate", "extract"],
    suggestions: [
      { label: "📑 PDF to Word", query: "pdf to word" },
      { label: "📦 Compress PDF Size", query: "compress pdf" },
      { label: "🔗 Merge Multiple PDFs", query: "merge pdf" },
      { label: "✂️ Split PDF Pages", query: "split pdf" },
      { label: "🔄 Rotate PDF", query: "rotate pdf" }
    ]
  },
  {
    topic: "Finance & Bills (बिल और हिसाब)",
    triggerWords: ["bill", "bil", "invoice", "invoce", "hisab", "rasid", "parchi", "receipt", "gst", "tax", "emi", "loan", "byaj", "vyaj", "interest", "discount", "profit"],
    suggestions: [
      { label: "🧾 Invoice Bill Generator", query: "invoice" },
      { label: "📊 GST Calculator", query: "gst" },
      { label: "💰 Loan EMI Calculator", query: "emi" },
      { label: "🚜 Tractor Work Bill", query: "tractor" },
      { label: "🏷️ Discount Calculator", query: "discount" }
    ]
  },
  {
    topic: "Age & Time (उम्र और समय)",
    triggerWords: ["age", "umar", "umra", "dob", "janam", "birthday", "date", "calendar", "timer", "stopwatch", "samay", "ghadi"],
    suggestions: [
      { label: "🎂 Age Calculator", query: "age" },
      { label: "📅 Interactive Calendar", query: "calendar" },
      { label: "⏱️ Precision Stopwatch", query: "stopwatch" },
      { label: "⏳ Countdown Timer", query: "timer" }
    ]
  },
  {
    topic: "QR Code & Sharing (क्यूआर कोड)",
    triggerWords: ["qr", "wifi", "whatsapp", "scanner", "scaner", "barcode", "link qr", "url", "scan"],
    suggestions: [
      { label: "📱 QR Code Generator", query: "qr" },
      { label: "📶 WiFi QR (No Password)", query: "wifi qr" },
      { label: "💬 WhatsApp Chat QR", query: "whatsapp qr" },
      { label: "🌐 Website URL QR", query: "website qr" }
    ]
  }
];

// Popular Searches for Empty Focus
const POPULAR_SEARCH_CHIPS = [
  { label: "🎨 Photo Editor", query: "photo editor" },
  { label: "🚜 Tractor Bill", query: "tractor" },
  { label: "🌾 Bigha Nap", query: "bigha" },
  { label: "📄 AI Resume", query: "resume" },
  { label: "🖼️ Photo MB to KB", query: "image compressor" },
  { label: "📑 PDF to Word", query: "pdf to word" },
  { label: "🎂 Age Calculator", query: "age" },
  { label: "🧾 Invoice Bill", query: "invoice" },
  { label: "📱 WiFi QR", query: "wifi qr" },
  { label: "💰 Loan EMI", query: "emi" },
  { label: "✂️ Remove BG", query: "background remover" }
];

// Find Similar Suggestions for any Query
function findSimilarSuggestions(query) {
  if (!query) return [];
  const q = query.trim().toLowerCase();
  const qWords = q.split(/\s+/).filter(Boolean);
  const matchedSuggestions = [];
  const seenQueries = new Set();

  SIMILAR_SEARCH_TOPICS.forEach(topic => {
    let matchesTopic = false;
    // Check direct trigger words
    for (const tw of topic.triggerWords) {
      if (q.includes(tw) || tw.includes(q) || qWords.some(w => tw.startsWith(w) || w.startsWith(tw))) {
        matchesTopic = true;
        break;
      }
      // Check typo tolerance for words >= 4 chars
      if (q.length >= 4 && getLevenshteinDistance(q, tw) <= 2) {
        matchesTopic = true;
        break;
      }
    }

    if (matchesTopic) {
      topic.suggestions.forEach(s => {
        if (!seenQueries.has(s.query)) {
          seenQueries.add(s.query);
          matchedSuggestions.push(s);
        }
      });
    }
  });

  return matchedSuggestions.slice(0, 6);
}

// Global Search Suggestion Trigger Handler
window.applySearchSuggestion = function(queryText) {
  const globalInput = document.getElementById('global-search-input');
  const dirInput = document.getElementById('directory-search');
  const targetInput = globalInput || dirInput;
  if (targetInput) {
    targetInput.value = queryText;
    targetInput.dispatchEvent(new Event('input', { bubbles: true }));
    targetInput.focus();
  }
};

function initGlobalSearch() {
  const searchInput = document.getElementById('global-search-input');
  const searchDropdown = document.getElementById('search-dropdown');
  const searchClear = document.getElementById('search-clear');

  if (!searchInput) return;

  // Render Popular Searches on Focus
  function renderPopularDropdown() {
    if (!searchDropdown) return;
    const chipsHtml = POPULAR_SEARCH_CHIPS.map(c => `
      <button type="button" class="search-chip" onclick="applySearchSuggestion('${escapeHtml(c.query)}')">
        ${c.label}
      </button>
    `).join('');

    const topTrendingTools = typeof SMARTHUB_TOOLS !== 'undefined'
      ? SMARTHUB_TOOLS.filter(t => t.popular || t.trending).slice(0, 5)
      : [];

    const trendingItemsHtml = topTrendingTools.map(tool => `
      <a href="${getToolUrl(tool.id)}" class="search-result-item">
        <div class="search-result-icon">${tool.icon}</div>
        <div class="search-result-info" style="flex:1;">
          <div style="display:flex; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.15rem;">
            <h4 style="margin:0;">${escapeHtml(tool.name)}</h4>
            <span class="badge ${tool.category === 'agriculture' ? 'badge-warning' : 'badge-primary'}" style="font-size:0.65rem;">${tool.categoryName}</span>
            <span style="font-size:0.65rem; color:#f59e0b; font-weight:700;">🔥 Trending</span>
          </div>
          <p style="margin:0; font-size:0.8125rem; color:var(--text-muted); line-height:1.4;">${escapeHtml(tool.desc)}</p>
        </div>
      </a>
    `).join('');

    searchDropdown.innerHTML = `
      <div class="search-suggestion-box">
        <div class="search-suggestion-title">
          <span>🔥 Popular &amp; Trending Searches (लोकप्रिय टूल्स)</span>
        </div>
        <div class="search-chips-scroll">
          ${chipsHtml}
        </div>
      </div>
      <div style="padding:0.4rem 1rem; background:var(--bg-surface-alt); border-bottom:1px solid var(--border-color); font-size:0.75rem; color:var(--text-muted); display:flex; justify-content:space-between; align-items:center;">
        <span>⭐ Recommended Quick Picks</span>
        <span style="font-size:0.7rem;">Tap to open</span>
      </div>
      ${trendingItemsHtml}
    `;
    searchDropdown.style.display = 'block';
  }

  // Show dropdown on click/focus & warm lazy index if needed
  searchInput.addEventListener('focus', () => {
    if (typeof window.ensureFullToolsIndex === 'function') {
      window.ensureFullToolsIndex(() => {
        const q = searchInput.value.trim().toLowerCase();
        if (q.length >= 1 && typeof SMARTHUB_TOOLS !== 'undefined') {
          renderSearchResults(searchSmartHubTools(q), q, searchDropdown);
        }
      });
    }
    if (!searchInput.value.trim()) {
      renderPopularDropdown();
    }
  });

  // Keyboard shortcut Ctrl+K or / to focus search
  document.addEventListener('keydown', (e) => {
    if ((e.key === '/' || (e.ctrlKey && e.key.toLowerCase() === 'k')) && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (e.key === 'Escape' && searchDropdown) {
      searchDropdown.style.display = 'none';
      searchInput.blur();
    }
  });

  let searchTrackTimer = null;
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    
    if (searchClear) {
      searchClear.style.display = query.length > 0 ? 'block' : 'none';
    }

    if (!searchDropdown) return;

    if (query.length < 1) {
      renderPopularDropdown();
      return;
    }

    if (typeof SMARTHUB_TOOLS === 'undefined') return;
    if (typeof window.ensureFullToolsIndex === 'function' && SMARTHUB_TOOLS.length < 100) {
      window.ensureFullToolsIndex(() => {
        const cur = searchInput.value.trim().toLowerCase();
        if (cur.length >= 1 && searchDropdown) {
          renderSearchResults(searchSmartHubTools(cur), cur, searchDropdown);
        }
      });
    }

    const scoredTools = searchSmartHubTools(query);
    renderSearchResults(scoredTools, query, searchDropdown);

    clearTimeout(searchTrackTimer);
    if (query.length >= 3) {
      searchTrackTimer = setTimeout(() => {
        trackToolEvent('search', query, { results_count: scoredTools.length });
      }, 900);
    }
  });

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchClear.style.display = 'none';
      if (searchDropdown) {
        renderPopularDropdown();
      }
      searchInput.focus();
    });
  }

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container') && !e.target.closest('.search-box-wrapper') && searchDropdown) {
      searchDropdown.style.display = 'none';
    }
  });
}

function renderSearchResults(results, query, container) {
  const smartAnswerHtml = renderSmartAnswerBox(query);
  const suggestions = findSimilarSuggestions(query);
  let suggestionHtml = '';
  if (suggestions.length > 0) {
    const chips = suggestions.map(s => `
      <button type="button" class="search-chip" onclick="applySearchSuggestion('${escapeHtml(s.query)}')">
        ${s.label}
      </button>
    `).join('');
    suggestionHtml = `
      <div class="search-suggestion-box">
        <div class="search-suggestion-title">
          <span>💡 Similar Searches (मिलते-जुलते शब्द):</span>
        </div>
        <div class="search-chips-scroll">
          ${chips}
        </div>
      </div>
    `;
  }

  if (results.length === 0) {
    const fallbackChips = POPULAR_SEARCH_CHIPS.slice(0, 6).map(c => `
      <button type="button" class="search-chip" onclick="applySearchSuggestion('${escapeHtml(c.query)}')">
        ${c.label}
      </button>
    `).join('');

    container.innerHTML = `
      ${smartAnswerHtml}
      ${suggestionHtml}
      <div style="padding: 1.35rem; text-align: center; color: var(--text-muted); font-size: 0.9375rem;">
        No direct tools found matching "<strong>${escapeHtml(query)}</strong>".
        <div style="margin-top:0.65rem;">
          <button type="button" class="btn btn-primary btn-sm" onclick="if(window.openSmartHubCopilot)window.openSmartHubCopilot('${escapeHtml(query).replace(/'/g, '&#39;')}')">✨ Ask SmartHub AI Copilot</button>
        </div>
        <div style="margin-top:0.75rem; font-size:0.8125rem; color:var(--text-main); font-weight:600;">
          Try these popular suggestions (क्लिक करें):
        </div>
        <div class="search-chips-scroll" style="justify-content:center; margin-top:0.6rem;">
          ${fallbackChips}
        </div>
      </div>
    `;
    container.style.display = 'block';
    return;
  }

  const itemsHtml = results.slice(0, 8).map(tool => `
    <a href="${getToolUrl(tool.id)}" class="search-result-item">
      <div class="search-result-icon">${tool.icon}</div>
      <div class="search-result-info" style="flex:1;">
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.15rem;">
          <h4 style="margin:0;">${highlightMatch(tool.name, query)}</h4>
          <span class="badge ${tool.category === 'agriculture' ? 'badge-warning' : 'badge-primary'}" style="font-size:0.65rem;">${tool.categoryName}</span>
          ${tool.matchedKeyword ? `<span style="font-size:0.68rem; color:var(--text-muted); background:var(--bg-surface-alt); border:1px solid var(--border-color); padding:1px 5px; border-radius:4px;">🏷️ ${escapeHtml(tool.matchedKeyword)}</span>` : ''}
        </div>
        <p style="margin:0; font-size:0.8125rem; color:var(--text-muted); line-height:1.4;">${highlightMatch(tool.desc, query)}</p>
      </div>
    </a>
  `).join('');

  container.innerHTML = `
    ${smartAnswerHtml}
    ${suggestionHtml}
    <div style="padding:0.45rem 1rem; background:var(--bg-surface-alt); border-bottom:1px solid var(--border-color); font-size:0.75rem; color:var(--text-muted); display:flex; justify-content:space-between; align-items:center;">
      <span>Found <strong>${results.length}</strong> matching tools</span>
      <span style="font-size:0.7rem;">Top relevance match</span>
    </div>
    ${itemsHtml}
  `;

  container.style.display = 'block';
}

function highlightMatch(text, query) {
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return escapeHtml(text);
  const before = text.substring(0, index);
  const match = text.substring(index, index + query.length);
  const after = text.substring(index + query.length);
  return `${escapeHtml(before)}<strong style="color:var(--primary);">${escapeHtml(match)}</strong>${escapeHtml(after)}`;
}

function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag] || tag));
}

/* ===================================================================
   Toast System
=================================================================== */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let iconSvg = '';
  if (type === 'success') {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
  } else if (type === 'error') {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
  } else {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  }

  toast.innerHTML = `
    ${iconSvg}
    <div style="flex-grow:1;">${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px) scale(0.95)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* ===================================================================
   Copy to Clipboard Utility
=================================================================== */
function copyToClipboard(text, btnElement = null) {
  if (!text) {
    showToast('Nothing to copy', 'error');
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied to clipboard!', 'success');
    if (btnElement) {
      const originalHTML = btnElement.innerHTML;
      btnElement.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Copied!`;
      btnElement.classList.add('btn-success');
      setTimeout(() => {
        btnElement.innerHTML = originalHTML;
        btnElement.classList.remove('btn-success');
      }, 2000);
    }
  }).catch(() => {
    // Fallback for older browsers
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast('Copied to clipboard!', 'success');
    } catch (err) {
      showToast('Failed to copy text', 'error');
    }
    document.body.removeChild(tempInput);
  });
}

/* ===================================================================
   Newsletter Form
=================================================================== */
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('.newsletter-input');
    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    try { localStorage.setItem('smarthub_newsletter_email', email); } catch (err) {}
    trackToolEvent('newsletter_subscribe', 'footer_form');
    showToast('Opening your email client to confirm subscription with SmartHub support...', 'success');
    const subj = encodeURIComponent('SmartHub Newsletter Subscription Request');
    const body = encodeURIComponent('Please notify me of new SmartHub tools and updates.\nSubscriber Email: ' + email);
    window.location.href = 'mailto:dineshrana24718@gmail.com?subject=' + subj + '&body=' + body;
    input.value = '';
  });
}

/* ===================================================================
   User Experience (UX): Favorites, Recents, Rating & Share
=================================================================== */
function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem('smarthub_favorites')) || [];
  } catch (e) {
    return [];
  }
}

function isFavorite(toolId) {
  return getFavorites().includes(toolId);
}

function toggleFavorite(toolId, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  let favs = getFavorites();
  const index = favs.indexOf(toolId);
  let isFav = false;
  if (index > -1) {
    favs.splice(index, 1);
    showToast('Removed from favorites', 'info');
    trackToolEvent('favorite_remove', toolId);
  } else {
    favs.push(toolId);
    isFav = true;
    showToast('Saved to favorites! ⭐', 'success');
    trackToolEvent('favorite_add', toolId);
  }
  localStorage.setItem('smarthub_favorites', JSON.stringify(favs));
  updateFavoriteButtons(toolId, isFav);
  if (typeof renderFavoritesSection === 'function') {
    renderFavoritesSection();
  }
  return isFav;
}

function updateFavoriteButtons(toolId, isFav) {
  document.querySelectorAll(`.favorite-btn[data-tool-id="${toolId}"]`).forEach(btn => {
    btn.classList.toggle('active', isFav);
    btn.setAttribute('aria-label', isFav ? 'Remove from favorites' : 'Add to favorites');
    btn.innerHTML = isFav 
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="#eab308" stroke="#eab308" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  });
}

function trackCurrentTool() {
  const currentPath = window.location.pathname;
  const match = currentPath.match(/([a-z0-9-]+)\.html$/i);
  if (!match) return;
  const toolId = match[1];
  const ignored = ['index', 'tools', 'about', 'contact', 'privacy-policy', 'cookie-policy', 'terms', 'disclaimer', '404'];
  if (ignored.includes(toolId)) return;

  try {
    let recent = JSON.parse(localStorage.getItem('smarthub_recent_tools')) || [];
    recent = recent.filter(id => id !== toolId);
    recent.unshift(toolId);
    if (recent.length > 8) recent = recent.slice(0, 8);
    localStorage.setItem('smarthub_recent_tools', JSON.stringify(recent));
    trackToolEvent('tool_view', toolId);
  } catch (e) {}
}

function getRecentTools() {
  try {
    return JSON.parse(localStorage.getItem('smarthub_recent_tools')) || [];
  } catch (e) {
    return [];
  }
}

function shareTool(toolName, url = window.location.href) {
  if (navigator.share) {
    navigator.share({
      title: `${toolName} - Free Online Tool on SmartHub`,
      text: `Use ${toolName} for free in your browser with 100% privacy!`,
      url: url
    }).catch(() => {});
  } else {
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent('Check out this free tool: ' + toolName + ' - ' + url)}`;
    window.open(whatsappUrl, '_blank');
  }
}

function initToolRating(toolId) {
  const ratingBox = document.querySelector('.tool-rating-box');
  if (!ratingBox) return;

  const savedRating = localStorage.getItem(`smarthub_rating_${toolId}`);
  const starsContainer = ratingBox.querySelector('.rating-stars');
  const countEl = ratingBox.querySelector('.rating-count');

  if (savedRating) {
    highlightStars(savedRating);
    if (countEl) countEl.textContent = `Your rating: ${savedRating} / 5 ⭐`;
  } else {
    if (countEl) countEl.textContent = 'Click stars to rate (Saved on device)';
  }

  if (starsContainer) {
    starsContainer.querySelectorAll('.star-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.value;
        localStorage.setItem(`smarthub_rating_${toolId}`, val);
        highlightStars(val);
        showToast(`Rated ${val}/5! Thank you for your feedback 🙏`, 'success');
        if (countEl) countEl.textContent = `Your rating: ${val} / 5 ⭐`;
      });
      btn.addEventListener('mouseenter', () => highlightStars(btn.dataset.value));
      btn.addEventListener('mouseleave', () => {
        const cur = localStorage.getItem(`smarthub_rating_${toolId}`) || 0;
        highlightStars(cur);
      });
    });
  }

  function highlightStars(val) {
    if (!starsContainer) return;
    starsContainer.querySelectorAll('.star-btn').forEach(btn => {
      const active = parseInt(btn.dataset.value) <= parseInt(val);
      btn.classList.toggle('active', active);
    });
  }
}

/* ===================================================================
   Progressive Web App (PWA) & Offline Mobile Installation
=================================================================== */
let deferredInstallPrompt = null;

function updateAppNow() {
  if (typeof showToast === 'function') {
    showToast('Clearing cache & updating SmartHub... 🔄', 'info');
  }
  if ('caches' in window) {
    caches.keys().then((names) => {
      return Promise.all(names.map((name) => caches.delete(name)));
    }).then(() => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then((regs) => {
          for (let reg of regs) {
            reg.update();
            if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      }
      setTimeout(() => {
        window.location.reload();
      }, 500);
    });
  } else {
    window.location.reload();
  }
}

function initPWA() {
  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js?v=45').then((reg) => {
        if (reg) {
          reg.update();
          if (reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed') {
                  newWorker.postMessage({ type: 'SKIP_WAITING' });
                  if (typeof showToast === 'function') {
                    showToast('SmartHub Mobile App updated! Refreshing... 🚀', 'success');
                  }
                }
              });
            }
          });
        }
      }).catch(() => {});
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    showPWAInstallBanner();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    hidePWAInstallBanner();
    showToast('SmartHub App installed successfully! 📱', 'success');
  });
}

function showPWAInstallBanner() {
  if (localStorage.getItem('smarthub_pwa_dismissed')) return;
  let banner = document.getElementById('pwa-install-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'pwa-install-banner';
    banner.style.cssText = 'position:fixed; top:68px; left:50%; transform:translateX(-50%); z-index:99998; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:9999px; padding:0.4rem 0.9rem; box-shadow:0 8px 24px rgba(0,0,0,0.18); display:flex; align-items:center; gap:0.6rem; max-width:92vw;';
    banner.innerHTML = `
      <div style="display:flex; align-items:center; gap:0.35rem; font-size:0.8125rem; font-weight:600; color:var(--text-main); white-space:nowrap;">
        <span>📱 Install SmartHub App</span>
        <span style="font-size:0.75rem; color:var(--text-muted);">(No Login)</span>
      </div>
      <button id="btn-pwa-install" class="btn btn-sm btn-primary" style="padding:0.25rem 0.65rem; font-size:0.75rem; border-radius:9999px;">Install</button>
      <button id="btn-pwa-close" style="background:none; border:none; color:var(--text-muted); font-size:16px; cursor:pointer; padding:0 4px;" title="Dismiss" aria-label="Dismiss install banner">✕</button>
    `;
    document.body.appendChild(banner);

    document.getElementById('btn-pwa-install').addEventListener('click', () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.then((choiceResult) => {
          if (choiceResult.outcome === 'accepted') {
            hidePWAInstallBanner();
          }
          deferredInstallPrompt = null;
        });
      }
    });

    document.getElementById('btn-pwa-close').addEventListener('click', () => {
      localStorage.setItem('smarthub_pwa_dismissed', '1');
      hidePWAInstallBanner();
    });
  }
  banner.style.display = 'flex';
}

function hidePWAInstallBanner() {
  const banner = document.getElementById('pwa-install-banner');
  if (banner) banner.style.display = 'none';
}

/* ===================================================================
   Download & Install App Modal (Android & iOS)
=================================================================== */
function showAppDownloadModal() {
  let modal = document.getElementById('app-download-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'app-download-modal';
    modal.className = 'app-modal-overlay';
    modal.innerHTML = `
      <div class="app-modal-dialog">
        <div class="app-modal-header">
          <div style="display:flex; align-items:center; gap:0.6rem;">
            <div style="width:40px; height:40px; border-radius:12px; background:var(--gradient-primary); display:flex; align-items:center; justify-content:center; color:#fff; font-size:22px; box-shadow:0 4px 12px rgba(37,99,235,0.3);">
              📱
            </div>
            <div>
              <h3 style="margin:0; font-size:1.15rem; font-weight:800; color:var(--text-main);">Download SmartHub App</h3>
              <p style="margin:0; font-size:0.75rem; color:var(--text-muted);">100% Free • No Login Required • Works Offline</p>
            </div>
          </div>
          <button type="button" class="app-modal-close" onclick="closeAppDownloadModal()" aria-label="Close">✕</button>
        </div>

        <div class="app-modal-body">
          <!-- Platform Tabs -->
          <div class="app-platform-tabs">
            <button type="button" class="app-tab-btn active" id="tab-btn-android" onclick="switchAppTab('android')">
              <span>🤖 Android</span>
            </button>
            <button type="button" class="app-tab-btn" id="tab-btn-ios" onclick="switchAppTab('ios')">
              <span>🍏 iPhone / iPad</span>
            </button>
            <button type="button" class="app-tab-btn" id="tab-btn-pc" onclick="switchAppTab('pc')">
              <span>💻 PC / Laptop</span>
            </button>
          </div>

          <!-- Android Tab Content -->
          <div class="app-tab-content active" id="tab-content-android">
            <div class="install-guide-card">
              <div class="install-guide-step">
                <div class="step-num">1</div>
                <div>
                  <h4 style="margin:0; font-size:0.95rem; font-weight:700;">Direct 1-Click Install</h4>
                  <p style="margin:0.2rem 0 0; font-size:0.8125rem; color:var(--text-muted);">
                    SmartHub will install directly on your Android phone's home screen as an app.
                  </p>
                </div>
              </div>
              <div style="margin:1rem 0;">
                <button type="button" class="btn btn-primary btn-block" id="modal-btn-install" onclick="triggerPWAInstall()" style="padding:0.75rem 1rem; font-size:0.95rem; border-radius:var(--radius-md);">
                  <span>📲 Install SmartHub on Android</span>
                </button>
              </div>
              <div class="install-guide-step" style="border-top:1px solid var(--border-color); padding-top:0.75rem;">
                <div class="step-num">2</div>
                <div>
                  <h4 style="margin:0; font-size:0.875rem; font-weight:700;">Alternate Method (अगर बटन न दिखे)</h4>
                  <p style="margin:0.25rem 0 0; font-size:0.8125rem; color:var(--text-muted); line-height:1.4;">
                    Chrome ब्राउज़र में ऊपर दाईं तरफ <strong>3 डॉट्स (⋮)</strong> दबाएं और <strong>"Install App"</strong> या <strong>"Add to Home screen"</strong> पर टैप करें।
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- iOS / iPhone Tab Content -->
          <div class="app-tab-content" id="tab-content-ios" style="display:none;">
            <div class="install-guide-card">
              <p style="font-size:0.85rem; font-weight:700; color:var(--primary); margin:0 0 0.85rem;">
                🍏 iPhone और iPad में Safari ब्राउज़र से ऐप इंस्टॉल करें:
              </p>
              <div class="install-guide-step">
                <div class="step-num">1</div>
                <div>
                  <h4 style="margin:0; font-size:0.9rem; font-weight:700;">Safari में Share बटन दबाएं</h4>
                  <p style="margin:0.2rem 0 0; font-size:0.8125rem; color:var(--text-muted);">
                    iPhone स्क्रीन के नीचे दिए गए <strong>Share आइकन (⎋ / Share)</strong> पर टैप करें।
                  </p>
                </div>
              </div>
              <div class="install-guide-step">
                <div class="step-num">2</div>
                <div>
                  <h4 style="margin:0; font-size:0.9rem; font-weight:700;">'Add to Home Screen' चुनें</h4>
                  <p style="margin:0.2rem 0 0; font-size:0.8125rem; color:var(--text-muted);">
                    नीचे स्क्रॉल करें और <strong>"Add to Home Screen (होम स्क्रीन में जोड़ें ⊕)"</strong> पर टैप करें।
                  </p>
                </div>
              </div>
              <div class="install-guide-step">
                <div class="step-num">3</div>
                <div>
                  <h4 style="margin:0; font-size:0.9rem; font-weight:700;">ऊपर दाएं कोने में 'Add' दबाएं</h4>
                  <p style="margin:0.2rem 0 0; font-size:0.8125rem; color:var(--text-muted);">
                    SmartHub ऐप का आइकन आपके iPhone की होम स्क्रीन पर एक ओरिजिनल ऐप की तरह आ जाएगा!
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- PC / Laptop Tab Content -->
          <div class="app-tab-content" id="tab-content-pc" style="display:none;">
            <div class="install-guide-card">
              <div class="install-guide-step">
                <div class="step-num">1</div>
                <div>
                  <h4 style="margin:0; font-size:0.9rem; font-weight:700;">Address Bar Install Button</h4>
                  <p style="margin:0.2rem 0 0; font-size:0.8125rem; color:var(--text-muted);">
                    अपने Chrome या Edge ब्राउज़र के URL बार में दाईं तरफ दिए गए <strong>Install (⊕)</strong> आइकन पर क्लिक करें।
                  </p>
                </div>
              </div>
              <div style="margin-top:0.85rem;">
                <button type="button" class="btn btn-secondary btn-block" onclick="triggerPWAInstall()">
                  <span>💻 Install on Windows / Mac</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="app-modal-footer">
          <button type="button" class="btn btn-sm btn-ghost" onclick="updateAppNow()" style="color:var(--text-muted); display:flex; align-items:center; gap:0.35rem; cursor:pointer;">
            <span>🔄 Force Refresh App (नया वर्जन लोड करें)</span>
          </button>
          <button type="button" class="btn btn-sm btn-secondary" onclick="closeAppDownloadModal()">Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAppDownloadModal();
    });
  }
  modal.style.display = 'flex';
}

function switchAppTab(tabName) {
  ['android', 'ios', 'pc'].forEach(t => {
    const btn = document.getElementById('tab-btn-' + t);
    const content = document.getElementById('tab-content-' + t);
    if (btn) btn.classList.toggle('active', t === tabName);
    if (content) content.style.display = (t === tabName) ? 'block' : 'none';
  });
}

function closeAppDownloadModal() {
  const modal = document.getElementById('app-download-modal');
  if (modal) modal.style.display = 'none';
}

function triggerPWAInstall() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        if (typeof showToast === 'function') showToast('SmartHub App installed successfully! 📱', 'success');
        closeAppDownloadModal();
      }
      deferredInstallPrompt = null;
    });
  } else {
    if (typeof showToast === 'function') {
      showToast('ब्राउज़र मेन्यू (⋮) में जाकर "Install App" या "Add to Home screen" चुनें 📱', 'info');
    }
  }
}

/* ===================================================================
   Universal Client-Side File Downloader (Excel CSV / Text / Reports)
=================================================================== */
function downloadCSV(filename, rows) {
  const csvContent = '\uFEFF' + rows.map(r => r.map(c => `"${String(c === undefined || c === null ? '' : c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename.endsWith('.csv') ? filename : filename + '.csv');
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (typeof showToast === 'function') {
    showToast('File downloaded successfully! 📊', 'success');
  }
}

/* ===================================================================
   Universal WhatsApp Sharing & Multilingual System (EN / HI / GU)
=================================================================== */
function shareOnWhatsApp(text) {
  const url = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(text);
  window.open(url, '_blank');
}

const I18N_TRANSLATIONS = {
  hi: {
    'Home': 'होम',
    'All Tools': 'सभी टूल्स',
    'Categories ▾': 'श्रेणियां ▾',
    'About Us': 'हमारे बारे में',
    'Contact': 'संपर्क',
    'Contact Support': 'सपोर्ट संपर्क',
    'Privacy Policy': 'प्राइवेसी पॉलिसी',
    'Terms & Conditions': 'नियम व शर्तें',
    'Disclaimer': 'अस्वीकरण',
    'Sitemap': 'साइटमैप',
    'Tool Categories': 'टूल्स श्रेणियां',
    'Popular Tools': 'लोकप्रिय टूल्स',
    'Company & Legal': 'कंपनी व नियम',
    'Search tools (e.g. tractor, bigha, image, pdf)...': 'टूल्स खोजें (जैसे: ट्रैक्टर, बीघा, फोटो, पीडीएफ)...',
    'Popular Searches:': 'लोकप्रिय खोजें:',
    'All Your Online Tools in One Smart Place': 'आपके सभी ऑनलाइन टूल्स, एक स्मार्ट जगह पर',
    'Free, Fast & Easy Online Tools for Everyone. Transform images, convert PDFs, run financial calculations, generate QR codes, and format code—all right inside your browser.': 'सभी के लिए 100% फ्री, सुरक्षित और तेज़ टूल्स। फोटो एडिट करें, पीडीएफ बदलें, ट्रैक्टर व बीघा नापें, बिल बनाएं और कोड फॉर्मेट करें—सीधे अपने ब्राउज़र में।',
    'Everything You Need, All in One Smart Place. 100% free, browser-processed, privacy-first online tools for everyone.': 'सभी के लिए 100% फ्री, सुरक्षित और प्राइवेट टूल्स। सब कुछ एक ही स्मार्ट जगह पर।',
    '100% Free & Private Browser Processing': '100% फ्री व सुरक्षित ब्राउज़र प्रोसेसिंग',
    'Farmer Tools': 'किसान टूल्स',
    'AI Tools': 'एआई टूल्स',
    'Image Tools': 'इमेज टूल्स',
    'PDF Tools': 'पीडीएफ टूल्स',
    'Calculators': 'कैलकुलेटर',
    'QR Code Tools': 'क्यूआर कोड टूल्स',
    'Text Tools': 'टेक्स्ट टूल्स',
    'Developer Tools': 'डेवलपर टूल्स',
    'Unit Converters': 'यूनिट कनवर्टर',
    'Other Tools': 'अन्य उपयोगिताएं',
    'Social Media Tools': 'सोशल मीडिया टूल्स',
    'Starred Tools': 'पसंदीदा टूल्स (Starred)',
    'Recently Used Tools': 'हाल ही में इस्तेमाल किए गए टूल्स',
    'Explore All Tools': 'सभी टूल्स देखें',
    'Open Tool': 'टूल खोलें',
    'Direct Support Channels': 'सीधे सहायता चैनल',
    'Phone & WhatsApp Support': 'फोन व व्हाट्सएप सहायता',
    'Chat on WhatsApp': 'व्हाट्सएप पर बात करें',
    'Call Now': 'कॉल करें',
    'Email Support': 'ईमेल सहायता',
    'Platform Availability': 'प्लेटफ़ॉर्म उपलब्धता',
    'Data Privacy Guaranteed': 'डेटा प्राइवेसी की पूरी गारंटी',
    'Cookie Policy': 'कुकी पॉलिसी',
    'Daily': 'दैनिक',
    'Weekly': 'साप्ताहिक',
    'Monthly': 'मासिक',
    'Sort by:': 'क्रमबद्ध करें:',
    'Working Hours': 'काम के घंटे',
    'Overtime': 'ओवरटाइम',
    'Gross Wage': 'कुल मजदूरी',
    'Advance Paid': 'जमा पेशगी'
  },
  gu: {
    'Home': 'હોમ',
    'All Tools': 'બધા સાધનો',
    'Categories ▾': 'કેટેગરીઝ ▾',
    'About Us': 'અમારા વિશે',
    'Contact': 'સંપર્ક',
    'Contact Support': 'સપોર્ટ સંપર્ક',
    'Privacy Policy': 'પ્રાઇવસી પોલિસી',
    'Terms & Conditions': 'નિયમો અને શરતો',
    'Disclaimer': 'ડિસ્ક્લેમર',
    'Sitemap': 'સાઇટમેપ',
    'Tool Categories': 'સાધનો કેટેગરીઝ',
    'Popular Tools': 'પ્રખ્યાત સાધનો',
    'Company & Legal': 'કંપની અને કાયદાકીય',
    'Search tools (e.g. tractor, bigha, image, pdf)...': 'સાધનો શોધો (જેમ કે: ટ્રેક્ટર, વીઘા, ફોટો, પીડીએફ)...',
    'Popular Searches:': 'પ્રખ્યાત શોધો:',
    'All Your Online Tools in One Smart Place': 'તમારા બધા ઓનલાઇન સાધનો, એક સ્માર્ટ જગ્યાએ',
    'Free, Fast & Easy Online Tools for Everyone. Transform images, convert PDFs, run financial calculations, generate QR codes, and format code—all right inside your browser.': 'બધા માટે 100% મફત, ઝડપી અને સુરક્ષિત સાધનો. ફોટા સંપાદિત કરો, પીડીએફ બદલો, ટ્રેક્ટર-વીઘા ગણો, બિલ બનાવો—સીધા બ્રાઉઝરમાં.',
    'Everything You Need, All in One Smart Place. 100% free, browser-processed, privacy-first online tools for everyone.': 'બધા માટે 100% મફત, સુરક્ષિત અને પ્રાઇવેટ સાધનો. બધું એક જ સ્માર્ટ જગ્યાએ.',
    '100% Free & Private Browser Processing': '100% મફત અને સુરક્ષિત બ્રાઉઝર પ્રોસેસિંગ',
    'Farmer Tools': 'ખેડૂત સાધનો',
    'AI Tools': 'AI સાધનો',
    'Image Tools': 'ફોટો સાધનો',
    'PDF Tools': 'પીડીએફ સાધનો',
    'Calculators': 'ગણતરી સાધનો',
    'QR Code Tools': 'QR કોડ સાધનો',
    'Text Tools': 'ટેક્સ્ટ સાધનો',
    'Developer Tools': 'ડેવલપર સાધનો',
    'Unit Converters': 'એકમ કન્વર્ટર',
    'Other Tools': 'અન્ય ઉપયોગી સાધનો',
    'Social Media Tools': 'સોશિયલ મીડિયા સાધનો',
    'Starred Tools': 'મનપસંદ સાધનો (Starred)',
    'Recently Used Tools': 'તાજેતરમાં વપરાયેલ સાધનો',
    'Explore All Tools': 'બધા સાધનો જુઓ',
    'Open Tool': 'સાધન ખોલો',
    'Direct Support Channels': 'સીધા સપોર્ટ માધ્યમો',
    'Phone & WhatsApp Support': 'ફોન અને WhatsApp સપોર્ટ',
    'Chat on WhatsApp': 'WhatsApp પર વાત કરો',
    'Call Now': 'કૉલ કરો',
    'Email Support': 'ઈમેલ સપોર્ટ',
    'Platform Availability': 'પ્લેટફોર્મ ઉપલબ્ધતા',
    'Data Privacy Guaranteed': 'ડેટા પ્રાઇવસીની સંપૂર્ણ ખાતરી',
    'Cookie Policy': 'કૂકી પોલિસી',
    'Daily': 'દૈનિક',
    'Weekly': 'સાપ્તાહિક',
    'Monthly': 'માસિક',
    'Sort by:': 'ક્રમબદ્ધ કરો:',
    'Working Hours': 'કામના કલાકો',
    'Overtime': 'ઓવરટાઇમ',
    'Gross Wage': 'કુલ મજૂરી',
    'Advance Paid': 'જમા ઉપાડ'
  }
};

function getSmartHubLanguage() {
  return localStorage.getItem('smarthub_lang') || 'en';
}

function setSmartHubLanguage(lang) {
  localStorage.setItem('smarthub_lang', lang);
  if (lang === 'en') {
    window.location.reload();
  } else {
    applySmartHubLanguage(lang);
    if (typeof showToast === 'function') {
      showToast(lang === 'hi' ? 'भाषा हिन्दी में बदल दी गई है 🇮🇳' : 'ભાષા ગુજરાતીમાં બદલાઈ ગઈ છે 🇮🇳', 'success');
    }
  }
}

function applySmartHubLanguage(lang) {
  if (!lang || lang === 'en') return;
  const dict = I18N_TRANSLATIONS[lang];
  if (!dict) return;

  const selectors = document.querySelectorAll('.lang-selector, #lang-select');
  selectors.forEach(s => { if (s) s.value = lang; });

  const searchInput = document.getElementById('global-search-input') || document.getElementById('directory-search');
  if (searchInput && dict['Search tools (e.g. tractor, bigha, image, pdf)...']) {
    searchInput.placeholder = dict['Search tools (e.g. tractor, bigha, image, pdf)...'];
  }

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while (node = walker.nextNode()) {
    const parent = node.parentElement;
    if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE' || parent.tagName === 'TEXTAREA' || parent.tagName === 'CODE')) {
      continue;
    }
    const txt = node.nodeValue.trim();
    if (dict[txt]) {
      node.nodeValue = node.nodeValue.replace(txt, dict[txt]);
    }
  }
}

function initLanguageSwitcher() {
  const selectors = document.querySelectorAll('.lang-selector, #lang-select');
  const savedLang = getSmartHubLanguage();
  selectors.forEach(s => {
    s.value = savedLang;
    s.addEventListener('change', (e) => {
      setSmartHubLanguage(e.target.value);
    });
  });

  if (savedLang !== 'en') {
    applySmartHubLanguage(savedLang);
  }
}

// Global exports
window.showToast = showToast;
window.downloadCSV = downloadCSV;
window.shareOnWhatsApp = shareOnWhatsApp;
window.copyToClipboard = copyToClipboard;
window.getToolUrl = getToolUrl;
window.getFavorites = getFavorites;
window.isFavorite = isFavorite;
window.toggleFavorite = toggleFavorite;
window.updateFavoriteButtons = updateFavoriteButtons;
window.trackCurrentTool = trackCurrentTool;
window.getRecentTools = getRecentTools;
window.shareTool = shareTool;
window.initToolRating = initToolRating;
window.getSmartHubLanguage = getSmartHubLanguage;
window.setSmartHubLanguage = setSmartHubLanguage;
window.applySmartHubLanguage = applySmartHubLanguage;
function searchSmartHubTools(rawQuery) {
  const query = (rawQuery || '').trim().toLowerCase();
  if (!query || typeof SMARTHUB_TOOLS === 'undefined') return [];
  const words = query.split(/\s+/).filter(Boolean);
  const synonymMatchedIds = new Set();
  Object.keys(SEARCH_SYNONYMS).forEach(synKey => {
    if (query === synKey || query.includes(synKey) || synKey.includes(query) || words.some(w => synKey.startsWith(w) || w.startsWith(synKey))) {
      SEARCH_SYNONYMS[synKey].forEach(tid => synonymMatchedIds.add(tid));
    } else if (query.length >= 4 && getLevenshteinDistance(query, synKey) <= 2) {
      SEARCH_SYNONYMS[synKey].forEach(tid => synonymMatchedIds.add(tid));
    }
  });

  const scoredTools = [];
  SMARTHUB_TOOLS.forEach(tool => {
    const q = query;
    const name = tool.name.toLowerCase();
    const cat = (tool.categoryName || '').toLowerCase();
    const desc = (tool.desc || '').toLowerCase();
    const keywords = (tool.keywords || []).map(k => k.toLowerCase());

    let score = 0;
    let matchedKeyword = '';

    if (name === q) score += 3500;
    else if (name.startsWith(q)) score += 2000;
    else if (name.split(/\s+/).some(w => w.startsWith(q))) score += 1400;
    else if (name.includes(q)) score += 700;

    if (synonymMatchedIds.has(tool.id)) {
      score += 1600;
      if (!matchedKeyword) matchedKeyword = 'Direct Concept Match';
    }

    for (const kw of keywords) {
      if (kw === q) { score += 1500; if (!matchedKeyword) matchedKeyword = kw; }
      else if (kw.startsWith(q)) { score += 1100; if (!matchedKeyword) matchedKeyword = kw; }
      else if (kw.split(/\s+/).some(w => w.startsWith(q))) { score += 850; if (!matchedKeyword) matchedKeyword = kw; }
      else if (kw.includes(q)) { score += 450; if (!matchedKeyword) matchedKeyword = kw; }
    }

    if (words.length > 0) {
      words.forEach(w => {
        if (w.length >= 4) {
          name.split(/\s+/).forEach(nw => {
            if (nw.length >= 4) {
              const dist = getLevenshteinDistance(w, nw);
              if (dist === 1) score += 950;
              else if (dist === 2 && w.length >= 5) score += 500;
            }
          });
          keywords.forEach(kw => {
            const dist = getLevenshteinDistance(w, kw);
            if (dist <= 1) { score += 800; if (!matchedKeyword) matchedKeyword = kw; }
            else if (dist === 2 && w.length >= 5) { score += 450; if (!matchedKeyword) matchedKeyword = kw; }
          });
        }
      });
    }

    if (cat === q) score += 900;
    else if (cat.startsWith(q)) score += 700;
    else if (cat.split(/\s+/).some(w => w.startsWith(q))) score += 500;
    else if (cat.includes(q)) score += 250;

    if (desc.split(/\s+/).some(w => w.startsWith(q))) score += 180;
    else if (desc.includes(q)) score += 90;

    if (words.length > 1) {
      const full = `${name} ${cat} ${keywords.join(' ')} ${desc}`;
      if (words.every(w => full.includes(w))) score += 500;
    }

    if (tool.popular) score += 25;
    if (tool.trending) score += 20;

    if (score > 0) scoredTools.push({ ...tool, score, matchedKeyword });
  });

  scoredTools.sort((a, b) => b.score - a.score);
  return scoredTools;
}

window.searchSmartHubTools = searchSmartHubTools;
window.renderSearchResults = renderSearchResults;
window.trackToolEvent = trackToolEvent;
window.SMARTHUB_ANALYTICS_CONFIG = SMARTHUB_ANALYTICS_CONFIG;
window.updateAppNow = updateAppNow;
window.showAppDownloadModal = showAppDownloadModal;
window.switchAppTab = switchAppTab;
window.closeAppDownloadModal = closeAppDownloadModal;
window.triggerPWAInstall = triggerPWAInstall;

/* ===================================================================
   Google AdSense In-Feed Ad Helpers
   =================================================================== */
function renderInFeedAdHtml() {
  return `
    <div class="ad-infeed-item" aria-label="Advertisement">
      <span class="ad-label">Advertisement</span>
      <ins class="adsbygoogle"
           style="display:block"
           data-ad-format="fluid"
           data-ad-layout-key="-fw-23-2-9m+sw"
           data-ad-client="ca-pub-9002868917288395"
           data-ad-slot="3690051618"></ins>
    </div>
  `;
}

function pushInFeedAds(container) {
  const root = container || document;
  root.querySelectorAll('ins.adsbygoogle[data-ad-slot="3690051618"]').forEach((ins) => {
    if (ins.dataset.adsPushed === '1' || ins.getAttribute('data-adsbygoogle-status')) return;
    ins.dataset.adsPushed = '1';
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {}
  });
}

window.renderInFeedAdHtml = renderInFeedAdHtml;
window.pushInFeedAds = pushInFeedAds;

/* ===================================================================
   SmartHub AI Suite: Local Intelligence, Smart Answer Box,
   Floating Hinglish Copilot (Voice + Live Gemini), & AI Tool Enhancer
   =================================================================== */
function shFormatNum(n) {
  if (!isFinite(n)) return '0';
  return Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

function shLocalConvertLand(q) {
  const m = q.match(/(\d+(?:\.\d+)?)\s*(bigha|acre|hectare|ha|guntha|kanal|killa|sqm|sq\.?\s*ft|sqft|gaj|sqyd)\s*(?:to|in|into|kitna|kitne|=)?\s*(bigha|acre|hectare|ha|guntha|kanal|killa|sqm|sq\.?\s*ft|sqft|gaj|sqyd)/i);
  if (!m) return null;
  const val = parseFloat(m[1]);
  const norm = (u) => {
    u = u.toLowerCase().replace(/\s+/g, '').replace('.', '');
    if (u === 'ha') return 'hectare';
    if (u === 'sqft') return 'sqft';
    if (u === 'gaj' || u === 'sqyd') return 'sqyd';
    return u;
  };
  const toSqm = {
    bigha: 2529.29, // Standard Pucca Bigha (~0.625 acre)
    acre: 4046.86,
    hectare: 10000,
    guntha: 101.17,
    kanal: 505.86,
    killa: 4046.86,
    sqm: 1,
    sqft: 0.092903,
    sqyd: 0.836127
  };
  const from = norm(m[2]);
  const to = norm(m[3]);
  if (!toSqm[from] || !toSqm[to] || from === to) return null;
  const out = (val * toSqm[from]) / toSqm[to];
  const note = (from === 'bigha' || to === 'bigha') ? '\n(Note: Pucca Bigha ≈ 27,225 sq ft liya gaya hai — state ke hisab se thoda alag hota hai.)' : '';
  return {
    title: 'Instant Land Conversion',
    answer: `${shFormatNum(val)} ${from} = ${shFormatNum(out)} ${to}${note}`,
    copyText: `${shFormatNum(val)} ${from} = ${shFormatNum(out)} ${to}`,
    tools: [
      { id: 'bigha-calculator', label: '🌾 Bigha & Land Calculator' },
      { id: 'acre-to-bigha', label: '📐 Acre to Bigha Converter' }
    ]
  };
}

function shLocalCalc(q) {
  // GST calculation: "18% gst on 5000", "gst 18% 1000", or "gst on 5000 at 18%"
  let gstRate = 0, gstBase = 0;
  const g1 = q.match(/(\d+(?:\.\d+)?)\s*%?\s*gst\s*(?:on|of|par|for)?\s*(\d+(?:\.\d+)?)/i);
  const g2 = q.match(/gst\s*(?:on|of|par|for)\s*(\d+(?:\.\d+)?)\s*(?:at|@)?\s*(\d+(?:\.\d+)?)\s*%/i);
  const g3 = q.match(/gst\s*(\d+(?:\.\d+)?)\s*%?\s*(?:on|of|par|for|\s)\s*(\d+(?:\.\d+)?)/i);
  if (g2) {
    gstBase = parseFloat(g2[1]);
    gstRate = parseFloat(g2[2]);
  } else if (g1) {
    gstRate = parseFloat(g1[1]);
    gstBase = parseFloat(g1[2]);
  } else if (g3) {
    gstRate = parseFloat(g3[1]);
    gstBase = parseFloat(g3[2]);
  }
  if (gstRate > 0 && gstRate <= 40 && gstBase > 0) {
    const rate = gstRate;
    const base = gstBase;
    const tax = base * rate / 100;
    const total = base + tax;
    const half = tax / 2;
    return {
      title: `GST ${rate}% Instant Calculation`,
      answer: `Base: ₹${shFormatNum(base)}\nGST (${rate}%): ₹${shFormatNum(tax)} (CGST ₹${shFormatNum(half)} + SGST ₹${shFormatNum(half)})\nTotal Bill: ₹${shFormatNum(total)}`,
      copyText: `Base: ₹${shFormatNum(base)} | GST ${rate}%: ₹${shFormatNum(tax)} | Total: ₹${shFormatNum(total)}`,
      tools: [
        { id: 'gst-calculator', label: '🧾 Full GST Calculator' },
        { id: 'invoice-generator', label: '📄 GST Invoice Generator' }
      ]
    };
  }

  // Percentage: "15% of 2000" or "2000 ka 15%"
  const pctM = q.match(/(\d+(?:\.\d+)?)\s*%\s*(?:of|ka|ki|par)?\s*(\d+(?:\.\d+)?)/i)
    || q.match(/(\d+(?:\.\d+)?)\s*(?:ka|par|of)\s*(\d+(?:\.\d+)?)\s*%/i);
  if (pctM) {
    const isPctFirst = /^\s*\d+(?:\.\d+)?\s*%/i.test(pctM[0]);
    const pct = isPctFirst ? parseFloat(pctM[1]) : parseFloat(pctM[2]);
    const num = isPctFirst ? parseFloat(pctM[2]) : parseFloat(pctM[1]);
    const val = (num * pct) / 100;
    return {
      title: 'Instant Percentage Answer',
      answer: `${pct}% of ${shFormatNum(num)} = ${shFormatNum(val)}\n(+${pct}% = ${shFormatNum(num + val)} | -${pct}% = ${shFormatNum(num - val)})`,
      copyText: `${shFormatNum(val)}`,
      tools: [{ id: 'percentage-calculator', label: '📊 Percentage Calculator' }]
    };
  }

  // Basic distance / weight / temp conversions
  const uM = q.match(/(\d+(?:\.\d+)?)\s*(km|miles?|kg|lbs?|pounds?|m|cm|ft|feet|inch|inches|c|f)\s*(?:to|in|into|kitna|=)\s*(km|miles?|kg|lbs?|pounds?|m|cm|ft|feet|inch|inches|c|f)\b/i);
  if (uM) {
    const v = parseFloat(uM[1]);
    const f = uM[2].toLowerCase().replace(/s$/, '');
    const t = uM[3].toLowerCase().replace(/s$/, '');
    const pair = `${f}->${t}`;
    const map = {
      'km->mile': v * 0.621371, 'mile->km': v * 1.60934,
      'kg->lb': v * 2.20462, 'kg->pound': v * 2.20462, 'lb->kg': v / 2.20462, 'pound->kg': v / 2.20462,
      'm->ft': v * 3.28084, 'm->feet': v * 3.28084, 'ft->m': v / 3.28084, 'feet->m': v / 3.28084,
      'cm->inch': v / 2.54, 'inch->cm': v * 2.54, 'ft->inch': v * 12, 'inch->ft': v / 12,
      'c->f': (v * 9 / 5) + 32, 'f->c': (v - 32) * 5 / 9
    };
    if (map[pair] !== undefined) {
      return {
        title: 'Instant Unit Conversion',
        answer: `${shFormatNum(v)} ${uM[2]} = ${shFormatNum(map[pair])} ${uM[3]}`,
        copyText: `${shFormatNum(v)} ${uM[2]} = ${shFormatNum(map[pair])} ${uM[3]}`,
        tools: [{ id: 'unit-converter', label: '🔄 Full Unit Converter' }]
      };
    }
  }

  // Birth year age quick answer
  const ageM = q.match(/(?:age|umar|kitne saal).*?(19\d\d|20[0-2]\d)/i) || q.match(/(19\d\d|20[0-2]\d).*?(?:age|umar|kitne saal)/i);
  if (ageM) {
    const yr = parseInt(ageM[1], 10);
    const cur = new Date().getFullYear();
    if (yr >= 1920 && yr <= cur) {
      return {
        title: 'Quick Age Estimate',
        answer: `${yr} mein paida hue vyakti ki umar lagbhag ${cur - yr} saal hai (${cur}). Exact mahine-din ke liye Age Calculator kholein.`,
        tools: [{ id: 'age-calculator', label: '🎂 Exact Age Calculator' }]
      };
    }
  }

  // Safe arithmetic expression (only digits, + - * / ( ) . spaces)
  const cleanMath = q.replace(/\b(?:calc|calculate|solve|what is|kitna hoga|kitna)\b/gi, '').replace(/[=?]/g, '').trim();
  if (/^[\d\s+\-*/().]{3,40}$/.test(cleanMath) && /[+\-*/]/.test(cleanMath) && /\d/.test(cleanMath)) {
    try {
      const val = Function('"use strict";return (' + cleanMath + ')')();
      if (typeof val === 'number' && isFinite(val)) {
        return {
          title: 'Instant Math Result',
          answer: `${cleanMath} = ${shFormatNum(val)}`,
          copyText: String(val),
          tools: [{ id: 'scientific-calculator', label: '🧮 Scientific Calculator' }]
        };
      }
    } catch (e) {}
  }

  return null;
}

const SH_COPILOT_STOPWORDS = new Set([
  'mujhe', 'mujhko', 'mera', 'meri', 'mere', 'apna', 'apni', 'apne', 'aap', 'hum', 'main',
  'ko', 'ka', 'ki', 'ke', 'hai', 'hain', 'ho', 'hoga', 'hogi', 'tha', 'thi', 'karo', 'karna',
  'karni', 'karne', 'kare', 'karen', 'kaise', 'kya', 'kaun', 'sa', 'si', 'banao', 'banana',
  'banani', 'banane', 'batao', 'bata', 'bataiye', 'chahiye', 'chahte', 'please', 'pls', 'plz',
  'bro', 'yaar', 'bhai', 'ji', 'wala', 'wali', 'wale', 'ek', 'do', 'de', 'dein', 'dijiye',
  'tool', 'tools', 'app', 'website', 'link', 'open', 'kholo', 'khol', 'dikhao', 'dikha',
  'find', 'search', 'i', 'want', 'need', 'how', 'can', 'get', 'give', 'make', 'create',
  'convert', 'converter', 'for', 'the', 'a', 'an', 'my', 'me', 'is', 'in', 'on', 'of',
  'with', 'this', 'that', 'online', 'free', 'best', 'use', 'help', 'se'
]);

const SH_COPILOT_MAP = {
  jpeg: 'jpg', photo: 'image', photos: 'image', pic: 'image', pics: 'image',
  picture: 'image', pictures: 'image', tasveer: 'image', img: 'image',
  lock: 'protect', password: 'password', unlock: 'unlock',
  chhota: 'compress', chota: 'compress', size: 'resize', kam: 'compress',
  jodo: 'merge', jodna: 'merge', milao: 'merge', combine: 'merge', join: 'merge',
  kato: 'split', kaato: 'crop', hatao: 'remove', hatana: 'remove', bg: 'background',
  nikalo: 'calculator', nikalna: 'calculator', calc: 'calculator', hisab: 'hisab',
  umar: 'age', byaj: 'interest', kist: 'emi', loan: 'loan',
  parchi: 'invoice', rasid: 'invoice', receipt: 'invoice', bill: 'invoice',
  zameen: 'land', jameen: 'land', khet: 'land', nap: 'calculator', naap: 'calculator',
  bhasha: 'translate', cv: 'resume', biodata: 'resume',
  badlo: 'to', badalna: 'to', bana: 'maker', kb: 'compress',
  saaf: 'enhance', hd: 'enhance', clear: 'enhance', blur: 'enhance',
  thumb: 'thumbnail', yt: 'youtube', insta: 'instagram', wa: 'whatsapp',
  qr: 'qr', bar: 'barcode', doc: 'word', docx: 'word', xlsx: 'excel', xls: 'excel'
};

function shNormalizeCopilotQuery(rawQuery) {
  let q = String(rawQuery || '').toLowerCase()
    .replace(/['"?!.,;:()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  // Convert Hinglish "X se Y" / "X into Y" / "X -> Y" patterns into "X to Y"
  q = q.replace(/\b([a-z0-9]{2,12})\s+(?:se|into|->|=>|to)\s+([a-z0-9]{2,12})\b/g, '$1 to $2');
  // Detect "50kb" / "20kb" / "100kb" photo sizing hints
  const hasKb = /\b\d+\s*kb\b/.test(q);
  const rawTokens = q.split(' ').filter(Boolean);
  const out = [];
  for (let i = 0; i < rawTokens.length; i++) {
    const t = rawTokens[i];
    if (t === 'to' && i > 0 && i < rawTokens.length - 1) {
      out.push('to');
      continue;
    }
    if (/^\d+kb$/.test(t)) continue;
    if (SH_COPILOT_STOPWORDS.has(t)) continue;
    const mapped = SH_COPILOT_MAP[t] || t;
    if (mapped && !out.includes(mapped)) out.push(mapped);
  }
  if (hasKb && !out.includes('compress')) out.push('compress');
  if (hasKb && !out.includes('resize')) out.push('resize');
  return {
    cleaned: out.join(' ').trim(),
    tokens: out,
    hasKb,
    rawClean: q
  };
}

function shCopilotFindTools(rawQuery, maxCount) {
  const limit = maxCount || 5;
  if (typeof SMARTHUB_TOOLS === 'undefined' || !SMARTHUB_TOOLS.length) return [];
  const norm = shNormalizeCopilotQuery(rawQuery);
  const tokens = norm.tokens.filter(t => t !== 'to');
  const queryClean = norm.cleaned;
  const rawClean = norm.rawClean;
  if (!queryClean && !rawClean) return [];

  // Direct "X to Y" extraction (highest priority!)
  const toMatch = queryClean.match(/\b([a-z0-9]+)\s+to\s+([a-z0-9]+)\b/)
    || rawClean.match(/\b([a-z0-9]+)\s+(?:to|se|into)\s+([a-z0-9]+)\b/);
  const exactToId = toMatch ? ((SH_COPILOT_MAP[toMatch[1]] || toMatch[1]) + '-to-' + (SH_COPILOT_MAP[toMatch[2]] || toMatch[2])) : '';
  const reverseToId = toMatch ? ((SH_COPILOT_MAP[toMatch[2]] || toMatch[2]) + '-to-' + (SH_COPILOT_MAP[toMatch[1]] || toMatch[1])) : '';
  const hyphenPhrase = queryClean.replace(/\s+/g, '-');
  const compactRaw = rawClean.replace(/\s+/g, '-');

  const scored = [];
  for (let i = 0; i < SMARTHUB_TOOLS.length; i++) {
    const tool = SMARTHUB_TOOLS[i];
    const id = (tool.id || '').toLowerCase();
    const name = (tool.name || '').toLowerCase();
    const desc = (tool.desc || '').toLowerCase();
    const cat = (tool.categoryName || tool.category || '').toLowerCase();
    const kws = Array.isArray(tool.keywords) ? tool.keywords : [];
    const kwStr = kws.join(' ').toLowerCase();
    const idWords = id.split('-');
    const nameWords = name.split(/[^a-z0-9]+/).filter(Boolean);
    const idNameSet = new Set([...idWords, ...nameWords]);

    let score = 0;

    // 1. Exact "X to Y" converter match (e.g., jpg-to-pdf, bigha-to-acre, pdf-to-word)
    if (exactToId) {
      if (id === exactToId || id === exactToId + '-converter') score += 12000;
      else if (id.includes(exactToId)) score += 7500;
      else if (name.includes(exactToId.replace(/-/g, ' '))) score += 6500;
      else if (id === reverseToId || id === reverseToId + '-converter') score += 1500;
      // Handle jpg/png/photo -> image-to-pdf as strong 2nd match
      if (exactToId === 'jpg-to-pdf' && id === 'image-to-pdf') score += 5000;
      if (exactToId === 'png-to-pdf' && id === 'image-to-pdf') score += 5000;
      if (exactToId === 'pdf-to-png' && id === 'pdf-to-jpg') score += 1200;
      if (exactToId === 'image-to-compress' || exactToId === 'compress-image') {
        if (id === 'image-compressor') score += 9000;
      }
    }

    // 2. Exact ID / Name phrase matches
    if (id === hyphenPhrase || id === compactRaw) score += 11000;
    else if (name === queryClean || name === rawClean) score += 10000;
    else if (hyphenPhrase.length >= 4 && ('-' + id + '-').includes('-' + hyphenPhrase + '-')) score += 6000;
    else if (queryClean.length >= 4 && name.startsWith(queryClean)) score += 5200;
    else if (queryClean.length >= 4 && (' ' + name + ' ').includes(' ' + queryClean + ' ')) score += 4200;

    // 3. Exact keyword matches
    for (let k = 0; k < kws.length; k++) {
      const kw = String(kws[k] || '').toLowerCase();
      if (!kw) continue;
      if (kw === queryClean || kw === rawClean) { score += 4500; break; }
      if (queryClean.length >= 4 && kw.includes(queryClean)) { score += 1800; break; }
    }

    // 4. Token-level precision scoring
    if (tokens.length > 0) {
      let idNameHits = 0;
      let anyHits = 0;
      for (let ti = 0; ti < tokens.length; ti++) {
        const tk = tokens[ti];
        if (tk.length < 2) continue;
        if (idNameSet.has(tk)) {
          idNameHits += 1;
          anyHits += 1;
          score += 700;
        } else if (idWords.some(w => w.startsWith(tk)) || nameWords.some(w => w.startsWith(tk))) {
          idNameHits += 1;
          anyHits += 1;
          score += 450;
        } else if (kwStr.split(/[^a-z0-9]+/).some(w => w.startsWith(tk))) {
          anyHits += 1;
          score += 220;
        } else if (desc.split(/[^a-z0-9]+/).some(w => w.startsWith(tk)) || cat.split(/[^a-z0-9]+/).some(w => w.startsWith(tk))) {
          anyHits += 1;
          score += 90;
        }
      }
      if (idNameHits === tokens.length) score += 3500;
      else if (anyHits === tokens.length) score += 1800;
      else if (tokens.length >= 2 && idNameHits === 0 && !exactToId) score = Math.floor(score * 0.35);
    }

    // Boost exact KB photo resizing helpers when user says "50kb" / "20kb"
    if (norm.hasKb) {
      if (id === 'image-compressor') score += 4000;
      if (id === 'aadhaar-update-photo-resizer' && /aadhaar|aadhar/.test(rawClean)) score += 6000;
      if (id === 'resize-image') score += 2500;
    }

    if (score > 0) {
      if (tool.popular) score += 35;
      if (tool.trending) score += 25;
      scored.push({ id: tool.id, label: tool.name, categoryName: tool.categoryName || '', desc: tool.desc || '', score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  if (scored.length > 1 && scored[0].score >= 8000) {
    const minScore = Math.max(2500, Math.floor(scored[0].score * 0.22));
    return scored.filter((x, idx) => idx === 0 || x.score >= minScore).slice(0, limit);
  }
  return scored.slice(0, limit);
}
window.shCopilotFindTools = shCopilotFindTools;

function shLocalSmartIntent(rawQuery, lang) {
  const q = String(rawQuery || '').toLowerCase().trim();
  const isHi = lang === 'hi';
  const isEn = lang === 'en';

  const land = shLocalConvertLand(q);
  if (land) return { ...land, kind: 'answer' };
  const calc = shLocalCalc(q);
  if (calc) return { ...calc, kind: 'answer' };

  if (/aadhaar|aadhar|pan\s*card|passport|signature/.test(q) && /photo|pic|image|resize|size|kb|compress/.test(q)) {
    return {
      kind: 'answer',
      title: isHi ? 'फोटो साइज गाइड' : 'Photo Size & KB Resizer',
      answer: isHi
        ? 'Aadhaar/Govt form photo ke liye neeche diye gaye exact KB resizer kholein — seedha browser mein resize hoga, privacy 100% safe hai.'
        : isEn
          ? 'Use these privacy-first browser resizers to hit exact KB/pixel limits for Aadhaar, PAN, passport, or exam forms.'
          : 'Aadhaar, PAN ya govt form photo ko exact 20KB/50KB karne ke liye neeche tool kholein — photo aapke phone/PC se bahar nahi jayegi!',
      tools: [
        { id: 'aadhaar-update-photo-resizer', label: '🪪 Aadhaar Photo Resizer' },
        { id: 'image-compressor', label: '📉 Image KB Compressor' }
      ]
    };
  }

  if (/udhari|udhar|baki|payment\s*reminder|due\s*payment|hisab\s*message|paise\s*mang/.test(q)) {
    const draft = isHi
      ? 'नमस्ते जी 🙏\nआपका बकाया हिसाब बाकी है। कृपया सुविधा के अनुसार जल्दी भुगतान कर दें ताकि हमारा हिसाब क्लियर रहे।\nअगर भुगतान हो चुका है तो कृपया इस मैसेज को अनदेखा करें।\nधन्यवाद!'
      : isEn
        ? 'Hello,\nThis is a gentle reminder regarding your pending balance. Kindly clear the payment at your earliest convenience. Please ignore if already paid.\nThank you for your business!'
        : 'Namaste ji 🙏\nEk chhota sa reminder tha — aapka baki payment pending hai. Kripya suvidha anusar jaldi clear kar dein taaki hisab complete rahe.\nAgar payment ho chuka hai to is message ko ignore karein.\nDhanyawad!';
    return {
      kind: 'answer',
      title: isHi ? 'उधारी / पेमेंट रिमाइंडर मैसेज' : 'Ready-to-Send Payment Reminder',
      answer: draft,
      copyText: draft,
      tools: [
        { id: 'ai-payment-reminder-message-writer', label: '💬 Custom Payment Reminder Tool' },
        { id: 'invoice-generator', label: '🧾 Create Bill / Invoice' }
      ]
    };
  }

  if (/leave\s*app|chhutti|chutti|sick\s*leave/.test(q)) {
    const draft = isHi
      ? 'विषय: अवकाश हेतु प्रार्थना पत्र\n\nमहोदय/महोदया,\nनिवेदन है कि आवश्यक कार्य/अस्वस्थता के कारण मैं आज/कल उपस्थित नहीं हो पाऊंगा/पाऊंगी। कृपया मुझे 1 दिन का अवकाश प्रदान करने की कृपा करें।\n\nधन्यवाद,\n[आपका नाम]'
      : isEn
        ? 'Subject: Leave Application\n\nDear Sir/Madam,\nI am writing to request leave for [Date(s)] due to [personal/medical reason]. I will ensure my pending tasks are managed properly.\n\nThank you for your understanding.\n\nSincerely,\n[Your Name]'
        : 'Subject: Leave Application\n\nRespected Sir/Madam,\nMujhe [reason - e.g. bukhar / zaroori kaam] ke karan [date] ko chhutti chahiye. Kripya 1 din ki leave approve karne ki kripa karein.\n\nDhanyawad,\n[Aapka Naam]';
    return {
      kind: 'answer',
      title: 'Instant Leave Application Draft',
      answer: draft,
      copyText: draft,
      tools: [{ id: 'ai-leave-application-writer', label: '📝 Full Leave Application Writer' }]
    };
  }

  if (/tractor\s*hisab|tractor\s*bill|mazdoor\s*hajiri|labour\s*attendance|kheti\s*kharch|kisan\s*profit/.test(q)) {
    return {
      kind: 'answer',
      title: isHi ? 'किसान व ट्रैक्टर टूल्स' : 'Smart Farmer & Tractor Helper',
      answer: isHi
        ? 'ट्रैक्टर हिसाब, डीज़ल खर्च, मज़दूर हाजिरी या फसल मुनाफे के लिए ये टूल्स सीधे इस्तेमाल करें:'
        : 'Tractor ka hisab, diesel kharch, mazdoor hajiri ya kheti munafa nikalne ke liye ye tools best hain:',
      tools: [
        { id: 'tractor-hisab-khata', label: '🚜 Tractor Hisab Khata' },
        { id: 'tractor-calculator', label: '⛽ Tractor Diesel & Trip Calc' },
        { id: 'labour-attendance-calculator', label: '👷 Labour Attendance & Wage' },
        { id: 'farm-expense-profit-calculator', label: '🌾 Farm Expense & Profit' }
      ]
    };
  }

  if (/parchi|handwritten|photo\s*se\s*text|bill\s*scan|ocr/.test(q)) {
    return {
      kind: 'answer',
      title: 'AI Bill, Parchi & Photo Helper',
      answer: isEn
        ? 'Upload any bill, handwritten note, or receipt to extract line items, totals, editable text (OCR), or a smart summary.'
        : 'Kisi bhi bill, parchi ya photo ko upload karein — AI uske items, total, editable text (OCR) aur Hindi/English summary turant nikal dega!',
      tools: [
        { id: 'ai-vision-document-helper', label: '📸 AI Bill / Parchi Vision Helper' },
        { id: 'invoice-generator', label: '🧾 Invoice Bill Generator' }
      ]
    };
  }

  if (/business\s*kit|creator\s*kit|marketing\s*kit|whatsapp\s*promo|dukaan\s*post/.test(q)) {
    return {
      kind: 'answer',
      title: 'AI Business & Creator Kit (1 Input → 6 Outputs)',
      answer: isEn
        ? 'Enter your shop/brand or topic once and instantly generate WhatsApp promos, Instagram captions, YouTube SEO, customer replies, and ad headlines.'
        : 'Bas apni dukaan/channel ka naam aur offer likhein — ek hi click mein WhatsApp Promo, Insta Caption, YouTube Description, Customer Reply aur Ad Headline sab ready!',
      tools: [
        { id: 'ai-business-creator-kit', label: '🚀 AI Business & Creator Kit' },
        { id: 'ai-whatsapp-business-promo-writer', label: '💬 WhatsApp Promo Writer' }
      ]
    };
  }

  return null;
}

function renderSmartAnswerBox(query) {
  const q = String(query || '').trim();
  if (q.length < 3) return '';
  const cfg = shGetAIConfig();
  const hit = shLocalSmartIntent(q, cfg.lang);
  if (!hit) return '';
  const toolsHtml = (hit.tools || []).slice(0, 3).map(t =>
    `<a href="${getToolUrl(t.id)}" class="sh-ai-mini-btn" style="text-decoration:none; color:var(--primary); font-weight:700;">${escapeHtml(t.label)} →</a>`
  ).join('');
  const safeCopyAttr = hit.copyText ? escapeHtml(hit.copyText).replace(/'/g, '&#39;') : '';
  const safeQAttr = escapeHtml(q).replace(/'/g, '&#39;');
  const copyBtn = hit.copyText
    ? `<button type="button" class="sh-ai-mini-btn" data-copy="${safeCopyAttr}" onclick="copyToClipboard(this.getAttribute('data-copy'), this)">📋 Copy</button>`
    : '';
  return `
    <div class="sh-smart-answer">
      <div class="sh-smart-answer-head">
        <span>⚡ Smart AI Answer — ${escapeHtml(hit.title)}</span>
        <button type="button" class="sh-ai-mini-btn" data-ask="${safeQAttr}" onclick="if(window.openSmartHubCopilot)window.openSmartHubCopilot(this.getAttribute('data-ask'))">Ask AI ✨</button>
      </div>
      <div class="sh-smart-answer-body">${escapeHtml(hit.answer)}</div>
      <div class="sh-smart-answer-actions">${copyBtn}${toolsHtml}</div>
    </div>
  `;
}
window.renderSmartAnswerBox = renderSmartAnswerBox;

function initSmartHubAICopilot() {
  if (document.getElementById('sh-ai-fab')) return;
  const fab = document.createElement('button');
  fab.id = 'sh-ai-fab';
  fab.type = 'button';
  fab.className = 'sh-ai-fab';
  fab.setAttribute('aria-label', 'Open SmartHub AI Copilot');
  fab.innerHTML = `<span class="sh-ai-fab-dot"></span><span>✨ AI Copilot</span>`;

  const drawer = document.createElement('div');
  drawer.id = 'sh-ai-drawer';
  drawer.className = 'sh-ai-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-label', 'SmartHub AI Copilot');
  drawer.innerHTML = `
    <div class="sh-ai-head">
      <div>
        <div class="sh-ai-head-title">✨ SmartHub AI Copilot</div>
        <span class="sh-ai-head-sub">Hinglish • Hindi • English • Voice Ready</span>
      </div>
      <div class="sh-ai-head-actions">
        <button type="button" class="sh-ai-icon-btn" id="sh-ai-btn-clear" title="Clear chat">🗑</button>
        <button type="button" class="sh-ai-icon-btn" id="sh-ai-btn-settings" title="AI Live Settings">⚙️</button>
        <button type="button" class="sh-ai-icon-btn" id="sh-ai-btn-close" title="Close">✕</button>
      </div>
    </div>
    <div class="sh-ai-lang-bar">
      <div class="sh-ai-pill-group" id="sh-ai-lang-group">
        <button type="button" class="sh-ai-pill" data-lang="hinglish">Hinglish</button>
        <button type="button" class="sh-ai-pill" data-lang="hi">हिंदी</button>
        <button type="button" class="sh-ai-pill" data-lang="en">English</button>
      </div>
      <span class="sh-ai-mode-badge" id="sh-ai-mode-badge">⚡ Smart Local</span>
    </div>
    <div class="sh-ai-messages" id="sh-ai-messages"></div>
    <div class="sh-ai-settings" id="sh-ai-settings">
      <div style="padding:0.65rem; border-radius:10px; background:var(--bg-surface-alt); border:1px solid var(--border-color); line-height:1.45;">
        <strong>🔒 Zero Keys in Repo</strong><br>
        Default mein Copilot 100% private local smart engine se chalta hai (calculator, land, GST, drafts &amp; tool finder). Live Gemini 2.5 Flash ke liye apna Cloudflare Worker URL ya personal API key yahan save karein (sirf aapke browser mein store hota hai).
      </div>
      <div>
        <label for="sh-ai-worker-input">Cloudflare Worker URL (Recommended)</label>
        <input type="url" id="sh-ai-worker-input" placeholder="https://smarthub-ai.your-name.workers.dev">
      </div>
      <div>
        <label for="sh-ai-byok-input">OR Personal Gemini API Key (Optional, local only)</label>
        <input type="password" id="sh-ai-byok-input" placeholder="AIza... (stored only in your browser)">
      </div>
      <div>
        <label for="sh-ai-tone-select">Default Writing Tone</label>
        <select id="sh-ai-tone-select">
          <option value="friendly">Friendly &amp; Natural</option>
          <option value="professional">Professional Business</option>
          <option value="formal">Formal &amp; Official</option>
          <option value="short_whatsapp">Short WhatsApp Style</option>
          <option value="persuasive">Persuasive / Marketing</option>
        </select>
      </div>
      <div style="display:flex; gap:0.5rem;">
        <button type="button" class="btn btn-primary btn-sm" id="sh-ai-save-settings" style="flex:1;">Save &amp; Connect</button>
        <button type="button" class="btn btn-secondary btn-sm" id="sh-ai-reset-settings">Reset</button>
      </div>
      <div id="sh-ai-settings-status" style="font-size:0.78rem; color:var(--text-muted);"></div>
    </div>
    <div class="sh-ai-chips" id="sh-ai-chips">
      <button type="button" class="sh-ai-chip" data-q="Aadhaar photo 50KB kaise kare">📸 Aadhaar 50KB</button>
      <button type="button" class="sh-ai-chip" data-q="5 bigha kitna acre">🌾 5 Bigha → Acre</button>
      <button type="button" class="sh-ai-chip" data-q="18% gst on 5000">🧾 GST 18%</button>
      <button type="button" class="sh-ai-chip" data-q="udhari reminder whatsapp message">💬 Udhari Msg</button>
      <button type="button" class="sh-ai-chip" data-q="business kit banao">🚀 Business Kit</button>
      <button type="button" class="sh-ai-chip" data-q="bill parchi scan">📷 Bill Scan</button>
    </div>
    <form class="sh-ai-input-row" id="sh-ai-form">
      <input type="text" class="sh-ai-input" id="sh-ai-input" placeholder="Poochhein ya bolein (Hindi / English)..." autocomplete="off">
      <button type="button" class="sh-ai-mic-btn" id="sh-ai-mic" title="Voice Input">🎤</button>
      <button type="submit" class="sh-ai-send-btn" title="Send">➤</button>
    </form>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(drawer);

  const msgsEl = drawer.querySelector('#sh-ai-messages');
  const settingsEl = drawer.querySelector('#sh-ai-settings');
  const formEl = drawer.querySelector('#sh-ai-form');
  const inputEl = drawer.querySelector('#sh-ai-input');
  const micBtn = drawer.querySelector('#sh-ai-mic');
  const badgeEl = drawer.querySelector('#sh-ai-mode-badge');
  const langBtns = drawer.querySelectorAll('#sh-ai-lang-group .sh-ai-pill');
  const workerInput = drawer.querySelector('#sh-ai-worker-input');
  const byokInput = drawer.querySelector('#sh-ai-byok-input');
  const toneSelect = drawer.querySelector('#sh-ai-tone-select');
  const statusEl = drawer.querySelector('#sh-ai-settings-status');

  function syncUI() {
    const cfg = shGetAIConfig();
    langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === cfg.lang));
    badgeEl.textContent = cfg.isLive ? '✨ Live Gemini' : '⚡ Smart Local';
    badgeEl.classList.toggle('live', cfg.isLive);
    workerInput.value = cfg.workerUrl;
    byokInput.value = cfg.byokKey;
    toneSelect.value = cfg.tone;
  }

  function appendMsg(role, text, extra) {
    const div = document.createElement('div');
    div.className = 'sh-ai-msg ' + role;
    const textNode = document.createElement('div');
    textNode.textContent = text;
    div.appendChild(textNode);

    if (role === 'bot' && extra && extra.tools && extra.tools.length) {
      const tw = document.createElement('div');
      tw.className = 'sh-ai-msg-tools';
      extra.tools.forEach(t => {
        const a = document.createElement('a');
        a.className = 'sh-ai-tool-link';
        a.href = getToolUrl(t.id);
        a.innerHTML = `<span>${escapeHtml(t.label)}</span><span>→</span>`;
        tw.appendChild(a);
      });
      div.appendChild(tw);
    }

    if (role === 'bot' && text) {
      const acts = document.createElement('div');
      acts.className = 'sh-ai-msg-actions';
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'sh-ai-mini-btn';
      copyBtn.textContent = '📋 Copy';
      copyBtn.addEventListener('click', () => copyToClipboard(textNode.textContent, copyBtn));
      acts.appendChild(copyBtn);

      if ('speechSynthesis' in window) {
        const speakBtn = document.createElement('button');
        speakBtn.type = 'button';
        speakBtn.className = 'sh-ai-mini-btn';
        speakBtn.textContent = '🔊 Suno';
        speakBtn.addEventListener('click', () => {
          try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(textNode.textContent.slice(0, 500));
            const cfg = shGetAIConfig();
            u.lang = cfg.lang === 'en' ? 'en-IN' : 'hi-IN';
            window.speechSynthesis.speak(u);
          } catch (e) {}
        });
        acts.appendChild(speakBtn);
      }
      div.appendChild(acts);
    }

    msgsEl.appendChild(div);
    msgsEl.scrollTop = msgsEl.scrollHeight;
    return { div, textNode };
  }

  function showWelcome() {
    if (msgsEl.children.length > 0) return;
    appendMsg('bot', 'Namaste! Main SmartHub AI Copilot hoon ✨\n\nKuch bhi poochhein ya mic dabakar bolein:\n• "Aadhaar photo 50KB kaise kare"\n• "5 bigha kitna acre"\n• "18% gst on 5000"\n• "Udhari reminder WhatsApp message"\n• "Bill photo scan / Business kit"', {
      tools: [
        { id: 'ai-vision-document-helper', label: '📸 AI Bill / Parchi Helper' },
        { id: 'ai-business-creator-kit', label: '🚀 AI Business & Creator Kit' }
      ]
    });
  }

  async function ensureIndexReady() {
    if (typeof SMARTHUB_TOOLS !== 'undefined' && SMARTHUB_TOOLS.length >= 200) return;
    if (typeof window.ensureFullToolsIndex !== 'function') return;
    await new Promise((resolve) => {
      let done = false;
      const timer = setTimeout(() => { if (!done) { done = true; resolve(); } }, 2000);
      window.ensureFullToolsIndex(() => {
        if (!done) { done = true; clearTimeout(timer); resolve(); }
      });
    });
  }

  async function handleAsk(rawQ) {
    const q = String(rawQ || '').trim();
    if (!q) return;
    settingsEl.classList.remove('open');
    msgsEl.style.display = 'flex';
    appendMsg('user', q);
    inputEl.value = '';

    await ensureIndexReady();

    const cfg = shGetAIConfig();
    const localHit = shLocalSmartIntent(q, cfg.lang);
    const catalogMatches = typeof shCopilotFindTools === 'function'
      ? shCopilotFindTools(q, 5).map(t => ({ id: t.id, label: (t.categoryName ? t.label + ' (' + t.categoryName + ')' : t.label), rawName: t.label, score: t.score }))
      : [];

    // Real computed answers / drafts come first; otherwise exact 3,016-tool search comes FIRST!
    const combinedTools = [];
    const addTool = (t) => {
      if (t && t.id && !combinedTools.some(x => x.id === t.id)) combinedTools.push(t);
    };
    if (localHit && localHit.kind === 'answer') {
      (localHit.tools || []).forEach(addTool);
      catalogMatches.forEach(addTool);
    } else {
      catalogMatches.forEach(addTool);
      if (localHit) (localHit.tools || []).forEach(addTool);
    }

    if (cfg.isLive) {
      const bot = appendMsg('bot', 'Soch raha hoon... ✨', { tools: combinedTools.slice(0, 5) });
      const livePrompt = `User query: "${q}". Answer helpfully, accurately, and concisely. If a SmartHub tool helps, mention it naturally. Best matching SmartHub tools: ${combinedTools.slice(0, 4).map(t => t.rawName || t.label).join(', ') || 'General tools'}.`;
      const out = await window.callSmartHubAI(
        livePrompt,
        'You are SmartHub AI Copilot inside an all-in-one Indian productivity tools site (3,000+ calculators, farmer tractor tools, PDF/image tools, AI writers).',
        {
          language: cfg.lang,
          tone: cfg.tone,
          onChunk: (full) => {
            bot.textNode.textContent = full;
            msgsEl.scrollTop = msgsEl.scrollHeight;
          }
        }
      );
      if (out) {
        bot.textNode.textContent = out;
        return;
      }
      bot.div.remove();
    }

    if (localHit && localHit.kind === 'answer') {
      const bot = appendMsg('bot', '', { tools: combinedTools.slice(0, 5) });
      window.streamTypeText(bot.textNode, localHit.answer, { delay: 10 });
    } else if (catalogMatches.length > 0) {
      const top = catalogMatches[0];
      const bot = appendMsg('bot', '', { tools: combinedTools.slice(0, 5) });
      const msg = cfg.lang === 'en'
        ? `✅ Best match found: ${top.rawName || top.label}! Tap below to open it right away (plus similar tools):`
        : cfg.lang === 'hi'
          ? `✅ सबसे सही टूल मिल गया: ${top.rawName || top.label}! नीचे टैप करके सीधे खोलें:`
          : `✅ Best match mil gaya: ${top.rawName || top.label}! Seedha neeche tap karke open karein:`;
      window.streamTypeText(bot.textNode, msg, { delay: 10 });
    } else {
      appendMsg('bot', cfg.lang === 'en'
        ? 'No exact match found for that query. Try: "jpg to pdf", "merge pdf", "5 bigha to acre", "18% gst on 5000", "aadhaar photo 50kb", or connect Live Gemini in ⚙️ Settings for unlimited Q&A!'
        : 'Is sawal ka exact tool nahi mila. Try karein: "jpg to pdf", "merge pdf", "5 bigha kitna acre", "18% gst on 5000", "aadhaar photo 50kb", "udhari message" — ya ⚙️ Settings mein Live Gemini connect karein!', {
        tools: [
          { id: 'ai-vision-document-helper', label: '📸 AI Bill / Parchi Helper' },
          { id: 'ai-business-creator-kit', label: '🚀 AI Business & Creator Kit' }
        ]
      });
    }
  }

  function openCopilot(prefill) {
    drawer.classList.add('open');
    syncUI();
    showWelcome();
    if (typeof window.ensureFullToolsIndex === 'function') window.ensureFullToolsIndex();
    if (prefill) {
      handleAsk(prefill);
    } else {
      setTimeout(() => inputEl.focus(), 100);
    }
  }
  window.openSmartHubCopilot = openCopilot;

  fab.addEventListener('click', () => {
    if (drawer.classList.contains('open')) drawer.classList.remove('open');
    else openCopilot();
  });
  drawer.querySelector('#sh-ai-btn-close').addEventListener('click', () => drawer.classList.remove('open'));
  drawer.querySelector('#sh-ai-btn-clear').addEventListener('click', () => {
    msgsEl.innerHTML = '';
    showWelcome();
  });
  drawer.querySelector('#sh-ai-btn-settings').addEventListener('click', () => {
    const isOpen = settingsEl.classList.toggle('open');
    msgsEl.style.display = isOpen ? 'none' : 'flex';
    syncUI();
  });

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      try { localStorage.setItem('smarthub_ai_lang', btn.dataset.lang); } catch (e) {}
      syncUI();
      if (typeof showToast === 'function') showToast('AI language: ' + btn.textContent, 'info');
    });
  });

  drawer.querySelector('#sh-ai-save-settings').addEventListener('click', async () => {
    const w = workerInput.value.trim().replace(/\/$/, '');
    const k = byokInput.value.trim();
    const t = toneSelect.value;
    try {
      localStorage.setItem('smarthub_ai_worker_url', w);
      localStorage.setItem('smarthub_ai_byok_key', k);
      localStorage.setItem('smarthub_ai_tone', t);
    } catch (e) {}
    syncUI();
    statusEl.textContent = 'Saved! Checking connection...';
    if (w) {
      try {
        const r = await fetch(w + '/api/health');
        const j = await r.json();
        statusEl.textContent = j && j.configured ? '✅ Worker live & Gemini key configured!' : '⚠️ Worker reachable, set GEMINI_API_KEY secret.';
      } catch (e) {
        statusEl.textContent = '⚠️ Could not reach /api/health (check URL/CORS).';
      }
    } else if (k) {
      statusEl.textContent = '✅ Personal Gemini key saved locally in your browser.';
    } else {
      statusEl.textContent = 'Using fast 100% local Smart Engine.';
    }
  });

  drawer.querySelector('#sh-ai-reset-settings').addEventListener('click', () => {
    try {
      localStorage.removeItem('smarthub_ai_worker_url');
      localStorage.removeItem('smarthub_ai_byok_key');
    } catch (e) {}
    syncUI();
    statusEl.textContent = 'Cleared saved Worker URL & key.';
  });

  drawer.querySelectorAll('#sh-ai-chips .sh-ai-chip').forEach(ch => {
    ch.addEventListener('click', () => handleAsk(ch.dataset.q));
  });

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    handleAsk(inputEl.value);
  });

  // Voice Input via Web Speech API (free, built-in on Chrome/Edge/Android)
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    micBtn.style.display = 'none';
  } else {
    let rec = null;
    let listening = false;
    micBtn.addEventListener('click', () => {
      if (listening && rec) {
        try { rec.stop(); } catch (e) {}
        return;
      }
      rec = new SpeechRec();
      const cfg = shGetAIConfig();
      rec.lang = cfg.lang === 'en' ? 'en-IN' : 'hi-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      listening = true;
      micBtn.classList.add('recording');
      inputEl.placeholder = 'Boliye... sun raha hoon 🎙';
      rec.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          inputEl.value = transcript;
          handleAsk(transcript);
        }
      };
      rec.onerror = () => {
        if (typeof showToast === 'function') showToast('Mic access denied or unavailable.', 'warning');
      };
      rec.onend = () => {
        listening = false;
        micBtn.classList.remove('recording');
        inputEl.placeholder = 'Poochhein ya bolein (Hindi / English)...';
      };
      try { rec.start(); } catch (e) { listening = false; micBtn.classList.remove('recording'); }
    });
  }

  function syncFabAboveBottomAd() {
    let maxAdHeight = 0;
    try {
      const candidates = document.querySelectorAll('ins.adsbygoogle[data-anchor-status="displayed"], ins.adsbygoogle-noablate, iframe[id^="aswift_"], div[id^="google_ads_iframe_"]');
      const vh = window.innerHeight || document.documentElement.clientHeight || 0;
      candidates.forEach((el) => {
        const st = window.getComputedStyle(el);
        if (st.display === 'none' || st.visibility === 'hidden' || st.opacity === '0') return;
        const r = el.getBoundingClientRect();
        if (r.height > 20 && r.height < vh * 0.45 && r.bottom >= vh - 8) {
          if (r.height > maxAdHeight) maxAdHeight = r.height;
        }
      });
      if (!maxAdHeight) {
        const bodyPb = parseFloat(window.getComputedStyle(document.body).paddingBottom) || 0;
        if (bodyPb > 40 && bodyPb < vh * 0.4) maxAdHeight = bodyPb;
      }
    } catch (e) {}
    const bottomPx = maxAdHeight > 0 ? Math.min(220, Math.round(maxAdHeight + 18)) : 128;
    document.documentElement.style.setProperty('--sh-fab-bottom', bottomPx + 'px');
  }
  syncFabAboveBottomAd();
  window.addEventListener('resize', syncFabAboveBottomAd);
  let adCheckCount = 0;
  const adTimer = setInterval(() => {
    syncFabAboveBottomAd();
    adCheckCount += 1;
    if (adCheckCount >= 12) clearInterval(adTimer);
  }, 1000);

  syncUI();
}

function shLocalToneTransform(text, lang, tone) {
  let out = String(text || '').trim();
  if (!out) return out;
  if (tone === 'short_whatsapp') {
    out = out.replace(/\n{3,}/g, '\n\n');
    if (out.length > 520) out = out.slice(0, 500).trim() + '...';
    if (!/[\u{1F300}-\u{1FAFF}]/u.test(out)) out = '✨ ' + out + '\n\n🙏 Dhanyawad!';
  } else if (tone === 'formal' && !/^respected|^dear|मह/i.test(out)) {
    out = (lang === 'hi' ? 'आदरणीय महोदय/महोदया,\n\n' : 'Respected Sir/Madam,\n\n') + out;
  } else if (tone === 'friendly' && !/^(hi|hello|namaste|नमस्ते)/i.test(out)) {
    out = (lang === 'hi' ? 'नमस्ते जी! 😊\n\n' : 'Namaste! 😊\n\n') + out;
  }
  return out;
}

function initAIToolsEnhancer() {
  const path = (window.location.pathname || '').toLowerCase();
  const file = path.split('/').pop() || '';
  if (!file.startsWith('ai-') || !file.endsWith('.html')) return;
  if (file === 'ai-vision-document-helper.html' || file === 'ai-business-creator-kit.html') return;
  const workspace = document.querySelector('.tool-workspace');
  if (!workspace || workspace.querySelector('.sh-ai-toolbar')) return;

  const cfg = shGetAIConfig();
  const bar = document.createElement('div');
  bar.className = 'sh-ai-toolbar';
  bar.innerHTML = `
    <div class="sh-ai-toolbar-left">
      <span class="sh-ai-mode-badge ${cfg.isLive ? 'live' : ''}" id="sh-tool-ai-badge">${cfg.isLive ? '✨ Live Gemini Connected' : '⚡ Smart Engine + Optional Live AI'}</span>
      <span style="color:var(--text-muted);">Apne output ko Hindi / Hinglish / English aur alag tone mein upgrade karein:</span>
    </div>
    <div class="sh-ai-toolbar-controls">
      <select id="sh-tool-lang" aria-label="AI Language">
        <option value="en">English</option>
        <option value="hinglish">Hinglish</option>
        <option value="hi">हिंदी (Hindi)</option>
      </select>
      <select id="sh-tool-tone" aria-label="AI Tone">
        <option value="professional">Professional</option>
        <option value="friendly">Friendly</option>
        <option value="formal">Formal</option>
        <option value="short_whatsapp">Short WhatsApp</option>
        <option value="persuasive">Persuasive</option>
      </select>
      <button type="button" class="btn btn-primary btn-sm" id="sh-tool-enhance-btn">✨ Enhance with AI</button>
      <button type="button" class="btn btn-secondary btn-sm" id="sh-tool-connect-btn">⚙️</button>
    </div>
  `;
  workspace.insertBefore(bar, workspace.firstChild);

  const langSel = bar.querySelector('#sh-tool-lang');
  const toneSel = bar.querySelector('#sh-tool-tone');
  langSel.value = cfg.lang || 'hinglish';
  toneSel.value = cfg.tone || 'professional';

  langSel.addEventListener('change', () => {
    try { localStorage.setItem('smarthub_ai_lang', langSel.value); } catch (e) {}
  });
  toneSel.addEventListener('change', () => {
    try { localStorage.setItem('smarthub_ai_tone', toneSel.value); } catch (e) {}
  });
  bar.querySelector('#sh-tool-connect-btn').addEventListener('click', () => {
    if (window.openSmartHubCopilot) {
      window.openSmartHubCopilot();
      const sBtn = document.getElementById('sh-ai-btn-settings');
      if (sBtn) sBtn.click();
    }
  });

  bar.querySelector('#sh-tool-enhance-btn').addEventListener('click', async () => {
    const outAreas = Array.from(workspace.querySelectorAll('textarea'));
    const targetOut = outAreas.find(t => t.hasAttribute('readonly')) || outAreas[outAreas.length - 1];
    const sourceIn = outAreas.find(t => !t.hasAttribute('readonly')) || workspace.querySelector('input[type="text"]');
    const currentText = (targetOut && targetOut.value.trim()) || (sourceIn && sourceIn.value.trim()) || '';
    if (!currentText) {
      if (typeof showToast === 'function') showToast('Pehle text likhein ya Generate button dabayein!', 'warning');
      return;
    }

    const lang = langSel.value;
    const tone = toneSel.value;
    const btn = bar.querySelector('#sh-tool-enhance-btn');
    const origLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = '⏳ Enhancing...';

    const toolTitle = (document.querySelector('h1') && document.querySelector('h1').textContent.trim()) || 'SmartHub AI Tool';
    const liveOut = await window.callSmartHubAI(
      `Improve and rewrite the following output for "${toolTitle}". Make it crisp, natural, and ready to use.\n\nContent:\n${currentText}`,
      'You are an expert editor and copywriter for SmartHub.',
      {
        language: lang,
        tone,
        onChunk: targetOut ? (full) => { targetOut.value = full; } : undefined
      }
    );

    if (liveOut && targetOut) {
      targetOut.value = liveOut;
      if (typeof showToast === 'function') showToast('Upgraded with Live Gemini 2.5 Flash! ✨', 'success');
    } else if (targetOut) {
      const enhanced = shLocalToneTransform(currentText, lang, tone);
      await window.streamTypeText(targetOut, enhanced, { delay: 12 });
      if (typeof showToast === 'function') showToast('Tone formatted locally! Connect Live Gemini in ⚙️ for full rewrite.', 'info');
    }

    btn.disabled = false;
    btn.textContent = origLabel;
  });
}

/* ===================================================================
   SmartHub AI Calculator Assistant
   Voice/Text Smart Auto-Fill + "AI se Samjho" (Local + Live Gemini 2.5)
   =================================================================== */
function shCalcParseNumber(rawNum, unit) {
  const n = parseFloat(String(rawNum).replace(/,/g, ''));
  if (!isFinite(n)) return NaN;
  const u = String(unit || '').toLowerCase();
  if (/^(crore|cr|करोड़)$/.test(u)) return n * 10000000;
  if (/^(lakh|lac|lakhs|लाख)$/.test(u)) return n * 100000;
  if (/^(hazar|hazaar|thousand|k|हज़ार|हजार)$/.test(u)) return n * 1000;
  return n;
}

function shCalcSetInput(el, value) {
  if (!el) return false;
  const strVal = String(value);
  el.value = strVal;
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
  // Sync matching range slider if present (e.g. #emi-amount -> #emi-amount-range)
  if (el.id) {
    const slider = document.getElementById(el.id + '-range');
    if (slider) {
      slider.value = strVal;
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      slider.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
  return true;
}

function shCalcCollectSnapshot(workspace, resultBox) {
  const toolTitle = (document.querySelector('h1') && document.querySelector('h1').textContent.trim()) || document.title;
  const inputs = [];
  workspace.querySelectorAll('input[type="number"], input[type="text"], select').forEach((el) => {
    if (el.classList.contains('sh-calc-ai-input')) return;
    if (el.offsetParent === null) return;
    const val = (el.value || '').trim();
    if (!val) return;
    let label = '';
    if (el.id) {
      const lbl = workspace.querySelector(`label[for="${el.id}"]`);
      if (lbl) label = lbl.textContent.trim();
    }
    if (!label) {
      const fg = el.closest('.form-group');
      const lbl = fg && fg.querySelector('.form-label, label');
      if (lbl) label = lbl.textContent.trim();
    }
    if (!label) label = el.placeholder || el.id || 'Input';
    inputs.push(`${label}: ${val}`);
  });
  workspace.querySelectorAll('input[type="radio"]:checked').forEach((el) => {
    const lbl = el.id && workspace.querySelector(`label[for="${el.id}"]`);
    if (lbl) inputs.push(`Selected: ${lbl.textContent.trim()}`);
  });

  const bigEl = resultBox.querySelector('.result-value-big');
  const mainResult = bigEl ? bigEl.textContent.trim() : '';
  const rows = [];
  resultBox.querySelectorAll('.calc-table tr').forEach((tr) => {
    const cells = tr.querySelectorAll('td, th');
    if (cells.length >= 2) {
      const k = cells[0].textContent.replace(/\s+/g, ' ').trim();
      const v = cells[1].textContent.replace(/\s+/g, ' ').trim();
      if (k && v) rows.push(`${k}: ${v}`);
    }
  });
  resultBox.querySelectorAll('.stat-item, .stat-card').forEach((card) => {
    const l = card.querySelector('.stat-label');
    const v = card.querySelector('.stat-value');
    if (l && v) rows.push(`${l.textContent.trim()}: ${v.textContent.trim()}`);
  });

  return { toolTitle, inputs, mainResult, rows };
}

function shCalcBuildLocalExplanation(file, snap, lang) {
  const isHi = lang === 'hi';
  const isEn = lang === 'en';
  const lines = [];

  if (snap.mainResult) {
    lines.push(isHi
      ? `📌 मुख्य परिणाम (${snap.toolTitle}): ${snap.mainResult}`
      : isEn
        ? `📌 Main Result (${snap.toolTitle}): ${snap.mainResult}`
        : `📌 Main Result (${snap.toolTitle}): ${snap.mainResult}`);
  } else {
    lines.push(`📌 ${snap.toolTitle}`);
  }

  if (snap.rows.length) {
    lines.push('');
    lines.push(isHi ? '📊 मुख्य विवरण:' : isEn ? '📊 Breakdown:' : '📊 Breakdown:');
    snap.rows.slice(0, 6).forEach((r) => lines.push('• ' + r));
  }

  lines.push('');
  lines.push(isHi ? '💡 Smart Tips:' : isEn ? '💡 Smart Tips:' : '💡 Smart Tips:');

  if (file.includes('gst')) {
    const gstAmtEl = document.getElementById('gst-amount');
    const rateEl = document.getElementById('custom-gst-rate');
    const isInc = document.getElementById('gst-inclusive') && document.getElementById('gst-inclusive').checked;
    const rate = rateEl ? rateEl.value : '18';
    const base = gstAmtEl ? shFormatNum(parseFloat(gstAmtEl.value) || 0) : '';
    if (isHi) {
      lines.push(`• मोड: ${isInc ? 'GST Inclusive (कुल बिल से टैक्स अलग किया गया)' : 'GST Exclusive (मूल राशि ₹' + base + ' में ' + rate + '% GST जोड़ा गया)'}`);
      lines.push(`• एक ही राज्य (Intra-state) बिल पर CGST (${Number(rate)/2}%) और SGST (${Number(rate)/2}%) बराबर लगते हैं।`);
      lines.push(`• दूसरे राज्य (Inter-state) बिल पर सीधा IGST (${rate}%) लगेगा।`);
      lines.push(`• बिज़नेस खरीद पर वैध GST इनवॉइस लेकर Input Tax Credit (ITC) क्लेम किया जा सकता है।`);
    } else if (isEn) {
      lines.push(`• Mode: ${isInc ? 'GST Inclusive (tax extracted from gross bill)' : 'GST Exclusive (' + rate + '% tax added to base ₹' + base + ')'}.`);
      lines.push(`• Intra-state bills split ${rate}% equally into CGST (${Number(rate)/2}%) + SGST (${Number(rate)/2}%).`);
      lines.push(`• Inter-state bills charge a single IGST (${rate}%).`);
      lines.push(`• Registered businesses can claim Input Tax Credit (ITC) with a valid tax invoice.`);
    } else {
      lines.push(`• Mode: ${isInc ? 'GST Inclusive (total bill se GST alag kiya gaya)' : 'GST Exclusive (₹' + base + ' par ' + rate + '% GST joda gaya)'}.`);
      lines.push(`• Same state (Intra-state) bill me CGST (${Number(rate)/2}%) aur SGST (${Number(rate)/2}%) aadha-aadha lagta hai.`);
      lines.push(`• Dusre state (Inter-state) bill me seedha IGST (${rate}%) lagega.`);
      lines.push(`• GST registered shop/business hain to proper bill par Input Tax Credit (ITC) mil sakta hai.`);
    }
  } else if (file.includes('emi') || file.includes('loan')) {
    const p = parseFloat((document.getElementById('emi-amount') || {}).value) || 0;
    const r = parseFloat((document.getElementById('emi-rate') || {}).value) || 0;
    const y = parseFloat((document.getElementById('emi-tenure') || {}).value) || 0;
    const monthlyR = r / 12 / 100;
    const n = y * 12;
    let totalInt = 0;
    if (p > 0 && monthlyR > 0 && n > 0) {
      const emi = (p * monthlyR * Math.pow(1 + monthlyR, n)) / (Math.pow(1 + monthlyR, n) - 1);
      totalInt = Math.max(0, emi * n - p);
    }
    const pct = p > 0 ? Math.round((totalInt / p) * 100) : 0;
    if (isHi) {
      lines.push(`• ₹${shFormatNum(p)} के लोन पर कुल ब्याज मूलधन का लगभग ${pct}% है।`);
      lines.push(`• साल में 1 अतिरिक्त EMI भरने या ब्याज दर 0.5% कम होने पर बड़ी बचत होती है।`);
      lines.push(`• सुरक्षित बजट के लिए EMI अपनी मासिक आय के 35–40% के अंदर रखें।`);
    } else if (isEn) {
      lines.push(`• Total interest is roughly ${pct}% of your ₹${shFormatNum(p)} principal over ${y} year(s).`);
      lines.push(`• Making 1 extra EMI per year or reducing tenure sharply cuts total interest.`);
      lines.push(`• Keep total EMIs within 35–40% of monthly take-home income.`);
    } else {
      lines.push(`• ₹${shFormatNum(p)} loan par total byaj principal ka lagbhag ${pct}% hai (${y} saal me).`);
      lines.push(`• Saal me 1 extra EMI ya thoda prepayment karne se lakho ka byaj bach sakta hai.`);
      lines.push(`• Safe budget ke liye monthly EMI apni income ke 35–40% ke andar rakhein.`);
    }
  } else if (file.includes('tractor') || file.includes('bigha') || file.includes('crop') || file.includes('farm') || file.includes('kisan')) {
    if (isHi) {
      lines.push('• हिसाब में डीज़ल खर्च, ड्राइवर मजदूरी और एडवांस राशि हमेशा अलग से नोट करें।');
      lines.push('• बीघा का आकार राज्य के हिसाब से बदलता है (UP, MP, राजस्थान, गुजरात), इसलिए लोकल यूनिट जरूर चेक करें।');
      lines.push('• नीचे WhatsApp बटन से किसान/ग्राहक को साफ पर्ची तुरंत भेजें।');
    } else if (isEn) {
      lines.push('• Track diesel cost, driver wages, and advance paid separately for accurate profit.');
      lines.push('• Bigha size varies by Indian state — verify your local unit before finalizing rates.');
      lines.push('• Use the WhatsApp button to send a clean receipt instantly.');
    } else {
      lines.push('• Diesel kharch, driver wage aur advance payment hamesha alag se note karein.');
      lines.push('• Bigha ka size alag-alag state me alag hota hai — rate fix karne se pehle local unit check karein.');
      lines.push('• Neeche WhatsApp button se kisan/customer ko seedha clear bill bhej sakte hain.');
    }
  } else if (file.includes('sip') || file.includes('fd') || file.includes('rd') || file.includes('ppf') || file.includes('swp')) {
    if (isHi) {
      lines.push('• लंबी अवधि में कंपाउंडिंग (Compounding) का असर सबसे ज्यादा दिखता है।');
      lines.push('• हर साल 5–10% Step-Up करने से अंतिम फंड काफी बड़ा बन सकता है।');
      lines.push('• रिटर्न के साथ महंगाई (~6%) और टैक्स का भी ध्यान रखें।');
    } else if (isEn) {
      lines.push('• Compounding accelerates noticeably in the later years of your investment.');
      lines.push('• A 5–10% annual step-up can significantly boost your final corpus.');
      lines.push('• Factor in ~6% inflation and applicable taxes when planning long-term goals.');
    } else {
      lines.push('• Lambe samay me compounding ka asli fayda aakhiri saalon me dikhta hai.');
      lines.push('• Har saal 5–10% step-up karne se final corpus bahut zyada badh sakta hai.');
      lines.push('• Planning karte waqt ~6% inflation aur tax ka bhi dhyan rakhein.');
    }
  } else {
    if (isHi) {
      lines.push('• इनपुट बदलकर ऊपर "AI Smart Fill" से तुरंत अलग-अलग केस की तुलना कर सकते हैं।');
      lines.push('• इस सारांश को कॉपी करके या WhatsApp पर शेयर करके सुरक्षित रख लें।');
    } else if (isEn) {
      lines.push('• Use "AI Smart Fill" above to quickly test and compare different scenarios.');
      lines.push('• Copy or share this summary on WhatsApp to keep a quick record.');
    } else {
      lines.push('• Upar "AI Smart Fill" se bol ya likh kar turant alag-alag values test kar sakte hain.');
      lines.push('• Copy ya WhatsApp button se ye poora summary save/share kar sakte hain.');
    }
  }

  return lines.join('\n');
}

function shCalcLocalSmartFill(file, rawText, workspace) {
  const text = String(rawText || '').trim();
  const lower = text.toLowerCase();
  if (!text) return { filled: 0, msg: 'Pehle values likhein ya mic se bolein!' };

  // Extract all numbers with optional Indian units (lakh, crore, hazar, k)
  const tokenRe = /(\d+(?:,\d+)*(?:\.\d+)?)\s*(%|percent|प्रतिशत|crore|cr|करोड़|lakh|lac|lakhs|लाख|hazar|hazaar|thousand|k|हज़ार|हजार|saal|sal|yr|yrs|year|years|साल|mahine|mahina|mo|month|months|महीने|ghante|ghanta|hr|hrs|hour|hours|घंटे|min|mins|minute|minutes|मिनट)?/gi;
  const tokens = [];
  let m;
  while ((m = tokenRe.exec(text)) !== null) {
    const unitRaw = (m[2] || '').toLowerCase();
    const val = shCalcParseNumber(m[1], unitRaw);
    if (!isFinite(val)) continue;
    tokens.push({ raw: m[0], val, unit: unitRaw });
  }

  let filled = 0;
  const summaryParts = [];

  // 1) GST Calculator
  if (file.includes('gst') && document.getElementById('gst-amount')) {
    const pctTok = tokens.find(t => /^(%|percent|प्रतिशत)$/.test(t.unit));
    const amtTok = tokens.find(t => t !== pctTok && !/^(saal|year|month|hr|min)/.test(t.unit));
    if (amtTok) {
      shCalcSetInput(document.getElementById('gst-amount'), Math.round(amtTok.val * 100) / 100);
      filled++;
      summaryParts.push('Amount ₹' + shFormatNum(amtTok.val));
    }
    if (pctTok) {
      const rate = pctTok.val;
      const customRate = document.getElementById('custom-gst-rate');
      if (customRate) shCalcSetInput(customRate, rate);
      const radio = workspace.querySelector(`input[name="gst-rate-radio"][value="${rate}"]`);
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event('change', { bubbles: true }));
      }
      filled++;
      summaryParts.push(`GST ${rate}%`);
    }
    if (/inclusive|hatao|nikalo|remove|minus|deduct|alag|ghatao|हटाओ|निकालो/.test(lower)) {
      const inc = document.getElementById('gst-inclusive');
      if (inc) { inc.checked = true; inc.dispatchEvent(new Event('change', { bubbles: true })); filled++; summaryParts.push('Inclusive'); }
    } else if (/exclusive|jodo|add|plus|lagao|जोड़ो|लगाओ/.test(lower)) {
      const exc = document.getElementById('gst-exclusive');
      if (exc) { exc.checked = true; exc.dispatchEvent(new Event('change', { bubbles: true })); filled++; summaryParts.push('Exclusive'); }
    }
    const calcBtn = document.getElementById('btn-calc-gst');
    if (calcBtn && filled > 0) calcBtn.click();
    return { filled, msg: filled ? 'Auto-filled: ' + summaryParts.join(', ') : 'GST amount ya % nahi mila (e.g. "50000 par 18% GST")' };
  }

  // 2) EMI Calculator
  if (document.getElementById('emi-amount') && document.getElementById('emi-rate') && document.getElementById('emi-tenure')) {
    const pctTok = tokens.find(t => /^(%|percent|प्रतिशत)$/.test(t.unit));
    const yrTok = tokens.find(t => /^(saal|sal|yr|yrs|year|years|साल)$/.test(t.unit));
    const moTok = tokens.find(t => /^(mahine|mahina|mo|month|months|महीने)$/.test(t.unit));
    const amtTok = tokens.find(t => t !== pctTok && t !== yrTok && t !== moTok && t.val >= 1000) ||
                   tokens.find(t => t !== pctTok && t !== yrTok && t !== moTok);
    if (amtTok) { shCalcSetInput(document.getElementById('emi-amount'), Math.round(amtTok.val)); filled++; summaryParts.push('Loan ₹' + shFormatNum(amtTok.val)); }
    if (pctTok) { shCalcSetInput(document.getElementById('emi-rate'), pctTok.val); filled++; summaryParts.push(`Rate ${pctTok.val}%`); }
    if (yrTok) { shCalcSetInput(document.getElementById('emi-tenure'), yrTok.val); filled++; summaryParts.push(`${yrTok.val} yr`); }
    else if (moTok) { const yrs = Math.max(0.5, Math.round((moTok.val / 12) * 10) / 10); shCalcSetInput(document.getElementById('emi-tenure'), yrs); filled++; summaryParts.push(`${yrs} yr`); }
    return { filled, msg: filled ? 'Auto-filled: ' + summaryParts.join(', ') : 'Loan, % rate ya saal likhein (e.g. "10 lakh loan 9% 5 saal")' };
  }

  // 3) Tractor Calculator
  if (document.getElementById('tr-hours') && document.getElementById('tr-hourly-rate')) {
    const hrTok = tokens.find(t => /^(ghante|ghanta|hr|hrs|hour|hours|घंटे)$/.test(t.unit));
    const minTok = tokens.find(t => /^(min|mins|minute|minutes|मिनट)$/.test(t.unit));
    if (hrTok) { shCalcSetInput(document.getElementById('tr-hours'), hrTok.val); filled++; summaryParts.push(`${hrTok.val} hr`); }
    if (minTok) { shCalcSetInput(document.getElementById('tr-minutes'), minTok.val); filled++; summaryParts.push(`${minTok.val} min`); }
    const rateTok = tokens.find(t => t !== hrTok && t !== minTok && t.val >= 100);
    if (rateTok) { shCalcSetInput(document.getElementById('tr-hourly-rate'), rateTok.val); filled++; summaryParts.push(`₹${rateTok.val}/hr`); }
    return { filled, msg: filled ? 'Auto-filled: ' + summaryParts.join(', ') : 'Hours ya rate likhein (e.g. "3 ghante 30 min 900 rate")' };
  }

  // 4) Generic fallback: map numbers smartly to visible number inputs
  const numInputs = Array.from(workspace.querySelectorAll('input[type="number"]'))
    .filter(el => el.offsetParent !== null && !el.readOnly && !el.disabled);
  if (!numInputs.length || !tokens.length) {
    return { filled: 0, msg: 'Numbers nahi mile — jaise "50000 18%" likh kar try karein.' };
  }

  const usedInputs = new Set();
  const assignHint = (tok, labelRe) => {
    const target = numInputs.find((el) => {
      if (usedInputs.has(el)) return false;
      const lbl = (el.id && workspace.querySelector(`label[for="${el.id}"]`));
      const fg = el.closest('.form-group');
      const hint = `${el.id} ${el.placeholder} ${lbl ? lbl.textContent : ''} ${fg ? (fg.querySelector('label') || {}).textContent || '' : ''}`;
      return labelRe.test(hint);
    });
    if (target) {
      shCalcSetInput(target, tok.val);
      usedInputs.add(target);
      filled++;
      return true;
    }
    return false;
  };

  const remaining = [];
  tokens.forEach((tok) => {
    if (/^(%|percent|प्रतिशत)$/.test(tok.unit) && assignHint(tok, /%|rate|interest|tax|gst|discount|margin|return/i)) return;
    if (/^(saal|sal|yr|yrs|year|years|साल)$/.test(tok.unit) && assignHint(tok, /year|tenure|period|age|saal/i)) return;
    if (/^(mahine|mahina|mo|month|months|महीने)$/.test(tok.unit) && assignHint(tok, /month|tenure|period/i)) return;
    remaining.push(tok);
  });

  remaining.forEach((tok) => {
    const next = numInputs.find(el => !usedInputs.has(el));
    if (next) {
      shCalcSetInput(next, tok.val);
      usedInputs.add(next);
      filled++;
    }
  });

  return { filled, msg: filled ? `Auto-filled ${filled} field(s)!` : 'Koi number match nahi hua.' };
}

function initAICalculatorAssistant() {
  const path = (window.location.pathname || '').toLowerCase();
  const file = path.split('/').pop() || '';
  if (!file || file === 'index.html' || file === 'tools.html' || file.startsWith('ai-')) return;
  if (file === 'photo-editor.html' || file === 'tractor-hisab-khata.html') return;

  const workspace = document.querySelector('.tool-workspace');
  if (!workspace || workspace.dataset.shCalcAiInit === '1') return;
  const resultBox = workspace.querySelector('.result-box');
  const numInputs = workspace.querySelectorAll('input[type="number"]');
  if (!resultBox || !numInputs.length) return;
  workspace.dataset.shCalcAiInit = '1';

  const isGst = file.includes('gst');
  const isEmi = file.includes('emi') || file.includes('loan');
  const isTractor = file.includes('tractor');

  const placeholder = isGst
    ? 'e.g. "50000 par 18% GST hatao" ya "10000 + 12%"'
    : isEmi
      ? 'e.g. "10 lakh loan 8.5% 5 saal"'
      : isTractor
        ? 'e.g. "3 ghante 30 min 900 rate"'
        : 'Bol ya likh kar auto-fill karein (e.g. 50000, 18%)';

  const chips = isGst
    ? ['50000 + 18% GST', '25000 par 12% GST hatao', '1 lakh 5% GST']
    : isEmi
      ? ['5 lakh loan 9% 5 saal', '25 lakh home loan 8.5% 20 saal', '1 lakh 12% 24 mahine']
      : isTractor
        ? ['3 ghante 30 min 900 rate', '5 ghante 1000 rate']
        : [];

  // 1) Smart Fill Bar (above .tool-workspace)
  const bar = document.createElement('div');
  bar.className = 'sh-calc-ai-bar';
  bar.innerHTML = `
    <div class="sh-calc-ai-head">
      <span class="sh-calc-ai-title">✨ AI Smart Fill <span class="sh-calc-ai-badge">Voice + Hinglish</span></span>
      <span class="sh-calc-ai-status" id="sh-calc-ai-status"></span>
    </div>
    <div class="sh-calc-ai-row">
      <input type="text" class="sh-calc-ai-input" id="sh-calc-ai-input" aria-label="AI Smart Fill input">
      <button type="button" class="sh-calc-ai-mic" id="sh-calc-ai-mic" title="Voice input (Boliye)" aria-label="Voice input">🎤</button>
      <button type="button" class="sh-calc-ai-fill-btn" id="sh-calc-ai-fill-btn">⚡ Auto-Fill</button>
    </div>
    ${chips.length ? `<div class="sh-calc-ai-chips">${chips.map(c => `<button type="button" class="sh-calc-ai-chip" data-q="${c}">${c}</button>`).join('')}</div>` : ''}
  `;
  workspace.parentNode.insertBefore(bar, workspace);

  const inputEl = bar.querySelector('#sh-calc-ai-input');
  inputEl.placeholder = placeholder;
  const micBtn = bar.querySelector('#sh-calc-ai-mic');
  const fillBtn = bar.querySelector('#sh-calc-ai-fill-btn');
  const statusEl = bar.querySelector('#sh-calc-ai-status');

  const runSmartFill = async (queryText) => {
    const q = String(queryText !== undefined ? queryText : inputEl.value).trim();
    if (!q) {
      statusEl.textContent = 'Pehle bol ya likh kar values daalein.';
      inputEl.focus();
      return;
    }
    inputEl.value = q;
    const localRes = shCalcLocalSmartFill(file, q, workspace);
    if (localRes.filled > 0) {
      statusEl.textContent = '✅ ' + localRes.msg;
      if (typeof showToast === 'function') showToast(localRes.msg, 'success');
      return;
    }

    // Fallback to Live Gemini JSON mapper if Worker / BYOK key is configured
    const cfg = shGetAIConfig();
    if (cfg.workerUrl || cfg.byokKey) {
      statusEl.textContent = '🤖 Gemini AI samajh raha hai...';
      const fieldMeta = Array.from(numInputs)
        .filter(el => el.offsetParent !== null && el.id)
        .map(el => ({ id: el.id, label: (el.closest('.form-group') && el.closest('.form-group').querySelector('label') || {}).textContent || el.placeholder || el.id }));
      const aiRaw = await window.callSmartHubAI(
        `Map this user query "${q}" to these numeric form fields: ${JSON.stringify(fieldMeta)}. Return ONLY valid JSON object {"fieldId": number} with no markdown.`,
        'Return only strict JSON mapping input IDs to numeric values.',
        { language: 'en', maxTokens: 200 }
      );
      if (aiRaw) {
        try {
          const jsonMatch = aiRaw.match(/\{[\s\S]*\}/);
          const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
          let count = 0;
          if (parsed && typeof parsed === 'object') {
            Object.keys(parsed).forEach((id) => {
              const el = document.getElementById(id);
              const val = Number(parsed[id]);
              if (el && isFinite(val)) { shCalcSetInput(el, val); count++; }
            });
          }
          if (count > 0) {
            statusEl.textContent = `✅ Gemini AI filled ${count} field(s)!`;
            return;
          }
        } catch (e) {}
      }
    }
    statusEl.textContent = 'ℹ️ ' + localRes.msg;
  };

  fillBtn.addEventListener('click', () => runSmartFill());
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); runSmartFill(); }
  });
  bar.querySelectorAll('.sh-calc-ai-chip').forEach((chip) => {
    chip.addEventListener('click', () => runSmartFill(chip.dataset.q || ''));
  });

  // Voice recognition (hi-IN / en-IN)
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    micBtn.style.display = 'none';
  } else {
    let rec = null;
    micBtn.addEventListener('click', () => {
      if (rec) { try { rec.stop(); } catch (e) {} return; }
      try {
        rec = new SpeechRec();
        const cfg = shGetAIConfig();
        rec.lang = cfg.lang === 'hi' ? 'hi-IN' : 'en-IN';
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        micBtn.classList.add('listening');
        statusEl.textContent = '🎤 Sun raha hoon... boliye!';
        rec.onresult = (ev) => {
          const transcript = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
          if (transcript) runSmartFill(transcript);
        };
        rec.onerror = () => {
          statusEl.textContent = 'Mic error — dubara try karein ya type karein.';
        };
        rec.onend = () => {
          micBtn.classList.remove('listening');
          rec = null;
        };
        rec.start();
      } catch (e) {
        micBtn.classList.remove('listening');
        rec = null;
        statusEl.textContent = 'Voice mic browser me allow nahi hai.';
      }
    });
  }

  // 2) "AI se Samjho" bar inside .result-box
  const explainWrap = document.createElement('div');
  explainWrap.className = 'sh-calc-explain-wrap';
  const savedLang = shGetAIConfig().lang || 'hinglish';
  explainWrap.innerHTML = `
    <div class="sh-calc-explain-actions">
      <button type="button" class="sh-calc-explain-btn" id="sh-calc-explain-btn">✨ AI se Samjho</button>
      <div class="sh-ai-pill-group" id="sh-calc-lang-pills">
        <button type="button" class="sh-ai-pill ${savedLang === 'hinglish' ? 'active' : ''}" data-lang="hinglish">Hinglish</button>
        <button type="button" class="sh-ai-pill ${savedLang === 'hi' ? 'active' : ''}" data-lang="hi">हिंदी</button>
        <button type="button" class="sh-ai-pill ${savedLang === 'en' ? 'active' : ''}" data-lang="en">English</button>
      </div>
    </div>
    <div class="sh-calc-explain-box" id="sh-calc-explain-box">
      <div class="sh-calc-explain-meta">
        <span id="sh-calc-explain-source">✨ SmartHub AI Explanation</span>
        <button type="button" class="sh-calc-mini-btn" id="sh-calc-explain-close" aria-label="Close">✕</button>
      </div>
      <div class="sh-calc-explain-body" id="sh-calc-explain-body"></div>
      <div class="sh-calc-explain-mini">
        <button type="button" class="sh-calc-mini-btn" id="sh-calc-explain-copy">📋 Copy</button>
        <button type="button" class="sh-calc-mini-btn wa" id="sh-calc-explain-wa">📲 WhatsApp</button>
      </div>
    </div>
  `;
  resultBox.appendChild(explainWrap);

  let currentLang = savedLang;
  const explainBtn = explainWrap.querySelector('#sh-calc-explain-btn');
  const explainBox = explainWrap.querySelector('#sh-calc-explain-box');
  const explainBody = explainWrap.querySelector('#sh-calc-explain-body');
  const explainSource = explainWrap.querySelector('#sh-calc-explain-source');

  explainWrap.querySelectorAll('#sh-calc-lang-pills .sh-ai-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      currentLang = pill.dataset.lang || 'hinglish';
      try { localStorage.setItem('smarthub_ai_lang', currentLang); } catch (e) {}
      explainWrap.querySelectorAll('#sh-calc-lang-pills .sh-ai-pill').forEach(p => p.classList.toggle('active', p === pill));
      if (explainBox.classList.contains('open')) runExplain();
    });
  });

  const runExplain = async () => {
    const snap = shCalcCollectSnapshot(workspace, resultBox);
    explainBox.classList.add('open');
    const orig = explainBtn.textContent;
    explainBtn.disabled = true;
    explainBtn.textContent = '⏳ Samjha raha hoon...';

    const cfg = shGetAIConfig();
    if (cfg.workerUrl || cfg.byokKey) {
      explainSource.textContent = '✨ Live Gemini 2.5 Flash';
      explainBody.textContent = 'Thinking...';
      const prompt = `Explain this SmartHub calculator result simply with 3 short practical tips for an Indian user.\nTool: ${snap.toolTitle}\nInputs: ${snap.inputs.join(' | ')}\nMain Result: ${snap.mainResult}\nBreakdown: ${snap.rows.join(' | ')}`;
      const liveOut = await window.callSmartHubAI(prompt, 'You are SmartHub AI Calculator Explainer for Indian users. Be crisp, accurate, and friendly.', {
        language: currentLang,
        maxTokens: 450,
        onChunk: (full) => { explainBody.textContent = full; }
      });
      if (liveOut) {
        explainBody.textContent = liveOut;
        explainBtn.disabled = false;
        explainBtn.textContent = orig;
        return;
      }
    }

    explainSource.textContent = '✨ SmartHub Instant AI Breakdown';
    const localText = shCalcBuildLocalExplanation(file, snap, currentLang);
    explainBody.textContent = localText;
    explainBtn.disabled = false;
    explainBtn.textContent = orig;
  };

  explainBtn.addEventListener('click', runExplain);
  explainWrap.querySelector('#sh-calc-explain-close').addEventListener('click', () => explainBox.classList.remove('open'));
  explainWrap.querySelector('#sh-calc-explain-copy').addEventListener('click', () => {
    const txt = explainBody.textContent.trim();
    if (!txt) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => {
        if (typeof showToast === 'function') showToast('Explanation copied! 📋', 'success');
      });
    }
  });
  explainWrap.querySelector('#sh-calc-explain-wa').addEventListener('click', () => {
    const txt = explainBody.textContent.trim() + '\n\nCalculated on SmartHub: ' + window.location.href;
    if (typeof shareOnWhatsApp === 'function') shareOnWhatsApp(txt);
    else window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  });
}

