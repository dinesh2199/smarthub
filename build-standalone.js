/**
 * Build 100% Standalone & Self-Contained SmartHub for GitHub Pages
 * Inlines CSS, SVG logo, tools data, and scripts so nothing ever breaks on GitHub!
 */

const fs = require('fs');
const path = require('path');

function writeFileSafe(targetPath, data) {
  for (let i = 0; i < 6; i++) {
    try {
      fs.writeFileSync(targetPath, data, 'utf8');
      return;
    } catch (err) {
      if (i === 5) throw err;
      const start = Date.now();
      while (Date.now() - start < 40 * (i + 1)) {}
    }
  }
}

const cssStyle = fs.readFileSync(path.join(__dirname, 'assets', 'css', 'style.css'), 'utf8');
const cssTools = fs.readFileSync(path.join(__dirname, 'assets', 'css', 'tools.css'), 'utf8');
const logoSvg = fs.readFileSync(path.join(__dirname, 'assets', 'images', 'logo.svg'), 'utf8');
const faviconSvg = fs.readFileSync(path.join(__dirname, 'assets', 'images', 'favicon.svg'), 'utf8');
const toolsDataJs = fs.readFileSync(path.join(__dirname, 'assets', 'js', 'tools-data.js'), 'utf8');
const mainJs = fs.readFileSync(path.join(__dirname, 'assets', 'js', 'main.js'), 'utf8');

// Google AdSense Publisher Script + Non-blocking Fonts & Preconnect
const perfFontsHead = `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"></noscript>
`;

const adsenseScript = `
  <!-- Google AdSense Verification & Auto-Ads -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9002868917288395" crossorigin="anonymous"></script>
`;

const googleTagHead = `
  <!-- Google Tag (GTM-NNHS47L2) -->
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NNHS47L2"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>`;

const {
  SMARTHUB_CATEGORIES,
  SMARTHUB_TOOLS,
  getAdSlot,
  getInFeedAdSlot,
  getToolSEOContent,
  getCategoryFAQs,
  getToolSpecificSteps
} = require('./generate-all-tools.js');

const toolDefs = {
  ...require('./tools-definitions-image.js'),
  ...require('./tools-definitions-image-pro.js'),
  ...require('./tools-definitions-pdf.js'),
  ...require('./tools-definitions-pdf-pro.js'),
  ...require('./tools-definitions-calc.js'),
  ...require('./tools-definitions-qr.js'),
  ...require('./tools-definitions-text.js'),
  ...require('./tools-definitions-dev.js'),
  ...require('./tools-definitions-conv.js'),
  ...require('./tools-definitions-other.js'),
  ...require('./tools-definitions-ai.js'),
  ...require('./tools-definitions-farmer.js'),
  ...require('./tools-definitions-social-posts.js'),
  ...require('./tools-definitions-social-chats.js'),
  ...require('./tools-definitions-social-wrapped.js'),
  ...require('./tools-definitions-social-creative.js'),
  ...require('./tools-pack-converters.js'),
  ...require('./tools-pack-calculators.js'),
  ...require('./tools-pack-dev-text.js'),
  ...require('./tools-pack-creative-qr.js'),
  ...require('./tools-pack-3000-calculators.js'),
  ...require('./tools-pack-3000-converters.js'),
  ...require('./tools-pack-3000-ai-dev-text.js'),
  ...require('./tools-pack-3000-creative-pdf-qr-other.js')
};

// Standalone Header
function getStandaloneHeader(activePage = '') {
  return `
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="brand-logo" aria-label="SmartHub Home">
        ${logoSvg.replace('<svg ', '<svg aria-hidden="true" focusable="false" ')}
      </a>
      
      <nav class="nav-menu" aria-label="Main Navigation">
        <a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a>
        <a href="tools.html" class="nav-link ${activePage === 'tools' ? 'active' : ''}">All Tools</a>
        
        <div class="nav-dropdown">
          <a href="#" class="nav-link" role="button" aria-haspopup="true" aria-expanded="false">Categories ▾</a>
          <div class="dropdown-menu">
            ${SMARTHUB_CATEGORIES.map(cat => `
              <a href="tools.html?category=${cat.id}" class="dropdown-item">
                ${cat.icon}
                <span>${cat.name}</span>
              </a>
            `).join('')}
          </div>
        </div>

        <a href="about.html" class="nav-link ${activePage === 'about' ? 'active' : ''}">About Us</a>
        <a href="contact.html" class="nav-link ${activePage === 'contact' ? 'active' : ''}">Contact</a>
        <button type="button" class="nav-link nav-menu-download-item" onclick="if(window.showAppDownloadModal)window.showAppDownloadModal();" style="background:none; border:none; text-align:left; cursor:pointer; font:inherit; color:var(--primary); font-weight:700; align-items:center; gap:0.4rem; padding:0.5rem 0;">
          📲 <span>Download App (Android &amp; iOS)</span>
        </button>
      </nav>

      <div class="header-actions">
        <button type="button" class="btn btn-sm btn-primary header-download-btn" onclick="if(window.showAppDownloadModal)window.showAppDownloadModal();" style="display:inline-flex; align-items:center; gap:0.3rem; font-size:0.75rem; font-weight:700; padding:0.3rem 0.65rem; border-radius:9999px; white-space:nowrap;">
          <span>📲 Download App</span>
        </button>
        <select id="lang-select" class="lang-selector" aria-label="Select Language" style="background:var(--bg-surface-alt); color:var(--text-main); border:1px solid var(--border-color); border-radius:var(--radius-sm); font-size:0.75rem; font-weight:600; padding:2px 6px; cursor:pointer; outline:none; height:34px;">
          <option value="en">🌐 English</option>
          <option value="hi">🇮🇳 हिन्दी</option>
          <option value="gu">🇮🇳 ગુજરાતી</option>
        </select>
        <button class="btn-icon theme-toggle" title="Toggle Theme" aria-label="Toggle Theme">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>
        <button class="btn-icon mobile-toggle" aria-label="Open Mobile Menu">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
  </header>`;
}

// Standalone Footer
function getStandaloneFooter() {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="brand-logo" aria-label="SmartHub Home">
            ${logoSvg.replace('<svg ', '<svg aria-hidden="true" focusable="false" ')}
          </a>
          <p>Everything You Need, All in One Smart Place. 100% free, browser-processed, privacy-first online tools for everyone.</p>
          <div class="social-links">
            <a href="tools.html" class="social-btn" aria-label="Browse All Tools" title="Browse All Tools"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg></a>
            <a href="contact.html" class="social-btn" aria-label="Contact SmartHub" title="Contact Support"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></a>
            <a href="https://wa.me/919328142199?text=Hello%20SmartHub" target="_blank" rel="noopener" class="social-btn" aria-label="WhatsApp Support" title="WhatsApp Support"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></a>
          </div>
          <div style="margin-top:0.875rem; font-size:0.85rem; color:var(--text-muted); display:flex; flex-direction:column; gap:0.35rem;">
            <div>📞 <a href="tel:+919328142199" style="color:var(--text-main); font-weight:600; text-decoration:none;">+91 93281 42199</a></div>
            <div>✉️ <a href="mailto:dineshrana24718@gmail.com" style="color:var(--text-main); font-weight:600; text-decoration:none;">dineshrana24718@gmail.com</a></div>
          </div>
        </div>

        <div class="footer-col">
          <h3>Tool Categories</h3>
          <ul class="footer-links">
            <li><a href="tools.html?category=agriculture">Farmer Tools</a></li>
            <li><a href="tools.html?category=ai">AI Tools</a></li>
            <li><a href="tools.html?category=image">Image Tools</a></li>
            <li><a href="tools.html?category=pdf">PDF Tools</a></li>
            <li><a href="tools.html?category=social">Social Media Tools</a></li>
            <li><a href="tools.html?category=calculators">Calculators</a></li>
            <li><a href="tools.html?category=qr">QR Code Tools</a></li>
            <li><a href="tools.html?category=text">Text Tools</a></li>
            <li><a href="tools.html?category=developer">Developer Tools</a></li>
            <li><a href="tools.html?category=converters">Unit Converters</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Popular Tools</h3>
          <ul class="footer-links">
            <li><a href="photo-editor.html">Photo Editor Studio</a></li>
            <li><a href="tractor-calculator.html">Tractor Calculator</a></li>
            <li><a href="bigha-calculator.html">Bigha Calculator</a></li>
            <li><a href="ai-email-writer.html">AI Email Writer</a></li>
            <li><a href="background-remover.html">Background Remover</a></li>
            <li><a href="pdf-to-word.html">PDF to Word</a></li>
            <li><a href="pdf-to-excel.html">PDF to Excel</a></li>
            <li><a href="excel-to-pdf.html">Excel to PDF</a></li>
            <li><a href="image-compressor.html">Image Compressor</a></li>
            <li><a href="merge-pdf.html">Merge PDF</a></li>
            <li><a href="gst-calculator.html">GST Calculator</a></li>
            <li><a href="qr-code-generator.html">QR Code Generator</a></li>
            <li><a href="invoice-generator.html">Invoice Generator</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Company &amp; Legal</h3>
          <ul class="footer-links">
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact Support</a></li>
            <li><a href="tel:+919328142199">📞 +91 93281 42199</a></li>
            <li><a href="mailto:dineshrana24718@gmail.com">✉️ Email Support</a></li>
            <li><a href="privacy-policy.html">Privacy Policy</a></li>
            <li><a href="cookie-policy.html">Cookie Policy</a></li>
            <li><a href="terms.html">Terms &amp; Conditions</a></li>
            <li><a href="disclaimer.html">Disclaimer</a></li>
            <li><a href="sitemap.xml">Sitemap</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 SmartHub. All rights reserved. Processed safely in your browser.</p>
        <p>Powered by <a href="https://rk-solutions.co.in" target="_blank" rel="noopener" style="color:var(--primary); font-weight:700;">RK Solutions</a> &bull; Built with ❤️ for speed, simplicity, and privacy.</p>
      </div>
    </div>
  </footer>
  
  <!-- Sticky Bottom Ad Container (Highest Mobile RPM) -->
  <div class="ad-slot-sticky" id="sticky-bottom-ad" style="position:fixed; bottom:0; left:0; right:0; z-index:9999; background:var(--bg-surface); border-top:1px solid var(--border-color); box-shadow:0 -4px 12px rgba(0,0,0,0.08); padding:4px 0.5rem; text-align:center;">
    <button type="button" onclick="document.getElementById('sticky-bottom-ad').style.display='none'" style="position:absolute; right:10px; top:2px; background:none; border:none; color:var(--text-muted); font-size:14px; cursor:pointer;" title="Close Ad" aria-label="Close advertisement">✕</button>
    <div style="font-size:0.65rem; color:var(--text-light); text-transform:uppercase; letter-spacing:0.5px;">Advertisement</div>
    <div style="min-height:50px; display:flex; align-items:center; justify-content:center;">
      <ins class="adsbygoogle"
           style="display:inline-block; width:100%; min-width:250px; max-width:728px; height:50px;"
           data-ad-client="ca-pub-9002868917288395"
           data-ad-slot="9081274825"></ins>
      <script>
           (adsbygoogle = window.adsbygoogle || []).push({});
      </script>
    </div>
  </div>`;
}

// 1. Build Standalone index.html
function buildStandaloneIndex() {
  const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>${googleTagHead}
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>SmartHub – Free Online Photo Editor &amp; ${SMARTHUB_TOOLS.length}+ All-in-One Online Tools</title>
  <meta name="description" content="SmartHub is your all-in-one suite of ${SMARTHUB_TOOLS.length}+ free, fast, and secure online tools including Canva-style Online Photo Editor (Filters, Brightness, Blur Fixer, HD/4K/8K/16K), Social Media Tools, PDF tools, AI writers, calculators, farmer tools, and QR generators. 100% browser-based &amp; private.">
  <meta name="keywords" content="SmartHub, online photo editor, free photo editing, photo filter, blur photo to 4k 16k hd, pdf tools, tractor calculator, bigha calculator, free online tools">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="google-site-verification" content="RYXJeHleoSMyDozdh5z_qn0YtYYmNTCldHPcvba_464" />
  <meta name="google-site-verification" content="2LdtscUWogKX6-pxDbJPBtEzmaoK0G314GTPlDswThw" />
  <link rel="canonical" href="https://smarthub.rk-solutions.co.in/">
  
  <meta property="og:type" content="website">
  <meta property="og:title" content="SmartHub – Free Online Photo Editor &amp; ${SMARTHUB_TOOLS.length}+ Online Tools">
  <meta property="og:description" content="Free, fast &amp; easy online tools for everyone. Edit photos online with filters, brightness &amp; 4K/16K HD converter, merge PDFs, calculate EMI, tractor jutai, bigha land, generate QR codes and more.">
  <meta property="og:url" content="https://smarthub.rk-solutions.co.in/">
  <meta property="og:site_name" content="SmartHub">
  <meta property="og:image" content="https://smarthub.rk-solutions.co.in/assets/images/icon-512.png">
  
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="SmartHub – Free Online Photo Editor &amp; ${SMARTHUB_TOOLS.length}+ Online Tools">
  <meta name="twitter:description" content="${SMARTHUB_TOOLS.length}+ free, fast, and secure client-side browser tools for photo editing, PDFs, math, farmer calculators, code and converters.">
  <meta name="twitter:image" content="https://smarthub.rk-solutions.co.in/assets/images/icon-512.png">

  <!-- Progressive Web App (PWA) Manifest & Meta -->
  <link rel="manifest" href="manifest.json">
  <meta name="theme-color" content="#2563eb">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="SmartHub">
  <link rel="apple-touch-icon" href="assets/images/icon-192.png">

  <!-- Schema.org WebSite & Featured Tools Structured Data -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "name": "SmartHub",
        "url": "https://smarthub.rk-solutions.co.in/",
        "description": "All-in-one suite of ${SMARTHUB_TOOLS.length}+ free, fast, and private browser-based online tools across ${SMARTHUB_CATEGORIES.length} categories.",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://smarthub.rk-solutions.co.in/tools.html?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "CollectionPage",
        "name": "SmartHub – ${SMARTHUB_TOOLS.length}+ Free Online Tools",
        "url": "https://smarthub.rk-solutions.co.in/index.html",
        "numberOfItems": ${SMARTHUB_TOOLS.length}
      }
    ]
  }
  </script>
  
  ${perfFontsHead}
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
  <link rel="alternate icon" type="image/png" href="assets/images/icon-192.png">
  <link rel="stylesheet" href="assets/css/style.min.css?v=45">
  ${adsenseScript}
</head>
<body>
  ${getStandaloneHeader('home')}

  <!-- Hero Section -->
  <main id="main-content">
  <section class="hero-section">
    <div class="container">
      <div class="hero-badge">
        <span>🚀 100% Free &amp; Private Browser Processing</span>
      </div>

      <h1 class="heading-xl hero-title">
        All Your Online Tools in <span class="text-gradient">One Smart Place</span>
      </h1>
      
      <p class="lead-text hero-subtitle">
        Free, Fast &amp; Easy Online Tools for Everyone. Transform images, convert PDFs, run financial &amp; farmer calculations, generate QR codes, and format code—all right inside your browser.
      </p>

      <div class="hero-cta-row">
        <a href="tools.html" class="btn btn-primary btn-lg">Explore All ${SMARTHUB_TOOLS.length} Tools</a>
        <a href="photo-editor.html" class="btn btn-secondary btn-lg">🎨 Photo Editor Studio</a>
        <a href="tools.html?category=pdf" class="btn btn-secondary btn-lg">📑 PDF Tools</a>
        <a href="tools.html?category=agriculture" class="btn btn-secondary btn-lg">🚜 Farmer Tools</a>
      </div>

      <!-- Instant Functional Search Bar -->
      <div class="search-container">
        <div class="search-box-wrapper">
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" class="search-input" id="global-search-input" aria-label="Search ${SMARTHUB_TOOLS.length}+ tools" placeholder="Search ${SMARTHUB_TOOLS.length}+ tools... (Press '/' or 'Ctrl+K')" autocomplete="off">
            <button type="button" class="search-clear" id="search-clear" title="Clear Search" aria-label="Clear Search">✕</button>
          </div>
          <div class="search-results-dropdown" id="search-dropdown"></div>
        </div>

        <!-- Quick Search Tags -->
        <div class="quick-tags">
          <span style="font-size:0.8125rem; color:var(--text-muted); align-self:center;">Popular Searches:</span>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('photo editor')">🎨 Photo Editor</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('tractor')">🚜 Tractor Bill</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('bigha')">🌾 Bigha Nap</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('resume')">📄 AI Resume</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('image compressor')">🖼️ Compress Image</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('background remover')">✂️ Remove BG</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('pdf to word')">📑 PDF to Word</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('pdf to excel')">📊 PDF to Excel</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('excel to pdf')">📈 Excel to PDF</button>
          <button type="button" class="quick-tag" onclick="if(window.openSmartHubCopilot)window.openSmartHubCopilot()" style="border-color:var(--primary); color:var(--primary); font-weight:700;">✨ AI Copilot</button>
          <a href="ai-vision-document-helper.html" class="quick-tag" style="text-decoration:none; border-color:var(--purple); color:var(--purple); font-weight:700;">📸 AI Bill / Parchi</a>
          <a href="ai-business-creator-kit.html" class="quick-tag" style="text-decoration:none; border-color:var(--secondary); color:var(--secondary); font-weight:700;">🚀 AI Business Kit</a>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('gst')">📊 GST Calculator</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('invoice')">🧾 Invoice Bill</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('age')">🎂 Age Calculator</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('wifi qr')">📱 WiFi QR</button>
        </div>

        <div class="hero-stats-bar" aria-label="Platform Highlights">
          <div class="hero-stat-item">🛠️ <strong>${SMARTHUB_TOOLS.length}</strong> Free Tools</div>
          <div class="hero-stat-item">📂 <strong>${SMARTHUB_CATEGORIES.length}</strong> Categories</div>
          <div class="hero-stat-item">🔒 <strong>100%</strong> Browser Private</div>
          <div class="hero-stat-item">⚡ <strong>Zero</strong> Login Needed</div>
        </div>

        <!-- Recently Used Tools Chips Bar (Appears when user has used tools) -->
        <div id="recent-chips-bar" class="recent-tools-section" style="display:none; text-align:left;">
          <div class="recent-tools-header">
            <div class="recent-tools-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>Recently Used Tools</span>
            </div>
            <span style="font-size:0.75rem; color:var(--text-muted);">Saved on this device</span>
          </div>
          <div class="recent-chips-container" id="recent-chips-list"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- SmartHub_Display_Ad (Top Leaderboard) -->
  <div class="container">
    <div class="ad-slot-wrapper">
      <span class="ad-label">Advertisement</span>
      <div class="ad-slot ad-slot-leaderboard">
        <ins class="adsbygoogle"
             style="display:block"
             data-ad-client="ca-pub-9002868917288395"
             data-ad-slot="9081274825"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
        <script>
             (adsbygoogle = window.adsbygoogle || []).push({});
        </script>
      </div>
    </div>
  </div>

  <!-- My Favorite Tools Section (Appears when tools are starred) -->
  <section class="section" id="favorites-section" style="display:none; padding-bottom:1rem;">
    <div class="container">
      <div class="section-header">
        <div class="section-title-group">
          <h2 class="heading-lg">⭐ My Favorite Tools</h2>
          <p>Quick access to your starred and pinned utilities.</p>
        </div>
      </div>
      <div class="tools-grid" id="favorites-grid"></div>
    </div>
  </section>

  <!-- Trending & AI Tools Section -->
  <section class="section" style="padding-top:1.5rem;">
    <div class="container">
      <div class="section-header">
        <div class="section-title-group">
          <h2 class="heading-lg">🔥 Trending &amp; AI Tools</h2>
          <p>The most popular AI generators, background removers, and smart utilities.</p>
        </div>
        <a href="tools.html" class="btn btn-secondary">
          <span>View All ${SMARTHUB_TOOLS.length} Tools</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
        </a>
      </div>

      <div class="tools-grid" id="trending-tools-grid"></div>
    </div>
  </section>

  <!-- Popular Tools Section -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div class="section-title-group">
          <h2 class="heading-lg">⚡ Essential Everyday Utilities</h2>
          <p>High-efficiency tools used daily by creators, developers, and professionals.</p>
        </div>
      </div>

      <div class="tools-grid" id="popular-tools-grid"></div>
    </div>
  </section>

  <!-- Browse Tools by Categories -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div class="section-title-group">
          <h2 class="heading-lg">📂 Browse by Category</h2>
          <p>Organized toolboxes built for every need and discipline.</p>
        </div>
      </div>

      <div class="categories-grid" id="categories-grid"></div>
    </div>
  </section>

  <!-- Recently Added Tools Section -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div class="section-title-group">
          <h2 class="heading-lg">✨ Recently Added Tools</h2>
          <p>Discover our newly launched utilities and enhancements.</p>
        </div>
      </div>

      <div class="tools-grid" id="recent-tools-grid"></div>
    </div>
  </section>

  <!-- Website Introduction & How SmartHub Works -->
  <section class="section">
    <div class="container">
      <div style="max-width:920px; margin:0 auto; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-xl); padding:2rem; box-shadow:var(--shadow-sm);">
        <div style="text-align:center; max-width:740px; margin:0 auto 1.75rem;">
          <span class="hero-badge" style="margin-bottom:0.75rem;">⚡ About the Platform</span>
          <h2 class="heading-lg" style="margin-bottom:0.75rem;">One Fast Workspace for ${SMARTHUB_TOOLS.length}+ Everyday Tools</h2>
          <p class="lead-text" style="font-size:1rem;">
            SmartHub eliminates the clutter of installing bulky desktop software or uploading private files to unknown websites. From editing photos, compressing PDFs, and calculating Indian farmland measurements (Bigha, Tractor Jutai, KCC Interest) to generating QR codes, formatting developer JSON, and drafting AI copy—everything opens in under a second right inside your browser.
          </p>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:1rem;">
          <div style="padding:1rem 1.25rem; background:var(--bg-surface-alt); border-radius:var(--radius-md); border:1px solid var(--border-color);">
            <strong style="display:block; color:var(--text-main); margin-bottom:0.25rem;">1. Pick or Search a Tool</strong>
            <span style="font-size:0.875rem; color:var(--text-muted);">Type any keyword in English, Hinglish, or Hindi, or browse 11 structured categories.</span>
          </div>
          <div style="padding:1rem 1.25rem; background:var(--bg-surface-alt); border-radius:var(--radius-md); border:1px solid var(--border-color);">
            <strong style="display:block; color:var(--text-main); margin-bottom:0.25rem;">2. Process Locally on Device</strong>
            <span style="font-size:0.875rem; color:var(--text-muted);">PDF, image, calculator, and farmer computations run cleanly in your browser memory.</span>
          </div>
          <div style="padding:1rem 1.25rem; background:var(--bg-surface-alt); border-radius:var(--radius-md); border:1px solid var(--border-color);">
            <strong style="display:block; color:var(--text-main); margin-bottom:0.25rem;">3. Download or Share Instantly</strong>
            <span style="font-size:0.875rem; color:var(--text-muted);">Export crisp HD outputs, CSV sheets, or PDFs with zero watermarks or sign-up gates.</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Why Choose SmartHub Section -->
  <section class="section section-alt">
    <div class="container">
      <div style="text-align:center; max-width:680px; margin:0 auto 3.5rem;">
        <h2 class="heading-lg" style="margin-bottom:0.75rem;">Why Choose SmartHub?</h2>
        <p class="lead-text">Crafted with high engineering standards to prioritize speed, simplicity, and your privacy above everything else.</p>
      </div>

      <div class="features-grid">
        <div class="feature-box">
          <div class="feature-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3>100% Client-Side Privacy</h3>
          <p>Your documents, photos, and files are never uploaded to remote servers. All compression, conversion, and processing occurs securely right on your local device.</p>
        </div>

        <div class="feature-box">
          <div class="feature-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </div>
          <h3>Lightning Fast Execution</h3>
          <p>No waiting in server queues or uploading heavy files over slow connections. Get instant results powered by modern browser WebAssembly and JavaScript engines.</p>
        </div>

        <div class="feature-box">
          <div class="feature-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><line x1="12" y1="18" x2="12" y2="20"/><line x1="12" y1="4" x2="12" y2="6"/></svg>
          </div>
          <h3>100% Free Forever</h3>
          <p>No hidden paywalls, no watermarks, no forced sign-ups, and no monthly credit cards. SmartHub is completely free for everyone across the world.</p>
        </div>

        <div class="feature-box">
          <div class="feature-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
          </div>
          <h3>Mobile &amp; Cross-Platform</h3>
          <p>Fully responsive, mobile-first design. Use SmartHub seamlessly on iPhones, Android smartphones, tablets, MacBooks, and Windows laptops.</p>
        </div>

        <div class="feature-box">
          <div class="feature-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          </div>
          <h3>Zero Installation</h3>
          <p>No bulky software downloads or browser extensions required. Simply bookmark SmartHub and launch whichever tool you need with a single click.</p>
        </div>

        <div class="feature-box">
          <div class="feature-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h3>AdSense Compliant &amp; Safe</h3>
          <p>Clean non-intrusive layout, genuine client-side utility, clear privacy terms, and zero misleading advertisements or pop-ups.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- SmartHub_Display_Ad (Middle Responsive) -->
  <div class="container">
    <div class="ad-slot-wrapper">
      <span class="ad-label">Advertisement</span>
      <div class="ad-slot ad-slot-responsive">
        <ins class="adsbygoogle"
             style="display:block"
             data-ad-client="ca-pub-9002868917288395"
             data-ad-slot="9081274825"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
        <script>
             (adsbygoogle = window.adsbygoogle || []).push({});
        </script>
      </div>
    </div>
  </div>

  <!-- Newsletter Subscription Section -->
  <section class="section" style="padding-top:1rem;">
    <div class="container">
      <div class="newsletter-card">
        <div class="newsletter-content">
          <h2>Never Miss a New Smart Tool</h2>
          <p>Subscribe to our newsletter for weekly product updates, productivity shortcuts, and newly released tools. Free forever, no spam.</p>
          <form class="newsletter-form">
            <input type="email" class="newsletter-input" aria-label="Email address for newsletter" placeholder="Enter your email address..." required>
            <button type="submit" class="newsletter-btn">Subscribe Free</button>
          </form>
          <span class="newsletter-privacy">🔒 100% Privacy. Unsubscribe anytime with 1-click.</span>
        </div>
      </div>
    </div>
  </section>
  </main>

  ${getStandaloneFooter()}

  <script defer src="assets/js/tools-core.js?v=45"></script>
  <script defer src="assets/js/main.js?v=45"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      function renderFeedWithInFeedAd(tools, badgeText, badgeClass, adAfterIdx) {
        const hasInFeed = typeof window.renderInFeedAdHtml === 'function';
        return tools.map((tool, idx) => {
          const card = renderToolCard(tool, badgeText, badgeClass);
          if (hasInFeed && tools.length >= 4 && idx === adAfterIdx) {
            return card + window.renderInFeedAdHtml();
          }
          return card;
        }).join('');
      }
      // Helper to render interactive tool card with Favorite button
      function renderToolCard(tool, badgeText = null, badgeClass = 'badge-primary') {
        const isFav = typeof isFavorite === 'function' && isFavorite(tool.id);
        return \`
          <a href="\${tool.id}.html" class="tool-card">
            <div class="tool-card-header">
              <div class="tool-icon-wrapper">\${tool.icon}</div>
              <div class="tool-card-actions">
                <span class="badge \${badgeClass}">\${badgeText || tool.categoryName}</span>
                <button class="favorite-btn \${isFav ? 'active' : ''}" data-tool-id="\${tool.id}" onclick="toggleFavorite('\${tool.id}', event)" title="Save to Favorites" aria-label="Save to Favorites">
                  \${isFav 
                    ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="#eab308" stroke="#eab308" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' 
                    : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'}
                </button>
              </div>
            </div>
            <h3 class="tool-card-title">\${tool.name}</h3>
            <p class="tool-card-desc">\${tool.desc}</p>
            <div class="tool-card-footer">
              <span>Open Tool</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
          </a>
        \`;
      }

      // Render Favorites Section
      window.renderFavoritesSection = function() {
        const favSection = document.getElementById('favorites-section');
        const favGrid = document.getElementById('favorites-grid');
        if (!favSection || !favGrid) return;
        const favIds = typeof getFavorites === 'function' ? getFavorites() : [];
        const favTools = SMARTHUB_TOOLS.filter(t => favIds.includes(t.id));
        if (favTools.length > 0) {
          favSection.style.display = 'block';
          favGrid.innerHTML = favTools.map(t => renderToolCard(t, 'Starred', 'badge-warning')).join('');
        } else {
          favSection.style.display = 'none';
        }
        if (favIds.length > favTools.length && typeof window.ensureFullToolsIndex === 'function' && SMARTHUB_TOOLS.length < 100) {
          window.ensureFullToolsIndex(() => window.renderFavoritesSection());
        }
      };
      renderFavoritesSection();

      // Render Recently Used Tools Chips
      function renderRecentChips() {
        const bar = document.getElementById('recent-chips-bar');
        const list = document.getElementById('recent-chips-list');
        if (!bar || !list) return;
        const recentIds = typeof getRecentTools === 'function' ? getRecentTools() : [];
        const recentTools = recentIds.map(id => SMARTHUB_TOOLS.find(t => t.id === id)).filter(Boolean);
        if (recentTools.length > 0) {
          bar.style.display = 'block';
          list.innerHTML = recentTools.map(t => \`
            <a href="\${t.id}.html" class="recent-chip">
              \${t.icon}
              <span>\${t.name}</span>
            </a>
          \`).join('');
        } else {
          bar.style.display = 'none';
        }
        if (recentIds.length > recentTools.length && typeof window.ensureFullToolsIndex === 'function' && SMARTHUB_TOOLS.length < 100) {
          window.ensureFullToolsIndex(() => renderRecentChips());
        }
      }
      renderRecentChips();

      // Render Trending Tools
      const trendingGrid = document.getElementById('trending-tools-grid');
      if (trendingGrid && typeof SMARTHUB_TOOLS !== 'undefined') {
        const trending = SMARTHUB_TOOLS.filter(t => t.trending).slice(0, 8);
        trendingGrid.innerHTML = renderFeedWithInFeedAd(trending, '🔥 Trending', 'badge-warning', 3);
        if (typeof window.pushInFeedAds === 'function') window.pushInFeedAds(trendingGrid);
      }

      // Render Popular Tools
      const popularGrid = document.getElementById('popular-tools-grid');
      if (popularGrid && typeof SMARTHUB_TOOLS !== 'undefined') {
        const popular = SMARTHUB_TOOLS.filter(t => t.popular).slice(0, 8);
        popularGrid.innerHTML = renderFeedWithInFeedAd(popular, null, 'badge-primary', 3);
        if (typeof window.pushInFeedAds === 'function') window.pushInFeedAds(popularGrid);
      }

      // Render Categories Grid
      const catGrid = document.getElementById('categories-grid');
      if (catGrid && typeof SMARTHUB_CATEGORIES !== 'undefined') {
        catGrid.innerHTML = SMARTHUB_CATEGORIES.map(cat => \`
          <a href="tools.html?category=\${cat.id}" class="category-card">
            <div class="category-icon">\${cat.icon}</div>
            <div class="category-info">
              <h3>\${cat.name}</h3>
              <p>\${cat.desc}</p>
              <span class="badge badge-purple" style="margin-top:0.5rem;">\${cat.badge}</span>
            </div>
          </a>
        \`).join('');
      }

      // Render Recently Added Tools
      const recentGrid = document.getElementById('recent-tools-grid');
      if (recentGrid && typeof SMARTHUB_TOOLS !== 'undefined') {
        const recent = SMARTHUB_TOOLS.filter(t => t.recent).slice(0, 6);
        recentGrid.innerHTML = renderFeedWithInFeedAd(recent, '✨ New', 'badge-success', 2);
        if (typeof window.pushInFeedAds === 'function') window.pushInFeedAds(recentGrid);
      }
    });
  </script>
</body>
</html>`;

  writeFileSafe(path.join(__dirname, 'index.html'), indexHtml);
}

function getShortSearchKeywords(tool) {
  const baseName = tool.name
    .replace(/\b(Filter|Generator|Converter|Calculator|Maker|Checker|Builder|Tool|Online|Studio|App|Lab)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  const baseSlug = tool.id
    .replace(/-(filter|generator|converter|calculator|maker|checker|builder|tool|online)$/i, '');
  const extras = [];
  if (baseName && baseName.toLowerCase() !== tool.name.toLowerCase() && baseName.length >= 3) {
    const lower = baseName.toLowerCase();
    extras.push(lower, `${lower} online`, `free ${lower}`, lower.replace(/\s+/g, '-'));
  }
  if (baseSlug && baseSlug !== tool.id && baseSlug.length >= 3) {
    extras.push(baseSlug, baseSlug.replace(/-/g, ' '));
  }
  return Array.from(new Set(extras));
}

// 2. Build Standalone Tools in Root Directory (e.g. image-compressor.html, etc.)
function buildStandaloneToolsInRoot() {
  const toolsByCat = {};
  SMARTHUB_TOOLS.forEach(t => {
    if (!toolsByCat[t.category]) toolsByCat[t.category] = [];
    toolsByCat[t.category].push(t);
  });

  SMARTHUB_TOOLS.forEach(tool => {
    const def = toolDefs[tool.id];
    if (!def) return;

    const cleanName = tool.name.replace(/"/g, '&quot;');
    const cleanDesc = (tool.desc || '').replace(/"/g, '&quot;');
    const pageTitle = tool.seoTitle || `${tool.name} – Free Online Tool | SmartHub`;
    const metaDesc = `${cleanDesc} Use ${cleanName} online 100% free on SmartHub — instant browser results, no signup, no watermarks, works on mobile & desktop.`;
    const shortKws = getShortSearchKeywords(tool);
    const kwSet = new Set([
      ...(tool.keywords || []),
      ...shortKws,
      tool.name,
      tool.id,
      tool.id.replace(/-/g, ' '),
      `free ${tool.name.toLowerCase()}`,
      `${tool.name.toLowerCase()} online`,
      `best ${tool.name.toLowerCase()}`,
      tool.categoryName,
      'SmartHub'
    ]);
    const metaKeywords = Array.from(kwSet).join(', ').replace(/"/g, '');
    const canonicalUrl = `https://smarthub.rk-solutions.co.in/${tool.id}.html`;
    const faqs = getCategoryFAQs ? getCategoryFAQs(tool) : [];
    const steps = getToolSpecificSteps ? getToolSpecificSteps(tool) : [];

    const catList = toolsByCat[tool.category] || [];
    const curIdx = catList.findIndex(x => x.id === tool.id);
    const relatedList = [];
    if (catList.length > 1) {
      const targetCount = Math.min(6, catList.length - 1);
      for (let k = 1; k <= targetCount; k++) {
        relatedList.push(catList[(curIdx + k) % catList.length]);
      }
    }

    const alternateNames = Array.from(new Set([
      tool.name,
      tool.id,
      tool.id.replace(/-/g, ' '),
      ...shortKws.slice(0, 4)
    ]));

    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "@id": `${canonicalUrl}#webapp`,
          "url": canonicalUrl,
          "name": tool.seoTitle || `${tool.name} – Free Online Tool`,
          "alternateName": alternateNames,
          "description": tool.desc,
          "keywords": metaKeywords,
          "applicationCategory": tool.category === 'image' ? "MultimediaApplication" : "UtilitiesApplication",
          "softwareVersion": "2.0",
          "isAccessibleForFree": true,
          "operatingSystem": "All",
          "browserRequirements": "Requires modern browser with JavaScript enabled",
          "author": {
            "@type": "Person",
            "name": "Dinesh Rana"
          },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonicalUrl}#breadcrumbs`,
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://smarthub.rk-solutions.co.in/index.html"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": tool.categoryName,
              "item": `https://smarthub.rk-solutions.co.in/tools.html?category=${tool.category}`
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": tool.name,
              "item": canonicalUrl
            }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          "mainEntity": faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": f.a
            }
          }))
        },
        {
          "@type": "HowTo",
          "@id": `${canonicalUrl}#howto`,
          "name": `How to use ${tool.name} Online`,
          "description": tool.desc,
          "step": steps.map((s, idx) => ({
            "@type": "HowToStep",
            "position": idx + 1,
            "name": s.title,
            "text": s.desc
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="en">
<head>${googleTagHead}
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>${pageTitle}</title>
  <meta name="description" content="${metaDesc}">
  <meta name="keywords" content="${metaKeywords}">
  <meta name="author" content="SmartHub">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  
  <!-- Open Graph / Social Sharing -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_US">
  <meta property="og:title" content="${pageTitle}">
  <meta property="og:description" content="${metaDesc}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="SmartHub">
  <meta property="og:image" content="https://smarthub.rk-solutions.co.in/assets/images/icon-512.png">
  <meta property="og:image:alt" content="${cleanName} on SmartHub">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${canonicalUrl}">
  <meta name="twitter:title" content="${pageTitle}">
  <meta name="twitter:description" content="${metaDesc}">
  <meta name="twitter:image" content="https://smarthub.rk-solutions.co.in/assets/images/icon-512.png">

  <!-- Progressive Web App (PWA) Manifest & Meta -->
  <link rel="manifest" href="manifest.json">
  <meta name="theme-color" content="#2563eb">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="SmartHub">
  <link rel="apple-touch-icon" href="assets/images/icon-192.png">
  
  <!-- Schema.org Structured Data -->
  <script type="application/ld+json">
${JSON.stringify(schemaData, null, 2)}
  </script>
  
  ${perfFontsHead}
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
  <link rel="alternate icon" type="image/png" href="assets/images/icon-192.png">
  <link rel="stylesheet" href="assets/css/style.min.css?v=45">
  <link rel="stylesheet" href="assets/css/tools.css?v=45">
  
  ${def.extraHead || ''}
  ${adsenseScript}
</head>
<body>
  ${getStandaloneHeader(tool.id)}

  <main class="section" style="padding-top:2rem;">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">Home</a>
        <span class="separator">/</span>
        <a href="tools.html?category=${tool.category}">${tool.categoryName}</a>
        <span class="separator">/</span>
        <span class="current" aria-current="page">${tool.name}</span>
      </nav>

      <div class="tool-header-section">
        <div class="tool-header-top">
          <div class="tool-header-left">
            <div class="tool-header-icon">${tool.icon}</div>
            <div>
              <span class="badge badge-primary" style="margin-bottom:0.35rem;">${tool.categoryName}</span>
              <h1 class="tool-header-title">${tool.name}</h1>
            </div>
          </div>
          <div class="tool-header-actions" style="display:flex; gap:0.5rem; align-items:center;">
            <button class="favorite-btn" data-tool-id="${tool.id}" onclick="toggleFavorite('${tool.id}', event)" title="Save to Favorites" aria-label="Save to Favorites">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </button>
            <a href="https://api.whatsapp.com/send?text=${encodeURIComponent('Check out this free tool: ' + tool.name + ' – ' + canonicalUrl)}" target="_blank" rel="noopener" class="btn btn-sm btn-success" style="background:#25D366; color:#ffffff; border:none; display:flex; align-items:center; gap:0.35rem; text-decoration:none;" title="Share on WhatsApp">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
              WhatsApp
            </a>
            <button class="btn btn-sm btn-secondary" onclick="copyToClipboard(window.location.href, this)" title="Copy Link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              Share
            </button>
          </div>
        </div>
        <p class="tool-header-desc">${tool.desc}</p>
      </div>

      ${getAdSlot('leaderboard')}

      <div class="tool-workspace">
        ${def.renderWorkspace()}
      </div>

      <div class="tool-rating-box">
        <div class="rating-left">
          <span class="rating-label">Was this tool helpful?</span>
          <div class="rating-stars">
            <button class="star-btn" data-value="1" aria-label="1 star">★</button>
            <button class="star-btn" data-value="2" aria-label="2 stars">★</button>
            <button class="star-btn" data-value="3" aria-label="3 stars">★</button>
            <button class="star-btn" data-value="4" aria-label="4 stars">★</button>
            <button class="star-btn" data-value="5" aria-label="5 stars">★</button>
          </div>
        </div>
        <div class="rating-count">Click stars to rate (Saved on device)</div>
      </div>

      ${getAdSlot('responsive')}

      ${getToolSEOContent(tool)}

      <!-- Related Tools in this Category -->
      <section class="section" style="padding-top:2rem;">
        <div class="container" style="padding:0;">
          <div class="section-header" style="margin-bottom:1.5rem;">
            <div class="section-title-group">
              <h3 class="heading-md">Related ${tool.categoryName}</h3>
              <p>Explore other fast and private tools in this category</p>
            </div>
          </div>
          <div class="tools-grid">
            ${relatedList.map((t, idx) => {
              const cardHtml = `
                <a href="${t.id}.html" class="tool-card">
                  <div class="tool-card-header">
                    <div class="tool-icon-wrapper">${t.icon}</div>
                    <span class="badge badge-primary">${t.categoryName}</span>
                  </div>
                  <h4 class="tool-card-title">${t.name}</h4>
                  <p class="tool-card-desc">${t.desc}</p>
                  <div class="tool-card-footer">
                    <span>Open Tool</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                  </div>
                </a>
              `;
              const showInFeed = (relatedList.length >= 4 && idx === 2) || (relatedList.length >= 2 && relatedList.length < 4 && idx === relatedList.length - 1);
              return showInFeed ? cardHtml + getInFeedAdSlot(true) : cardHtml;
            }).join('')}
          </div>
        </div>
      </section>

      <div style="margin-top:3.5rem;">
        <div class="newsletter-card">
          <div class="newsletter-content">
            <h2>Never Miss a New Smart Tool</h2>
            <p>Subscribe to our newsletter for weekly updates, new tool releases, and productivity tips. Free forever, no spam.</p>
            <form class="newsletter-form">
              <input type="email" class="newsletter-input" aria-label="Email address for newsletter" placeholder="Enter your email address..." required>
              <button type="submit" class="newsletter-btn">Subscribe Free</button>
            </form>
            <span class="newsletter-privacy">🔒 100% Privacy. Unsubscribe anytime with 1-click.</span>
          </div>
        </div>
      </div>
    </div>
  </main>

  ${getStandaloneFooter()}

  <script src="assets/js/tools-core.js?v=44"></script>
  <script src="assets/js/main.js?v=44"></script>
  <script>
    ${typeof def.renderScript === 'function' ? def.renderScript() : (def.script || '')}
    document.addEventListener('DOMContentLoaded', () => {
      if (typeof trackRecentTool === 'function') trackRecentTool('${tool.id}');
      if (typeof trackToolEvent === 'function') trackToolEvent('tool_view', '${tool.id}', { tool_category: '${tool.category}' });
      if (typeof initToolRating === 'function') initToolRating('${tool.id}');
      if (typeof isFavorite === 'function' && isFavorite('${tool.id}')) updateFavoriteButtons('${tool.id}', true);
    });
  </script>
</body>
</html>`;

    // Save in root
    writeFileSafe(path.join(__dirname, `${tool.id}.html`), html);

    // In tools/ folder, save instant canonical redirect to root tool
    const redirectHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="refresh" content="0; url=../${tool.id}.html">
  <link rel="canonical" href="https://smarthub.rk-solutions.co.in/${tool.id}.html">
  <title>Redirecting to ${tool.name} | SmartHub</title>
  <script>window.location.replace('../${tool.id}.html');</script>
</head>
<body>
  <p>Redirecting to <a href="../${tool.id}.html">${tool.name}</a>...</p>
</body>
</html>`;
    writeFileSafe(path.join(__dirname, 'tools', `${tool.id}.html`), redirectHtml);

    // Emit instant canonical redirects for any legacy alias slugs (preserves old URLs)
    if (Array.isArray(tool.aliases)) {
      tool.aliases.forEach(aliasId => {
        const rootAliasHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="refresh" content="0; url=${tool.id}.html">
  <link rel="canonical" href="https://smarthub.rk-solutions.co.in/${tool.id}.html">
  <title>Redirecting to ${tool.name} | SmartHub</title>
  <script>window.location.replace('${tool.id}.html');</script>
</head>
<body>
  <p>Redirecting to <a href="${tool.id}.html">${tool.name}</a>...</p>
</body>
</html>`;
        writeFileSafe(path.join(__dirname, `${aliasId}.html`), rootAliasHtml);
        writeFileSafe(path.join(__dirname, 'tools', `${aliasId}.html`), redirectHtml);
      });
    }
  });
}

// 3. Build Standalone tools.html
function buildStandaloneToolsDirectory() {
  const toolsHtml = `<!DOCTYPE html>
<html lang="en">
<head>${googleTagHead}
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>All Online Tools – Free Photo Editor &amp; ${SMARTHUB_TOOLS.length}+ Tools Directory | SmartHub</title>
  <meta name="description" content="Browse all ${SMARTHUB_TOOLS.length}+ free, fast, and secure online tools on SmartHub including Online Photo Editor (Filters, Brightness, 4K/8K/16K), Social Media tools, AI tools, farmer tools, image tools, PDF utilities, calculators, QR tools, text tools, and converters.">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="https://smarthub.rk-solutions.co.in/tools.html">
  
  <meta property="og:type" content="website">
  <meta property="og:title" content="All ${SMARTHUB_TOOLS.length}+ Online Tools Directory | SmartHub">
  <meta property="og:description" content="Explore ${SMARTHUB_TOOLS.length}+ online tools in one smart place. Client-side processing, 100% free forever, no login.">
  <meta property="og:url" content="https://smarthub.rk-solutions.co.in/tools.html">
  <meta property="og:site_name" content="SmartHub">
  
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="All ${SMARTHUB_TOOLS.length}+ Online Tools Directory | SmartHub">
  <meta name="twitter:description" content="Filter and browse ${SMARTHUB_TOOLS.length}+ free browser utilities for photo editing, AI writing, images, PDFs, math, farmer tools, code and converters.">

  <!-- Progressive Web App (PWA) Manifest & Meta -->
  <link rel="manifest" href="manifest.json">
  <meta name="theme-color" content="#2563eb">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="SmartHub">
  <link rel="apple-touch-icon" href="assets/images/icon-192.png">

  <!-- Schema.org CollectionPage Structured Data -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "SmartHub Online Tools Directory",
    "url": "https://smarthub.rk-solutions.co.in/tools.html",
    "description": "Full directory of ${SMARTHUB_TOOLS.length}+ free, private, browser-based online tools across ${SMARTHUB_CATEGORIES.length} categories.",
    "numberOfItems": ${SMARTHUB_TOOLS.length}
  }
  </script>
  
  ${perfFontsHead}
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
  <link rel="alternate icon" type="image/png" href="assets/images/icon-192.png">
  <link rel="stylesheet" href="assets/css/style.min.css?v=45">
  <link rel="stylesheet" href="assets/css/tools.css?v=45">
  ${adsenseScript}
</head>
<body>
  ${getStandaloneHeader('tools')}

  <main class="section" style="padding-top:2rem;">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">Home</a>
        <span class="separator">/</span>
        <span class="current">All Tools</span>
      </nav>

      <div style="text-align:center; max-width:700px; margin:0 auto 2.5rem;">
        <h1 class="heading-xl" style="margin-bottom:0.75rem;">
          Explore All <span class="text-gradient">Smart Tools</span>
        </h1>
        <p class="lead-text">
          Browse through our full library of ${SMARTHUB_TOOLS.length}+ professional online tools. Search instantly or filter by category below.
        </p>

        <div class="search-box-wrapper" style="margin-top:1.5rem;">
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" class="search-input" id="directory-search" placeholder="Filter ${SMARTHUB_TOOLS.length}+ tools by name, description, or keywords..." autocomplete="off">
            <button class="search-clear" id="directory-clear" title="Clear">✕</button>
          </div>
          <div class="search-results-dropdown" id="dir-search-dropdown"></div>
        </div>

        <div class="search-suggestion-box" style="margin-top:0.75rem; border-radius:var(--radius-md); border:1px solid var(--border-color); text-align:left;" id="dir-suggestions-box">
          <div class="search-suggestion-title">
            <span id="dir-suggestions-title">🔥 Popular Searches (त्वरित सुझाव):</span>
            <span style="font-size:0.7rem; text-transform:none; font-weight:normal; color:var(--text-muted);">Tap to filter</span>
          </div>
          <div class="search-chips-scroll" id="dir-chips-container"></div>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.5rem; justify-content:center; margin-bottom:2rem;" id="category-pills">
        <button class="btn btn-sm btn-primary cat-filter-btn" data-cat="all">All Tools (${SMARTHUB_TOOLS.length})</button>
        <button class="btn btn-sm btn-secondary cat-filter-btn" data-cat="favorites">⭐ Favorites</button>
        <button class="btn btn-sm btn-secondary cat-filter-btn" data-cat="recent">🕒 Recently Used</button>
        ${SMARTHUB_CATEGORIES.map(cat => {
          const count = SMARTHUB_TOOLS.filter(t => t.category === cat.id).length;
          return `<button class="btn btn-sm btn-secondary cat-filter-btn" data-cat="${cat.id}">${cat.name} (${count})</button>`;
        }).join('')}
      </div>

      <div class="directory-controls-bar">
        <span style="font-size:0.9375rem; font-weight:600; color:var(--text-muted);" id="showing-count">Showing ${SMARTHUB_TOOLS.length} of ${SMARTHUB_TOOLS.length} Tools</span>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <label for="dir-sort" style="font-size:0.8125rem; font-weight:600; color:var(--text-muted);">Sort by:</label>
          <select id="dir-sort" class="sort-select" aria-label="Sort tools">
            <option value="default">Featured Order</option>
            <option value="popular">Most Popular</option>
            <option value="recent">Recently Added</option>
            <option value="recently-used">Recently Used</option>
            <option value="az">Alphabetical (A–Z)</option>
            <option value="za">Alphabetical (Z–A)</option>
          </select>
        </div>
      </div>

      <div class="tools-grid" id="directory-tools-grid"></div>
      <div id="load-more-wrap" style="text-align:center; margin-top:2rem; display:none;">
        <button type="button" class="btn btn-primary" id="btn-load-more">Load More Tools</button>
      </div>

      <div id="no-results-state" style="display:none; text-align:center; padding:3.5rem 1rem; background:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--radius-lg);">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto 1rem; color:var(--text-light);"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
        <h3 style="font-size:1.25rem; font-weight:700; margin-bottom:0.5rem;">No matching tools found</h3>
        <p style="color:var(--text-muted); margin-bottom:1.25rem;">Try a shorter keyword, switch category, or explore our most popular suites below.</p>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.5rem; margin-bottom:1.25rem;">
          <button type="button" class="btn btn-sm btn-secondary" onclick="window.applyDirectorySearch && window.applyDirectorySearch('pdf')">📄 PDF Tools</button>
          <button type="button" class="btn btn-sm btn-secondary" onclick="window.applyDirectorySearch && window.applyDirectorySearch('image')">🖼️ Image Tools</button>
          <button type="button" class="btn btn-sm btn-secondary" onclick="window.applyDirectorySearch && window.applyDirectorySearch('bigha')">🌾 Farmer Tools</button>
          <button type="button" class="btn btn-sm btn-secondary" onclick="window.applyDirectorySearch && window.applyDirectorySearch('calculator')">🧮 Calculators</button>
        </div>
        <button class="btn btn-primary" id="btn-reset-filters">Reset All Filters</button>
      </div>

      <div class="ad-slot-wrapper">
        <span class="ad-label">Advertisement</span>
        <div class="ad-slot ad-slot-responsive">
          <ins class="adsbygoogle"
               style="display:block"
               data-ad-client="ca-pub-9002868917288395"
               data-ad-slot="9081274825"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
          <script>
               (adsbygoogle = window.adsbygoogle || []).push({});
          </script>
        </div>
      </div>
    </div>
  </main>

  ${getStandaloneFooter()}

  <script src="assets/js/tools-data.js?v=44"></script>
  <script src="assets/js/main.js?v=44"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const searchInput = document.getElementById('directory-search');
      const searchClear = document.getElementById('directory-clear');
      const dirDropdown = document.getElementById('dir-search-dropdown');
      const sortSelect = document.getElementById('dir-sort');
      const grid = document.getElementById('directory-tools-grid');
      const loadMoreWrap = document.getElementById('load-more-wrap');
      const loadMoreBtn = document.getElementById('btn-load-more');
      const noResults = document.getElementById('no-results-state');
      const countEl = document.getElementById('showing-count');
      const filterBtns = document.querySelectorAll('.cat-filter-btn');
      const resetBtn = document.getElementById('btn-reset-filters');

      let currentCategory = 'all';
      let currentSort = 'default';
      let visibleLimit = 60;
      let searchTrackTimer = null;
      let inFeedPushTimer = null;

      const urlParams = new URLSearchParams(window.location.search);
      const catParam = urlParams.get('category');
      const qParam = urlParams.get('q');
      if (catParam) {
        currentCategory = catParam;
        updateActiveButton(catParam);
      }
      if (qParam) {
        searchInput.value = qParam;
        searchClear.style.display = 'block';
      }

      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          currentCategory = btn.dataset.cat;
          visibleLimit = 60;
          updateActiveButton(currentCategory);
          renderFilteredTools();
        });
      });

      function updateDirectoryChips(q) {
        const chipsContainer = document.getElementById('dir-chips-container');
        const titleEl = document.getElementById('dir-suggestions-title');
        if (!chipsContainer) return;

        let chips = [];
        if (q && typeof findSimilarSuggestions === 'function') {
          chips = findSimilarSuggestions(q);
        }
        if (!chips.length && typeof POPULAR_SEARCH_CHIPS !== 'undefined') {
          chips = POPULAR_SEARCH_CHIPS;
        }

        if (titleEl) {
          titleEl.textContent = q ? '💡 Similar Searches (मिलते-जुलते शब्द):' : '🔥 Popular Searches (त्वरित सुझाव):';
        }

        chipsContainer.innerHTML = '';
        chips.forEach(function(c) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'search-chip';
          btn.textContent = c.label;
          btn.onclick = function() {
            applyDirectorySearch(c.query);
          };
          chipsContainer.appendChild(btn);
        });
      }

      window.applyDirectorySearch = function(queryText) {
        searchInput.value = queryText;
        searchClear.style.display = 'block';
        visibleLimit = 60;
        renderFilteredTools();
        searchInput.focus();
      };

      searchInput.addEventListener('input', () => {
        const val = searchInput.value;
        const cleanQuery = val.trim().toLowerCase();
        searchClear.style.display = val.length ? 'block' : 'none';
        visibleLimit = 60;
        renderFilteredTools(true);
        if (dirDropdown && typeof searchSmartHubTools === 'function' && typeof renderSearchResults === 'function') {
          if (cleanQuery.length > 0) {
            const matched = searchSmartHubTools(cleanQuery);
            if (matched.length > 0) {
              renderSearchResults(matched, cleanQuery, dirDropdown);
            } else {
              dirDropdown.style.display = 'none';
              dirDropdown.innerHTML = '';
            }
          } else {
            dirDropdown.style.display = 'none';
            dirDropdown.innerHTML = '';
          }
        }
        clearTimeout(searchTrackTimer);
        if (cleanQuery.length >= 2 && typeof trackToolEvent === 'function') {
          searchTrackTimer = setTimeout(() => {
            trackToolEvent('search', cleanQuery, { search_term: val.trim() });
          }, 800);
        }
      });

      document.addEventListener('click', (e) => {
        if (dirDropdown && !e.target.closest('.search-box-wrapper')) {
          dirDropdown.style.display = 'none';
        }
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && dirDropdown) dirDropdown.style.display = 'none';
      });

      if (sortSelect) {
        sortSelect.addEventListener('change', () => {
          currentSort = sortSelect.value || 'default';
          visibleLimit = 60;
          renderFilteredTools();
        });
      }

      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.style.display = 'none';
        if (dirDropdown) { dirDropdown.style.display = 'none'; dirDropdown.innerHTML = ''; }
        visibleLimit = 60;
        renderFilteredTools();
        searchInput.focus();
      });

      resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.style.display = 'none';
        if (dirDropdown) { dirDropdown.style.display = 'none'; dirDropdown.innerHTML = ''; }
        currentCategory = 'all';
        currentSort = 'default';
        if (sortSelect) sortSelect.value = 'default';
        visibleLimit = 60;
        updateActiveButton('all');
        renderFilteredTools();
      });

      function updateActiveButton(cat) {
        filterBtns.forEach(b => {
          if (b.dataset.cat === cat) {
            b.classList.remove('btn-secondary');
            b.classList.add('btn-primary');
          } else {
            b.classList.remove('btn-primary');
            b.classList.add('btn-secondary');
          }
        });
      }

      function renderFilteredTools(deferAdPush = false) {
        const query = searchInput.value.trim().toLowerCase();
        const words = query.split(/\\s+/).filter(Boolean);
        updateDirectoryChips(query);

        // Find synonym matched tool IDs
        const synonymMatchedIds = new Set();
        if (query && typeof SEARCH_SYNONYMS !== 'undefined') {
          Object.keys(SEARCH_SYNONYMS).forEach(synKey => {
            if (query === synKey || query.includes(synKey) || synKey.includes(query) || words.some(w => synKey.startsWith(w) || w.startsWith(synKey))) {
              SEARCH_SYNONYMS[synKey].forEach(tid => synonymMatchedIds.add(tid));
            } else if (query.length >= 4 && typeof getLevenshteinDistance === 'function' && getLevenshteinDistance(query, synKey) <= 2) {
              SEARCH_SYNONYMS[synKey].forEach(tid => synonymMatchedIds.add(tid));
            }
          });
        }

        const recentList = typeof getRecentTools === 'function' ? getRecentTools() : [];
        const favList = typeof getFavorites === 'function' ? getFavorites() : [];

        const filtered = SMARTHUB_TOOLS.filter(t => {
          let matchesCat = false;
          if (currentCategory === 'all') {
            matchesCat = true;
          } else if (currentCategory === 'favorites') {
            matchesCat = favList.includes(t.id);
          } else if (currentCategory === 'recent') {
            matchesCat = recentList.includes(t.id);
          } else {
            matchesCat = t.category === currentCategory;
          }

          let matchesQuery = !query;
          if (query) {
            if (synonymMatchedIds.has(t.id)) {
              matchesQuery = true;
            } else if (
              t.name.toLowerCase().includes(query) ||
              t.desc.toLowerCase().includes(query) ||
              t.categoryName.toLowerCase().includes(query) ||
              (t.keywords && t.keywords.some(k => k.toLowerCase().includes(query)))
            ) {
              matchesQuery = true;
            } else if (typeof getLevenshteinDistance === 'function') {
              const nameWords = t.name.toLowerCase().split(/\\s+/);
              const kwList = (t.keywords || []).map(k => k.toLowerCase());
              for (const w of words) {
                if (w.length >= 4) {
                  if (nameWords.some(nw => nw.length >= 4 && getLevenshteinDistance(w, nw) <= (w.length >= 5 ? 2 : 1))) {
                    matchesQuery = true;
                    break;
                  }
                  if (kwList.some(kw => kw.length >= 4 && getLevenshteinDistance(w, kw) <= (w.length >= 5 ? 2 : 1))) {
                    matchesQuery = true;
                    break;
                  }
                }
              }
            }
          }

          return matchesCat && matchesQuery;
        });

        const recentIndex = new Map(recentList.map((id, idx) => [id, idx]));
        if (currentSort === 'az') {
          filtered.sort((a, b) => a.name.localeCompare(b.name));
        } else if (currentSort === 'za') {
          filtered.sort((a, b) => b.name.localeCompare(a.name));
        } else if (currentSort === 'popular') {
          filtered.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || (b.trending ? 1 : 0) - (a.trending ? 1 : 0));
        } else if (currentSort === 'recent') {
          filtered.sort((a, b) => (b.recent ? 1 : 0) - (a.recent ? 1 : 0));
        } else if (currentSort === 'recently-used') {
          filtered.sort((a, b) => {
            const ia = recentIndex.has(a.id) ? recentIndex.get(a.id) : 99999;
            const ib = recentIndex.has(b.id) ? recentIndex.get(b.id) : 99999;
            return ia - ib;
          });
        }

        countEl.textContent = \`Showing \${filtered.length} of \${SMARTHUB_TOOLS.length} Tools\`;

        if (filtered.length === 0) {
          grid.style.display = 'none';
          if (loadMoreWrap) loadMoreWrap.style.display = 'none';
          noResults.style.display = 'block';
          return;
        }

        grid.style.display = 'grid';
        noResults.style.display = 'none';

        const slice = filtered.slice(0, visibleLimit);
        if (loadMoreWrap && loadMoreBtn) {
          if (filtered.length > visibleLimit) {
            loadMoreWrap.style.display = 'block';
            loadMoreBtn.textContent = \`Load More Tools (\${filtered.length - visibleLimit} remaining)\`;
          } else {
            loadMoreWrap.style.display = 'none';
          }
        }

        const hasInFeed = typeof window.renderInFeedAdHtml === 'function';
        grid.innerHTML = slice.map((tool, idx) => {
          const isFav = typeof isFavorite === 'function' && isFavorite(tool.id);
          const cardHtml = \`
            <a href="\${tool.id}.html" class="tool-card">
              <div class="tool-card-header">
                <div class="tool-icon-wrapper">\${tool.icon}</div>
                <div class="tool-card-actions">
                  <span class="badge \${tool.trending ? 'badge-warning' : 'badge-primary'}">\${tool.trending ? '🔥 Trending' : tool.categoryName}</span>
                  <button class="favorite-btn \${isFav ? 'active' : ''}" data-tool-id="\${tool.id}" onclick="toggleFavorite('\${tool.id}', event)" title="Save to Favorites" aria-label="Save to Favorites">
                    \${isFav 
                      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="#eab308" stroke="#eab308" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' 
                      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'}
                  </button>
                </div>
              </div>
              <h3 class="tool-card-title">\${tool.name}</h3>
              <p class="tool-card-desc">\${tool.desc}</p>
              <div class="tool-card-footer">
                <span>Open Tool</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
            </a>
          \`;
          if (!hasInFeed) return cardHtml;
          const insertMulti = slice.length >= 10 && (idx === 7 || (idx > 7 && (idx - 7) % 16 === 0));
          const insertSmall = slice.length >= 4 && slice.length < 10 && idx === 3;
          return (insertMulti || insertSmall) ? cardHtml + window.renderInFeedAdHtml() : cardHtml;
        }).join('');

        if (typeof window.pushInFeedAds === 'function') {
          clearTimeout(inFeedPushTimer);
          if (deferAdPush) {
            inFeedPushTimer = setTimeout(() => window.pushInFeedAds(grid), 400);
          } else {
            window.pushInFeedAds(grid);
          }
        }
      }

      if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
          visibleLimit += 60;
          renderFilteredTools();
        });
      }

      renderFilteredTools();
    });
  </script>
</body>
</html>`;

  writeFileSafe(path.join(__dirname, 'tools.html'), toolsHtml);
}

// 4. Build Standalone About, Contact, Legal & 404 Pages
function buildStandaloneStaticPages() {
  const totalTools = SMARTHUB_TOOLS.length;
  const totalCats = SMARTHUB_CATEGORIES.length;

  function renderStaticShell({
    filename,
    activePage,
    title,
    description,
    canonicalPath,
    breadcrumbLabel,
    bodyHtml,
    extraScript = '',
    robots = 'index, follow',
    noAds = false
  }) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>${googleTagHead}
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="${robots}">
  <meta name="google-site-verification" content="RYXJeHleoSMyDozdh5z_qn0YtYYmNTCldHPcvba_464" />
  <meta name="google-site-verification" content="2LdtscUWogKX6-pxDbJPBtEzmaoK0G314GTPlDswThw" />
  <link rel="canonical" href="https://smarthub.rk-solutions.co.in/${canonicalPath}">

  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="https://smarthub.rk-solutions.co.in/${canonicalPath}">
  <meta property="og:site_name" content="SmartHub">
  <meta property="og:image" content="https://smarthub.rk-solutions.co.in/assets/images/icon-512.png">

  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="https://smarthub.rk-solutions.co.in/assets/images/icon-512.png">

  <link rel="manifest" href="manifest.json">
  <meta name="theme-color" content="#2563eb">
  <link rel="apple-touch-icon" href="assets/images/icon-192.png">

  ${perfFontsHead}
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
  <link rel="alternate icon" type="image/png" href="assets/images/icon-192.png">
  <link rel="stylesheet" href="assets/css/style.min.css?v=45">
  <link rel="stylesheet" href="assets/css/tools.css?v=45">
  ${noAds ? '' : adsenseScript}
</head>
<body>
  ${getStandaloneHeader(activePage)}

  <main class="section" style="padding-top:2rem;">
    <div class="container" style="max-width:960px;">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">Home</a>
        <span class="separator">/</span>
        <span class="current">${breadcrumbLabel}</span>
      </nav>
      ${bodyHtml}
    </div>
  </main>

  ${getStandaloneFooter()}
  ${noAds ? '<script>document.addEventListener("DOMContentLoaded",function(){var s=document.getElementById("sticky-bottom-ad");if(s)s.remove();});</script>' : ''}
  <script src="assets/js/tools-core.js?v=44"></script>
  <script src="assets/js/main.js?v=44"></script>
  ${extraScript}
</body>
</html>`;
    writeFileSafe(path.join(__dirname, filename), html);
  }

  // About Us
  renderStaticShell({
    filename: 'about.html',
    activePage: 'about',
    title: `About Us – SmartHub (${totalTools}+ Free Online Tools)`,
    description: `Learn about SmartHub, founded by Dinesh Rana under RK Solutions to provide ${totalTools}+ free, fast, and privacy-focused browser tools for everyone.`,
    canonicalPath: 'about.html',
    breadcrumbLabel: 'About Us',
    bodyHtml: `
      <div class="tool-workspace" style="padding:2.25rem;">
        <div style="text-align:center; max-width:740px; margin:0 auto 2rem;">
          <span class="hero-badge" style="margin-bottom:0.75rem;">Our Mission &amp; Story</span>
          <h1 class="heading-xl" style="margin-bottom:0.85rem;">About <span class="text-gradient">SmartHub</span></h1>
          <p class="lead-text">A fast, dependable, and privacy-first platform bringing ${totalTools}+ everyday online tools together in one clean workspace.</p>
        </div>

        <blockquote style="background:var(--bg-surface-alt); border-left:4px solid var(--primary); border-radius:var(--radius-md); padding:1.5rem 1.75rem; margin:0 0 2rem; font-size:1.0625rem; line-height:1.75; color:var(--text-main);">
          "SmartHub was founded by Dinesh Rana with a vision to make everyday digital tasks simple, fast, and accessible to everyone. His goal is to provide free, reliable, and privacy-focused online tools that make people's digital lives easier."
        </blockquote>

        <div class="seo-content" style="margin-top:0;">
          <h2>Why SmartHub Exists</h2>
          <p>Too often, finishing a simple digital task—like compressing a PDF under 200 KB, converting agricultural Bigha land units, resizing an ID photo, or formatting JSON—requires installing bloated apps, creating an account, or uploading personal documents to third-party servers. SmartHub solves that by running modern WebAssembly, HTML5 Canvas, and JavaScript tools directly inside your own browser.</p>

          <h2>What You Get Across ${totalCats} Specialized Categories</h2>
          <ul>
            <li><strong>PDF &amp; Document Suite:</strong> Merge, split, compress, rotate, unlock, protect, convert PDF to JPG/Word, and create PDFs cleanly on your device.</li>
            <li><strong>Image Studio:</strong> Compress, resize, crop, convert formats (JPG, PNG, WebP), remove backgrounds, enhance clarity, and build clean images without watermarks.</li>
            <li><strong>Farmer &amp; Agriculture Calculators:</strong> Tractor Jutai cost, Bigha/Acre/Hectare land conversion, Seed &amp; Fertilizer dosage, Farm Expense &amp; Profit ledger, and KCC Loan interest tools tailored for Indian farmers.</li>
            <li><strong>AI Writing, QR, Calculators, Converters &amp; Developer Utilities:</strong> Grammar checks, resumes, GST/EMI/SIP math, unit converters, QR generators, and social utilities with zero sign-up barriers.</li>
          </ul>

          <h2>Built Under RK Solutions With Privacy at the Core</h2>
          <p>Developed and maintained by <strong>Dinesh Rana</strong> (<a href="https://rk-solutions.co.in" target="_blank" rel="noopener">RK Solutions</a>), SmartHub processes files locally on your phone or computer whenever technically possible. There are no account walls, no hidden subscriptions, and clear navigation across mobile and desktop screens.</p>

          <div style="display:flex; flex-wrap:wrap; gap:0.75rem; margin-top:1.75rem;">
            <a href="tools.html" class="btn btn-primary">Explore All ${totalTools}+ Tools</a>
            <a href="contact.html" class="btn btn-secondary">Contact Dinesh Rana</a>
          </div>
        </div>
      </div>`
  });

  // Contact Us
  renderStaticShell({
    filename: 'contact.html',
    activePage: 'contact',
    title: 'Contact Us – SmartHub Support & Feedback',
    description: 'Contact SmartHub founder Dinesh Rana for tool requests, bug reports, business partnerships, or AdSense & legal inquiries via email or WhatsApp.',
    canonicalPath: 'contact.html',
    breadcrumbLabel: 'Contact Us',
    bodyHtml: `
      <div style="text-align:center; max-width:700px; margin:0 auto 2rem;">
        <span class="hero-badge" style="margin-bottom:0.75rem;">Get in Touch</span>
        <h1 class="heading-xl" style="margin-bottom:0.75rem;">Contact <span class="text-gradient">SmartHub</span></h1>
        <p class="lead-text">Have a tool suggestion, bug report, or business inquiry? Reach founder Dinesh Rana and the RK Solutions team directly.</p>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:1.5rem; align-items:start;">
        <div class="tool-workspace" style="padding:1.75rem;">
          <h2 class="heading-md" style="margin-bottom:1rem;">Direct Support Channels</h2>
          <div style="display:flex; flex-direction:column; gap:1rem; font-size:0.95rem;">
            <div style="padding:1rem; background:var(--bg-surface-alt); border-radius:var(--radius-md); border:1px solid var(--border-color);">
              <strong style="display:block; margin-bottom:0.25rem;">Founder &amp; Maintainer</strong>
              <span>Dinesh Rana (RK Solutions)</span>
            </div>
            <div style="padding:1rem; background:var(--bg-surface-alt); border-radius:var(--radius-md); border:1px solid var(--border-color);">
              <strong style="display:block; margin-bottom:0.25rem;">✉️ Support Email</strong>
              <a href="mailto:dineshrana24718@gmail.com" style="color:var(--primary); font-weight:600; word-break:break-all;">dineshrana24718@gmail.com</a>
            </div>
            <div style="padding:1rem; background:var(--bg-surface-alt); border-radius:var(--radius-md); border:1px solid var(--border-color);">
              <strong style="display:block; margin-bottom:0.25rem;">📞 Phone &amp; WhatsApp</strong>
              <a href="tel:+919328142199" style="color:var(--primary); font-weight:600;">+91 93281 42199</a>
              <div style="margin-top:0.5rem;">
                <a href="https://wa.me/919328142199?text=Hello%20SmartHub%20Support" target="_blank" rel="noopener" class="btn btn-sm btn-secondary">Chat on WhatsApp</a>
              </div>
            </div>
            <div style="padding:1rem; background:var(--bg-surface-alt); border-radius:var(--radius-md); border:1px solid var(--border-color);">
              <strong style="display:block; margin-bottom:0.25rem;">⏱️ Typical Response Time</strong>
              <span style="color:var(--text-muted);">Within 24–48 business hours (Monday to Saturday).</span>
            </div>
          </div>
        </div>

        <div class="tool-workspace" style="padding:1.75rem;">
          <h2 class="heading-md" style="margin-bottom:0.5rem;">Send a Message</h2>
          <p style="font-size:0.875rem; color:var(--text-muted); margin-bottom:1.25rem;">Fill out the form below to compose a structured message via your email app, WhatsApp, or clipboard.</p>
          <form id="contact-form" novalidate style="display:flex; flex-direction:column; gap:1rem;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="c-name">Your Name *</label>
              <input type="text" id="c-name" class="form-input" required minlength="2" placeholder="e.g. Rajesh Patel">
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="c-email">Your Email *</label>
              <input type="email" id="c-email" class="form-input" required placeholder="you@example.com">
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="c-topic">Topic</label>
              <select id="c-topic" class="form-input">
                <option value="Tool Suggestion">Suggest a New Tool</option>
                <option value="Bug Report">Report a Tool Issue / Bug</option>
                <option value="Business / Partnership">Business or Partnership Inquiry</option>
                <option value="Privacy / Legal">Privacy, Copyright, or Legal Notice</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="c-msg">Message *</label>
              <textarea id="c-msg" class="form-input" rows="4" required minlength="10" placeholder="Describe your question, tool name, or feedback..."></textarea>
            </div>
            <div id="contact-feedback" style="display:none; padding:0.75rem 1rem; border-radius:var(--radius-sm); font-size:0.875rem; font-weight:600;"></div>
            <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
              <button type="submit" class="btn btn-primary" style="flex:1;">✉️ Send via Email App</button>
              <button type="button" id="btn-contact-wa" class="btn btn-secondary">💬 Send via WhatsApp</button>
              <button type="button" id="btn-contact-copy" class="btn btn-secondary">📋 Copy Message</button>
            </div>
          </form>
        </div>
      </div>`,
    extraScript: `
    <script>
      document.addEventListener('DOMContentLoaded', function() {
        var form = document.getElementById('contact-form');
        var fb = document.getElementById('contact-feedback');
        function showFb(msg, ok) {
          fb.style.display = 'block';
          fb.style.background = ok ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)';
          fb.style.color = ok ? '#047857' : '#dc2626';
          fb.style.border = ok ? '1px solid #10b981' : '1px solid #ef4444';
          fb.textContent = msg;
        }
        function collect() {
          var name = document.getElementById('c-name').value.trim();
          var email = document.getElementById('c-email').value.trim();
          var topic = document.getElementById('c-topic').value;
          var msg = document.getElementById('c-msg').value.trim();
          if (name.length < 2) { showFb('Please enter your name (at least 2 characters).', false); return null; }
          if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) { showFb('Please enter a valid email address.', false); return null; }
          if (msg.length < 10) { showFb('Please enter a message of at least 10 characters.', false); return null; }
          return { name: name, email: email, topic: topic, msg: msg };
        }
        form.addEventListener('submit', function(e) {
          e.preventDefault();
          var d = collect();
          if (!d) return;
          var subject = encodeURIComponent('[SmartHub ' + d.topic + '] From ' + d.name);
          var body = encodeURIComponent('Name: ' + d.name + '\\nEmail: ' + d.email + '\\nTopic: ' + d.topic + '\\n\\nMessage:\\n' + d.msg);
          showFb('Opening your email app addressed to dineshrana24718@gmail.com...', true);
          window.location.href = 'mailto:dineshrana24718@gmail.com?subject=' + subject + '&body=' + body;
        });
        document.getElementById('btn-contact-wa').addEventListener('click', function() {
          var d = collect();
          if (!d) return;
          var text = encodeURIComponent('*SmartHub Inquiry (' + d.topic + ')*\\nName: ' + d.name + '\\nEmail: ' + d.email + '\\n\\n' + d.msg);
          showFb('Opening WhatsApp support chat...', true);
          window.open('https://wa.me/919328142199?text=' + text, '_blank', 'noopener');
        });
        document.getElementById('btn-contact-copy').addEventListener('click', function() {
          var d = collect();
          if (!d) return;
          var full = 'To: dineshrana24718@gmail.com\\nSubject: [SmartHub ' + d.topic + '] From ' + d.name + '\\nReply-To: ' + d.email + '\\n\\n' + d.msg;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(full).then(function() { showFb('Inquiry copied to clipboard! Paste it into any email app.', true); });
          } else {
            showFb('Recipient: dineshrana24718@gmail.com', true);
          }
        });
      });
    </script>`
  });

  // Privacy Policy
  renderStaticShell({
    filename: 'privacy-policy.html',
    activePage: 'privacy',
    title: 'Privacy Policy – SmartHub',
    description: 'Read SmartHub Privacy Policy explaining local client-side file processing, browser storage preferences, Google AdSense cookies, and GDPR/CCPA user rights.',
    canonicalPath: 'privacy-policy.html',
    breadcrumbLabel: 'Privacy Policy',
    bodyHtml: `
      <article class="tool-workspace seo-content" style="padding:2.25rem; margin-top:0;">
        <h1 class="heading-xl" style="margin-bottom:0.5rem;">Privacy Policy</h1>
        <p style="color:var(--text-muted); font-size:0.875rem; margin-bottom:1.5rem;">Last Updated: December 3, 2026 &bull; Website: https://smarthub.rk-solutions.co.in/</p>

        <p>At <strong>SmartHub</strong>, operated by <strong>Dinesh Rana (RK Solutions)</strong>, your privacy is built directly into our technical architecture. This Privacy Policy describes what information is and is not collected when you visit or use our ${totalTools}+ tools.</p>

        <h2>1. Local Client-Side File &amp; Data Processing</h2>
        <p>Images, PDF documents, text inputs, calculator figures, and farmer ledger numbers entered into SmartHub tools are processed locally inside your web browser using JavaScript, HTML5 Canvas, and WebAssembly. SmartHub does not maintain a file-storage backend to upload, inspect, retain, or resell the files you edit or convert.</p>

        <h2>2. Browser LocalStorage Preferences</h2>
        <p>To improve usability, SmartHub stores strictly local preferences inside your browser's <code>localStorage</code> and <code>sessionStorage</code>—such as Dark/Light theme choice, selected UI language (English, हिन्दी, ગુજરાતી), favorite tools, and recently used tools. You can clear this data at any time through your browser settings.</p>

        <h2>3. Advertising &amp; Google AdSense</h2>
        <p>SmartHub uses Google AdSense (Publisher ID: <code>ca-pub-9002868917288395</code>) to keep the platform 100% free. Third-party vendors, including Google, use cookies or device identifiers to serve ads based on a user's prior visits to this website or other websites.</p>
        <ul>
          <li>Google's use of advertising cookies enables it and its partners to serve ads based on your visit to SmartHub and/or other sites on the Internet.</li>
          <li>You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener nofollow">Google Ads Settings</a> or <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener nofollow">aboutads.info</a>.</li>
        </ul>

        <h2>4. Analytics &amp; Log Information</h2>
        <p>Our hosting infrastructure may log standard HTTP metadata (such as browser type, timestamp, and referring page) for security and uptime protection. When optional Google Analytics 4 measurement is enabled by the site administrator, aggregated usage statistics help us identify popular tools and broken links without collecting sensitive file contents.</p>

        <h2>5. Children's Information</h2>
        <p>SmartHub does not knowingly collect personally identifiable information from children under 13 years of age. If you believe a minor has provided personal contact details directly via email, please contact us for immediate deletion.</p>

        <h2>6. Contact Regarding Privacy</h2>
        <p>If you have any questions about this Privacy Policy, email <a href="mailto:dineshrana24718@gmail.com">dineshrana24718@gmail.com</a> or call <a href="tel:+919328142199">+91 93281 42199</a>.</p>
      </article>`
  });

  // Cookie Policy
  renderStaticShell({
    filename: 'cookie-policy.html',
    activePage: 'cookies',
    title: 'Cookie Policy – SmartHub',
    description: 'Understand how SmartHub uses essential browser storage, preference cookies, and third-party Google AdSense cookies, plus how to manage or disable them.',
    canonicalPath: 'cookie-policy.html',
    breadcrumbLabel: 'Cookie Policy',
    bodyHtml: `
      <article class="tool-workspace seo-content" style="padding:2.25rem; margin-top:0;">
        <h1 class="heading-xl" style="margin-bottom:0.5rem;">Cookie Policy</h1>
        <p style="color:var(--text-muted); font-size:0.875rem; margin-bottom:1.5rem;">Last Updated: December 3, 2026</p>

        <p>This Cookie Policy explains how SmartHub (<strong>smarthub.rk-solutions.co.in</strong>) uses cookies and browser storage technologies when you visit our platform.</p>

        <h2>1. Essential Storage &amp; Preferences</h2>
        <p>We use browser storage keys (such as <code>smarthub-theme</code>, <code>smarthub-lang</code>, <code>smarthub-favorites</code>, and <code>smarthub-recent</code>) strictly to remember your theme, language, favorites, and recently opened tools. Offline caching via our Service Worker stores static HTML, CSS, and JS files to speed up repeat visits.</p>

        <h2>2. Third-Party Advertising Cookies (Google AdSense)</h2>
        <p>Google AdSense may place cookies in your browser to deliver relevant advertisements, measure ad performance, limit repetitive ads, and prevent invalid click activity.</p>

        <h2>3. Managing &amp; Disabling Cookies</h2>
        <p>You can control, block, or delete cookies anytime inside Chrome, Firefox, Safari, or Edge settings. You can also manage personalized advertising preferences via <a href="https://adssettings.google.com" target="_blank" rel="noopener nofollow">Google Ad Settings</a>.</p>

        <h2>4. More Information</h2>
        <p>Please read our <a href="privacy-policy.html">Privacy Policy</a> or reach out via our <a href="contact.html">Contact page</a>.</p>
      </article>`
  });

  // Terms & Conditions
  renderStaticShell({
    filename: 'terms.html',
    activePage: 'terms',
    title: 'Terms and Conditions – SmartHub',
    description: 'Read SmartHub Terms and Conditions covering acceptable usage, intellectual property, free tool access, and limitation of liability.',
    canonicalPath: 'terms.html',
    breadcrumbLabel: 'Terms & Conditions',
    bodyHtml: `
      <article class="tool-workspace seo-content" style="padding:2.25rem; margin-top:0;">
        <h1 class="heading-xl" style="margin-bottom:0.5rem;">Terms &amp; Conditions</h1>
        <p style="color:var(--text-muted); font-size:0.875rem; margin-bottom:1.5rem;">Last Updated: December 3, 2026</p>

        <p>By accessing and using <strong>SmartHub</strong> (<code>https://smarthub.rk-solutions.co.in/</code>), you agree to follow these Terms and Conditions.</p>

        <h2>1. Permitted Use</h2>
        <p>SmartHub provides ${totalTools}+ browser-based tools free of charge for personal, educational, agricultural, and commercial productivity. You agree not to automate abusive scraping, attempt denial-of-service attacks, inject malicious payloads, or generate unlawful content.</p>

        <h2>2. User Responsibility for Inputs &amp; Outputs</h2>
        <p>Because SmartHub tools execute locally in your browser, you remain solely responsible for verifying converted documents, cropped images, mathematical outputs, financial figures, and farmer unit conversions before filing taxes, executing contracts, or making purchases.</p>

        <h2>3. Intellectual Property</h2>
        <p>All SmartHub branding, interface code, custom tool scripts, and site content belong to Dinesh Rana / RK Solutions. Files you create or process with SmartHub remain 100% yours.</p>

        <h2>4. Service Availability &amp; Liability</h2>
        <p>Tools are provided on an "as-is" and "as-available" basis without warranties of uninterrupted uptime or perfection. SmartHub and RK Solutions shall not be liable for indirect or incidental damages arising from tool usage.</p>

        <h2>5. Contact</h2>
        <p>Questions about these terms may be directed to <a href="mailto:dineshrana24718@gmail.com">dineshrana24718@gmail.com</a>.</p>
      </article>`
  });

  // Disclaimer
  renderStaticShell({
    filename: 'disclaimer.html',
    activePage: 'disclaimer',
    title: 'Disclaimer – SmartHub',
    description: 'Official disclaimer for SmartHub online calculators, farmer agriculture tools, PDF/image converters, and AI utilities.',
    canonicalPath: 'disclaimer.html',
    breadcrumbLabel: 'Disclaimer',
    bodyHtml: `
      <article class="tool-workspace seo-content" style="padding:2.25rem; margin-top:0;">
        <h1 class="heading-xl" style="margin-bottom:0.5rem;">Disclaimer</h1>
        <p style="color:var(--text-muted); font-size:0.875rem; margin-bottom:1.5rem;">Last Updated: December 3, 2026</p>

        <h2>1. General Informational &amp; Utility Purpose</h2>
        <p>All ${totalTools}+ calculators, converters, PDF utilities, image editors, AI writing helpers, and agricultural tools on SmartHub are provided for convenience, education, and quick estimation.</p>

        <h2>2. Financial, Tax, Medical &amp; Agricultural Figures</h2>
        <ul>
          <li><strong>Finance &amp; Loans:</strong> GST, EMI, SIP, Income Tax, and KCC interest calculators provide estimates based on standard formulas and user inputs; verify official figures with your bank or Chartered Accountant.</li>
          <li><strong>Farmer &amp; Land Units:</strong> Local land measurements (Bigha, Biswa, Guntha, Acre) vary by Indian state and district. Always cross-check against local revenue records (7/12, Khasra/Khatauni) before property transactions.</li>
          <li><strong>Health Calculators:</strong> BMI, BMR, and calorie tools are educational references and not medical advice.</li>
        </ul>

        <h2>3. Advertisements &amp; External Links</h2>
        <p>SmartHub displays third-party advertisements (Google AdSense) to support free hosting and maintenance. Clicking external links or ads is governed by the privacy and terms policies of those external destinations.</p>
      </article>`
  });

  // 404 Not Found Page
  renderStaticShell({
    filename: '404.html',
    activePage: '',
    title: 'Page Not Found (404) – SmartHub',
    description: `The requested page could not be found on SmartHub. Search our ${totalTools}+ free online tools or return to the homepage.`,
    canonicalPath: '404.html',
    breadcrumbLabel: '404 Not Found',
    robots: 'noindex, follow',
    noAds: true,
    bodyHtml: `
      <div class="tool-workspace" style="text-align:center; padding:3.5rem 1.5rem;">
        <span class="hero-badge" style="margin-bottom:0.75rem;">404 Error</span>
        <h1 class="heading-xl" style="margin-bottom:0.75rem;">Oops! Tool or Page Not Found</h1>
        <p class="lead-text" style="max-width:560px; margin:0 auto 2rem;">The link may have moved or been mistyped. Search all ${totalTools}+ free SmartHub tools below or jump straight to a category.</p>
        <form onsubmit="var q=document.getElementById('nf-q').value.trim(); window.location.href='tools.html'+(q?'?q='+encodeURIComponent(q):''); return false;" style="max-width:480px; margin:0 auto 2rem; display:flex; gap:0.5rem;">
          <input type="text" id="nf-q" class="form-input" placeholder="Search tools (e.g. merge pdf, bigha, resize image)..." style="flex:1;">
          <button type="submit" class="btn btn-primary">Search</button>
        </form>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.75rem;">
          <a href="index.html" class="btn btn-primary">Go to Homepage</a>
          <a href="tools.html" class="btn btn-secondary">Browse All ${totalTools}+ Tools</a>
          <a href="contact.html" class="btn btn-secondary">Report Broken Link</a>
        </div>
      </div>`
  });
}

// 0. Build Lazy JSON Search Index (tools-index.json) + Slim Initial Core JS (tools-core.js)
function buildSearchIndexAndCore() {
  const compactItems = SMARTHUB_TOOLS.map(t => [
    t.id,
    t.name,
    t.category,
    t.categoryName,
    t.desc,
    t.popular ? 1 : 0,
    t.recent ? 1 : 0,
    t.trending ? 1 : 0,
    t.keywords || []
  ]);
  writeFileSafe(path.join(__dirname, 'tools-index.json'), JSON.stringify({ items: compactItems }));

  const coreTools = SMARTHUB_TOOLS.filter(t => t.popular || t.trending).slice(0, 40);
  const coreJs = `/**
 * SmartHub Slim Core Bundle (Auto-generated for fast initial load on tool & info pages)
 * Hydrates full ${SMARTHUB_TOOLS.length}+ tools lazily from tools-index.json on search focus.
 */
var SMARTHUB_CATEGORIES = ${JSON.stringify(SMARTHUB_CATEGORIES)};
var SMARTHUB_TOOLS = ${JSON.stringify(coreTools)};
(function(){
  var loaded = false, loading = false, queue = [];
  window.ensureFullToolsIndex = function(cb) {
    if (typeof cb === 'function') queue.push(cb);
    if (loaded) { while (queue.length) queue.shift()(); return; }
    if (loading) return;
    loading = true;
    var base = window.location.pathname.indexOf('/tools/') >= 0 ? '../' : './';
    fetch(base + 'tools-index.json?v=44').then(function(r){ return r.json(); }).then(function(data){
      var catMap = {};
      SMARTHUB_CATEGORIES.forEach(function(c){ catMap[c.id] = c; });
      var have = {};
      SMARTHUB_TOOLS.forEach(function(t){ have[t.id] = true; });
      (data && data.items || []).forEach(function(row){
        if (have[row[0]]) return;
        have[row[0]] = true;
        var c = catMap[row[2]] || catMap.other;
        SMARTHUB_TOOLS.push({
          id: row[0], name: row[1], category: row[2], categoryName: row[3], desc: row[4],
          popular: !!row[5], recent: !!row[6], trending: !!row[7], keywords: row[8] || [],
          icon: c ? c.icon : ''
        });
      });
      loaded = true; loading = false;
      while (queue.length) { try { queue.shift()(); } catch (e) {} }
    }).catch(function(){ loading = false; while (queue.length) queue.shift()(); });
  };
  if (typeof window !== 'undefined') {
    window.SMARTHUB_CATEGORIES = SMARTHUB_CATEGORIES;
    window.SMARTHUB_TOOLS = SMARTHUB_TOOLS;
  }
})();`;
  writeFileSafe(path.join(__dirname, 'assets', 'js', 'tools-core.js'), coreJs);
}

buildSearchIndexAndCore();
buildStandaloneIndex();
buildStandaloneToolsInRoot();
buildStandaloneToolsDirectory();
buildStandaloneStaticPages();

console.log('Successfully generated 100% self-contained SmartHub website!');
