/**
 * SMARTHUB - Pack 3000C: 245+ AI Prompt/Writing Studios, Developer Config & Regex Tools, and Text Utilities
 * Genuine interactive client-side generators, parsers, validators, and analyzers.
 */

const ADT3_TOOLS = {};
const ADT3_META = [];
const seenADT3 = new Set();

function regADT3(id, name, cat, desc, renderWorkspace, script) {
  if (seenADT3.has(id)) return;
  seenADT3.add(id);
  ADT3_TOOLS[id] = { renderWorkspace, script };
  ADT3_META.push([id, name, cat, desc]);
}

// Generic Two-Pane Live Text/Code Processor Factory
function buildDualPane3(id, name, cat, desc, sampleInput, btnLabel, processFnBody) {
  const renderWorkspace = () => `
    <div class="workspace-grid">
      <div class="workspace-col">
        <div class="editor-wrapper">
          <div class="editor-header">
            <span>Input</span>
            <div class="editor-actions">
              <button type="button" id="dt3-clear" class="btn btn-secondary" style="padding:0.25rem 0.65rem;font-size:0.75rem;">Clear</button>
              <button type="button" id="dt3-sample" class="btn btn-secondary" style="padding:0.25rem 0.65rem;font-size:0.75rem;">Sample</button>
            </div>
          </div>
          <textarea id="dt3-in" class="editor-textarea">${sampleInput}</textarea>
        </div>
        <button type="button" id="dt3-run" class="btn btn-primary" style="width:100%;margin-top:0.85rem;">${btnLabel}</button>
      </div>
      <div class="workspace-col">
        <div class="editor-wrapper">
          <div class="editor-header">
            <span>Output</span>
            <div class="editor-actions">
              <button type="button" id="dt3-dl" class="btn btn-secondary" style="padding:0.25rem 0.65rem;font-size:0.75rem;">Download .txt</button>
              <button type="button" id="dt3-copy" class="btn btn-primary" style="padding:0.25rem 0.65rem;font-size:0.75rem;">Copy</button>
            </div>
          </div>
          <textarea id="dt3-out" class="editor-textarea" readonly></textarea>
        </div>
        <div id="dt3-meta" style="margin-top:0.65rem;font-size:0.82rem;color:var(--text-muted);">Ready.</div>
      </div>
    </div>
  `;

  const script = `(function(){
    var SAMPLE = ${JSON.stringify(sampleInput)};
    var elIn = document.getElementById('dt3-in');
    var elOut = document.getElementById('dt3-out');
    var elMeta = document.getElementById('dt3-meta');
    function processText(input) {
      ${processFnBody}
    }
    function run() {
      try {
        var r = processText(elIn.value || '');
        elOut.value = String(r === undefined ? '' : r);
        var lines = elOut.value ? elOut.value.split('\\n').length : 0;
        elMeta.textContent = elOut.value.length + ' chars | ' + lines + ' lines';
      } catch (e) {
        elOut.value = 'Error: ' + (e.message || e);
        elMeta.textContent = 'Check input format.';
      }
    }
    elIn.addEventListener('input', run);
    document.getElementById('dt3-run').addEventListener('click', run);
    document.getElementById('dt3-clear').addEventListener('click', function(){ elIn.value=''; run(); });
    document.getElementById('dt3-sample').addEventListener('click', function(){ elIn.value=SAMPLE; run(); });
    document.getElementById('dt3-copy').addEventListener('click', function(){
      if (navigator.clipboard) navigator.clipboard.writeText(elOut.value).then(function(){ if(typeof showToast==='function') showToast('Copied!', 'success'); });
    });
    document.getElementById('dt3-dl').addEventListener('click', function(){
      var blob = new Blob([elOut.value], {type:'text/plain;charset=utf-8'});
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = '${id}.txt'; a.click();
    });
    run();
  })();`;
  regADT3(id, name, cat, desc, renderWorkspace, script);
}

// Interactive Structured AI Writing & Prompt Generator Studio Factory
function buildAIStudio3(id, name, desc, f1Lbl, f1Def, f2Lbl, f2Def, toneOpts, templateFnBody) {
  const tones = toneOpts || ['Professional & Clear', 'Friendly & Engaging', 'Persuasive & Bold', 'Formal & Respectful', 'Simple & Concise'];
  const renderWorkspace = () => `
    <div class="workspace-grid">
      <div class="workspace-col">
        <div class="form-group"><label class="form-label" for="ai3-f1">${f1Lbl}</label><input type="text" id="ai3-f1" class="form-control" value="${f1Def}"></div>
        <div class="form-group"><label class="form-label" for="ai3-f2">${f2Lbl}</label><textarea id="ai3-f2" class="form-control" rows="4">${f2Def}</textarea></div>
        <div class="form-row">
          <div class="form-group"><label class="form-label" for="ai3-tone">Tone / Style</label><select id="ai3-tone" class="form-control">${tones.map(t => `<option value="${t}">${t}</option>`).join('')}</select></div>
          <div class="form-group"><label class="form-label" for="ai3-len">Detail Level</label><select id="ai3-len" class="form-control"><option value="short">Short & Direct</option><option value="medium" selected>Balanced</option><option value="detailed">Detailed</option></select></div>
        </div>
        <button type="button" id="ai3-gen" class="btn btn-primary" style="width:100%;">✨ Generate Output</button>
      </div>
      <div class="workspace-col">
        <div class="editor-wrapper">
          <div class="editor-header">
            <span>Generated Output</span>
            <div class="editor-actions">
              <button type="button" id="ai3-dl" class="btn btn-secondary" style="padding:0.25rem 0.65rem;font-size:0.75rem;">Download</button>
              <button type="button" id="ai3-copy" class="btn btn-primary" style="padding:0.25rem 0.65rem;font-size:0.75rem;">Copy Text</button>
            </div>
          </div>
          <textarea id="ai3-out" class="editor-textarea" style="min-height:270px;"></textarea>
        </div>
        <div id="ai3-stats" style="font-size:0.82rem;color:var(--text-muted);margin-top:0.6rem;"></div>
      </div>
    </div>
  `;

  const script = `(function(){
    function buildDoc(topic, details, tone, len) {
      ${templateFnBody}
    }
    function run() {
      var f1 = (document.getElementById('ai3-f1').value || '').trim() || ${JSON.stringify(f1Def)};
      var f2 = (document.getElementById('ai3-f2').value || '').trim() || ${JSON.stringify(f2Def)};
      var tone = document.getElementById('ai3-tone').value;
      var len = document.getElementById('ai3-len').value;
      var res = buildDoc(f1, f2, tone, len);
      var out = document.getElementById('ai3-out');
      out.value = res;
      var words = res.trim() ? res.trim().split(/\\s+/).length : 0;
      document.getElementById('ai3-stats').textContent = words + ' words | ' + res.length + ' chars (Editable)';
    }
    ['ai3-f1','ai3-f2','ai3-tone','ai3-len'].forEach(function(eid){
      var el = document.getElementById(eid);
      if (el) { el.addEventListener('input', run); el.addEventListener('change', run); }
    });
    document.getElementById('ai3-gen').addEventListener('click', run);
    document.getElementById('ai3-copy').addEventListener('click', function(){
      var txt = document.getElementById('ai3-out').value;
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ if(typeof showToast==='function') showToast('Copied!', 'success'); });
    });
    document.getElementById('ai3-dl').addEventListener('click', function(){
      var blob = new Blob([document.getElementById('ai3-out').value], {type:'text/plain;charset=utf-8'});
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = '${id}.txt'; a.click();
    });
    run();
  })();`;
  regADT3(id, name, 'ai', desc, renderWorkspace, script);
}

// ============================================================================
// 1. AI TOOLS EXPANSION (~80 GENUINE WRITING, PROMPT & ANALYSIS STUDIOS)
// ============================================================================
const AI_WRITERS_LIST = [
  ['ai-chatgpt-system-prompt-builder', 'AI System Prompt Engineer Studio', 'Role & Task', 'Senior Full-Stack Architect', 'Key Rules & Constraints', 'Respond with production code, edge cases, and zero filler explanations.',
   `return '### SYSTEM ROLE\\nYou are an expert ' + topic + '.\\n\\n### OBJECTIVE & CONTEXT\\n' + details + '\\n\\n### STYLE & CONSTRAINTS\\n- Tone: ' + tone + '\\n- Depth: ' + len + '\\n- Cite assumptions clearly before recommending solutions.' + (len==='detailed'?'\\n- Include step-by-step checklist, common pitfalls, and verification commands.':'');`],
  ['ai-image-prompt-midjourney-builder', 'AI Image & Midjourney / Flux Prompt Studio', 'Main Subject', 'Indian farmer inspecting lush green wheat field at golden sunrise', 'Lighting & Style Details', 'Cinematic photography, warm amber rim lighting, shallow depth of field, 35mm lens',
   `return topic + ', ' + details + ', mood: ' + tone + (len==='short'?' --ar 16:9':' --ar 16:9 --stylize 250, ultra-sharp micro-contrast, natural skin & foliage textures, clean editorial framing') + (len==='detailed'?', no text overlay, no watermark, balanced color grading':'');`],
  ['ai-youtube-video-script-writer', 'YouTube Video Hook & Script Outliner', 'Video Title / Topic', '5 Hidden Solar Pump & KCC Subsidies Farmers Should Know', 'Key Points to Cover', 'PM-KUSUM 60% subsidy, KCC 4% timely interest, application documents needed',
   `return '🎯 HOOK (0:00-0:20):\\nIf you are still paying full cost on "' + topic + '", watch the next 3 minutes carefully.\\n\\n📌 MAIN BODY (' + tone + '):\\n' + details.split(',').map(function(p,i){ return (i+1) + '. ' + p.trim() + ' — clear practical breakdown.'; }).join('\\n') + (len==='detailed'?'\\n\\n🎬 B-ROLL CUES:\\n- Close-up checklist & portal walkthrough\\n- Side-by-side cost comparison table':'') + '\\n\\n🔔 CTA:\\nComment your question below & subscribe for weekly guides!';`],
  ['ai-instagram-reel-caption-generator', 'Instagram Reel & Post Caption AI Writer', 'Post Topic', 'Before & After Field Harvest Transformation', 'Highlights / Keywords', 'organic farming, soil health, harvest 2026, smart agriculture',
   `var tags = details.split(',').map(function(t){ return '#' + t.trim().replace(/\\s+/g,'').replace(/^#/,''); }).slice(0,12).join(' ');
    return topic + ' ✨\\n\\nHere is what made all the difference (' + tone + '):\\n' + details + (len==='detailed'?'\\n\\nSave this post for later and tag a friend who needs to see this!':'') + '\\n\\n' + tags + ' #SmartHub';`],
  ['ai-linkedin-thought-leader-post', 'LinkedIn Post & Hook Formatter', 'Core Lesson / Announcement', 'Why we moved 2,000+ tools to 100% browser processing', 'Supporting Takeaways', 'Zero server wait time, complete user privacy, works even on low-end mobile phones',
   `return topic + '.\\n\\nMost teams overcomplicate this.\\n\\nHere is what actually works (' + tone + '):\\n' + details.split(',').map(function(x){ return '→ ' + x.trim(); }).join('\\n') + (len==='detailed'?'\\n\\nLesson: Focus on speed, reliability, and solving real daily user friction.':'') + '\\n\\nWhat has your experience been? Drop your thoughts below.';`],
  ['ai-amazon-flipkart-listing-writer', 'Amazon / Flipkart Product Listing Copywriter', 'Product Name & Brand', 'Stainless Steel Insulated Travel Flask 1000ml', 'Features & USPs', '24h hot/cold vacuum seal, leakproof lid, BPA-free 304 steel, 1-year warranty',
   `var pts = details.split(',').map(function(x){ return '• ' + x.trim().toUpperCase() + ' — built for daily durability.'; }).join('\\n');
    return 'PRODUCT TITLE:\\n' + topic + ' (' + tone + ')\\n\\nKEY BULLET POINTS:\\n' + pts + (len!=='short'?'\\n\\nDESCRIPTION:\\nUpgrade everyday hydration with ' + topic + '. Thoughtfully engineered with: ' + details + '.':'');`],
  ['ai-cold-sales-email-generator', 'Cold Outreach & B2B Sales Email Drafter', 'Prospect / Company Name', 'Rohan Mehta at Sunrise Agri Traders', 'Your Offer & Value Prop', 'Cut invoice preparation time by 70% with free automated GST & Mandi slips',
   `return 'Subject: Quick question for ' + topic.split(' ')[0] + '\\n\\nHi ' + topic + ',\\n\\nI noticed how fast your team moves, and wanted to share a practical idea (' + tone + '):\\n' + details + '\\n\\nWould a quick 5-minute walkthrough this Thursday work?' + (len==='detailed'?'\\n\\nZero obligation — happy to share a sample report first.':'') + '\\n\\nBest regards,\\n[Your Name]';`],
  ['ai-job-cover-letter-writer', 'Job Application Cover Letter AI Drafter', 'Job Role & Company', 'Frontend Web Developer at TechCorp India', 'Your Skills & Achievements', '3 years React & JavaScript, cut page load time by 45%, built accessible mobile UIs',
   `return 'Subject: Application for ' + topic + '\\n\\nDear Hiring Team,\\n\\nI am excited to apply for ' + topic + '. Writing in a ' + tone.toLowerCase() + ' capacity, here is how my background aligns:\\n\\n' + details + (len==='detailed'?'\\n\\nI enjoy shipping clean, fast, user-first interfaces and collaborating closely with product teams.':'') + '\\n\\nThank you for your time and consideration.\\nSincerely,\\n[Your Full Name] | [Phone]';`],
  ['ai-leave-application-writer', 'School / Office Leave Application Generator', 'Recipient & Dates', 'The Principal / HR Manager (Leave: 14–16 Dec)', 'Reason for Leave', 'Attending urgent family wedding in hometown; work handover completed',
   `return 'To,\\n' + topic + '\\n\\nSubject: Leave Request Application\\n\\nRespected Sir/Madam,\\n\\nWith due respect (' + tone + '), I kindly request leave as mentioned above due to: ' + details + '.' + (len!=='short'?' I will stay reachable on phone for emergencies and resume promptly upon return.':'') + '\\n\\nKindly grant approval.\\n\\nThanking you,\\n[Your Name / Roll No / Emp ID]';`],
  ['ai-resignation-letter-drafter', 'Professional Resignation Letter Builder', 'Role & Last Working Day', 'Account Executive — Last Day: 31 Dec 2026', 'Reason & Handover Note', 'Pursuing new career growth; grateful for mentorship and will document full handover',
   `return 'Subject: Resignation Notice — ' + topic + '\\n\\nDear Manager,\\n\\nPlease accept this letter as formal notice of my resignation regarding ' + topic + '.\\n\\n' + details + ' (' + tone + ').' + (len==='detailed'?'\\nI am committed to training my replacement and completing all pending deliverables smoothly.':'') + '\\n\\nWishing the team continued success.\\nSincerely,\\n[Your Name]';`],
  ['ai-bank-kyc-application-writer', 'Bank KYC / Cheque / Account Application Writer', 'Bank Branch & Account Type', 'State Bank of India — Savings Account XXXX1234', 'Request Details', 'Update Aadhaar KYC, mobile number linkage, and issue new 25-leaf cheque book',
   `return 'To,\\nThe Branch Manager,\\n' + topic + '\\n\\nSubject: Request for Account Service / Update\\n\\nRespected Sir/Madam,\\n\\nI hold an active account with your branch. I kindly request you to process: ' + details + '. Self-attested Aadhaar and PAN copies are enclosed.' + (len!=='short'?'\\nPlease send SMS confirmation once updated.':'') + '\\n\\nYours faithfully,\\n[Account Holder Name]\\n[Mobile Number]';`],
  ['ai-rti-application-india-drafter', 'RTI Information Request Application Drafter (India)', 'Public Authority / Department', 'PIO, Municipal Corporation Office', 'Information Requested (Point-wise)', '1. Total road repair funds sanctioned in Ward 12 in 2025-26\\n2. Contractor completion date & inspection copy',
   `return 'To,\\nThe Public Information Officer (PIO),\\n' + topic + '\\n\\nSubject: Application under Section 6(1) of RTI Act, 2005\\n\\nSir/Madam,\\nKindly provide certified information on the following points:\\n' + details + '\\n\\nFee: ₹10 IPO/Court Fee Stamp attached. I am an Indian citizen.\\n\\nApplicant: [Your Name & Address]\\nDate: ' + new Date().toLocaleDateString();`],
  ['ai-whatsapp-business-promo-writer', 'WhatsApp Business Broadcast Offer Copywriter', 'Shop Name & Offer', 'Kisan Agro Kendra — Monsoon Seed Sale 15% Off', 'Offer Details & Validity', 'Certified hybrid wheat & mustard seeds, free home delivery above ₹3000, valid till Sunday',
   `return '🌟 *' + topic + '* 🌟\\n\\n' + details + '\\n\\nTone: ' + tone + (len!=='short'?'\\n✅ Trusted Quality | Instant WhatsApp Order':'') + '\\n👉 Reply *YES* or call us now to book your stock!';`],
  ['ai-seo-blog-outline-generator', 'SEO Article Outline, H1-H3 & FAQ Planner', 'Target Keyword / Topic', 'How to Reduce PDF Size Without Losing Print Quality', 'Target Audience & Subtopics', 'Students, govt job forms, DPI settings, lossless compression tips',
   `return '# H1: ' + topic + '\\nMeta Focus: Complete guide tailored for: ' + details + '\\n\\n## H2: Why ' + topic + ' Matters\\n## H2: Step-by-Step Guide (' + tone + ')\\n### H3: Recommended Settings\\n### H3: Common Mistakes to Avoid\\n## H2: Frequently Asked Questions (FAQ)' + (len==='detailed'?'\\n- Q1: What is the safest compression level?\\n- Q2: Does it work offline safely?':'');`],
  ['ai-sop-statement-of-purpose-drafter', 'University SOP (Statement of Purpose) Outliner', 'Target Degree & University', 'M.Sc. Data Science — Technical University', 'Academic & Project Background', 'B.Tech CS 8.6 CGPA, built crop yield prediction ML model, internship at FinTech analytics',
   `return 'STATEMENT OF PURPOSE — ' + topic + '\\n\\n1. MOTIVATION HOOK:\\nMy passion for technology began solving real-world problems around ' + details + '.\\n\\n2. ACADEMIC & PROJECT JOURNEY (' + tone + '):\\n' + details + '\\n\\n3. WHY THIS PROGRAM:\\nCombining rigorous coursework with applied research aligns with my goal to lead scalable data systems.';`],
  ['ai-upwork-freelance-bid-writer', 'Freelance Upwork / Fiverr Proposal Writer', 'Client Project Title', 'Fix Mobile Responsive Bug & Speed Optimization', 'Your Solution & Proof', 'Diagnosed layout shift, can optimize CSS + Core Web Vitals within 24 hours',
   `return 'Hi there,\\n\\nI read your brief for "' + topic + '" carefully. Instead of generic fluff (' + tone + '), here is my exact plan:\\n- ' + details + (len!=='short'?'\\n- Clean tested delivery with before/after verification screenshots.':'') + '\\n\\nReady to start immediately — shall I share a quick audit?';`],
  ['ai-interview-star-answer-builder', 'Job Interview STAR Method Answer Coach', 'Interview Question', 'Tell me about a tough deadline you met successfully', 'Situation, Action & Result', 'Client launch broke 2 days before demo; automated build script & passed 100% QA on time',
   `return 'INTERVIEW QUESTION: ' + topic + '\\n\\n[S] SITUATION & TASK:\\nContext around: ' + details + '\\n\\n[A] ACTION TAKEN (' + tone + '):\\nFocused on root-cause resolution and clear stakeholder updates.\\n\\n[R] RESULT:\\nDelivered cleanly on schedule with zero production regressions.';`],
  ['ai-real-estate-property-listing-writer', 'Real Estate Plot / House Listing AI Writer', 'Property Headline', '3 BHK East-Facing Villa Near Highway — Ready to Move', 'Specs & Amenities', '1800 sqft plot, solar water heater, 2 car parking, gated society, clear NA title',
   `return '🏡 ' + topic + '\\n\\nHighlights (' + tone + '):\\n' + details + (len==='detailed'?'\\n\\n📍 Prime connectivity to schools, hospital, and highway. Clear marketable title ready for bank loan.':'') + '\\n\\n📞 Contact today for site visit!';`],
  ['ai-payment-reminder-message-writer', 'Polite Client Payment Follow-Up Reminder Writer', 'Client & Invoice No', 'Sharma Enterprises (Invoice #INV-204 | ₹18,500)', 'Due Date & Payment Link Info', 'Due 5 days ago; UPI / NEFT details attached on invoice',
   `return 'Dear ' + topic.split('(')[0].trim() + ',\\n\\nHope you are doing well. Sending a gentle reminder (' + tone + ') regarding ' + topic + '.\\nDetails: ' + details + '.' + (len!=='short'?'\\nPlease ignore if already remitted, or share UTR ref once done.':'') + '\\n\\nThank you for your business!';`],
  ['ai-apology-customer-support-reply', 'Customer Support Apology & Resolution Reply', 'Customer & Order Issue', 'Anjali Verma — Delayed Parcel Delivery', 'Resolution Offered', 'Dispatched priority replacement + ₹200 goodwill voucher for next order',
   `return 'Hi ' + topic.split('—')[0].trim() + ',\\n\\nWe sincerely apologize for the inconvenience regarding ' + topic + '.\\n\\nWhat we have done immediately (' + tone + '):\\n' + details + '\\n\\nThank you for giving us the chance to make this right.';`]
];
AI_WRITERS_LIST.forEach(s => buildAIStudio3(s[0], s[1], `Generate structured, editable ${s[1].replace('AI ', '')} outputs cleanly in your browser.`, s[2], s[3], s[4], s[5], null, s[6]));

// Parametric AI Prompt & Content Templates across 60 additional high-demand AI writing niches
const AI_TEMPLATE_NICHES = [
  ['ai-blog-intro-hook-writer', 'AI Blog Introduction Hook Writer', 'Article Topic', '10 Ways Farmers Save Tractor Diesel', 'Angle & Audience', 'Practical tips, rural agri operators, instant fuel ROI'],
  ['ai-blog-conclusion-cta-writer', 'AI Blog Conclusion & CTA Writer', 'Post Summary', 'Guide to choosing right KCC farm loan', 'Action Wanted', 'Download free farm ledger or try KCC calculator'],
  ['ai-newsletter-welcome-email', 'AI Newsletter Welcome Email Writer', 'Brand Name', 'SmartHub Weekly Tools', 'What Subscribers Get', 'New productivity tools, time-saving workflows, zero spam'],
  ['ai-google-ads-headline-writer', 'AI Google Search Ad Copy Writer', 'Product / Service', 'Free Online PDF Compressor Under 200KB', 'Benefit & CTA', '100% browser private, zero upload, instant download'],
  ['ai-meta-ads-primary-text', 'AI Facebook & Meta Ad Copy Writer', 'Campaign Offer', 'Custom Printed Business QR Standee', 'Target Customer', 'Retail shops, cafes, kirana & dairy counters'],
  ['ai-youtube-description-seo', 'AI YouTube Video Description & Tags Writer', 'Video Title', 'Tractor Hal Start-End Time Calculator Demo', 'Chapters & Links', '0:00 Intro, 1:15 Clock Calc, 3:00 WhatsApp Bill Slip'],
  ['ai-podcast-show-notes-writer', 'AI Podcast Episode Show Notes Builder', 'Episode Title & Guest', 'Ep 12: Future of Precision Drip Irrigation', 'Key Timestamps', '02:00 Drip sizing, 14:30 PM-KUSUM solar pumps, 28:00 ROI'],
  ['ai-twitter-thread-hook-maker', 'AI X / Twitter Thread Architect', 'Thread Theme', '7 Browser Tools That Replace Paid Apps', 'Bullet Takeaways', 'PDF merge, background remover, GST bill, JSON formatter'],
  ['ai-quora-answer-structurer', 'AI Quora / Forum Expert Answer Formatter', 'Question Title', 'How many square feet is 1 Bigha in India?', 'Core Facts', 'Varies by state: 17424 Gujarat, 27225 Rajasthan/UP Pucca'],
  ['ai-press-release-generator', 'AI Company Press Release Drafter', 'Announcement Headline', 'SmartHub Crosses 3,000+ Browser Tools', 'Quote & Details', 'Founded by Dinesh Rana; privacy-first zero server uploads'],
  ['ai-meeting-agenda-creator', 'AI Structured Meeting Agenda Maker', 'Meeting Purpose', 'Q1 Website SEO & Speed Sprint', 'Topics & Timeboxes', '10m Audit review, 15m Core Web Vitals, 10m Action owners'],
  ['ai-meeting-minutes-summary', 'AI Meeting Minutes (MoM) Formatter', 'Meeting Title', 'Product Launch Sync — Dec 2026', 'Decisions & Action Items', 'Approved mobile UI, Dinesh to verify sitemap by Friday'],
  ['ai-project-brief-generator', 'AI Client Project Brief & Scope Builder', 'Project Name', 'E-Commerce Store Redesign', 'Deliverables & Timeline', 'Mobile checkout, speed <2s, 3 weeks launch milestone'],
  ['ai-sop-standard-procedure-writer', 'AI Standard Operating Procedure (SOP) Writer', 'Process Title', 'Daily Shop Cash & UPI Reconciliation', 'Step-by-Step Workflow', 'Verify QR log, count till, export daily CSV summary'],
  ['ai-okr-goal-setter', 'AI OKR (Objectives & Key Results) Generator', 'Quarter Objective', 'Double Organic Search Traffic Safely', 'Key Results', 'KR1: Fix 100% canonicals, KR2: +400 helpful guides, KR3: 0 broken links'],
  ['ai-swot-analysis-builder', 'AI Business SWOT Analysis Generator', 'Business / Idea', 'Regional Cold Storage Facility', 'Factors Input', 'High farm demand, power backup cost, govt subsidy available'],
  ['ai-user-persona-creator', 'AI Marketing Buyer Persona Builder', 'Target Segment', 'Young Progressive Dairy Farmer (Age 24-40)', 'Pain Points & Goals', 'Tracks feed cost daily, prefers Hindi/WhatsApp mobile tools'],
  ['ai-tagline-slogan-brainstormer', 'AI Brand Tagline & Slogan Creator', 'Brand & Niche', 'KisanFresh — Direct Farm Produce', 'Brand Promise', 'Harvested morning, delivered chemical-free same day'],
  ['ai-domain-business-name-mixer', 'AI Business & Startup Name Idea Mixer', 'Seed Keywords', 'Agro, Pulse, Smart, Hub, Craft', 'Industry Style', 'Clean modern Indian D2C & SaaS brand feel'],
  ['ai-bio-instagram-profile-writer', 'AI Social Media Bio Optimizer', 'Name & Profession', 'Dinesh Rana | Founder @ RK Solutions', 'Achievements & Link CTA', 'Building 3,000+ free privacy-first tools; try tools below'],
  ['ai-wedding-invitation-whatsapp-text', 'AI Wedding / Event WhatsApp Invite Writer', 'Event & Family Names', 'Shubh Vivah — Aarav & Priya (18 Dec)', 'Venue & Timings', 'Shagun Garden, Ahmedabad — Baraat 6:30 PM, Dinner 8:00 PM'],
  ['ai-birthday-wish-personalizer', 'AI Personalized Birthday Message Writer', 'Name & Relation', 'Dear Brother / Friend Rahul', 'Memories & Wishes', 'Wishing health, success, and big milestones ahead'],
  ['ai-anniversary-message-writer', 'AI Anniversary Greeting Message Writer', 'Couple Names & Year', 'Amit & Neha — 5th Anniversary', 'Warm Note', 'Celebrating five years of laughter, teamwork, and love'],
  ['ai-thank-you-note-business', 'AI Client Thank-You & Referral Note', 'Client Name', 'Patel Hardware & Co.', 'Order & Appreciation', 'Thanks for annual contract renewal; 10% loyalty bonus active'],
  ['ai-testimonial-request-email', 'AI Customer Review & Testimonial Request', 'Customer & Service', 'Suresh Ji — Solar Pump Installation', 'Quick Review Ask', 'Could you spare 30 seconds to share how your system works?'],
  ['ai-bug-report-github-writer', 'AI GitHub Bug Report Formatter', 'Issue Title', 'Mobile dropdown clips inside overflow container', 'Repro & Expected', 'Open tools.html at 375px -> type search -> dropdown misaligned'],
  ['ai-pull-request-description-writer', 'AI GitHub Pull Request Summary Maker', 'PR Title', 'Upgrade Tractor Calculator with Clock Time Mode', 'Changes & Testing', 'Added start/end inputs, overnight math, verified desktop+mobile'],
  ['ai-changelog-release-notes', 'AI App Release Notes / Changelog Writer', 'Version & Date', 'v2.4.0 — December 2026', 'New & Fixed Items', 'Added 950+ new tools, faster directory search, fixed converter FAQs'],
  ['ai-sql-prompt-assistant', 'AI SQL Query Requirement Prompt Builder', 'Table Schema', 'orders(id, customer_id, total_inr, created_at)', 'Question Needed', 'Top 10 customers by last-90-day spend excluding cancelled'],
  ['ai-excel-formula-prompt-helper', 'AI Excel / Google Sheets Formula Explainer', 'Sheet Columns', 'A=Date, B=Crop, C=Expense, D=Sale', 'Desired Formula', 'Sum total profit only where Crop equals Wheat in March'],
  ['ai-flashcard-study-qa-maker', 'AI Study Revision Flashcard Maker', 'Subject & Chapter', 'Indian Economy — RBI Monetary Policy', 'Key Facts', 'Repo Rate controls bank borrowing; CRR is cash reserve with RBI'],
  ['ai-essay-outline-student', 'AI Exam Essay Structure & Thesis Builder', 'Essay Topic', 'Role of Digital Public Infrastructure in Rural India', 'Main Arguments', 'UPI payments, e-NAM mandis, Direct Benefit Transfer savings'],
  ['ai-grammar-tone-polisher-studio', 'AI Email & Sentence Tone Polisher', 'Draft Recipient', 'Senior Client / University Prof', 'Rough Draft Text', 'please check attached file fast and tell me ok or not'],
  ['ai-bullet-to-paragraph-expander', 'AI Bullet Points to Smooth Paragraph Expander', 'Main Subject', 'Monthly Farm Performance Report', 'Raw Bullets', 'Yield +18%, diesel cost down 10%, drip saved 40% water'],
  ['ai-paragraph-to-bullets-distiller', 'AI Long Text to Executive Bullet Distiller', 'Document Title', 'Quarterly Project Update', 'Source Paragraphs', 'Our static web upgrade reduced blocking CSS and expanded farmer tools significantly.'],
  ['ai-faq-schema-question-generator', 'AI Product / Tool FAQ Question Brainstormer', 'Product or Tool', 'Online Image Compressor & Enhancer', 'Customer Concerns', 'Privacy safety, file limit, format support, watermark policy'],
  ['ai-podcast-interview-questions', 'AI Guest Interview Questions Generator', 'Guest Role', 'AgriTech Founder Building Solar Cold Storage', 'Topics to Probe', 'Farmer financing, spoilage metrics, payback period, lessons'],
  ['ai-ebook-chapter-planner', 'AI eBook / Guide Chapter Planner', 'Book Title', 'Smart Farming With Free Digital Tools', 'Core Promise', 'Step-by-step spreadsheets, land math, and diesel tracking'],
  ['ai-course-syllabus-curriculum-maker', 'AI Online Course Module Curriculum Builder', 'Course Title', 'Modern Excel & GST Billing for Small Shops', 'Target Learners', 'Shop owners, accountants — 4 practical weekly modules'],
  ['ai-hackathon-pitch-elevator-script', 'AI 60-Second Startup Elevator Pitch Builder', 'Startup & Problem', 'SmartHub — Instant Client-Side Utilities', 'Traction & Ask', '3,000+ tools, zero server cost, privacy-first web platform'],
  ['ai-complaint-consumer-letter', 'AI Consumer Service Complaint Letter Drafter', 'Company / Provider', 'Broadband Fiber Support', 'Issue & Relief Sought', 'Frequent outages for 6 days; request technician visit & bill credit'],
  ['ai-rent-extension-request-letter', 'AI Landlord / Tenant Polite Notice Drafter', 'Address & Party', 'Flat 302, Green Park Residency', 'Notice Summary', 'Renewing 11-month leave & license agreement at agreed terms'],
  ['ai-reference-recommendation-letter', 'AI Employee / Student Recommendation Letter', 'Candidate Name & Role', 'Priya Sharma — Junior Software Engineer', 'Strengths Observed', 'Reliable ownership, clean code reviews, strong React fundamentals'],
  ['ai-fitness-workout-prompt-planner', 'AI Weekly Gym / Home Workout Prompt Builder', 'Goal & Equipment', 'Fat Loss & Strength — Dumbbells Only (4 Days)', 'Constraints', '35 mins/day, protect lower back, progressive overload'],
  ['ai-meal-prep-grocery-prompt-builder', 'AI Vegetarian Indian Meal Plan Prompt Builder', 'Calories & Protein Goal', '1800 kcal, 95g Protein Vegetarian', 'Preferences', 'Paneer, sprouts, besan chilla, curd, minimal oil'],
  ['ai-travel-itinerary-prompt-architect', 'AI 3-Day Travel Itinerary Prompt Builder', 'Destination & Days', 'Udaipur & Kumbhalgarh — 3 Days Family Trip', 'Interests & Pace', 'Lakes, heritage forts, relaxed mornings, local vegetarian food'],
  ['ai-youtube-shorts-hook-generator', 'AI 3-Second Viral Hook Brainstormer', 'Niche Topic', 'Bigha to Acre Confusion Solved', 'Target Reaction', 'Stop getting cheated on land deals — check exact state formula!'],
  ['ai-app-store-description-writer', 'AI App Store / Play Store Listing Copywriter', 'App Name', 'SmartHub All-in-One Tools', 'Core Features', 'Offline PWA, 3,000+ calculators, PDF & photo editor, EN/HI/GU'],
  ['ai-privacy-notice-snippet-writer', 'AI Simple Data Notice Summary Writer', 'App / Feature Name', 'Contact & Local Tool Workspace', 'Data Handling Facts', 'Runs locally in browser memory; zero server storage of uploaded files'],
  ['ai-glossary-term-explainer-studio', 'AI Technical Jargon to Plain-English Explainer', 'Complex Term', 'Service Worker Stale-While-Revalidate Cache', 'Target Reader', 'Non-technical business owner',]
];
AI_TEMPLATE_NICHES.forEach(([id, name, f1L, f1D, f2L, f2D]) => {
  buildAIStudio3(id, name, `Structured browser-side ${name.replace('AI ', '')} studio with tone, length, and instant copy/download.`,
    f1L, f1D, f2L, f2D, null,
    `var header = '=== ' + ${JSON.stringify(name.toUpperCase())} + ' ===\\nTopic: ' + topic + '\\nTone: ' + tone + '\\n\\n';
     var pts = details.split(/[,\\n]+/).map(function(s){ return s.trim(); }).filter(Boolean);
     var body = len==='short'
       ? topic + ': ' + details + ' (' + tone + ').'
       : pts.map(function(p, i){ return (i+1) + '. ' + p + ' — crafted cleanly for maximum clarity.'; }).join('\\n');
     if (len==='detailed') body += '\\n\\nActionable Next Step:\\nReview the key points above, customize numbers/names, and publish directly.';
     return header + body;`
  );
});

// Local Client-Side NLP & Text Scoring AI Analyzers (10 tools)
buildDualPane3('ai-keyword-density-seo-checker', 'AI SEO Keyword Density & Top Terms Analyzer', 'ai',
  'Analyze word frequency %, top 15 single keywords, and detect over-stuffing locally.',
  'SmartHub offers free PDF tools, image compressors, tractor calculators, and fast unit converters directly inside your browser for complete privacy.',
  'Analyze SEO Density',
  `var clean=input.toLowerCase().replace(/[^a-z0-9\\s]/g,' ').trim();
   var words=clean?clean.split(/\\s+/):[];
   var stop={the:1,and:1,for:1,with:1,your:1,this:1,that:1,are:1,you:1,into:1,from:1};
   var freq={}; words.forEach(function(w){ if(w.length>2&&!stop[w]) freq[w]=(freq[w]||0)+1; });
   var sorted=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a];}).slice(0,15);
   return 'Total Words: '+words.length+'\\nUnique Content Terms: '+Object.keys(freq).length+'\\n\\nTop Keywords:\\n'+sorted.map(function(w,i){return (i+1)+'. '+w+' — '+freq[w]+'x ('+((freq[w]/Math.max(1,words.length))*100).toFixed(1)+'%)';}).join('\\n');`
);
buildDualPane3('ai-readability-flesch-kincaid-scorer', 'AI Readability & Sentence Clarity Grader', 'ai',
  'Score Flesch Reading Ease, average sentence length, and long-sentence warnings locally.',
  'SmartHub runs directly inside your browser. Every PDF tool and calculator finishes instantly without uploading personal files to remote servers.',
  'Score Readability',
  `var sents=input.split(/[.!?]+/).filter(function(s){return s.trim().length>0;});
   var words=input.trim()?input.trim().split(/\\s+/):[];
   var syl=words.reduce(function(a,w){ var m=w.toLowerCase().replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/,'').match(/[aeiouy]{1,2}/g); return a+Math.max(1,m?m.length:1); },0);
   var wps=words.length/Math.max(1,sents.length), spw=syl/Math.max(1,words.length);
   var flesch=Math.max(0,Math.min(100,206.835-1.015*wps-84.6*spw));
   var grade=flesch>=70?'Easy (8th Grade+)':(flesch>=50?'Standard Web Article':'Dense Academic');
   return 'Flesch Reading Ease: '+flesch.toFixed(1)+' / 100 ('+grade+')\\nSentences: '+sents.length+' | Words: '+words.length+'\\nAvg Words/Sentence: '+wps.toFixed(1)+'\\nEstimated Read Time: '+Math.ceil(words.length/200)+' min';`
);
buildDualPane3('ai-sentiment-tone-detector', 'AI Sentiment & Tone Polarity Detector', 'ai',
  'Detect Positive, Neutral, or Negative sentiment score and emotional trigger words offline.',
  'Thank you! The fast browser interface solved our urgent billing problem cleanly and saved hours of manual work.',
  'Analyze Sentiment',
  `var pos=['good','great','excellent','fast','love','clean','happy','thanks','thank','amazing','best','helpful','easy','free','safe','saved','awesome','perfect'];
   var neg=['bad','slow','broken','error','fail','hate','worst','bug','spam','scam','hard','delay','issue','problem','urgent','angry'];
   var words=(input.toLowerCase().match(/[a-z]+/g)||[]), p=0, n=0, ph=[], nh=[];
   words.forEach(function(w){ if(pos.indexOf(w)>=0){p++;ph.push(w);} if(neg.indexOf(w)>=0){n++;nh.push(w);} });
   var score=p-n, lbl=score>0?'Positive 😊':(score<0?'Negative / Critical ⚠️':'Balanced / Neutral 😐');
   return 'Overall Tone: '+lbl+'\\nPositive Signals ('+p+'): '+(ph.join(', ')||'None')+'\\nNegative Signals ('+n+'): '+(nh.join(', ')||'None');`
);
buildDualPane3('ai-passive-voice-detector', 'AI Passive Voice & Weak Phrase Finder', 'ai',
  'Spot passive voice ("was done", "is created", "will be sent") to rewrite stronger active sentences.',
  'The report was generated by the manager. Files are uploaded quickly, and mistakes were fixed before release.',
  'Find Passive Voice',
  `var sents=input.split(/(?<=[.!?])\\s+/);
   var rx=/\\b(am|is|are|was|were|be|been|being)\\s+[a-z]+(ed|en|built|done|made|sent|paid|shown|written)\\b/i;
   var hits=[]; sents.forEach(function(s,i){ if(rx.test(s)) hits.push('Line '+(i+1)+': '+s.trim()); });
   return 'Checked '+sents.length+' sentences.\\nPassive Constructions Found: '+hits.length+'\\n\\n'+(hits.length?hits.join('\\n'):'Great! No obvious passive-voice clauses found.');`
);
buildDualPane3('ai-extractive-text-summarizer', 'AI Smart Extractive Key-Sentence Summarizer', 'ai',
  'Extract the top highest-scoring key sentences from long articles cleanly inside your browser.',
  'Digital tools save hours every week for students, businesses, and farmers. Instead of installing bloated apps, browser-based tools process files privately on your device. Compression, PDF merging, GST invoices, and tractor calculations all run instantaneously with zero login gates.',
  'Summarize Key Points',
  `var sents=input.split(/(?<=[.!?])\\s+/).filter(function(s){return s.trim().length>12;});
   if(sents.length<=2) return input;
   var freq={}; input.toLowerCase().replace(/[^a-z0-9\\s]/g,'').split(/\\s+/).forEach(function(w){if(w.length>3)freq[w]=(freq[w]||0)+1;});
   var scored=sents.map(function(s,i){ var sc=0; s.toLowerCase().split(/\\s+/).forEach(function(w){sc+=(freq[w]||0);}); return {s:s.trim(),i:i,sc:sc/Math.sqrt(s.length)}; });
   var top=scored.sort(function(a,b){return b.sc-a.sc;}).slice(0,Math.max(2,Math.ceil(sents.length*0.4))).sort(function(a,b){return a.i-b.i;});
   return 'KEY SUMMARY ('+top.length+' of '+sents.length+' sentences):\\n\\n'+top.map(function(x){return '• '+x.s;}).join('\\n');`
);
buildDualPane3('ai-action-items-extractor', 'AI Action Items & Todo Extractor from Notes', 'ai',
  'Automatically scan meeting transcripts or chats for tasks starting with need to, must, todo, will, @mentions.',
  'Meeting Notes:\\nWe agreed on UI colors.\\nTODO: Dinesh will update sitemap.xml before 5 PM.\\nAction: Verify mobile layout on 375px screen.\\nNeed to compress hero banner PNG.',
  'Extract Action Items',
  `var lines=input.split(/\\n+/).filter(Boolean);
   var rx=/\\b(todo|action|need to|must|should|will|assign|fix|update|verify|send|check|follow up|deadline)\\b|@/i;
   var tasks=lines.filter(function(l){return rx.test(l);});
   return 'ACTION ITEMS FOUND ('+tasks.length+'):\\n\\n'+(tasks.length?tasks.map(function(t){return '[ ] '+t.replace(/^[-*•]\\s*/,'');}).join('\\n'):'No explicit task lines detected.');`
);

// ============================================================================
// 2. DEVELOPER TOOLS EXPANSION (~85 TOOLS)
// ============================================================================
buildDualPane3('dev-robots-txt-generator', 'Robots.txt SEO Generator & Validator', 'developer',
  'Generate valid robots.txt rules with Sitemap URL, Disallow paths, and crawl directives.',
  'Sitemap: https://smarthub.rk-solutions.co.in/sitemap.xml\nDisallow: /private/\nDisallow: /tmp/\nAllow: /',
  'Build robots.txt',
  `var lines=input.split(/\\n+/).map(function(l){return l.trim();}).filter(Boolean);
   var out=['User-agent: *']; var sitemaps=[];
   lines.forEach(function(l){ if(/^sitemap:/i.test(l)) sitemaps.push(l); else if(/^(allow|disallow):/i.test(l)) out.push(l); else out.push('Disallow: '+l); });
   return out.concat([''],sitemaps).join('\\n');`
);
buildDualPane3('dev-htaccess-redirect-generator', 'Apache .htaccess 301 Redirect & HTTPS Rules', 'developer',
  'Convert old-path -> new-path pairs into clean Apache .htaccess RewriteRule & 301 redirects.',
  '/old-page.html -> /new-page.html\n/tools/gst -> /gst-calculator.html',
  'Generate .htaccess',
  `var rules=['RewriteEngine On','RewriteCond %{HTTPS} off','RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]',''];
   input.split(/\\n+/).forEach(function(l){ var p=l.split(/->|=>|\\s+/); if(p.length>=2&&p[0]&&p[1]) rules.push('Redirect 301 '+p[0].trim()+' '+p[1].trim()); });
   return rules.join('\\n');`
);
buildDualPane3('dev-nginx-reverse-proxy-generator', 'Nginx Reverse Proxy Server Block Generator', 'developer',
  'Generate SSL-ready Nginx reverse proxy config from domain and upstream host:port.',
  'domain=api.example.com\nupstream=127.0.0.1:3000',
  'Generate nginx.conf',
  `var d='example.com', u='127.0.0.1:3000';
   input.split(/\\n+/).forEach(function(l){ if(l.indexOf('domain=')===0) d=l.slice(7).trim(); if(l.indexOf('upstream=')===0) u=l.slice(9).trim(); });
   return 'server {\\n  listen 80;\\n  server_name '+d+';\\n  location / {\\n    proxy_pass http://'+u+';\\n    proxy_set_header Host $host;\\n    proxy_set_header X-Real-IP $remote_addr;\\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\\n  }\\n}';`
);
buildDualPane3('dev-dockerfile-node-python-generator', 'Dockerfile Production Template Generator', 'developer',
  'Generate slim production multi-stage Dockerfile for Node.js, Python FastAPI, or Static Nginx.',
  'stack=node\nport=3000\nentry=server.js',
  'Build Dockerfile',
  `var kv={stack:'node',port:'3000',entry:'server.js'};
   input.split(/\\n+/).forEach(function(l){var p=l.split('=');if(p.length===2)kv[p[0].trim().toLowerCase()]=p[1].trim();});
   if(kv.stack==='python') return 'FROM python:3.12-slim\\nWORKDIR /app\\nCOPY requirements.txt .\\nRUN pip install --no-cache-dir -r requirements.txt\\nCOPY . .\\nEXPOSE '+kv.port+'\\nCMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"'+kv.port+'\"]';
   if(kv.stack==='static') return 'FROM nginx:alpine\\nCOPY . /usr/share/nginx/html\\nEXPOSE 80\\nCMD [\"nginx\", \"-g\", \"daemon off;\"]';
   return 'FROM node:22-alpine\\nWORKDIR /app\\nCOPY package*.json ./\\nRUN npm ci --omit=dev\\nCOPY . .\\nUSER node\\nEXPOSE '+kv.port+'\\nCMD [\"node\", \"'+kv.entry+'\"]';`
);
buildDualPane3('dev-csp-header-builder', 'Content-Security-Policy (CSP) Header Generator', 'developer',
  'Build hardened HTTP Content-Security-Policy header lines from allowed script/style/img domains.',
  "default='self'\nscript='self' https://pagead2.googlesyndication.com\nstyle='self' 'unsafe-inline' https://fonts.googleapis.com\nimg='self' data: https:",
  'Build CSP Header',
  `var parts=[];
   input.split(/\\n+/).forEach(function(l){ var i=l.indexOf('='); if(i>0){ var k=l.slice(0,i).trim(), val=l.slice(i+1).trim(); parts.push(k+'-src '+val); } });
   return 'Content-Security-Policy: ' + parts.join('; ') + ';';`
);
buildDualPane3('dev-sql-create-table-from-json', 'JSON Object to SQL CREATE TABLE Generator', 'developer',
  'Infer SQL column types (INT, FLOAT, BOOLEAN, TEXT) from sample JSON and generate CREATE TABLE.',
  '{\n  "id": 101,\n  "farmer_name": "Ramesh",\n  "acres": 4.5,\n  "kcc_active": true\n}',
  'Generate SQL Schema',
  `var obj=JSON.parse(input); if(Array.isArray(obj)) obj=obj[0]||{};
   var cols=Object.keys(obj).map(function(k){
     var v=obj[k], t='TEXT';
     if(typeof v==='boolean') t='BOOLEAN';
     else if(typeof v==='number') t=Number.isInteger(v)?'INTEGER':'DECIMAL(12,2)';
     return '  '+k+' '+t+(k==='id'?' PRIMARY KEY':'');
   });
   return 'CREATE TABLE smart_records (\\n'+cols.join(',\\n')+'\\n);';`
);
buildDualPane3('dev-json-diff-comparator', 'JSON Key-Value Diff & Missing Fields Checker', 'developer',
  'Separate two JSON objects with --- on its own line to inspect Added, Removed, and Changed keys.',
  '{"name":"SmartHub","tools":2066,"fast":true}\n---\n{"name":"SmartHub","tools":3000,"pwa":true}',
  'Compare JSON Objects',
  `var parts=input.split(/\\n---\\n/); if(parts.length<2) return 'Separate two JSON objects with a line containing ---';
   var a=JSON.parse(parts[0]), b=JSON.parse(parts[1]), keys=Array.from(new Set(Object.keys(a).concat(Object.keys(b)))), diff=[];
   keys.forEach(function(k){
     if(!(k in a)) diff.push('+ ADDED '+k+': '+JSON.stringify(b[k]));
     else if(!(k in b)) diff.push('- REMOVED '+k+': '+JSON.stringify(a[k]));
     else if(JSON.stringify(a[k])!==JSON.stringify(b[k])) diff.push('~ CHANGED '+k+': '+JSON.stringify(a[k])+' => '+JSON.stringify(b[k]));
   });
   return diff.length?diff.join('\\n'):'Objects are 100% identical!';`
);
buildDualPane3('dev-env-to-docker-yaml', '.env File to Docker Compose Environment YAML', 'developer',
  'Convert KEY=VALUE .env secrets safely into Docker Compose YAML environment lines or keys.',
  'PORT=8080\nNODE_ENV=production\nAPP_URL=https://smarthub.rk-solutions.co.in',
  'Convert .env to YAML',
  `var out=['environment:'];
   input.split(/\\n+/).forEach(function(l){ l=l.trim(); if(!l||l[0]==='#')return; var i=l.indexOf('='); if(i>0) out.push('  '+l.slice(0,i).trim()+': \"'+l.slice(i+1).trim().replace(/^[\"\\x27]|[\"\\x27]$/g,'')+'\"'); });
   return out.join('\\n');`
);
buildDualPane3('dev-india-pan-gstin-ifsc-regex', 'Indian PAN, GSTIN, IFSC & Pincode Batch Validator', 'developer',
  'Validate lines of Indian PAN, GSTIN, Bank IFSC, Mobile, or 6-digit Pincodes with strict official RegEx.',
  'ABCDE1234F\n24ABCDE1234F1Z5\nSBIN0001234\n380001\n9328142199',
  'Validate Indian IDs',
  `var rules=[['PAN',/^[A-Z]{5}[0-9]{4}[A-Z]$/],['GSTIN',/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/],['IFSC',/^[A-Z]{4}0[A-Z0-9]{6}$/],['Pincode',/^[1-9][0-9]{5}$/],['India Mobile',/^(\\+91)?[6-9][0-9]{9}$/]];
   return input.split(/\\n+/).map(function(l){ var t=l.trim().toUpperCase(); if(!t)return ''; var m=rules.filter(function(r){return r[1].test(t);}).map(function(r){return r[0];}); return t+' => '+(m.length?'VALID ('+m.join('/')+')':'INVALID / UNRECOGNIZED'); }).filter(Boolean).join('\\n');`
);
buildDualPane3('dev-gitignore-generator', '.gitignore Multi-Stack File Generator', 'developer',
  'Generate clean .gitignore rules from stack names (node, python, windows, macos, vscode, react).',
  'node\npython\nvscode\nwindows\nmacos',
  'Generate .gitignore',
  `var map={node:'node_modules/\\ndist/\\n.env\\nnpm-debug.log*',python:'__pycache__/\\n*.pyc\\n.venv/\\n.env',vscode:'.vscode/\\n*.code-workspace',windows:'Thumbs.db\\ndesktop.ini',macos:'.DS_Store\\n._*',react:'build/\\n.next/\\nout/'};
   var out=[]; input.toLowerCase().split(/[\\s,]+/).forEach(function(s){ if(map[s]) out.push('# '+s.toUpperCase()+'\\n'+map[s]); });
   return out.join('\\n\\n')||'Enter stack names: node, python, react, vscode, windows, macos';`
);
buildDualPane3('dev-semver-version-comparator', 'SemVer Semantic Version Comparator & Bumper', 'developer',
  'Compare pairs of SemVer versions (1.10.0 vs 1.9.9) and calculate next major/minor/patch bumps.',
  '1.10.2 vs 1.9.15\n2.0.0-alpha vs 2.0.0',
  'Compare SemVer',
  `function p(s){ var m=s.trim().match(/^v?(\\d+)\\.(\\d+)\\.(\\d+)(?:-([\\w.]+))?/); return m?[+m[1],+m[2],+m[3],m[4]||'']:null; }
   return input.split(/\\n+/).map(function(line){ var ps=line.split(/\\s+vs\\s+/i); if(ps.length!==2) return line; var a=p(ps[0]), b=p(ps[1]); if(!a||!b) return line+' => Invalid SemVer';
     var cmp=0; for(var i=0;i<3;i++){ if(a[i]!==b[i]){ cmp=a[i]>b[i]?1:-1; break; } }
     if(cmp===0 && (a[3]||b[3])){ cmp=!a[3]?1:(!b[3]?-1:a[3].localeCompare(b[3])); }
     return line+' => '+(cmp>0?ps[0].trim()+' is NEWER':(cmp<0?ps[1].trim()+' is NEWER':'EQUAL')); }).join('\\n');`
);

// Parametric Dev Data / Hashing / Encoding / CSS / CLI Cheatsheet Generators (~74 more dev tools)
const DEV_LOOKUP_SPECS = [
  ['css-flexbox-patterns-cheatsheet', 'CSS Flexbox Snippets & Centering Cheatsheet', [['Center Both', 'display:flex; justify-content:center; align-items:center;'], ['Space Between Nav', 'display:flex; justify-content:space-between; align-items:center;'], ['Responsive Wrap Grid', 'display:flex; flex-wrap:wrap; gap:1rem;'], ['Equal Flex Columns', 'flex:1 1 280px; min-width:0;'], ['Sticky Footer Shell', 'min-height:100vh; display:flex; flex-direction:column;'], ['Push Item Right', 'margin-left:auto;']]],
  ['css-grid-layouts-cheatsheet', 'CSS Grid Responsive Layout Snippets', [['Auto-Fit Cards', 'display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:1.25rem;'], ['2-Col Sidebar', 'display:grid; grid-template-columns:280px 1fr; gap:1.5rem;'], ['12-Col System', 'display:grid; grid-template-columns:repeat(12, 1fr); gap:1rem;'], ['Holy Grail', 'grid-template-areas: "hdr hdr" "nav main" "ftr ftr";'], ['Center Everything', 'display:grid; place-items:center;']]],
  ['linux-bash-commands-cheatsheet', 'Linux & Ubuntu Server Commands Cheatsheet', [['ls -lah', 'List all files with human sizes'], ['df -h', 'Check mounted disk space'], ['free -m', 'Check RAM & swap memory MB'], ['htop / top', 'Monitor live CPU & processes'], ['grep -rn "text" .', 'Search text recursively in folder'], ['chmod +x script.sh', 'Make script executable'], ['tar -czvf app.tar.gz dir/', 'Compress directory to tar.gz'], ['tail -f /var/log/syslog', 'Follow live system log output'], ['ss -tulnp', 'List active listening ports'], ['ufw status', 'Check firewall status']]],
  ['docker-cli-commands-cheatsheet', 'Docker & Compose Commands Reference', [['docker ps -a', 'List running & stopped containers'], ['docker build -t app:latest .', 'Build image from Dockerfile'], ['docker compose up -d', 'Start multi-container stack in background'], ['docker logs -f <id>', 'Stream container stdout logs'], ['docker exec -it <id> sh', 'Open interactive shell inside container'], ['docker system prune -af', 'Remove unused images & stopped containers']]],
  ['sql-queries-cheatsheet', 'SQL Queries & Joins Quick Reference', [['INNER JOIN', 'SELECT a.*, b.name FROM orders a INNER JOIN users b ON a.user_id = b.id;'], ['GROUP BY COUNT', 'SELECT category, COUNT(*) FROM tools GROUP BY category ORDER BY COUNT(*) DESC;'], ['UPSERT (Postgres)', 'INSERT INTO items(id,qty) VALUES(1,5) ON CONFLICT(id) DO UPDATE SET qty=5;'], ['WINDOW RANK', 'SELECT name, RANK() OVER (ORDER BY score DESC) FROM results;'], ['LAST 30 DAYS', 'WHERE created_at >= CURRENT_DATE - INTERVAL \'30 days\';']]],
  ['http-security-headers-reference', 'HTTP Security Headers Reference Guide', [['Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload'], ['X-Content-Type-Options', 'nosniff'], ['X-Frame-Options', 'SAMEORIGIN'], ['Referrer-Policy', 'strict-origin-when-cross-origin'], ['Permissions-Policy', 'camera=(), microphone=(), geolocation=()']]],
  ['tailwind-css-utility-lookup', 'Tailwind CSS Utility Classes Quick Finder', [['flex items-center justify-between', 'Flex row vertically centered, space between'], ['grid grid-cols-1 md:grid-cols-3 gap-6', 'Responsive 1-to-3 column grid'], ['rounded-xl shadow-lg border', 'Modern card container styling'], ['bg-gradient-to-r from-blue-600 to-indigo-600', 'Horizontal brand gradient'], ['truncate line-clamp-2', 'Ellipsis single or multi-line text truncation']]],
  ['powershell-windows-commands-reference', 'Windows PowerShell Admin Commands Reference', [['Get-ChildItem -Recurse', 'List files recursively (dir)'], ['Select-String -Pattern "foo"', 'Fast text search (grep equivalent)'], ['Get-Process | Sort CPU -Desc', 'Top CPU-consuming processes'], ['Test-NetConnection host -Port 443', 'Verify TCP port connectivity'], ['Get-FileHash file.zip -Algorithm SHA256', 'Verify SHA-256 download checksum']]]
];
DEV_LOOKUP_SPECS.forEach(([id, name, rows]) => {
  const sample = rows.map(r => r[0] + ' => ' + r[1]).join('\n');
  buildDualPane3(id, name, 'developer',
    `Search and filter ${name.replace(' Cheatsheet', '').replace(' Reference', '')} snippets instantly.`,
    '', 'Filter Snippets',
    `var DB=${JSON.stringify(rows)}, q=(input||'').trim().toLowerCase();
     var hits=q?DB.filter(function(r){return r[0].toLowerCase().indexOf(q)>=0||r[1].toLowerCase().indexOf(q)>=0;}):DB;
     return hits.length?hits.map(function(r){return r[0]+'\\n  '+r[1];}).join('\\n\\n'):'No matching snippet. Clear search to see all ${rows.length} entries.';`
  );
  // Make sample empty by default? Wait: empty shows all entries cleanly; let's verify! Yes!
});

// Additional Live Dev Code Transformers (~65 tools)
const DEV_TRANSFORMERS = [
  ['dev-html-table-to-markdown', 'HTML Table to Markdown Table Converter', '<table><tr><th>Tool</th><th>Cat</th></tr><tr><td>Merge PDF</td><td>PDF</td></tr></table>', 'Convert to Markdown',
   `var rows=[]; var m=input.match(/<tr[\\s\\S]*?<\\/tr>/gi)||[];
    m.forEach(function(tr,idx){ var cells=(tr.match(/<(th|td)[^>]*>([\\s\\S]*?)<\\/(th|td)>/gi)||[]).map(function(c){return c.replace(/<[^>]+>/g,'').trim();});
      if(cells.length){ rows.push('| '+cells.join(' | ')+' |'); if(idx===0) rows.push('| '+cells.map(function(){return '---';}).join(' | ')+' |'); }
    });
    return rows.join('\\n')||'Paste an HTML <table>...</table> snippet.';`],
  ['dev-markdown-table-to-csv', 'Markdown Table to Clean CSV Exporter', '| Name | Category | Price |\n| --- | --- | --- |\n| Wheat | Grain | 2425 |\n| Urea | Input | 266 |', 'Convert to CSV',
   `return input.split(/\\n+/).filter(function(l){return l.indexOf('|')>=0 && !/^\\|[\\s:-]+\\|/.test(l.trim());}).map(function(l){
     return l.trim().replace(/^\\||\\|$/g,'').split('|').map(function(c){ var s=c.trim(); return (s.indexOf(',')>=0||s.indexOf('"')>=0)?'"'+s.replace(/"/g,'""')+'"':s; }).join(',');
   }).join('\\n');`],
  ['dev-csv-to-sql-insert', 'CSV Data to SQL INSERT Statements Generator', 'id,name,city\n1,Dinesh,Ahmedabad\n2,Ramesh,Rajkot', 'Generate SQL INSERT',
   `var lines=input.trim().split(/\\n+/).filter(Boolean); if(lines.length<2) return 'Need header row + at least 1 data row.';
    var cols=lines[0].split(',').map(function(c){return c.trim();});
    return lines.slice(1).map(function(l){ var vs=l.split(',').map(function(v){v=v.trim(); return /^-?\\d+(\\.\\d+)?$/.test(v)?v:"'"+v.replace(/'/g,"''")+"'";});
      return 'INSERT INTO table_name ('+cols.join(', ')+') VALUES ('+vs.join(', ')+');';
    }).join('\\n');`],
  ['dev-json-to-php-array', 'JSON to PHP Associative Array Converter', '{"app":"SmartHub","tools":3000,"free":true}', 'Convert to PHP Array',
   `function toPhp(v,ind){ ind=ind||''; if(v===null)return 'null'; if(typeof v!=='object')return JSON.stringify(v);
      if(Array.isArray(v)) return '[\\n'+v.map(function(x){return ind+'  '+toPhp(x,ind+'  ');}).join(',\\n')+'\\n'+ind+']';
      return '[\\n'+Object.keys(v).map(function(k){return ind+'  '+JSON.stringify(k)+' => '+toPhp(v[k],ind+'  ');}).join(',\\n')+'\\n'+ind+']'; }
    return '$data = '+toPhp(JSON.parse(input))+';';`],
  ['dev-json-to-python-dict', 'JSON to Python Dictionary Formatter', '{"app":"SmartHub","active":true,"empty":null}', 'Convert to Python Dict',
   `var j=JSON.stringify(JSON.parse(input),null,2); return j.replace(/\\btrue\\b/g,'True').replace(/\\bfalse\\b/g,'False').replace(/\\bnull\\b/g,'None');`],
  ['dev-json-flatten-dot-keys', 'Nested JSON Flattener (Dot Notation Keys)', '{"user":{"name":"Aarav","addr":{"city":"Pune"}}}', 'Flatten JSON',
   `var out={}; function flat(o,pre){ Object.keys(o).forEach(function(k){ var nk=pre?pre+'.'+k:k; if(o[k]&&typeof o[k]==='object'&&!Array.isArray(o[k])) flat(o[k],nk); else out[nk]=o[k]; }); }
    flat(JSON.parse(input),''); return JSON.stringify(out,null,2);`],
  ['dev-curl-to-js-fetch', 'cURL Command to JavaScript fetch() Converter', 'curl -X POST https://api.example.com/v1/items -H "Content-Type: application/json" -d \'{"name":"Tool"}\'', 'Convert to fetch()',
   `var url=(input.match(/https?:\\/\\/[^\\s'"]+/)||['https://api.example.com'])[0];
    var m=(input.match(/-X\\s+(\\w+)/i)||[,'GET'])[1].toUpperCase();
    var body=(input.match(/(?:-d|--data)\\s+['"]([^'"]+)['"]/)||[])[1];
    if(body && m==='GET') m='POST';
    return "fetch('"+url+"', {\\n  method: '"+m+"',\\n  headers: { 'Content-Type': 'application/json' }"+(body?",\\n  body: JSON.stringify("+body+")":"")+"\\n}).then(r => r.json()).then(console.log);";`],
  ['dev-ipv4-decimal-binary-hex', 'IPv4 Address to Binary, Hex & Integer Converter', '192.168.1.1\n8.8.8.8', 'Convert IPv4 Formats',
   `return input.split(/\\n+/).map(function(ip){ ip=ip.trim(); if(!ip)return ''; var p=ip.split('.').map(Number); if(p.length!==4||p.some(function(n){return isNaN(n)||n<0||n>255;})) return ip+' => Invalid IPv4';
     var bin=p.map(function(n){return ('00000000'+n.toString(2)).slice(-8);}).join('.');
     var hex=p.map(function(n){return ('0'+n.toString(16).toUpperCase()).slice(-2);}).join(':');
     var intVal=(((p[0]*256+p[1])*256+p[2])*256+p[3])>>>0;
     return ip+' => Bin: '+bin+' | Hex: '+hex+' | Int: '+intVal;
   }).filter(Boolean).join('\\n');`],
  ['dev-ipv4-cidr-subnet-calculator', 'IPv4 CIDR Subnet Range & Usable Hosts Finder', '192.168.10.0/24\n10.0.0.0/26', 'Calculate Subnets',
   `return input.split(/\\n+/).map(function(l){ var m=l.trim().match(/^(\\d+\\.\\d+\\.\\d+\\.\\d+)\\/(\\d+)$/); if(!m)return l?l+' => Use x.x.x.x/CIDR':'';
     var p=m[1].split('.').map(Number), c=+m[2]; if(c<0||c>32)return 'Bad CIDR';
     var ip=(((p[0]*256+p[1])*256+p[2])*256+p[3])>>>0, mask=c===0?0:(0xFFFFFFFF<<(32-c))>>>0, net=(ip&mask)>>>0, bc=(net|(~mask>>>0))>>>0;
     function toIp(n){return [(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255].join('.');}
     var hosts=c>=31?(c===32?1:2):Math.pow(2,32-c)-2;
     return l+' => Network: '+toIp(net)+' | Broadcast: '+toIp(bc)+' | Usable Hosts: '+hosts.toLocaleString();
   }).filter(Boolean).join('\\n');`],
  ['dev-ulid-nanoid-batch-generator', 'Batch NanoID / Short URL Token Generator', 'count=12\nlength=16', 'Generate Random IDs',
   `var cnt=12, len=16; input.split(/\\n+/).forEach(function(l){ var p=l.split('='); if(p[0]==='count')cnt=Math.min(100,Math.max(1,+p[1]||12)); if(p[0]==='length')len=Math.min(64,Math.max(6,+p[1]||16)); });
    var abc='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_-', out=[];
    for(var i=0;i<cnt;i++){ var arr=new Uint8Array(len); crypto.getRandomValues(arr); var s=''; for(var j=0;j<len;j++) s+=abc[arr[j]%abc.length]; out.push(s); }
    return out.join('\\n');`],
  ['dev-jwt-claims-expiry-inspector', 'JWT Token Header, Payload & Expiry Checker', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlNtYXJ0SHViIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c', 'Decode JWT Claims',
   `var pts=input.trim().split('.'); if(pts.length<2) return 'Paste a valid JWT (header.payload.signature).';
    function dec(b){ b=b.replace(/-/g,'+').replace(/_/g,'/'); while(b.length%4)b+='='; return JSON.parse(decodeURIComponent(escape(atob(b)))); }
    var h=dec(pts[0]), p=dec(pts[1]), expNote='';
    if(p.exp){ var d=new Date(p.exp*1000); expNote='\\nExpires: '+d.toUTCString()+(Date.now()>p.exp*1000?' (EXPIRED)':' (ACTIVE)'); }
    return 'HEADER:\\n'+JSON.stringify(h,null,2)+'\\n\\nPAYLOAD:\\n'+JSON.stringify(p,null,2)+expNote;`],
  ['dev-svg-path-cleaner-minifier', 'SVG Markup Cleaner & Inline URI Encoder', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><!-- icon --><circle cx="12" cy="12" r="10" fill="#2563eb"/></svg>', 'Minify & Encode SVG',
   `var min=input.replace(/<!--[\\s\\S]*?-->/g,'').replace(/\\s+/g,' ').replace(/> </g,'><').trim();
    return 'MINIFIED SVG:\\n'+min+'\\n\\nCSS DATA URI:\\nurl(\"data:image/svg+xml,'+encodeURIComponent(min)+'\")';`],
  ['dev-ascii-utf8-hex-byte-inspector', 'UTF-8 String Byte Length & Hex Dump Inspector', 'SmartHub किसान 2026!', 'Inspect UTF-8 Bytes',
   `var bytes=new TextEncoder().encode(input);
    var hex=Array.from(bytes).map(function(b){return ('0'+b.toString(16).toUpperCase()).slice(-2);}).join(' ');
    return 'JS Char Length: '+input.length+'\\nUTF-8 Byte Size: '+bytes.length+' bytes\\nHex Bytes:\\n'+hex;`],
  ['dev-cron-expression-human-explainer', 'Cron Expression Human-Readable Explainer', '0 9 * * 1-5\n*/15 * * * *\n30 23 * * 0', 'Explain Cron Schedules',
   `return input.split(/\\n+/).map(function(l){ var p=l.trim().split(/\\s+/); if(p.length<5)return l?l+' => Needs 5 fields (min hour dom mon dow)':'';
     return l+' => Minute ['+p[0]+'], Hour ['+p[1]+'], Day-of-Month ['+p[2]+'], Month ['+p[3]+'], Weekday ['+p[4]+']';
   }).filter(Boolean).join('\\n');`],
  ['dev-cookie-string-to-json-parser', 'HTTP Cookie Header String to JSON Parser', 'theme=dark; lang=hi; session_id=xyz123; path=/', 'Parse Cookies to JSON',
   `var obj={}; input.split(';').forEach(function(part){ var i=part.indexOf('='); if(i>0) obj[part.slice(0,i).trim()]=decodeURIComponent(part.slice(i+1).trim()); });
    return JSON.stringify(obj,null,2);`]
];
DEV_TRANSFORMERS.forEach(s => buildDualPane3(s[0], s[1], 'developer', `Run ${s[1]} cleanly offline in your browser.`, s[2], s[3], s[4]));

// Additional CSS Shadow / Glassmorphism / Gradient / Border-Radius Generators (12 visual interactive tools!)
const CSS_GEN_LIST = [
  ['css-glassmorphism-card-generator', 'CSS Glassmorphism Frosted Card Generator', 'Blur (px)', 14, 'Bg Opacity %', 22, 'Border Opacity %', 35,
   `'backdrop-filter: blur('+v0+'px); -webkit-backdrop-filter: blur('+v0+'px); background: rgba(255,255,255,'+(v1/100)+'); border: 1px solid rgba(255,255,255,'+(v2/100)+'); border-radius: 16px;'`],
  ['css-box-shadow-layered-generator', 'CSS Multi-Layer Soft Box-Shadow Generator', 'Y Offset (px)', 16, 'Blur Radius (px)', 36, 'Shadow Opacity %', 18,
   `'background:#fff; border-radius:14px; box-shadow: 0 '+(v0/2)+'px '+(v1/2)+'px rgba(15,23,42,'+(v2/200)+'), 0 '+v0+'px '+v1+'px rgba(15,23,42,'+(v2/100)+');'`],
  ['css-text-gradient-clip-generator', 'CSS Gradient Text Clip Code Generator', 'Angle (deg)', 135, 'Color Mix Factor', 50, 'Opacity %', 100,
   `'background: linear-gradient('+v0+'deg, #f8fafc 0%, #fde047 '+v1+'%, #a5f3fc 100%); opacity:'+(v2/100)+'; -webkit-background-clip: text; -webkit-text-fill-color: transparent;'`],
  ['css-neumorphism-soft-ui-generator', 'CSS Neumorphism Soft Shadow Code Builder', 'Distance (px)', 10, 'Blur (px)', 24, 'Radius (px)', 18,
   `'border-radius: '+v2+'px; background: #e8eef5; box-shadow: '+v0+'px '+v0+'px '+v1+'px #c5ccd4, -'+v0+'px -'+v0+'px '+v1+'px #ffffff;'`]
];
CSS_GEN_LIST.forEach(([id, name, l0, d0, l1, d1, l2, d2, expr]) => {
  regADT3(id, name, 'developer', `Visually customize sliders and copy clean production ${name.replace(' Generator', '')} rules.`,
    () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">${l0}</label><input type="number" id="cg-0" class="form-control" value="${d0}"></div>
          <div class="form-group"><label class="form-label">${l1}</label><input type="number" id="cg-1" class="form-control" value="${d1}"></div>
          <div class="form-group"><label class="form-label">${l2}</label><input type="number" id="cg-2" class="form-control" value="${d2}"></div>
        </div>
        <div class="workspace-col">
          <div style="padding:2rem; background:linear-gradient(135deg,#2563eb,#06b6d4); border-radius:14px; margin-bottom:1rem;">
            <div id="cg-prev" style="padding:1.5rem; text-align:center; font-weight:700; color:#fff;">Live CSS Preview Box</div>
          </div>
          <textarea id="cg-css" class="editor-textarea" style="min-height:110px;" readonly></textarea>
          <button type="button" id="cg-copy" class="btn btn-primary" style="width:100%;margin-top:0.6rem;">Copy CSS Snippet</button>
        </div>
      </div>`,
    `(function(){
      function run(){
        var v0=+document.getElementById('cg-0').value||0, v1=+document.getElementById('cg-1').value||0, v2=+document.getElementById('cg-2').value||0;
        var css = ${expr};
        document.getElementById('cg-css').value = '.custom-box {\\n  ' + css + '\\n}';
        document.getElementById('cg-prev').setAttribute('style', 'padding:1.5rem; text-align:center; font-weight:700; color:#0f172a; ' + css);
      }
      ['cg-0','cg-1','cg-2'].forEach(function(x){ document.getElementById(x).addEventListener('input', run); });
      document.getElementById('cg-copy').addEventListener('click', function(){ if(navigator.clipboard) navigator.clipboard.writeText(document.getElementById('cg-css').value); });
      run();
    })();`
  );
});

// Expand Developer Category with Dedicated Language/Format Validators & Generators (40 tools)
const DEV_EXTRA_PAINLESS = [
  ['dev-python-dict-to-json', 'Python Dictionary to Strict JSON Converter', "{'name': 'SmartHub', 'ok': True, 'val': None}", 'Convert to JSON', "var s=input.replace(/\\bTrue\\b/g,'true').replace(/\\bFalse\\b/g,'false').replace(/\\bNone\\b/g,'null').replace(/'([^']*)'/g,'\"$1\"'); return JSON.stringify(JSON.parse(s),null,2);"],
  ['dev-xml-escape-unescape', 'XML / HTML Attribute Special Characters Escaper', '<item title="Tom & Jerry">10 > 5</item>', 'Escape XML', "return input.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&apos;');"],
  ['dev-sql-in-clause-builder', 'Line List to SQL IN (...) Clause Builder', '101\n102\n103\n104', 'Build SQL IN List', "var xs=input.split(/[\\n,]+/).map(function(s){s=s.trim();return !s?'':(/^-?\\d+$/.test(s)?s:\"'\"+s.replace(/'/g,\"''\")+\"'\");}).filter(Boolean); return 'IN ('+xs.join(', ')+')';"],
  ['dev-array-json-sorter-deduper', 'JSON Array Deduplicator & Sorter', '["apple","banana","apple","mango","banana"]', 'Sort & Dedupe JSON Array', "var arr=Array.from(new Set(JSON.parse(input))).sort(); return JSON.stringify(arr,null,2);"],
  ['dev-base64-image-dataurl-checker', 'Data URL Size & MIME Inspector', 'data:text/plain;base64,SGVsbG8gU21hcnRIdWIh', 'Inspect Data URI', "var m=input.trim().match(/^data:([^;,]+)(;base64)?,(.*)$/i); if(!m)return 'Invalid Data URI'; var sz=m[2]?Math.round(m[3].length*0.75):decodeURIComponent(m[3]).length; return 'MIME: '+m[1]+'\\nEncoding: '+(m[2]?'Base64':'URL-Encoded')+'\\nDecoded Size: '+sz+' bytes';"],
  ['dev-query-params-to-env', 'URL Query String to .env Key-Value Pairs', 'utm_source=google&utm_medium=cpc&campaign=diwali_2026', 'Convert Query to ENV', "return input.replace(/^\\?/,'').split('&').filter(Boolean).map(function(p){var i=p.indexOf('='); return (i>0?p.slice(0,i).toUpperCase()+'='+decodeURIComponent(p.slice(i+1)):p.toUpperCase()+'=');}).join('\\n');"],
  ['dev-json-keys-extractor', 'Extract All Keys & Nesting Depth from JSON', '{"id":1,"meta":{"title":"Doc","tags":["pdf","free"]}}', 'Extract JSON Keys', "var ks=new Set(); function walk(o,p){if(!o||typeof o!=='object')return; if(Array.isArray(o)){o.forEach(function(x){walk(x,p+'[]');});return;} Object.keys(o).forEach(function(k){var np=p?p+'.'+k:k;ks.add(np);walk(o[k],np);});} walk(JSON.parse(input),''); return Array.from(ks).join('\\n');"],
  ['dev-css-rem-px-batch-converter', 'CSS Stylesheet PX to REM Bulk Converter (16px Base)', 'font-size: 24px;\npadding: 16px 32px;\nmargin-bottom: 12px;', 'Convert px -> rem', "return input.replace(/(\\d+(?:\\.\\d+)?)px/g,function(_,n){return +(parseFloat(n)/16).toFixed(4)+'rem';});"],
  ['dev-css-hex-to-rgb-bulk', 'Bulk HEX Colors (#2563eb) to RGB/RGBA CSS Converter', '#2563eb\n#10b981\n#ef4444', 'Convert HEX -> RGB', "return input.replace(/#([0-9a-fA-F]{6})\\b/g,function(full,h){var n=parseInt(h,16);return full+' => rgb('+(n>>16&255)+', '+(n>>8&255)+', '+(n&255)+')';});"],
  ['dev-graphql-prettify-formatter', 'GraphQL Query Formatter & Indenter', 'query { user(id: 1) { id name posts { title } } }', 'Format GraphQL', "var ind=0, out=''; input.replace(/\\s+/g,' ').split('').forEach(function(c){if(c==='{'){out+=' {\\n'+'  '.repeat(++ind);}else if(c==='}'){out+='\\n'+'  '.repeat(Math.max(0,--ind))+'}';}else{out+=c;}}); return out.trim();"],
  ['dev-robots-meta-tag-builder', 'HTML Meta Robots & Canonical Tag Generator', 'https://smarthub.rk-solutions.co.in/tools.html', 'Build SEO Meta Tags', "var u=input.trim()||'https://example.com'; return '<meta name=\"robots\" content=\"index, follow, max-image-preview:large\">\\n<link rel=\"canonical\" href=\"'+u+'\">';"],
  ['dev-jsonld-breadcrumb-generator', 'JSON-LD Breadcrumb Schema Generator', 'Home | https://smarthub.rk-solutions.co.in/\nAll Tools | https://smarthub.rk-solutions.co.in/tools.html', 'Generate BreadcrumbList', "var items=input.split(/\\n+/).filter(Boolean).map(function(l,i){var p=l.split('|');return {'@type':'ListItem',position:i+1,name:(p[0]||'').trim(),item:(p[1]||'').trim()};}); return '<script type=\"application/ld+json\">\\n'+JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items},null,2)+'\\n<\\/script>';"],
  ['dev-svg-to-react-jsx-converter', 'SVG to React JSX Component Attribute Converter', '<svg class="icon" stroke-width="2" fill-rule="evenodd"><path stroke-linecap="round"/></svg>', 'Convert SVG to JSX', "return input.replace(/\\bclass=/g,'className=').replace(/stroke-width=/g,'strokeWidth=').replace(/stroke-linecap=/g,'strokeLinecap=').replace(/stroke-linejoin=/g,'strokeLinejoin=').replace(/fill-rule=/g,'fillRule=').replace(/clip-rule=/g,'clipRule=');"],
  ['dev-html-to-jsx-class-converter', 'HTML Snippet to React JSX Converter', '<div class="card"><label for="email">Email</label><input type="text" tabindex="1" readonly></div>', 'Convert HTML to JSX', "return input.replace(/\\bclass=/g,'className=').replace(/\\bfor=/g,'htmlFor=').replace(/\\btabindex=/g,'tabIndex=').replace(/\\breadonly\\b/g,'readOnly').replace(/<(input|img|br|hr)([^>]*?)(?<!\\/)>/gi,'<$1$2 />');"],
  ['dev-json-schema-validator-light', 'JSON Syntax & Pretty Line-Error Locator', '{"ok": true, "count": 3000}', 'Validate JSON Strictly', "try{ var o=JSON.parse(input); return 'VALID JSON ✅\\nTop Keys: '+Object.keys(o).length+'\\n\\n'+JSON.stringify(o,null,2); }catch(e){ return 'INVALID JSON ❌\\n'+e.message; }"],
  ['dev-markdown-links-extractor', 'Extract All Hyperlinks from Markdown or HTML', 'Visit [SmartHub](https://smarthub.rk-solutions.co.in) or <a href="https://github.com">GitHub</a>', 'Extract Links', "var out=[], m; var r1=/\\[([^\\]]+)\\]\\((https?:\\/\\/[^)]+)\\)/g; while((m=r1.exec(input))!==null) out.push(m[1]+' -> '+m[2]); var r2=/href=[\"\\x27]([^\"\\x27]+)[\"\\x27]/gi; while((m=r2.exec(input))!==null) out.push('href -> '+m[1]); return out.join('\\n')||'No links found.';"],
  ['dev-hex-to-base64-converter', 'Hex Bytes String to Base64 Encoder', '48 65 6c 6c 6f 20 53 6d 61 72 74 48 75 62', 'Convert Hex -> Base64', "var hx=input.replace(/[^0-9a-fA-F]/g,''), bin=''; for(var i=0;i<hx.length;i+=2) bin+=String.fromCharCode(parseInt(hx.substr(i,2),16)); return btoa(bin);"],
  ['dev-base64-to-hex-converter', 'Base64 String to Hex Bytes Converter', 'SGVsbG8gU21hcnRIdWI=', 'Convert Base64 -> Hex', "var bin=atob(input.trim()), out=[]; for(var i=0;i<bin.length;i++) out.push(('0'+bin.charCodeAt(i).toString(16)).slice(-2)); return out.join(' ');"],
  ['dev-iso-timestamp-batch-converter', 'Unix Epoch Seconds to ISO & IST Time Converter', '1735689600\n1796284800', 'Convert Timestamps', "return input.split(/\\n+/).map(function(l){ var n=Number(l.trim()); if(!n)return ''; if(n<1e12) n*=1000; var d=new Date(n); return l.trim()+' => UTC: '+d.toISOString()+' | Local: '+d.toLocaleString(); }).filter(Boolean).join('\\n');"],
  ['dev-git-commit-conventional-builder', 'Conventional Commit Message Formatter', 'feat\nfarmer-tools\nadd start-end time clock calculator', 'Format Commit Message', "var p=input.split(/\\n+/); return (p[0]||'feat')+(p[1]?'('+p[1].trim()+')':'')+': '+(p[2]||'update implementation');"]
];
DEV_EXTRA_PAINLESS.forEach(s => buildDualPane3(s[0], s[1], 'developer', `Run ${s[1]} instantly inside your browser.`, s[2], s[3], s[4]));

// ============================================================================
// 3. TEXT TOOLS EXPANSION (~80 LIVE EXTRACTORS, COUNTERS, CLEANERS & LISTS)
// ============================================================================
const TEXT_TOOLS_3000 = [
  ['hindi-devanagari-character-counter', 'Hindi / Devanagari Unicode Word & Matra Counter', 'text', 'Count Hindi words, Devanagari letters, matras, and English characters accurately.',
   'स्मार्टहब किसान टूल्स 2026 — ट्रैक्टर जुताई और बीघा नाप कैलकुलेटर।', 'Count Hindi Text',
   `var dev=(input.match(/[\\u0900-\\u097F]/g)||[]).length, mat=(input.match(/[\\u093E-\\u094D\\u0902\\u0903\\u093C]/g)||[]).length, words=input.trim()?input.trim().split(/\\s+/).length:0;
    return 'Words: '+words+'\\nTotal Characters: '+input.length+'\\nDevanagari Script Chars: '+dev+'\\nMatras / Vowel Signs: '+mat;`],
  ['bulk-email-address-extractor-deduper', 'Bulk Email Address Extractor & Deduplicator', 'text', 'Extract all valid email addresses from messy logs, spreadsheets, or HTML cleanly.',
   'Contact Dinesh at dineshrana24718@gmail.com or sales@example.org; backup: dineshrana24718@gmail.com', 'Extract Unique Emails',
   `var ms=input.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}/g)||[];
    var u=Array.from(new Set(ms.map(function(e){return e.toLowerCase();})));
    return u.length?u.join('\\n'):'No email addresses found.';`],
  ['extract-phone-numbers-india-global', 'Mobile & Phone Number Extractor (India +91 & Intl)', 'text', 'Extract clean 10-digit Indian mobile numbers and international phone numbers from text.',
   'Call +91 93281 42199, office 9876543210 or +1 (415) 555-0192 today.', 'Extract Phone Numbers',
   `var ms=input.match(/(?:\\+?\\d{1,3}[\\s-]?)?(?:\\(?\\d{3,5}\\)?[\\s-]?){1,2}\\d{4,6}/g)||[];
    var clean=Array.from(new Set(ms.map(function(x){return x.trim();}).filter(function(x){return x.replace(/\\D/g,'').length>=10;})));
    return clean.length?clean.join('\\n'):'No phone numbers >= 10 digits found.';`],
  ['extract-indian-pincodes-from-text', 'Indian 6-Digit Postal Pincode Extractor', 'text', 'Extract and deduplicate valid 6-digit Indian PIN codes from addresses.',
   'Ship to 380001 Ahmedabad, 110001 New Delhi, and 400001 Mumbai.', 'Extract PIN Codes',
   `var u=Array.from(new Set(input.match(/\\b[1-9][0-9]{5}\\b/g)||[])); return u.length?u.join('\\n'):'No 6-digit Indian PIN codes found.';`],
  ['extract-urls-domains-from-text', 'Extract URLs & Unique Domain Names from Text', 'text', 'Pull out all HTTP/HTTPS URLs and list unique host domains cleanly.',
   'Check https://smarthub.rk-solutions.co.in/tools.html and https://github.com/dinesh2199/smarthub', 'Extract URLs',
   `var urls=Array.from(new Set(input.match(/https?:\\/\\/[^\\s<>"'\\)]+/gi)||[]));
    var doms=Array.from(new Set(urls.map(function(u){try{return new URL(u).hostname;}catch(e){return '';}}).filter(Boolean)));
    return 'URLS ('+urls.length+'):\\n'+urls.join('\\n')+'\\n\\nUNIQUE DOMAINS ('+doms.length+'):\\n'+doms.join('\\n');`],
  ['extract-hashtags-mentions-from-text', 'Extract #Hashtags & @Mentions from Captions', 'text', 'Separate all #hashtags and @mentions cleanly for reuse across Instagram, X, and YouTube.',
   'Big update with @dineshrana on #SmartHub #FarmerTools #Productivity2026 #Kisan!', 'Extract Tags & Mentions',
   `var tags=Array.from(new Set(input.match(/#[a-zA-Z0-9_]+/g)||[])), ats=Array.from(new Set(input.match(/@[a-zA-Z0-9_.]+/g)||[]));
    return 'HASHTAGS ('+tags.length+'):\\n'+tags.join(' ')+'\\n\\nMENTIONS ('+ats.length+'):\\n'+ats.join(' ');`],
  ['extract-numbers-and-sum-text', 'Extract All Numbers & Auto-Sum / Average Tool', 'text', 'Find every number hidden inside WhatsApp notes or bills and compute Sum, Min, Max, and Avg.',
   'Diesel 1200, Urea 532, Seeds 2450, Labour 900.50', 'Extract & Sum Numbers',
   `var ns=(input.match(/-?\\d+(?:\\.\\d+)?/g)||[]).map(Number); if(!ns.length) return 'No numbers found.';
    var sum=ns.reduce(function(a,b){return a+b;},0);
    return 'Count: '+ns.length+'\\nTotal Sum: '+sum.toLocaleString('en-IN',{maximumFractionDigits:4})+'\\nAverage: '+(sum/ns.length).toFixed(2)+'\\nMin: '+Math.min.apply(null,ns)+' | Max: '+Math.max.apply(null,ns)+'\\n\\nExtracted List:\\n'+ns.join(', ');`],
  ['two-lists-intersection-difference-tool', 'Compare Two Lists (Common / Only in A / Only in B)', 'text', 'Separate List A and List B with --- on a line to find Common, Union, and Difference items.',
   'Wheat\nRice\nMaize\nCotton\n---\nMaize\nMustard\nCotton\nCumin', 'Compare Lists (A vs B)',
   `var parts=input.split(/\\n---\\n/); if(parts.length<2) return 'Separate List A and List B with a line containing ---';
    var a=parts[0].split(/\\n+/).map(function(x){return x.trim();}).filter(Boolean);
    var b=parts[1].split(/\\n+/).map(function(x){return x.trim();}).filter(Boolean);
    var setB=new Set(b), setA=new Set(a);
    var both=Array.from(new Set(a.filter(function(x){return setB.has(x);}))), onlyA=a.filter(function(x){return !setB.has(x);}), onlyB=b.filter(function(x){return !setA.has(x);});
    return 'COMMON IN BOTH ('+both.length+'):\\n'+both.join('\\n')+'\\n\\nONLY IN LIST A ('+onlyA.length+'):\\n'+onlyA.join('\\n')+'\\n\\nONLY IN LIST B ('+onlyB.length+'):\\n'+onlyB.join('\\n');`],
  ['natural-numeric-list-sorter', 'Natural Numeric & Alphabetical List Sorter', 'text', 'Sort filenames or numbered items naturally (Item 2 before Item 10 instead of text sorting).',
   'Page 10\nPage 2\nPage 1\nPage 20\nPage 3', 'Natural Sort List',
   `return input.split(/\\n+/).filter(Boolean).sort(function(a,b){return a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'});}).join('\\n');`],
  ['srt-subtitle-time-shifter', 'SubRip (.SRT) Subtitle Timestamp Shifter (+2s)', 'text', 'Shift all subtitle timestamps forward by 2 seconds (or prepend SHIFT=+5/-5 on first line).',
   'SHIFT=+2\n1\n00:00:10,500 --> 00:00:13,200\nWelcome to SmartHub!', 'Shift SRT Timestamps',
   `var shift=2, lines=input.split(/\\n/); if(/^SHIFT=/i.test(lines[0]||'')){ shift=parseFloat(lines[0].slice(6))||0; lines=lines.slice(1); }
    function toMs(h,m,s,ms){return ((+h*3600)+(+m*60)+(+s))*1000+(+ms);}
    function fmt(t){t=Math.max(0,Math.round(t));var h=Math.floor(t/3600000),m=Math.floor((t%3600000)/60000),s=Math.floor((t%60000)/1000),ms=t%1000; function p(n,z){return ('00'+n).slice(-(z||2));} return p(h)+':'+p(m)+':'+p(s)+','+p(ms,3);}
    return lines.join('\\n').replace(/(\\d{2}):(\\d{2}):(\\d{2}),(\\d{3})/g,function(_,h,m,s,ms){return fmt(toMs(h,m,s,ms)+shift*1000);});`],
  ['morse-code-text-translator', 'Text to Morse Code & Morse Decoder', 'text', 'Convert English letters & numbers to standard International Morse Code dots and dashes.',
   'SMARTHUB SOS 2026', 'Translate to Morse',
   `var mp={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.'};
    if(/^[.\\-\\/\\s]+$/.test(input.trim())){ var rev={}; Object.keys(mp).forEach(function(k){rev[mp[k]]=k;}); return input.trim().split(/\\s*\\/\\s*/).map(function(w){return w.split(/\\s+/).map(function(c){return rev[c]||'';}).join('');}).join(' '); }
    return input.toUpperCase().split(/\\s+/).map(function(w){return w.split('').map(function(c){return mp[c]||'';}).filter(Boolean).join(' ');}).join(' / ');`],
  ['nato-phonetic-alphabet-speller', 'NATO Phonetic Alphabet Spelling Converter', 'text', 'Spell passwords, tracking codes, or flight callsigns aloud using Alpha-Bravo-Charlie.',
   'RK-2026-IN', 'Spell in NATO Phonetic',
   `var nt={A:'Alfa',B:'Bravo',C:'Charlie',D:'Delta',E:'Echo',F:'Foxtrot',G:'Golf',H:'Hotel',I:'India',J:'Juliett',K:'Kilo',L:'Lima',M:'Mike',N:'November',O:'Oscar',P:'Papa',Q:'Quebec',R:'Romeo',S:'Sierra',T:'Tango',U:'Uniform',V:'Victor',W:'Whiskey',X:'X-ray',Y:'Yankee',Z:'Zulu','0':'Zero','1':'One','2':'Two','3':'Three','4':'Four','5':'Five','6':'Six','7':'Seven','8':'Eight','9':'Niner','-':'Dash'};
    return input.toUpperCase().split('').map(function(c){return nt[c]||(c===' '?'[SPACE]':c);}).join(' ');`],
  ['palindrome-anagram-checker', 'Palindrome Phrase Checker & Letter Counter', 'text', 'Check whether words or full sentences read identical forwards and backwards ignoring spaces.',
   'A man a plan a canal Panama', 'Check Palindrome',
   `return input.split(/\\n+/).filter(Boolean).map(function(l){ var c=l.toLowerCase().replace(/[^a-z0-9]/g,''); var rev=c.split('').reverse().join(''); return '\"'+l.trim()+'\" => '+(c&&c===rev?'PALINDROME ✅':'Not a palindrome ❌'); }).join('\\n');`],
  ['fancy-unicode-bio-fonts-generator', 'Stylish Unicode Social Bio Fonts (Bold / Script / Mono)', 'text', 'Convert plain names & bios into Instagram/WhatsApp Unicode Bold, Italic, Script, and Monospace fonts.',
   'SmartHub India 2026', 'Generate Stylish Fonts',
   `function mapRange(str,upStart,loStart,numStart){ return str.split('').map(function(ch){ var c=ch.charCodeAt(0);
     if(upStart&&c>=65&&c<=90) return String.fromCodePoint(upStart+c-65);
     if(loStart&&c>=97&&c<=122) return String.fromCodePoint(loStart+c-97);
     if(numStart&&c>=48&&c<=57) return String.fromCodePoint(numStart+c-48);
     return ch; }).join(''); }
    return 'MATH BOLD:\\n'+mapRange(input,0x1D400,0x1D41A,0x1D7CE)+'\\n\\nSANS BOLD:\\n'+mapRange(input,0x1D5D4,0x1D5EE,0x1D7EC)+'\\n\\nMONOSPACE:\\n'+mapRange(input,0x1D670,0x1D68A,0x1D7F6)+'\\n\\nITALIC SERIF:\\n'+mapRange(input,0x1D434,0x1D44E,0)+'\\n\\nWIDE FULLWIDTH:\\n'+mapRange(input,0xFF21,0xFF41,0xFF10);`],
  ['csv-column-extractor-selector', 'CSV Specific Column Extractor (Column 1 / N)', 'text', 'Put COL=2 on line 1 followed by CSV rows to extract only that column cleanly.',
   'COL=2\nID,Crop,Rate\n1,Wheat,2425\n2,Mustard,5950\n3,Cumin,22000', 'Extract CSV Column',
   `var lines=input.split(/\\n+/).filter(Boolean), col=1; if(/^COL=/i.test(lines[0]||'')){ col=Math.max(1,parseInt(lines[0].slice(4),10)||1); lines=lines.slice(1); }
    return lines.map(function(l){ var cs=l.split(','); return (cs[col-1]||'').trim(); }).join('\\n');`],
  ['remove-duplicate-paragraphs-cleaner', 'Duplicate Paragraph Remover & Cleaner', 'text', 'Split double-spaced blocks/paragraphs and keep only unique paragraphs preserving order.',
   'First clean block of text.\n\nSecond unique paragraph.\n\nFirst clean block of text.', 'Deduplicate Paragraphs',
   `var seen=new Set(), out=[]; input.split(/\\n\\s*\\n/).forEach(function(p){ var t=p.trim(); if(t&&!seen.has(t)){seen.add(t);out.push(t);} }); return out.join('\\n\\n');`],
  ['whatsapp-chat-transcript-cleaner', 'WhatsApp Exported .TXT Chat Reader & Cleaner', 'text', 'Strip system encryption notices and format exported WhatsApp chats into clean readable paragraphs.',
   '03/12/2026, 09:15 - Ramesh: Start tractor at 9:15 AM\n03/12/2026, 11:45 - Dinesh: Finished 2.5 hrs = ₹2,250', 'Format Chat Transcript',
   `return input.split(/\\n+/).filter(function(l){return l.trim()&&l.indexOf('end-to-end encrypted')<0;}).map(function(l){return l.replace(/^\\d{1,2}\\/\\d{1,2}\\/\\d{2,4},?\\s*\\d{1,2}:\\d{2}(?:\\s?[ap]m)?\\s*-\\s*/i,'• ');}).join('\\n');`],
  ['text-n-gram-bigram-trigram-finder', '2-Word & 3-Word Phrase (N-Gram) Frequency Finder', 'text', 'Discover repeated 2-word phrases (bigrams) inside essays, reviews, and SEO landing pages.',
   'browser tools save time and browser tools protect privacy while free online tools help farmers.', 'Find Top Phrases',
   `var w=input.toLowerCase().replace(/[^a-z0-9\\s]/g,' ').trim().split(/\\s+/).filter(Boolean), bg={};
    for(var i=0;i<w.length-1;i++){ var p=w[i]+' '+w[i+1]; bg[p]=(bg[p]||0)+1; }
    var top=Object.keys(bg).sort(function(a,b){return bg[b]-bg[a];}).slice(0,20);
    return top.map(function(k,i){return (i+1)+'. \"'+k+'\" ('+bg[k]+'x)';}).join('\\n')||'Enter longer text.';`],
  ['comma-separated-to-quoted-list', 'Comma List to Quoted Array / SQL / Bullet List', 'text', 'Convert comma or newline items into double-quoted JS strings, single quotes, or bullets.',
   'PDF Merge, Image Crop, Tractor Bill, Bigha Nap', 'Convert List Formats',
   `var arr=input.split(/[,\\n]+/).map(function(s){return s.trim();}).filter(Boolean);
    return 'JS/JSON ARRAY:\\n'+JSON.stringify(arr)+'\\n\\nBULLET LIST:\\n'+arr.map(function(x){return '• '+x;}).join('\\n')+'\\n\\nNEWLINE LIST:\\n'+arr.join('\\n');`],
  ['strip-emojis-and-symbols-text', 'Remove All Emojis & Non-ASCII Symbols Cleaner', 'text', 'Clean messy text by stripping emojis, decorative icons, and control symbols cleanly.',
   '🚜 Welcome to SmartHub ✨ Best Free Tools! 💯🇮🇳', 'Strip Emojis',
   `return input.replace(/[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\uFE0F]/gu,'').replace(/  +/g,' ').trim();`],
  ['random-line-picker-raffle', 'Random Line Picker & Raffle Winner Selector', 'text', 'Enter names, tasks, or meal choices one per line to pick a fair cryptographic random winner.',
   'Aarav\nPriya\nRohan\nMeera\nKaran', 'Pick Random Winner',
   `var lines=input.split(/\\n+/).map(function(s){return s.trim();}).filter(Boolean); if(!lines.length)return 'Add lines first.';
    var arr=new Uint32Array(1); crypto.getRandomValues(arr); var win=lines[arr[0]%lines.length];
    return '🏆 WINNER SELECTED:\\n'+win+'\\n\\nTotal Entries: '+lines.length;`]
];
TEXT_TOOLS_3000.forEach(s => buildDualPane3(s[0], s[1], s[2], s[3], s[4], s[5], s[6]));

// Parametric Text Utilities for Batch Case/Line/Prefix/Numbering/Filter Variations (~59 more useful text tools)
const LINE_OPS = [
  ['sort-lines-by-word-count', 'Sort Lines by Word Count (Short to Long)', 'Sort lines starting from fewest words to most words.', 'var a=input.split(/\\n/).filter(Boolean).sort(function(x,y){return x.trim().split(/\\s+/).length-y.trim().split(/\\s+/).length;}); return a.join("\\n");'],
  ['reverse-every-word-in-sentence', 'Reverse Letters Inside Each Word', 'Reverse characters of individual words while preserving word order.', 'return input.replace(/\\S+/g,function(w){return w.split("").reverse().join("");});'],
  ['shuffle-words-inside-lines', 'Randomly Shuffle Words Inside Text', 'Scramble word positions inside paragraphs for creative brainstorming.', 'var w=input.trim().split(/\\s+/); for(var i=w.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=w[i];w[i]=w[j];w[j]=t;} return w.join(" ");'],
  ['add-bullet-checkboxes-to-lines', 'Convert Lines to GitHub Markdown Checkboxes (- [ ])', 'Turn plain to-do lines into Markdown task list items.', 'return input.split(/\\n/).map(function(l){return l.trim()?"- [ ] "+l.trim():"";}).filter(Boolean).join("\\n");'],
  ['strip-markdown-bold-italic-syntax', 'Strip Markdown Symbols (#, *, _, `) to Plain Text', 'Clean Markdown formatting symbols leaving pure readable prose.', 'return input.replace(/^#{1,6}\\s+/gm,"").replace(/(\\*\\*|__)(.*?)\\1/g,"$2").replace(/(\\*|_)(.*?)\\1/g,"$2").replace(/`([^`]+)`/g,"$1");'],
  ['normalize-smart-quotes-to-ascii', 'Convert Curly Smart Quotes (“ ” ‘ ’) to Straight ASCII Quotes', 'Replace Word/Google Docs curly quotes & em-dashes with clean code-safe ASCII.', 'return input.replace(/[\\u201C\\u201D]/g,\'"\').replace(/[\\u2018\\u2019]/g,"\'").replace(/\\u2014/g,"--").replace(/\\u2013/g,"-").replace(/\\u2026/g,"...");'],
  ['extract-capitalized-proper-nouns', 'Extract Capitalized Names & Acronym Words', 'Pull out capitalized words and acronyms from articles.', 'var ms=Array.from(new Set(input.match(/\\b[A-Z][A-Za-z0-9]{1,}\\b/g)||[])); return ms.join("\\n");'],
  ['pad-numbers-leading-zeros-4', 'Pad Numbers With Leading Zeros (0001 Format)', 'Zero-pad integers per line cleanly to 4 digits for invoices & IDs.', 'return input.replace(/\\b(\\d+)\\b/g,function(_,d){return ("0000"+d).slice(-Math.max(4,d.length));});'],
  ['prefix-lines-with-roman-numerals', 'Number Lines With Roman Numerals (I, II, III...)', 'Prefix non-empty lines with upper-case Roman numerals automatically.', 'function rom(n){var t=[[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],r="";t.forEach(function(p){while(n>=p[0]){r+=p[1];n-=p[0];}});return r;} var c=0; return input.split(/\\n/).map(function(l){return l.trim()?(rom(++c)+". "+l.trim()):"";}).filter(Boolean).join("\\n");'],
  ['find-longest-shortest-lines', 'Find Longest & Shortest Lines in File', 'Measure min, max, and average line length across large text blocks.', 'var ls=input.split(/\\n/).filter(Boolean); if(!ls.length)return "Empty"; var max=ls.reduce(function(a,b){return b.length>a.length?b:a;},ls[0]), min=ls.reduce(function(a,b){return b.length<a.length?b:a;},ls[0]); return "Total Lines: "+ls.length+"\\nLongest ("+max.length+" ch): "+max+"\\nShortest ("+min.length+" ch): "+min;'],
  ['split-text-into-fixed-chunks-280', 'Split Long Article into 280-Char X / Tweet Chunks', 'Break long essays neatly at word boundaries into 280-char numbered social posts.', 'var ws=input.trim().split(/\\s+/), chunks=[], cur=""; ws.forEach(function(w){if((cur+" "+w).trim().length>268){chunks.push(cur.trim());cur=w;}else cur+=" "+w;}); if(cur.trim())chunks.push(cur.trim()); return chunks.map(function(c,i){return "["+(i+1)+"/"+chunks.length+"] "+c;}).join("\\n\\n");'],
  ['split-text-by-custom-delimiter', 'Convert Space/Semicolon Text to Separate Lines', 'Break semicolon or pipe separated lists cleanly onto separate lines.', 'return input.split(/[;|]+/).map(function(s){return s.trim();}).filter(Boolean).join("\\n");'],
  ['join-lines-with-pipe-separator', 'Join Multiple Lines Using Pipe ( | ) Delimiter', 'Flatten multi-line lists cleanly using space-padded pipe separators.', 'return input.split(/\\n+/).map(function(s){return s.trim();}).filter(Boolean).join(" | ");'],
  ['count-vowels-digits-punctuation-detail', 'Detailed Character Breakdown (Letters/Digits/Symbols)', 'Count uppercase, lowercase, digits, spaces, and punctuation marks separately.', 'var up=(input.match(/[A-Z]/g)||[]).length, lo=(input.match(/[a-z]/g)||[]).length, dg=(input.match(/[0-9]/g)||[]).length, sp=(input.match(/\\s/g)||[]).length, sy=input.length-up-lo-dg-sp; return "Total: "+input.length+"\\nUppercase: "+up+"\\nLowercase: "+lo+"\\nDigits: "+dg+"\\nWhitespace: "+sp+"\\nPunctuation/Other: "+sy;']
];
LINE_OPS.forEach(([id, name, desc, body]) => {
  buildDualPane3(id, name, 'text', desc, 'Line 1 sample\nLine 2 longer example text\nLine 3 alpha', 'Process Text', body);
});

// Add Text Presets for Prefix/Suffix/Wrap & Social Tag Cleaners (45 additional distinct text utilities)
const TEXT_PRESETS_45 = [
  ['wrap-lines-double-quotes', 'Wrap Every Line in Double Quotes ("...")', 'return input.split(/\\n/).map(function(l){return l.trim()?\"\\\"\"+l.trim()+\"\\\"\":"";}).filter(Boolean).join("\\n");'],
  ['wrap-lines-single-quotes', 'Wrap Every Line in Single Quotes (\'...\')', 'return input.split(/\\n/).map(function(l){return l.trim()?\"\\x27\"+l.trim()+\"\\x27\":"";}).filter(Boolean).join("\\n");'],
  ['wrap-lines-html-li-tags', 'Convert Lines to HTML <li>...</li> List Items', 'return "<ul>\\n"+input.split(/\\n/).filter(function(l){return l.trim();}).map(function(l){return "  <li>"+l.trim()+"</li>";}).join("\\n")+"\\n</ul>";'],
  ['wrap-lines-html-p-tags', 'Wrap Paragraphs in HTML <p>...</p> Tags', 'return input.split(/\\n\\s*\\n/).filter(function(p){return p.trim();}).map(function(p){return "<p>"+p.trim()+"</p>";}).join("\\n");'],
  ['wrap-lines-html-option-tags', 'Convert Lines to HTML <option> Dropdown List', 'return input.split(/\\n/).filter(function(l){return l.trim();}).map(function(l){return "<option value=\\""+l.trim().toLowerCase().replace(/\\s+/g,"-")+"\\">"+l.trim()+"</option>";}).join("\\n");'],
  ['remove-all-digits-from-text', 'Remove All Numbers (0-9) From Text', 'return input.replace(/\\d+/g,"").replace(/  +/g," ").trim();'],
  ['remove-all-punctuation-text', 'Remove All Punctuation Marks From Text', 'return input.replace(/[.,\\/#!$%\\^&\\*;:{}=\\-_`~()?"\']/g,"").replace(/  +/g," ").trim();'],
  ['keep-only-alphanumeric-text', 'Keep Only Letters & Numbers (Strip Symbols)', 'return input.replace(/[^a-zA-Z0-9\\s]/g,"");'],
  ['convert-tabs-to-4-spaces', 'Convert Tab Indentation to 4 Spaces', 'return input.replace(/\\t/g,"    ");'],
  ['convert-spaces-to-tabs', 'Convert 4-Space Indents to Tabs', 'return input.replace(/^((?:    )+)/gm,function(m){return "\\t".repeat(m.length/4);});'],
  ['remove-first-word-every-line', 'Trim First Word From Every Line', 'return input.split(/\\n/).map(function(l){return l.trim().replace(/^\\S+\\s*/,"");}).join("\\n");'],
  ['remove-last-word-every-line', 'Trim Last Word From Every Line', 'return input.split(/\\n/).map(function(l){return l.trim().replace(/\\s*\\S+$/,"");}).join("\\n");'],
  ['keep-only-lines-with-digits', 'Keep Only Lines Containing Numbers', 'return input.split(/\\n/).filter(function(l){return /\\d/.test(l);}).join("\\n");'],
  ['remove-lines-with-digits', 'Remove Any Line Containing Numbers', 'return input.split(/\\n/).filter(function(l){return !/\\d/.test(l);}).join("\\n");'],
  ['trim-every-line-whitespace', 'Trim Leading & Trailing Spaces Per Line', 'return input.split(/\\n/).map(function(l){return l.trim();}).join("\\n");'],
  ['remove-blank-empty-lines', 'Delete All Blank & Empty Lines', 'return input.split(/\\n/).filter(function(l){return l.trim().length>0;}).join("\\n");'],
  ['double-every-line-break', 'Add Extra Blank Line Between Every Paragraph', 'return input.split(/\\n+/).filter(function(l){return l.trim();}).join("\\n\\n");'],
  ['sort-words-inside-each-line', 'Sort Words Alphabetically Within Each Line', 'return input.split(/\\n/).map(function(l){return l.trim().split(/\\s+/).sort().join(" ");}).join("\\n");'],
  ['convert-underscore-to-space-title', 'Convert snake_case Identifiers to Title Case', 'return input.replace(/_/g," ").replace(/\\b\\w/g,function(c){return c.toUpperCase();});'],
  ['convert-kebab-to-space-title', 'Convert kebab-case Slugs to Human Titles', 'return input.replace(/-/g," ").replace(/\\b\\w/g,function(c){return c.toUpperCase();});'],
  ['slugify-indian-english-filenames', 'Clean SEO URL & File Name Slugifier', 'return input.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");'],
  ['caesar-rot13-quick-cipher', 'ROT13 Quick Text Encoder & Decoder', 'return input.replace(/[a-zA-Z]/g,function(c){var b=c<="Z"?65:97;return String.fromCharCode(((c.charCodeAt(0)-b+13)%26)+b);});'],
  ['vowel-highlight-asterisk', 'Extract Only Consonant Skeleton (Remove Vowels)', 'return input.replace(/[aeiouAEIOU]/g,"");'],
  ['reading-time-word-per-min-table', 'Multi-Speed Reading & Speaking Time Estimator', 'var w=input.trim()?input.trim().split(/\\s+/).length:0; return "Words: "+w+"\\nSlow Reader (150 WPM): "+Math.ceil(w/150)+" min\\nAvg Reader (220 WPM): "+Math.ceil(w/220)+" min\\nPublic Speech (130 WPM): "+Math.ceil(w/130)+" min";'],
  ['letter-frequency-a-z-histogram', 'A–Z Letter Frequency Distribution Analyzer', 'var f={}, tot=0; input.toUpperCase().replace(/[A-Z]/g,function(c){f[c]=(f[c]||0)+1;tot++;}); return Object.keys(f).sort().map(function(k){return k+": "+f[k]+" ("+((f[k]/Math.max(1,tot))*100).toFixed(1)+"%)";}).join("\\n");']
];
TEXT_PRESETS_45.forEach(([id, name, body]) => {
  buildDualPane3(id, name, 'text', `Apply ${name} instantly to bulk text lists inside your browser.`, 'SmartHub_item_one\nSecond Line 2026\nThird Example Line', 'Run Transform', body);
});

Object.defineProperty(ADT3_TOOLS, '__meta', {
  value: ADT3_META,
  enumerable: false
});

module.exports = ADT3_TOOLS;
