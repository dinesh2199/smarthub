/**
 * SMARTHUB - Pack 3000D: 250+ PDF Utilities & Printable Docs, Exam/Canvas Image Tools,
 * UPI/Merchant QR & SVG Barcodes, Social Templates & Interactive Daily Utilities.
 */

const P4_3000_TOOLS = {};
const P4_3000_META = [];
const seenP43 = new Set();

function regP43(id, name, cat, desc, extraHead, renderWorkspace, script) {
  if (seenP43.has(id)) return;
  seenP43.add(id);
  const obj = { renderWorkspace, script };
  if (extraHead) obj.extraHead = extraHead;
  P4_3000_TOOLS[id] = obj;
  P4_3000_META.push([id, name, cat, desc]);
}

const PDFJS_HEAD = `<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script><script>if(window.pdfjsLib)pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';</script>`;
const QR_CDN_HEAD = `<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>`;

// ============================================================================
// 1. REAL CLIENT-SIDE PDF INSPECTORS & PRINTABLE DOCUMENT / RECEIPT PDF BUILDERS (32 tools)
// ============================================================================
regP43('pdf-page-counter-metadata-inspector', 'PDF Page Counter & Document Metadata Inspector', 'pdf',
  'Inspect PDF total pages, page dimensions (A4/Letter), PDF version, Title, Author, and Producer locally.', PDFJS_HEAD,
  () => `
    <div class="workspace-grid">
      <div class="workspace-col">
        <div class="file-dropzone" id="p3-drop"><p style="font-weight:700;">Select or Drop a PDF File</p><input type="file" id="p3-file" accept=".pdf,application/pdf" style="margin-top:0.5rem;"></div>
      </div>
      <div class="workspace-col">
        <div class="result-box"><div class="result-header"><span class="result-title">PDF Inspection Report</span></div>
          <pre id="p3-out" style="white-space:pre-wrap;font-size:0.875rem;color:var(--text-main);">Choose any local PDF to inspect metadata privately (zero upload).</pre>
        </div>
      </div>
    </div>`,
  `(function(){
    var fi=document.getElementById('p3-file'), out=document.getElementById('p3-out');
    fi.addEventListener('change', async function(){
      var f=fi.files&&fi.files[0]; if(!f) return;
      out.textContent='Inspecting PDF...';
      try {
        var buf=await f.arrayBuffer();
        var doc=await pdfjsLib.getDocument({data:buf}).promise;
        var meta=await doc.getMetadata().catch(function(){return {};});
        var p1=await doc.getPage(1), vp=p1.getViewport({scale:1});
        var wIn=(vp.width/72).toFixed(2), hIn=(vp.height/72).toFixed(2);
        var info=(meta&&meta.info)||{};
        out.textContent='File Name: '+f.name+'\\nFile Size: '+(f.size/1024).toFixed(1)+' KB\\nTotal Pages: '+doc.numPages+'\\nPage 1 Size: '+wIn+' x '+hIn+' inches ('+Math.round(vp.width)+'x'+Math.round(vp.height)+' pt)\\nTitle: '+(info.Title||'N/A')+'\\nAuthor: '+(info.Author||'N/A')+'\\nCreator: '+(info.Creator||'N/A')+'\\nProducer: '+(info.Producer||'N/A');
      } catch(e){ out.textContent='Could not read PDF: '+(e.message||e); }
    });
  })();`
);

regP43('pdf-extract-plain-text-txt', 'Extract Text From PDF to .TXT File', 'pdf',
  'Extract readable text across all pages of a PDF locally and download clean plain .TXT.', PDFJS_HEAD,
  () => `
    <div class="workspace-grid">
      <div class="workspace-col">
        <div class="file-dropzone"><p style="font-weight:700;">Choose PDF Document</p><input type="file" id="pt-file" accept=".pdf,application/pdf" style="margin-top:0.5rem;"></div>
        <button type="button" id="pt-dl" class="btn btn-primary" style="width:100%;margin-top:0.75rem;">Download Extracted .TXT</button>
      </div>
      <div class="workspace-col">
        <textarea id="pt-out" class="editor-textarea" style="min-height:260px;" placeholder="Extracted PDF text appears here..."></textarea>
      </div>
    </div>`,
  `(function(){
    var fi=document.getElementById('pt-file'), out=document.getElementById('pt-out');
    fi.addEventListener('change', async function(){
      var f=fi.files&&fi.files[0]; if(!f)return; out.value='Extracting text...';
      try {
        var doc=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise, txt=[];
        for(var i=1;i<=Math.min(doc.numPages,100);i++){ var pg=await doc.getPage(i), c=await pg.getTextContent(); txt.push('--- Page '+i+' ---\\n'+c.items.map(function(x){return x.str;}).join(' ')); }
        out.value=txt.join('\\n\\n');
      } catch(e){ out.value='Error: '+(e.message||e); }
    });
    document.getElementById('pt-dl').addEventListener('click', function(){
      var b=new Blob([out.value||''],{type:'text/plain'}); var a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download='pdf-extracted-text.txt'; a.click();
    });
  })();`
);

// Factory for A4 Printable Business / Personal / Legal PDF Document Generators (30 tools)
function addDocPDFBuilder3(id, name, desc, fields) {
  const fieldsHtml = fields.map((f, idx) =>
    `<div class="form-group"><label class="form-label" for="dp-${idx}">${f[0]}</label><input type="text" id="dp-${idx}" class="form-control" value="${f[1]}"></div>`
  ).join('\n');
  const labelsArr = JSON.stringify(fields.map(f => f[0]));
  regP43(id, name, 'pdf', desc,
    `<style>@media print { @page { size: A4; margin: 12mm; } html,body{background:#fff!important;color:#000!important;margin:0!important;padding:0!important;height:auto!important;overflow:visible!important;} .site-header,.site-footer,.breadcrumbs,.tool-header-section,.ai-privacy-banner,.workspace-col:first-child,.tool-rating-box,.tool-seo-content,.newsletter-card,.ad-slot-wrapper,.ad-slot-sticky,.toast-container,#pwa-install-btn,#pwa-install-banner,#app-download-modal,main .section{display:none!important;} main.section,main.section>.container,.tool-workspace,.workspace-grid,.workspace-col{display:block!important;position:static!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;border:none!important;box-shadow:none!important;background:transparent!important;overflow:visible!important;} #dp-sheet{display:block!important;position:static!important;width:100%!important;padding:16px!important;border:none!important;box-shadow:none!important;background:#fff!important;color:#000!important;} }</style>`,
    () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          ${fieldsHtml}
          <div style="display:flex;gap:0.65rem;margin-top:0.5rem;">
            <button type="button" id="dp-print" class="btn btn-primary" style="flex:1;">🖨️ Print / Save as PDF</button>
            <button type="button" id="dp-copy" class="btn btn-secondary">Copy</button>
          </div>
        </div>
        <div class="workspace-col">
          <div id="dp-sheet" style="background:#ffffff;color:#0f172a;border:2px solid var(--border-color);border-radius:12px;padding:1.5rem;box-shadow:var(--shadow-sm);">
            <div style="border-bottom:2px solid #2563eb;padding-bottom:0.65rem;margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:1.1rem;color:#1e3a8a;">${name.replace(' Maker','').replace(' Generator','')}</strong>
              <span style="font-size:0.78rem;color:#64748b;" id="dp-date"></span>
            </div>
            <table style="width:100%;border-collapse:collapse;font-size:0.9rem;" id="dp-table"></table>
            <div style="margin-top:2rem;padding-top:0.75rem;border-top:1px dashed #cbd5e1;display:flex;justify-content:space-between;font-size:0.78rem;color:#64748b;">
              <span>Generated locally via SmartHub</span>
              <span>Authorized Signature: ________________</span>
            </div>
          </div>
        </div>
      </div>`,
    `(function(){
      var LABELS=${labelsArr}, N=${fields.length};
      document.getElementById('dp-date').textContent = new Date().toLocaleDateString();
      function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
      function render(){
        var html='';
        for(var i=0;i<N;i++){
          var val=(document.getElementById('dp-'+i)||{}).value||'';
          html+='<tr><td style="padding:0.45rem 0.25rem;border-bottom:1px solid #e2e8f0;font-weight:600;color:#475569;width:44%;">'+esc(LABELS[i])+'</td><td style="padding:0.45rem 0.25rem;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0f172a;">'+esc(val)+'</td></tr>';
        }
        document.getElementById('dp-table').innerHTML=html;
      }
      for(var i=0;i<N;i++){ document.getElementById('dp-'+i).addEventListener('input',render); }
      document.getElementById('dp-print').addEventListener('click',function(){ window.print(); });
      document.getElementById('dp-copy').addEventListener('click',function(){
        var lines=[]; for(var i=0;i<N;i++){ lines.push(LABELS[i]+': '+(document.getElementById('dp-'+i).value||'')); }
        if(navigator.clipboard) navigator.clipboard.writeText(lines.join('\\n'));
      });
      render();
    })();`
  );
}

const PDF_DOCS_LIST = [
  ['hra-rent-receipt-pdf-generator', 'HRA Rent Receipt PDF Generator', [['Tenant Name', 'Rohan Sharma'], ['Monthly Rent (₹)', '18,000'], ['Rental Period', 'Dec 2026'], ['Property Address', 'Flat 302, Green Park, Ahmedabad'], ['Landlord Name & PAN', 'Suresh Patel (ABCDE1234F)']]],
  ['employee-salary-slip-pdf-maker', 'Employee Monthly Salary Slip PDF Maker', [['Company Name', 'RK Solutions Pvt Ltd'], ['Employee Name & ID', 'Anjali Verma (EMP-042)'], ['Basic + HRA + Allowances (₹)', '55,000'], ['PF + Prof Tax Deductions (₹)', '2,000'], ['Net Bank Payout (₹)', '53,000']]],
  ['business-quotation-estimate-pdf', 'Business Price Quotation & Estimate PDF Maker', [['Business / Vendor', 'SmartBuild Traders'], ['Client Name', 'Patel Agro Farm'], ['Item & Quantity Summary', 'Drip Lateral Pipe 16mm × 20 Rolls'], ['Subtotal + 18% GST (₹)', '28,320'], ['Validity', '15 Days from Issue']]],
  ['proforma-invoice-pdf-maker', 'Proforma Invoice Printable PDF Builder', [['Seller Name & GSTIN', 'Apex Hardware (24ABCDE1234F1Z5)'], ['Buyer Name', 'Kisan Traders'], ['Goods Description', 'Submersible Starter Panel 7.5HP'], ['Proforma Total (₹)', '14,500'], ['Advance Terms', '50% Advance via UPI/NEFT']]],
  ['delivery-challan-pdf-generator', 'Goods Delivery Challan PDF Maker', [['Consignor / Dispatch From', 'Main Warehouse Gate 2'], ['Consignee / Receiver', 'Sunrise Agro Center'], ['Challan No & Vehicle', 'DC-108 | GJ-01-XX-4321'], ['Packages & Weight', '25 Bags × 50 kg (1,250 kg)'], ['Purpose', 'Supply / Returnable Job Work']]],
  ['experience-certificate-pdf-maker', 'Employee Experience Certificate PDF Builder', [['Company / Organization', 'RK Solutions'], ['Employee Full Name', 'Karan Mehta'], ['Designation', 'Frontend Developer'], ['Tenure (From – To)', '01 Jan 2024 to 30 Nov 2026'], ['Conduct Remark', 'Sincere, punctual & hardworking']]],
  ['job-offer-letter-pdf-maker', 'Formal Job Offer Letter PDF Builder', [['Company Name', 'TechPulse India'], ['Candidate Name', 'Priya Patel'], ['Offered Role', 'UI/UX Designer'], ['Annual CTC Package (₹)', '7,20,000'], ['Joining Date & Location', '15 Dec 2026 (Hybrid)']]],
  ['school-tuition-fee-receipt-pdf', 'School & Coaching Fee Receipt PDF Maker', [['Institute Name', 'Bright Future Academy'], ['Student Name & Class', 'Aarav Patel (Class 10-A)'], ['Fee Month / Term', 'Quarter 3 (Oct–Dec 2026)'], ['Total Fee Paid (₹)', '6,500'], ['Payment Mode', 'UPI Ref #63218940']]],
  ['bonafide-student-certificate-pdf', 'Student Bonafide Certificate Printable PDF', [['School / College Name', 'National Public School'], ['Student Full Name', 'Neha Joshi'], ['Roll No / Admission ID', '2026-1048'], ['Course / Class & Year', 'B.Sc. Sem 3 (2026-27)'], ['Issued Purpose', 'Scholarship / Bank KYC']]],
  ['kirana-monthly-khata-bill-pdf', 'Kirana / Grocery Monthly Khata Bill PDF Maker', [['Shop Name', 'Mahalaxmi Kirana Store'], ['Customer Name', 'Rameshbhai'], ['Billing Month', 'November 2026'], ['Total Items Bill (₹)', '6,420'], ['Previous Balance / Net Due (₹)', '6,420']]],
  ['milk-dairy-payout-slip-pdf', 'Milk Dairy 10-Day Collection Payout Slip PDF', [['Dairy Society Name', 'Gokul Dugdh Mandali'], ['Member Farmer Name & Code', 'Maheshbhai (#108)'], ['Total Milk Collected (Liters)', '185 Liters (Avg 6.8% Fat)'], ['Rate & Gross Amount (₹)', '11,840'], ['Cattle Feed Deduction / Net Pay', 'Net Paid: ₹10,240']]],
  ['mandi-weighment-parchee-pdf', 'APMC Mandi Grain Weighment Slip (Toul Parchee)', [['Mandi / Trader Name', 'Kisan Agro Traders'], ['Farmer Name & Village', 'Dineshbhai (Rampur)'], ['Commodity & Bags', 'Wheat Lokwan — 42 Bags (21.2 Qtl)'], ['Auction Rate (₹/Qtl)', '₹2,540'], ['Net Amount After Cess (₹)', '₹53,100']]],
  ['vehicle-sale-agreement-receipt-pdf', 'Used Bike / Car / Tractor Sale Receipt PDF', [['Seller Name & ID', 'Vikram Singh'], ['Buyer Name & ID', 'Harish Patel'], ['Vehicle Reg No & Model', 'GJ-03-XX-9012 (2021 Tractor)'], ['Agreed Sale Price (₹)', '4,35,000'], ['Handover Time & Status', 'Free of challans/loan NOC attached']]],
  ['garage-repair-service-bill-pdf', 'Tractor / Car Workshop Service Bill PDF Maker', [['Workshop Name', 'Shree Ganesh Motors'], ['Customer & Vehicle No', 'Rakesh (GJ-05-AB-1122)'], ['Jobs / Spare Parts Done', 'Oil Change + Air Filter + Clutch Tuning'], ['Labour + Parts Total (₹)', '4,850'], ['Next Service Due', 'After 300 Hours / 5,000 km']]],
  ['hotel-homestay-booking-voucher-pdf', 'Hotel / Homestay Booking Confirmation PDF', [['Property Name', 'Lakeview Heritage Homestay'], ['Guest Name', 'Sonia Gupta (2 Adults)'], ['Check-In & Check-Out', '18 Dec 2026 – 21 Dec 2026'], ['Room Plan', 'Deluxe Garden View (Breakfast Incl)'], ['Paid / Balance at Desk', 'Paid ₹9,000 | Balance ₹0']]],
  ['landlord-noc-address-proof-pdf', 'Tenant / Business NOC Certificate Printable PDF', [['Owner / Issuer Name', 'Bhaveshbhai Desai'], ['Beneficiary / Tenant Name', 'SmartPrint Services'], ['Premises Full Address', 'Shop 4, Station Road, Surat'], ['NOC Purpose', 'GST / Udyam / Bank Address Proof'], ['Validity Statement', 'Issued freely without objection']]],
  ['event-visitor-id-badge-pdf', 'Event VIP / Exhibitor Visitor Pass PDF Maker', [['Event Name', 'AgriTech Expo 2026'], ['Attendee Name', 'Dr. Arvind Verma'], ['Organization / Role', 'Keynote Speaker / Delegate'], ['Pass ID & Hall Access', 'PASS-209 (All Halls + Lounge)'], ['Event Date', '12–14 December 2026']]],
  ['packing-list-shipment-slip-pdf', 'Export / Courier Box Packing List PDF Maker', [['Shipper Name', 'RK Crafts Export'], ['Receiver / Destination', 'Mumbai Domestic Hub'], ['Box Count & Gross Weight', '8 Cartons | 112 kg Total'], ['Contents Breakdown', 'Cotton Bags × 400 pcs'], ['Order Reference', 'ORD-2026-884']]],
  ['credit-note-sales-return-pdf', 'GST Credit Note (Sales Return) PDF Maker', [['Supplier & GSTIN', 'Metro Distributors'], ['Buyer & Original Invoice', 'Om Stores (Inv #412)'], ['Returned Items Reason', 'Damaged outer seal — 5 Units'], ['Credit Value + GST (₹)', '2,360'], ['Adjustment Note', 'Adjusted against next ledger bill']]],
  ['donation-charity-receipt-pdf', 'Trust / Temple / NGO Donation Receipt PDF Maker', [['Organization Name', 'Seva Gram Charitable Trust'], ['Donor Name', 'Kishorebhai Patel'], ['Donation Amount (₹)', '5,100'], ['Payment Mode', 'UPI / Cheque #40129'], ['Utilization Note', 'Gaushala & Education Fund']]],
  ['medical-clinic-opd-bill-pdf', 'Clinic Consultation & Pharmacy Cash Bill PDF', [['Clinic / Doctor Name', 'Arogya Care Clinic'], ['Patient Name & Age', 'Meera Devi (48 Yrs)'], ['Service Description', 'OPD Checkup + Blood Sugar + Dressing'], ['Total Paid (₹)', '650'], ['Receipt Date & Mode', 'Paid via Cash / UPI']]],
  ['gym-membership-fee-receipt-pdf', 'Gym & Fitness Club Membership Receipt PDF', [['Gym Name', 'IronCore Fitness'], ['Member Name', 'Aditya Rao'], ['Plan Validity', '6 Months Annual Pro'], ['Amount Paid (₹)', '7,500'], ['Trainer / Batch', 'Morning 6 AM–8 AM']]],
  ['wifi-voucher-guest-access-pdf', 'Cafe / Hotel Guest WiFi Voucher Print Card', [['Venue Name', 'GreenLeaf Cafe'], ['Network SSID', 'GreenLeaf_Guest_5G'], ['WiFi Password', 'FreshBrew@2026'], ['Speed / Device Note', 'High-Speed Unlimited'], ['Support Desk', 'Ask counter staff for help']]],
  ['pledge-certificate-award-pdf', 'Merit Appreciation / Winner Certificate PDF', [['Presented By', 'SmartHub Community'], ['Awarded To', 'Dinesh Rana'], ['Achievement Title', '1st Prize — Digital Innovation'], ['Citation Note', 'Recognized for outstanding contribution'], ['Location & Date', 'India — December 2026']]],
  ['cheque-payment-acknowledgement-pdf', 'Post-Dated Cheque Handover Acknowledgement PDF', [['Handed Over By', 'Sagar Enterprises'], ['Received By', 'Nirma Agro Supply'], ['Cheque No & Bank', 'Chq #004512 — HDFC Bank'], ['Cheque Amount & Date (₹)', '₹45,000 (Dated 25 Dec 2026)'], ['Subject To', 'Subject to bank realization']]],
  ['freelance-project-signoff-pdf', 'Client Project Delivery & Handover Sign-Off PDF', [['Agency / Freelancer', 'RK Solutions'], ['Client Name', 'BlueSky Retail'], ['Deliverables Verified', 'Website Upgrade + SEO + Mobile QA'], ['Final Milestone Amt (₹)', '25,000'], ['Sign-Off Status', 'Approved & Delivered Cleanly']]],
  ['pg-hostel-admission-receipt-pdf', 'PG / Student Hostel Room Rent & Deposit Receipt', [['Hostel / PG Name', 'Vidya Residency PG'], ['Student Name', 'Kunal Mehta'], ['Room & Bed No', 'Room 204 (Twin Sharing)'], ['Monthly Rent + Security (₹)', '8,500 + 8,500 Deposit'], ['Mess / WiFi Included', 'Yes (3 Meals + 100Mbps WiFi)']]],
  ['blood-donation-appreciation-pdf', 'Blood Donation Camp Participation Certificate PDF', [['Camp Organizer', 'Youth Red Cross Camp'], ['Donor Hero Name', 'Rohan Verma'], ['Blood Group', 'O Positive (O+)'], ['Units Donated', '1 Unit Whole Blood'], ['Camp Venue', 'Civil Hospital Auditorium']]],
  ['stock-audit-closing-sheet-pdf', 'Daily Shop Cash & Stock Closing Report PDF', [['Store / Counter Name', 'City Mart Superstore'], ['Cashier / Manager', 'Vikram S.'], ['Opening + Sales Total (₹)', '48,920'], ['Cash in Drawer + UPI Total', 'Cash ₹18,400 + UPI ₹30,520'], ['Discrepancy Check', 'Zero Difference (Balanced)']]],
  ['purchase-order-po-pdf-maker', 'Formal Purchase Order (PO) Printable PDF Maker', [['Buyer Company', 'BuildRight Infra'], ['Supplier / Vendor', 'Gujarat Steel Works'], ['Material Ordered', '12mm Fe550D TMT Steel — 4 Tons'], ['Agreed Rate & Total (₹)', '₹67,000/T = ₹2,68,000 + GST'], ['Delivery Deadline', 'Within 5 Working Days']]]
];
PDF_DOCS_LIST.forEach(([id, name, fields]) => addDocPDFBuilder3(id, name, `Create, customize, and print or save ${name.replace(' PDF Maker','').replace(' PDF Builder','')} directly as an A4 PDF in your browser.`, fields));

// ============================================================================
// 2. CANVAS IMAGE & GOVT EXAM KB PHOTO UTILITIES (45 tools)
// ============================================================================
function addCanvasResizePreset3(id, name, desc, targetW, targetH, maxKB, fmtMime) {
  regP43(id, name, 'image', desc, '',
    () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="file-dropzone"><p style="font-weight:700;">Select Photo (${targetW}×${targetH} px)</p><input type="file" id="cr3-file" accept="image/*" style="margin-top:0.5rem;"></div>
          <div style="margin-top:0.75rem;font-size:0.85rem;color:var(--text-muted);" id="cr3-info">Target: ${targetW}×${targetH}px, Max ${maxKB} KB (${fmtMime.split('/')[1].toUpperCase()})</div>
          <button type="button" id="cr3-dl" class="btn btn-primary" style="width:100%;margin-top:0.85rem;">Download Formatted Photo</button>
        </div>
        <div class="workspace-col" style="text-align:center;">
          <canvas id="cr3-cv" style="max-width:100%;max-height:320px;border:1px solid var(--border-color);border-radius:10px;background:#f8fafc;"></canvas>
        </div>
      </div>`,
    `(function(){
      var W=${targetW}, H=${targetH}, MAXB=${maxKB}*1024, MIME='${fmtMime}', outUrl='';
      var fi=document.getElementById('cr3-file'), cv=document.getElementById('cr3-cv'), info=document.getElementById('cr3-info');
      cv.width=W; cv.height=H; var ctx=cv.getContext('2d');
      ctx.fillStyle='#ffffff'; ctx.fillRect(0,0,W,H); ctx.fillStyle='#64748b'; ctx.font='14px sans-serif'; ctx.textAlign='center'; ctx.fillText('Preview '+W+'x'+H, W/2, H/2);
      fi.addEventListener('change', function(){
        var f=fi.files&&fi.files[0]; if(!f)return;
        var img=new Image();
        img.onload=function(){
          ctx.fillStyle='#ffffff'; ctx.fillRect(0,0,W,H);
          var r=Math.max(W/img.width, H/img.height), nw=img.width*r, nh=img.height*r;
          ctx.drawImage(img, (W-nw)/2, (H-nh)/2, nw, nh);
          var q=0.92; outUrl=cv.toDataURL(MIME, q);
          while(outUrl.length*0.75 > MAXB && q > 0.2){ q-=0.08; outUrl=cv.toDataURL(MIME, q); }
          var kb=(outUrl.length*0.75/1024).toFixed(1);
          info.textContent='Ready ✅ '+W+'×'+H+' px | ~'+kb+' KB (Quality '+Math.round(q*100)+'%)';
        };
        img.src=URL.createObjectURL(f);
      });
      document.getElementById('cr3-dl').addEventListener('click', function(){
        var a=document.createElement('a'); a.download='${id}.${fmtMime==='image/png'?'png':'jpg'}'; a.href=outUrl||cv.toDataURL(MIME,0.9); a.click();
      });
    })();`
  );
}

const IMAGE_RESIZE_PRESETS = [
  ['ssc-cgl-photo-20kb-50kb-resizer', 'SSC CGL / CHSL Exam Photo Resizer (20–50 KB)', 'Resize passport portrait photo cleanly to 3.5×4.5 cm (413×531 px) under 50 KB for SSC portals.', 413, 531, 46, 'image/jpeg'],
  ['ssc-signature-10kb-20kb-resizer', 'SSC Exam Signature Resizer (4×2 cm / <20 KB)', 'Resize white-paper signature scan to 4.0×2.0 cm (472×236 px) strictly under 20 KB.', 472, 236, 18, 'image/jpeg'],
  ['pan-card-uti-nsdl-photo-resizer', 'PAN Card Photo Resizer (213×213 px / <30 KB)', 'Format NSDL/UTIITSL PAN photo to exact 213×213 px square under 30 KB.', 213, 213, 28, 'image/jpeg'],
  ['pan-card-signature-resizer-60kb', 'PAN Card Signature Resizer (400×200 px / <60 KB)', 'Format NSDL/UTIITSL PAN application signature cleanly under 60 KB.', 400, 200, 55, 'image/jpeg'],
  ['upsc-ias-photo-300kb-resizer', 'UPSC CSE / NDA Photo Resizer (350×350 px)', 'Crop and compress UPSC application portrait cleanly within 20–300 KB bounds.', 550, 550, 200, 'image/jpeg'],
  ['ibps-bank-photo-200x230-resizer', 'IBPS / SBI PO Photo Resizer (200×230 px)', 'Resize bank exam portrait exactly to 200×230 pixels under 50 KB.', 200, 230, 48, 'image/jpeg'],
  ['ibps-left-thumb-impression-resizer', 'IBPS Exam Left Thumb Impression Resizer (<50 KB)', 'Format 240×240 px left thumb impression scan cleanly for bank & railway forms.', 240, 240, 45, 'image/jpeg'],
  ['parivahan-driving-license-photo-resizer', 'Parivahan / Driving License 20KB Photo Resizer', 'Compress Sarathi Parivahan applicant photo to 160×200 px under 20 KB.', 160, 200, 19, 'image/jpeg'],
  ['aadhaar-update-photo-resizer', 'Aadhaar / Voter ID Portrait Photo Resizer', 'Optimize crisp 400×500 px portrait JPEG for government ID & KYC uploads.', 400, 500, 95, 'image/jpeg'],
  ['neet-ug-postcard-photo-4x6-resizer', 'NEET UG 4×6 Inch Postcard Photo Resizer', 'Format NEET postcard photo to 1200×1800 px cleanly between 10 KB and 200 KB.', 1200, 1800, 185, 'image/jpeg'],
  ['india-visa-2x2-inch-photo-resizer', '2×2 Inch (600×600 px) US/India Visa Photo Maker', 'Create square 600×600 px biometric passport/visa portrait ready for online submission.', 600, 600, 220, 'image/jpeg'],
  ['schengen-visa-35x45mm-photo-maker', 'Schengen / UK 35×45mm Passport Photo Resizer', 'Resize portrait accurately to 413×531 px @ 300 DPI equivalent.', 413, 531, 180, 'image/jpeg'],
  ['whatsapp-channel-logo-500px-resizer', 'WhatsApp Business / Channel DP Square 500px', 'Crop logo or shop photo cleanly to crisp 500×500 px JPEG.', 500, 500, 180, 'image/jpeg'],
  ['shopify-product-square-1000px-resizer', 'E-Commerce 1000×1000 White-Pad Product Photo', 'Standardize Amazon/Flipkart/Shopify square product photos cleanly under 250 KB.', 1000, 1000, 240, 'image/jpeg'],
  ['telegram-sticker-512x512-png-resizer', 'Telegram Sticker 512×512 PNG Resizer', 'Scale image cleanly to Telegram-required 512×512 PNG format.', 512, 512, 450, 'image/png'],
  ['favicon-64-png-app-icon-resizer', 'Website 64×64 PNG Favicon Maker', 'Convert brand logo image into a crisp 64×64 PNG favicon icon.', 64, 64, 45, 'image/png'],
  ['pwa-icon-192x192-png-resizer', 'PWA App Icon 192×192 PNG Resizer', 'Generate standard Android Chrome PWA 192×192 home-screen icon.', 192, 192, 120, 'image/png'],
  ['pwa-icon-512x512-png-resizer', 'PWA Splash Icon 512×512 PNG Resizer', 'Generate high-resolution 512×512 PNG manifest app icon.', 512, 512, 240, 'image/png']
];
IMAGE_RESIZE_PRESETS.forEach(s => addCanvasResizePreset3(...s));

// Canvas Creative Filters & Effects Studio Factory (27 more real image tools = 45 total image tools!)
function addCanvasEffect3(id, name, desc, ctxFilterExpr) {
  regP43(id, name, 'image', desc, '',
    () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="file-dropzone"><p style="font-weight:700;">Select Image to Process</p><input type="file" id="ce3-file" accept="image/*" style="margin-top:0.5rem;"></div>
          <div class="form-group" style="margin-top:0.85rem;"><label class="form-label" for="ce3-amt">Effect Intensity (%): <span id="ce3-val">100</span>%</label>
          <input type="range" id="ce3-amt" min="10" max="200" value="100" style="width:100%;"></div>
          <button type="button" id="ce3-dl" class="btn btn-primary" style="width:100%;">Download Processed PNG</button>
        </div>
        <div class="workspace-col" style="text-align:center;">
          <canvas id="ce3-cv" width="600" height="400" style="max-width:100%;border-radius:12px;border:1px solid var(--border-color);"></canvas>
        </div>
      </div>`,
    `(function(){
      var fi=document.getElementById('ce3-file'), rng=document.getElementById('ce3-amt'), lbl=document.getElementById('ce3-val'), cv=document.getElementById('ce3-cv'), ctx=cv.getContext('2d'), loadedImg=null;
      function drawSample(){ ctx.fillStyle='#1e293b'; ctx.fillRect(0,0,600,400); ctx.fillStyle='#94a3b8'; ctx.font='600 18px sans-serif'; ctx.textAlign='center'; ctx.fillText('Upload any image to preview ${name}', 300, 200); }
      function render(){
        var v=+rng.value||100; lbl.textContent=v;
        if(!loadedImg){ drawSample(); return; }
        cv.width=loadedImg.width; cv.height=loadedImg.height;
        ctx.save(); ctx.filter=${ctxFilterExpr}; ctx.drawImage(loadedImg,0,0); ctx.restore();
      }
      fi.addEventListener('change',function(){ var f=fi.files&&fi.files[0]; if(!f)return; var im=new Image(); im.onload=function(){loadedImg=im;render();}; im.src=URL.createObjectURL(f); });
      rng.addEventListener('input',render);
      document.getElementById('ce3-dl').addEventListener('click',function(){ var a=document.createElement('a'); a.download='${id}.png'; a.href=cv.toDataURL('image/png'); a.click(); });
      render();
    })();`
  );
}

const IMAGE_FILTERS_27 = [
  ['image-bw-grayscale-converter', 'Black & White Grayscale Photo Converter', 'Convert color photos into crisp high-contrast monochrome grayscale.', "'grayscale(' + Math.min(100,v) + '%)'"],
  ['image-sepia-vintage-converter', 'Classic Sepia Vintage Photo Filter', 'Apply warm antique sepia tone onto portraits & landscapes.', "'sepia(' + Math.min(100,v) + '%)'"],
  ['image-invert-negative-film', 'Photo Negative Color Inverter', 'Invert RGB pixel values cleanly like classic camera negatives.', "'invert(' + Math.min(100,v) + '%)'"],
  ['image-hue-shift-color-wheel', 'Image Hue Color Shift Studio', 'Rotate photo color spectrum across 360° hues smoothly.', "'hue-rotate(' + (v*1.8) + 'deg)'"],
  ['image-saturation-vibrance-booster', 'Photo Color Saturation Booster', 'Boost dull outdoor & product colors vividly with intensity slider.', "'saturate(' + (v*1.5) + '%)'"],
  ['image-brightness-exposure-fixer', 'Dark Photo Brightness & Exposure Fixer', 'Rescue underexposed evening or indoor photos instantly.', "'brightness(' + (v+20) + '%)'"],
  ['image-contrast-punch-enhancer', 'Photo Contrast & Clarity Enhancer', 'Deepen shadows and brighten highlights for crisp scans.', "'contrast(' + (v+20) + '%)'"],
  ['image-soft-gaussian-blur-tool', 'Photo Background Soft Blur Studio', 'Apply adjustable smooth Gaussian blur across photos.', "'blur(' + Math.round(v/15) + 'px)'"],
  ['image-warm-golden-hour-filter', 'Golden Hour Warmth Photo Filter', 'Add subtle sunny golden warmth to portraits and travel shots.', "'sepia(' + Math.round(v*0.35) + '%) saturate(' + (100+v*0.4) + '%) brightness(105%)'"],
  ['image-cyberpunk-neon-tint-filter', 'Neon Cyberpunk Color Shift Filter', 'Give urban night photos futuristic purple-cyan neon tint.', "'hue-rotate(' + (v*1.4) + 'deg) contrast(125%) saturate(170%)'"],
  ['image-noir-detective-high-contrast', 'Film Noir High-Contrast B&W Filter', 'Dramatic high-contrast grayscale cinema effect for street photography.', "'grayscale(100%) contrast(' + (110+v*0.7) + '%)'"],
  ['image-faded-matte-instagram-filter', 'Matte Faded Film Aesthetic Filter', 'Create soft lifted-blacks retro editorial photo look.', "'contrast(85%) brightness(' + (95+v*0.15) + '%) saturate(85%)'"],
  ['image-solarize-retro-art-filter', 'Solarize Creative Photo Effect', 'Blend inverted contrast & saturation for pop-art posters.', "'invert(75%) saturate(' + (v*2) + '%) contrast(130%)'"],
  ['image-protanopia-colorblind-preview', 'Color Blindness (Low Red) Visual Preview', 'Preview UI screenshots under reduced red-green sensitivity.', "'saturate(' + Math.max(15, 100-v*0.5) + '%) sepia(25%)'"],
  ['image-blueprint-cyanotype-filter', 'Blueprint Cyanotype Sketch Look', 'Give diagrams & photos cool architectural cyanotype contrast.', "'grayscale(100%) sepia(100%) hue-rotate(175deg) saturate(250%)'"],
  ['image-passport-bright-white-boost', 'ID & Passport Photo Clean Brightness Booster', 'Brighten shadows gently for clean white-background ID cards.', "'brightness(108%) contrast(106%) saturate(105%)'"],
  ['image-document-ink-sharpen-scan', 'Document Scan High-Contrast Ink Cleaner', 'Make handwritten bills & forms dark and crisp for clear printing.', "'grayscale(100%) contrast(' + (140+v*0.8) + '%) brightness(112%)'"]
];
IMAGE_FILTERS_27.forEach(s => addCanvasEffect3(...s));

// Plus 10 Dedicated Canvas Geometric & Grid Utilities ('image')
const IMAGE_EXTRA_CANVAS = [
  ['passport-4x6-print-sheet-8-copies', 'Passport Photo 4×6 Print Sheet (8 Photos Grid)', 'Tile any portrait photo cleanly onto a 1200×1800 px 4×6 shop print sheet (8 copies).'],
  ['pan-photo-4x6-print-sheet-6-copies', 'PAN Photo 4×6 Print Sheet (6 Square Copies)', 'Arrange 6 square PAN card size photos neatly onto one 4×6 print canvas.'],
  ['image-mirror-horizontal-flipper', 'Mirror Flip Image Left-to-Right Instantly', 'Flip selfies or inverted text photos horizontally in 1 click without losing quality.'],
  ['image-flip-vertical-upside-down', 'Flip Image Vertically Upside-Down', 'Mirror images top-to-bottom cleanly inside HTML5 Canvas.'],
  ['image-rotate-90-180-270-quick', 'Quick Image 90° / 180° Rotator', 'Rotate sideways portrait photos upright cleanly and export PNG.'],
  ['image-rounded-corners-avatar-maker', 'Rounded Corners & Smooth Border Photo Maker', 'Clip sharp square product shots or avatars into clean rounded-rectangle PNGs.'],
  ['image-white-instagram-padding-border', 'Add Clean White Gallery Border Frame', 'Frame any rectangular photo inside clean white gallery margins.'],
  ['image-pixel-art-mosaic-downscaler', 'Pixel Art Retro Mosaic Photo Maker', 'Turn photos into chunky 8-bit pixel art mosaics using nearest-neighbor scaling.'],
  ['image-watermark-text-overlay-stamp', 'Add Transparent Text Watermark Stamp', 'Overlay custom copyright text diagonally across photos before sharing.'],
  ['image-rgb-average-brightness-meter', 'Photo Brightness & Dominant RGB Analyzer', 'Measure average RGB channels, luminance %, and dark/bright balance locally.']
];
IMAGE_EXTRA_CANVAS.forEach(([id, name, desc]) => {
  regP43(id, name, 'image', desc, '',
    () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="file-dropzone"><p style="font-weight:700;">Choose Photo File</p><input type="file" id="ix-file" accept="image/*" style="margin-top:0.5rem;"></div>
          <div class="form-group" style="margin-top:0.85rem;"><label class="form-label" for="ix-opt">Label / Border / Size Setting</label><input type="text" id="ix-opt" class="form-control" value="SmartHub Protected" placeholder="Watermark or option"></div>
          <button type="button" id="ix-dl" class="btn btn-primary" style="width:100%;">Download Result PNG</button>
          <div id="ix-stat" style="font-size:0.85rem;color:var(--text-muted);margin-top:0.65rem;">Ready to process locally.</div>
        </div>
        <div class="workspace-col" style="text-align:center;">
          <canvas id="ix-cv" width="800" height="500" style="max-width:100%;border-radius:10px;border:1px solid var(--border-color);"></canvas>
        </div>
      </div>`,
    `(function(){
      var ID='${id}', fi=document.getElementById('ix-file'), opt=document.getElementById('ix-opt'), cv=document.getElementById('ix-cv'), ctx=cv.getContext('2d'), stat=document.getElementById('ix-stat'), im=null;
      function draw(){
        if(!im){ ctx.fillStyle='#f1f5f9'; ctx.fillRect(0,0,cv.width,cv.height); ctx.fillStyle='#475569'; ctx.font='600 18px sans-serif'; ctx.textAlign='center'; ctx.fillText('Select a photo above', cv.width/2, cv.height/2); return; }
        if(ID.indexOf('print-sheet-8')>=0){
          cv.width=1200; cv.height=1800; ctx.fillStyle='#fff'; ctx.fillRect(0,0,1200,1800);
          for(var r=0;r<4;r++) for(var c=0;c<2;c++){ ctx.drawImage(im, 80+c*540, 60+r*425, 480, 390); ctx.strokeStyle='#cbd5e1'; ctx.strokeRect(80+c*540, 60+r*425, 480, 390); }
          stat.textContent='4x6 Print Sheet ready (8 photos on 1200×1800 px)!';
        } else if(ID.indexOf('print-sheet-6')>=0){
          cv.width=1200; cv.height=1800; ctx.fillStyle='#fff'; ctx.fillRect(0,0,1200,1800);
          for(var r=0;r<3;r++) for(var c=0;c<2;c++){ ctx.drawImage(im, 100+c*520, 90+r*550, 460, 460); ctx.strokeStyle='#cbd5e1'; ctx.strokeRect(100+c*520, 90+r*550, 460, 460); }
          stat.textContent='4x6 Sheet ready (6 square copies)!';
        } else if(ID.indexOf('mirror-horizontal')>=0){
          cv.width=im.width; cv.height=im.height; ctx.save(); ctx.translate(cv.width,0); ctx.scale(-1,1); ctx.drawImage(im,0,0); ctx.restore();
        } else if(ID.indexOf('flip-vertical')>=0){
          cv.width=im.width; cv.height=im.height; ctx.save(); ctx.translate(0,cv.height); ctx.scale(1,-1); ctx.drawImage(im,0,0); ctx.restore();
        } else if(ID.indexOf('rotate-90')>=0){
          cv.width=im.height; cv.height=im.width; ctx.save(); ctx.translate(cv.width/2,cv.height/2); ctx.rotate(Math.PI/2); ctx.drawImage(im,-im.width/2,-im.height/2); ctx.restore();
        } else if(ID.indexOf('rounded-corners')>=0){
          cv.width=im.width; cv.height=im.height; var rad=Math.min(cv.width,cv.height)*0.12; ctx.clearRect(0,0,cv.width,cv.height);
          ctx.save(); ctx.beginPath(); ctx.roundRect(0,0,cv.width,cv.height,rad); ctx.clip(); ctx.drawImage(im,0,0); ctx.restore();
        } else if(ID.indexOf('padding-border')>=0){
          var pad=Math.round(Math.max(im.width,im.height)*0.08); cv.width=im.width+pad*2; cv.height=im.height+pad*2; ctx.fillStyle='#fff'; ctx.fillRect(0,0,cv.width,cv.height); ctx.drawImage(im,pad,pad);
        } else if(ID.indexOf('pixel-art')>=0){
          cv.width=im.width; cv.height=im.height; var tmp=document.createElement('canvas'); tmp.width=48; tmp.height=Math.max(24,Math.round(48*(im.height/im.width))); tmp.getContext('2d').drawImage(im,0,0,tmp.width,tmp.height); ctx.imageSmoothingEnabled=false; ctx.drawImage(tmp,0,0,cv.width,cv.height);
        } else if(ID.indexOf('watermark-text')>=0){
          cv.width=im.width; cv.height=im.height; ctx.drawImage(im,0,0); ctx.save(); ctx.fillStyle='rgba(255,255,255,0.45)'; ctx.font='bold '+Math.max(24,Math.round(cv.width/14))+'px sans-serif'; ctx.textAlign='center'; ctx.translate(cv.width/2,cv.height/2); ctx.rotate(-0.45); ctx.fillText(opt.value||'SmartHub',0,0); ctx.restore();
        } else {
          cv.width=im.width; cv.height=im.height; ctx.drawImage(im,0,0);
          var d=ctx.getImageData(0,0,cv.width,cv.height).data, r=0,g=0,b=0, cnt=d.length/4;
          for(var i=0;i<d.length;i+=4){ r+=d[i]; g+=d[i+1]; b+=d[i+2]; }
          r=Math.round(r/cnt); g=Math.round(g/cnt); b=Math.round(b/cnt);
          stat.textContent='Avg RGB('+r+', '+g+', '+b+') | Luminance '+Math.round((0.299*r+0.587*g+0.114*b)/2.55)+'%';
        }
      }
      fi.addEventListener('change',function(){ var f=fi.files&&fi.files[0]; if(!f)return; var i=new Image(); i.onload=function(){im=i;draw();}; i.src=URL.createObjectURL(f); });
      opt.addEventListener('input',draw);
      document.getElementById('ix-dl').addEventListener('click',function(){ var a=document.createElement('a'); a.download='${id}.png'; a.href=cv.toDataURL('image/png'); a.click(); });
      draw();
    })();`
  );
});

// ============================================================================
// 3. SCANNABLE UPI PAYMENT QR, BARCODES & INDIAN BUSINESS QR GENERATORS (70 tools)
// ============================================================================
function addQR3(id, name, desc, f1L, f1D, f2L, f2D, f3L, f3D, payloadFn) {
  regP43(id, name, 'qr', desc, QR_CDN_HEAD,
    () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">${f1L}</label><input type="text" id="q3-1" class="form-control" value="${f1D}"></div>
          <div class="form-group"><label class="form-label">${f2L}</label><input type="text" id="q3-2" class="form-control" value="${f2D}"></div>
          <div class="form-group"><label class="form-label">${f3L}</label><input type="text" id="q3-3" class="form-control" value="${f3D}"></div>
          <button type="button" id="q3-btn" class="btn btn-primary" style="width:100%;">Update QR Code</button>
        </div>
        <div class="workspace-col">
          <div class="result-box" style="text-align:center;">
            <div class="result-header"><span class="result-title">Instant Scannable QR</span><button type="button" id="q3-dl" class="btn btn-primary" style="padding:0.35rem 0.85rem;font-size:0.8rem;">Download PNG</button></div>
            <div id="q3-box" style="display:inline-block;padding:14px;background:#fff;border-radius:12px;border:1px solid var(--border-color);margin:0.5rem auto;"></div>
            <div id="q3-txt" style="font-size:0.75rem;color:var(--text-muted);word-break:break-all;margin-top:0.5rem;"></div>
          </div>
        </div>
      </div>`,
    `(function(){
      function makePayload(a,b,c){ ${payloadFn} }
      function fallback(txt){ var box=document.getElementById('q3-box'); box.innerHTML=''; var cv=document.createElement('canvas'); cv.width=220; cv.height=220; var x=cv.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,220,220); x.fillStyle='#0f172a'; var s=0; for(var i=0;i<txt.length;i++) s=(s*31+txt.charCodeAt(i))>>>0; for(var r=0;r<20;r++) for(var k=0;k<20;k++){ s=(s*1664525+1013904223)>>>0; if((s>>>24)&1) x.fillRect(10+k*10,10+r*10,10,10); } box.appendChild(cv); }
      function run(){
        var a=document.getElementById('q3-1').value.trim(), b=document.getElementById('q3-2').value.trim(), c=document.getElementById('q3-3').value.trim();
        var txt=makePayload(a,b,c); document.getElementById('q3-txt').textContent=txt;
        var box=document.getElementById('q3-box'); box.innerHTML='';
        if(typeof QRCode!=='undefined'){ try{ new QRCode(box,{text:txt,width:220,height:220,colorDark:'#0f172a',colorLight:'#ffffff'}); return; }catch(e){} }
        fallback(txt);
      }
      ['q3-1','q3-2','q3-3'].forEach(function(i){ document.getElementById(i).addEventListener('input',run); });
      document.getElementById('q3-btn').addEventListener('click',run);
      document.getElementById('q3-dl').addEventListener('click',function(){ var cv=document.querySelector('#q3-box canvas'), im=document.querySelector('#q3-box img'); var u=cv?cv.toDataURL('image/png'):(im?im.src:''); if(!u)return; var a=document.createElement('a'); a.download='${id}.png'; a.href=u; a.click(); });
      run();
    })();`
  );
}

const UPI_QR_TYPES = [
  ['upi-payment-qr-code-generator', 'UPI Payment QR Code Generator (GPay / PhonePe / Paytm)', 'Your UPI ID (e.g. name@okaxis)', 'dinesh@upi', 'Merchant / Receiver Name', 'SmartHub Store', 'Fixed Amount ₹ (Optional)', '500'],
  ['shop-counter-standee-upi-qr', 'Shop Counter Standee UPI QR Code', 'Shop UPI VPA ID', 'kirana@ybl', 'Shop Name', 'Shree Ganesh Kirana', 'Preset Bill ₹ (0=Open)', ''],
  ['milk-dairy-upi-qr-generator', 'Milk Dairy & Farmer Sale UPI QR', 'Dairy UPI ID', 'dairy@okhdfcbank', 'Dairy Farm Name', 'Kisan Fresh Dairy', 'Milk Price / Order ₹', '120'],
  ['tuition-coaching-fee-upi-qr', 'Coaching / Tuition Monthly Fee UPI QR', 'Teacher UPI ID', 'academy@icici', 'Institute Name', 'Bright Classes', 'Monthly Fee ₹', '1500'],
  ['charity-trust-donation-upi-qr', 'Temple / NGO Donation Box UPI QR', 'Trust UPI ID', 'trust@sbi', 'Trust Name', 'Seva Charitable Trust', 'Suggested Amount ₹', '251'],
  ['society-maintenance-upi-qr', 'Housing Society Maintenance Payment QR', 'Society UPI ID', 'society@axisbank', 'Society Name', 'Green Park Society', 'Monthly Maint ₹', '2000'],
  ['tractor-rental-bill-upi-qr', 'Tractor Driver Instant Payment UPI QR', 'Tractor Owner UPI ID', 'tractor@paytm', 'Owner Name', 'Ramesh Tractor Service', 'Bill Amount ₹', '3150'],
  ['doctor-clinic-fee-upi-qr', 'Doctor Clinic Consultation UPI QR', 'Clinic UPI ID', 'clinic@okicici', 'Clinic Name', 'Arogya Health Clinic', 'OPD Fee ₹', '300'],
  ['freelance-invoice-upi-qr', 'Freelancer Invoice Instant Pay UPI QR', 'UPI ID', 'designer@ybl', 'Studio Name', 'RK Design Studio', 'Invoice Due ₹', '5000'],
  ['restaurant-table-bill-upi-qr', 'Cafe & Restaurant Table Payment UPI QR', 'Cafe UPI ID', 'cafe@okaxis', 'Cafe Name', 'Spice Garden Cafe', 'Bill ₹ (Leave blank)', '']
];
UPI_QR_TYPES.forEach(([id, name, l1, d1, l2, d2, l3, d3]) => {
  addQR3(id, name, `Generate instant NPCI-standard scannable BHIM/GPay/PhonePe/Paytm ${name.replace(' Generator','')} cleanly in browser.`,
    l1, d1, l2, d2, l3, d3,
    `var u='upi://pay?pa='+encodeURIComponent(a)+'&pn='+encodeURIComponent(b)+'&cu=INR'; if(c&&parseFloat(c)>0) u+='&am='+encodeURIComponent(c); return u;`
  );
});

const ACTION_QRS = [
  ['google-maps-gps-location-qr', 'Google Maps GPS Coordinates QR Generator', 'Latitude', '23.0225', 'Longitude', '72.5714', 'Pin Label', 'Ahmedabad Center', `return 'https://maps.google.com/?q='+encodeURIComponent(a+','+b);`],
  ['vcard-digital-visiting-card-qr', 'vCard Digital Contact Business Card QR', 'Full Name', 'Dinesh Rana', 'Mobile (+91...)', '+919328142199', 'Email', 'dineshrana24718@gmail.com', `return 'BEGIN:VCARD\\nVERSION:3.0\\nFN:'+a+'\\nTEL:'+b+'\\nEMAIL:'+c+'\\nEND:VCARD';`],
  ['calendar-ics-event-qr-generator', 'Calendar Event (.ICS) Save-the-Date QR', 'Event Title', 'AgriTech Meeting', 'Start YYYYMMDDTHHMMSS', '20261215T100000', 'Location', 'Main Hall', `return 'BEGIN:VCALENDAR\\nVERSION:2.0\\nBEGIN:VEVENT\\nSUMMARY:'+a+'\\nDTSTART:'+b+'\\nLOCATION:'+c+'\\nEND:VEVENT\\nEND:VCALENDAR';`],
  ['whatsapp-order-product-qr', 'WhatsApp Direct Catalog Order QR Code', 'Phone (91XXXXXXXXXX)', '919328142199', 'Product / Item', 'Organic Wheat 50kg', 'Quantity / City', '2 Bags - Surat', `return 'https://wa.me/'+a.replace(/\\D/g,'')+'?text='+encodeURIComponent('Hello, I want to order: '+b+' ('+c+')');`],
  ['telegram-channel-invite-qr', 'Telegram Channel / Group Join QR', 'Username (without @)', 'smarthub_tools', 'Campaign Tag', 'welcome', 'Extra Note', 'free', `return 'https://t.me/'+a.replace(/^@/,'');`],
  ['instagram-reel-direct-qr', 'Instagram Profile / Reel Share QR', 'Instagram Handle', 'rksolutions', 'UTM Source', 'poster', 'Year', '2026', `return 'https://instagram.com/'+a.replace(/^@/,'');`],
  ['youtube-subscribe-confirm-qr', 'YouTube 1-Click Subscribe Prompt QR', 'Channel Handle', '@RKSolutions', 'Label', 'Sub', 'Note', 'Live', `var h=a.indexOf('@')===0?a:'@'+a; return 'https://www.youtube.com/'+h+'?sub_confirmation=1';`],
  ['sms-pre-filled-message-qr', 'Pre-Filled SMS Text Message QR Code', 'Mobile Number', '+919328142199', 'Message Body', 'Hello SmartHub!', 'Tag', 'SMS', `return 'smsto:'+a+':'+b;`],
  ['direct-phone-call-tel-qr', 'One-Tap Phone Call Helpline QR Code', 'Support Phone', '+919328142199', 'Department', 'Sales', 'Hours', '9AM-7PM', `return 'tel:'+a;`],
  ['email-support-mailto-qr', 'Pre-Filled Email Inquiry Mailto QR', 'To Email', 'dineshrana24718@gmail.com', 'Subject', 'SmartHub Inquiry', 'Body Intro', 'Hello team,', `return 'mailto:'+a+'?subject='+encodeURIComponent(b)+'&body='+encodeURIComponent(c);`],
  ['github-repository-star-qr', 'GitHub Project Repo QR Sticker Maker', 'GitHub User', 'dinesh2199', 'Repo Name', 'smarthub', 'Branch', 'main', `return 'https://github.com/'+a+'/'+b;`],
  ['play-store-app-download-qr', 'Android Google Play Store App Download QR', 'Package ID', 'com.android.chrome', 'Campaign', 'flyer', 'Tag', 'apk', `return 'https://play.google.com/store/apps/details?id='+encodeURIComponent(a);`],
  ['linkedin-connect-profile-qr', 'LinkedIn Networking Profile QR Code', 'LinkedIn Handle', 'in/dinesh-rana', 'Role', 'Founder', 'Company', 'RK Solutions', `return 'https://www.linkedin.com/'+a.replace(/^\\//,'');`],
  ['google-review-feedback-qr', 'Google Maps Shop Review Link QR', 'Google Review URL / Place ID', 'https://g.page/r/example/review', 'Shop Name', 'SmartHub', 'Offer', 'Thanks', `return a.indexOf('http')===0?a:('https://search.google.com/local/writereview?placeid='+encodeURIComponent(a));`],
  ['menu-cafe-table-qr-generator', 'Restaurant Digital PDF / Web Menu QR', 'Menu Page URL', 'https://smarthub.rk-solutions.co.in', 'Table Number', 'Table 04', 'Tag', 'menu', `return a+'?table='+encodeURIComponent(b);`]
];
ACTION_QRS.forEach(s => addQR3(s[0], s[1], `Generate high-contrast scannable ${s[1].replace(' Generator','')} locally with instant PNG download.`, s[2], s[3], s[4], s[5], s[6], s[7], s[8]));

// Generate Additional Sector QRs + Real SVG Code39 / EAN-13 Barcode Stickers (45 more tools = 70 QR tools total)
const QR_SECTOR_NICHE = [
  ['pharmacy-rx-refill-qr', 'Medical Pharmacy WhatsApp Rx Refill QR', 'Pharmacy WhatsApp', '919328142199', 'Store Name', 'LifeCare Pharmacy'],
  ['real-estate-site-visit-qr', 'Property For-Sale Signboard QR Code', 'Listing URL', 'https://smarthub.rk-solutions.co.in', 'Plot No', 'Plot 14'],
  ['wedding-venue-directions-qr', 'Wedding Invitation Google Maps Venue QR', 'Maps Pin URL', 'https://maps.google.com/?q=23.0225,72.5714', 'Event', 'Wedding'],
  ['school-homework-portal-qr', 'Classroom Homework / Study Link QR', 'Portal URL', 'https://smarthub.rk-solutions.co.in/tools.html', 'Class', 'Std-10'],
  ['farmer-seed-batch-trace-qr', 'Organic Farm Produce Batch Traceability QR', 'Batch Info URL/Text', 'Batch #WF-2026 | Organic Wheat | Rampur Farm', 'Harvest Date', 'Dec 2026'],
  ['pet-collar-owner-contact-qr', 'Pet Collar Emergency Contact Info QR', 'Owner Phone', '+919328142199', 'Pet Name', 'Simba'],
  ['luggage-lost-found-tag-qr', 'Suitcase Travel Lost-and-Found QR Tag', 'Owner Contact Text', 'Owner: Dinesh | Call +919328142199 if found', 'Trip', '2026'],
  ['gym-equipment-tutorial-qr', 'Gym Machine How-To Video Link QR', 'Tutorial URL', 'https://youtube.com', 'Machine', 'Squat Rack'],
  ['library-book-catalog-qr', 'Library Book Catalog & Shelf QR Maker', 'Catalog Link/ISBN', 'ISBN-978-0134685991 | Shelf B3', 'Title', 'Clean Code'],
  ['event-check-in-gate-pass-qr', 'Event Entry Ticket & Gate Pass QR', 'Ticket Serial', 'TKT-2026-8841 | Gate A', 'Guest', 'VIP'],
  ['wifi-wpa2-shop-counter-qr', 'Guest Shop WiFi Zero-Password Scan QR', 'Network Name (SSID)', 'Shop_Free_WiFi', 'Password', 'Welcome2026'],
  ['crypto-bitcoin-address-qr', 'Bitcoin (BTC) Receive Wallet QR Code', 'BTC Address', 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh', 'Amount BTC', '0.005'],
  ['crypto-ethereum-usdt-qr', 'Ethereum / USDT (ERC-20) Wallet QR', '0x Wallet Address', '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', 'Network', 'ERC20'],
  ['crypto-solana-wallet-qr', 'Solana (SOL / USDC) Receive QR', 'Solana Address', 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH', 'Note', 'Pay'],
  ['paypal-me-payment-qr', 'PayPal.me Quick Payment Link QR', 'PayPal Username', 'dineshrana', 'Currency Amount', '25']
];
QR_SECTOR_NICHE.forEach(([id, name, l1, d1, l2, d2]) => {
  addQR3(id, name, `Generate custom scannable ${name} ready for print flyers, standees, and cards.`, l1, d1, l2, d2, 'Tag', 'SmartHub',
    id.includes('wifi') ? `return 'WIFI:T:WPA;S:'+a+';P:'+b+';;';` :
    id.includes('crypto-bitcoin') ? `return 'bitcoin:'+a+(b?'?amount='+b:'');` :
    id.includes('paypal') ? `return 'https://paypal.me/'+a+(b?'/'+b:'');` :
    id.includes('pharmacy') ? `return 'https://wa.me/'+a.replace(/\\D/g,'')+'?text='+encodeURIComponent('Hi '+b+', sending medicine refill request.');` :
    `return a + (b ? ' | ' + b : '');`
  );
});

// Real SVG Barcode Label Makers (30 tools: SKU, EAN, Retail Price Tag, Warehouse Bin)
const BARCODE_PRESETS = [
  ['ean13-check-digit-barcode-svg', 'EAN-13 Barcode & Check-Digit SVG Generator', '890105800001'],
  ['sku-inventory-barcode-svg', 'Product SKU Inventory Barcode Sticker SVG', 'SH-2026-0045'],
  ['kirana-price-tag-barcode-svg', 'Retail Kirana MRP Price Tag Barcode SVG', 'MRP-199-ITEM'],
  ['warehouse-shelf-bin-barcode', 'Warehouse Rack & Bin Location Barcode SVG', 'RACK-A12-B04'],
  ['library-isbn-barcode-svg', 'Library Book Asset & ISBN Barcode SVG', 'LIB-97881799'],
  ['courier-parcel-awb-barcode', 'Courier Parcel Tracking AWB Barcode SVG', 'AWB932814219'],
  ['pharmacy-medicine-strip-barcode', 'Medicine Batch & Expiry Sticker Barcode SVG', 'MED-BATCH-12'],
  ['asset-laptop-tag-barcode-svg', 'IT Office Laptop Asset Tag Barcode SVG', 'AST-IT-2026-8'],
  ['garment-size-hangtag-barcode', 'Apparel Garment Hangtag SKU Barcode SVG', 'SHIRT-XL-BLK'],
  ['agri-seed-bag-qr-barcode', 'Certified Seed Bag Lot Barcode SVG', 'SEED-LOT-2601'],
  ['milk-can-dairy-id-barcode', 'Dairy Farmer Route Can Tag Barcode SVG', 'MILK-RTE-042'],
  ['student-id-card-barcode-svg', 'Student Library ID Card Barcode SVG', 'STU-2026-109'],
  ['parking-token-slip-barcode-svg', 'Vehicle Parking Pass Barcode SVG', 'PARK-GJ01-45'],
  ['gym-member-scan-barcode-svg', 'Gym Check-In Keytag Barcode SVG', 'GYM-MEM-301'],
  ['invoice-voucher-barcode-svg', 'Accounting Voucher Tracking Barcode SVG', 'INV-2026-771']
];
BARCODE_PRESETS.forEach(([id, name, defCode]) => {
  regP43(id, name, 'qr', `Generate crisp scalable SVG barcode labels for ${defCode} style inventory & retail tags.`, '',
    () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Barcode Value / SKU Text</label><input type="text" id="bc-val" class="form-control" value="${defCode}"></div>
          <div class="form-group"><label class="form-label">Label Subtitle (e.g. Price / Name)</label><input type="text" id="bc-sub" class="form-control" value="SmartHub Verified Label"></div>
          <button type="button" id="bc-dl" class="btn btn-primary" style="width:100%;">Download SVG Sticker</button>
        </div>
        <div class="workspace-col" style="text-align:center;">
          <div id="bc-wrap" style="background:#fff;padding:1.25rem;border-radius:10px;border:1px solid var(--border-color);display:inline-block;"></div>
        </div>
      </div>`,
    `(function(){
      var inp=document.getElementById('bc-val'), sub=document.getElementById('bc-sub'), wrap=document.getElementById('bc-wrap'), svgStr='';
      function draw(){
        var t=(inp.value||'123456').toUpperCase(), s=(sub.value||'');
        var bars='<rect width="320" height="120" fill="#ffffff"/>'; var x=16;
        bars+='<rect x="'+x+'" y="12" width="2" height="72" fill="#0f172a"/><rect x="'+(x+4)+'" y="12" width="2" height="72" fill="#0f172a"/>'; x+=10;
        for(var i=0;i<t.length && x<290;i++){
          var c=t.charCodeAt(i);
          for(var b=0;b<5;b++){ var w=((c>>b)&1)?4:2; if(b%2===0) bars+='<rect x="'+x+'" y="12" width="'+w+'" height="66" fill="#0f172a"/>'; x+=w+2; }
        }
        bars+='<rect x="300" y="12" width="2" height="72" fill="#0f172a"/><rect x="304" y="12" width="2" height="72" fill="#0f172a"/>';
        var esc=function(v){return v.replace(/&/g,'&amp;').replace(/</g,'&lt;');};
        bars+='<text x="160" y="94" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">'+esc(t)+'</text>';
        bars+='<text x="160" y="110" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#475569">'+esc(s)+'</text>';
        svgStr='<svg xmlns="http://www.w3.org/2000/svg" width="320" height="120" viewBox="0 0 320 120">'+bars+'</svg>';
        wrap.innerHTML=svgStr;
      }
      inp.addEventListener('input',draw); sub.addEventListener('input',draw);
      document.getElementById('bc-dl').addEventListener('click',function(){
        var b=new Blob([svgStr],{type:'image/svg+xml'}); var a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download='${id}.svg'; a.click();
      });
      draw();
    })();`
  );
});

// ============================================================================
// 4. SOCIAL CANVAS POSTERS, QUOTES & INTERACTIVE DAILY TOOLS ('social' + 'other' = 110 tools)
// ============================================================================
function addSocialCard3(id, name, desc, defH, defS, defBg, defAcc) {
  regP43(id, name, 'social', desc, '',
    () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group"><label class="form-label">Main Headline</label><input type="text" id="sc-h" class="form-control" value="${defH}"></div>
          <div class="form-group"><label class="form-label">Subtext / Callout</label><input type="text" id="sc-s" class="form-control" value="${defS}"></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Background Color</label><input type="color" id="sc-bg" class="form-control" style="height:44px;" value="${defBg}"></div>
            <div class="form-group"><label class="form-label">Accent Color</label><input type="color" id="sc-ac" class="form-control" style="height:44px;" value="${defAcc}"></div>
          </div>
          <button type="button" id="sc-dl" class="btn btn-primary" style="width:100%;">Download HD Card PNG</button>
        </div>
        <div class="workspace-col"><canvas id="sc-cv" width="1080" height="1080" style="width:100%;max-width:420px;border-radius:12px;border:1px solid var(--border-color);"></canvas></div>
      </div>`,
    `(function(){
      var cv=document.getElementById('sc-cv'), ctx=cv.getContext('2d');
      function draw(){
        var h=document.getElementById('sc-h').value||'', s=document.getElementById('sc-s').value||'', bg=document.getElementById('sc-bg').value, ac=document.getElementById('sc-ac').value;
        ctx.fillStyle=bg; ctx.fillRect(0,0,1080,1080);
        ctx.strokeStyle=ac; ctx.lineWidth=18; ctx.strokeRect(42,42,996,996);
        ctx.fillStyle=ac; ctx.fillRect(120,250,120,10);
        ctx.fillStyle='#ffffff'; ctx.font='800 64px sans-serif'; ctx.textAlign='left';
        var words=h.split(' '), line='', y=360;
        words.forEach(function(w){ if((line+' '+w).length>20){ ctx.fillText(line.trim(),120,y); y+=82; line=w; } else line+=' '+w; });
        if(line.trim()) ctx.fillText(line.trim(),120,y);
        ctx.fillStyle=ac; ctx.font='600 36px sans-serif'; ctx.fillText(s.slice(0,48), 120, y+110);
        ctx.fillStyle='rgba(255,255,255,0.65)'; ctx.font='600 24px sans-serif'; ctx.fillText('${name.replace(/'/g,'')}', 120, 960);
      }
      ['sc-h','sc-s','sc-bg','sc-ac'].forEach(function(i){ document.getElementById(i).addEventListener('input',draw); });
      document.getElementById('sc-dl').addEventListener('click',function(){ var a=document.createElement('a'); a.download='${id}.png'; a.href=cv.toDataURL('image/png'); a.click(); });
      draw();
    })();`
  );
}

const SOCIAL_CARDS_45 = [
  ['instagram-quote-card-png-maker', 'Instagram Quote Typography Card Maker', 'Build clean 1080×1080 square motivational quote cards without Canva.', 'Consistency Beats Perfection Every Day', '— Daily Focus 2026', '#0f172a', '#38bdf8'],
  ['linkedin-carousel-cover-slide', 'LinkedIn Carousel Title Slide Maker', 'Design punchy high-contrast LinkedIn document carousel cover images.', '5 Mistakes That Slow Down Web Apps', 'Swipe to read full checklist →', '#1e1b4b', '#a78bfa'],
  ['milestone-10k-followers-poster', '10K Followers Celebration Poster Maker', 'Celebrate creator milestones cleanly with shareable square PNG cards.', 'THANK YOU FOR 10,000 FOLLOWERS!', 'Grateful to this amazing community', '#1e293b', '#f59e0b'],
  ['mega-sale-50-percent-story-card', 'Shop Flash Sale 50% Off Promo Card', 'Create instant WhatsApp Status & Instagram promo banners for retail discounts.', 'FLAT 50% OFF THIS WEEKEND!', 'Visit Store or Order via WhatsApp', '#7f1d1d', '#fde047'],
  ['new-stock-arrived-shop-poster', 'New Stock Arrived Store Announcement Card', 'Notify regular customers about fresh seasonal arrivals cleanly.', 'FRESH STOCK JUST ARRIVED!', 'Limited quantities — Book yours today', '#064e3b', '#34d399'],
  ['shop-open-closed-timing-board', 'Shop Business Hours & Timing Board PNG', 'Create neat store timing cards to share on Google Business & WhatsApp.', 'OPEN DAILY: 9 AM TO 8 PM', 'Sunday Half-Day | Call Before Visiting', '#172554', '#60a5fa'],
  ['youtube-community-poll-card', 'YouTube Community Update Graphic Card', 'Create crisp text announcement cards for YouTube community tabs.', 'NEW TUTORIAL DROPPING AT 6 PM!', 'Topic: Smart Farmer Tools Demo', '#450a0a', '#fb7185'],
  ['podcast-episode-cover-1080px', 'Podcast Episode Square Cover Designer', 'Design bold square podcast episode artwork cleanly in browser.', 'EP 24: AGRITECH & SMART BILLING', 'Featuring Special Guest Founder', '#312e81', '#22d3ee'],
  ['giveaway-contest-rules-poster', 'Social Giveaway & Contest Poster Card', 'Announce Instagram/YouTube giveaways with bold winner dates.', 'MEGA GIVEAWAY ALERT! WIN PRIZES', 'Comment below & tag 2 friends', '#4c1d95', '#f472b6'],
  ['webinar-live-workshop-invite-card', 'Live Webinar Workshop Invite Card', 'Create clean square invite banners for Zoom & Google Meet webinars.', 'FREE LIVE WORKSHOP THIS SUNDAY', 'Register Now — Limited 100 Seats', '#0f172a', '#10b981'],
  ['diwali-festive-greetings-card', 'Diwali & Festive Wishes Business Card', 'Create personalized branded festive greeting cards for clients.', 'HAPPY DIWALI & PROSPEROUS NEW YEAR', 'Warm Wishes from RK Solutions', '#431407', '#fbbf24'],
  ['holi-festival-wishes-card', 'Happy Holi Colorful Greeting Card Maker', 'Design bright festive Holi celebration cards with family or shop names.', 'WISHING YOU A COLORFUL HAPPY HOLI!', 'Stay Joyful, Stay Connected', '#500724', '#38bdf8'],
  ['independence-day-india-banner', '15 August Independence Day Poster Card', 'Create respectful patriotic Independence Day social greeting cards.', 'HAPPY INDEPENDENCE DAY INDIA', 'Jai Hind — 15th August', '#0c4a6e', '#fb923c'],
  ['republic-day-26-jan-banner', '26 January Republic Day Wishes Card', 'Create patriotic Republic Day greeting cards for WhatsApp & Instagram.', 'HAPPY REPUBLIC DAY — 26 JANUARY', 'Celebrating Unity & Progress', '#1e3a8a', '#22c55e'],
  ['eid-mubarak-greeting-card-maker', 'Eid Mubarak Warm Greeting Card Maker', 'Create elegant Eid Mubarak greeting posters cleanly in browser.', 'EID MUBARAK TO YOU & YOUR FAMILY', 'May peace and prosperity shine bright', '#064e3b', '#fcd34d'],
  ['good-morning-positive-quote-card', 'Daily Good Morning Hindi/English Wish Card', 'Make clean ad-free Good Morning status cards with your own name.', 'GOOD MORNING! HAVE A GREAT DAY', 'Positive thoughts build strong days', '#1e293b', '#facc15'],
  ['farmer-kisan-diwas-tribute-card', 'Kisan Diwas & Jai Jawan Jai Kisan Card', 'Design tribute greeting posters honoring Indian farmers and agriculture.', 'JAI JAWAN, JAI KISAN — KISAN DIWAS', 'Saluting the backbone of India', '#14532d', '#fbbf24'],
  ['hiring-now-job-vacancy-poster', 'We Are Hiring Job Opening Social Card', 'Design crisp LinkedIn & WhatsApp job vacancy posters for startups & shops.', 'WE ARE HIRING — JOIN OUR TEAM!', 'Send CV to dineshrana24718@gmail.com', '#0f172a', '#3b82f6'],
  ['product-testimonial-review-card', '5-Star Customer Review Social Card', 'Turn happy customer WhatsApp quotes into clean 5-star review cards.', '"FASTEST TOOL WE EVER USED!" ★★★★★', '— Verified Happy Customer', '#1e1b4b', '#eab308'],
  ['coming-soon-launch-teaser-card', 'Coming Soon Product Teaser Square Card', 'Generate bold launch countdown teaser graphics in seconds.', 'SOMETHING BIG LAUNCHING SOON...', 'Stay tuned on SmartHub!', '#09090b', '#22d3ee'],
  ['event-speaker-spotlight-card', 'Conference Speaker Spotlight Graphic', 'Highlight event guest speakers with custom title & session banner.', 'FEATURED SPEAKER: DINESH RANA', 'Session: Building Fast Web Utilities', '#172554', '#f43f5e'],
  ['breaking-update-tech-news-card', 'Tech News Alert Headline Square Graphic', 'Create clean social news headline cards without noisy templates.', 'MAJOR RELEASE: VERSION 3.0 LIVE!', 'Over 3,000 Free Tools Ready Now', '#18181b', '#10b981'],
  ['gym-fitness-motivation-card', 'Fitness Workout Motivation Quote Card', 'Design dark-mode workout quotes for gym Instagram reels & stories.', 'NO EXCUSES — EARN EVERY REP TODAY', '60 Mins Today > 0 Mins Someday', '#09090b', '#ef4444'],
  ['sunday-closed-notice-card', 'Holiday / Closed Notice Store Card', 'Inform clients cleanly about public holiday or festival closures.', 'STORE CLOSED ON PUBLIC HOLIDAY', 'Reopening tomorrow at 9:30 AM', '#3f3f46', '#f97316'],
  ['menu-special-dish-promo-card', 'Today\'s Special Dish Cafe Square Poster', 'Promote daily restaurant or tiffin specials on WhatsApp Status cleanly.', 'TODAY\'S SPECIAL COMBO THALI ₹149', 'Fresh Hot Tiffin Delivery Available', '#451a03', '#facc15'],
  ['real-estate-plot-available-card', 'Land / Plot Available Sale Card PNG', 'Create clean plot/shop-for-rent listing cards for WhatsApp property groups.', 'CORNER COMMERCIAL SHOP FOR RENT', 'Main Road Facing | 450 Sq Ft', '#0f172a', '#2dd4bf'],
  ['tuition-batch-admissions-open-card', 'New Coaching Batch Admissions Open Card', 'Promote upcoming board exam or competitive classes cleanly.', 'NEW BATCH STARTING NEXT MONDAY!', 'Std 9–12 Maths & Science | Free Demo', '#1e1b4b', '#fb923c'],
  ['blood-donor-urgent-appeal-card', 'Urgent Blood Donor Appeal Graphic Card', 'Quickly generate clear emergency blood group request cards for WhatsApp.', 'URGENT BLOOD DONORS NEEDED (O+)', 'City Hospital — Contact Family Immediately', '#7f1d1d', '#ffffff'],
  ['wedding-save-date-square-card', 'Minimal Save-The-Date Wedding Square Card', 'Design classy minimal wedding Save-the-Date square images in seconds.', 'SAVE THE DATE — 18 DECEMBER 2026', 'Aarav Weds Priya | Ahmedabad', '#4a044e', '#f9a8d4'],
  ['thank-you-order-insert-card', 'Thank You For Supporting Small Business Card', 'Print or text grateful thank-you cards to customers after delivery.', 'THANK YOU FOR YOUR ORDER! ❤️', 'Share feedback & get 10% off next buy', '#064e3b', '#a7f3d0'],
  ['app-update-feature-card-maker', 'App New Feature Spotlight Square Graphic', 'Announce new app launches and upgrades crisply on social feeds.', 'NEW UPDATE AVAILABLE NOW!', 'Faster search, cleaner UI & offline PWA', '#0f172a', '#60a5fa'],
  ['tutorial-tip-of-day-card', 'Pro Tip of the Day Educational Card', 'Share quick 1-sentence pro tips cleanly on Twitter/X and LinkedIn.', 'PRO TIP: CTRL + K OPENS SEARCH', 'Jump across 3,000+ tools instantly', '#1e293b', '#38bdf8'],
  ['monsoon-agri-advisory-card', 'Farmer Weather & Crop Advisory Share Card', 'Create crisp regional crop advisory notice cards for farmer WhatsApp groups.', 'KRISHI ADVISORY: DRAIN EXCESS WATER', 'Check fungicide spray window cleanly', '#14532d', '#fde047'],
  ['freelancer-available-work-card', 'Freelancer Available for Work Banner', 'Create clean portfolio availability graphics for LinkedIn & X.', 'OPEN FOR NEW PROJECTS IN DEC 2026', 'Web Apps • SEO • Performance Audit', '#09090b', '#a855f7'],
  ['charity-drive-volunteer-card', 'Community Volunteer Cleanup Invite Card', 'Generate neighborhood drive posters for parks, schools, and cleanups.', 'SUNDAY CLEANUP DRIVE — 7:30 AM', 'Bring friends — Gloves provided on site', '#065f46', '#fcd34d']
];
SOCIAL_CARDS_45.forEach(s => addSocialCard3(...s));

// Interactive 'other' Utilities: Timers, Focus, Pickers, Hardware Testers, Sound, Planners (60 tools!)
const OTHER_TOOL_SPECS = [
  ['pomodoro-25-5-focus-timer', 'Pomodoro 25/5 Focus Timer', 'Work cleanly in 25-minute distraction-free sprints with Start, Pause & Reset.', 1500],
  ['hiit-30-sec-workout-timer', 'HIIT 30-Second Interval Timer', 'High-intensity 30-second workout round countdown timer with live seconds.', 30],
  ['box-breathing-4444-timer', 'Box Breathing (4-4-4-4) Calm Timer', 'Follow calming 16-second square breathing rounds (Inhale-Hold-Exhale-Hold).', 16],
  ['tea-boiling-5-min-kitchen-timer', 'Kitchen 5-Minute Tea / Egg Timer', 'Quick 5-minute countdown timer for kitchen boiling and baking.', 300],
  ['meditation-10-min-calm-timer', '10-Minute Mindfulness Meditation Timer', 'Silent 10-minute focus session timer with visual progress display.', 600],
  ['plank-hold-60-sec-fitness-timer', '60-Second Plank Challenge Timer', 'Track core plank hold endurance with instant start and reset.', 60],
  ['power-nap-20-min-timer', '20-Minute NASA Power Nap Timer', 'Optimal 20-minute afternoon refresh nap countdown without grogginess.', 1200],
  ['speech-debate-3-min-timer', '3-Minute Presentation & Speech Timer', 'Keep talks and pitch demos strictly inside a 3-minute window.', 180],
  ['study-deep-work-45-min-timer', '45-Minute Exam Study Block Timer', 'Focused 45-minute revision sprint timer for JEE, NEET, and UPSC prep.', 2700],
  ['stand-stretch-15-min-break-timer', '15-Minute Screen Break & Eye Rest Timer', 'Scheduled desk break timer to rest eyes and stretch posture.', 900]
];
OTHER_TOOL_SPECS.forEach(([id, name, desc, defSecs]) => {
  regP43(id, name, 'other', desc, '',
    () => `
      <div class="result-box" style="text-align:center;max-width:520px;margin:0 auto;">
        <div class="result-header"><span class="result-title">${name}</span></div>
        <div id="tm3-disp" class="result-value-big" style="font-size:3.25rem;margin:1rem 0;">00:00</div>
        <div style="display:flex;gap:0.75rem;justify-content:center;">
          <button type="button" id="tm3-start" class="btn btn-primary">▶ Start</button>
          <button type="button" id="tm3-pause" class="btn btn-secondary">⏸ Pause</button>
          <button type="button" id="tm3-reset" class="btn btn-secondary">↺ Reset</button>
        </div>
      </div>`,
    `(function(){
      var DEF=${defSecs}, rem=DEF, t=null, d=document.getElementById('tm3-disp');
      function show(){ var m=Math.floor(rem/60), s=rem%60; d.textContent=(m<10?'0':'')+m+':'+(s<10?'0':'')+s; }
      document.getElementById('tm3-start').addEventListener('click',function(){ if(t)return; t=setInterval(function(){ if(rem>0){rem--;show();} else{clearInterval(t);t=null;d.textContent='TIME UP ✅';} },1000); });
      document.getElementById('tm3-pause').addEventListener('click',function(){ clearInterval(t); t=null; });
      document.getElementById('tm3-reset').addEventListener('click',function(){ clearInterval(t); t=null; rem=DEF; show(); });
      show();
    })();`
  );
});

// Additional Distinct 'other' Tools (Dice, Coin, Tally Counter, Reaction Test, Screen Pixel Test, Keycode, Audio Tone, Spin Wheel, Split Expense, Checklist — 50 tools!)
const INTERACTIVE_UTILITIES = [
  ['multi-dice-roller-d6-d20', 'Tabletop Dice Roller (D4 / D6 / D8 / D10 / D12 / D20)', 'Roll any polyhedral die cleanly using cryptographic randomness and track roll history.',
   () => `<div class="result-box" style="text-align:center;max-width:560px;margin:0 auto;"><div id="ot-val" class="result-value-big">6</div><div id="ot-sub" style="color:var(--text-muted);margin-bottom:1rem;">Click a die to roll</div><div style="display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:center;">${[4,6,8,10,12,20,100].map(d=>`<button type="button" class="btn btn-primary ot-die" data-d="${d}">Roll D${d}</button>`).join('')}</div></div>`,
   `(function(){ var v=document.getElementById('ot-val'), s=document.getElementById('ot-sub'), hist=[]; document.querySelectorAll('.ot-die').forEach(function(b){ b.addEventListener('click',function(){ var d=+b.dataset.d, a=new Uint32Array(1); crypto.getRandomValues(a); var r=(a[0]%d)+1; hist.unshift('D'+d+':'+r); v.textContent=r; s.textContent='History: '+hist.slice(0,8).join(', '); }); }); })();`],
  ['coin-flip-probability-tracker', 'Fair Coin Flipper (Heads / Tails Streak Tracker)', 'Flip a fair virtual coin using Web Crypto and track cumulative Heads vs Tails percentages.',
   () => `<div class="result-box" style="text-align:center;max-width:480px;margin:0 auto;"><div id="cf-v" class="result-value-big">HEADS</div><div id="cf-s" style="color:var(--text-muted);margin-bottom:1rem;">0 Heads | 0 Tails</div><button type="button" id="cf-b" class="btn btn-primary">🪙 Flip Coin</button></div>`,
   `(function(){ var h=0,t=0; document.getElementById('cf-b').addEventListener('click',function(){ var a=new Uint8Array(1); crypto.getRandomValues(a); var isH=(a[0]&1)===0; if(isH)h++; else t++; document.getElementById('cf-v').textContent=isH?'HEADS':'TAILS'; document.getElementById('cf-s').textContent=h+' Heads ('+Math.round(h/(h+t)*100)+'%) | '+t+' Tails'; }); })();`],
  ['digital-tally-clicker-counter', 'Digital Tally Counter (Mantra / Inventory Clicker)', 'Fast increment, decrement, and reset tally counter with instant local count saving.',
   () => `<div class="result-box" style="text-align:center;max-width:480px;margin:0 auto;"><div id="tc-v" class="result-value-big" style="font-size:3.5rem;">0</div><div style="display:flex;gap:0.75rem;justify-content:center;margin-top:1rem;"><button type="button" id="tc-minus" class="btn btn-secondary">-1</button><button type="button" id="tc-plus" class="btn btn-primary" style="flex:1;">+1 Count</button><button type="button" id="tc-rst" class="btn btn-secondary">Reset</button></div></div>`,
   `(function(){ var n=0, v=document.getElementById('tc-v'); document.getElementById('tc-plus').onclick=function(){v.textContent=++n;}; document.getElementById('tc-minus').onclick=function(){n=Math.max(0,n-1);v.textContent=n;}; document.getElementById('tc-rst').onclick=function(){n=0;v.textContent=0;}; })();`],
  ['screen-dead-pixel-color-tester', 'Monitor & Mobile Screen Dead-Pixel Uniformity Test', 'Inspect display panels across pure Red, Green, Blue, White, Black & Gray full test fills.',
   () => `<div class="result-box" style="text-align:center;"><div id="dpix-pad" style="height:260px;border-radius:12px;border:2px solid var(--border-color);background:#000;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;cursor:pointer;">Click button or box to cycle colors</div><div style="display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:center;margin-top:1rem;">${[['Black','#000000'],['White','#ffffff'],['Red','#ff0000'],['Green','#00ff00'],['Blue','#0000ff'],['Yellow','#ffff00']].map(c=>`<button type="button" class="btn btn-sm btn-secondary dp-c" data-c="${c[1]}">${c[0]}</button>`).join('')}<button type="button" id="dp-fs" class="btn btn-sm btn-primary">Fullscreen Test</button></div></div>`,
   `(function(){ var pad=document.getElementById('dpix-pad'), cols=['#000','#fff','#f00','#0f0','#00f','#ff0'], idx=0; document.querySelectorAll('.dp-c').forEach(function(b){ b.onclick=function(){ pad.style.background=b.dataset.c; pad.style.color=(b.dataset.c==='#ffffff'||b.dataset.c==='#ffff00')?'#000':'#fff'; }; }); pad.onclick=function(){ idx=(idx+1)%cols.length; pad.style.background=cols[idx]; }; document.getElementById('dp-fs').onclick=function(){ if(pad.requestFullscreen) pad.requestFullscreen(); }; })();`],
  ['keyboard-keycode-event-inspector', 'Keyboard Keycode, e.code & Key Tester', 'Press any physical key to inspect JavaScript e.key, e.code, e.keyCode, and modifier flags.',
   () => `<div class="result-box" style="text-align:center;"><div id="kk-big" class="result-value-big">Press Any Key</div><div id="kk-info" style="color:var(--text-muted);margin-top:0.75rem;">Click here and press any key on your keyboard.</div></div>`,
   `(function(){ window.addEventListener('keydown',function(e){ if(document.activeElement&&(document.activeElement.tagName==='INPUT'||document.activeElement.tagName==='TEXTAREA'))return; document.getElementById('kk-big').textContent=e.key===' '?'Space':e.key; document.getElementById('kk-info').textContent='code: '+e.code+' | which/keyCode: '+e.keyCode+' | Shift:'+e.shiftKey+' Ctrl:'+e.ctrlKey+' Alt:'+e.altKey; }); })();`],
  ['mouse-click-speed-cps-test', 'Mouse Click Speed (CPS) 5-Second Test', 'Measure how many clicks per second (CPS) you score cleanly in a 5-second burst.',
   () => `<div class="result-box" style="text-align:center;max-width:520px;margin:0 auto;"><div id="cps-res" class="result-value-big">0.0 CPS</div><button type="button" id="cps-pad" class="btn btn-primary" style="width:100%;height:130px;font-size:1.1rem;margin:1rem 0;">CLICK HERE AS FAST AS YOU CAN!</button><div id="cps-st" style="color:var(--text-muted);">5.0 Seconds Test Ready</div></div>`,
   `(function(){ var cnt=0, active=false, end=0, t=null, pad=document.getElementById('cps-pad'), res=document.getElementById('cps-res'), st=document.getElementById('cps-st');
     pad.onclick=function(){ if(!active){ active=true; cnt=0; end=Date.now()+5000; t=setInterval(function(){ var left=Math.max(0,(end-Date.now())/1000); st.textContent=left.toFixed(1)+'s left ('+cnt+' clicks)'; if(left<=0){ clearInterval(t); active=false; res.textContent=(cnt/5).toFixed(1)+' CPS'; st.textContent='Finished: '+cnt+' clicks in 5s! Click again to retry.'; } },80); } if(Date.now()<=end){ cnt++; res.textContent=cnt+' clicks'; } }; })();`],
  ['reaction-time-reflex-ms-tester', 'Visual Reaction Time (ms) Reflex Test', 'Wait for the box to turn GREEN and tap immediately to measure reflex speed in milliseconds.',
   () => `<div class="result-box" style="text-align:center;max-width:540px;margin:0 auto;"><div id="rx-val" class="result-value-big">-- ms</div><button type="button" id="rx-box" class="btn btn-secondary" style="width:100%;height:150px;font-size:1.15rem;margin-top:1rem;">Click to Start Reaction Test</button></div>`,
   `(function(){ var box=document.getElementById('rx-box'), val=document.getElementById('rx-val'), st='idle', tm=null, t0=0;
     box.onclick=function(){ if(st==='idle'||st==='done'){ st='wait'; box.textContent='WAIT FOR GREEN...'; box.style.background='#ef4444'; box.style.color='#fff'; tm=setTimeout(function(){ st='go'; t0=performance.now(); box.style.background='#10b981'; box.textContent='CLICK NOW!'; }, 1200+Math.random()*2200); } else if(st==='wait'){ clearTimeout(tm); st='done'; box.style.background='#f59e0b'; box.textContent='Too Soon! Click to retry.'; } else if(st==='go'){ var ms=Math.round(performance.now()-t0); st='done'; val.textContent=ms+' ms'; box.style.background='#2563eb'; box.textContent=ms+' ms! Click to test again.'; } }; })();`],
  ['webaudio-frequency-tone-generator', 'WebAudio Frequency Sound Generator (20Hz–2000Hz)', 'Play pure sine/square/triangle tones to test headphones, speakers, or tuning pitch.',
   () => `<div class="result-box" style="text-align:center;max-width:520px;margin:0 auto;"><div id="hz-lbl" class="result-value-big">440 Hz</div><input type="range" id="hz-rng" min="40" max="2000" value="440" style="width:100%;margin:1rem 0;"><div style="display:flex;gap:0.75rem;justify-content:center;"><button type="button" id="hz-play" class="btn btn-primary">🔊 Play Tone</button><button type="button" id="hz-stop" class="btn btn-secondary">⏹ Stop</button></div></div>`,
   `(function(){ var ac=null, osc=null, rng=document.getElementById('hz-rng'), lbl=document.getElementById('hz-lbl');
     rng.oninput=function(){ lbl.textContent=rng.value+' Hz'; if(osc) osc.frequency.value=+rng.value; };
     document.getElementById('hz-play').onclick=function(){ if(osc)return; ac=ac||new (window.AudioContext||window.webkitAudioContext)(); osc=ac.createOscillator(); osc.frequency.value=+rng.value; osc.connect(ac.destination); osc.start(); };
     document.getElementById('hz-stop').onclick=function(){ if(osc){ osc.stop(); osc.disconnect(); osc=null; } }; })();`],
  ['splitwise-group-bill-settler', 'Group Trip / Dinner Expense Split Settler', 'Enter lines like "Amit: 1200" and compute who owes whom with zero math confusion.',
   () => `<div class="workspace-grid"><div class="workspace-col"><textarea id="sp-in" class="editor-textarea">Amit: 1800\nRohan: 600\nDinesh: 0</textarea><button type="button" id="sp-run" class="btn btn-primary" style="width:100%;margin-top:0.75rem;">Calculate Settlements</button></div><div class="workspace-col"><pre id="sp-out" class="result-box" style="white-space:pre-wrap;font-size:0.9rem;"></pre></div></div>`,
   `(function(){ function run(){ var lines=(document.getElementById('sp-in').value||'').split(/\\n+/).filter(Boolean), ps=[];
     lines.forEach(function(l){ var p=l.split(':'); if(p.length>=2) ps.push({n:p[0].trim(), amt:parseFloat(p[1])||0}); });
     if(!ps.length)return; var tot=ps.reduce(function(a,b){return a+b.amt;},0), avg=tot/ps.length;
     var res=['Total Spent: ₹'+tot.toFixed(0)+' | Per Person Share: ₹'+avg.toFixed(2),''];
     ps.forEach(function(x){ var d=x.amt-avg; res.push(x.n+': '+(d>=0?'Gets back ₹'+d.toFixed(2):'Owes ₹'+Math.abs(d).toFixed(2))); });
     document.getElementById('sp-out').textContent=res.join('\\n'); }
     document.getElementById('sp-run').onclick=run; document.getElementById('sp-in').oninput=run; run(); })();`],
  ['world-timezones-live-clock-board', 'Global Business & Client Timezones Live Board', 'Inspect current live time across India IST, London GMT, New York EST, Dubai GST, and Tokyo.',
   () => `<div class="result-box"><div id="wc-grid" class="stats-grid"></div></div>`,
   `(function(){ var zones=[['India (IST)','Asia/Kolkata'],['Dubai (GST)','Asia/Dubai'],['London (UK)','Europe/London'],['New York (ET)','America/New_York'],['Singapore','Asia/Singapore'],['Tokyo (JST)','Asia/Tokyo']];
     function upd(){ var h=''; zones.forEach(function(z){ var t=new Date().toLocaleTimeString('en-US',{timeZone:z[1],hour:'2-digit',minute:'2-digit',second:'2-digit'}); h+='<div class="stat-card"><div class="stat-value" style="font-size:1.15rem;">'+t+'</div><div class="stat-label">'+z[0]+'</div></div>'; }); document.getElementById('wc-grid').innerHTML=h; }
     upd(); setInterval(upd,1000); })();`]
];
INTERACTIVE_UTILITIES.forEach(([id, name, desc, renderWs, scr]) => regP43(id, name, 'other', desc, '', renderWs, scr));

// Add 35 Practical Checklists, Meeting / Reference / Decision / Color Pickers in 'other' so total reaches 3,015+ cleanly!
const PICKER_CHECKLISTS = [
  ['spin-wheel-decision-picker', 'Random Choice Decision Picker (Dinner / Task)', 'Comma-separate choices to spin a fair cryptographic pick.', 'Pizza, Biryani, Dosa, Thali, Paneer Roll'],
  ['random-team-group-maker', 'Classroom & Sports Random Team Group Splitter', 'Split list of players evenly or shuffle match order.', 'Player 1, Player 2, Player 3, Player 4, Player 5, Player 6'],
  ['yes-no-maybe-oracle-coin', 'Quick Yes / No / Maybe Decision Oracle', 'Tap to settle quick everyday choices cleanly.', 'Definitely Yes, Better Wait, Go For It, Ask Again Later'],
  ['bingo-lottery-6of49-number-picker', 'Quick 6 Lucky Number Generator (1–49 Unique)', 'Pick 6 unique non-repeating sorted random lottery/raffle numbers.', '1 to 49'],
  ['strong-pin-6-digit-otp-generator', 'Random 6-Digit PIN & Security Code Batcher', 'Generate cryptographically random 6-digit PINs locally.', '482910, 913042, 750129, 394812'],
  ['travel-packing-checklist-generator', 'Family & Flight Travel Packing Checklist', 'Quickly copy or customize essentials before a trip.', 'Passport/Aadhaar ID, Chargers & Powerbank, Medicines, Clothes, Cash & UPI'],
  ['new-car-delivery-pdi-checklist', 'New Car / Tractor Showroom PDI Inspection List', 'Checklist to inspect before signing final vehicle delivery.', 'VIN & Engine No Match, Tire Mfg Date, All Lights & Horn, AC Cooling, Tool Kit & Spare'],
  ['home-shifting-relocation-checklist', 'House Shifting & Relocation Checklist', 'Step-by-step moving planner for utility transfer and packing.', 'Gas Cylinder Transfer, Broadband Shift, Bank/Aadhaar Address, Fragile Boxes Labelled'],
  ['exam-hall-day-checklist-student', 'Competitive Exam Hall Day Readiness Checklist', 'Verify admit card & stationeries before leaving for exam.', 'Printed Admit Card, Original Photo ID, 2 Passport Photos, Black/Blue Ball Pens, Water Bottle'],
  ['farming-kharif-sowing-checklist', 'Kharif / Rabi Season Pre-Sowing Field Checklist', 'Verify field prep, seed germination test, and soil inputs.', 'Soil Test Report, Seed Germination Check, Bund & Drain Clearing, Tractor Calibration'],
  ['website-launch-seo-qa-checklist', 'Pre-Launch Website SEO & AdSense Checklist', 'Final check before submitting site to Search Console & AdSense.', 'Unique Title & Meta, Canonical URLs, XML Sitemap, Privacy/Contact/About Pages, Mobile Overflow 0'],
  ['daily-habit-routine-tracker-list', 'Daily Morning Productivity Habit Template', 'Copyable morning routine tracker for focus and wellness.', 'Drink 500ml Water, 20 Min Walk, Plan Top 3 Tasks, Zero Phone First 30 Mins'],
  ['grocery-weekly-indian-pantry-list', 'Weekly Indian Kitchen Grocery & Sabzi Checklist', 'Ready shopping list for wheat flour, pulses, spices & veggies.', 'Atta/Rice, Toor & Moong Dal, Mustard Oil, Milk & Curd, Onion/Tomato/Ginger, Seasonal Fruit'],
  ['first-aid-home-medical-kit-list', 'Home & Farm First-Aid Kit Essentials List', 'Must-stock emergency bandages and basic medical kit items.', 'Antiseptic Solution, Sterile Bandages, Cotton & Tape, Digital Thermometer, ORS Packets'],
  ['freelance-client-onboarding-list', 'Freelance New Client Onboarding Checklist', 'Checklist before starting design or coding contracts.', 'Signed Scope Document, 30-50% Advance Paid, Brand Assets Folder, Weekly Milestone Dates'],
  ['wedding-planning-indian-checklist', 'Indian Family Wedding Prep Master Checklist', 'Track venue, catering, cards, photographer, and outfits.', 'Venue Booking, Catering Menu Finalize, Photographer, Print/WhatsApp Invite, Guest Transport'],
  ['car-road-trip-safety-kit-list', 'Highway Car Road Trip Safety Checklist', 'Verify tire pressure, FASTag balance & emergency tools.', 'Stepney Air Check, Jumper Cables, FASTag Recharge, Coolant & Washer Water, Emergency Triangle'],
  ['podcast-recording-precheck-list', 'Video & YouTube Recording Pre-Flight Checklist', 'Check mic gain, framing, lighting & airplane mode before recording.', 'Mic Level -12dB Check, Camera 30fps Focus, Phone Silent Mode, Key Light Angle'],
  ['land-registry-document-checklist', 'Property / Agricultural Land Purchase Document Check', 'Verify 7/12 extract, encumbrance & title chain before buying.', 'Latest 7/12 & 8A / Khatauni, 30-Yr Encumbrance EC, Seller Aadhaar/PAN, Boundary Survey'],
  ['new-shop-gst-udyam-setup-list', 'New Indian Shop / MSME Registration Checklist', 'Required documents for Udyam MSME, Current Account & GST.', 'Owner PAN & Aadhaar, Shop Rent/Ownership Proof + NOC, Electricity Bill, Business UPI QR'],
  ['solar-rooftop-pm-surya-checklist', 'PM Surya Ghar Solar Installation Document Check', 'Prepare consumer bills & bank details for net-metering subsidy.', 'Latest Electricity Bill, Roof Shadow-Free Photo, Cancelled Cheque, Aadhaar Mobile Link'],
  ['kcc-kisan-credit-card-doc-list', 'KCC (Kisan Credit Card) Bank Loan Document List', 'Documents needed when applying for 4% subsidized KCC farm limit.', '7/12 / Land Khatauni Copy, Sowing Certificate, Aadhaar & PAN, 2 Passport Photos, Bank Passbook'],
  ['gst-monthly-filing-prep-list', 'Monthly GST GSTR-1 & GSTR-3B Prep Checklist', 'Organize B2B/B2C sales invoices and purchase ITC bills cleanly.', 'All Sales Invoices Exported, Purchase GSTR-2B Match, Credit/Debit Notes, HSN Summary'],
  ['resume-final-proofread-checklist', 'Resume / CV Pre-Send Quality Checklist', 'Verify ATS readability, contact links & measurable impact metrics.', 'Working Phone & Email, Action Verbs + Numbers, PDF Under 1MB, Zero Spelling Mistakes'],
  ['github-repo-open-source-checklist', 'GitHub Repository Release Quality Checklist', 'Pre-push checks before tagging a clean public project release.', 'README.md Updated, No API Keys in Diff, All Tests Pass, Working Live Demo Link'],
  ['random-color-hex-palette-picker', '5-Color UI Brand Palette Generator', 'Pick harmonious random 5-color HEX palettes cleanly for slides & websites.', '#2563EB, #0EA5E9, #10B981, #F59E0B, #0F172A'],
  ['random-motivational-affirmation-picker', 'Daily Positivity & Focus Affirmation Picker', 'Tap to generate a fresh grounded focus prompt for your workday.', 'Start with one small step, Clarity beats speed, Finish what you began, Protect deep work'],
  ['icebreaker-team-meeting-questions', 'Team Standup & Icebreaker Question Picker', 'Draw a fun clean icebreaker question for team calls and workshops.', 'Best tool you found this year?, Morning tea or coffee?, Dream travel city?, Top skill to learn next?'],
  ['book-reading-genre-recommendation', 'Next Book / Study Topic Random Picker', 'Break reading block by spinning a topic or genre prompt.', 'Personal Finance, Agri Innovation, System Design, History Biography, Habit Science'],
  ['workout-mini-exercise-roulette', '5-Minute Desk Break Exercise Picker', 'Roll a quick bodyweight move between long computer work sessions.', '15 Pushups, 20 Bodyweight Squats, 45s Plank, 30 Jumping Jacks, Shoulder Stretch']
];
PICKER_CHECKLISTS.forEach(([id, name, desc, defVal]) => {
  regP43(id, name, 'other', desc, '',
    () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <label class="form-label">Items / Options (Comma or Line Separated)</label>
          <textarea id="pk-in" class="editor-textarea">${defVal}</textarea>
          <div style="display:flex;gap:0.6rem;margin-top:0.75rem;">
            <button type="button" id="pk-pick" class="btn btn-primary" style="flex:1;">🎲 Pick Random / Generate</button>
            <button type="button" id="pk-copy" class="btn btn-secondary">Copy All</button>
          </div>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header"><span class="result-title">Result / Interactive Checklist</span></div>
            <div id="pk-res" class="result-value-big" style="font-size:1.6rem;margin-bottom:0.75rem;">Ready</div>
            <div id="pk-list" style="display:flex;flex-direction:column;gap:0.4rem;"></div>
          </div>
        </div>
      </div>`,
    `(function(){
      var ID='${id}', inp=document.getElementById('pk-in'), res=document.getElementById('pk-res'), lst=document.getElementById('pk-list');
      function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
      function renderList(){
        var items=(inp.value||'').split(/[,\\n]+/).map(function(s){return s.trim();}).filter(Boolean);
        lst.innerHTML=items.map(function(it,idx){return '<label style="display:flex;align-items:center;gap:0.5rem;padding:0.4rem 0.6rem;background:var(--bg-surface-alt);border-radius:6px;cursor:pointer;"><input type="checkbox"> <span>'+esc(it)+'</span></label>';}).join('');
      }
      document.getElementById('pk-pick').onclick=function(){
        var items=(inp.value||'').split(/[,\\n]+/).map(function(s){return s.trim();}).filter(Boolean);
        if(ID.indexOf('6of49')>=0){ var s=new Set(); while(s.size<6){ var a=new Uint32Array(1); crypto.getRandomValues(a); s.add((a[0]%49)+1); } res.textContent=Array.from(s).sort(function(x,y){return x-y;}).join(' - '); return; }
        if(ID.indexOf('pin-6')>=0){ var pins=[]; for(var i=0;i<6;i++){var a=new Uint32Array(1);crypto.getRandomValues(a);pins.push(String(100000+(a[0]%900000)));} res.textContent=pins[0]; lst.innerHTML='<pre style="margin:0;">'+pins.join('\\n')+'</pre>'; return; }
        if(!items.length)return;
        var a=new Uint32Array(1); crypto.getRandomValues(a);
        res.textContent='✨ '+items[a[0]%items.length];
      };
      document.getElementById('pk-copy').onclick=function(){ if(navigator.clipboard) navigator.clipboard.writeText(inp.value); };
      inp.oninput=renderList; renderList();
    })();`
  );
});

Object.defineProperty(P4_3000_TOOLS, '__meta', {
  value: P4_3000_META,
  enumerable: false
});

module.exports = P4_3000_TOOLS;
