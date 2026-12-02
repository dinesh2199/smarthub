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

// Google AdSense Publisher Script
const adsenseScript = `
  <!-- Google AdSense Verification & Auto-Ads -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9002868917288395" crossorigin="anonymous"></script>
`;

const {
  SMARTHUB_CATEGORIES,
  SMARTHUB_TOOLS,
  getAdSlot,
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
  ...require('./tools-pack-creative-qr.js')
};

// Standalone Header
function getStandaloneHeader(activePage = '') {
  return `
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="brand-logo" aria-label="SmartHub Home">
        ${logoSvg}
      </a>
      
      <nav class="nav-menu" aria-label="Main Navigation">
        <a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a>
        <a href="tools.html" class="nav-link ${activePage === 'tools' ? 'active' : ''}">All Tools</a>
        
        <div class="nav-dropdown">
          <a href="#" class="nav-link" aria-haspopup="true">Categories ▾</a>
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
          <a href="index.html" class="brand-logo">
            ${logoSvg}
          </a>
          <p>Everything You Need, All in One Smart Place. 100% free, browser-processed, privacy-first online tools for everyone.</p>
          <div class="social-links">
            <a href="#" class="social-btn" aria-label="Twitter"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg></a>
            <a href="#" class="social-btn" aria-label="GitHub"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg></a>
            <a href="#" class="social-btn" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
          </div>
          <div style="margin-top:0.875rem; font-size:0.85rem; color:var(--text-muted); display:flex; flex-direction:column; gap:0.35rem;">
            <div>📞 <a href="tel:+919328142199" style="color:var(--text-main); font-weight:600; text-decoration:none;">+91 93281 42199</a></div>
            <div>✉️ <a href="mailto:dineshrana24718@gmail.com" style="color:var(--text-main); font-weight:600; text-decoration:none;">dineshrana24718@gmail.com</a></div>
          </div>
        </div>

        <div class="footer-col">
          <h4>Tool Categories</h4>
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
          <h4>Popular Tools</h4>
          <ul class="footer-links">
            <li><a href="photo-editor.html">Photo Editor Studio</a></li>
            <li><a href="tractor-calculator.html">Tractor Calculator</a></li>
            <li><a href="bigha-calculator.html">Bigha Calculator</a></li>
            <li><a href="ai-email-writer.html">AI Email Writer</a></li>
            <li><a href="background-remover.html">Background Remover</a></li>
            <li><a href="pdf-to-word.html">PDF to Word</a></li>
            <li><a href="image-compressor.html">Image Compressor</a></li>
            <li><a href="merge-pdf.html">Merge PDF</a></li>
            <li><a href="gst-calculator.html">GST Calculator</a></li>
            <li><a href="qr-code-generator.html">QR Code Generator</a></li>
            <li><a href="invoice-generator.html">Invoice Generator</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Company &amp; Legal</h4>
          <ul class="footer-links">
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact Support</a></li>
            <li><a href="tel:+919328142199">📞 +91 93281 42199</a></li>
            <li><a href="mailto:dineshrana24718@gmail.com">✉️ Email Support</a></li>
            <li><a href="privacy-policy.html">Privacy Policy</a></li>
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
    <button type="button" onclick="document.getElementById('sticky-bottom-ad').style.display='none'" style="position:absolute; right:10px; top:2px; background:none; border:none; color:var(--text-muted); font-size:14px; cursor:pointer;" title="Close Ad">✕</button>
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
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>SmartHub – Free Online Photo Editor &amp; ${SMARTHUB_TOOLS.length}+ All-in-One Online Tools</title>
  <meta name="description" content="SmartHub is your all-in-one suite of ${SMARTHUB_TOOLS.length}+ free, fast, and secure online tools including Canva-style Online Photo Editor (Filters, Brightness, Blur Fixer, HD/4K/8K/16K), Social Media Tools, PDF tools, AI writers, calculators, farmer tools, and QR generators. 100% browser-based &amp; private.">
  <meta name="keywords" content="SmartHub, online photo editor, free photo editing, photo filter, blur photo to 4k 16k hd, pdf tools, tractor calculator, bigha calculator, free online tools">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="google-site-verification" content="RYXJeHleoSMyDozdh5z_qn0YtYYmNTCldHPcvba_464" />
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
  
  <link rel="stylesheet" href="assets/css/style.css?v=18">
  <link rel="stylesheet" href="assets/css/tools.css?v=18">
  ${adsenseScript}
</head>
<body>
  ${getStandaloneHeader('home')}

  <!-- Hero Section -->
  <section class="hero-section">
    <div class="container">
      <div class="hero-badge">
        <span>🚀 100% Free &amp; Private Browser Processing</span>
      </div>

      <h1 class="heading-xl hero-title">
        All Your Online Tools in <span class="text-gradient">One Smart Place</span>
      </h1>
      
      <p class="lead-text hero-subtitle">
        Free, Fast &amp; Easy Online Tools for Everyone. Transform images, convert PDFs, run financial calculations, generate QR codes, and format code—all right inside your browser.
      </p>

      <!-- Instant Functional Search Bar -->
      <div class="search-container">
        <div class="search-box-wrapper">
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" class="search-input" id="global-search-input" placeholder="Search any tool... (Press '/' or 'Ctrl+K' to focus)" autocomplete="off">
            <button class="search-clear" id="search-clear" title="Clear Search">✕</button>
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
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('gst')">📊 GST Calculator</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('invoice')">🧾 Invoice Bill</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('age')">🎂 Age Calculator</button>
          <button type="button" class="quick-tag" onclick="applySearchSuggestion('wifi qr')">📱 WiFi QR</button>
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
            <input type="email" class="newsletter-input" placeholder="Enter your email address..." required>
            <button type="submit" class="newsletter-btn">Subscribe Free</button>
          </form>
          <span class="newsletter-privacy">🔒 100% Privacy. Unsubscribe anytime with 1-click.</span>
        </div>
      </div>
    </div>
  </section>

  ${getStandaloneFooter()}

  <script src="assets/js/tools-data.js?v=18"></script>
  <script src="assets/js/main.js?v=18"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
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
      }
      renderRecentChips();

      // Render Trending Tools
      const trendingGrid = document.getElementById('trending-tools-grid');
      if (trendingGrid && typeof SMARTHUB_TOOLS !== 'undefined') {
        const trending = SMARTHUB_TOOLS.filter(t => t.trending).slice(0, 8);
        trendingGrid.innerHTML = trending.map(tool => renderToolCard(tool, '🔥 Trending', 'badge-warning')).join('');
      }

      // Render Popular Tools
      const popularGrid = document.getElementById('popular-tools-grid');
      if (popularGrid && typeof SMARTHUB_TOOLS !== 'undefined') {
        const popular = SMARTHUB_TOOLS.filter(t => t.popular).slice(0, 8);
        popularGrid.innerHTML = popular.map(tool => renderToolCard(tool)).join('');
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
        recentGrid.innerHTML = recent.map(tool => renderToolCard(tool, '✨ New', 'badge-success')).join('');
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
<head>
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
  
  <link rel="stylesheet" href="assets/css/style.css?v=18">
  <link rel="stylesheet" href="assets/css/tools.css?v=18">
  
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
            ${relatedList.map(t => `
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
              `).join('')}
          </div>
        </div>
      </section>

      <div style="margin-top:3.5rem;">
        <div class="newsletter-card">
          <div class="newsletter-content">
            <h2>Never Miss a New Smart Tool</h2>
            <p>Subscribe to our newsletter for weekly updates, new tool releases, and productivity tips. Free forever, no spam.</p>
            <form class="newsletter-form">
              <input type="email" class="newsletter-input" placeholder="Enter your email address..." required>
              <button type="submit" class="newsletter-btn">Subscribe Free</button>
            </form>
            <span class="newsletter-privacy">🔒 100% Privacy. Unsubscribe anytime with 1-click.</span>
          </div>
        </div>
      </div>
    </div>
  </main>

  ${getStandaloneFooter()}

  <script src="assets/js/tools-data.js?v=18"></script>
  <script src="assets/js/main.js?v=18"></script>
  <script>
    ${typeof def.renderScript === 'function' ? def.renderScript() : (def.script || '')}
    document.addEventListener('DOMContentLoaded', () => {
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
<head>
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
  
  <link rel="stylesheet" href="assets/css/style.css?v=18">
  <link rel="stylesheet" href="assets/css/tools.css?v=18">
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

        <div class="search-box" style="margin-top:1.5rem;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" class="search-input" id="directory-search" placeholder="Filter tools by name, description, or keywords..." autocomplete="off">
          <button class="search-clear" id="directory-clear" title="Clear">✕</button>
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
        ${SMARTHUB_CATEGORIES.map(cat => {
          const count = SMARTHUB_TOOLS.filter(t => t.category === cat.id).length;
          return `<button class="btn btn-sm btn-secondary cat-filter-btn" data-cat="${cat.id}">${cat.name} (${count})</button>`;
        }).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem; border-bottom:1px solid var(--border-color); padding-bottom:0.75rem;">
        <span style="font-size:0.9375rem; font-weight:600; color:var(--text-muted);" id="showing-count">Showing ${SMARTHUB_TOOLS.length} of ${SMARTHUB_TOOLS.length} Tools</span>
      </div>

      <div class="tools-grid" id="directory-tools-grid"></div>
      <div id="load-more-wrap" style="text-align:center; margin-top:2rem; display:none;">
        <button type="button" class="btn btn-primary" id="btn-load-more">Load More Tools</button>
      </div>

      <div id="no-results-state" style="display:none; text-align:center; padding:4rem 1rem;">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto 1rem; color:var(--text-light);"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
        <h3 style="font-size:1.25rem; font-weight:700; margin-bottom:0.5rem;">No matching tools found</h3>
        <p style="color:var(--text-muted); margin-bottom:1.5rem;">Try modifying your search or picking a different category.</p>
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

  <script src="assets/js/tools-data.js?v=18"></script>
  <script src="assets/js/main.js?v=18"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const searchInput = document.getElementById('directory-search');
      const searchClear = document.getElementById('directory-clear');
      const grid = document.getElementById('directory-tools-grid');
      const loadMoreWrap = document.getElementById('load-more-wrap');
      const loadMoreBtn = document.getElementById('btn-load-more');
      const noResults = document.getElementById('no-results-state');
      const countEl = document.getElementById('showing-count');
      const filterBtns = document.querySelectorAll('.cat-filter-btn');
      const resetBtn = document.getElementById('btn-reset-filters');

      let currentCategory = 'all';
      let visibleLimit = 60;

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
        searchClear.style.display = searchInput.value.length ? 'block' : 'none';
        visibleLimit = 60;
        renderFilteredTools();
      });

      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.style.display = 'none';
        visibleLimit = 60;
        renderFilteredTools();
        searchInput.focus();
      });

      resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.style.display = 'none';
        currentCategory = 'all';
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

      function renderFilteredTools() {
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

        const filtered = SMARTHUB_TOOLS.filter(t => {
          let matchesCat = false;
          if (currentCategory === 'all') {
            matchesCat = true;
          } else if (currentCategory === 'favorites') {
            const favs = typeof getFavorites === 'function' ? getFavorites() : [];
            matchesCat = favs.includes(t.id);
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

        grid.innerHTML = slice.map(tool => {
          const isFav = typeof isFavorite === 'function' && isFavorite(tool.id);
          return \`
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
        }).join('');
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

buildStandaloneIndex();
buildStandaloneToolsInRoot();
buildStandaloneToolsDirectory();

console.log('Successfully generated 100% self-contained SmartHub website!');
