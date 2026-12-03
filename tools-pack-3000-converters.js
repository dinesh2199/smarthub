/**
 * SMARTHUB - Pack 3000B: 240+ Engineering, Indian Land, Flow, Electrical, Typography & Science Unit Converters
 * Live bidirectional converter engine with formula display, swap button, precision selector, and reference table.
 */

const CONV3_TOOLS = {};
const CONV3_META = [];
const seenConv3 = new Set();

function addLinearConv3(id, fromLbl, toLbl, factor, desc, note) {
  if (seenConv3.has(id)) return;
  seenConv3.add(id);
  const name = `${fromLbl.split(' (')[0]} to ${toLbl.split(' (')[0]} Converter`;
  const renderWorkspace = () => `
    <div class="workspace-grid">
      <div class="workspace-col">
        <div class="form-group">
          <label class="form-label" id="cv3-lbl-a">${fromLbl}</label>
          <input type="number" class="form-control" id="cv3-in-a" value="1" step="any">
        </div>
        <div style="text-align:center; margin:0.4rem 0 0.85rem;">
          <button type="button" class="btn btn-sm btn-secondary" id="cv3-swap" title="Swap Direction">⇅ Swap Units</button>
        </div>
        <div class="form-group">
          <label class="form-label" id="cv3-lbl-b">${toLbl}</label>
          <input type="number" class="form-control" id="cv3-in-b" value="" step="any" readonly style="background:var(--bg-surface-alt); font-weight:700;">
        </div>
        <div class="form-group">
          <label class="form-label" for="cv3-prec">Decimal Precision</label>
          <select id="cv3-prec" class="form-control">
            <option value="2">2 Decimal Places</option>
            <option value="4" selected>4 Decimal Places</option>
            <option value="6">6 Decimal Places</option>
          </select>
        </div>
      </div>
      <div class="workspace-col">
        <div class="result-box">
          <div class="result-header">
            <span class="result-title">Instant Conversion Result</span>
            <button type="button" id="cv3-copy" class="btn btn-secondary" style="padding:0.35rem 0.75rem;font-size:0.8rem;">Copy Result</button>
          </div>
          <div id="cv3-big" class="result-value-big">--</div>
          <div id="cv3-formula" style="font-size:0.875rem; color:var(--text-muted); margin-bottom:1rem;"></div>
          <div style="font-size:0.82rem; font-weight:700; margin-bottom:0.4rem;">Quick Reference Table</div>
          <table class="calc-table" id="cv3-table"></table>
          <div style="font-size:0.8rem; color:var(--text-muted); margin-top:0.75rem;">${note || ''}</div>
        </div>
      </div>
    </div>
  `;

  const script = `(function(){
    var FACTOR = ${factor};
    var LBL_A = ${JSON.stringify(fromLbl)};
    var LBL_B = ${JSON.stringify(toLbl)};
    var swapped = false;
    var inA = document.getElementById('cv3-in-a');
    var inB = document.getElementById('cv3-in-b');
    var lblA = document.getElementById('cv3-lbl-a');
    var lblB = document.getElementById('cv3-lbl-b');
    var precEl = document.getElementById('cv3-prec');
    var bigEl = document.getElementById('cv3-big');
    var formEl = document.getElementById('cv3-formula');
    var tblEl = document.getElementById('cv3-table');
    function fNum(n, p) {
      if (!isFinite(n) || isNaN(n)) return '--';
      return Number(n).toLocaleString('en-US', { maximumFractionDigits: p });
    }
    function calc() {
      var val = parseFloat(inA.value);
      if (isNaN(val)) val = 0;
      var p = parseInt(precEl.value, 10) || 4;
      var eff = swapped ? (1 / FACTOR) : FACTOR;
      var out = val * eff;
      var curA = swapped ? LBL_B : LBL_A;
      var curB = swapped ? LBL_A : LBL_B;
      inB.value = Number(out.toFixed(Math.min(8, p + 2)));
      bigEl.textContent = fNum(out, p) + ' ' + curB.split(' (')[0];
      formEl.textContent = '1 ' + curA.split(' (')[0] + ' = ' + fNum(eff, Math.max(4, p)) + ' ' + curB.split(' (')[0];
      var samples = [1, 5, 10, 25, 50, 100];
      tblEl.innerHTML = samples.map(function(x){
        return '<tr><td>' + x + ' ' + curA.split(' (')[0] + '</td><td style="text-align:right;font-weight:700;">' + fNum(x * eff, p) + ' ' + curB.split(' (')[0] + '</td></tr>';
      }).join('');
    }
    document.getElementById('cv3-swap').addEventListener('click', function(){
      swapped = !swapped;
      lblA.textContent = swapped ? LBL_B : LBL_A;
      lblB.textContent = swapped ? LBL_A : LBL_B;
      calc();
    });
    inA.addEventListener('input', calc);
    precEl.addEventListener('change', calc);
    document.getElementById('cv3-copy').addEventListener('click', function(){
      if (navigator.clipboard) navigator.clipboard.writeText(bigEl.textContent).then(function(){ if (typeof showToast==='function') showToast('Copied!', 'success'); });
    });
    calc();
  })();`;

  CONV3_TOOLS[id] = { renderWorkspace, script };
  CONV3_META.push([id, name, 'converters', desc || `Convert ${fromLbl} to ${toLbl} cleanly with swap support and formula breakdown.`]);
}

function addOffsetConv3(id, name, fromLbl, toLbl, fnExpr, revExpr, formulaTxt, desc) {
  if (seenConv3.has(id)) return;
  seenConv3.add(id);
  const renderWorkspace = () => `
    <div class="workspace-grid">
      <div class="workspace-col">
        <div class="form-group">
          <label class="form-label" id="oc-la">${fromLbl}</label>
          <input type="number" class="form-control" id="oc-a" value="25" step="any">
        </div>
        <div style="text-align:center;margin:0.4rem 0 0.85rem;">
          <button type="button" class="btn btn-sm btn-secondary" id="oc-swap">⇅ Swap</button>
        </div>
        <div class="form-group">
          <label class="form-label" id="oc-lb">${toLbl}</label>
          <input type="number" class="form-control" id="oc-b" readonly style="background:var(--bg-surface-alt);font-weight:700;">
        </div>
      </div>
      <div class="workspace-col">
        <div class="result-box">
          <div class="result-header"><span class="result-title">Conversion Result</span></div>
          <div id="oc-big" class="result-value-big">--</div>
          <div style="font-size:0.875rem;color:var(--text-muted);">${formulaTxt}</div>
        </div>
      </div>
    </div>
  `;
  const script = `(function(){
    var sw=false, a=document.getElementById('oc-a'), b=document.getElementById('oc-b'), la=document.getElementById('oc-la'), lb=document.getElementById('oc-lb'), big=document.getElementById('oc-big');
    function fwd(x){ return ${fnExpr}; }
    function rev(x){ return ${revExpr}; }
    function run(){
      var x=parseFloat(a.value)||0, y=sw?rev(x):fwd(x);
      b.value=Number(y.toFixed(4));
      big.textContent=Number(y.toFixed(3))+' '+(sw?${JSON.stringify(fromLbl)}:${JSON.stringify(toLbl)});
    }
    document.getElementById('oc-swap').addEventListener('click',function(){ sw=!sw; la.textContent=sw?${JSON.stringify(toLbl)}:${JSON.stringify(fromLbl)}; lb.textContent=sw?${JSON.stringify(fromLbl)}:${JSON.stringify(toLbl)}; run(); });
    a.addEventListener('input',run); run();
  })();`;
  CONV3_TOOLS[id] = { renderWorkspace, script };
  CONV3_META.push([id, name, 'converters', desc]);
}

// Helper to create forward + reverse converter pairs cleanly
function addBiPair(idA, lblA, idB, lblB, factor, catDesc, note) {
  addLinearConv3(`${idA}-to-${idB}`, lblA, lblB, factor,
    `Convert ${lblA} to ${lblB} instantly with reverse swap mode and reference chart. ${catDesc}`, note);
  addLinearConv3(`${idB}-to-${idA}`, lblB, lblA, 1 / factor,
    `Convert ${lblB} to ${lblA} instantly with reverse swap mode and reference chart. ${catDesc}`, note);
}

// 1. Indian Regional Land & State Bigha Converters (36 tools)
addBiPair('gujarat-bigha', 'Gujarat Bigha (17,424 sqft)', 'sq-feet', 'Square Feet (ft²)', 17424, 'Gujarat standard 16-Guntha Bigha.', 'In Saurashtra/North Gujarat, 1 Bigha = 16 Guntha = 17,424 sq ft.');
addBiPair('gujarat-bigha', 'Gujarat Bigha (16 Guntha)', 'hectare', 'Hectare (ha)', 0.161874, 'Gujarat land conversion.', '1 Gujarat Bigha = 0.40 Acre = 0.16187 Hectare.');
addBiPair('rajasthan-pucca-bigha', 'Rajasthan Pucca Bigha', 'acre-land', 'Acre', 0.625, 'Rajasthan/UP Pucca Bigha (27,225 sq ft).', '1 Pucca Bigha = 5/8 Acre = 27,225 sq ft.');
addBiPair('kaccha-bigha', 'Kaccha Bigha (UP/Bihar/MP)', 'sqft-area', 'Square Feet (ft²)', 9075, 'Kaccha Bigha = 1/3 Pucca Bigha.', '1 Kaccha Bigha = 9,075 sq ft (~0.208 Acre).');
addBiPair('punjab-bigha', 'Punjab / Haryana Bigha', 'kanal-land', 'Kanal', 2.0, 'Punjab/Haryana standard Bigha.', '1 Punjab Bigha = 2 Kanal = 40 Marla = 10,890 sq ft.');
addBiPair('assam-bigha', 'Assam / Bengal Bigha', 'sqft-land', 'Square Feet (ft²)', 14400, 'Assam/West Bengal 20-Katha Bigha.', '1 Assam/WB Bigha = 20 Katha = 14,400 sq ft.');
addBiPair('vaar-gujarat', 'Vaar (Gujarat Sq Yard)', 'sq-ft', 'Square Feet (ft²)', 9.0, 'Gujarat plot unit Vaar.', '1 Vaar = 1 Gaj = 9 Square Feet.');
addBiPair('vaar-area', 'Vaar (Gujarat)', 'sq-meter', 'Square Meter (m²)', 0.83612736, 'Gujarat plot Vaar to Meter.', '1 Vaar = 0.8361 m².');
addBiPair('gaj-land', 'Gaj (North India)', 'sq-feet-plot', 'Square Feet (ft²)', 9.0, 'North India plot size Gaj.', '100 Gaj plot = 900 Sq Ft.');
addBiPair('killa-punjab', 'Killa / Ghumaon (Punjab)', 'acre-plot', 'Acre', 1.0, 'Punjab Killa agricultural unit.', '1 Killa = 8 Kanal = 1 Acre.');
addBiPair('marla-land', 'Marla (North India)', 'gaj-plot', 'Gaj (Sq Yard)', 30.25, 'Marla to Gaj conversion.', '1 Marla = 272.25 sq ft = 30.25 Gaj.');
addBiPair('cent-south', 'Cent (Kerala / TN / AP)', 'guntha-plot', 'Guntha', 0.4, 'South/West India plot comparison.', '1 Acre = 100 Cent = 40 Guntha.');
addBiPair('hectare-area', 'Hectare (ha)', 'guntha-land', 'Guntha / Gunta', 98.84215, 'Hectare to Maharashtra/Karnataka/Gujarat Guntha.', '1 Hectare = ~98.84 Gunthas.');
addBiPair('dismil-bihar', 'Decimal / Dismil (Bihar/Jharkhand)', 'sqft-dismil', 'Square Feet (ft²)', 435.6, 'Decimal agricultural plot unit.', '100 Decimal = 1 Acre = 43,560 sq ft.');
addBiPair('dhur-bihar', 'Dhur (Bihar / Eastern UP)', 'sqft-dhur', 'Square Feet (ft²)', 68.0625, 'Traditional 20 Dhur = 1 Katha.', '1 Standard Dhur = 68.06 sq ft.');
addBiPair('lecha-assam', 'Lecha (Assam Land Unit)', 'sqft-lecha', 'Square Feet (ft²)', 144.0, 'Assam Lecha land measurement.', '100 Lecha = 1 Assam Bigha = 14,400 sq ft.');
addBiPair('ground-tn', 'Ground (Chennai / Tamil Nadu)', 'cents-tn', 'Cent', 5.51, 'Tamil Nadu residential plot conversion.', '1 Ground = 2,400 sq ft ≈ 5.51 Cents.');
addBiPair('biswansi-up', 'Biswansi (UP Land Unit)', 'sqft-biswansi', 'Square Feet (ft²)', 68.0625, 'UP revenue record unit (20 Biswansi = 1 Biswa).', '20 Biswansi = 1 Biswa = 1,361.25 sq ft.');

// 2. Indian Agri Weight, Mandi & Milk/Fuel Density Converters (26 tools)
addBiPair('mann-40kg', 'Mann / Maund (40 kg Desi Mandi)', 'kg-weight', 'Kilograms (kg)', 40.0, 'Standard Indian 40 kg Mandi Mann.', '1 North India Mann = 40 Kilograms.');
addBiPair('gujarat-mann-20kg', 'Gujarat Mann (20 kg Mandi Unit)', 'kilogram', 'Kilograms (kg)', 20.0, 'Standard Gujarat/Saurashtra APMC 20 kg Mann.', 'In Gujarat APMC mandis, 1 Mann = 20 kg.');
addBiPair('quintal-weight', 'Quintal (100 kg)', 'mann-40kg', 'Mann (40 kg)', 2.5, 'Mandi weight Qtl to Mann.', '1 Quintal = 2.5 Standard Manns (or 5 Gujarat Manns).');
addBiPair('quintal-gujarat', 'Quintal (100 kg)', 'gujarat-mann', 'Gujarat Mann (20 kg)', 5.0, 'Quintal to 20-kg Gujarat Mann.', '1 Quintal = 5 Gujarat Manns.');
addBiPair('kg-grocery', 'Kilogram (kg)', 'pao-250g', 'Pao (250g)', 4.0, 'Traditional Indian grocery Pao unit.', '1 kg = 4 Pao; 1 Pao = 250 grams.');
addBiPair('seer-weight', 'Seer (Old Indian 0.933 kg)', 'kilograms-mass', 'Kilograms (kg)', 0.9331, 'Traditional Seer weight unit.', '40 Seers = 1 Imperial Maund (37.324 kg).');
addBiPair('ratti-gem', 'Ratti (Indian Gold/Gem)', 'milligrams-gem', 'Milligrams (mg)', 182.0, 'Traditional Sunari Ratti.', 'Standard Pucka Ratti ≈ 182 mg (1 Tola = 64/96 Ratti variants).');
addBiPair('bigha-up-kg-seed', 'Pounds per Acre', 'kg-per-hectare', 'kg per Hectare', 1.12085, 'Fertilizer & seed application rate.', 'Multiply lb/acre by 1.12085 to get kg/hectare.');
addBiPair('liters-milk', 'Liters of Milk (Whole)', 'kg-milk', 'Kilograms of Milk', 1.03, 'Dairy collection milk density (1.03 kg/L).', 'Whole milk specific gravity averages 1.030 g/ml.');
addBiPair('liters-diesel', 'Liters of Tractor Diesel', 'kg-diesel', 'Kilograms Diesel', 0.835, 'Diesel weight by specific gravity (~0.835).', '1 Liter HSD diesel weighs ~835 grams.');
addBiPair('liters-petrol', 'Liters of Petrol', 'kg-petrol', 'Kilograms Petrol', 0.74, 'Petrol fuel weight (~0.74 kg/L).', 'Lighter than water (~740 grams per liter).');
addBiPair('liters-mustard-oil', 'Liters of Edible Oil', 'kg-oil', 'Kilograms Oil', 0.915, 'Mustard/Groundnut/Soybean oil density.', '1 Liter cooking oil weighs ~910-920 grams.');
addBiPair('tola-gold', 'Tola (11.664g Gold)', 'troy-ounce', 'Troy Ounce (ozt)', 0.375, 'Bullion weight Tola to Troy Oz.', '1 Troy Ounce (31.1035g) = 2.667 Tolas.');

// 3. Irrigation Flow, Pump Head & Water Pressure Converters (28 tools)
addBiPair('lpm-flow', 'Liters per Minute (LPM)', 'gpm-us', 'US Gallons/Min (GPM)', 0.264172, 'Drip & pump flow conversion.', '1 US GPM = 3.7854 LPM.');
addBiPair('lps-flow', 'Liters per Second (LPS)', 'm3-hr', 'Cubic Meters/Hr (m³/h)', 3.6, 'Tubewell & canal pump discharge.', '1 LPS = 3,600 Liters/hour = 3.6 m³/hr.');
addBiPair('cusec-flow', 'Cusec (ft³/sec Dam Flow)', 'lps-water', 'Liters per Second (LPS)', 28.3168, 'Indian canal & dam discharge Cusec.', '1 Cusec = 28.317 Liters per second.');
addBiPair('cumec-flow', 'Cumec (m³/sec River Flow)', 'cusec-canal', 'Cusec (ft³/s)', 35.3147, 'Major dam & river discharge unit.', '1 Cumec = 35.315 Cusecs = 1,000 LPS.');
addBiPair('bar-pressure', 'Bar', 'kg-cm2', 'kg/cm² (Atm Tech)', 1.01972, 'Tractor tire & hydraulic pressure.', '1 Bar ≈ 1.02 kg/cm².');
addBiPair('kgcm2-press', 'kg/cm² Pressure', 'psi-press', 'PSI (lb/in²)', 14.2233, 'Hydraulic & pump pressure.', '1 kg/cm² = 14.22 PSI.');
addBiPair('water-head-meters', 'Water Head (Meters)', 'psi-water', 'Water Pressure (PSI)', 1.4223, 'Borewell vertical pump head to PSI.', '10 meters water column ≈ 14.22 PSI ≈ 1 Bar.');
addBiPair('water-head-feet', 'Water Head (Feet)', 'bar-water', 'Bar Pressure', 0.02989, 'Pump vertical lift Feet to Bar.', '100 feet vertical water head ≈ 3 Bar.');
addBiPair('kpa-press', 'Kilopascals (kPa)', 'inhg-vac', 'Inches Mercury (inHg)', 0.2953, 'Barometer & HVAC vacuum pressure.', '101.325 kPa = 29.92 inHg.');
addBiPair('torr-vac', 'Torr (mmHg)', 'millibar', 'Millibar (mbar / hPa)', 1.33322, 'Weather & vacuum engineering.', '760 Torr = 1013.25 mbar = 1 atm.');
addBiPair('ec-water', 'Water EC (mS/cm / dS/m)', 'tds-ppm', 'Water TDS (ppm NaCl 640)', 640.0, 'Irrigation & drinking water salinity.', 'Standard agri factor: 1 dS/m ≈ 640 ppm TDS (500-700 scale).');
addBiPair('percent-conc', 'Percentage Solution (%)', 'ppm-conc', 'Parts Per Million (ppm)', 10000.0, 'Agronomy & chemistry dilution.', '1% solution = 10,000 ppm (10,000 mg/L).');
addBiPair('mg-per-liter', 'mg/L (Milligram/Liter)', 'grains-gallon', 'Grains/Gallon (Water Hard)', 0.058418, 'Water hardness conversion.', '17.1 mg/L CaCO3 = 1 Grain/US Gallon.');
addBiPair('gpm-flow', 'US Gallons/Min (GPM)', 'm3-per-hr', 'm³/hr (Cubic Meter/Hr)', 0.227125, 'Irrigation pump flow comparison.', '1 m³/hr = 4.403 US GPM.');

// 4. Electrical, Power, Solar, Sound & Optics Converters (32 tools)
addBiPair('kilowatt-elec', 'Kilowatts (kW Real Power)', 'horsepower-mech', 'Horsepower (HP)', 1.34102, 'Electric motor & tractor power rating.', '1 kW = 1.341 Mechanical HP; 1 HP = 0.7457 kW.');
addBiPair('kva-apparent', 'kVA (Generator Apparent)', 'kw-08pf', 'kW (@ 0.8 Power Factor)', 0.8, 'DG set & transformer kVA to usable kW.', 'Standard 3-phase alternator factor: kW = kVA × 0.8 PF.');
addBiPair('kilowatt-motor', 'Kilowatts (kW @ 415V 3-Ph)', 'amps-3phase', 'Approx Amps (3-Phase 0.85PF)', 1.637, 'Quick 3-phase motor current estimator.', 'I ≈ kW × 1000 / (1.732 × 415 × 0.85) ≈ 1.64 A/kW.');
addBiPair('wh-energy', 'Watt-Hours (Wh @ 12V)', 'ah-battery', 'Amp-Hours (Ah @ 12V)', 0.0833333, '12V Solar/Inverter battery capacity.', '150 Ah × 12V = 1,800 Wh = 1.8 Units.');
addBiPair('mah-37v', 'mAh Powerbank (@ 3.7V)', 'wh-powerbank', 'Watt-Hours (Wh)', 0.0037, 'Check airline 100 Wh limit for phone powerbanks.', '20,000 mAh @ 3.7V = 74 Wh (Safe <100 Wh limit).');
addBiPair('joules-energy', 'Joules (J)', 'watthours', 'Watt-Hours (Wh)', 0.00027778, 'Energy unit conversion.', '1 Wh = 3,600 Joules.');
addBiPair('kcal-food', 'Kilocalories (kcal Food Cal)', 'kilojoules', 'Kilojoules (kJ)', 4.184, 'Nutrition label kJ <-> kcal.', '1 Food Calorie (kcal) = 4.184 kJ.');
addBiPair('kwh-elec', 'Kilowatt-Hours (kWh / Units)', 'megajoules', 'Megajoules (MJ)', 3.6, 'Electricity & thermodynamic energy.', '1 kWh = 3.6 MJ.');
addBiPair('tesla-mag', 'Tesla (T Magnetic Flux)', 'gauss-mag', 'Gauss (G)', 10000.0, 'Physics electromagnetism.', '1 Tesla = 10,000 Gauss.');
addBiPair('weber-flux', 'Weber (Wb)', 'maxwell', 'Maxwell (Mx)', 100000000.0, 'Magnetic flux CGS conversion.', '1 Weber = 10^8 Maxwell.');
addBiPair('ohms-res', 'Ohms (Ω)', 'kiloohms-res', 'Kiloohms (kΩ)', 0.001, 'Electronics resistor value.', '1 kΩ = 1,000 Ω.');
addBiPair('microfarad', 'Microfarad (µF)', 'nanofarad', 'Nanofarad (nF)', 1000.0, 'Electronics capacitor code.', '1 µF = 1,000 nF = 1,000,000 pF.');
addBiPair('nanofarad', 'Nanofarad (nF)', 'picofarad', 'Picofarad (pF)', 1000.0, 'RF/SMD capacitor marking.', 'Code 104 = 100 nF = 0.1 µF.');
addBiPair('lux-light', 'Lux (lm/m²)', 'footcandle', 'Foot-Candles (fc)', 0.092903, 'Greenhouse & studio lighting.', '1 Foot-Candle = 10.764 Lux.');
addBiPair('lumens-led', 'Lumens (LED Brightness)', 'approx-led-watts', 'Approx LED Watts (~95 lm/W)', 0.010526, 'Estimate LED bulb wattage from Lumens.', '900 Lumens ≈ 9-10W modern LED bulb.');
addBiPair('mhz-freq', 'Megahertz (MHz)', 'ghz-freq', 'Gigahertz (GHz)', 0.001, 'CPU clock & WiFi band conversion.', '2,400 MHz = 2.4 GHz.');

// 5. Web Typography, CSS, Print DPI & Video Resolution Converters (26 tools)
addBiPair('css-px', 'Pixels (px @ 16px root)', 'css-rem', 'REM (Root em)', 0.0625, 'Responsive CSS font & spacing.', '16 px = 1 rem (default browser base).');
addBiPair('css-px-pt', 'Pixels (px Web 96 DPI)', 'print-pt', 'Points (pt Print)', 0.75, 'Web vs Word/Figma typography.', '16 px = 12 pt; 1 pt = 1.333 px.');
addBiPair('pixels-300dpi', 'Pixels (@ 300 DPI Print)', 'inches-print', 'Inches (Print Width)', 0.00333333, 'Photo printing pixel-to-inch guide.', '1,800 px at 300 DPI prints crisply at 6 Inches.');
addBiPair('pixels-300cm', 'Pixels (@ 300 DPI Print)', 'cm-print', 'Centimeters (cm)', 0.00846667, 'Passport photo pixel dimensions @ 300 DPI.', '3.5 × 4.5 cm Passport = 413 × 531 px @ 300 DPI.');
addBiPair('pixels-96screen', 'Pixels (Screen 96 DPI)', 'cm-screen', 'Centimeters (cm)', 0.0264583, 'CSS absolute pixel-to-cm relation.', '96 px = 2.54 cm = 1 inch.');
addBiPair('vh-1080p', 'Viewport Height (vh @ 1080p)', 'px-1080h', 'Pixels Height (1080p)', 10.8, '1080p Full-HD screen CSS vh check.', '50 vh on a 1080px screen = 540 px.');
addBiPair('vw-1440w', 'Viewport Width (vw @ 1440px)', 'px-1440w', 'Pixels Width (Desktop)', 14.4, 'Desktop 1440px CSS vw width check.', '50 vw on 1440px screen = 720 px.');
addBiPair('frame-rate-24', 'Seconds (@ 24 fps Cinema)', 'frames-24', 'Video Frames (24p)', 24.0, 'Cinema editing timeline frames.', '10 seconds at 24 fps = 240 frames.');
addBiPair('frame-rate-30', 'Seconds (@ 30 fps Video)', 'frames-30', 'Video Frames (30p)', 30.0, 'Standard mobile/YouTube 30fps frames.', '10 seconds at 30 fps = 300 frames.');
addBiPair('frame-rate-60', 'Seconds (@ 60 fps Gaming)', 'frames-60', 'Video Frames (60p)', 60.0, 'Smooth 60fps Reels/Gaming timeline.', '10 seconds at 60 fps = 600 frames.');
addBiPair('bitrate-kbps', 'Video Bitrate (kbps)', 'mb-per-min', 'Approx File Size (MB/min)', 0.0075, 'Estimate MP4 recording size per minute.', '5,000 kbps ≈ 37.5 MB per minute.');
addBiPair('audio-320kbps', 'Minutes (MP3 @ 320 kbps)', 'mb-mp3', 'File Size (MB)', 2.4, 'Estimate high-quality MP3 audio size.', '320 kbps = 40 KB/sec = 2.4 MB/minute.');
addBiPair('camera-mp', 'Megapixels (MP 4:3 RAW)', 'raw-mb', 'Approx Uncompressed MB (~3B)', 3.0, 'Estimate 24-bit RGB image memory buffer.', '12 MP RGB uncompressed ≈ 36 MB RAM.');

// 6. Mechanical Torque, Speed, Radiation, Angle, Time & Force Converters (40 tools)
addBiPair('newton-meter', 'Newton-Meters (Nm Torque)', 'ft-lbs-torque', 'Foot-Pounds (lb-ft)', 0.737562, 'Automotive & tractor bolt torque.', '100 Nm = 73.76 lb-ft.');
addBiPair('kg-meter', 'kg-cm Torque', 'newton-meters', 'Newton-Meters (Nm)', 0.0980665, 'Servo motor torque conversion.', '10 kg-cm ≈ 0.98 Nm.');
addBiPair('rpm-rot', 'RPM (Revolutions/Min)', 'rad-per-sec', 'Radians/Sec (rad/s)', 0.104719755, 'Shaft/PTO angular velocity.', '540 Tractor PTO RPM ≈ 56.55 rad/s.');
addBiPair('knots-speed', 'Knots (Marine/Aviation)', 'kmh-speed', 'KM/Hour (km/h)', 1.852, 'Nautical & wind speed.', '1 Knot = 1 Nautical Mile/hr = 1.852 km/h.');
addBiPair('knots-wind', 'Knots', 'mph-wind', 'Miles/Hour (mph)', 1.15078, 'Aviation & weather wind speed.', '1 Knot ≈ 1.151 mph.');
addBiPair('mach-sea', 'Mach (Sea Level 20°C)', 'kmh-mach', 'KM/Hour (km/h)', 1234.8, 'Supersonic speed vs sound.', 'Mach 1 ≈ 1,234.8 km/h at sea level.');
addBiPair('fps-ballistic', 'Feet per Second (ft/s)', 'kmh-velocity', 'KM/Hour (km/h)', 1.09728, 'Ballistics & flow velocity.', '100 ft/s ≈ 109.7 km/h.');
addBiPair('mps-accel', 'Meters/Sec (m/s)', 'mph-vel', 'Miles/Hour (mph)', 2.23694, 'Physics velocity conversion.', '10 m/s = 22.37 mph.');
addBiPair('newton-force', 'Newtons (N)', 'kgf-force', 'Kilogram-Force (kgf)', 0.101972, 'Engineering load force.', '9.807 N = 1 kgf.');
addBiPair('pound-force', 'Pound-Force (lbf)', 'newtons-force', 'Newtons (N)', 4.44822, 'Imperial to SI force.', '1 lbf = 4.448 Newtons.');
addBiPair('degrees-ang', 'Degrees (°)', 'gradians-ang', 'Gradians (gon)', 1.111111, 'Surveying total-station angles.', '90° = 100 Gradians.');
addBiPair('arcmin-ang', 'Arcminutes (\')', 'degrees-arc', 'Degrees (°)', 0.0166667, 'Astronomy & GPS coordinates.', '60 Arcminutes = 1 Degree.');
addBiPair('arcsec-ang', 'Arcseconds (")', 'arcmin-sec', 'Arcminutes (\')', 0.0166667, 'Telescope & GIS coordinate precision.', '60 Arcseconds = 1 Arcminute.');
addBiPair('becquerel', 'Megabecquerel (MBq)', 'millicurie', 'Millicurie (mCi)', 0.027027, 'Nuclear medicine activity.', '1 mCi = 37 MBq.');
addBiPair('sievert-rad', 'Millisievert (mSv)', 'rem-rad', 'Millirem (mrem)', 100.0, 'Radiation dose safety limits.', '1 mSv = 100 mrem.');
addBiPair('centipoise', 'Centipoise (cP Viscosity)', 'pas-visc', 'Pascal-Seconds (Pa·s)', 0.001, 'Engine & tractor gear oil viscosity.', 'Water at 20°C ≈ 1 cP = 0.001 Pa·s.');
addBiPair('density-kgm3', 'kg/m³ (Density)', 'g-cm3-dens', 'g/cm³ (Specific Gravity)', 0.001, 'Material density conversion.', 'Water = 1,000 kg/m³ = 1.0 g/cm³; Steel ≈ 7.85 g/cm³.');
addBiPair('gallon-uk-us', 'UK Imperial Gallons', 'us-gallons-fluid', 'US Liquid Gallons', 1.20095, 'UK vs US fuel economy conversion.', '1 UK Gallon = 4.546 L vs 1 US Gallon = 3.785 L.');
addBiPair('tbsp-uk', 'Australian Tbsp (20 ml)', 'ml-aus', 'Milliliters (ml)', 20.0, 'Australian recipe tablespoon vs 15ml US.', 'Note: Australian tablespoon is 20 ml vs 15 ml US/India.');
addBiPair('carat-pct', 'Gold Karat (e.g. 22K)', 'gold-purity-pct', 'Gold Purity (%)', 4.166667, '24K = 100%, 22K = 91.67%, 18K = 75%.', 'Divide Karat by 24 × 100 for purity %.');

// 7. Offset Temperature & Fuel Mileage Reciprocal Converters
addOffsetConv3('rankine-to-kelvin', 'Rankine (°R) to Kelvin (K) Converter', 'Rankine (°R)', 'Kelvin (K)', 'x * 5/9', 'x * 1.8', 'K = °R × 5/9', 'Convert thermodynamic Rankine (°R) directly to Kelvin (K).');
addOffsetConv3('delisle-to-celsius', 'Delisle (°De) to Celsius (°C) Converter', 'Delisle (°De)', 'Celsius (°C)', '100 - (x * 2 / 3)', '(100 - x) * 1.5', '°C = 100 - (°De × 2/3)', 'Convert historical Delisle (°De) temperature scale to Celsius (°C).');
addOffsetConv3('mpg-us-to-kml', 'MPG (US) to KM/Liter Fuel Mileage', 'Miles per Gallon (MPG US)', 'Kilometers per Liter (km/L)', 'x * 0.425144', 'x / 0.425144', '1 US MPG = 0.42514 km/L', 'Convert US car MPG ratings into Indian km/Liter fuel economy.');
addOffsetConv3('l100km-to-mpg-us', 'L/100km to US MPG Fuel Economy', 'Liters per 100 km', 'Miles per Gallon (MPG US)', 'x > 0 ? 235.2145 / x : 0', 'x > 0 ? 235.2145 / x : 0', 'MPG = 235.215 / (L/100km)', 'Convert European Liters/100km fuel consumption to US MPG.');
addOffsetConv3('cm-to-feet-inches-split', 'Centimeters to Feet + Inches (Human Height)', 'Height (cm)', 'Total Inches', 'x / 2.54', 'x * 2.54', '1 ft = 30.48 cm | 1 in = 2.54 cm', 'Convert cm body height into Feet & Inches accurately.');

// 8. Currency/Numbering Scale & Indian Crore/Lakh/Million Converters (18 tools)
addBiPair('million-num', 'Million (10^6)', 'lakh-india', 'Lakh (10^5)', 10.0, 'International Million to Indian Lakh.', '1 Million = 10 Lakhs.');
addBiPair('trillion-num', 'Trillion (10^12)', 'crore-india', 'Crore (10^7)', 100000.0, 'US Trillion to Indian Crore.', '1 Trillion = 1,00,000 Crores.');
addBiPair('arab-india', 'Arab (10^9)', 'crore-num', 'Crore (10^7)', 100.0, 'Indian numbering Arab to Crore.', '1 Arab = 100 Crores = 1 Billion.');
addBiPair('kharab-india', 'Kharab (10^11)', 'crore-scale', 'Crore (10^7)', 10000.0, 'Indian numbering Kharab to Crore.', '1 Kharab = 10,000 Crores.');
addBiPair('gross-dozen', 'Gross (144 pcs)', 'dozen-count', 'Dozen (12 pcs)', 12.0, 'Wholesale trade packaging units.', '1 Gross = 12 Dozen = 144 Items.');
addBiPair('ream-paper', 'Paper Ream (500 Sheets)', 'quire-paper', 'Quire (25 Sheets)', 20.0, 'Printing paper stock count.', '1 Standard Ream = 500 Sheets = 20 Quires.');
addBiPair('bale-cotton', 'Indian Cotton Bale (170 kg)', 'kg-cotton', 'Kilograms (kg)', 170.0, 'Indian cotton trade weight unit.', '1 Indian Cotton Bale = 170 kg lint cotton.');
addBiPair('bag-cement-india', 'Cement Bag (50 kg India)', 'cubic-feet-cem', 'Dry Cement Volume (CFT)', 1.226, 'Civil engineering cement bag volume.', '1 Standard 50 kg bag = 0.0347 m³ = 1.226 CFT.');
addBiPair('brass-sand', 'Brass (100 CFT Construction)', 'cubic-meters-sand', 'Cubic Meters (m³)', 2.83168, 'Construction sand/aggregate truckload.', '1 Brass = 100 Cubic Feet = 2.832 m³.');

// 9. Extra Scientific & Daily Metric Pairs to reach ~240 converters
addBiPair('years-time', 'Years (365.25 Days)', 'days-time', 'Days', 365.25, 'Calendar & astronomy day count.', 'Accounts for leap-year 365.25 day solar average.');
addBiPair('hours-work', 'Work Weeks (40-hr)', 'hours-annual', 'Total Hours', 40.0, 'Payroll work-week hours.', 'Full-time year (52 weeks) = 2,080 hours.');
addBiPair('millimeters-rain', 'Millimeters Rainfall (mm)', 'inches-rain', 'Inches Rainfall', 0.0393701, 'Monsoon weather precipitation.', '25.4 mm rainfall = 1 inch rain.');
addBiPair('meters-depth', 'Fathoms (Nautical Depth)', 'yards-depth', 'Yards', 2.0, 'Marine depth measurement.', '1 Fathom = 6 Feet = 2 Yards = 1.8288 m.');
addBiPair('acres-survey', 'US Survey Square Miles', 'hectares-big', 'Hectares (ha)', 258.9988, 'Large geographic land areas.', '1 Square Mile = 640 Acres ≈ 259 Hectares.');
addBiPair('liters-gas', 'Cubic Meters Natural Gas', 'cubic-feet-gas', 'Cubic Feet (SCF)', 35.3147, 'CNG / PNG gas metering conversion.', '1 m³ PNG gas = 35.315 Standard Cubic Feet.');
addBiPair('barrels-water', 'US Dry Bushels (Grain)', 'liters-grain', 'Liters', 35.2391, 'Global grain trade Bushel to Liters.', '1 Bushel wheat ≈ 27.2 kg; corn ≈ 25.4 kg.');
addBiPair('tb-storage', 'Terabytes (TB)', 'mb-storage', 'Megabytes (MB)', 1000000.0, 'Storage capacity decimal SI scale.', '1 Decimal TB = 1,000 GB = 1,000,000 MB.');
addBiPair('gbps-net', 'Gigabits/sec (Gbps)', 'mbps-net', 'Megabits/sec (Mbps)', 1000.0, 'Fiber broadband speed.', '1 Gbps fiber = 1,000 Mbps = 125 MB/sec max.');
addBiPair('pica-typo', 'Pica (Typography)', 'points-typo', 'Points (pt)', 12.0, 'Desktop publishing grid unit.', '1 Pica = 12 Points = 1/6 Inch.');
addBiPair('diopter-lens', 'Meters Focal Length', 'millimeters-lens', 'Millimeters (mm)', 1000.0, 'Camera & optical lens focal units.', '50 mm lens = 0.05 meters.');
addBiPair('hertz-wave', 'Kilohertz (kHz)', 'hertz-cycles', 'Hertz (Hz)', 1000.0, 'Audio & ultrasonic frequency.', 'Human hearing spans 20 Hz to 20 kHz.');
addBiPair('coulomb-chg', 'Amp-Hours (Ah)', 'coulombs-elec', 'Coulombs (C)', 3600.0, 'Battery electric charge SI conversion.', '1 Ah = 3,600 Coulombs.');
addBiPair('gauss-si', 'Millitesla (mT)', 'gauss-unit', 'Gauss (G)', 10.0, 'Magnet strength conversion.', '1 mT = 10 Gauss.');
addBiPair('kilopascal-bar', 'Megapascals (MPa Concrete)', 'psi-concrete', 'PSI Strength', 145.038, 'M20/M25/M30 concrete compressive strength.', 'M25 concrete = 25 MPa ≈ 3,626 PSI.');
addBiPair('newton-mm2', 'N/mm² Stress', 'mpa-stress', 'Megapascals (MPa)', 1.0, 'Structural steel yield strength.', '1 N/mm² equals exactly 1 MPa.');
addBiPair('sqft-ac', 'Sq Feet (Room Size)', 'ac-ton-approx', 'Est. AC Tons (~150 sqft/T)', 0.006667, 'Quick residential AC sizing shortcut.', 'Rule of thumb: 150 sq ft needs ~1.0 Ton AC.');
addBiPair('bigha-solar-mw', 'Acres of Land (Solar Farm)', 'solar-mw-dc', 'Est. Utility Solar (MWp)', 0.25, 'Solar park land footprint estimate.', '~4 Acres of flat land supports ~1 MW solar plant.');
addBiPair('kw-solar-units', 'Solar Rooftop Size (kW)', 'daily-kwh-gen', 'Avg Daily Units (kWh)', 4.2, 'Indian solar rooftop generation guide.', '1 kW solar panel averages ~4.0-4.5 Units/day across India.');
addBiPair('units-co2', 'Grid Electricity (kWh)', 'co2-kg-india', 'Approx CO₂ Emissions (kg)', 0.82, 'CEA India grid carbon footprint.', 'Saving 1,000 kWh offsets ~820 kg CO₂.');
addBiPair('petrol-co2', 'Petrol Burned (Liters)', 'co2-kg-petrol', 'CO₂ Emitted (kg)', 2.31, 'Vehicle carbon footprint converter.', 'Burning 1 Liter petrol emits ~2.31 kg CO₂.');
addBiPair('diesel-co2', 'Diesel Burned (Liters)', 'co2-kg-diesel', 'CO₂ Emitted (kg)', 2.68, 'Tractor/truck diesel carbon footprint.', 'Burning 1 Liter diesel emits ~2.68 kg CO₂.');

Object.defineProperty(CONV3_TOOLS, '__meta', {
  value: CONV3_META,
  enumerable: false
});

module.exports = CONV3_TOOLS;
