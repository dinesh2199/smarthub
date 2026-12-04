/**
 * Workspace definitions & client-side scripts for Farmer & Agriculture Tools
 * 1. Tractor Work & Rent Calculator (ट्रैक्टर जुताई एवं किराया कैलकुलेटर)
 * 2. Bigha & Land Measurement Calculator (जमीन बीघा नाप एवं कनवर्टर)
 * 3. Crop Yield & Profit Calculator (फसल उत्पादन एवं मुनाफा कैलकुलेटर)
 * 4. Fertilizer & NPK Dosage Calculator (खाद व उर्वरक कैलकुलेटर)
 * 5. Tubewell & Irrigation Calculator (ट्यूबवेल एवं सिंचाई कैलकुलेटर)
 */

module.exports = {
  // 1. Tractor Work & Rent Calculator
  "tractor-calculator": {
    extraHead: `
      <style>
        @media print {
          @page { size: A4; margin: 10mm; }
          html, body { background: #ffffff !important; color: #000000 !important; margin: 0 !important; padding: 0 !important; height: auto !important; overflow: visible !important; }
          .btn, .site-header, .site-footer, .ad-slot-wrapper, .ad-slot-sticky, .breadcrumbs, .tool-rating-box, .tool-header-section, .tool-seo-content, .newsletter-card, .toast-container, #pwa-install-btn, #pwa-install-banner, #app-download-modal, main .section, .workspace-col:first-child { display: none !important; }
          main.section, main.section > .container, .tool-workspace, .workspace-grid, .workspace-col { display: block !important; position: static !important; width: 100% !important; max-width: none !important; margin: 0 !important; padding: 0 !important; border: none !important; box-shadow: none !important; background: transparent !important; overflow: visible !important; }
          #tractor-result-card { display: block !important; position: static !important; width: 100% !important; border: 1px solid #000 !important; box-shadow: none !important; background: #ffffff !important; color: #000000 !important; }
        }
      </style>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="calc-mode-selector" style="background:var(--bg-surface-alt); padding:0.35rem; border-radius:var(--radius-md); display:flex; gap:0.4rem; margin-bottom:1.25rem; border:1px solid var(--border-color); width:100%; box-sizing:border-box;">
            <button type="button" class="btn btn-sm btn-primary calc-mode-btn" data-mode="time" id="mode-btn-time" style="flex:1 1 50%; min-width:0; white-space:normal; line-height:1.25; padding:0.5rem 0.35rem; font-size:0.8125rem; text-align:center;">
              ⏱️ By Hours / Time<br><span style="font-size:0.75rem; font-weight:500; opacity:0.85;">(समय अनुसार)</span>
            </button>
            <button type="button" class="btn btn-sm btn-secondary calc-mode-btn" data-mode="area" id="mode-btn-area" style="flex:1 1 50%; min-width:0; white-space:normal; line-height:1.25; padding:0.5rem 0.35rem; font-size:0.8125rem; text-align:center;">
              🌾 By Land Area<br><span style="font-size:0.75rem; font-weight:500; opacity:0.85;">(बीघा/एकड़ अनुसार)</span>
            </button>
          </div>

          <!-- Section: Customer & Machine Details -->
          <div class="form-row" style="margin-bottom:1rem;">
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label">Farmer / Customer Name (किसान का नाम)</label>
              <input type="text" class="form-control" id="tr-farmer-name" placeholder="उदा. Ramesh Patel">
            </div>
            <div class="form-group" style="margin-bottom:0.75rem;">
              <label class="form-label">Work / Implement (काम का प्रकार)</label>
              <select class="form-control" id="tr-work-type">
                <option value="Rotavator">Rotavator (रोटावेटर)</option>
                <option value="Plough / Hal">Plough / Hal (हल जुताई)</option>
                <option value="Cultivator">Cultivator (कल्टीवेटर)</option>
                <option value="Harrow">Disc Harrow (हैरो)</option>
                <option value="Seed Drill">Seed Drill (बुवाई / बोनी)</option>
                <option value="Laser Leveller">Laser Leveller (लेवलर)</option>
                <option value="Trolley / Transport">Trolley / Haulage (ट्रॉली ढुलाई)</option>
                <option value="Thresher / Harvester">Thresher / Harvester (थ्रेशर)</option>
                <option value="Other">Other Work (अन्य काम)</option>
              </select>
            </div>
          </div>

          <!-- MODE 1: BY TIME -->
          <div id="section-mode-time">
            <div style="background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:0.9rem; margin-bottom:1rem;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.65rem;">
                <span style="font-weight:700; font-size:0.875rem; color:var(--text-main);">⏰ शुरू और बंद करने का समय (Start &amp; End Time)</span>
                <span style="font-size:0.75rem; color:var(--primary); font-weight:600;">Auto Calculate</span>
              </div>
              <div class="form-row">
                <div class="form-group" style="margin-bottom:0.5rem;">
                  <label class="form-label" for="tr-start-time">कितने बजे शुरू किया (Start Time)</label>
                  <div style="display:flex; gap:0.4rem;">
                    <input type="time" class="form-control" id="tr-start-time" value="08:00" style="flex:1;">
                    <button type="button" class="btn btn-sm btn-secondary" id="btn-set-start-now" title="वर्तमान समय सेट करें" style="white-space:nowrap;">▶ अभी</button>
                  </div>
                </div>
                <div class="form-group" style="margin-bottom:0.5rem;">
                  <label class="form-label" for="tr-end-time">कितने बजे बंद किया (End Time)</label>
                  <div style="display:flex; gap:0.4rem;">
                    <input type="time" class="form-control" id="tr-end-time" value="11:30" style="flex:1;">
                    <button type="button" class="btn btn-sm btn-secondary" id="btn-set-end-now" title="वर्तमान समय सेट करें" style="white-space:nowrap;">⏹ अभी</button>
                  </div>
                </div>
              </div>
              <div id="tr-time-range-badge" style="font-size:0.8125rem; font-weight:600; color:#047857; background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.3); border-radius:var(--radius-sm); padding:0.45rem 0.7rem; margin-top:0.25rem;">
                🕒 8:00 AM से 11:30 AM = 3 घंटे 30 मिनट (3.50 hrs)
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Total Hours (कुल घंटे)</label>
                <input type="number" class="form-control" id="tr-hours" min="0" max="999" value="3" step="1">
              </div>
              <div class="form-group">
                <label class="form-label">Total Minutes (कुल मिनट)</label>
                <input type="number" class="form-control" id="tr-minutes" min="0" max="59" value="30" step="1">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Hourly Rental Rate (प्रति घंटा किराया - ₹/hr)</label>
              <input type="number" class="form-control" id="tr-hourly-rate" min="0" value="900" step="50">
              <div class="form-hint">समय डालते ही अपने आप घंटे-मिनट और कुल पैसा जुड़ जाएगा।</div>
            </div>
          </div>

          <!-- MODE 2: BY AREA -->
          <div id="section-mode-area" style="display:none;">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Total Land Area (रकबा / जमीन)</label>
                <input type="number" class="form-control" id="tr-area-val" min="0" value="5" step="0.1">
              </div>
              <div class="form-group">
                <label class="form-label">Area Unit (इकाई)</label>
                <select class="form-control" id="tr-area-unit">
                  <option value="bigha">Bigha (बीघा)</option>
                  <option value="acre">Acre (एकड़)</option>
                  <option value="hectare">Hectare (हेक्टेयर)</option>
                  <option value="guntha">Guntha (गुंठा)</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Rate per Unit (दर - ₹ प्रति बीघा/एकड़)</label>
                <input type="number" class="form-control" id="tr-rate-per-unit" min="0" value="600" step="50">
              </div>
              <div class="form-group">
                <label class="form-label">Number of Passings (जुताई के फेरे / चक्कर)</label>
                <input type="number" class="form-control" id="tr-passings" min="1" max="10" value="1" step="1">
              </div>
            </div>
          </div>

          <!-- Fuel & Expenses Option (Collapsible) -->
          <details style="background:var(--bg-surface-alt); padding:0.75rem 1rem; border-radius:var(--radius-md); border:1px solid var(--border-color); margin-bottom:1rem;">
            <summary style="font-weight:600; cursor:pointer; color:var(--text-main); font-size:0.875rem;">
              ⛽ Diesel &amp; Driver Cost (डीज़ल और ड्राइवर खर्च जोड़ें - Optional)
            </summary>
            <div style="margin-top:1rem;">
              <div class="form-row">
                <div class="form-group" style="margin-bottom:0.75rem;">
                  <label class="form-label">Diesel Consumed (Liters / कुल डीज़ल)</label>
                  <input type="number" class="form-control" id="tr-diesel-liters" min="0" value="0" step="0.5" placeholder="उदा. 15 L">
                </div>
                <div class="form-group" style="margin-bottom:0.75rem;">
                  <label class="form-label">Diesel Price (₹ / Liter)</label>
                  <input type="number" class="form-control" id="tr-diesel-price" min="0" value="92" step="1">
                </div>
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label">Driver / Operator Wage (ड्राइवर दिहाड़ी - ₹)</label>
                <input type="number" class="form-control" id="tr-driver-wage" min="0" value="0" step="50">
              </div>
            </div>
          </details>

          <!-- Payment Details -->
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Advance Paid (जमा राशि / पेशगी - ₹)</label>
              <input type="number" class="form-control" id="tr-advance-paid" min="0" value="0" step="100">
            </div>
            <div class="form-group">
              <label class="form-label">Discount / Chhoot (छूट - ₹)</label>
              <input type="number" class="form-control" id="tr-discount" min="0" value="0" step="50">
            </div>
          </div>

          <div style="display:flex; gap:0.75rem; margin-top:0.5rem;">
            <button type="button" class="btn btn-primary" id="btn-calc-tractor" style="flex:1;">
              Calculate Total (हिसाब लगाएं)
            </button>
            <button type="button" class="btn btn-secondary" id="btn-reset-tractor">
              Reset
            </button>
          </div>
        </div>

        <div class="workspace-col">
          <div class="result-box" id="tractor-result-card">
            <div class="result-header">
              <span class="result-title">Tractor Work Summary (काम का कुल बिल)</span>
              <span class="badge badge-primary" id="tr-badge-mode">Time Mode</span>
            </div>

            <div style="text-align:center; margin-bottom:1.25rem;">
              <div class="stat-label">Total Amount Payable (कुल देय रकम)</div>
              <div class="result-value-big" id="tr-total-bill" style="color:var(--primary);">₹3,150</div>
              <div style="font-size:0.875rem; color:var(--text-muted); margin-top:0.25rem;" id="tr-sub-text">
                3 Hours 30 Minutes @ ₹900/hr
              </div>
            </div>

            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-value" id="tr-display-work-amt" style="font-size:1.25rem;">₹3,150</div>
                <div class="stat-label">Gross Work Charge</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="tr-display-advance" style="font-size:1.25rem; color:#10b981;">₹0</div>
                <div class="stat-label">Advance Paid (जमा)</div>
              </div>
              <div class="stat-card" style="border:2px solid #ef4444; background:rgba(239, 68, 68, 0.05);">
                <div class="stat-value" id="tr-display-balance" style="font-size:1.25rem; color:#ef4444;">₹3,150</div>
                <div class="stat-label" style="font-weight:700; color:#ef4444;">Balance Due (बाकी रकम)</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="tr-display-duration" style="font-size:1.25rem;">3.5 hrs</div>
                <div class="stat-label">Effective Work Duration</div>
              </div>
            </div>

            <!-- Breakdown Table -->
            <table class="calc-table" style="margin-top:1.25rem;">
              <tr>
                <td>Work / Implement:</td>
                <td style="text-align:right; font-weight:700;" id="tr-slip-work">Rotavator</td>
              </tr>
              <tr id="row-time-window">
                <td>Start – End Time (समय):</td>
                <td style="text-align:right; font-weight:700;" id="tr-slip-time-window">8:00 AM – 11:30 AM</td>
              </tr>
              <tr>
                <td>Calculation Base:</td>
                <td style="text-align:right; font-weight:700;" id="tr-slip-base">3 hrs 30 mins</td>
              </tr>
              <tr id="row-diesel-cost" style="display:none;">
                <td>Diesel Cost (डीज़ल खर्च):</td>
                <td style="text-align:right; font-weight:600; color:#d97706;" id="tr-slip-diesel">₹0</td>
              </tr>
              <tr id="row-net-profit" style="display:none;">
                <td>Tractor Owner Net Income (शुद्ध बचत):</td>
                <td style="text-align:right; font-weight:700; color:#10b981;" id="tr-slip-profit">₹3,150</td>
              </tr>
            </table>

            <!-- Quick Action Buttons -->
            <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:1.25rem;">
              <button type="button" class="btn btn-primary" id="btn-print-slip" style="display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                Print / Save Bill as PDF (पर्ची प्रिंट / PDF)
              </button>
              <button type="button" class="btn btn-secondary" id="btn-export-tractor-excel" style="display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h8"/><path d="M8 17h8"/></svg>
                Download Excel (CSV फाइल डाउनलोड)
              </button>
              <button type="button" class="btn btn-success" id="btn-share-whatsapp" style="background:#25D366; color:#ffffff; border:none; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                Share Bill Slip on WhatsApp (रसीद भेजें)
              </button>
              <button type="button" class="btn btn-secondary" id="btn-copy-slip">
                📋 Copy Bill Text to Clipboard
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      const modeTimeBtn = document.getElementById('mode-btn-time');
      const modeAreaBtn = document.getElementById('mode-btn-area');
      const sectionTime = document.getElementById('section-mode-time');
      const sectionArea = document.getElementById('section-mode-area');
      const badgeMode = document.getElementById('tr-badge-mode');

      let currentMode = 'time';
      let useTimeRange = true;

      function formatTime12h(hhmm) {
        if (!hhmm || !hhmm.includes(':')) return '';
        const parts = hhmm.split(':');
        let h = parseInt(parts[0], 10);
        const m = parts[1].padStart(2, '0');
        const ampm = h >= 12 ? 'PM' : 'AM';
        h = h % 12;
        if (h === 0) h = 12;
        return h + ':' + m + ' ' + ampm;
      }

      function computeDurationFromClock(startVal, endVal) {
        if (!startVal || !endVal || !startVal.includes(':') || !endVal.includes(':')) return null;
        const sp = startVal.split(':').map(Number);
        const ep = endVal.split(':').map(Number);
        const sMins = sp[0] * 60 + sp[1];
        const eMins = ep[0] * 60 + ep[1];
        if (Number.isNaN(sMins) || Number.isNaN(eMins)) return null;
        let diff = eMins - sMins;
        let overnight = false;
        if (diff < 0) {
          diff += 1440;
          overnight = true;
        }
        return {
          totalMinutes: diff,
          hours: Math.floor(diff / 60),
          minutes: diff % 60,
          overnight
        };
      }

      function syncClockToHours() {
        const sVal = document.getElementById('tr-start-time').value;
        const eVal = document.getElementById('tr-end-time').value;
        const info = computeDurationFromClock(sVal, eVal);
        const badge = document.getElementById('tr-time-range-badge');
        if (!info) return;

        useTimeRange = true;
        document.getElementById('tr-hours').value = info.hours;
        document.getElementById('tr-minutes').value = info.minutes;
        const decHrs = (info.totalMinutes / 60).toFixed(2);
        if (badge) {
          badge.textContent = '🕒 ' + formatTime12h(sVal) + ' से ' + formatTime12h(eVal) +
            ' = ' + info.hours + ' घंटे ' + info.minutes + ' मिनट (' + decHrs + ' hrs)' +
            (info.overnight ? ' 🌙 Next Day' : '');
        }
        calcTractor();
      }

      function setNowTime(inputId) {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const el = document.getElementById(inputId);
        if (el) {
          el.value = hh + ':' + mm;
          syncClockToHours();
        }
      }

      const startTimeEl = document.getElementById('tr-start-time');
      const endTimeEl = document.getElementById('tr-end-time');
      if (startTimeEl) {
        startTimeEl.addEventListener('input', syncClockToHours);
        startTimeEl.addEventListener('change', syncClockToHours);
      }
      if (endTimeEl) {
        endTimeEl.addEventListener('input', syncClockToHours);
        endTimeEl.addEventListener('change', syncClockToHours);
      }
      const btnStartNow = document.getElementById('btn-set-start-now');
      const btnEndNow = document.getElementById('btn-set-end-now');
      if (btnStartNow) btnStartNow.addEventListener('click', () => setNowTime('tr-start-time'));
      if (btnEndNow) btnEndNow.addEventListener('click', () => setNowTime('tr-end-time'));

      modeTimeBtn.addEventListener('click', () => switchMode('time'));
      modeAreaBtn.addEventListener('click', () => switchMode('area'));

      function switchMode(mode) {
        currentMode = mode;
        if (mode === 'time') {
          modeTimeBtn.classList.add('btn-primary');
          modeTimeBtn.classList.remove('btn-secondary');
          modeAreaBtn.classList.add('btn-secondary');
          modeAreaBtn.classList.remove('btn-primary');
          sectionTime.style.display = 'block';
          sectionArea.style.display = 'none';
          badgeMode.textContent = 'Time Mode (समय अनुसार)';
        } else {
          modeAreaBtn.classList.add('btn-primary');
          modeAreaBtn.classList.remove('btn-secondary');
          modeTimeBtn.classList.add('btn-secondary');
          modeTimeBtn.classList.remove('btn-primary');
          sectionArea.style.display = 'block';
          sectionTime.style.display = 'none';
          badgeMode.textContent = 'Area Mode (रकबा अनुसार)';
        }
        calcTractor();
      }

      const manualTimeInputs = ['tr-hours', 'tr-minutes'];
      manualTimeInputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('input', () => {
            useTimeRange = false;
            const hrs = parseFloat(document.getElementById('tr-hours').value) || 0;
            const mins = parseFloat(document.getElementById('tr-minutes').value) || 0;
            const badge = document.getElementById('tr-time-range-badge');
            if (badge) {
              badge.textContent = '⏱️ Manual Time: ' + hrs + ' घंटे ' + mins + ' मिनट (' + (hrs + mins / 60).toFixed(2) + ' hrs)';
            }
            calcTractor();
          });
        }
      });

      const inputs = [
        'tr-farmer-name', 'tr-work-type', 'tr-hourly-rate',
        'tr-area-val', 'tr-area-unit', 'tr-rate-per-unit', 'tr-passings',
        'tr-diesel-liters', 'tr-diesel-price', 'tr-driver-wage', 'tr-advance-paid', 'tr-discount'
      ];

      inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('input', calcTractor);
          el.addEventListener('change', calcTractor);
        }
      });

      document.getElementById('btn-calc-tractor').addEventListener('click', calcTractor);
      document.getElementById('btn-reset-tractor').addEventListener('click', () => {
        document.getElementById('tr-farmer-name').value = '';
        if (startTimeEl) startTimeEl.value = '08:00';
        if (endTimeEl) endTimeEl.value = '11:30';
        useTimeRange = true;
        document.getElementById('tr-hours').value = 3;
        document.getElementById('tr-minutes').value = 30;
        document.getElementById('tr-hourly-rate').value = 900;
        document.getElementById('tr-area-val').value = 5;
        document.getElementById('tr-rate-per-unit').value = 600;
        document.getElementById('tr-passings').value = 1;
        document.getElementById('tr-diesel-liters').value = 0;
        document.getElementById('tr-driver-wage').value = 0;
        document.getElementById('tr-advance-paid').value = 0;
        document.getElementById('tr-discount').value = 0;
        syncClockToHours();
      });

      function calcTractor() {
        let grossAmt = 0;
        let baseDesc = '';
        const rowTimeWindow = document.getElementById('row-time-window');
        const slipTimeWindow = document.getElementById('tr-slip-time-window');

        if (currentMode === 'time') {
          const hrs = parseFloat(document.getElementById('tr-hours').value) || 0;
          const mins = parseFloat(document.getElementById('tr-minutes').value) || 0;
          const totalHours = hrs + (mins / 60);
          const rate = parseFloat(document.getElementById('tr-hourly-rate').value) || 0;
          grossAmt = Math.round(totalHours * rate);
          const sVal = startTimeEl ? startTimeEl.value : '';
          const eVal = endTimeEl ? endTimeEl.value : '';
          const rangeText = (useTimeRange && sVal && eVal) ? (formatTime12h(sVal) + ' – ' + formatTime12h(eVal)) : '';
          baseDesc = hrs + ' hrs ' + (mins > 0 ? mins + ' mins' : '') + ' @ ₹' + rate + '/hr';
          document.getElementById('tr-display-duration').textContent = totalHours.toFixed(2) + ' hrs';
          if (rowTimeWindow && slipTimeWindow) {
            if (rangeText) {
              rowTimeWindow.style.display = 'table-row';
              slipTimeWindow.textContent = rangeText;
            } else {
              rowTimeWindow.style.display = 'none';
            }
          }
        } else {
          const area = parseFloat(document.getElementById('tr-area-val').value) || 0;
          const unit = document.getElementById('tr-area-unit').value;
          const rate = parseFloat(document.getElementById('tr-rate-per-unit').value) || 0;
          const passings = parseFloat(document.getElementById('tr-passings').value) || 1;
          grossAmt = Math.round(area * rate * passings);
          baseDesc = area + ' ' + unit + (passings > 1 ? ' (' + passings + ' chakar)' : '') + ' @ ₹' + rate + '/' + unit;
          document.getElementById('tr-display-duration').textContent = area + ' ' + unit;
          if (rowTimeWindow) rowTimeWindow.style.display = 'none';
        }

        const discount = parseFloat(document.getElementById('tr-discount').value) || 0;
        const advance = parseFloat(document.getElementById('tr-advance-paid').value) || 0;
        const netPayable = Math.max(0, grossAmt - discount);
        const balance = Math.max(0, netPayable - advance);

        // Diesel & driver cost
        const dieselLiters = parseFloat(document.getElementById('tr-diesel-liters').value) || 0;
        const dieselPrice = parseFloat(document.getElementById('tr-diesel-price').value) || 0;
        const dieselCost = Math.round(dieselLiters * dieselPrice);
        const driverWage = parseFloat(document.getElementById('tr-driver-wage').value) || 0;
        const totalExpense = dieselCost + driverWage;
        const netProfit = Math.round(netPayable - totalExpense);

        document.getElementById('tr-total-bill').textContent = '₹' + netPayable.toLocaleString('en-IN');
        document.getElementById('tr-sub-text').textContent = baseDesc + (discount > 0 ? ' (छूट: ₹' + discount + ')' : '');
        document.getElementById('tr-display-work-amt').textContent = '₹' + grossAmt.toLocaleString('en-IN');
        document.getElementById('tr-display-advance').textContent = '₹' + advance.toLocaleString('en-IN');
        document.getElementById('tr-display-balance').textContent = '₹' + balance.toLocaleString('en-IN');

        const workType = document.getElementById('tr-work-type').value;
        document.getElementById('tr-slip-work').textContent = workType;
        document.getElementById('tr-slip-base').textContent = baseDesc;

        const rowDiesel = document.getElementById('row-diesel-cost');
        const rowProfit = document.getElementById('row-net-profit');
        if (totalExpense > 0) {
          rowDiesel.style.display = 'table-row';
          rowProfit.style.display = 'table-row';
          document.getElementById('tr-slip-diesel').textContent = '₹' + dieselCost + (driverWage > 0 ? ' (+ ₹' + driverWage + ' चालक)' : '');
          document.getElementById('tr-slip-profit').textContent = '₹' + netProfit.toLocaleString('en-IN');
        } else {
          rowDiesel.style.display = 'none';
          rowProfit.style.display = 'none';
        }
      }

      function generateSlipText() {
        const farmer = document.getElementById('tr-farmer-name').value.trim() || 'किसान भाई';
        const work = document.getElementById('tr-work-type').value;
        const total = document.getElementById('tr-total-bill').textContent;
        const advance = document.getElementById('tr-display-advance').textContent;
        const balance = document.getElementById('tr-display-balance').textContent;
        const base = document.getElementById('tr-slip-base').textContent;
        const rowTimeWindow = document.getElementById('row-time-window');
        const slipTimeWindow = document.getElementById('tr-slip-time-window');
        const timeRangeLine = (currentMode === 'time' && rowTimeWindow && rowTimeWindow.style.display !== 'none' && slipTimeWindow)
          ? ('🕒 शुरू-बंद: ' + slipTimeWindow.textContent + '\\n')
          : '';
        const todayStr = new Date().toLocaleDateString('hi-IN', { day:'numeric', month:'short', year:'numeric' });

        return '🚜 *ट्रैक्टर काम हिसाब पर्ची (SmartHub)*\\n' +
          '📅 तारीख: ' + todayStr + '\\n' +
          '👤 किसान: ' + farmer + '\\n' +
          '⚙️ काम: ' + work + '\\n' +
          timeRangeLine +
          '⏱️ समय/रकबा: ' + base + '\\n' +
          '--------------------------------\\n' +
          '💰 कुल रकम: ' + total + '\\n' +
          '✅ जमा पेशगी: ' + advance + '\\n' +
          '🔴 बाकी रकम: ' + balance + '\\n' +
          '--------------------------------\\n' +
          'धन्यवाद! 🙏\\nSmartHub Free Tools';
      }

      document.getElementById('btn-share-whatsapp').addEventListener('click', () => {
        const text = generateSlipText();
        window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(text), '_blank');
      });

      document.getElementById('btn-copy-slip').addEventListener('click', function() {
        const text = generateSlipText();
        navigator.clipboard.writeText(text).then(() => {
          showToast('Tractor bill slip copied to clipboard!', 'success');
        });
      });

      document.getElementById('btn-print-slip').addEventListener('click', () => {
        window.print();
      });

      document.getElementById('btn-export-tractor-excel').addEventListener('click', () => {
        const farmer = document.getElementById('tr-farmer-name').value.trim() || 'Kisan';
        const work = document.getElementById('tr-work-type').value;
        const base = document.getElementById('tr-slip-base').textContent;
        const rowTimeWindow = document.getElementById('row-time-window');
        const slipTimeWindow = document.getElementById('tr-slip-time-window');
        const timeRangeVal = (currentMode === 'time' && rowTimeWindow && rowTimeWindow.style.display !== 'none' && slipTimeWindow)
          ? slipTimeWindow.textContent
          : 'N/A';
        const total = document.getElementById('tr-total-bill').textContent.replace(/[^\d.]/g, '');
        const advance = document.getElementById('tr-display-advance').textContent.replace(/[^\d.]/g, '');
        const balance = document.getElementById('tr-display-balance').textContent.replace(/[^\d.]/g, '');
        const todayStr = new Date().toISOString().split('T')[0];

        const rows = [
          ['SmartHub Tractor Work Bill Receipt (ट्रैक्टर बिल रसीद)'],
          ['Date (तारीख)', todayStr],
          ['Farmer Name (किसान का नाम)', farmer],
          ['Work / Implement (काम)', work],
          ['Start - End Time (शुरू - बंद समय)', timeRangeVal],
          ['Duration / Area (समय / रकबा)', base],
          ['Total Bill (कुल रकम ₹)', total],
          ['Advance Paid (जमा पेशगी ₹)', advance],
          ['Balance Due (बाकी रकम ₹)', balance],
          ['Status', balance == '0' ? 'PAID' : 'PENDING']
        ];
        if (typeof downloadCSV === 'function') {
          downloadCSV('Tractor_Bill_' + farmer.replace(/\\s+/g, '_') + '_' + todayStr + '.csv', rows);
        }
      });

      calcTractor();
    `
  },

  // 2. Bigha & Land Measurement Calculator
  "bigha-calculator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="land-tab-selector" style="background:var(--bg-surface-alt); padding:0.35rem; border-radius:var(--radius-md); display:flex; gap:0.4rem; margin-bottom:1.25rem; border:1px solid var(--border-color); width:100%; box-sizing:border-box;">
        <button type="button" class="btn btn-sm btn-primary land-tab-btn" data-tab="converter" id="tab-btn-converter" style="flex:1 1 50%; min-width:0; white-space:normal; line-height:1.25; padding:0.5rem 0.35rem; font-size:0.8125rem; text-align:center;">
          🔄 Unit Converter<br><span style="font-size:0.75rem; font-weight:500; opacity:0.85;">(इकाई रूपांतरण)</span>
        </button>
        <button type="button" class="btn btn-sm btn-secondary land-tab-btn" data-tab="shape" id="tab-btn-shape" style="flex:1 1 50%; min-width:0; white-space:normal; line-height:1.25; padding:0.5rem 0.35rem; font-size:0.8125rem; text-align:center;">
          📐 Field Area<br><span style="font-size:0.75rem; font-weight:500; opacity:0.85;">(खेत नापें)</span>
        </button>
      </div>

      <!-- State Bigha Standard Picker (Universal) -->
      <div style="background:var(--bg-surface); padding:1rem 1.25rem; border-radius:var(--radius-lg); border:1px solid var(--border-color); margin-bottom:1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <div style="font-size:0.875rem; font-weight:700; color:var(--text-main);">
              📍 Select State / Regional Bigha Standard (राज्य अनुसार बीघा चुनें):
            </div>
            <div style="font-size:0.75rem; color:var(--text-muted);" id="state-bigha-desc">
              Gujarat: 1 Bigha = 16 Guntha = 17,424 sq ft (1 Acre = 2.5 Bigha)
            </div>
          </div>
          <select class="form-control" id="land-state-select" style="max-width:320px; font-weight:600;">
            <option value="gujarat" selected>Gujarat / Saurashtra (16 Guntha = 17,424 sq ft)</option>
            <option value="rajasthan_up_pucca">Rajasthan &amp; UP Pucca Bigha (27,225 sq ft = 20 Biswa)</option>
            <option value="up_mp_kaccha">UP &amp; MP Kaccha Bigha (9,075 sq ft = 6.66 Biswa)</option>
            <option value="punjab_haryana">Punjab &amp; Haryana (9,075 sq ft = 4 Kanals)</option>
            <option value="bengal_bihar">Bihar, Bengal &amp; Assam (14,400 sq ft = 20 Katha)</option>
            <option value="mp_standard">Madhya Pradesh Standard (12,000 sq ft)</option>
          </select>
        </div>
      </div>

      <!-- TAB 1: LAND CONVERTER -->
      <div id="section-land-converter">
        <div class="workspace-grid">
          <div class="workspace-col">
            <div class="form-group">
              <label class="form-label">Enter Area Value (रकबा दर्ज करें)</label>
              <input type="number" class="form-control" id="conv-input-val" value="1" min="0" step="any" style="font-size:1.25rem; font-weight:700;">
            </div>

            <div class="form-group">
              <label class="form-label">Input Unit (दी गई इकाई)</label>
              <select class="form-control" id="conv-input-unit" style="font-size:1rem; font-weight:600;">
                <option value="bigha" selected>Bigha (बीघा)</option>
                <option value="acre">Acre (एकड़)</option>
                <option value="hectare">Hectare (हेक्टेयर)</option>
                <option value="guntha">Guntha / Gunta (गुंठा)</option>
                <option value="biswa">Biswa / Katha (बिस्वा / कट्ठा)</option>
                <option value="sqft">Square Feet (वर्ग फुट - Sq Ft)</option>
                <option value="gaj">Square Yards / Gaj (वर्ग गज)</option>
                <option value="sqm">Square Meters (वर्ग मीटर - Sq M)</option>
              </select>
            </div>

            <div style="background:var(--bg-surface-alt); padding:1rem; border-radius:var(--radius-md); border:1px solid var(--border-color); margin-top:1.5rem;">
              <h4 style="font-size:0.875rem; font-weight:700; margin-bottom:0.5rem; color:var(--text-main);">
                💡 Quick Land Reference (मुख्य माप)
              </h4>
              <ul style="font-size:0.8125rem; color:var(--text-muted); line-height:1.6; margin:0; padding-left:1.25rem;">
                <li><strong>1 Acre</strong> = 43,560 sq ft = 4,840 Gaj = 40 Guntha = 0.4047 Hectare</li>
                <li><strong>1 Hectare</strong> = 10,000 sq meters = 2.471 Acres = 1,07,639 sq ft</li>
                <li><strong>1 Guntha</strong> = 1,089 sq ft (33 ft × 33 ft) = 121 sq yards (Gaj)</li>
              </ul>
            </div>
          </div>

          <div class="workspace-col">
            <div class="result-box">
              <div class="result-header">
                <span class="result-title">Equivalent Area in All Units (बराबर माप)</span>
                <span class="badge badge-primary">Instant</span>
              </div>

              <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); margin-bottom:1rem;">
                <div class="stat-card" style="background:rgba(37, 99, 235, 0.05); border:1px solid rgba(37, 99, 235, 0.2);">
                  <div class="stat-value" id="res-bigha" style="font-size:1.35rem; color:var(--primary);">1.00</div>
                  <div class="stat-label" style="font-weight:700;">Bigha (बीघा)</div>
                </div>
                <div class="stat-card" style="background:rgba(16, 185, 129, 0.05); border:1px solid rgba(16, 185, 129, 0.2);">
                  <div class="stat-value" id="res-acre" style="font-size:1.35rem; color:#10b981;">0.40</div>
                  <div class="stat-label" style="font-weight:700;">Acre (एकड़)</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value" id="res-hectare" style="font-size:1.25rem;">0.1619</div>
                  <div class="stat-label">Hectare (हेक्टेयर)</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value" id="res-guntha" style="font-size:1.25rem;">16.00</div>
                  <div class="stat-label">Guntha (गुंठा)</div>
                </div>
              </div>

              <table class="calc-table">
                <tr>
                  <td>Biswa / Katha (बिस्वा / कट्ठा):</td>
                  <td style="text-align:right; font-weight:700;" id="res-biswa">20.00 Biswa</td>
                </tr>
                <tr>
                  <td>Square Feet (वर्ग फुट):</td>
                  <td style="text-align:right; font-weight:700;" id="res-sqft">17,424 sq ft</td>
                </tr>
                <tr>
                  <td>Square Yards / Gaj (वर्ग गज):</td>
                  <td style="text-align:right; font-weight:700;" id="res-gaj">1,936 Gaj</td>
                </tr>
                <tr>
                  <td>Square Meters (वर्ग मीटर):</td>
                  <td style="text-align:right; font-weight:700;" id="res-sqm">1,618.7 sq m</td>
                </tr>
              </table>

              <button type="button" class="btn btn-primary" id="btn-download-land-csv" style="width:100%; margin-top:1rem; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h8"/><path d="M8 17h8"/></svg>
                Download Measurement Sheet (Excel / CSV)
              </button>
              <button type="button" class="btn btn-success" id="btn-share-land-whatsapp" style="background:#25D366; color:#ffffff; border:none; width:100%; margin-top:0.5rem; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                📲 WhatsApp पर नाप भेजें (Share on WhatsApp)
              </button>
              <button type="button" class="btn btn-secondary" id="btn-copy-land-res" style="width:100%; margin-top:0.5rem;">
                📋 Copy All Measurements
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 2: FIELD SHAPE CALCULATOR -->
      <div id="section-land-shape" style="display:none;">
        <div class="workspace-grid">
          <div class="workspace-col">
            <div class="form-group">
              <label class="form-label">Field Shape (खेत का आकार)</label>
              <select class="form-control" id="shape-select">
                <option value="rect" selected>Rectangle / आयताकार (4 Sides - Equal opposite)</option>
                <option value="quad">Irregular 4 Sides / चारों भुजाएं अलग (पटवारी औसत विधि)</option>
                <option value="triangle">Triangle / तिकोना खेत (3 Sides - Heron's Formula)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Input Measurement Unit (नाप की इकाई)</label>
              <select class="form-control" id="shape-unit">
                <option value="feet" selected>Feet (फुट)</option>
                <option value="gaj">Gaj / Yards (गज)</option>
                <option value="meters">Meters (मीटर)</option>
                <option value="kadi">Kadi / Chains (कड़ी - 1 Kadi = 0.66 ft)</option>
              </select>
            </div>

            <!-- Shape Inputs: Rect -->
            <div id="shape-inputs-rect">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Length (लंबाई)</label>
                  <input type="number" class="form-control" id="rect-len" value="165" min="0" step="any">
                </div>
                <div class="form-group">
                  <label class="form-label">Width (चौड़ाई)</label>
                  <input type="number" class="form-control" id="rect-wid" value="105.6" min="0" step="any">
                </div>
              </div>
            </div>

            <!-- Shape Inputs: Irregular 4 Sides -->
            <div id="shape-inputs-quad" style="display:none;">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">North Side (उत्तर भुजा / L1)</label>
                  <input type="number" class="form-control" id="quad-s1" value="160" min="0" step="any">
                </div>
                <div class="form-group">
                  <label class="form-label">South Side (दक्षिण भुजा / L2)</label>
                  <input type="number" class="form-control" id="quad-s2" value="170" min="0" step="any">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">East Side (पूरब भुजा / W1)</label>
                  <input type="number" class="form-control" id="quad-s3" value="100" min="0" step="any">
                </div>
                <div class="form-group">
                  <label class="form-label">West Side (पश्चिम भुजा / W2)</label>
                  <input type="number" class="form-control" id="quad-s4" value="110" min="0" step="any">
                </div>
              </div>
              <div class="form-hint">
                Patwari formula: Average Length × Average Width = ((L1+L2)/2) × ((W1+W2)/2)
              </div>
            </div>

            <!-- Shape Inputs: Triangle -->
            <div id="shape-inputs-tri" style="display:none;">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Side A (भुजा 1)</label>
                  <input type="number" class="form-control" id="tri-a" value="150" min="0" step="any">
                </div>
                <div class="form-group">
                  <label class="form-label">Side B (भुजा 2)</label>
                  <input type="number" class="form-control" id="tri-b" value="180" min="0" step="any">
                </div>
                <div class="form-group">
                  <label class="form-label">Side C (भुजा 3)</label>
                  <input type="number" class="form-control" id="tri-c" value="200" min="0" step="any">
                </div>
              </div>
            </div>

            <button type="button" class="btn btn-primary" id="btn-calc-shape" style="width:100%; margin-top:1rem;">
              Calculate Field Area (रकबा निकालें)
            </button>
          </div>

          <div class="workspace-col">
            <div class="result-box">
              <div class="result-header">
                <span class="result-title">Field Area Result (खेत का कुल क्षेत्रफल)</span>
                <span class="badge badge-primary" id="shape-badge">Rectangle</span>
              </div>

              <div style="text-align:center; margin-bottom:1.5rem;">
                <div class="stat-label">Total Land in Bigha (कुल बीघा)</div>
                <div class="result-value-big" id="res-shape-bigha" style="color:var(--primary);">1.00 Bigha</div>
                <div style="font-size:0.875rem; color:var(--text-muted); margin-top:0.25rem;" id="res-shape-acre">
                  = 0.40 Acre
                </div>
              </div>

              <div class="stats-grid">
                <div class="stat-card">
                  <div class="stat-value" id="res-shape-sqft" style="font-size:1.25rem;">17,424</div>
                  <div class="stat-label">Square Feet (वर्ग फुट)</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value" id="res-shape-gaj" style="font-size:1.25rem;">1,936</div>
                  <div class="stat-label">Gaj (वर्ग गज)</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value" id="res-shape-guntha" style="font-size:1.25rem;">16.0</div>
                  <div class="stat-label">Guntha (गुंठा)</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value" id="res-shape-hectare" style="font-size:1.25rem;">0.162</div>
                  <div class="stat-label">Hectare (हेक्टेयर)</div>
                </div>
              </div>

              <button type="button" class="btn btn-success" id="btn-share-shape-whatsapp" style="background:#25D366; color:#ffffff; border:none; width:100%; margin-top:1rem; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                📲 WhatsApp पर खेत का रकबा भेजें
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      // State Bigha configurations (sqft per bigha, biswa count)
      const STATE_CONFIGS = {
        gujarat: { sqft: 17424, guntha: 16, biswa: 20, desc: 'Gujarat: 1 Bigha = 16 Guntha = 17,424 sq ft (1 Acre = 2.5 Bigha)' },
        rajasthan_up_pucca: { sqft: 27225, guntha: 25, biswa: 20, desc: 'Rajasthan & UP Pucca: 1 Bigha = 27,225 sq ft = 20 Biswa = 0.625 Acre' },
        up_mp_kaccha: { sqft: 9075, guntha: 8.33, biswa: 6.66, desc: 'UP & MP Kaccha: 1 Bigha = 9,075 sq ft = 0.208 Acre (1 Pucca = 3 Kaccha)' },
        punjab_haryana: { sqft: 9075, guntha: 8.33, biswa: 4, desc: 'Punjab & Haryana: 1 Bigha = 9,075 sq ft = 4 Kanals = 0.208 Acre' },
        bengal_bihar: { sqft: 14400, guntha: 13.22, biswa: 20, desc: 'Bihar & Bengal: 1 Bigha = 14,400 sq ft = 20 Katha = 0.33 Acre' },
        mp_standard: { sqft: 12000, guntha: 11.02, biswa: 20, desc: 'Madhya Pradesh Traditional: 1 Bigha = 12,000 sq ft' }
      };

      const tabConvBtn = document.getElementById('tab-btn-converter');
      const tabShapeBtn = document.getElementById('tab-btn-shape');
      const secConv = document.getElementById('section-land-converter');
      const secShape = document.getElementById('section-land-shape');
      const stateSelect = document.getElementById('land-state-select');
      const stateDesc = document.getElementById('state-bigha-desc');

      tabConvBtn.addEventListener('click', () => {
        tabConvBtn.classList.add('btn-primary');
        tabConvBtn.classList.remove('btn-secondary');
        tabShapeBtn.classList.add('btn-secondary');
        tabShapeBtn.classList.remove('btn-primary');
        secConv.style.display = 'block';
        secShape.style.display = 'none';
        calcConverter();
      });

      tabShapeBtn.addEventListener('click', () => {
        tabShapeBtn.classList.add('btn-primary');
        tabShapeBtn.classList.remove('btn-secondary');
        tabConvBtn.classList.add('btn-secondary');
        tabConvBtn.classList.remove('btn-primary');
        secShape.style.display = 'block';
        secConv.style.display = 'none';
        calcShape();
      });

      stateSelect.addEventListener('change', () => {
        const conf = STATE_CONFIGS[stateSelect.value] || STATE_CONFIGS.gujarat;
        stateDesc.textContent = conf.desc;
        calcConverter();
        calcShape();
      });

      // CONVERTER LOGIC
      const convValInput = document.getElementById('conv-input-val');
      const convUnitSelect = document.getElementById('conv-input-unit');

      convValInput.addEventListener('input', calcConverter);
      convUnitSelect.addEventListener('change', calcConverter);

      function toSquareFeet(val, unit, stateConf) {
        switch (unit) {
          case 'sqft': return val;
          case 'gaj': return val * 9;
          case 'sqm': return val * 10.7639104;
          case 'guntha': return val * 1089;
          case 'acre': return val * 43560;
          case 'hectare': return val * 107639.104;
          case 'bigha': return val * stateConf.sqft;
          case 'biswa': return val * (stateConf.sqft / stateConf.biswa);
          default: return val;
        }
      }

      function calcConverter() {
        const val = parseFloat(convValInput.value) || 0;
        const unit = convUnitSelect.value;
        const conf = STATE_CONFIGS[stateSelect.value] || STATE_CONFIGS.gujarat;

        const sqft = toSquareFeet(val, unit, conf);

        const bigha = sqft / conf.sqft;
        const acre = sqft / 43560;
        const hectare = sqft / 107639.104;
        const guntha = sqft / 1089;
        const biswa = (sqft / conf.sqft) * conf.biswa;
        const gaj = sqft / 9;
        const sqm = sqft / 10.7639104;

        document.getElementById('res-bigha').textContent = bigha.toFixed(3);
        document.getElementById('res-acre').textContent = acre.toFixed(3);
        document.getElementById('res-hectare').textContent = hectare.toFixed(4);
        document.getElementById('res-guntha').textContent = guntha.toFixed(2);
        document.getElementById('res-biswa').textContent = biswa.toFixed(2) + ' Biswa';
        document.getElementById('res-sqft').textContent = Math.round(sqft).toLocaleString('en-IN') + ' sq ft';
        document.getElementById('res-gaj').textContent = Math.round(gaj).toLocaleString('en-IN') + ' Gaj';
        document.getElementById('res-sqm').textContent = sqm.toFixed(1) + ' sq m';
      }

      document.getElementById('btn-download-land-csv').addEventListener('click', () => {
        const conf = STATE_CONFIGS[stateSelect.value] || STATE_CONFIGS.gujarat;
        const inVal = convValInput.value;
        const inUnit = convUnitSelect.value;
        const bigha = document.getElementById('res-bigha').textContent;
        const acre = document.getElementById('res-acre').textContent;
        const hectare = document.getElementById('res-hectare').textContent;
        const guntha = document.getElementById('res-guntha').textContent;
        const biswa = document.getElementById('res-biswa').textContent;
        const sqft = document.getElementById('res-sqft').textContent;
        const gaj = document.getElementById('res-gaj').textContent;
        const sqm = document.getElementById('res-sqm').textContent;

        const rows = [
          ['SmartHub Land & Bigha Measurement Report (जमीन नाप रिपोर्ट)'],
          ['State Standard (राज्य मानक)', conf.desc],
          ['Input Value', inVal + ' ' + inUnit],
          ['Bigha (बीघा)', bigha],
          ['Acre (एकड़)', acre],
          ['Hectare (हेक्टेयर)', hectare],
          ['Guntha (गुंठा)', guntha],
          ['Biswa / Katha', biswa],
          ['Square Feet (वर्ग फुट)', sqft],
          ['Square Yards / Gaj (वर्ग गज)', gaj],
          ['Square Meters (वर्ग मीटर)', sqm]
        ];
        if (typeof downloadCSV === 'function') {
          downloadCSV('Land_Measurement_Report.csv', rows);
        }
      });

      document.getElementById('btn-share-land-whatsapp').addEventListener('click', () => {
        const conf = STATE_CONFIGS[stateSelect.value] || STATE_CONFIGS.gujarat;
        const b = document.getElementById('res-bigha').textContent;
        const a = document.getElementById('res-acre').textContent;
        const g = document.getElementById('res-guntha').textContent;
        const sf = document.getElementById('res-sqft').textContent;
        const gaj = document.getElementById('res-gaj').textContent;
        const text = '🌾 *जमीन नाप रिपोर्ट (Land Measurement)*\\n' +
          '📍 मानक: ' + conf.desc + '\\n' +
          '• कुल बीघा: ' + b + ' बीघा\\n' +
          '• एकड़: ' + a + ' Acre\\n' +
          '• गुंठा: ' + g + ' Guntha\\n' +
          '• वर्ग फुट: ' + sf + '\\n' +
          '• गज: ' + gaj + '\\n' +
          '--------------------------------\\n' +
          'SmartHub Land Calculator (स्मार्टहब)';
        window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(text), '_blank');
      });

      document.getElementById('btn-copy-land-res').addEventListener('click', () => {
        const b = document.getElementById('res-bigha').textContent;
        const a = document.getElementById('res-acre').textContent;
        const g = document.getElementById('res-guntha').textContent;
        const sf = document.getElementById('res-sqft').textContent;
        const text = '🌾 Land Area Conversion:\\n' +
          '• Bigha: ' + b + '\\n' +
          '• Acre: ' + a + '\\n' +
          '• Guntha: ' + g + '\\n' +
          '• Sq Ft: ' + sf + '\\n' +
          'SmartHub Land Calculator';
        navigator.clipboard.writeText(text).then(() => {
          showToast('Measurements copied to clipboard!', 'success');
        });
      });

      // SHAPE LOGIC
      const shapeSelect = document.getElementById('shape-select');
      const shapeUnit = document.getElementById('shape-unit');
      const shapeRect = document.getElementById('shape-inputs-rect');
      const shapeQuad = document.getElementById('shape-inputs-quad');
      const shapeTri = document.getElementById('shape-inputs-tri');
      const shapeBadge = document.getElementById('shape-badge');

      shapeSelect.addEventListener('change', () => {
        shapeRect.style.display = 'none';
        shapeQuad.style.display = 'none';
        shapeTri.style.display = 'none';

        if (shapeSelect.value === 'rect') {
          shapeRect.style.display = 'block';
          shapeBadge.textContent = 'Rectangle';
        } else if (shapeSelect.value === 'quad') {
          shapeQuad.style.display = 'block';
          shapeBadge.textContent = 'Irregular 4 Sides';
        } else {
          shapeTri.style.display = 'block';
          shapeBadge.textContent = 'Triangle';
        }
        calcShape();
      });

      shapeUnit.addEventListener('change', calcShape);
      ['rect-len', 'rect-wid', 'quad-s1', 'quad-s2', 'quad-s3', 'quad-s4', 'tri-a', 'tri-b', 'tri-c'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', calcShape);
      });
      document.getElementById('btn-calc-shape').addEventListener('click', calcShape);

      function unitToFeet(v, u) {
        if (u === 'feet') return v;
        if (u === 'gaj') return v * 3;
        if (u === 'meters') return v * 3.28084;
        if (u === 'kadi') return v * 0.66;
        return v;
      }

      function calcShape() {
        const u = shapeUnit.value;
        const conf = STATE_CONFIGS[stateSelect.value] || STATE_CONFIGS.gujarat;
        let sqft = 0;

        if (shapeSelect.value === 'rect') {
          const l = unitToFeet(parseFloat(document.getElementById('rect-len').value) || 0, u);
          const w = unitToFeet(parseFloat(document.getElementById('rect-wid').value) || 0, u);
          sqft = l * w;
        } else if (shapeSelect.value === 'quad') {
          const s1 = unitToFeet(parseFloat(document.getElementById('quad-s1').value) || 0, u);
          const s2 = unitToFeet(parseFloat(document.getElementById('quad-s2').value) || 0, u);
          const s3 = unitToFeet(parseFloat(document.getElementById('quad-s3').value) || 0, u);
          const s4 = unitToFeet(parseFloat(document.getElementById('quad-s4').value) || 0, u);
          const avgL = (s1 + s2) / 2;
          const avgW = (s3 + s4) / 2;
          sqft = avgL * avgW;
        } else if (shapeSelect.value === 'tri') {
          const a = unitToFeet(parseFloat(document.getElementById('tri-a').value) || 0, u);
          const b = unitToFeet(parseFloat(document.getElementById('tri-b').value) || 0, u);
          const c = unitToFeet(parseFloat(document.getElementById('tri-c').value) || 0, u);
          const s = (a + b + c) / 2;
          const areaSq = s * (s - a) * (s - b) * (s - c);
          sqft = areaSq > 0 ? Math.sqrt(areaSq) : 0;
        }

        const bigha = sqft / conf.sqft;
        const acre = sqft / 43560;
        const gaj = sqft / 9;
        const guntha = sqft / 1089;
        const hectare = sqft / 107639.104;

        document.getElementById('res-shape-bigha').textContent = bigha.toFixed(3) + ' Bigha';
        document.getElementById('res-shape-acre').textContent = '= ' + acre.toFixed(3) + ' Acre';
        document.getElementById('res-shape-sqft').textContent = Math.round(sqft).toLocaleString('en-IN');
        document.getElementById('res-shape-gaj').textContent = Math.round(gaj).toLocaleString('en-IN');
        document.getElementById('res-shape-guntha').textContent = guntha.toFixed(2);
        document.getElementById('res-shape-hectare').textContent = hectare.toFixed(4);
      }

      document.getElementById('btn-share-shape-whatsapp').addEventListener('click', () => {
        const conf = STATE_CONFIGS[stateSelect.value] || STATE_CONFIGS.gujarat;
        const b = document.getElementById('res-shape-bigha').textContent;
        const a = document.getElementById('res-shape-acre').textContent;
        const sf = document.getElementById('res-shape-sqft').textContent;
        const gaj = document.getElementById('res-shape-gaj').textContent;
        const text = '📐 *खेत का रकबा नाप (Field Area Report)*\\n' +
          '📍 मानक: ' + conf.desc + '\\n' +
          '• कुल रकबा: ' + b + '\\n' +
          '• एकड़: ' + a.replace('=', '').trim() + '\\n' +
          '• वर्ग फुट: ' + sf + ' sq ft\\n' +
          '• गज: ' + gaj + ' Gaj\\n' +
          '--------------------------------\\n' +
          'SmartHub Land Calculator (स्मार्टहब)';
        window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(text), '_blank');
      });

      calcConverter();
    `
  },

  // 3. Crop Yield & Profit Calculator
  "crop-profit-calculator": {
    extraHead: `
      <style>
        @media print {
          @page { size: A4; margin: 10mm; }
          html, body { background: #ffffff !important; color: #000000 !important; margin: 0 !important; padding: 0 !important; height: auto !important; overflow: visible !important; }
          .btn, .site-header, .site-footer, .ad-slot-wrapper, .ad-slot-sticky, .breadcrumbs, .tool-rating-box, .tool-header-section, .tool-seo-content, .newsletter-card, .toast-container, #pwa-install-btn, #pwa-install-banner, #app-download-modal, main .section, .workspace-col:first-child { display: none !important; }
          main.section, main.section > .container, .tool-workspace, .workspace-grid, .workspace-col { display: block !important; position: static !important; width: 100% !important; max-width: none !important; margin: 0 !important; padding: 0 !important; border: none !important; box-shadow: none !important; background: transparent !important; overflow: visible !important; }
          .result-box { display: block !important; position: static !important; width: 100% !important; border: 1px solid #000 !important; box-shadow: none !important; background: #ffffff !important; color: #000000 !important; }
        }
      </style>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Select Crop (फसल चुनें)</label>
              <select class="form-control" id="cp-crop-select">
                <option value="wheat" selected>Wheat (गेहूं)</option>
                <option value="paddy">Paddy / Rice (धान / चावल)</option>
                <option value="cotton">Cotton (कपास / नरमा)</option>
                <option value="mustard">Mustard (सरसों / राई)</option>
                <option value="soybean">Soybean (सोयाबीन)</option>
                <option value="maize">Maize (मक्का)</option>
                <option value="potato">Potato (आलू)</option>
                <option value="onion">Onion (प्याज)</option>
                <option value="sugarcane">Sugarcane (गन्ना)</option>
                <option value="groundnut">Groundnut (मूंगफली)</option>
                <option value="gram">Gram / Chana (चना)</option>
                <option value="custom">Other / Custom Crop (अन्य)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Total Land Area (रकबा)</label>
              <div style="display:flex; gap:0.5rem;">
                <input type="number" class="form-control" id="cp-land-val" value="5" min="0.1" step="0.5" style="flex:1;">
                <select class="form-control" id="cp-land-unit" style="width:110px;">
                  <option value="bigha" selected>Bigha</option>
                  <option value="acre">Acre</option>
                </select>
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Harvest Production (कुल पैदावार - Quintals/क्विंटल)</label>
              <input type="number" class="form-control" id="cp-yield-quintals" value="75" min="0" step="1">
              <div class="form-hint" id="cp-yield-hint">~15 Quintals / unit</div>
            </div>
            <div class="form-group">
              <label class="form-label">Mandi Bhav / Rate (भाव - ₹ / Quintal)</label>
              <input type="number" class="form-control" id="cp-mandi-rate" value="2300" min="0" step="25">
              <div class="form-hint">MSP or expected market price</div>
            </div>
          </div>

          <!-- Expenses Group -->
          <div style="background:var(--bg-surface-alt); padding:1rem; border-radius:var(--radius-lg); border:1px solid var(--border-color); margin-bottom:1.5rem;">
            <h4 style="font-size:0.9375rem; font-weight:700; margin-bottom:1rem; color:var(--text-main); display:flex; justify-content:space-between;">
              <span>🌾 Total Cultivation Costs (कुल खर्चे - ₹)</span>
              <span id="cp-expense-total-badge" style="color:#ef4444; font-weight:700;">₹42,000</span>
            </h4>
            <div class="form-row">
              <div class="form-group" style="margin-bottom:0.75rem;">
                <label class="form-label" style="font-size:0.8125rem;">Seeds (बीज):</label>
                <input type="number" class="form-control cp-cost-input" id="cp-cost-seeds" value="5000" min="0" step="100">
              </div>
              <div class="form-group" style="margin-bottom:0.75rem;">
                <label class="form-label" style="font-size:0.8125rem;">Fertilizer / Khad (खाद):</label>
                <input type="number" class="form-control cp-cost-input" id="cp-cost-fertilizer" value="8000" min="0" step="100">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group" style="margin-bottom:0.75rem;">
                <label class="form-label" style="font-size:0.8125rem;">Tractor &amp; Ploughing (जुताई):</label>
                <input type="number" class="form-control cp-cost-input" id="cp-cost-tractor" value="10000" min="0" step="100">
              </div>
              <div class="form-group" style="margin-bottom:0.75rem;">
                <label class="form-label" style="font-size:0.8125rem;">Pesticides / Spray (दवाई):</label>
                <input type="number" class="form-control cp-cost-input" id="cp-cost-spray" value="4000" min="0" step="100">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group" style="margin-bottom:0.75rem;">
                <label class="form-label" style="font-size:0.8125rem;">Irrigation / Water (सिंचाई):</label>
                <input type="number" class="form-control cp-cost-input" id="cp-cost-water" value="5000" min="0" step="100">
              </div>
              <div class="form-group" style="margin-bottom:0.75rem;">
                <label class="form-label" style="font-size:0.8125rem;">Harvesting &amp; Labor (कटाई व मजदूरी):</label>
                <input type="number" class="form-control cp-cost-input" id="cp-cost-labor" value="10000" min="0" step="100">
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-primary" id="btn-calc-crop" style="width:100%;">
            Calculate Crop Profit (शुद्ध मुनाफा निकालें)
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header">
              <span class="result-title">Crop Financial Summary</span>
              <span class="badge badge-success" id="cp-badge-status">Profitable</span>
            </div>

            <div style="text-align:center; margin-bottom:1.25rem;">
              <div class="stat-label">Net Profit (शुद्ध बचत / मुनाफा)</div>
              <div class="result-value-big" id="cp-net-profit" style="color:#10b981;">₹1,30,500</div>
              <div style="font-size:0.875rem; color:var(--text-muted); margin-top:0.25rem;" id="cp-profit-per-unit">
                ₹26,100 per Bigha
              </div>
            </div>

            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-value" id="cp-gross-income" style="font-size:1.25rem; color:var(--primary);">₹1,72,500</div>
                <div class="stat-label">Gross Revenue (कुल आमदनी)</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="cp-total-expense" style="font-size:1.25rem; color:#ef4444;">₹42,000</div>
                <div class="stat-label">Total Expense (लागत)</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="cp-roi" style="font-size:1.25rem; color:#10b981;">310%</div>
                <div class="stat-label">Return on Cost (ROI)</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="cp-cost-per-qtl" style="font-size:1.25rem;">₹560</div>
                <div class="stat-label">Cost per Quintal</div>
              </div>
            </div>

            <div style="margin-top:1.25rem;">
              <div style="display:flex; justify-content:space-between; font-size:0.8125rem; margin-bottom:0.35rem;">
                <span>Revenue Breakdown</span>
                <span id="cp-profit-margin-percent">75.6% Profit Margin</span>
              </div>
              <div style="height:10px; background:#ef4444; border-radius:5px; overflow:hidden; display:flex;">
                <div id="bar-profit" style="width:75.6%; background:#10b981;"></div>
              </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:1.25rem;">
              <button type="button" class="btn btn-primary" id="btn-print-crop" style="display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                Print / Save Report as PDF (रिपोर्ट प्रिंट / PDF)
              </button>
              <button type="button" class="btn btn-secondary" id="btn-download-crop-csv" style="display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h8"/><path d="M8 17h8"/></svg>
                Download Balance Sheet (Excel / CSV)
              </button>
              <button type="button" class="btn btn-success" id="btn-share-crop-whatsapp" style="background:#25D366; color:#ffffff; border:none; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                📲 WhatsApp पर फसल मुनाफा भेजें
              </button>
              <button type="button" class="btn btn-secondary" id="btn-share-crop">
                📋 Copy Crop Report Text
              </button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      const cropPresets = {
        wheat: { rate: 2350, yieldPerBigha: 15, seeds: 1000, fert: 1600, trac: 2000, spray: 800, water: 1000, labor: 2000 },
        paddy: { rate: 2200, yieldPerBigha: 20, seeds: 1200, fert: 2000, trac: 2200, spray: 1000, water: 1800, labor: 2500 },
        cotton: { rate: 7000, yieldPerBigha: 6, seeds: 1500, fert: 2200, trac: 2000, spray: 2500, water: 1200, labor: 3500 },
        mustard: { rate: 5650, yieldPerBigha: 7, seeds: 600, fert: 1200, trac: 1800, spray: 600, water: 800, labor: 1500 },
        soybean: { rate: 4600, yieldPerBigha: 8, seeds: 1800, fert: 1500, trac: 1800, spray: 1200, water: 600, labor: 1800 },
        maize: { rate: 2100, yieldPerBigha: 18, seeds: 1200, fert: 1800, trac: 1800, spray: 800, water: 1000, labor: 2000 },
        potato: { rate: 1200, yieldPerBigha: 80, seeds: 8000, fert: 4000, trac: 2500, spray: 2000, water: 1500, labor: 5000 },
        onion: { rate: 1800, yieldPerBigha: 50, seeds: 4000, fert: 3000, trac: 2200, spray: 1800, water: 1600, labor: 4500 },
        sugarcane: { rate: 360, yieldPerBigha: 300, seeds: 4000, fert: 3500, trac: 2500, spray: 1000, water: 3000, labor: 5000 },
        groundnut: { rate: 6500, yieldPerBigha: 8, seeds: 3500, fert: 1800, trac: 2000, spray: 1200, water: 1000, labor: 2200 },
        gram: { rate: 5400, yieldPerBigha: 6, seeds: 1200, fert: 1000, trac: 1600, spray: 800, water: 600, labor: 1400 }
      };

      const cropSelect = document.getElementById('cp-crop-select');
      const landVal = document.getElementById('cp-land-val');
      const landUnit = document.getElementById('cp-land-unit');
      const yieldInput = document.getElementById('cp-yield-quintals');
      const mandiRate = document.getElementById('cp-mandi-rate');

      cropSelect.addEventListener('change', () => {
        const crop = cropSelect.value;
        if (cropPresets[crop]) {
          const p = cropPresets[crop];
          const area = parseFloat(landVal.value) || 1;
          mandiRate.value = p.rate;
          yieldInput.value = Math.round(p.yieldPerBigha * area);
          document.getElementById('cp-cost-seeds').value = Math.round(p.seeds * area);
          document.getElementById('cp-cost-fertilizer').value = Math.round(p.fert * area);
          document.getElementById('cp-cost-tractor').value = Math.round(p.trac * area);
          document.getElementById('cp-cost-spray').value = Math.round(p.spray * area);
          document.getElementById('cp-cost-water').value = Math.round(p.water * area);
          document.getElementById('cp-cost-labor').value = Math.round(p.labor * area);
        }
        calcCrop();
      });

      [landVal, landUnit, yieldInput, mandiRate].forEach(el => {
        el.addEventListener('input', calcCrop);
      });

      document.querySelectorAll('.cp-cost-input').forEach(el => {
        el.addEventListener('input', calcCrop);
      });

      document.getElementById('btn-calc-crop').addEventListener('click', calcCrop);

      function calcCrop() {
        const area = parseFloat(landVal.value) || 1;
        const unit = landUnit.value;
        const totalYield = parseFloat(yieldInput.value) || 0;
        const rate = parseFloat(mandiRate.value) || 0;

        const grossRevenue = Math.round(totalYield * rate);

        let totalExpense = 0;
        document.querySelectorAll('.cp-cost-input').forEach(el => {
          totalExpense += parseFloat(el.value) || 0;
        });

        const netProfit = grossRevenue - totalExpense;
        const profitPerArea = Math.round(netProfit / (area || 1));
        const roi = totalExpense > 0 ? Math.round((netProfit / totalExpense) * 100) : 0;
        const costPerQtl = totalYield > 0 ? Math.round(totalExpense / totalYield) : 0;
        const marginPct = grossRevenue > 0 ? Math.max(0, Math.min(100, Math.round((netProfit / grossRevenue) * 100))) : 0;

        document.getElementById('cp-expense-total-badge').textContent = '₹' + totalExpense.toLocaleString('en-IN');
        document.getElementById('cp-net-profit').textContent = (netProfit >= 0 ? '₹' : '-₹') + Math.abs(netProfit).toLocaleString('en-IN');
        document.getElementById('cp-net-profit').style.color = netProfit >= 0 ? '#10b981' : '#ef4444';
        document.getElementById('cp-profit-per-unit').textContent = (netProfit >= 0 ? '₹' : '-₹') + Math.abs(profitPerArea).toLocaleString('en-IN') + ' per ' + unit;

        document.getElementById('cp-gross-income').textContent = '₹' + grossRevenue.toLocaleString('en-IN');
        document.getElementById('cp-total-expense').textContent = '₹' + totalExpense.toLocaleString('en-IN');
        document.getElementById('cp-roi').textContent = roi + '%';
        document.getElementById('cp-cost-per-qtl').textContent = '₹' + costPerQtl + ' / Qtl';

        const badge = document.getElementById('cp-badge-status');
        if (netProfit >= 0) {
          badge.textContent = 'Profitable (फायदेमंद)';
          badge.className = 'badge badge-success';
        } else {
          badge.textContent = 'Loss (घाटा)';
          badge.className = 'badge badge-danger';
        }

        document.getElementById('cp-profit-margin-percent').textContent = marginPct + '% Net Margin';
        document.getElementById('bar-profit').style.width = marginPct + '%';
      }

      document.getElementById('btn-print-crop').addEventListener('click', () => {
        window.print();
      });

      document.getElementById('btn-download-crop-csv').addEventListener('click', () => {
        const crop = cropSelect.options[cropSelect.selectedIndex].text;
        const area = landVal.value + ' ' + landUnit.value;
        const yieldQtl = yieldInput.value + ' Quintals';
        const rate = '₹' + mandiRate.value + ' / Qtl';
        const gross = document.getElementById('cp-gross-income').textContent;
        const totalExp = document.getElementById('cp-total-expense').textContent;
        const net = document.getElementById('cp-net-profit').textContent;
        const roi = document.getElementById('cp-roi').textContent;
        const profitPerUnit = document.getElementById('cp-profit-per-unit').textContent;

        const seeds = document.getElementById('cp-cost-seeds').value;
        const fert = document.getElementById('cp-cost-fertilizer').value;
        const trac = document.getElementById('cp-cost-tractor').value;
        const spray = document.getElementById('cp-cost-spray').value;
        const water = document.getElementById('cp-cost-water').value;
        const labor = document.getElementById('cp-cost-labor').value;

        const rows = [
          ['SmartHub Crop Cultivation & Profit Report (फसल उत्पादन एवं मुनाफा पत्रक)'],
          ['Crop (फसल)', crop],
          ['Area (रकबा)', area],
          ['Total Harvest (कुल उपज)', yieldQtl],
          ['Mandi Bhav (मंडी भाव)', rate],
          ['Gross Revenue (कुल आमदनी)', gross],
          ['--- CULTIVATION EXPENSES (लागत विवरण) ---', '---'],
          ['Seeds Cost (बीज खर्चा ₹)', seeds],
          ['Fertilizer Cost (खाद खर्चा ₹)', fert],
          ['Tractor & Tillage (जुताई खर्चा ₹)', trac],
          ['Sprays & Pesticides (दवाई खर्चा ₹)', spray],
          ['Irrigation Water (सिंचाई खर्चा ₹)', water],
          ['Harvesting & Labor (कटाई व मजदूरी ₹)', labor],
          ['Total Expenses (कुल लागत)', totalExp],
          ['--- FINANCIAL RESULT (शुद्ध परिणाम) ---', '---'],
          ['Net Profit / Loss (शुद्ध बचत)', net],
          ['Profit per Unit', profitPerUnit],
          ['Return on Cost (ROI %)', roi]
        ];
        if (typeof downloadCSV === 'function') {
          downloadCSV('Crop_Profit_Report_' + crop.replace(/[\\s\\/\\(\\)]+/g, '_') + '.csv', rows);
        }
      });

      document.getElementById('btn-share-crop-whatsapp').addEventListener('click', () => {
        const crop = cropSelect.options[cropSelect.selectedIndex].text;
        const area = landVal.value + ' ' + landUnit.value;
        const yieldQtl = yieldInput.value + ' Quintals (क्विंटल)';
        const rate = '₹' + mandiRate.value + '/qtl';
        const gross = document.getElementById('cp-gross-income').textContent;
        const exp = document.getElementById('cp-total-expense').textContent;
        const net = document.getElementById('cp-net-profit').textContent;

        const text = '🌾 *फसल उत्पादन व मुनाफा पत्रक (Crop Profit)*\\n' +
          '• फसल: ' + crop + '\\n' +
          '• रकबा: ' + area + '\\n' +
          '• अनुमानित उपज: ' + yieldQtl + ' @ ' + rate + '\\n' +
          '• कुल आमदनी: ' + gross + '\\n' +
          '• कुल खर्चा (लागत): ' + exp + '\\n' +
          '--------------------------------\\n' +
          '💰 *शुद्ध मुनाफा (Net Profit): ' + net + '*\\n' +
          '--------------------------------\\n' +
          'SmartHub Kisan Calculator (स्मार्टहब)';
        window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(text), '_blank');
      });

      document.getElementById('btn-share-crop').addEventListener('click', () => {
        const crop = cropSelect.options[cropSelect.selectedIndex].text;
        const area = landVal.value + ' ' + landUnit.value;
        const gross = document.getElementById('cp-gross-income').textContent;
        const exp = document.getElementById('cp-total-expense').textContent;
        const net = document.getElementById('cp-net-profit').textContent;

        const text = '🌾 *फसल मुनाफा रिपोर्ट (Crop Profit Report)*\\n' +
          '• फसल: ' + crop + '\\n' +
          '• रकबा: ' + area + '\\n' +
          '• कुल आमदनी: ' + gross + '\\n' +
          '• कुल लागत (खर्चा): ' + exp + '\\n' +
          '• शुद्ध बचत (मुनाफा): ' + net + '\\n' +
          'SmartHub Kisan Calculator';
        navigator.clipboard.writeText(text).then(() => {
          showToast('Crop profit report copied to clipboard!', 'success');
        });
      });

      calcCrop();
    `
  },

  // 4. Fertilizer & NPK Dosage Calculator
  "fertilizer-calculator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Select Crop (फसल)</label>
              <select class="form-control" id="fert-crop">
                <option value="wheat" selected>Wheat / गेहूं (NPK: 120-60-40 kg/ha)</option>
                <option value="paddy">Paddy / धान (NPK: 100-50-50 kg/ha)</option>
                <option value="maize">Maize / मक्का (NPK: 120-60-40 kg/ha)</option>
                <option value="mustard">Mustard / सरसों (NPK: 80-40-40 kg/ha)</option>
                <option value="cotton">Cotton / कपास (NPK: 120-60-60 kg/ha)</option>
                <option value="potato">Potato / आलू (NPK: 150-100-100 kg/ha)</option>
                <option value="sugarcane">Sugarcane / गन्ना (NPK: 250-100-120 kg/ha)</option>
                <option value="soybean">Soybean / सोयाबीन (NPK: 30-60-40 kg/ha)</option>
                <option value="custom">Custom N-P-K Dose (अपनी मर्जी से)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Land Size (रकबा)</label>
              <div style="display:flex; gap:0.5rem;">
                <input type="number" class="form-control" id="fert-area" value="5" min="0.5" step="0.5" style="flex:1;">
                <select class="form-control" id="fert-unit" style="width:110px;">
                  <option value="bigha" selected>Bigha</option>
                  <option value="acre">Acre</option>
                  <option value="hectare">Hectare</option>
                </select>
              </div>
            </div>
          </div>

          <!-- NPK Target Requirement -->
          <div style="background:var(--bg-surface-alt); padding:1rem; border-radius:var(--radius-md); border:1px solid var(--border-color); margin-bottom:1.5rem;">
            <div style="font-size:0.875rem; font-weight:700; color:var(--text-main); margin-bottom:0.75rem;">
              Nutrient Target (अनुशंसित N-P-K मात्रा - kg प्रति एकड़/हेक्टेयर):
            </div>
            <div class="form-row">
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" style="font-size:0.8125rem;">Nitrogen (N) kg</label>
                <input type="number" class="form-control" id="dose-n" value="50" min="0" step="5">
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" style="font-size:0.8125rem;">Phosphorus (P) kg</label>
                <input type="number" class="form-control" id="dose-p" value="25" min="0" step="5">
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" style="font-size:0.8125rem;">Potash (K) kg</label>
                <input type="number" class="form-control" id="dose-k" value="16" min="0" step="5">
              </div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Fertilizer Combination Option (खाद का कॉम्बिनेशन)</label>
            <select class="form-control" id="fert-combo">
              <option value="dap_urea_mop" selected>Option 1: DAP + Urea + MOP (पॉपुलर कॉम्बिनेशन)</option>
              <option value="ssp_urea_mop">Option 2: Single Super Phosphate (SSP) + Urea + MOP</option>
            </select>
          </div>

          <button type="button" class="btn btn-primary" id="btn-calc-fert" style="width:100%;">
            Calculate Fertilizer Bags (खाद के कट्टे निकालें)
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header">
              <span class="result-title">Fertilizer Bags Required (आवश्यक खाद)</span>
              <span class="badge badge-primary">Accurate</span>
            </div>

            <div class="stats-grid fert-stats-grid" style="margin-bottom:1.25rem;">
              <div class="stat-card" style="border-top:3px solid #2563eb;">
                <div class="stat-value" id="bags-urea" style="font-size:1.5rem; color:#2563eb;">4.2</div>
                <div class="stat-label" style="font-weight:700;">Urea (यूरिया)</div>
                <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;" id="kg-urea">190 kg (45kg bag)</div>
              </div>
              <div class="stat-card" style="border-top:3px solid #10b981;">
                <div class="stat-value" id="bags-dap" style="font-size:1.5rem; color:#10b981;">2.7</div>
                <div class="stat-label" style="font-weight:700;" id="label-phos-source">DAP (डीएपी)</div>
                <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;" id="kg-dap">136 kg (50kg bag)</div>
              </div>
              <div class="stat-card" style="border-top:3px solid #f59e0b;">
                <div class="stat-value" id="bags-mop" style="font-size:1.5rem; color:#f59e0b;">1.3</div>
                <div class="stat-label" style="font-weight:700;">MOP (पोटाश)</div>
                <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;" id="kg-mop">67 kg (50kg bag)</div>
              </div>
            </div>

            <div style="background:var(--bg-surface-alt); padding:1rem; border-radius:var(--radius-md); border:1px solid var(--border-color); margin-bottom:1rem;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                <span style="font-weight:700; color:var(--text-main);">Estimated Government Subsidized Cost:</span>
                <span style="font-size:1.25rem; font-weight:800; color:var(--primary);" id="fert-total-cost">₹5,950</span>
              </div>
              <div style="font-size:0.75rem; color:var(--text-muted);">
                Rates: Urea ~₹266.5/bag (45kg), DAP ~₹1,350/bag (50kg), MOP ~₹1,700/bag (50kg), SSP ~₹500/bag (50kg).
              </div>
            </div>

            <!-- Application Guide -->
            <div style="background:rgba(37, 99, 235, 0.05); padding:1rem; border-radius:var(--radius-md); border:1px solid rgba(37, 99, 235, 0.2);">
              <h4 style="font-size:0.875rem; font-weight:700; color:var(--text-main); margin-bottom:0.5rem;">
                🌱 Split Application Guide (खाद देने का सही समय)
              </h4>
              <ul style="font-size:0.8125rem; color:var(--text-muted); line-height:1.6; margin:0; padding-left:1.25rem;">
                <li><strong>बुवाई के समय (Basal Dose):</strong> पूरा DAP/SSP और पूरा Potash + 1/3 यूरिया खेत की अंतिम जुताई या बुवाई पर दें।</li>
                <li><strong>पहली सिंचाई (1st Top Dressing):</strong> 1/3 यूरिया पहली सिंचाई (21-25 दिन) पर दें।</li>
                <li><strong>दूसरी सिंचाई (2nd Top Dressing):</strong> बाकी बचा 1/3 यूरिया बालियां/फूल आने से पहले दें।</li>
              </ul>
            </div>

            <button type="button" class="btn btn-primary" id="btn-download-fert-csv" style="width:100%; margin-top:1rem; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h8"/><path d="M8 17h8"/></svg>
              Download Fertilizer List (Excel / CSV)
            </button>
            <button type="button" class="btn btn-success" id="btn-share-fert-whatsapp" style="background:#25D366; color:#ffffff; border:none; width:100%; margin-top:0.5rem; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
              📲 WhatsApp पर खाद का पर्चा भेजें
            </button>
          </div>
        </div>
      </div>
    `,
    script: `
      const fertCrops = {
        wheat: { n: 50, p: 25, k: 16 },
        paddy: { n: 40, p: 20, k: 20 },
        maize: { n: 48, p: 24, k: 16 },
        mustard: { n: 32, p: 16, k: 16 },
        cotton: { n: 48, p: 24, k: 24 },
        potato: { n: 60, p: 40, k: 40 },
        sugarcane: { n: 100, p: 40, k: 48 },
        soybean: { n: 12, p: 24, k: 16 }
      };

      const cropSel = document.getElementById('fert-crop');
      const areaInput = document.getElementById('fert-area');
      const unitSel = document.getElementById('fert-unit');
      const doseN = document.getElementById('dose-n');
      const doseP = document.getElementById('dose-p');
      const doseK = document.getElementById('dose-k');
      const comboSel = document.getElementById('fert-combo');

      cropSel.addEventListener('change', () => {
        const c = cropSel.value;
        if (fertCrops[c]) {
          doseN.value = fertCrops[c].n;
          doseP.value = fertCrops[c].p;
          doseK.value = fertCrops[c].k;
        }
        calcFert();
      });

      [areaInput, unitSel, doseN, doseP, doseK, comboSel].forEach(el => {
        el.addEventListener('input', calcFert);
        el.addEventListener('change', calcFert);
      });

      document.getElementById('btn-calc-fert').addEventListener('click', calcFert);

      function calcFert() {
        const area = parseFloat(areaInput.value) || 1;
        const unit = unitSel.value;

        // Normalize factor to Acre
        let factor = 1;
        if (unit === 'bigha') factor = 0.4;
        else if (unit === 'hectare') factor = 2.471;

        const totalAreaInAcres = area * factor;

        const reqN = (parseFloat(doseN.value) || 0) * totalAreaInAcres;
        const reqP = (parseFloat(doseP.value) || 0) * totalAreaInAcres;
        const reqK = (parseFloat(doseK.value) || 0) * totalAreaInAcres;

        const isDap = comboSel.value === 'dap_urea_mop';
        let phosBags = 0, phosKg = 0, nSuppliedByPhos = 0, phosCost = 0;
        let ureaBags = 0, ureaKg = 0, ureaCost = 0;
        let mopBags = 0, mopKg = 0, mopCost = 0;

        if (isDap) {
          // DAP: 46% P2O5, 18% N
          phosKg = reqP / 0.46;
          phosBags = phosKg / 50;
          nSuppliedByPhos = phosKg * 0.18;
          phosCost = Math.round(phosBags * 1350);
          document.getElementById('label-phos-source').textContent = 'DAP (डीएपी)';
          document.getElementById('kg-dap').textContent = Math.round(phosKg) + ' kg (50kg bag)';
        } else {
          // SSP: 16% P2O5
          phosKg = reqP / 0.16;
          phosBags = phosKg / 50;
          nSuppliedByPhos = 0;
          phosCost = Math.round(phosBags * 500);
          document.getElementById('label-phos-source').textContent = 'SSP (सिंगल सुपर फॉस्फेट)';
          document.getElementById('kg-dap').textContent = Math.round(phosKg) + ' kg (50kg bag)';
        }

        // Remaining N from Urea (46% N)
        const remainingN = Math.max(0, reqN - nSuppliedByPhos);
        ureaKg = remainingN / 0.46;
        ureaBags = ureaKg / 45;
        ureaCost = Math.round(ureaBags * 266.5);

        // MOP: 60% K2O
        mopKg = reqK / 0.60;
        mopBags = mopKg / 50;
        mopCost = Math.round(mopBags * 1700);

        const totalCost = ureaCost + phosCost + mopCost;

        document.getElementById('bags-urea').textContent = ureaBags.toFixed(1);
        document.getElementById('kg-urea').textContent = Math.round(ureaKg) + ' kg (' + Math.ceil(ureaBags) + ' bags of 45kg)';

        document.getElementById('bags-dap').textContent = phosBags.toFixed(1);
        document.getElementById('kg-dap').textContent = Math.round(phosKg) + ' kg (' + Math.ceil(phosBags) + ' bags of 50kg)';

        document.getElementById('bags-mop').textContent = mopBags.toFixed(1);
        document.getElementById('kg-mop').textContent = Math.round(mopKg) + ' kg (' + Math.ceil(mopBags) + ' bags of 50kg)';

        document.getElementById('fert-total-cost').textContent = '₹' + totalCost.toLocaleString('en-IN');
      }

      document.getElementById('btn-download-fert-csv').addEventListener('click', () => {
        const crop = cropSel.options[cropSel.selectedIndex].text;
        const area = areaInput.value + ' ' + unitSel.value;
        const ureaBags = document.getElementById('bags-urea').textContent;
        const ureaKg = document.getElementById('kg-urea').textContent;
        const dapBags = document.getElementById('bags-dap').textContent;
        const dapKg = document.getElementById('kg-dap').textContent;
        const mopBags = document.getElementById('bags-mop').textContent;
        const mopKg = document.getElementById('kg-mop').textContent;
        const totalCost = document.getElementById('fert-total-cost').textContent;

        const rows = [
          ['SmartHub Fertilizer & NPK Requirement Slip (खाद मांग पत्रक)'],
          ['Crop (फसल)', crop],
          ['Area (रकबा)', area],
          ['Urea Required (यूरिया कट्टे)', ureaBags + ' Bags (' + ureaKg + ')'],
          ['DAP / SSP Required (डीएपी कट्टे)', dapBags + ' Bags (' + dapKg + ')'],
          ['MOP Potash Required (पोटाश कट्टे)', mopBags + ' Bags (' + mopKg + ')'],
          ['Estimated Subsidized Cost (अनुमानित खर्च)', totalCost]
        ];
        if (typeof downloadCSV === 'function') {
          downloadCSV('Fertilizer_Requirement_Slip.csv', rows);
        }
      });

      document.getElementById('btn-share-fert-whatsapp').addEventListener('click', () => {
        const crop = cropSel.options[cropSel.selectedIndex].text;
        const area = areaInput.value + ' ' + unitSel.options[unitSel.selectedIndex].text;
        const u = document.getElementById('bags-urea').textContent;
        const d = document.getElementById('bags-dap').textContent;
        const m = document.getElementById('bags-mop').textContent;
        const pLabel = document.getElementById('label-phos-source').textContent;
        const cost = document.getElementById('fert-total-cost').textContent;

        const text = '🌱 *खाद व उर्वरक मांग पर्ची (Fertilizer Requirement)*\\n' +
          '• फसल: ' + crop + '\\n' +
          '• रकबा: ' + area + '\\n' +
          '--------------------------------\\n' +
          '🔵 यूरिया (Urea): ' + u + ' Bags (कट्टे)\\n' +
          '🟢 ' + pLabel + ': ' + d + ' Bags (कट्टे)\\n' +
          '🟠 पोटाश (MOP): ' + m + ' Bags (कट्टे)\\n' +
          '💰 अनुमानित लागत: ' + cost + '\\n' +
          '--------------------------------\\n' +
          'SmartHub Kisan Calculator (स्मार्टहब)';
        window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(text), '_blank');
      });

      calcFert();
    `
  },

  // 5. Tubewell & Irrigation Calculator
  "irrigation-calculator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Land Size to Irrigate (रकबा)</label>
              <input type="number" class="form-control" id="irrig-area" value="5" min="0.1" step="0.5">
            </div>
            <div class="form-group">
              <label class="form-label">Area Unit (इकाई)</label>
              <select class="form-control" id="irrig-unit">
                <option value="bigha" selected>Bigha (बीघा - 17,424 sq ft)</option>
                <option value="acre">Acre (एकड़ - 43,560 sq ft)</option>
                <option value="hectare">Hectare (हेक्टेयर)</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Irrigation Depth (सिंचाई का पानी / गहराई)</label>
              <select class="form-control" id="irrig-depth">
                <option value="1">Light Watering (1 inch / 25 mm - हल्की सिंचाई)</option>
                <option value="2" selected>Standard Watering (2 inches / 50 mm - मध्यम)</option>
                <option value="3">Heavy Watering (3 inches / 75 mm - पहली भारी सिंचाई)</option>
                <option value="0.75">Drip / Micro Irrigation (0.75 inch)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Irrigation Method (तरीका)</label>
              <select class="form-control" id="irrig-method">
                <option value="flood" selected>Flood / खुली क्यारी सिंचाई (60% Efficiency)</option>
                <option value="sprinkler">Sprinkler / फव्वारा सिंचाई (80% Efficiency)</option>
                <option value="drip">Drip / ड्रिप टपक सिंचाई (95% Efficiency)</option>
              </select>
            </div>
          </div>

          <!-- Pump Specifications -->
          <div style="background:var(--bg-surface-alt); padding:1rem; border-radius:var(--radius-md); border:1px solid var(--border-color); margin-bottom:1.5rem;">
            <div style="font-size:0.875rem; font-weight:700; color:var(--text-main); margin-bottom:0.75rem;">
              💧 Tubewell / Pump Specs (मोटर या इंजन की क्षमता):
            </div>
            <div class="form-row">
              <div class="form-group" style="margin-bottom:0.75rem;">
                <label class="form-label" style="font-size:0.8125rem;">Motor Capacity (HP / अश्वशक्ति)</label>
                <select class="form-control" id="pump-hp">
                  <option value="3">3 HP (Approx 350 Liters/min)</option>
                  <option value="5">5 HP (Approx 600 Liters/min)</option>
                  <option value="7.5" selected>7.5 HP (Approx 900 Liters/min)</option>
                  <option value="10">10 HP (Approx 1250 Liters/min)</option>
                  <option value="15">15 HP (Approx 1800 Liters/min)</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0.75rem;">
                <label class="form-label" style="font-size:0.8125rem;">Power Source (बिजली / डीज़ल)</label>
                <select class="form-control" id="power-source">
                  <option value="electric" selected>Electric Motor (बिजली मोटर / सोलर)</option>
                  <option value="diesel">Diesel Engine (डीज़ल पंपसेट)</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" style="font-size:0.8125rem;">Electricity Tariff (₹ / Unit kWh) or Diesel Price (₹/L)</label>
                <input type="number" class="form-control" id="power-rate" value="7" min="0" step="0.5">
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-primary" id="btn-calc-irrig" style="width:100%;">
            Calculate Irrigation Time (समय निकालें)
          </button>
        </div>

        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header">
              <span class="result-title">Pump Run Time &amp; Water Need</span>
              <span class="badge badge-primary" id="irrig-badge">Electric 7.5 HP</span>
            </div>

            <div style="text-align:center; margin-bottom:1.25rem;">
              <div class="stat-label">Total Tubewell Run Time (मोटर चलने का समय)</div>
              <div class="result-value-big" id="irrig-total-time" style="color:var(--primary);">7 hrs 45 mins</div>
              <div style="font-size:0.875rem; color:var(--text-muted); margin-top:0.25rem;" id="irrig-time-per-area">
                ~1 Hour 33 Minutes per Bigha
              </div>
            </div>

            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-value" id="irrig-total-water" style="font-size:1.25rem; color:#0284c7;">4.18 Lakh L</div>
                <div class="stat-label">Total Water Required</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="irrig-power-cost" style="font-size:1.25rem; color:#ef4444;">₹304</div>
                <div class="stat-label" id="label-power-cost">Electricity Cost</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="irrig-units-kwh" style="font-size:1.25rem;">43.4 kWh</div>
                <div class="stat-label" id="label-power-units">Power Consumption</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="irrig-discharge" style="font-size:1.25rem;">900 LPM</div>
                <div class="stat-label">Water Discharge Rate</div>
              </div>
            </div>

            <div style="background:rgba(16, 185, 129, 0.05); padding:1rem; border-radius:var(--radius-md); border:1px solid rgba(16, 185, 129, 0.2); margin-top:1.25rem;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.25rem;">
                <span style="font-size:0.875rem; font-weight:700; color:var(--text-main);">💧 Water Saving Tip:</span>
                <span class="badge badge-success" id="irrig-saving-badge">Drip saves 40-50% water</span>
              </div>
              <p style="font-size:0.8125rem; color:var(--text-muted); margin:0;">
                Using Drip or Sprinkler irrigation reduces power cost by up to 50% and prevents water evaporation in hot months.
              </p>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      const PUMP_LPM = {
        '3': 350,
        '5': 600,
        '7.5': 900,
        '10': 1250,
        '15': 1800
      };

      const METHOD_EFF = {
        flood: 0.60,
        sprinkler: 0.80,
        drip: 0.95
      };

      const irrigInputs = ['irrig-area', 'irrig-unit', 'irrig-depth', 'irrig-method', 'pump-hp', 'power-source', 'power-rate'];

      irrigInputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('input', calcIrrigation);
          el.addEventListener('change', calcIrrigation);
        }
      });

      document.getElementById('power-source').addEventListener('change', function() {
        const rateInput = document.getElementById('power-rate');
        if (this.value === 'diesel') {
          rateInput.value = 92;
        } else {
          rateInput.value = 7;
        }
        calcIrrigation();
      });

      document.getElementById('btn-calc-irrig').addEventListener('click', calcIrrigation);

      function calcIrrigation() {
        const area = parseFloat(document.getElementById('irrig-area').value) || 1;
        const unit = document.getElementById('irrig-unit').value;
        const depthInches = parseFloat(document.getElementById('irrig-depth').value) || 2;
        const method = document.getElementById('irrig-method').value;
        const hp = document.getElementById('pump-hp').value;
        const powerSource = document.getElementById('power-source').value;
        const rate = parseFloat(document.getElementById('power-rate').value) || 0;

        // Area in sq ft
        let sqft = area * 17424; // default Gujarat Bigha
        if (unit === 'acre') sqft = area * 43560;
        else if (unit === 'hectare') sqft = area * 107639.1;

        // Depth in feet
        const depthFeet = depthInches / 12;

        // Theoretical water volume in cubic feet: 1 cu ft = 28.3168 Liters
        const theoreticalLiters = sqft * depthFeet * 28.3168;
        const eff = METHOD_EFF[method] || 0.65;
        const totalLiters = theoreticalLiters / eff;

        // Flow rate
        const lpm = PUMP_LPM[hp] || 900;
        const totalMinutes = totalLiters / lpm;
        const totalHours = totalMinutes / 60;

        const hrs = Math.floor(totalHours);
        const mins = Math.round(totalMinutes % 60);

        const timePerUnit = (totalHours / (area || 1));
        const hrsPer = Math.floor(timePerUnit);
        const minsPer = Math.round((timePerUnit - hrsPer) * 60);

        document.getElementById('irrig-total-time').textContent = hrs + ' hrs ' + (mins > 0 ? mins + ' mins' : '');
        document.getElementById('irrig-time-per-area').textContent = '~' + hrsPer + ' hr ' + minsPer + ' mins per ' + unit;
        document.getElementById('irrig-discharge').textContent = lpm + ' LPM (' + hp + ' HP)';

        if (totalLiters >= 100000) {
          document.getElementById('irrig-total-water').textContent = (totalLiters / 100000).toFixed(2) + ' Lakh L';
        } else {
          document.getElementById('irrig-total-water').textContent = Math.round(totalLiters).toLocaleString('en-IN') + ' L';
        }

        if (powerSource === 'electric') {
          // 1 HP ~ 0.746 kW, motor load ~ 80%
          const hpNum = parseFloat(hp) || 7.5;
          const kw = hpNum * 0.746;
          const kwh = kw * totalHours;
          const cost = Math.round(kwh * rate);

          document.getElementById('label-power-units').textContent = 'Electricity Consumed';
          document.getElementById('irrig-units-kwh').textContent = kwh.toFixed(1) + ' kWh (Units)';
          document.getElementById('label-power-cost').textContent = 'Electricity Cost (बिजली खर्च)';
          document.getElementById('irrig-power-cost').textContent = '₹' + cost.toLocaleString('en-IN');
          document.getElementById('irrig-badge').textContent = 'Electric ' + hp + ' HP';
        } else {
          // Diesel engine: ~0.25 L per HP per hour
          const hpNum = parseFloat(hp) || 7.5;
          const litersDiesel = hpNum * 0.22 * totalHours;
          const cost = Math.round(litersDiesel * rate);

          document.getElementById('label-power-units').textContent = 'Diesel Consumed';
          document.getElementById('irrig-units-kwh').textContent = litersDiesel.toFixed(1) + ' Liters';
          document.getElementById('label-power-cost').textContent = 'Diesel Cost (डीज़ल खर्च)';
          document.getElementById('irrig-power-cost').textContent = '₹' + cost.toLocaleString('en-IN');
          document.getElementById('irrig-badge').textContent = 'Diesel Engine ' + hp + ' HP';
        }
      }

      calcIrrigation();
    `
  },

  // 6. Farming Expense & Profit Ledger Calculator
  "farm-expense-profit-calculator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="fep-crop">Crop / Season Name (फसल व सीजन)</label>
              <input type="text" class="form-control" id="fep-crop" value="Rabi Wheat (रबी गेहूं)">
            </div>
            <div class="form-group">
              <label class="form-label" for="fep-area">Total Farm Area (रकबा - Acre/Bigha)</label>
              <input type="number" class="form-control" id="fep-area" value="5" min="0.1" step="0.5">
            </div>
          </div>

          <div style="background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1rem; margin-bottom:1.25rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
              <strong style="font-size:0.9rem;">📋 Farm Expense Entries (खर्चों की सूची - ₹)</strong>
              <button type="button" class="btn btn-sm btn-secondary" id="fep-add-row">+ Add Item</button>
            </div>
            <div id="fep-rows" style="display:flex; flex-direction:column; gap:0.5rem;"></div>
          </div>

          <div style="background:rgba(16,185,129,0.06); border:1px solid rgba(16,185,129,0.25); border-radius:var(--radius-md); padding:1rem; margin-bottom:1rem;">
            <strong style="font-size:0.9rem; display:block; margin-bottom:0.75rem;">🌾 Harvest Output &amp; Sales (फसल बिक्री आय)</strong>
            <div class="form-row">
              <div class="form-group" style="margin-bottom:0.5rem;">
                <label class="form-label" for="fep-yield">Total Harvest (कुल उपज - Quintal)</label>
                <input type="number" class="form-control" id="fep-yield" value="95" min="0" step="0.5">
              </div>
              <div class="form-group" style="margin-bottom:0.5rem;">
                <label class="form-label" for="fep-price">Mandi Selling Price (भाव ₹/Quintal)</label>
                <input type="number" class="form-control" id="fep-price" value="2425" min="0" step="25">
              </div>
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="fep-byproduct">Byproduct / Bhusa Income (भूसा / चारा आय - ₹)</label>
              <input type="number" class="form-control" id="fep-byproduct" value="12000" min="0" step="500">
            </div>
          </div>

          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-primary" id="fep-calc-btn" style="flex:2;">Calculate Profit &amp; Ledger</button>
            <button type="button" class="btn btn-secondary" id="fep-reset-btn" style="flex:1;">Reset</button>
          </div>
        </div>

        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header">
              <span class="result-title">Season Farm Profit Report</span>
              <span class="badge badge-success" id="fep-status-badge">Profitable</span>
            </div>
            <div style="text-align:center; margin-bottom:1.25rem;">
              <div class="stat-label">Net Farming Profit / Loss (शुद्ध बचत)</div>
              <div class="result-value-big" id="fep-net-profit">₹1,76,875</div>
              <div style="font-size:0.85rem; color:var(--text-muted);" id="fep-per-area">₹35,375 per Acre/Bigha</div>
            </div>
            <div class="stats-grid">
              <div class="stat-card"><div class="stat-value" id="fep-total-rev" style="font-size:1.15rem; color:var(--success);">₹2,42,375</div><div class="stat-label">Gross Income</div></div>
              <div class="stat-card"><div class="stat-value" id="fep-total-exp" style="font-size:1.15rem; color:var(--danger);">₹65,500</div><div class="stat-label">Total Expense</div></div>
              <div class="stat-card"><div class="stat-value" id="fep-breakeven" style="font-size:1.15rem;">₹689/qtl</div><div class="stat-label">Break-Even Cost</div></div>
              <div class="stat-card"><div class="stat-value" id="fep-roi" style="font-size:1.15rem;">270%</div><div class="stat-label">Return (ROI)</div></div>
            </div>
            <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:1.25rem;">
              <button type="button" class="btn btn-primary" id="fep-csv-btn">📊 Download Ledger (Excel CSV)</button>
              <button type="button" class="btn btn-success" id="fep-wa-btn" style="background:#25D366; color:#fff; border:none;">💬 Share Report on WhatsApp</button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        const DEFAULT_ROWS = [
          { name: 'Seeds & Treatment (बीज)', cost: 9500 },
          { name: 'Tractor & Ploughing (जुताई)', cost: 14000 },
          { name: 'Fertilizers Urea/DAP (खाद)', cost: 13500 },
          { name: 'Irrigation & Diesel (सिंचाई)', cost: 7500 },
          { name: 'Pesticides & Weedicide (दवाई)', cost: 5000 },
          { name: 'Harvesting & Labor (कटाई/मजदूरी)', cost: 16000 }
        ];
        let rows = JSON.parse(JSON.stringify(DEFAULT_ROWS));
        const rowsBox = document.getElementById('fep-rows');

        function renderRows() {
          rowsBox.innerHTML = '';
          rows.forEach((r, idx) => {
            const div = document.createElement('div');
            div.style.cssText = 'display:flex; gap:0.4rem; align-items:center;';
            const inpName = document.createElement('input');
            inpName.type = 'text'; inpName.className = 'form-control'; inpName.value = r.name; inpName.style.flex = '2';
            inpName.addEventListener('input', () => { rows[idx].name = inpName.value; });
            const inpCost = document.createElement('input');
            inpCost.type = 'number'; inpCost.className = 'form-control'; inpCost.value = r.cost; inpCost.min = '0'; inpCost.style.flex = '1';
            inpCost.addEventListener('input', () => { rows[idx].cost = parseFloat(inpCost.value) || 0; compute(); });
            const delBtn = document.createElement('button');
            delBtn.type = 'button'; delBtn.className = 'btn btn-sm btn-secondary'; delBtn.textContent = '✕';
            delBtn.addEventListener('click', () => { rows.splice(idx, 1); renderRows(); compute(); });
            div.appendChild(inpName); div.appendChild(inpCost); div.appendChild(delBtn);
            rowsBox.appendChild(div);
          });
        }

        function compute() {
          const area = Math.max(0.1, parseFloat(document.getElementById('fep-area').value) || 1);
          const yld = Math.max(0, parseFloat(document.getElementById('fep-yield').value) || 0);
          const price = Math.max(0, parseFloat(document.getElementById('fep-price').value) || 0);
          const byp = Math.max(0, parseFloat(document.getElementById('fep-byproduct').value) || 0);

          const totalExp = rows.reduce((s, r) => s + (Number(r.cost) || 0), 0);
          const gross = yld * price + byp;
          const net = gross - totalExp;
          const roi = totalExp > 0 ? Math.round((net / totalExp) * 100) : 0;
          const breakeven = yld > 0 ? Math.round(totalExp / yld) : 0;

          const netEl = document.getElementById('fep-net-profit');
          netEl.textContent = (net < 0 ? '-₹' : '₹') + Math.abs(Math.round(net)).toLocaleString('en-IN');
          netEl.style.color = net >= 0 ? 'var(--success)' : 'var(--danger)';
          document.getElementById('fep-per-area').textContent = (net < 0 ? '-₹' : '₹') + Math.abs(Math.round(net / area)).toLocaleString('en-IN') + ' per unit area';
          document.getElementById('fep-total-rev').textContent = '₹' + Math.round(gross).toLocaleString('en-IN');
          document.getElementById('fep-total-exp').textContent = '₹' + Math.round(totalExp).toLocaleString('en-IN');
          document.getElementById('fep-breakeven').textContent = '₹' + breakeven.toLocaleString('en-IN') + '/qtl';
          document.getElementById('fep-roi').textContent = roi + '%';

          const badge = document.getElementById('fep-status-badge');
          badge.textContent = net >= 0 ? 'Net Profit' : 'Net Loss';
          badge.className = 'badge ' + (net >= 0 ? 'badge-success' : 'badge-warning');
        }

        document.getElementById('fep-add-row').addEventListener('click', () => {
          rows.push({ name: 'Other Farm Expense', cost: 1000 });
          renderRows(); compute();
        });
        document.getElementById('fep-reset-btn').addEventListener('click', () => {
          rows = JSON.parse(JSON.stringify(DEFAULT_ROWS));
          document.getElementById('fep-area').value = 5;
          document.getElementById('fep-yield').value = 95;
          document.getElementById('fep-price').value = 2425;
          document.getElementById('fep-byproduct').value = 12000;
          renderRows(); compute();
        });
        ['fep-area', 'fep-yield', 'fep-price', 'fep-byproduct'].forEach(id => document.getElementById(id).addEventListener('input', compute));
        document.getElementById('fep-calc-btn').addEventListener('click', compute);

        document.getElementById('fep-csv-btn').addEventListener('click', () => {
          const data = [['Farm Expense & Profit Ledger', document.getElementById('fep-crop').value]];
          rows.forEach(r => data.push([r.name, r.cost]));
          data.push(['Total Expense', document.getElementById('fep-total-exp').textContent]);
          data.push(['Gross Income', document.getElementById('fep-total-rev').textContent]);
          data.push(['Net Profit/Loss', document.getElementById('fep-net-profit').textContent]);
          if (typeof downloadCSV === 'function') downloadCSV('SmartHub-Farm-Ledger.csv', data);
        });

        document.getElementById('fep-wa-btn').addEventListener('click', () => {
          const txt = '🌾 *' + document.getElementById('fep-crop').value + ' - Farm Profit Report*\\n' +
            '• Gross Income: ' + document.getElementById('fep-total-rev').textContent + '\\n' +
            '• Total Expense: ' + document.getElementById('fep-total-exp').textContent + '\\n' +
            '• Net Profit: ' + document.getElementById('fep-net-profit').textContent + '\\n' +
            '• Break-Even Price: ' + document.getElementById('fep-breakeven').textContent;
          window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(txt), '_blank');
        });

        renderRows();
        compute();
      })();
    `
  },

  // 7. Kisan Credit Card (KCC) Loan & Interest Subsidy Calculator
  "kisan-loan-kcc-interest-calculator": {
    extraHead: ``,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label" for="kcc-amount">KCC Loan Principal Amount (किसान क्रेडिट कार्ड ऋण राशि - ₹)</label>
            <input type="number" class="form-control" id="kcc-amount" value="200000" min="1000" step="5000">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="kcc-months">Loan Duration (अवधि - Months)</label>
              <input type="number" class="form-control" id="kcc-months" value="12" min="1" max="60">
            </div>
            <div class="form-group">
              <label class="form-label" for="kcc-timely">Repayment Status (समय पर भुगतान)</label>
              <select class="form-control" id="kcc-timely">
                <option value="yes" selected>Timely Repayment (4% Effective up to ₹3L)</option>
                <option value="no">Standard Rate without Prompt Incentive (7%)</option>
              </select>
            </div>
          </div>
          <button type="button" class="btn btn-primary" id="kcc-calc-btn" style="width:100%;">Calculate KCC Interest</button>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header">
              <span class="result-title">KCC Interest &amp; Subsidy Summary</span>
              <span class="badge badge-success" id="kcc-rate-badge">4% p.a.</span>
            </div>
            <div style="text-align:center; margin-bottom:1.25rem;">
              <div class="stat-label">Total Interest Payable (ब्याज राशि)</div>
              <div class="result-value-big" id="kcc-interest">₹8,000</div>
              <div style="font-size:0.85rem; color:var(--text-muted);" id="kcc-total-repay">Total Repayment: ₹2,08,000</div>
            </div>
            <div class="stats-grid">
              <div class="stat-card"><div class="stat-value" id="kcc-subsidy" style="font-size:1.15rem; color:var(--success);">₹6,000</div><div class="stat-label">3% Prompt Subsidy Saved</div></div>
              <div class="stat-card"><div class="stat-value" id="kcc-monthly" style="font-size:1.15rem;">₹667/mo</div><div class="stat-label">Monthly Interest</div></div>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        function calcKcc() {
          const amt = Math.max(0, parseFloat(document.getElementById('kcc-amount').value) || 0);
          const months = Math.max(1, parseFloat(document.getElementById('kcc-months').value) || 12);
          const timely = document.getElementById('kcc-timely').value === 'yes';

          // KCC subvention applies up to ₹3,00,000 at 7% base and 4% effective on timely repayment
          const subLimit = Math.min(amt, 300000);
          const aboveLimit = Math.max(0, amt - 300000);
          const years = months / 12;

          const baseInterest = (subLimit * 0.07 * years) + (aboveLimit * 0.09 * years);
          const promptSaved = timely ? (subLimit * 0.03 * years) : 0;
          const finalInterest = baseInterest - promptSaved;

          document.getElementById('kcc-interest').textContent = '₹' + Math.round(finalInterest).toLocaleString('en-IN');
          document.getElementById('kcc-total-repay').textContent = 'Total Repayment: ₹' + Math.round(amt + finalInterest).toLocaleString('en-IN');
          document.getElementById('kcc-subsidy').textContent = '₹' + Math.round(promptSaved).toLocaleString('en-IN');
          document.getElementById('kcc-monthly').textContent = '₹' + Math.round(finalInterest / months).toLocaleString('en-IN') + '/mo';
          document.getElementById('kcc-rate-badge').textContent = timely && amt <= 300000 ? '4% Effective' : (timely ? '4% up to ₹3L' : '7%+ Standard');
        }
        ['kcc-amount', 'kcc-months', 'kcc-timely'].forEach(id => {
          document.getElementById(id).addEventListener('input', calcKcc);
          document.getElementById(id).addEventListener('change', calcKcc);
        });
        document.getElementById('kcc-calc-btn').addEventListener('click', calcKcc);
        calcKcc();
      })();
    `
  },

  // 8. Farmer & Contractor Labour Attendance, Wage, Overtime & Monthly Report Calculator
  "labour-attendance-calculator": {
    extraHead: `
      <style>
        @media print {
          @page { size: A4; margin: 10mm; }
          html, body { background: #ffffff !important; color: #000000 !important; margin: 0 !important; padding: 0 !important; height: auto !important; overflow: visible !important; }
          .no-print, .site-header, .site-footer, .ad-slot-wrapper, .ad-slot-sticky, .breadcrumbs, .tool-rating-box, .tool-header-section, .tool-seo-content, .newsletter-card, .toast-container, #pwa-install-btn, #pwa-install-banner, #app-download-modal, main .section, .workspace-col:first-child { display: none !important; }
          main.section, main.section > .container, .tool-workspace, .workspace-grid, .workspace-col { display: block !important; position: static !important; width: 100% !important; max-width: none !important; margin: 0 !important; padding: 0 !important; border: none !important; box-shadow: none !important; background: transparent !important; overflow: visible !important; }
          #labour-report-print-area { display: block !important; position: static !important; width: 100% !important; background: #fff !important; color: #000 !important; border: none !important; box-shadow: none !important; }
        }
      </style>
    `,
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div style="background:var(--bg-surface-alt); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:0.9rem; margin-bottom:1rem;">
            <div style="font-weight:700; font-size:0.875rem; margin-bottom:0.65rem; color:var(--text-main);">
              👷 मजदूर हाजिरी व समय एंट्री (Worker Shift Entry)
            </div>
            <div class="form-row">
              <div class="form-group" style="margin-bottom:0.6rem;">
                <label class="form-label" for="lab-worker">Worker / Team Name (मजदूर का नाम)</label>
                <input type="text" class="form-control" id="lab-worker" placeholder="उदा. Raju Bhai" value="Raju Bhai">
              </div>
              <div class="form-group" style="margin-bottom:0.6rem;">
                <label class="form-label" for="lab-date">Work Date (तारीख)</label>
                <input type="date" class="form-control" id="lab-date">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group" style="margin-bottom:0.6rem;">
                <label class="form-label" for="lab-start">Start Time (शुरू करने का समय)</label>
                <div style="display:flex; gap:0.35rem;">
                  <input type="time" class="form-control" id="lab-start" value="08:00" style="flex:1;">
                  <button type="button" class="btn btn-sm btn-secondary" id="lab-start-now" style="white-space:nowrap;">▶ अभी</button>
                </div>
              </div>
              <div class="form-group" style="margin-bottom:0.6rem;">
                <label class="form-label" for="lab-end">End Time (बंद करने का समय)</label>
                <div style="display:flex; gap:0.35rem;">
                  <input type="time" class="form-control" id="lab-end" value="18:30" style="flex:1;">
                  <button type="button" class="btn btn-sm btn-secondary" id="lab-end-now" style="white-space:nowrap;">⏹ अभी</button>
                </div>
              </div>
            </div>
            <div id="lab-time-badge" style="font-size:0.8125rem; font-weight:600; color:#047857; background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.3); border-radius:var(--radius-sm); padding:0.45rem 0.7rem;">
              🕒 8:00 AM – 6:30 PM = 10.00 Net Working Hours
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="lab-break">Lunch Break (लंच ब्रेक - Mins)</label>
              <input type="number" class="form-control" id="lab-break" min="0" max="240" value="30" step="5">
            </div>
            <div class="form-group">
              <label class="form-label" for="lab-std-hrs">Standard Shift (नियमित घंटे)</label>
              <input type="number" class="form-control" id="lab-std-hrs" min="1" max="16" value="8" step="0.5">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="lab-wage-mode">Wage Mode (मजदूरी प्रकार)</label>
              <select class="form-control" id="lab-wage-mode">
                <option value="daily" selected>Daily Wage (दिहाड़ी / दिन - ₹)</option>
                <option value="hourly">Hourly Wage (घंटे के हिसाब से - ₹/hr)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="lab-rate" id="lab-rate-lbl">Daily Wage Rate (दिहाड़ी - ₹)</label>
              <input type="number" class="form-control" id="lab-rate" min="0" value="500" step="10">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="lab-ot-mult">Overtime Rate (ओवरटाइम दर)</label>
              <select class="form-control" id="lab-ot-mult">
                <option value="1">1.0× Same Rate</option>
                <option value="1.25">1.25× Standard +25%</option>
                <option value="1.5" selected>1.5× Overtime (डेढ़ गुना)</option>
                <option value="2">2.0× Double Rate (दोगुना)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="lab-workers">Workers Count (मजदूर संख्या)</label>
              <input type="number" class="form-control" id="lab-workers" min="1" max="500" value="1" step="1">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="lab-advance">Advance Paid Today (पेशगी / उधार जमा - ₹)</label>
            <input type="number" class="form-control" id="lab-advance" min="0" value="100" step="50">
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-top:0.5rem;">
            <button type="button" class="btn btn-primary" id="lab-add-btn" style="flex:1;">➕ Save to Attendance Register</button>
            <button type="button" class="btn btn-secondary" id="lab-reset-btn">Reset Form</button>
          </div>
        </div>

        <div class="workspace-col">
          <div class="result-box" id="labour-report-print-area">
            <div class="result-header">
              <span class="result-title">Labour Shift &amp; Wage Summary (पगार हिसाब)</span>
              <span class="badge badge-primary" id="lab-mode-badge">Daily Wage</span>
            </div>

            <div style="text-align:center; margin-bottom:1.15rem;">
              <div class="stat-label">Remaining Balance Payable Today (बाकी पगार देय)</div>
              <div class="result-value-big" id="lab-net-balance" style="color:var(--primary);">₹588</div>
              <div style="font-size:0.85rem; color:var(--text-muted);" id="lab-breakdown-sub">
                Base ₹500 + Overtime ₹188 − Advance ₹100
              </div>
            </div>

            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-value" id="lab-stat-hrs" style="font-size:1.15rem;">10.00 hrs</div>
                <div class="stat-label">Working Hours (काम)</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="lab-stat-ot" style="font-size:1.15rem; color:#d97706;">2.00 hrs</div>
                <div class="stat-label">Overtime (ओवरटाइम)</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="lab-stat-gross" style="font-size:1.15rem;">₹688</div>
                <div class="stat-label">Gross Wage (कुल मजदूरी)</div>
              </div>
              <div class="stat-card">
                <div class="stat-value" id="lab-stat-adv" style="font-size:1.15rem; color:#10b981;">₹100</div>
                <div class="stat-label">Advance Paid (जमा)</div>
              </div>
            </div>

            <!-- Persistent Daily / Weekly / Monthly Attendance Register -->
            <div style="margin-top:1.5rem; border-top:1px solid var(--border-color); padding-top:1rem;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                <strong style="font-size:0.95rem;">📋 Attendance &amp; Salary Register (हाजिरी रजिस्टर)</strong>
                <div class="no-print" style="display:flex; gap:0.3rem; flex-wrap:wrap;" id="lab-period-tabs">
                  <button type="button" class="btn btn-sm btn-secondary lab-tab" data-period="daily">Daily</button>
                  <button type="button" class="btn btn-sm btn-secondary lab-tab" data-period="weekly">Weekly</button>
                  <button type="button" class="btn btn-sm btn-primary lab-tab" data-period="monthly">Monthly</button>
                  <button type="button" class="btn btn-sm btn-secondary lab-tab" data-period="all">All</button>
                </div>
              </div>

              <div class="no-print" style="display:flex; gap:0.5rem; margin-bottom:0.65rem;">
                <input type="text" id="lab-filter-worker" class="form-control" placeholder="Filter by worker name..." style="font-size:0.82rem; padding:0.4rem 0.65rem;">
                <button type="button" id="lab-clear-all" class="btn btn-sm btn-secondary" title="Clear Saved Logs">Clear All</button>
              </div>

              <div style="overflow-x:auto; max-height:260px; overflow-y:auto; border:1px solid var(--border-color); border-radius:var(--radius-sm);">
                <table class="calc-table" style="margin:0; font-size:0.8rem;" id="lab-ledger-table">
                  <thead>
                    <tr style="background:var(--bg-surface-alt);">
                      <th>Date</th>
                      <th>Worker</th>
                      <th>Hrs (OT)</th>
                      <th>Gross</th>
                      <th>Adv</th>
                      <th>Balance</th>
                      <th class="no-print"></th>
                    </tr>
                  </thead>
                  <tbody id="lab-ledger-body"></tbody>
                </table>
              </div>

              <div id="lab-period-totals" style="margin-top:0.75rem; padding:0.65rem 0.8rem; background:var(--bg-surface-alt); border-radius:var(--radius-sm); font-size:0.84rem; font-weight:600;">
                Monthly Report: 0 Entries | Net Balance Due: ₹0
              </div>
            </div>

            <div class="no-print" style="display:flex; flex-direction:column; gap:0.5rem; margin-top:1.1rem;">
              <button type="button" class="btn btn-primary" id="lab-pdf-btn">🖨️ Print / Save Report as PDF</button>
              <button type="button" class="btn btn-secondary" id="lab-csv-btn">📊 Export Attendance Report (Excel CSV)</button>
              <button type="button" class="btn btn-success" id="lab-wa-btn" style="background:#25D366; color:#fff; border:none;">💬 Share Wage Slip on WhatsApp</button>
            </div>
          </div>
        </div>
      </div>
    `,
    script: `
      (function() {
        var STORAGE_KEY = 'smarthub_labour_attendance_v1';
        var dateEl = document.getElementById('lab-date');
        var todayISO = new Date().toISOString().split('T')[0];
        if (dateEl) dateEl.value = todayISO;

        var activePeriod = 'monthly';
        var entries = [];
        try {
          var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
          if (Array.isArray(saved)) entries = saved;
        } catch (e) {}

        function saveEntries() {
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)); } catch (e) {}
        }

        function esc(s) {
          return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        }

        function fmt12(hhmm) {
          if (!hhmm || hhmm.indexOf(':') < 0) return '';
          var p = hhmm.split(':'), h = parseInt(p[0], 10), m = p[1], ap = h >= 12 ? 'PM' : 'AM';
          h = h % 12 || 12;
          return h + ':' + m + ' ' + ap;
        }

        function computeShift() {
          var startVal = document.getElementById('lab-start').value || '08:00';
          var endVal = document.getElementById('lab-end').value || '18:30';
          var sp = startVal.split(':').map(Number), ep = endVal.split(':').map(Number);
          var rawMins = (ep[0] * 60 + ep[1]) - (sp[0] * 60 + sp[1]);
          var overnight = false;
          if (rawMins < 0) { rawMins += 1440; overnight = true; }
          var breakMins = Math.max(0, parseFloat(document.getElementById('lab-break').value) || 0);
          var netMins = Math.max(0, rawMins - breakMins);
          var workHrs = netMins / 60;

          var stdHrs = Math.max(0.5, parseFloat(document.getElementById('lab-std-hrs').value) || 8);
          var wageMode = document.getElementById('lab-wage-mode').value;
          var rate = Math.max(0, parseFloat(document.getElementById('lab-rate').value) || 0);
          var otMult = Math.max(1, parseFloat(document.getElementById('lab-ot-mult').value) || 1.5);
          var workers = Math.max(1, Math.round(parseFloat(document.getElementById('lab-workers').value) || 1));
          var advance = Math.max(0, parseFloat(document.getElementById('lab-advance').value) || 0);

          var rateLbl = document.getElementById('lab-rate-lbl');
          if (rateLbl) rateLbl.textContent = wageMode === 'hourly' ? 'Hourly Wage Rate (प्रति घंटा - ₹/hr)' : 'Daily Wage Rate (दिहाड़ी - ₹)';

          var regularHrs = Math.min(workHrs, stdHrs);
          var otHrs = Math.max(0, workHrs - stdHrs);
          var hourlyEq = wageMode === 'hourly' ? rate : (rate / stdHrs);

          var basePayPerWorker = regularHrs * hourlyEq;
          var otPayPerWorker = otHrs * hourlyEq * otMult;
          var grossTotal = Math.round((basePayPerWorker + otPayPerWorker) * workers);
          var baseTotal = Math.round(basePayPerWorker * workers);
          var otTotal = Math.round(otPayPerWorker * workers);
          var balance = grossTotal - advance;

          var badge = document.getElementById('lab-time-badge');
          if (badge) {
            badge.textContent = '🕒 ' + fmt12(startVal) + ' – ' + fmt12(endVal) +
              (breakMins > 0 ? ' (-' + breakMins + 'm break)' : '') +
              ' = ' + workHrs.toFixed(2) + ' Net Hours' + (overnight ? ' 🌙 Next Day' : '');
          }

          document.getElementById('lab-mode-badge').textContent = wageMode === 'hourly' ? 'Hourly Wage' : 'Daily Wage';
          document.getElementById('lab-net-balance').textContent = (balance < 0 ? '-₹' : '₹') + Math.abs(balance).toLocaleString('en-IN');
          document.getElementById('lab-net-balance').style.color = balance >= 0 ? 'var(--primary)' : '#ef4444';
          document.getElementById('lab-breakdown-sub').textContent =
            'Base ₹' + baseTotal.toLocaleString('en-IN') +
            ' + Overtime ₹' + otTotal.toLocaleString('en-IN') +
            ' − Advance ₹' + advance.toLocaleString('en-IN') +
            (workers > 1 ? ' (' + workers + ' workers)' : '');

          document.getElementById('lab-stat-hrs').textContent = workHrs.toFixed(2) + ' hrs';
          document.getElementById('lab-stat-ot').textContent = otHrs.toFixed(2) + ' hrs';
          document.getElementById('lab-stat-gross').textContent = '₹' + grossTotal.toLocaleString('en-IN');
          document.getElementById('lab-stat-adv').textContent = '₹' + advance.toLocaleString('en-IN');

          return {
            id: Date.now() + '-' + Math.random().toString(16).slice(2, 6),
            date: (dateEl && dateEl.value) || todayISO,
            worker: (document.getElementById('lab-worker').value || '').trim() || 'Worker',
            timeRange: fmt12(startVal) + '–' + fmt12(endVal),
            workHrs: Number(workHrs.toFixed(2)),
            otHrs: Number(otHrs.toFixed(2)),
            workers: workers,
            gross: grossTotal,
            advance: advance,
            balance: balance
          };
        }

        function getFilteredEntries() {
          var q = (document.getElementById('lab-filter-worker').value || '').trim().toLowerCase();
          var refDate = (dateEl && dateEl.value) || todayISO;
          var refMs = new Date(refDate + 'T00:00:00').getTime();
          var refMonth = refDate.slice(0, 7);

          return entries.filter(function(r) {
            if (q && r.worker.toLowerCase().indexOf(q) < 0) return false;
            if (activePeriod === 'daily') return r.date === refDate;
            if (activePeriod === 'weekly') {
              var dMs = new Date(r.date + 'T00:00:00').getTime();
              var diffDays = (refMs - dMs) / 86400000;
              return diffDays >= 0 && diffDays <= 6.5;
            }
            if (activePeriod === 'monthly') return r.date.slice(0, 7) === refMonth;
            return true;
          });
        }

        function renderLedger() {
          var list = getFilteredEntries();
          var tbody = document.getElementById('lab-ledger-body');
          var totalsEl = document.getElementById('lab-period-totals');

          if (!list.length) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:0.9rem;">No saved attendance records for this period. Click "➕ Save to Attendance Register" to add today\\'s entry.</td></tr>';
            totalsEl.textContent = activePeriod.toUpperCase() + ' REPORT: 0 Entries | Net Remaining Balance: ₹0';
            return;
          }

          var sumHrs = 0, sumOt = 0, sumGross = 0, sumAdv = 0, sumBal = 0;
          tbody.innerHTML = list.map(function(r) {
            sumHrs += r.workHrs; sumOt += r.otHrs; sumGross += r.gross; sumAdv += r.advance; sumBal += r.balance;
            return '<tr>' +
              '<td>' + esc(r.date) + '</td>' +
              '<td><strong>' + esc(r.worker) + '</strong>' + (r.workers > 1 ? ' ×' + r.workers : '') + '</td>' +
              '<td>' + r.workHrs.toFixed(1) + 'h (' + r.otHrs.toFixed(1) + ')</td>' +
              '<td>₹' + r.gross.toLocaleString('en-IN') + '</td>' +
              '<td>₹' + r.advance.toLocaleString('en-IN') + '</td>' +
              '<td style="font-weight:700;color:' + (r.balance >= 0 ? 'var(--primary)' : '#ef4444') + ';">₹' + r.balance.toLocaleString('en-IN') + '</td>' +
              '<td class="no-print"><button type="button" class="btn btn-sm btn-secondary lab-del-row" data-id="' + esc(r.id) + '" style="padding:2px 6px;font-size:0.7rem;">✕</button></td>' +
            '</tr>';
          }).join('');

          totalsEl.innerHTML = activePeriod.toUpperCase() + ' REPORT (' + list.length + ' shifts): ' +
            sumHrs.toFixed(1) + ' Hrs (OT ' + sumOt.toFixed(1) + 'h) | Gross ₹' + sumGross.toLocaleString('en-IN') +
            ' | Adv ₹' + sumAdv.toLocaleString('en-IN') +
            ' | <span style="color:var(--primary);">Balance Due: ₹' + sumBal.toLocaleString('en-IN') + '</span>';

          document.querySelectorAll('.lab-del-row').forEach(function(btn) {
            btn.addEventListener('click', function() {
              entries = entries.filter(function(item) { return item.id !== btn.dataset.id; });
              saveEntries();
              renderLedger();
            });
          });
        }

        function setNow(id) {
          var d = new Date();
          var val = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
          document.getElementById(id).value = val;
          computeShift();
        }
        document.getElementById('lab-start-now').addEventListener('click', function() { setNow('lab-start'); });
        document.getElementById('lab-end-now').addEventListener('click', function() { setNow('lab-end'); });

        ['lab-worker','lab-date','lab-start','lab-end','lab-break','lab-std-hrs','lab-wage-mode','lab-rate','lab-ot-mult','lab-workers','lab-advance'].forEach(function(id) {
          var el = document.getElementById(id);
          if (el) {
            el.addEventListener('input', function() { computeShift(); if (id === 'lab-date') renderLedger(); });
            el.addEventListener('change', function() { computeShift(); if (id === 'lab-date') renderLedger(); });
          }
        });

        document.getElementById('lab-filter-worker').addEventListener('input', renderLedger);
        document.querySelectorAll('.lab-tab').forEach(function(tab) {
          tab.addEventListener('click', function() {
            activePeriod = tab.dataset.period;
            document.querySelectorAll('.lab-tab').forEach(function(t) {
              t.classList.toggle('btn-primary', t === tab);
              t.classList.toggle('btn-secondary', t !== tab);
            });
            renderLedger();
          });
        });

        document.getElementById('lab-add-btn').addEventListener('click', function() {
          var row = computeShift();
          entries.unshift(row);
          saveEntries();
          renderLedger();
          if (typeof showToast === 'function') showToast('Attendance entry saved for ' + row.worker + '!', 'success');
        });

        document.getElementById('lab-clear-all').addEventListener('click', function() {
          entries = [];
          saveEntries();
          renderLedger();
        });

        document.getElementById('lab-reset-btn').addEventListener('click', function() {
          document.getElementById('lab-worker').value = 'Raju Bhai';
          if (dateEl) dateEl.value = todayISO;
          document.getElementById('lab-start').value = '08:00';
          document.getElementById('lab-end').value = '18:30';
          document.getElementById('lab-break').value = 30;
          document.getElementById('lab-std-hrs').value = 8;
          document.getElementById('lab-wage-mode').value = 'daily';
          document.getElementById('lab-rate').value = 500;
          document.getElementById('lab-ot-mult').value = '1.5';
          document.getElementById('lab-workers').value = 1;
          document.getElementById('lab-advance').value = 100;
          computeShift();
        });

        document.getElementById('lab-pdf-btn').addEventListener('click', function() { window.print(); });
        document.getElementById('lab-csv-btn').addEventListener('click', function() {
          var list = getFilteredEntries();
          var data = [['SmartHub Labour Attendance & Wage Report', activePeriod.toUpperCase()], ['Date','Worker','Time','Work Hrs','OT Hrs','Workers','Gross Wage (INR)','Advance Paid (INR)','Remaining Balance (INR)']];
          if (list.length) {
            list.forEach(function(r) { data.push([r.date, r.worker, r.timeRange, r.workHrs, r.otHrs, r.workers, r.gross, r.advance, r.balance]); });
          } else {
            var cur = computeShift();
            data.push([cur.date, cur.worker, cur.timeRange, cur.workHrs, cur.otHrs, cur.workers, cur.gross, cur.advance, cur.balance]);
          }
          if (typeof downloadCSV === 'function') downloadCSV('SmartHub-Labour-Attendance-' + activePeriod + '-' + todayISO + '.csv', data);
        });

        document.getElementById('lab-wa-btn').addEventListener('click', function() {
          var cur = computeShift();
          var txt = '👷 *मजदूर हाजिरी व पगार पर्ची (SmartHub)*\\n' +
            '📅 तारीख: ' + cur.date + '\\n' +
            '👤 मजदूर: ' + cur.worker + (cur.workers > 1 ? ' (' + cur.workers + ' workers)' : '') + '\\n' +
            '🕒 समय: ' + cur.timeRange + ' (' + cur.workHrs + ' hrs, OT: ' + cur.otHrs + ' hrs)\\n' +
            '💰 कुल मजदूरी: ₹' + cur.gross.toLocaleString('en-IN') + '\\n' +
            '✅ जमा पेशगी (Advance): ₹' + cur.advance.toLocaleString('en-IN') + '\\n' +
            '🔴 बाकी पगार देय (Balance): ₹' + cur.balance.toLocaleString('en-IN');
          window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(txt), '_blank');
        });

        computeShift();
        renderLedger();
      })();
    `
  }
};
