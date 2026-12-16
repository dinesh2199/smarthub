/**
 * Node.js Generator Script for SmartHub's 39 Functional Tool Pages
 * Run: node generate-all-tools.js
 */

const fs = require('fs');
const path = require('path');

// Include tools registry
const { SMARTHUB_CATEGORIES, SMARTHUB_TOOLS } = require('./assets/js/tools-data.js');

const toolsDir = path.join(__dirname, 'tools');
if (!fs.existsSync(toolsDir)) {
  fs.mkdirSync(toolsDir, { recursive: true });
}

// Helper to escape HTML strings
function esc(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag] || tag));
}

// Generate shared header HTML
function getHeader(activePage = '') {
  return `
  <!-- Site Header -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="../index.html" class="brand-logo" aria-label="SmartHub Home">
        <img src="../assets/images/logo.svg" alt="SmartHub Logo" width="170" height="36">
      </a>
      
      <nav class="nav-menu" aria-label="Main Navigation">
        <a href="../index.html" class="nav-link">Home</a>
        <a href="../tools.html" class="nav-link active">All Tools</a>
        
        <div class="nav-dropdown">
          <a href="#" class="nav-link" aria-haspopup="true">Categories ▾</a>
          <div class="dropdown-menu">
            ${SMARTHUB_CATEGORIES.map(cat => `
              <a href="../tools.html?category=${cat.id}" class="dropdown-item">
                ${cat.icon}
                <span>${cat.name}</span>
              </a>
            `).join('')}
          </div>
        </div>

        <a href="../about.html" class="nav-link">About Us</a>
        <a href="../contact.html" class="nav-link">Contact</a>
        <button type="button" class="nav-link" onclick="if(window.updateAppNow)window.updateAppNow();" style="background:none; border:none; text-align:left; cursor:pointer; font:inherit; color:var(--primary); font-weight:600; display:flex; align-items:center; gap:0.4rem; padding:0.5rem 0;">
          🔄 <span>Update App (रिफ्रेश)</span>
        </button>
      </nav>

      <div class="header-actions">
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

// Generate shared footer HTML
function getFooter() {
  return `
  <!-- Site Footer -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="../index.html" class="brand-logo">
            <img src="../assets/images/logo.svg" alt="SmartHub Logo" width="160" height="34">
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
            <li><a href="../tools.html?category=image">Image Tools</a></li>
            <li><a href="../tools.html?category=pdf">PDF Tools</a></li>
            <li><a href="../tools.html?category=calculators">Calculators</a></li>
            <li><a href="../tools.html?category=qr">QR Code Tools</a></li>
            <li><a href="../tools.html?category=text">Text Tools</a></li>
            <li><a href="../tools.html?category=developer">Developer Tools</a></li>
            <li><a href="../tools.html?category=converters">Unit Converters</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Popular Tools</h4>
          <ul class="footer-links">
            <li><a href="image-compressor.html">Image Compressor</a></li>
            <li><a href="merge-pdf.html">Merge PDF</a></li>
            <li><a href="age-calculator.html">Age Calculator</a></li>
            <li><a href="emi-calculator.html">EMI Calculator</a></li>
            <li><a href="qr-code-generator.html">QR Code Generator</a></li>
            <li><a href="json-formatter.html">JSON Formatter</a></li>
            <li><a href="word-counter.html">Word Counter</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Company &amp; Legal</h4>
          <ul class="footer-links">
            <li><a href="../about.html">About Us</a></li>
            <li><a href="../contact.html">Contact Support</a></li>
            <li><a href="tel:+919328142199">📞 +91 93281 42199</a></li>
            <li><a href="mailto:dineshrana24718@gmail.com">✉️ Email Support</a></li>
            <li><a href="../privacy-policy.html">Privacy Policy</a></li>
            <li><a href="../terms.html">Terms &amp; Conditions</a></li>
            <li><a href="../disclaimer.html">Disclaimer</a></li>
            <li><a href="../sitemap.xml">Sitemap</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 SmartHub. All rights reserved. Processed safely in your browser.</p>
        <p>Built with ❤️ for speed, simplicity, and privacy.</p>
      </div>
    </div>
  </footer>`;
}

// Generate Top and Bottom Ad Slots
function getAdSlot(type = 'leaderboard') {
  return `
  <!-- SmartHub_Display_Ad -->
  <div class="ad-slot-wrapper">
    <span class="ad-label">Advertisement</span>
    <div class="ad-slot ${type === 'leaderboard' ? 'ad-slot-leaderboard' : 'ad-slot-responsive'}">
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
  </div>`;
}

// Generate In-Feed Ad Slot (Fluid Native Ad inside content feeds)
function getInFeedAdSlot(withScript = true) {
  return `
          <!-- SmartHub_InFeed_Ad -->
          <div class="ad-infeed-item" aria-label="Advertisement">
            <span class="ad-label">Advertisement</span>
            <ins class="adsbygoogle"
                 style="display:block"
                 data-ad-format="fluid"
                 data-ad-layout-key="-fw-23-2-9m+sw"
                 data-ad-client="ca-pub-9002868917288395"
                 data-ad-slot="3690051618"></ins>${withScript ? `
            <script>
                 (adsbygoogle = window.adsbygoogle || []).push({});
            </script>` : ''}
          </div>`;
}

// Generate Related Tools Cards
function getRelatedTools(currentTool) {
  const related = SMARTHUB_TOOLS
    .filter(t => t.category === currentTool.category && t.id !== currentTool.id)
    .slice(0, 3);

  if (related.length === 0) return '';

  return `
  <section class="section" style="padding-top:2rem;">
    <div class="container">
      <div class="section-header" style="margin-bottom:1.5rem;">
        <div class="section-title-group">
          <h3 class="heading-md">Related ${currentTool.categoryName}</h3>
          <p>Explore other fast and private tools in this category</p>
        </div>
      </div>
      <div class="tools-grid">
        ${related.map(t => `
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
  </section>`;
}

function getCategoryFAQs(tool) {
  if (tool.id === 'invoice-generator') {
    return [
      { q: `Is this invoice generator free for commercial business use?`, a: `Yes, 100% free with no watermarks, subscriptions, or hidden charges. Freelancers, shopkeepers, and agencies can generate unlimited professional invoices.` },
      { q: `Can I add GST / Tax and discounts to the invoice?`, a: `Yes! You can specify 0%, 5%, 12%, 18%, or 28% GST per item line, and add flat or percentage discounts with automatic tax breakdown.` },
      { q: `How do I download the invoice as a PDF?`, a: `Click the 'Print / Save as PDF' button at the top. In your browser's print dialog, select 'Save as PDF' to instantly save a clean, professional PDF.` },
      { q: `Are my client and billing details stored on your server?`, a: `No. All invoice details remain strictly inside your browser. No client information or financial data is ever stored or transmitted to external servers.` }
    ];
  }
  if (tool.id === 'gst-calculator') {
    return [
      { q: `What are the current GST tax slabs in India?`, a: `India currently levies GST under 5 major slabs: 0% (Nil / Exempt for basic food & grains), 5% (Essentials & transport), 12% (Standard goods/processed food), 18% (Most services & capital goods), and 28% (Luxury items, cars & aerated drinks).` },
      { q: `What is the difference between CGST, SGST, and IGST?`, a: `CGST (Central GST) and SGST (State GST) apply to intra-state sales within the same state (split 50:50). IGST (Integrated GST) applies to inter-state sales and imports, collected directly by the Central Government.` },
      { q: `How does GST Inclusive vs Exclusive calculation work?`, a: `GST Exclusive means GST is added on top of the base amount: Total = Base + (Base × Rate%). GST Inclusive means the entered price already includes tax: Base = Total / (1 + Rate%), and GST = Total - Base.` },
      { q: `Can I copy or print the GST calculation summary?`, a: `Yes, click the 'Copy Calculation Summary' button to copy the breakdown or use browser print to save a record.` }
    ];
  }
  if (tool.id === 'photo-editor') {
    return [
      { q: `What features are included in SmartHub Photo Editor Studio?`, a: `Everything in one place: 20+ Canva-style photo filters, Auto Enhance, Brightness, Contrast, Exposure, Highlights, Shadows, Warmth, Vibrance, Saturation, HD / 4K / 8K / 16K Upscaler, Fix Blurry Photo (De-Blur & Denoise), Crop with aspect ratios, Rotate, Flip, Resize, Text Overlays, Stickers, Drawing Brush, Frames, Before/After comparison, Undo/Redo, and 100% Full Quality PNG/JPG/WebP export.` },
      { q: `Do I need to install Canva or Photoshop to edit my photos?`, a: `No! SmartHub Photo Editor Studio runs 100% free inside your browser on Android, iPhone, and desktop with zero login, zero watermarks, and zero downloads required.` },
      { q: `Are my photos uploaded to any server during editing?`, a: `Never. All filters, adjustments, crops, and exports are processed locally on your device using HTML5 Canvas.` },
      { q: `Can I compare the original and edited photo before downloading?`, a: `Yes! Click the Compare button in the top bar and drag the split slider across your photo to see Before and After side by side.` }
    ];
  }
  if (tool.id === 'image-resizer') {
    return [
      { q: `What are the standard dimensions for an Indian Passport photo?`, a: `Indian passport photos require 3.5 cm × 4.5 cm (approximately 350 × 450 pixels or 413 × 531 pixels at 300 DPI) with white background.` },
      { q: `What dimensions should I use for Instagram and YouTube?`, a: `Use 1080 × 1080 px for standard square Instagram posts, 1080 × 1920 px for Stories/Reels, and 1280 × 720 px for YouTube video thumbnails.` },
      { q: `Does resizing reduce image sharpness or quality?`, a: `SmartHub uses high-performance HTML5 Canvas bicubic interpolation to maintain clean, crisp edges when scaling down or adjusting dimensions.` },
      { q: `Can I convert the format while resizing?`, a: `Yes! You can choose to export your resized picture as JPG, lossless PNG, or modern lightweight WEBP.` }
    ];
  }
  if (tool.id === 'tractor-calculator') {
    return [
      { q: `How does the Tractor Work & Rent Calculator compute charges?`, a: `You can calculate charges either By Time (hours and minutes worked multiplied by the hourly rate) or By Land Area (total Bigha or Acre multiplied by the rate per unit and number of ploughing passings).` },
      { q: `Can I calculate tractor diesel consumption and owner net profit?`, a: `Yes! Simply enter the liters of diesel consumed and diesel price per liter (and optional driver wages). The tool automatically deducts expenses to show the tractor owner's net profit and real operational cost.` },
      { q: `Can I share the tractor bill slip on WhatsApp with the farmer?`, a: `Yes! Click the 'Share Bill Slip on WhatsApp' button to instantly open WhatsApp with a formatted invoice slip containing farmer name, work type, hours/bigha, advance paid, and remaining balance due.` },
      { q: `Does this calculator support different implements like Rotavator and Harrow?`, a: `Yes, you can choose Rotavator, Plough/Hal, Cultivator, Disc Harrow, Seed Drill, Laser Leveller, Harvester, or Trolley haulage.` }
    ];
  }
  if (tool.id === 'tractor-hisab-khata') {
    return [
      { q: `How does the Tractor Owner Sign-In & Data Save system work?`, a: `Create a free Tractor Owner profile with your Name, Farm/Brand name, Mobile number, 4-digit PIN, and profile photo. All farmers, work entries, payments, and notes are automatically saved in your browser per account with one-click JSON backup & restore.` },
      { q: `Can I generate a PDF statement like VADI / ટ્રેક્ટર હિસાબ?`, a: `Yes! Filter by Year (e.g. 2026-27), Farmer, or Status (All / Pending / Paid) and click Print / Download PDF to export a clean green-and-peach statement showing owner photo, received amount, pending balance, work notes, and totals.` },
      { q: `Does Tractor Hisab Khata support Gujarati, Hindi, and English?`, a: `Yes! Switch anytime between ગુજરાતી (Gujarati), हिन्दी (Hindi), and English. Both the ledger interface and printed PDF report automatically update to your chosen language.` },
      { q: `How do I record partial or full payments from a farmer later?`, a: `Click the Jama / Payment button on any pending entry row to add cash received or settle the remaining balance in one click. The entry status automatically updates from Pending (બાકી) to Paid (પૂર્ણ ચૂકવેલ).` }
    ];
  }
  if (tool.id === 'bigha-calculator') {
    return [
      { q: `How many Square Feet are there in one Bigha?`, a: `The size of a Bigha varies by state: In Gujarat, 1 Bigha = 16 Guntha = 17,424 sq ft (1 Acre = 2.5 Bigha). In Rajasthan and UP (Pucca Bigha), 1 Bigha = 27,225 sq ft (20 Biswa = 0.625 Acre). In UP/MP (Kaccha Bigha), 1 Bigha = 9,075 sq ft. In Bihar & Bengal, 1 Bigha = 14,400 sq ft.` },
      { q: `How do I calculate irregular 4-sided field area (चार भुजाओं वाला खेत)?`, a: `Switch to the 'Field Area Calculator' tab, select 'Irregular 4 Sides', and enter the 4 boundary measurements (North, South, East, West). The tool calculates the exact area using the Indian Patwari average method ((L1+L2)/2) × ((W1+W2)/2).` },
      { q: `How many Bighas are in 1 Acre and 1 Hectare?`, a: `In Gujarat, 1 Acre = 2.5 Bigha and 1 Hectare = 6.178 Bigha. In UP/Rajasthan (Pucca), 1 Acre = 1.6 Bigha and 1 Hectare = 3.95 Bigha. In Kaccha Bigha areas, 1 Acre = 4.8 Bigha.` },
      { q: `Can I measure land in Gaj (Square Yards) and Guntha?`, a: `Yes! The tool supports bidirectional instant conversion across Bigha, Acre, Hectare, Guntha (1,089 sq ft), Biswa/Katha, Gaj (9 sq ft), Square Feet, and Square Meters.` }
    ];
  }
  if (tool.id === 'ten-year-challenge') {
    return [
      { q: `How do I make a Ten Year Challenge (10 Year Challenge) photo collage online?`, a: `Upload your 'Then' photo (e.g., 2016) on the left and your 'Now' photo (2026) on the right, customize the year labels if needed, and click Download 10-Year Collage PNG — 100% free with no watermark.` },
      { q: `Is Ten Year Challenge free and without login or app download?`, a: `Yes! SmartHub's Ten Year Challenge maker works directly in your browser on Android, iPhone, and desktop with zero signup, zero watermarks, and unlimited downloads.` },
      { q: `Are my Ten Year Challenge photos uploaded to any server?`, a: `Never. Both photos are combined locally on HTML5 Canvas inside your device's browser memory, keeping your personal pictures 100% private.` },
      { q: `Can I change the years (like 2014 vs 2024 or 2016 vs 2026)?`, a: `Yes, you can edit both the left and right year labels to any custom years or captions before downloading your HD PNG collage.` }
    ];
  }
  if (tool.id === 'disposable-camera') {
    return [
      { q: `How does the online Disposable Camera filter work?`, a: `Upload any photo and SmartHub applies authentic 35mm Kodak/Fuji disposable camera color grading, warm sepia-film tones, soft vignette, and realistic orange light leaks right in your browser.` },
      { q: `Is this Disposable Camera online tool free with no watermark?`, a: `Yes, 100% free forever with zero watermarks, no app installation, and no signup required.` },
      { q: `Can I adjust the film grain and light leak intensity?`, a: `Yes! Use the Film & Light Leak Intensity slider (10% to 100%) with live preview to dial in subtle warmth or strong retro disposable film character.` },
      { q: `Are my photos stored on any server when using Disposable Camera?`, a: `No. Every pixel is rendered locally on your device using HTML5 Canvas — your photos never leave your phone or computer.` }
    ];
  }
  if (tool.id === 'pdf-to-excel') {
    return [
      { q: `How does SmartHub PDF to Excel extract tables without uploading my file?`, a: `SmartHub uses Mozilla PDF.js and SheetJS right inside your browser to read text coordinates (X and Y positions) on every PDF page, align columns automatically, and generate a genuine Microsoft Excel (.xlsx) or CSV file locally on your device.` },
      { q: `Can I convert multi-page PDF bank statements or invoices into Excel?`, a: `Yes! You can combine all pages into a single continuous Excel sheet or export each PDF page as a separate Excel worksheet tab, and optionally specify page ranges (like 1-5, 8).` },
      { q: `Will numbers and currency amounts work in Excel formulas like SUM()?`, a: `Yes! With "Auto-detect numbers & amounts" enabled, numeric values and comma-formatted figures are stored as real Excel numbers instead of plain text, while preserving IDs with leading zeros.` },
      { q: `What if my PDF is a scanned photo instead of selectable text?`, a: `Scanned image-only PDFs do not contain selectable text coordinates. For scanned documents, use our PDF to JPG or Document Scanner tools first.` }
    ];
  }
  if (tool.id === 'excel-to-pdf') {
    return [
      { q: `Which Excel and spreadsheet formats are supported by Excel to PDF?`, a: `You can upload .xlsx (modern Excel), .xls (legacy Excel), .csv, .tsv, and .ods spreadsheets, or even paste table rows directly from Excel or Google Sheets.` },
      { q: `Does Excel to PDF support multi-sheet workbooks and wide tables?`, a: `Yes! Choose "All Sheets in Workbook" or "Active Sheet Only", switch between Auto-Fit, Landscape, or Portrait orientation, pick A4/Letter/Legal/A3 paper size, and repeat header rows automatically on every page.` },
      { q: `Does Excel to PDF work with Hindi, Gujarati, and ₹ Rupee symbols?`, a: `Yes! SmartHub's Auto rendering engine detects Unicode characters such as Hindi (हिन्दी), Gujarati (ગુજરાતી), and ₹ symbols and renders them cleanly without broken font boxes.` },
      { q: `Are my financial spreadsheets or company data uploaded to any server?`, a: `Never. Sheet parsing and PDF generation run 100% client-side in your browser memory—no files leave your phone or computer.` }
    ];
  }
  const cat = tool.category || '';
  if (cat === 'ai') {
    return [
      { q: `Does ${tool.name} require an API key or subscription?`, a: `No! SmartHub's ${tool.name} runs 100% free right in your browser with zero subscription fees, no credit card, and no API keys required.` },
      { q: `Is my generated content private and secure?`, a: `Yes, completely private. None of your entered prompts, essays, emails, or personal details are sent to external cloud servers or used for model training.` },
      { q: `Can I copy and use the generated content commercially?`, a: `Yes! You have 100% ownership of all emails, articles, summaries, and resumes you generate with SmartHub for personal and commercial use.` },
      { q: `Can I use ${tool.name} on my mobile phone?`, a: `Yes, the interface is fully responsive and touch-optimized for Android smartphones, iPhones, iPads, and tablets.` }
    ];
  } else if (cat === 'image') {
    return [
      { q: `Does using ${tool.name} reduce visible picture quality?`, a: `No. SmartHub uses high-performance HTML5 Canvas and bicubic scaling algorithms to preserve crisp details and sharp colors while optimizing file size efficiently.` },
      { q: `What image formats are supported?`, a: `This tool supports all popular modern formats including JPG, JPEG, PNG, and WEBP.` },
      { q: `Are my private photos uploaded to a cloud server?`, a: `Never. All image processing takes place directly inside your device's browser memory. Your personal photos never touch an external server.` },
      { q: `Can I use ${tool.name} on my Android phone or iPhone?`, a: `Yes! The tool is 100% mobile-friendly with responsive touch controls, working smoothly across all smartphone browsers.` }
    ];
  } else if (cat === 'pdf') {
    return [
      { q: `Is it safe to process confidential documents with ${tool.name}?`, a: `Yes, completely safe. All PDF parsing, merging, splitting, and rendering happens client-side using WebAssembly and PDF-Lib. Your documents remain strictly on your device.` },
      { q: `Is there any page limit or file size restriction?`, a: `SmartHub does not impose artificial limits. You can process documents of any reasonable size supported by your browser's memory.` },
      { q: `Does this PDF tool require installing software or plugins?`, a: `No installation, extensions, or Adobe Acrobat licenses are needed. Everything runs instantly inside your web browser.` },
      { q: `Can I download the processed PDF immediately?`, a: `Yes, as soon as processing completes, click the Download button to save the ready PDF directly to your device storage.` }
    ];
  } else if (cat === 'calculators') {
    return [
      { q: `How accurate are the results of ${tool.name}?`, a: `SmartHub uses standard financial and mathematical banking formulas to deliver exact, precision-verified calculations.` },
      { q: `Can I use this for official financial or educational planning?`, a: `Yes, the formulas adhere to standard international calculation guidelines suitable for loans, tax computations, and everyday estimates.` },
      { q: `Do I need to sign in or save my financial details?`, a: `No login or registration is required. None of your entered numbers or personal figures are stored or transmitted.` },
      { q: `Does the calculator work smoothly on mobile screens?`, a: `Yes, all inputs and interactive sliders are optimized for mobile touchscreens with instant real-time computation.` }
    ];
  } else if (cat === 'qr') {
    return [
      { q: `Do QR codes generated by ${tool.name} ever expire?`, a: `No, standard static QR codes generated here never expire. They directly encode your destination text or URL permanently.` },
      { q: `Can I use the generated QR code for commercial printing?`, a: `Yes! You can download high-resolution QR images ready for print on business cards, menus, posters, and merchandise.` },
      { q: `Is there a scan limit for these QR codes?`, a: `There are zero scan limits. Anyone can scan your QR code unlimited times with any standard smartphone camera.` },
      { q: `Are these QR codes free for commercial use?`, a: `Yes, 100% free with no watermarks, licenses, or recurring fees.` }
    ];
  } else if (cat === 'agriculture') {
    return [
      { q: `Is ${tool.name} free for Indian farmers and tractor owners?`, a: `Yes, 100% free with no subscription, no app installation, and no login required. You can use it unlimited times on your mobile phone.` },
      { q: `Does this calculator support regional land units like Bigha and Guntha?`, a: `Yes! It supports Gujarat, Rajasthan, UP, MP, Punjab, Haryana, and Bihar regional standards for Bigha, Biswa, Katha, Guntha, Acre, and Hectare.` },
      { q: `Can I share calculation receipts with other farmers on WhatsApp?`, a: `Yes! All results and bill slips have one-click WhatsApp sharing buttons formatted with full details and payment status.` },
      { q: `Can I use this tool offline in the field?`, a: `Yes! SmartHub works as a Progressive Web App (PWA) and executes all calculations directly on your phone's browser with zero internet data required after initial page load.` }
    ];
  } else if (cat === 'text') {
    return [
      { q: `Is my text copied or stored on any server?`, a: `No. All text processing and manipulation occurs strictly within your browser's local sandbox memory.` },
      { q: `Can I process long articles or essays?`, a: `Yes, you can paste or type lengthy documents, essays, code snippets, or articles with instant real-time output.` },
      { q: `Does ${tool.name} support one-click copy?`, a: `Yes! Click the 'Copy Result' button to instantly copy your output directly to your device clipboard.` },
      { q: `Does this tool work on mobile devices?`, a: `Yes, the layout adjusts automatically to mobile screens with touch-friendly action buttons.` }
    ];
  } else if (cat === 'developer') {
    return [
      { q: `Is ${tool.name} safe for production API keys, JSON, and code?`, a: `Yes! ${tool.name} executes 100% locally inside your browser sandbox. No code, tokens, or payloads are ever uploaded or logged on any external server.` },
      { q: `How fast does SmartHub's ${tool.name} run?`, a: `Results compute instantaneously in milliseconds on client-side JavaScript and WebCrypto APIs with zero network round-trips.` },
      { q: `Can I copy formatted output or use ${tool.name} on mobile?`, a: `Yes! Click Copy Output to copy clean output straight to your clipboard on desktop, Android, or iOS browsers.` },
      { q: `Is ${tool.name} completely free with no login?`, a: `Yes, 100% free forever with unlimited usage and no account signup required.` }
    ];
  } else if (cat === 'converters') {
    return [
      { q: `How accurate is SmartHub's ${tool.name}?`, a: `${tool.name} uses exact NIST/SI international conversion constants and high-precision arithmetic (up to 8 decimal places) plus instant bidirectional calculation.` },
      { q: `Can I swap conversion direction inside ${tool.name}?`, a: `Yes! Click Swap Direction or type directly into either input box to convert both ways instantly.` },
      { q: `Does ${tool.name} work offline on smartphones?`, a: `Yes! Once loaded, ${tool.name} runs purely in your browser with instant zero-latency formulas on iPhone, Android, and desktop.` },
      { q: `Is ${tool.name} free to use unlimited times?`, a: `Yes, 100% free with zero ads-wall limits, no registration, and full quick-reference conversion tables.` }
    ];
  } else if (cat === 'social') {
    return [
      { q: `Is ${tool.name} free and watermark-free?`, a: `Yes, 100% free with zero watermarks, zero login required, and unlimited HD PNG downloads.` },
      { q: `Are my uploaded avatars, photos, or chats saved on your server?`, a: `Never. Everything in ${tool.name} is rendered privately on HTML5 Canvas inside your own browser.` },
      { q: `Can I customize names, handles, dark mode, and metrics?`, a: `Yes! You can edit display names, usernames, message bubbles, themes, and upload custom images before downloading.` },
      { q: `Does ${tool.name} work on Android, iPhone, and desktop?`, a: `Yes, the entire workspace and export button work smoothly on both mobile and desktop browsers.` }
    ];
  } else {
    return [
      { q: `Is ${tool.name} completely free to use?`, a: `Yes, 100%! SmartHub's ${tool.name} is completely free with no registration, no watermarks, and no usage limitations.` },
      { q: `Are my data and parameters private and secure?`, a: `Absolutely. SmartHub processes your data locally right inside your web browser using modern client-side APIs. Your files never get uploaded to external servers, guaranteeing total privacy.` },
      { q: `Does this tool work on mobile devices?`, a: `Yes! ${tool.name} is fully responsive and optimized to run seamlessly on iPhones, Android smartphones, tablets, and desktop computers.` },
      { q: `Do I need to install any software or extensions?`, a: `No installation required. You only need a standard modern web browser like Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari.` }
    ];
  }
}

// Function to generate tool-specific steps
function getToolSpecificSteps(tool) {
  const customToolSteps = {
    'tractor-calculator': [
      { title: "Select Calculation Mode & Unit", desc: "Choose between Hourly Billing (hours & minutes worked) or Land Area (Bigha / Acre) depending on how you charge your tractor work." },
      { title: "Configure Rates, Implements & Fuel", desc: "Select the implement (Rotavator, Plough, Cultivator, Trolley), enter your hourly or per-bigha rate, and input diesel consumed & fuel price to track real operating expenses." },
      { title: "Record Advance & Share WhatsApp Slip", desc: "Enter any advance cash received. The calculator automatically computes the balance due and net owner profit. Click 'Share Bill Slip on WhatsApp' to send a digital invoice to the farmer." }
    ],
    'tractor-hisab-khata': [
      { title: "Sign In or Create Tractor Owner Profile", desc: "Sign in with your Mobile & 4-digit PIN (or upload your profile photo & farm brand name) so your entire tractor khata stays private and organized per account." },
      { title: "Add Farmers & Work Entries", desc: "Select or add a farmer, choose the date, implement (Rotavator, Raap, Hal, Trolley), hours/minutes or days, rate, received cash, and field note (e.g. Dhoriya, Vavetar)." },
      { title: "Filter Ledger & Export PDF / Backup", desc: "Filter by Year, Farmer, or Payment Status, record follow-up payments in one click, and print/save the formatted PDF statement, Excel CSV, JSON backup, or WhatsApp summary." }
    ],
    'bigha-calculator': [
      { title: "Select Regional State Standard", desc: "Choose your state standard (Gujarat, Rajasthan, UP Pucca, UP Kaccha, Bihar, Bengal, Punjab) and choose regular rectangle or irregular 4-sided field boundary." },
      { title: "Enter Land Boundaries or Area", desc: "Input 4-side field measurements or enter area in Bigha, Acre, Hectare, Guntha, Biswa, Katha, Gaj, or Square Feet." },
      { title: "Instant Multi-Unit Conversion & Share", desc: "View instant bidirectional conversions across all units and click the WhatsApp button to share the official land measurement slip." }
    ],
    'crop-profit-calculator': [
      { title: "Enter Crop & Land Area", desc: "Specify crop type (Wheat, Paddy, Mustard, Cotton, Vegetables) and cultivated area in Bigha or Acre." },
      { title: "Add Cultivation & Input Costs", desc: "Itemize seed expenses, fertilizers, tractor tilling, irrigation water, pesticide sprays, and harvesting labor." },
      { title: "Calculate Net Yield Profit", desc: "Enter expected harvest yield in Quintals and current Mandi market price to get total revenue and net farmer profit." }
    ],
    'fertilizer-calculator': [
      { title: "Select Crop & Soil Target", desc: "Choose your crop and enter land size in Bighas or Acres to calculate required N-P-K (Nitrogen, Phosphorus, Potassium) dosages." },
      { title: "Calculate Urea, DAP & MOP Bags", desc: "Instantly see the exact number of 45kg/50kg fertilizer bags needed for balanced soil nutrition without wastage." },
      { title: "Review Application Schedule", desc: "Get basal dose timings and top-dressing irrigation guidelines for maximum crop health." }
    ],
    'irrigation-calculator': [
      { title: "Choose Soil Type & Crop Stage", desc: "Select sandy, loamy, or clay soil and indicate vegetative, flowering, or grain filling stage." },
      { title: "Enter Tubewell / Pump Specs", desc: "Provide pump horsepower (HP), discharge capacity, and field acreage to compute water volume required." },
      { title: "Get Run Time & Electricity/Fuel Cost", desc: "View required pumping hours and estimated electricity units or diesel fuel cost for the irrigation cycle." }
    ],
    'word-to-pdf': [
      { title: "Upload Word (.docx) or Type Content", desc: "Select a .docx or .txt file from your device, or type and edit your document directly in the editor." },
      { title: "Choose Page Size & Orientation", desc: "Pick A4 or US Letter page format and Portrait or Landscape orientation with live formatted preview." },
      { title: "Convert & Download PDF", desc: "Click Convert & Download PDF to save a crisp, printable PDF locally with zero server uploads." }
    ],
    'pdf-to-excel': [
      { title: "Upload PDF Document", desc: "Drag and drop your PDF invoice, bank statement, report, or table into the browser reader. Files never leave your device." },
      { title: "Adjust Table Alignment & Sheet Layout", desc: "Choose Smart Table Alignment or Gap-Based Split, pick Combined vs One Sheet per Page, and preview extracted rows & columns live." },
      { title: "Download Excel (.xlsx) or CSV", desc: "Click Download Excel (.xlsx) for a formatted multi-sheet workbook with auto-sized columns, download CSV, or copy straight to Excel/Google Sheets." }
    ],
    'excel-to-pdf': [
      { title: "Upload Excel (.xlsx / .xls / .csv) or Paste Data", desc: "Select your spreadsheet file from your phone or computer, paste table cells, or load the sample workbook." },
      { title: "Customize Page Size, Orientation & Theme", desc: "Choose A4/Letter/A3 paper, Auto-Fit Landscape or Portrait orientation, Modern Striped or Classic Grid styling, and Active vs All Sheets." },
      { title: "Convert & Download Printable PDF", desc: "Preview your formatted spreadsheet tables and click Convert & Download PDF (or Print PDF) for an instant, watermark-free PDF." }
    ],
    'protect-pdf': [
      { title: "Upload PDF Document", desc: "Select the PDF file you want to protect with a password locally in your browser." },
      { title: "Set Open Password & Permissions", desc: "Enter a strong password and choose whether printing or copying is permitted." },
      { title: "Encrypt & Download Protected PDF", desc: "Click Encrypt & Protect PDF to save your password-locked PDF directly to your device." }
    ],
    'unlock-pdf': [
      { title: "Upload Password-Protected PDF", desc: "Select the locked PDF document you own and want to unprotect." },
      { title: "Enter Current PDF Password", desc: "Type the PDF password to authorize local browser decryption." },
      { title: "Export Clean Unlocked PDF", desc: "Click Unlock & Export Clean PDF to download an unrestricted copy." }
    ],
    'image-converter': [
      { title: "Upload Any Image", desc: "Select a JPG, PNG, WebP, GIF, BMP, or SVG file from your device." },
      { title: "Choose Output Format & Quality", desc: "Pick WebP, PNG, or JPG, customize compression quality, and choose a background fill if converting transparent images to JPG." },
      { title: "Download Converted Image", desc: "Preview file size savings and download the converted image immediately." }
    ],
    'image-enhancer': [
      { title: "Upload Photo to Enhance", desc: "Select any dark, dull, or slightly blurry JPG, PNG, or WebP photo." },
      { title: "Click Auto Enhance or Fine-Tune", desc: "Use 1-Click Auto Enhance or adjust Sharpness, Contrast, Brightness, Vibrance, and 2x HD Upscale sliders." },
      { title: "Compare & Download HD Photo", desc: "Hold 'Hold for Original' to compare before/after and download in HD PNG or JPG." }
    ],
    'farm-expense-profit-calculator': [
      { title: "Enter Crop & Itemized Expenses", desc: "Customize or add rows for seeds, tractor ploughing, fertilizers, irrigation diesel, pesticides, and labor." },
      { title: "Add Harvest Yield & Mandi Price", desc: "Enter total harvest in quintals, mandi selling rate per quintal, and byproduct/bhusa income." },
      { title: "Export Excel Ledger or Share on WhatsApp", desc: "Review net profit, ROI%, and break-even price per quintal, then download CSV or share on WhatsApp." }
    ],
    'kisan-loan-kcc-interest-calculator': [
      { title: "Enter KCC Loan Amount & Duration", desc: "Input your Kisan Credit Card principal amount and repayment period in months." },
      { title: "Select Repayment Status", desc: "Compare 4% effective interest with timely repayment prompt subsidy vs 7% standard rate." },
      { title: "View Interest & Subsidy Saved", desc: "See exact interest payable, monthly interest cost, and government subsidy savings." }
    ],
    'pdf-to-word': [
      { title: "Upload PDF File", desc: "Select or drag and drop your PDF document into the browser reader. No files leave your device." },
      { title: "Client-Side Document Parsing", desc: "SmartHub's local text extraction engine scans layout, paragraphs, tables, and typography right in your browser memory." },
      { title: "Edit & Export to Word (DOCX)", desc: "Review the extracted text in the live editor, make any edits, and download as an editable DOCX document." }
    ],
    'pdf-to-jpg': [
      { title: "Upload PDF Document", desc: "Drag and drop your PDF file into the converter area." },
      { title: "Render Pages to High-Res Canvas", desc: "Each document page is rendered client-side into crystal-clear image frames with adjustable DPI." },
      { title: "Download HD JPG Images", desc: "Save individual page images or download all rendered pages at once in high quality." }
    ],
    'jpg-to-pdf': [
      { title: "Add Photos & Images", desc: "Upload multiple JPG or PNG images from your phone or computer." },
      { title: "Rearrange Page Order & Margins", desc: "Drag photos to reorder pages, select portrait or landscape orientation, and configure page margins." },
      { title: "Compile & Download PDF", desc: "PDF-Lib compiles your images into a clean single PDF document in seconds." }
    ],
    'merge-pdf': [
      { title: "Select Multiple PDF Files", desc: "Add two or more PDF documents you need to combine into a single file." },
      { title: "Arrange Document Sequence", desc: "Reorder files to ensure chapters or attachments appear in the correct sequence." },
      { title: "Merge & Save Unified Document", desc: "Download the merged PDF instantly with zero server uploads and 100% data confidentiality." }
    ],
    'split-pdf': [
      { title: "Select PDF Document", desc: "Upload the PDF document you wish to divide." },
      { title: "Define Page Range or Split Mode", desc: "Enter custom page numbers (e.g., 1-5, 8, 11-14) or extract every page into separate files." },
      { title: "Download Split PDFs", desc: "Instantly download your extracted PDF files directly to your storage." }
    ],
    'compress-pdf': [
      { title: "Select PDF Document", desc: "Choose the PDF file you need to reduce for email, job portals, or government uploads." },
      { title: "Select Compression Level", desc: "Pick recommended, extreme, or high quality compression to balance file size and visual clarity." },
      { title: "Download Compressed File", desc: "Save your optimized, lightweight PDF file ready for instant sharing." }
    ],
    'rotate-pdf': [
      { title: "Upload PDF Document", desc: "Select the PDF file with incorrectly oriented pages." },
      { title: "Rotate Left, Right or 180°", desc: "Rotate specific pages or all pages simultaneously to upright orientation." },
      { title: "Save Corrected PDF", desc: "Download the permanently rotated PDF file with original quality preserved." }
    ],
    'background-remover': [
      { title: "Upload Portrait or Product Photo", desc: "Select any JPG, PNG, or WebP picture with clear subject boundaries." },
      { title: "Canvas Alpha Segmentation", desc: "The in-browser image algorithm analyzes color boundaries and isolates the foreground subject." },
      { title: "Choose Backdrop & Download PNG", desc: "Preview with transparent alpha, crisp white, or custom solid backdrops and download high-resolution PNG." }
    ],
    'photo-editor': [
      { title: "Upload or Load Demo Photo", desc: "Drag and drop any JPG, PNG, or WebP photo into the studio, or click 'Demo Photo' to try all tools immediately." },
      { title: "Apply Filters, Light, Crop, Text & Frames", desc: "Use the all-in-one Canva-style sidebar to pick from 20+ live filter presets, adjust brightness/contrast/exposure/warmth, crop & rotate, add styled text or stickers, draw with the brush, and apply frames." },
      { title: "Compare & Download HD Photo", desc: "Toggle the Before/After split slider to verify your edits, undo/redo anytime, and export at full resolution in PNG, JPG, or WebP." }
    ],
    'image-compressor': [
      { title: "Upload Photos", desc: "Select one or multiple JPG, PNG, or WebP images from your phone or computer." },
      { title: "Adjust Compression Quality", desc: "Use the live slider to control KB/MB size while maintaining sharp details." },
      { title: "Download Optimized Photos", desc: "Save optimized images with up to 80% smaller file sizes for fast web loading." }
    ],
    'image-resizer': [
      { title: "Upload Image", desc: "Drag and drop your picture into the resizer window." },
      { title: "Set Custom Dimensions or Preset", desc: "Enter exact pixel width and height, or select presets for Passport photo, Instagram, or YouTube thumbnail." },
      { title: "Download Resized Image", desc: "Export your photo in JPG, PNG, or WebP with exact dimensions and aspect ratio maintained." }
    ],
    'image-cropper': [
      { title: "Select Image to Crop", desc: "Upload any picture you want to reframe or crop." },
      { title: "Adjust Crop Boundary", desc: "Use the interactive bounding box to select 1:1 square, 16:9 widescreen, 4:5 portrait, or freeform crop." },
      { title: "Download Cropped Photo", desc: "Export your newly framed image in full clarity." }
    ],
    'invoice-generator': [
      { title: "Enter Business & Client Information", desc: "Add your shop/company name, address, GSTIN, invoice date, and customer billing address." },
      { title: "Add Items, Quantities & GST Slabs", desc: "Enter item descriptions, quantity, rates, and assign 0%, 5%, 12%, 18%, or 28% GST per line." },
      { title: "Print / Save PDF Invoice", desc: "Review automatic tax breakdowns, discounts, and total due, then click 'Print / Save as PDF' for a professional invoice." }
    ],
    'gst-calculator': [
      { title: "Enter Amount", desc: "Input the transaction base amount or gross billing price in Indian Rupees." },
      { title: "Choose GST Slab & Mode", desc: "Select 0%, 5%, 12%, 18%, or 28% tax rate and choose GST Exclusive (add tax) or GST Inclusive (deduct tax)." },
      { title: "Copy Detailed Tax Breakdown", desc: "Instantly view CGST, SGST, IGST, and final payable amount with one-click copy." }
    ],
    'emi-calculator': [
      { title: "Enter Loan Amount", desc: "Input your total loan requirement (Home loan, Car loan, or Personal loan)." },
      { title: "Set Interest Rate & Tenure", desc: "Specify annual interest rate (%) and loan repayment tenure in years or months." },
      { title: "View EMI & Amortization", desc: "View monthly EMI installment, total interest payable, and overall repayment cost with visual breakdown." }
    ],
    'ai-email-writer': [
      { title: "Select Email Purpose & Tone", desc: "Choose from job application, cold sales outreach, polite follow-up, resignation notice, or leave request." },
      { title: "Enter Key Points & Recipient", desc: "Provide recipient details and bullet points of what you want to communicate." },
      { title: "Generate In-Browser & Send", desc: "SmartHub drafts a structured, polite email locally. Copy text or open directly in your mail application." }
    ],
    'ten-year-challenge': [
      { title: "Upload Then & Now Photos", desc: "Select your older 'Then' photo (e.g. 2016) and your recent 'Now' photo (2026) from your phone or computer." },
      { title: "Customize Year Labels & Preview", desc: "Edit the left and right year labels (2016 vs 2026 or any custom years) with vintage Then vs modern Now styling." },
      { title: "Download Ten Year Challenge PNG", desc: "Click 'Download 10-Year Collage PNG' to save your ready-to-share Instagram, Facebook, or WhatsApp collage." }
    ],
    'disposable-camera': [
      { title: "Upload Any Photo", desc: "Choose a portrait, travel shot, or party picture from your phone or desktop." },
      { title: "Adjust Disposable Film & Light Leaks", desc: "Slide the Film & Light Leak Intensity control to blend Kodak/Fuji warmth, film contrast, and orange edge light leaks." },
      { title: "Download Retro Film Photo", desc: "Save your finished disposable camera photo in full clarity with zero watermarks." }
    ],
    'ai-paragraph-rewriter': [
      { title: "Paste Original Draft", desc: "Enter sentences, paragraphs, or articles needing clarity or flow improvements." },
      { title: "Select Rewriting Style", desc: "Choose Fluent, Professional, Simplified, Shorten, Creative, or Academic style." },
      { title: "Review & Copy Enhanced Text", desc: "Compare original and rewritten text side-by-side, then copy the refined result with one click." }
    ],
    'ai-grammar-checker': [
      { title: "Input Text or Essay", desc: "Paste your written content or click 'Load Sample' to run diagnostics." },
      { title: "Run Local Diagnostics", desc: "Scans for spelling mistakes, passive voice, double spaces, punctuation errors, and readability." },
      { title: "Auto-Fix & Copy Clean Text", desc: "Inspect highlighted issues or click 'Fix All Mistakes' to generate clean, error-free copy." }
    ],
    'ai-resume-builder': [
      { title: "Fill Profile & Experience", desc: "Enter contact details, career objective, work history, education, and key skills." },
      { title: "Select Clean ATS Layout", desc: "Choose from modern, recruiter-friendly layouts optimized for applicant tracking systems." },
      { title: "Print / Save PDF Resume", desc: "Generate a formatted, ready-to-send PDF resume directly from your browser." }
    ],
    'ai-text-generator': [
      { title: "Enter Topic & Key Points", desc: "Type your main subject or outline ideas for generation." },
      { title: "Choose Content Format", desc: "Select article structure, bulleted takeaways, summary, or structured brief." },
      { title: "Generate & Copy Output", desc: "Instant algorithmic generation produces structured, readable content ready for editing or publication." }
    ],
    'labour-attendance-calculator': [
      { title: "Enter Worker Name, Start & End Time", desc: "Pick when work started and ended (supports lunch break & overnight shifts) for automatic working hours." },
      { title: "Set Daily or Hourly Wage, Overtime & Advance", desc: "Choose daily or hourly rate, overtime multiplier (1.5x/2x), workers count, and advance paid." },
      { title: "Save to Daily/Weekly/Monthly Report & Export", desc: "Save attendance logs locally and export clean PDF print sheets, Excel CSV reports, or WhatsApp wage slips." }
    ],
    'qr-code-generator': [
      { title: "Enter URL or Text", desc: "Paste the website link, plain text, or contact information to encode into the QR code." },
      { title: "Set Resolution & Error Correction", desc: "Choose output image size and error correction level for reliable scanning." },
      { title: "Download High-Res PNG", desc: "Save high-clarity QR code image ready for printing on business cards, brochures, or stickers." }
    ],
    'wifi-qr-code': [
      { title: "Enter WiFi Network Name (SSID)", desc: "Type your wireless network name and choose security type (WPA/WPA2/WPA3 or WEP)." },
      { title: "Enter WiFi Password", desc: "Type your password securely into the local generator." },
      { title: "Print & Share WiFi Card", desc: "Guests can scan the generated QR code with their camera to join your WiFi instantly without typing passwords." }
    ],
    'whatsapp-qr-code': [
      { title: "Enter WhatsApp Number", desc: "Input your mobile number with international country code (e.g. +91)." },
      { title: "Add Optional Pre-filled Message", desc: "Add a custom greeting message that users will automatically see when they scan." },
      { title: "Download & Display QR Code", desc: "Print on shop counters, flyers, or business cards for immediate customer chats." }
    ]
  };

  if (customToolSteps[tool.id]) {
    return customToolSteps[tool.id];
  }

  // Category-based intelligent fallbacks
  const cat = tool.category || '';
  if (cat === 'agriculture') {
    return [
      { title: "Select Agricultural Parameters", desc: `Enter your land size, tractor hours, crop type, or field requirements in the ${tool.name} interface.` },
      { title: "Configure Regional Rates & Slabs", desc: "Adjust rates per Bigha/Acre, fuel prices, or fertilizer dosages according to your local mandi and farming conditions." },
      { title: "Review Calculation & Share on WhatsApp", desc: "Get instant itemized cost breakdowns and share formatted slips with farmers or clients via WhatsApp." }
    ];
  } else if (cat === 'pdf') {
    return [
      { title: "Select & Upload PDF Files", desc: `Drag and drop your PDF documents into the ${tool.name} tool. Files never leave your browser.` },
      { title: "Configure Processing Options", desc: "Select pages, rotation angle, merge order, or compression level based on your requirements." },
      { title: "Download Processed PDF", desc: "Click Process and download your finished document immediately with zero server latency." }
    ];
  } else if (cat === 'image') {
    return [
      { title: "Select or Drop Images", desc: `Upload photos from your computer or smartphone to start with ${tool.name}.` },
      { title: "Adjust Visual Settings", desc: "Configure dimensions, crop frame, compression ratio, or output format (JPG, PNG, WebP)." },
      { title: "Save High-Quality Result", desc: "Preview the real-time result on canvas and download your optimized image directly." }
    ];
  } else if (cat === 'calculators') {
    return [
      { title: "Enter Financial / Numeric Data", desc: `Type your values, interest rates, principal, or dates into the ${tool.name} form fields.` },
      { title: "Select Calculation Options", desc: "Toggle inclusive/exclusive tax, calculation frequencies, or compounding intervals." },
      { title: "Instant Accurate Result", desc: "Inspect itemized calculation summaries and copy or print figures for your records." }
    ];
  } else if (cat === 'ai') {
    return [
      { title: "Provide Context & Input", desc: `Type your talking points, paste your draft, or specify the prompt for ${tool.name}.` },
      { title: "Select Tone & Output Format", desc: "Pick communication tone, style parameters, or target structure to suit your goals." },
      { title: "Generate Privately in Browser", desc: "Execution runs 100% locally with client-side NLP rules. Copy output with one click." }
    ];
  } else if (cat === 'qr') {
    return [
      { title: "Input Destination Information", desc: `Enter your website link, WiFi credentials, or contact details in ${tool.name}.` },
      { title: "Customize QR Dimensions", desc: "Adjust pixel resolution and error correction level for optimal scanning reliability." },
      { title: "Download Permanent QR Code", desc: "Save high-resolution PNG image suitable for digital display or commercial printing." }
    ];
  } else if (cat === 'text') {
    return [
      { title: "Paste or Type Your Text", desc: `Enter or paste your text content into the ${tool.name} input box.` },
      { title: "Select Text Operations", desc: "Choose case transformations, space trimming, character counting, or audio voice controls." },
      { title: "Copy or Listen to Output", desc: "Get instant live results and copy formatted text to your clipboard with one click." }
    ];
  } else if (cat === 'developer') {
    return [
      { title: "Paste Code or Data", desc: `Input your raw JSON, HTML, CSS, or strings into ${tool.name}.` },
      { title: "Choose Formatting Options", desc: "Select indentation spacing, minify options, or encoding formats." },
      { title: "Validate & Copy Output", desc: "View syntax-checked output and copy directly to your clipboard or download files." }
    ];
  } else if (cat === 'social') {
    return [
      { title: "Customize Text, Photos & Theme", desc: `Enter names, handles, captions, messages, or upload images inside ${tool.name}.` },
      { title: "Live Real-Time Canvas Preview", desc: "Inspect your mockup, chart, or poster updating instantaneously on the preview canvas." },
      { title: "Download High-Resolution PNG", desc: "Click Download to save your clean, watermark-free image directly to your device." }
    ];
  } else if (cat === 'converters') {
    return [
      { title: "Enter Starting Measurement", desc: `Type the numerical value you want to convert in ${tool.name}.` },
      { title: "Choose Source & Target Units", desc: "Select from standard metric, imperial, or regional measurement units." },
      { title: "Instant Exact Conversion", desc: "Get real-time converted results with high decimal precision and formula explanations." }
    ];
  } else {
    return [
      { title: "Enter Details or Start Tool", desc: `Fill in the required parameters or activate the interactive controls in ${tool.name}.` },
      { title: "Configure Preferences", desc: "Adjust settings, timers, or options to match your personal requirements." },
      { title: "View Output & Save", desc: "Review instant results computed privately on your device." }
    ];
  }
}

// Function to generate tool-specific About text
function getToolAboutText(tool) {
  const cat = tool.category || '';
  let intro = '';
  let details = '';

  if (tool.id === 'tractor-calculator') {
    intro = `SmartHub's <strong>Tractor Work & Rent Calculator</strong> (ट्रैक्टर हिसाब और बिलिंग कैलकुलेटर) is a specialized agricultural utility built for tractor owners, custom hiring operators, and Indian farmers. Managing field billing by memory or paper diaries often leads to disputed hours, unpaid balances, and uncalculated diesel losses.`;
    details = `This tool solves that challenge by offering two flexible calculation modes: <strong>Hourly Billing</strong> (exact hours and minutes worked) and <strong>Land Area Billing</strong> (Bigha or Acre worked multiplied by passing count). It also tracks operational diesel consumption, fuel cost per liter, and driver charges to reveal the owner's true net profit. With one click, generate an itemized bill slip and share it directly on WhatsApp with the farmer.`;
  } else if (tool.id === 'tractor-hisab-khata') {
    intro = `SmartHub's <strong>Tractor Hisab Khata &amp; Ledger</strong> (ટ્રેક્ટર હિસાબ ખાતાવહી / ट्रैक्टर हिसाब किताब) is a complete digital khata book built for Indian tractor owners and custom hiring operators. Instead of losing track of seasonal ploughing entries in paper notebooks, manage every farmer's account cleanly with an owner Sign-In profile, photo badge, and year-wise filters.`;
    details = `Switch seamlessly between <strong>Gujarati (ગુજરાતી)</strong>, <strong>Hindi (हिन्दी)</strong>, and <strong>English</strong>. Record date, farmer name, implement, hours &amp; minutes (or days / bigha), hourly rate, received amount, and field notes. Track total received vs pending balances at a glance, update payments in one tap, download JSON backups, share summaries on WhatsApp, and print clean A4 PDF ledger statements.`;
  } else if (tool.id === 'bigha-calculator') {
    intro = `SmartHub's <strong>Bigha Land Area Calculator & Converter</strong> (बीघा जमीन नाप और रूपांतरण कैलकुलेटर) provides standardized land measurement tailored to Indian state land revenue systems. Because the physical size of a Bigha differs drastically between Gujarat, Rajasthan, Uttar Pradesh, Madhya Pradesh, Bihar, and Punjab, generic area converters produce serious errors.`;
    details = `Our calculator supports both standard rectangular plots and irregular 4-sided fields (चार भुजाओं वाला खेत) using the Indian Patwari average method. Instantly convert land area across Bigha, Acre, Hectare, Guntha, Biswa, Katha, Gaj (Square Yards), Square Feet, and Square Meters, complete with WhatsApp shareable measurement receipts.`;
  } else if (tool.id === 'pdf-to-word') {
    intro = `SmartHub's <strong>PDF to Word Converter</strong> is a private, client-side document extraction tool that converts static PDF documents into editable Word (.docx) files without uploading documents to remote cloud servers.`;
    details = `Traditional online PDF converters transfer your confidential documents, bank statements, and agreements to unknown third-party servers. SmartHub processes the document locally inside your browser using HTML5 WebAssembly and PDF parsing algorithms, preserving text paragraphs, headings, and formatting while safeguarding your private data.`;
  } else if (tool.id === 'pdf-to-excel') {
    intro = `SmartHub's <strong>PDF to Excel Converter</strong> is a fast, 100% browser-based table extraction tool that converts PDF tables, invoices, price lists, and statements into clean Microsoft Excel (<code>.xlsx</code>) and <code>.csv</code> spreadsheets without uploading your confidential documents to any cloud server.`;
    details = `Using intelligent X/Y coordinate clustering inside Mozilla PDF.js and SheetJS, SmartHub automatically detects table rows and aligns columns cleanly—turning messy PDF layouts into structured cells with auto-detected numbers ready for Excel formulas, single-sheet or multi-sheet export, and instant clipboard copy.`;
  } else if (tool.id === 'excel-to-pdf') {
    intro = `SmartHub's <strong>Excel to PDF Converter</strong> transforms <code>.xlsx</code>, <code>.xls</code>, <code>.csv</code>, and <code>.ods</code> workbooks into clean, printable PDF documents directly inside your web browser with zero server uploads and zero watermarks.`;
    details = `Whether you are exporting multi-sheet financial ledgers, GST invoices, attendance sheets, or wide inventory tables, SmartHub lets you preview every sheet, auto-fit wide columns in Landscape A4/A3 layout, repeat table headers on every page, style with Modern Striped or Classic Grid themes, and cleanly render English as well as Hindi/Gujarati Unicode text.`;
  } else if (tool.id === 'photo-editor') {
    intro = `SmartHub's <strong>Photo Editor Studio</strong> is a complete, 100% free <strong>Online Photo Editing</strong> suite designed as a fast, no-login, Canva-style photo editor right in your browser. Instead of opening separate websites for photo filters, brightness adjustment, cropping, rotating, adding text, or upscaling blurry pictures, SmartHub brings every photo editing tool into one unified studio.`;
    details = `Use 21 live-preview photo filters (Golden, Fresco, Belvedere, Vivid, Drama, Retro, Noir B&amp;W, Sepia, Cinema, and more) with a smooth Filter Intensity slider, 1-click Auto Enhance, and pro Light &amp; Color controls including Brightness, Contrast, Exposure, Highlights, Shadows, Temperature/Warmth, Tint, Vibrance, Saturation, Sharpness, Clarity, Blur, Vignette, and Duotone. You can also fix blurry or low-resolution images using the built-in <strong>De-Blur &amp; HD / 4K / 8K / 16K Upscaler</strong>, crop with Instagram/YouTube/Passport aspect ratios, add stylish text &amp; stickers, draw freehand, add Polaroid or neon frames, compare Before/After with a split slider, and download at <strong>100% Full Quality</strong> in PNG, JPG, or WebP with complete privacy.`;
  } else if (tool.id === 'ten-year-challenge') {
    intro = `SmartHub's <strong>Ten Year Challenge</strong> (also known as the <strong>10 Year Challenge</strong> or <strong>Then vs Now Collage Maker</strong>) lets you create side-by-side comparison photos online in seconds without installing any app or creating an account.`;
    details = `Whether you are joining the viral <strong>ten-year-challenge</strong> trend on Instagram, Facebook, X, or WhatsApp, simply upload your throwback photo on the left and your current photo on the right. SmartHub automatically applies a subtle nostalgic vintage tone to the 'Then' photo, a crisp modern look to the 'Now' photo, customizable year labels (like 2016 vs 2026), and exports a clean HD PNG collage 100% privately in your browser.`;
  } else if (tool.id === 'disposable-camera') {
    intro = `SmartHub's <strong>Disposable Camera</strong> online tool transforms modern digital photos into nostalgic 35mm disposable film shots with warm Kodak/Fuji color tones, subtle film contrast, soft vignette, and authentic orange light leaks.`;
    details = `Instead of buying physical single-use film cameras or paying for subscription mobile apps, you can apply a realistic <strong>disposable camera</strong> look directly in your browser in one click. Fine-tune the film warmth and light-leak intensity with the live slider and download watermark-free photos instantly on Android, iPhone, or desktop.`;
  } else if (tool.id === 'background-remover') {
    intro = `SmartHub's <strong>Background Remover</strong> provides fast, private foreground isolation for portraits, product photography, and ID photos right inside your web browser.`;
    details = `Using HTML5 Canvas pixel analysis and alpha channel segmentation, this tool isolates the primary subject and removes unwanted backgrounds without sending your private photos across the web. You can preview cutouts against transparent, solid white, or custom studio backgrounds and download high-resolution PNGs ready for e-commerce listings, passports, or social media.`;
  } else if (cat === 'ai') {
    intro = `SmartHub's <strong>${tool.name}</strong> is a 100% private in-browser writing and productivity assistant. Built using smart client-side algorithmic natural language formatting and structural templates, it runs completely inside your web browser.`;
    details = `Unlike third-party cloud AI tools that transmit your private thoughts, emails, and confidential work to external servers for AI model training, SmartHub executes all generation locally on your device. Zero API keys are needed, no subscription is required, and your data never leaves your computer or phone.`;
  } else if (cat === 'agriculture') {
    intro = `SmartHub's <strong>${tool.name}</strong> is engineered specifically for Indian farmers, agriculturalists, and rural contractors. It simplifies rural bookkeeping and field calculations using authentic regional standards.`;
    details = `Every calculation occurs 100% inside your device's browser, enabling smooth operation even in remote fields with patchy internet connections. Results feature instant WhatsApp sharing formatted for clear communication between farmers and service providers.`;
  } else if (cat === 'pdf') {
    intro = `SmartHub's <strong>${tool.name}</strong> is an in-browser PDF productivity utility powered by PDF-Lib and WebAssembly. It delivers professional document manipulation without compromising document security.`;
    details = `Unlike cloud services that require uploading your private PDFs, SmartHub handles reading, modification, and generation directly in your browser memory. Your contracts, financial records, and personal documents remain strictly confidential on your local device.`;
  } else if (cat === 'image') {
    intro = `SmartHub's <strong>${tool.name}</strong> delivers high-speed, browser-based image processing using HTML5 Canvas bicubic interpolation algorithms.`;
    details = `Whether you are compressing photos for government application portals, resizing pictures for social media, or cropping graphics, all rendering happens on your local GPU/CPU. Your private pictures are never uploaded, stored, or analyzed on external servers.`;
  } else if (cat === 'calculators') {
    intro = `SmartHub's <strong>${tool.name}</strong> provides reliable, instant computations based on verified financial, mathematical, and tax formulas.`;
    details = `The calculator updates figures in real time as you adjust inputs. All entered figures remain strictly on your local device with zero data collection, giving you complete peace of mind while planning finances, loans, or business transactions.`;
  } else if (cat === 'qr') {
    intro = `SmartHub's <strong>${tool.name}</strong> creates clean, permanent static QR codes for links, WiFi networks, WhatsApp chats, and digital business cards.`;
    details = `The generated QR codes directly encode data into standard matrix formats. They do not expire, require no monthly subscription, and have no scan limitations, making them ideal for packaging, signage, and personal sharing.`;
  } else if (cat === 'text') {
    intro = `SmartHub's <strong>${tool.name}</strong> offers fast, real-time string manipulation, formatting, and character analysis directly in your browser.`;
    details = `Process large passages of text, code, or dialogue with instant visual feedback and one-click clipboard copying. Your entered text is processed in local memory and is never transmitted across the network.`;
  } else if (cat === 'developer') {
    intro = `SmartHub's <strong>${tool.name}</strong> is a dedicated developer utility designed to streamline coding, debugging, and data formatting workflows.`;
    details = `All validation, formatting, and encoding execute client-side in milliseconds. Protect your proprietary code, API tokens, and private data structures from external logging or transmission.`;
  } else if (cat === 'social') {
    intro = `SmartHub's <strong>${tool.name}</strong> is a free, instant, browser-based creative studio for social creators, meme makers, editors, and storytellers.`;
    details = `${tool.desc} All rendering happens locally on HTML5 Canvas right inside your browser with zero login, zero watermarks, and full privacy.`;
  } else if (cat === 'converters') {
    intro = `SmartHub's <strong>${tool.name}</strong> delivers instant, precision unit conversions across international standard and metric measurement systems.`;
    details = `Convert values bidirectionally with high decimal accuracy and clear conversion factor explanations. Designed for engineers, students, and professionals needing dependable, fast unit results.`;
  } else {
    intro = `SmartHub's <strong>${tool.name}</strong> is an intuitive, fast, and free online utility designed to simplify your digital workflow.`;
    details = `${tool.desc} It delivers premium precision while keeping your sensitive documents, images, and calculations completely private on your local device.`;
  }

  return `<p>${intro}</p><p>${details}</p>`;
}

// Function to generate tool-specific SEO content (About, Highlights, Steps, FAQs)
function getToolSEOContent(tool) {
  const steps = getToolSpecificSteps(tool);
  const faqs = getCategoryFAQs(tool);
  const aboutHtml = getToolAboutText(tool);
  const isAI = tool.category === 'ai';

  const tagChips = Array.from(new Set([
    tool.name,
    `Free ${tool.name}`,
    `${tool.name} Online`,
    tool.categoryName,
    ...(tool.keywords || []).slice(0, 4)
  ])).slice(0, 6);

  return `
  <!-- SEO Educational Content & FAQs -->
  <div class="tool-seo-content">
    <div class="seo-card">
      <h2>${tool.name} – Free Online Tool</h2>
      ${aboutHtml}
      
      <!-- Key Features & Highlights -->
      <h3 style="font-size:1.15rem; font-weight:700; margin:1.5rem 0 0.75rem;">Why Use SmartHub ${tool.name}?</h3>
      <div class="seo-features-grid">
        <div class="seo-feature-box">
          <div class="seo-feature-icon">⚡</div>
          <div class="seo-feature-title">${isAI ? 'Instant In-Browser Speed' : 'Instant Speed'}</div>
          <p class="seo-feature-desc">${isAI ? 'Drafts are composed instantly in milliseconds right in your browser with zero network lag.' : 'All calculations and processing execute in milliseconds right in your browser with zero server latency.'}</p>
        </div>
        <div class="seo-feature-box">
          <div class="seo-feature-icon">🔒</div>
          <div class="seo-feature-title">${isAI ? '100% In-Browser Privacy' : '100% Client-Side Privacy'}</div>
          <p class="seo-feature-desc">${isAI ? 'Smart algorithmic rules run locally. No external API key required & zero data sent to cloud servers.' : 'Your files and data never leave your computer or phone. Guaranteed zero server storage or transmission.'}</p>
        </div>
        <div class="seo-feature-box">
          <div class="seo-feature-icon">📱</div>
          <div class="seo-feature-title">Mobile &amp; Touch Friendly</div>
          <p class="seo-feature-desc">Fully responsive touch-friendly controls designed for smooth operation on Android, iPhone, and desktop.</p>
        </div>
        <div class="seo-feature-box">
          <div class="seo-feature-icon">🆓</div>
          <div class="seo-feature-title">100% Free Forever</div>
          <p class="seo-feature-desc">Unlimited usage, zero subscription fees, no account registration, and no hidden watermarks.</p>
        </div>
      </div>

      <h3 style="font-size:1.15rem; font-weight:700; margin:1.5rem 0 0.75rem;">How to use ${tool.name}</h3>
      <div class="steps-list">
        ${steps.map((s, idx) => `
          <div class="step-item">
            <div class="step-number">${idx + 1}</div>
            <div class="step-text">
              <h4>${s.title}</h4>
              <p>${s.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
      ${getFlagshipTutorialHtml(tool)}
    </div>

    <div class="seo-card">
      <h2>Frequently Asked Questions (${tool.name})</h2>
      <div class="faq-accordion">
        ${faqs.map(f => `
          <details class="faq-item">
            <summary>${f.q}</summary>
            <div class="faq-answer">${f.a}</div>
          </details>
        `).join('')}
      </div>
      <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid var(--border-color);display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
        <span style="font-size:0.78rem;font-weight:700;color:var(--text-muted);margin-right:0.25rem;">Related Searches:</span>
        ${tagChips.map(tg => `<a href="tools.html?q=${encodeURIComponent(tg)}" style="font-size:0.76rem;padding:0.25rem 0.65rem;border-radius:9999px;background:var(--bg-surface-alt);border:1px solid var(--border-color);color:var(--text-muted);text-decoration:none;">${esc(tg)}</a>`).join('')}
      </div>
    </div>
  </div>`;
}

function getFlagshipTutorialHtml(tool) {
  const wrap = (title, headers, rows, tip) => `
    <div style="margin-top:1.25rem; padding:1rem; background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:var(--radius-md);">
      <h3 style="font-size:1.05rem; font-weight:700; margin:0 0 0.65rem;">${title}</h3>
      <div style="overflow-x:auto;">
        <table class="calc-table" style="margin:0; font-size:0.86rem;">
          <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
      ${tip ? `<p style="margin:0.65rem 0 0; font-size:0.84rem; color:var(--text-muted);">${tip}</p>` : ''}
    </div>`;

  const guides = {
    'tractor-calculator': () => wrap(
      'Tractor Ploughing (Hal) Rate & Time Calculation Examples',
      ['Billing Mode', 'Example Work', 'Rate Applied', 'Final Bill (₹)'],
      [
        ['Hourly Mode', '3 Hours 30 Minutes (3.5 hrs)', '₹900 / hour', '₹3,150'],
        ['Hourly Mode', '2 Hours 15 Minutes (2.25 hrs)', '₹800 / hour', '₹1,800'],
        ['Bigha / Area Mode', '5 Bigha × 2 Passings (Chakar)', '₹600 / Bigha', '₹6,000']
      ],
      'Enter total hours & minutes or land area in Bigha/Acre and share the itemized slip directly on WhatsApp.'
    ),
    'tractor-hisab-khata': () => wrap(
      'Tractor Hisab Khata Sample Ledger Calculations',
      ['Work Duration / Unit', 'Rate (₹)', 'Total Amount (₹)', 'Received (₹)', 'Balance & Status'],
      [
        ['35 Min (અન્ય ઉપકરણ)', '₹800 / hr', '₹467', '₹0', '₹467 (Pending / બાકી)'],
        ['1 Hr 20 Min (અન્ય ઉપકરણ)', '₹1,000 / hr', '₹1,333', '₹0', '₹1,333 (Pending / બાકી)'],
        ['1 Hr (રોટાવેટર)', '₹1,000 / hr', '₹1,000', '₹0', '₹1,000 (Pending / બાકી)'],
        ['1 Hr 20 Min (અન્ય ઉપકરણ)', '₹800 / hr', '₹1,064', '₹1,064', '₹0 (Paid / પૂર્ણ ચૂકવેલ)']
      ],
      'All entries auto-save locally to your signed-in Tractor Owner profile. Always export a JSON backup periodically when switching devices.'
    ),
    'labour-attendance-calculator': () => wrap(
      'Labour Shift, Overtime (1.5×) & Advance Balance Reference',
      ['Worker Shift', 'Break', 'Net / OT Hours', 'Rate & Formula', 'Remaining Balance'],
      [
        ['08:00 AM – 04:30 PM', '30 min', '8.00 hrs (0 OT)', '₹500/day − ₹0 adv', '₹500'],
        ['08:00 AM – 06:30 PM', '30 min', '10.00 hrs (2.0 OT)', '₹500 + 2×(₹62.5×1.5) − ₹100', '₹588'],
        ['Hourly Crew (×2)', '0 min', '6.00 hrs each', '2 × 6 × ₹100 − ₹200 adv', '₹1,000']
      ],
      'All saved shifts persist in your browser Monthly/Weekly/Daily register for PDF printing and Excel CSV export.'
    ),
    'bigha-calculator': () => wrap(
      'State-Wise Indian Bigha to Square Feet, Acre & Guntha Chart',
      ['State / System', '1 Bigha (Sq Ft)', 'Equivalent Acre', 'Equivalent Guntha'],
      [
        ['Gujarat / Saurashtra', '17,424 sq ft', '0.40 Acre', '16 Guntha'],
        ['Rajasthan / UP (Pucca)', '27,225 sq ft', '0.625 Acre', '25 Guntha'],
        ['UP / Bihar (Kaccha)', '9,075 sq ft', '0.208 Acre', '8.33 Guntha'],
        ['Assam / West Bengal', '14,400 sq ft', '0.331 Acre', '13.22 Guntha']
      ],
      'Always verify local district revenue records (7/12, Khasra/Khatauni) before property transactions.'
    ),
    'kisan-loan-kcc-interest-calculator': () => wrap(
      'KCC 4% Timely Repayment Subsidy Comparison (12 Months)',
      ['Sanctioned KCC Limit', 'Standard 7% Interest', 'Effective 4% (Timely)', '3% Govt Subsidy Saved'],
      [
        ['₹1,00,000', '₹7,000', '₹4,000', '₹3,000'],
        ['₹2,00,000', '₹14,000', '₹8,000', '₹6,000'],
        ['₹3,00,000 (Max Subvention)', '₹21,000', '₹12,000', '₹9,000']
      ],
      'Prompt repayment within the bank due window reduces effective crop loan interest from 7% to 4% p.a. up to ₹3 Lakh.'
    ),
    'farm-expense-profit-calculator': () => wrap(
      'Sample 1-Acre Wheat Season Expense & Break-Even Reference',
      ['Cost Component', 'Sample Cost (₹)', 'Expected Output', 'Break-Even Rate'],
      [
        ['Land Prep + Seed + Urea/DAP', '₹14,500', '20 Quintals Wheat', '₹1,025 / Qtl'],
        ['Irrigation + Harvesting + Labour', '₹6,000', 'Sold @ ₹2,425 MSP', 'Net Profit: ₹28,000+']
      ],
      'Adjust rows directly in the interactive ledger and export as CSV or WhatsApp report.'
    ),
    'image-compressor': () => wrap(
      'Indian Exam & Government Portal Image Target Size Guide',
      ['Portal / Exam', 'Recommended Dimensions', 'Target File Size', 'Output Format'],
      [
        ['SSC CGL / CHSL Photo', '3.5 × 4.5 cm (413×531 px)', '20 KB – 50 KB', 'JPG / JPEG'],
        ['SSC Signature Scan', '4.0 × 2.0 cm (472×236 px)', '10 KB – 20 KB', 'JPG / JPEG'],
        ['PAN Card Photo (NSDL/UTI)', '213 × 213 px', 'Under 30 KB', 'JPEG (300 DPI)'],
        ['Web & WhatsApp Fast Share', '1080–1600 px width', '80 KB – 200 KB', 'WebP / JPG']
      ],
      ''
    ),
    'upi-payment-qr-code-generator': () => wrap(
      'NPCI UPI Deep-Link QR Parameters Reference',
      ['Parameter', 'Meaning', 'Example Value'],
      [
        ['pa', 'Payee VPA / UPI ID', 'dinesh@upi / merchant@okaxis'],
        ['pn', 'Payee Display Name', 'SmartHub Store'],
        ['am', 'Locked Payment Amount (Optional)', '500.00'],
        ['cu', 'Currency Code', 'INR']
      ],
      'Generated QR codes work across BHIM, Google Pay, PhonePe, Paytm, and bank UPI scanners.'
    ),
    'gst-calculator': () => wrap(
      'India GST Tax Slabs & Reverse Extraction Reference',
      ['GST Slab', 'CGST + SGST (Intra-State)', 'IGST (Inter-State)', 'Common Categories'],
      [
        ['5%', '2.5% + 2.5%', '5%', 'Essential packaged food, transport, agri inputs'],
        ['12%', '6% + 6%', '12%', 'Processed foods, selected machinery parts'],
        ['18%', '9% + 9%', '18%', 'IT services, electronics, general hardware, SaaS'],
        ['28%', '14% + 14%', '28%', 'Luxury items, automobiles, cement']
      ],
      'Formula to remove inclusive GST: Base Amount = Gross Bill ÷ (1 + Rate/100).'
    )
  };

  if (guides[tool.id]) return guides[tool.id]();
  if (['merge-pdf', 'compress-pdf', 'pdf-to-word', 'word-to-pdf', 'pdf-to-excel', 'excel-to-pdf'].includes(tool.id)) {
    return wrap(
      'Browser-Side PDF Processing & Quality Quick Guide',
      ['Operation', 'Processing Location', 'Privacy Guarantee', 'Best Practice'],
      [
        [tool.name, '100% Local Browser Memory', 'Files never leave your device', 'Keep individual PDF files concise (<50 MB) for smooth mobile memory performance']
      ],
      'If a PDF is password-locked, unlock it first with your authorized password before merging or compressing.'
    );
  }
  return '';
}

console.log('Base generator helpers prepared.');
module.exports = {
  SMARTHUB_CATEGORIES,
  SMARTHUB_TOOLS,
  getCategoryFAQs,
  getToolSpecificSteps,
  getHeader,
  getFooter,
  getAdSlot,
  getInFeedAdSlot,
  getRelatedTools,
  getToolSEOContent
};
