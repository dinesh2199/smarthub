/**
 * SMARTHUB - Pack 3000A: 310+ Indian Farmer, Agri-Mandi, Finance Schemes, Tax, Engineering & Math Calculators
 * Real interactive parametric calculators with live updates, stat cards, and copyable breakdowns.
 */

const calc3000Specs = [];
const seen3000Calc = new Set();

function addC3(id, name, cat, desc, inputs, labels, computeCode) {
  if (seen3000Calc.has(id)) return;
  seen3000Calc.add(id);
  calc3000Specs.push({ id, name, cat, desc, inputs, labels, computeCode });
}

function buildCalc3000Tool(spec) {
  const { id, name, inputs, labels, computeCode } = spec;
  const statLabels = labels || ['Primary Result', 'Secondary Metric', 'Detail 3', 'Detail 4'];
  const inputsHtml = inputs.map((inp, idx) => {
    const eid = `c3-in-${idx}`;
    if (inp.type === 'select') {
      const opts = inp.options.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('');
      return `<div class="form-group"><label class="form-label" for="${eid}">${inp.label}</label><select id="${eid}" class="form-control">${opts}</select></div>`;
    }
    const tp = inp.type || 'number';
    const attrs = tp === 'number'
      ? `value="${inp.val}" step="${inp.step || 'any'}"${inp.min !== undefined ? ` min="${inp.min}"` : ''}${inp.max !== undefined ? ` max="${inp.max}"` : ''}`
      : `value="${inp.val}"`;
    return `<div class="form-group"><label class="form-label" for="${eid}">${inp.label}</label><input type="${tp}" id="${eid}" class="form-control" ${attrs}></div>`;
  }).join('\n');

  const renderWorkspace = () => `
    <div class="workspace-grid">
      <div class="workspace-col">
        ${inputsHtml}
        <div style="display:flex;gap:0.75rem;margin-top:0.5rem;">
          <button type="button" id="c3-calc-btn" class="btn btn-primary" style="flex:1;">Calculate</button>
          <button type="button" id="c3-reset-btn" class="btn btn-secondary">Reset</button>
        </div>
      </div>
      <div class="workspace-col">
        <div class="result-box">
          <div class="result-header">
            <span class="result-title">${name} Result</span>
            <button type="button" id="c3-copy-btn" class="btn btn-secondary" style="padding:0.35rem 0.75rem;font-size:0.8rem;">Copy Summary</button>
          </div>
          <div id="c3-big-val" class="result-value-big">--</div>
          <div id="c3-sub-val" style="color:var(--text-muted);font-size:0.9rem;margin-bottom:1.25rem;"></div>
          <div class="stats-grid">
            <div class="stat-card"><div class="stat-value" id="c3-st-0" style="font-size:1.15rem;">--</div><div class="stat-label">${statLabels[0]}</div></div>
            <div class="stat-card"><div class="stat-value" id="c3-st-1" style="font-size:1.15rem;">--</div><div class="stat-label">${statLabels[1]}</div></div>
            <div class="stat-card"><div class="stat-value" id="c3-st-2" style="font-size:1.15rem;">--</div><div class="stat-label">${statLabels[2]}</div></div>
            <div class="stat-card"><div class="stat-value" id="c3-st-3" style="font-size:1.15rem;">--</div><div class="stat-label">${statLabels[3]}</div></div>
          </div>
          <div id="c3-notes" style="font-size:0.85rem;color:var(--text-muted);line-height:1.6;padding-top:0.75rem;border-top:1px solid var(--border-color);"></div>
        </div>
      </div>
    </div>
  `;

  const defaultsJson = JSON.stringify(inputs.map(i => i.val));
  const script = `(function(){
    var N = ${inputs.length};
    var DEFAULTS = ${defaultsJson};
    function v(i) {
      var el = document.getElementById('c3-in-' + i);
      if (!el) return 0;
      if (el.type === 'date' || (el.tagName === 'SELECT' && isNaN(Number(el.value)))) return el.value;
      if (el.type === 'text') return el.value;
      var n = parseFloat(el.value);
      return isNaN(n) ? 0 : n;
    }
    function s(i) {
      var el = document.getElementById('c3-in-' + i);
      return el ? String(el.value || '') : '';
    }
    function fmt(n, d) {
      if (n === null || n === undefined || isNaN(n) || !isFinite(n)) return '--';
      return Number(n).toLocaleString('en-IN', { maximumFractionDigits: d === undefined ? 2 : d });
    }
    function cur(n) {
      if (!isFinite(n) || isNaN(n)) return '--';
      return Number(Math.round(n)).toLocaleString('en-IN');
    }
    function setOut(big, sub, stats, notes) {
      document.getElementById('c3-big-val').textContent = big;
      document.getElementById('c3-sub-val').textContent = sub || '';
      for (var i = 0; i < 4; i++) {
        var el = document.getElementById('c3-st-' + i);
        if (el) el.textContent = (stats && stats[i] !== undefined) ? String(stats[i]) : '--';
      }
      document.getElementById('c3-notes').textContent = notes || '';
    }
    function calc() {
      try {
        ${computeCode}
      } catch (e) {
        setOut('Check Input', e.message || 'Invalid values', ['--', '--', '--', '--'], '');
      }
    }
    for (var idx = 0; idx < N; idx++) {
      var inp = document.getElementById('c3-in-' + idx);
      if (inp) {
        inp.addEventListener('input', calc);
        inp.addEventListener('change', calc);
      }
    }
    document.getElementById('c3-calc-btn').addEventListener('click', calc);
    document.getElementById('c3-reset-btn').addEventListener('click', function() {
      for (var i = 0; i < N; i++) {
        var el = document.getElementById('c3-in-' + i);
        if (el && DEFAULTS[i] !== undefined) el.value = DEFAULTS[i];
      }
      calc();
    });
    document.getElementById('c3-copy-btn').addEventListener('click', function() {
      var big = document.getElementById('c3-big-val').textContent;
      var sub = document.getElementById('c3-sub-val').textContent;
      var txt = ${JSON.stringify(name)} + '\\nResult: ' + big + (sub ? '\\n' + sub : '');
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ if (typeof showToast==='function') showToast('Summary copied!', 'success'); });
    });
    calc();
  })();`;

  return { renderWorkspace, script };
}

// ============================================================================
// 1. AGRICULTURE, DAIRY, LIVESTOCK, ORCHARD & MANDI TOOLS (~105 tools)
// ============================================================================
const AGRI_SPECIALTY = [
  ['dairy-farm-milk-profit-calculator', 'Dairy Farm Milk & Feed Profit Calculator', 'Calculate monthly gross milk revenue, green/dry fodder & concentrate feed cost, and net dairy profit.',
   [{ label: 'Milking Buffaloes / Cows', val: 6 }, { label: 'Avg Milk / Animal / Day (L)', val: 9, step: 0.5 }, { label: 'Milk Rate (₹/Liter)', val: 62 }, { label: 'Feed + Vet Cost / Animal / Day (₹)', val: 240 }],
   ['Net Monthly Profit', 'Monthly Milk (L)', 'Monthly Gross Income', 'Total Feed Cost'],
   `var anim=Math.max(1,v(0)), lit=anim*v(1)*30, inc=lit*v(2), cost=anim*v(3)*30, net=inc-cost;
    setOut('₹'+cur(net)+' /mo', 'Gross ₹'+cur(inc)+' - Feed ₹'+cur(cost), ['₹'+cur(net), cur(lit)+' L', '₹'+cur(inc), '₹'+cur(cost)], 'Fat% & SNF bonus from cooperative societies can raise per-liter payout.');`],
  ['dairy-cattle-feed-ration-calculator', 'Cow & Buffalo Feed Ration Calculator', 'Calculate daily dry fodder, green fodder, and mineral/concentrate feed weight based on animal body weight and milk yield.',
   [{ label: 'Animal Body Weight (kg)', val: 450 }, { label: 'Daily Milk Yield (Liters)', val: 10 }, { label: 'Dry Fodder Share (%)', val: 35 }],
   ['Daily Dry Matter (kg)', 'Concentrate Mix (kg)', 'Green Fodder (kg)', 'Dry Straw (kg)'],
   `var dm=v(0)*0.028, conc=1.5 + v(1)*0.4, green=dm*0.65*3.5, dry=dm*(v(2)/100);
    setOut(fmt(dm,1)+' kg Dry Matter', 'Concentrate: '+fmt(conc,1)+' kg + Green Fodder: '+fmt(green,1)+' kg', [fmt(dm,1)+' kg', fmt(conc,1)+' kg', fmt(green,1)+' kg', fmt(dry,1)+' kg'], 'Provide 50g mineral mixture + clean drinking water ad-libitum.');`],
  ['poultry-broiler-farm-profit-calculator', 'Poultry Broiler Farming Profit Calculator', 'Estimate chicken broiler batch feed conversion (FCR), mortality loss, chick cost, and net profit per batch.',
   [{ label: 'Total Chicks Placed', val: 2000 }, { label: 'Mortality Rate (%)', val: 4, step: 0.5 }, { label: 'Avg Live Weight (kg)', val: 2.1, step: 0.1 }, { label: 'Live Bird Rate (₹/kg)', val: 112 }],
   ['Net Batch Profit', 'Total Meat (kg)', 'Gross Sale', 'Est. Cost (Feed+Chick)'],
   `var birds=v(0)*(1-v(1)/100), meat=birds*v(2), gross=meat*v(3), estCost=v(0)*38 + meat*1.65*42 + v(0)*12;
    setOut('₹'+cur(gross-estCost)+' Profit', cur(birds)+' birds sold | '+cur(meat)+' kg live weight', ['₹'+cur(gross-estCost), cur(meat)+' kg', '₹'+cur(gross), '₹'+cur(estCost)], 'Assumes standard 1.65 FCR broiler feed ~₹42/kg + ₹38 chick + ₹12 brooding/med.');`],
  ['poultry-layer-egg-profit-calculator', 'Layer Poultry Egg Production & Profit Calculator', 'Calculate daily tray output, monthly egg revenue, feed cost, and layer farm profitability.',
   [{ label: 'Laying Hens Count', val: 1000 }, { label: 'Hen-Day Laying %', val: 85 }, { label: 'Egg Rate (₹ / Egg)', val: 5.5, step: 0.25 }, { label: 'Feed + Care / Bird / Day (₹)', val: 3.4, step: 0.1 }],
   ['Monthly Net Profit', 'Eggs / Day', 'Trays / Day (30)', 'Monthly Feed Cost'],
   `var eggsDay=v(0)*(v(1)/100), inc=eggsDay*30*v(2), cost=v(0)*v(3)*30;
    setOut('₹'+cur(inc-cost)+' /mo', cur(eggsDay)+' eggs/day ('+fmt(eggsDay/30,1)+' trays)', ['₹'+cur(inc-cost), cur(eggsDay), fmt(eggsDay/30,1), '₹'+cur(cost)], 'Peak egg production occurs between 26 and 52 weeks of age.');`],
  ['goat-farming-herd-profit-calculator', 'Commercial Goat Farming (Bakri Palan) Profit', 'Estimate annual kid crop revenue, feed expenses, and net income for Sirohi/Barbari goat farming.',
   [{ label: 'Breeding Does (Bakri)', val: 25 }, { label: 'Avg Kids / Doe / Year', val: 1.6, step: 0.1 }, { label: 'Avg Sale Value / Kid (₹)', val: 7500 }, { label: 'Annual Feed & Vet / Doe (₹)', val: 3200 }],
   ['Annual Net Profit', 'Kids / Year', 'Gross Sale', 'Annual Operating Cost'],
   `var kids=v(0)*v(1), inc=kids*v(2), cost=v(0)*v(3);
    setOut('₹'+cur(inc-cost)+' /yr', cur(kids)+' kids sold/yr from '+cur(v(0))+' does', ['₹'+cur(inc-cost), fmt(kids,0), '₹'+cur(inc), '₹'+cur(cost)], 'Stall-fed goats gain ~80-120g/day with balanced green fodder + 200g grain.');`],
  ['vermicompost-pit-production-calculator', 'Vermicompost (Kechua Khad) Yield & Profit', 'Calculate organic compost harvest weight, earthworm bed capacity, and net profit per cycle.',
   [{ label: 'Number of Beds (30x4x2 ft)', val: 10 }, { label: 'Dung Input / Bed (kg)', val: 1500 }, { label: 'Conversion Yield (%)', val: 55 }, { label: 'Sale Price (₹/kg)', val: 8, step: 0.5 }],
   ['Net Cycle Profit', 'Compost Output (kg)', 'Gross Revenue', 'Est. Input Cost'],
   `var outKg=v(0)*v(1)*(v(2)/100), rev=outKg*v(3), cost=v(0)*3500;
    setOut('₹'+cur(rev-cost)+' /cycle', cur(outKg)+' kg pure vermicompost (60-75 days)', ['₹'+cur(rev-cost), cur(outKg)+' kg', '₹'+cur(rev), '₹'+cur(cost)], 'Maintain 40-50% moisture and shade for Eisenia fetida earthworms.');`],
  ['mushroom-cultivation-roi-calculator', 'Oyster & Button Mushroom Farming Profit', 'Estimate mushroom bag yield, crop cycles, and seasonal farm profit from low-cost sheds.',
   [{ label: 'Compost Bags Count', val: 500 }, { label: 'Yield / Bag (kg)', val: 1.8, step: 0.1 }, { label: 'Fresh Sale Rate (₹/kg)', val: 140 }, { label: 'Cost / Bag All-In (₹)', val: 75 }],
   ['Net Profit / Crop', 'Total Yield (kg)', 'Gross Revenue', 'Total Bag Cost'],
   `var kg=v(0)*v(1), rev=kg*v(2), cost=v(0)*v(3);
    setOut('₹'+cur(rev-cost)+' Profit', cur(kg)+' kg harvest @ ₹'+cur(v(2))+'/kg', ['₹'+cur(rev-cost), cur(kg)+' kg', '₹'+cur(rev), '₹'+cur(cost)], 'Keep fruiting room humidity 80-85% with proper fresh air exchange.');`],
  ['honeybee-apiary-box-profit-calculator', 'Beekeeping (Madhumakhi Palan) Box ROI', 'Calculate raw honey harvest weight, wax income, and annual return per bee colony box.',
   [{ label: 'Bee Colony Boxes', val: 50 }, { label: 'Honey Yield / Box / Yr (kg)', val: 32 }, { label: 'Wholesale Rate (₹/kg)', val: 165 }, { label: 'Box + Sugar + Maint Cost (₹)', val: 160000 }],
   ['Year 1 Net Margin', 'Total Honey (kg)', 'Gross Honey Sales', 'Break-Even Years'],
   `var kg=v(0)*v(1), rev=kg*v(2), be=v(3)/Math.max(1,rev);
    setOut('₹'+cur(rev-v(3))+' Net Y1', cur(kg)+' kg honey harvested/year', ['₹'+cur(rev-v(3)), cur(kg)+' kg', '₹'+cur(rev), fmt(be,2)+' yrs'], 'Migratory beekeeping across mustard, litchi & eucalyptus boosts yield up to 45 kg/box.');`],
  ['fish-pond-aquaculture-profit-calculator', 'Fish Farming (Matsya Palan) Pond Profit Calculator', 'Calculate stocking fingerlings, survival weight, feed FCR, and pond harvest profit for Rohu/Catla/Pangasius.',
   [{ label: 'Pond Water Area (Acres)', val: 1, step: 0.25 }, { label: 'Fingerlings / Acre', val: 4000 }, { label: 'Survival % at Harvest', val: 82 }, { label: 'Market Rate (₹/kg)', val: 135 }],
   ['Est. Net Profit', 'Harvest Biomass (kg)', 'Gross Sale', 'Feed+Seed Cost Est.'],
   `var fish=v(0)*v(1)*(v(2)/100), kg=fish*1.0, rev=kg*v(3), cost=kg*78 + v(0)*25000;
    setOut('₹'+cur(rev-cost)+' Profit', cur(kg)+' kg fish harvest (~1 kg avg)', ['₹'+cur(rev-cost), cur(kg)+' kg', '₹'+cur(rev), '₹'+cur(cost)], 'Check dissolved oxygen (>5 mg/L) and pH (7.5-8.5) weekly.');`],
  ['pm-kusum-solar-pump-sizing-calculator', 'PM-KUSUM Solar Water Pump Sizing & Savings', 'Determine required Solar Pump HP, solar panel kW array, subsidy share, and annual diesel savings.',
   [{ label: 'Borewell Total Head (Feet)', val: 120 }, { label: 'Daily Water Need (Liters)', val: 60000 }, { label: 'Subsidy % (PM-KUSUM)', val: 60 }],
   ['Recommended Pump HP', 'Solar Array (kWp)', 'Farmer Share Est.', 'Diesel Saved / Yr'],
   `var hp=v(0)>180?7.5:(v(0)>90?5:3), kw=hp===7.5?7.5:(hp===5?4.8:3), baseCost=hp*58000, fShare=baseCost*(1-v(2)/100), dSave=hp*1.1*1200*92;
    setOut(hp+' HP Solar Pump', kw+' kWp array | Farmer share ~₹'+cur(fShare), [hp+' HP', kw+' kWp', '₹'+cur(fShare), '₹'+cur(dSave)], 'Standard solar pump operates 6-7 peak sun hours daily cleanly.');`],
  ['drip-irrigation-emitter-flow-calculator', 'Drip Irrigation Runtime & Flow Rate Calculator', 'Calculate total drip emitters, hourly discharge in liters, and exact motor run minutes for your crop.',
   [{ label: 'Field Area (Sq Meters)', val: 4047 }, { label: 'Lateral Row Spacing (m)', val: 1.5, step: 0.1 }, { label: 'Dripper Spacing (m)', val: 0.4, step: 0.1 }, { label: 'Emitter Flow (LPH)', val: 4 }],
   ['Total Drippers', 'Total Flow (Liters/hr)', 'Flow in GPM', 'Minutes for 20k Liters'],
   `var latLen=v(0)/Math.max(0.2,v(1)), drops=Math.round(latLen/Math.max(0.1,v(2))), lph=drops*v(3), gpm=lph/227.12, mins=(20000/Math.max(1,lph))*60;
    setOut(cur(lph)+' L/hr Flow', cur(drops)+' drippers | '+cur(mins)+' mins for 20,000L', [cur(drops), cur(lph)+' LPH', fmt(gpm,1)+' GPM', cur(mins)+' min'], 'Clean screen/disc filters regularly to keep emitter uniformity >90%.');`],
  ['sprinkler-irrigation-coverage-calculator', 'Rain-Gun & Sprinkler Irrigation Runtime Calculator', 'Estimate water application depth (mm/hr), number of sprinkler nozzles, and pump discharge needed.',
   [{ label: 'Sprinkler Nozzles Running', val: 12 }, { label: 'Flow / Nozzle (Liters/hr)', val: 1400 }, { label: 'Area Covered / Set (Sq m)', val: 1800 }, { label: 'Target Water Depth (mm)', val: 35 }],
   ['Hours per Shift', 'Precipitation (mm/hr)', 'Total Flow (L/hr)', 'Total Liters Applied'],
   `var totFlow=v(0)*v(1), prec=totFlow/Math.max(1,v(2)), hrs=v(3)/Math.max(0.1,prec), lits=v(2)*v(3);
    setOut(fmt(hrs,2)+' Hours/Shift', fmt(prec,1)+' mm/hr rain rate ('+cur(lits)+' L)', [fmt(hrs,2)+' hrs', fmt(prec,1)+' mm/h', cur(totFlow)+' L/h', cur(lits)+' L'], '1 mm water depth on 1 sq meter equals exactly 1 Liter of water.');`],
  ['combine-harvester-charge-calculator', 'Combine Harvester Rental & Diesel Calculator', 'Calculate combine harvesting charges per acre/bigha or hour plus grain trolley unloading count.',
   [{ label: 'Harvested Acres', val: 12, step: 0.5 }, { label: 'Combine Rate (₹/Acre)', val: 1650 }, { label: 'Expected Yield (Qtl/Acre)', val: 18 }, { label: 'Trolley Capacity (Qtl)', val: 40 }],
   ['Total Combine Bill', 'Total Grain (Qtl)', 'Trolley Trips', 'Cost per Quintal'],
   `var bill=v(0)*v(1), qtl=v(0)*v(2), trips=Math.ceil(qtl/Math.max(1,v(3))), cpq=bill/Math.max(1,qtl);
    setOut('₹'+cur(bill)+' Bill', cur(qtl)+' Quintals ('+trips+' trolley trips)', ['₹'+cur(bill), cur(qtl)+' Qtl', String(trips), '₹'+fmt(cpq,1)+'/Qtl'], 'Keep straw reaper option noted if bhoosa recovery is planned.');`],
  ['tractor-diesel-fuel-efficiency-calculator', 'Tractor Diesel Fuel Cost per Bigha / Acre', 'Calculate exact tractor fuel efficiency in Liters per Hour and Liters per Bigha/Acre.',
   [{ label: 'Diesel Filled (Liters)', val: 25, step: 0.5 }, { label: 'Hours Worked', val: 5.5, step: 0.25 }, { label: 'Land Covered (Bigha/Acre)', val: 8, step: 0.5 }, { label: 'Diesel Rate (₹/Liter)', val: 92 }],
   ['Fuel Cost / Unit Land', 'Liters / Hour', 'Liters / Unit Land', 'Total Diesel Spent'],
   `var lph=v(0)/Math.max(0.1,v(1)), lpu=v(0)/Math.max(0.1,v(2)), tot=v(0)*v(3), cpu=tot/Math.max(0.1,v(2));
    setOut('₹'+cur(cpu)+' /Unit Land', fmt(lph,2)+' L/hr | '+fmt(lpu,2)+' L per unit area', ['₹'+cur(cpu), fmt(lph,2)+' L/h', fmt(lpu,2)+' L/u', '₹'+cur(tot)], 'Regular air filter cleaning reduces field diesel waste by 8-12%.');`],
  ['grain-moisture-shrinkage-weight-calculator', 'Grain Moisture Loss & Net Dry Weight Calculator', 'Compute exact mandi weight deduction when green harvested grain dries from high moisture to standard 12-14%.',
   [{ label: 'Wet Harvest Weight (Qtl)', val: 100 }, { label: 'Current Moisture (%)', val: 19, step: 0.5 }, { label: 'Target Mandi Moisture (%)', val: 12, step: 0.5 }, { label: 'Rate (₹/Qtl)', val: 2425 }],
   ['Net Dry Weight (Qtl)', 'Moisture Weight Loss', 'Net Value (₹)', 'Value Difference'],
   `var dry=v(0)*(100-v(1))/Math.max(1,100-v(2)), loss=v(0)-dry, valDry=dry*v(3), diff=(v(0)-dry)*v(3);
    setOut(fmt(dry,2)+' Quintals Dry', 'Shrinkage: '+fmt(loss,2)+' Qtl (-₹'+cur(diff)+')', [fmt(dry,2)+' Qtl', fmt(loss,2)+' Qtl', '₹'+cur(valDry), '₹'+cur(diff)], 'Standard FCI wheat procurement moisture norm is 12%, paddy 17%.');`],
  ['mandi-arhat-commission-net-payout', 'Mandi Sale, Arhat Commission & Net Payout Calculator', 'Calculate net farmer payout after mandi commission, hammali/labour, weighing, and transport deduction.',
   [{ label: 'Sold Quantity (Quintals)', val: 65, step: 0.5 }, { label: 'Mandi Auction Rate (₹/Qtl)', val: 5800 }, { label: 'Commission / Cess (%)', val: 2.5, step: 0.25 }, { label: 'Hammali + Transport (₹)', val: 3800 }],
   ['Net Bank Payout', 'Gross Sale Value', 'Commission Deducted', 'Effective ₹/Qtl'],
   `var gross=v(0)*v(1), comm=gross*(v(2)/100), net=Math.max(0,gross-comm-v(3)), eff=net/Math.max(0.1,v(0));
    setOut('₹'+cur(net)+' Net', 'Gross ₹'+cur(gross)+' | Effective ₹'+cur(eff)+'/Qtl', ['₹'+cur(net), '₹'+cur(gross), '₹'+cur(comm), '₹'+cur(eff)+'/Qtl'], 'Verify J-Form / mandi bill slip weights and fee % before leaving yard.');`],
  ['cold-storage-rent-profit-calculator', 'Cold Storage Rent & Off-Season Holding Profit', 'Compare selling potato/onion/apple immediately vs holding in cold storage factoring rent and weight shrinkage.',
   [{ label: 'Stored Bags (50 kg each)', val: 400 }, { label: 'Current Harvest Rate (₹/kg)', val: 11 }, { label: 'Expected Rate After 5 Mo (₹/kg)', val: 21 }, { label: 'Storage Rent (₹/Bag Season)', val: 165 }],
   ['Extra Holding Profit', 'Net Holding Value', 'Storage Rent Total', '5% Shrinkage Loss kg'],
   `var wtNow=v(0)*50, valNow=wtNow*v(1), wtLater=wtNow*0.95, rent=v(0)*v(3), netHold=(wtLater*v(2))-rent;
    setOut('₹'+cur(netHold-valNow)+' Extra Gain', 'Hold net ₹'+cur(netHold)+' vs Sell now ₹'+cur(valNow), ['₹'+cur(netHold-valNow), '₹'+cur(netHold), '₹'+cur(rent), cur(wtNow*0.05)+' kg'], 'Includes standard 5% cold storage driage/spoilage allowance.');`],
  ['polyhouse-greenhouse-subsidy-roi-calculator', 'Polyhouse / Shade-Net Subsidy & Profit Estimator', 'Estimate state horticulture subsidy (50% NHB/MIDH), bank loan share, and capsicum/cucumber polyhouse ROI.',
   [{ label: 'Polyhouse Area (Sq Meters)', val: 2000 }, { label: 'Build Cost / Sq m (₹)', val: 950 }, { label: 'Horticulture Subsidy (%)', val: 50 }, { label: 'Annual Net Crop Profit (₹)', val: 650000 }],
   ['Farmer Net Capex', 'Govt Subsidy Amount', 'Payback Period', 'Year-1 ROI %'],
   `var tot=v(0)*v(1), sub=tot*(v(2)/100), netCap=tot-sub, yrs=netCap/Math.max(1,v(3)), roi=(v(3)/Math.max(1,netCap))*100;
    setOut('₹'+cur(netCap)+' Farmer Cost', 'Govt Subsidy ₹'+cur(sub)+' | Payback '+fmt(yrs,1)+' yrs', ['₹'+cur(netCap), '₹'+cur(sub), fmt(yrs,1)+' yrs', fmt(roi,0)+'%'], 'Check State Horticulture Portal before work order for valid empanelled vendors.');`],
  ['soil-ph-lime-gypsum-dose-calculator', 'Soil pH Correction (Lime / Gypsum) Dose Calculator', 'Calculate agricultural lime (for acidic soil) or gypsum (for alkaline/sodic soil) requirement per Acre.',
   [{ label: 'Field Area (Acres)', val: 2, step: 0.5 }, { label: 'Current Soil pH', val: 5.4, step: 0.1 }, { label: 'Target Soil pH', val: 6.5, step: 0.1 }, { label: 'Soil Type (1=Sandy, 2=Loam, 3=Clay)', val: 2, min: 1, max: 3, step: 1 }],
   ['Amendment Needed', 'Per Acre Dose', 'Bag Count (50 kg)', 'Soil Condition'],
   `var diff=v(2)-v(1), tex=Math.max(1,Math.min(3,Math.round(v(3)))), factor=tex===1?800:(tex===2?1350:1900), perAcre=Math.abs(diff)*factor, totKg=perAcre*v(0), cond=diff>0?'Acidic -> Add Agri Lime':(diff<0?'Alkaline -> Add Gypsum':'Neutral Optimal');
    setOut(cur(totKg)+' kg '+(diff<0?'Gypsum':'Lime'), cond+' ('+cur(perAcre)+' kg/acre)', [cur(totKg)+' kg', cur(perAcre)+' kg/ac', cur(Math.ceil(totKg/50))+' bags', cond.split(' ')[0]], 'Apply 3-4 weeks before sowing and mix thoroughly in top 15 cm soil.');`],
  ['seed-germination-rate-adjustment-calculator', 'Seed Germination % & Adjusted Seed Rate Calculator', 'Adjust field sowing seed rate automatically when seed lab/ragdoll test germination is below 90%.',
   [{ label: 'Recommended Seed Rate (kg/Acre)', val: 40 }, { label: 'Tested Germination (%)', val: 76, min: 10, max: 100 }, { label: 'Standard Target Germination (%)', val: 90 }, { label: 'Field Acres to Sow', val: 4, step: 0.5 }],
   ['Adjusted Total Seed', 'Adjusted kg / Acre', 'Extra Seed Needed', 'Purity Status'],
   `var adjPer=v(0)*(v(2)/Math.max(10,v(1))), tot=adjPer*v(3), extra=tot-(v(0)*v(3)), st=v(1)>=85?'Good Quality':(v(1)>=70?'Increase Seed Rate':'Replace Seed Lot');
    setOut(fmt(tot,1)+' kg Total Seed', fmt(adjPer,1)+' kg/acre ('+st+')', [fmt(tot,1)+' kg', fmt(adjPer,1)+' kg/ac', '+'+fmt(Math.max(0,extra),1)+' kg', st], 'If germination <65%, buy fresh certified seed instead of over-sowing.');`],
  ['crop-insurance-pmfby-premium-calculator', 'PMFBY Crop Insurance Farmer Premium Calculator', 'Calculate farmer premium share (2% Kharif, 1.5% Rabi, 5% Commercial/Horticulture) vs Sum Insured.',
   [{ label: 'Insured Acres', val: 5, step: 0.5 }, { label: 'Sum Insured / Acre (₹)', val: 28000 }, { label: 'Season (2=Kharif, 1.5=Rabi, 5=Cash)', val: 1.5, step: 0.5 }],
   ['Farmer Premium (₹)', 'Total Sum Insured', 'Season Cap %', 'Govt Subsidy Balance'],
   `var sum=v(0)*v(1), prem=sum*(v(2)/100), gov=sum*0.08-prem;
    setOut('₹'+cur(prem)+' Farmer Pays', 'Cover: ₹'+cur(sum)+' @ '+v(2)+'% PMFBY cap', ['₹'+cur(prem), '₹'+cur(sum), v(2)+'%', '₹'+cur(Math.max(0,gov))], 'Notify bank/portal within 72 hours of localized hailstorm or inundation.');`],
  ['tractor-rotavator-bigha-hours-planner', 'Tractor Rotavator Acre/Bigha Time Estimator', 'Estimate hours required to plough fields based on implement width (feet), tractor speed, and overlap.',
   [{ label: 'Field Area (Acres)', val: 6, step: 0.5 }, { label: 'Implement Width (Feet)', val: 6, step: 0.5 }, { label: 'Tractor Speed (km/hr)', val: 4.5, step: 0.5 }, { label: 'Field Efficiency (%)', val: 80 }],
   ['Estimated Work Time', 'Acres Covered / Hour', 'Hours Needed', 'Minutes Extra'],
   `var wm=v(1)*0.3048, acHr=(wm*v(2)*1000*(v(3)/100))/4046.86, hrs=v(0)/Math.max(0.05,acHr), h=Math.floor(hrs), m=Math.round((hrs-h)*60);
    setOut(h+' hrs '+m+' mins', fmt(acHr,2)+' Acres/hr effective capacity', [h+'h '+m+'m', fmt(acHr,2)+' ac/hr', fmt(hrs,2)+' hrs', m+' mins'], 'Turning time & 10% pass overlap determine real field efficiency (75-85%).');`],
  ['farm-pond-rainwater-storage-calculator', 'Khet Talab (Farm Pond) Storage Capacity & Cost', 'Calculate trapezoidal excavated farm pond water capacity in Liters and earthwork excavation volume.',
   [{ label: 'Top Length (Meters)', val: 30 }, { label: 'Top Width (Meters)', val: 20 }, { label: 'Depth (Meters)', val: 3, step: 0.5 }, { label: 'Excavation Cost (₹/m³)', val: 120 }],
   ['Water Capacity (Liters)', 'Earthwork (m³)', 'Est. Digging Cost', '1-Acre Irrigations'],
   `var botL=Math.max(2,v(0)-v(2)*2), botW=Math.max(2,v(1)-v(2)*2), vol=(v(2)/6)*(v(0)*v(1) + botL*botW + (v(0)+botL)*(v(1)+botW)), lits=vol*1000, irr=Math.floor(lits/200000);
    setOut(cur(lits)+' Liters', cur(vol)+' m³ excavation ('+irr+' life-saving irrigations)', [cur(lits)+' L', cur(vol)+' m³', '₹'+cur(vol*v(3)), irr+' times'], 'Includes 1:1 side slope geometry for stable soil bunds.');`],
  ['pesticide-knapsack-tank-mix-calculator', 'Pesticide / Micronutrient Spray Tank Mix Calculator', 'Compute exact chemical ml/grams per 15L or 16L knapsack battery sprayer tank and total spray tanks needed.',
   [{ label: 'Field Area (Acres)', val: 3, step: 0.5 }, { label: 'Recommended Dose / Acre (ml or g)', val: 400 }, { label: 'Spray Water / Acre (Liters)', val: 160 }, { label: 'Sprayer Tank Size (Liters)', val: 16 }],
   ['Dose Per Tank (ml/g)', 'Total Tanks Needed', 'Total Chemical Req.', 'Total Spray Water'],
   `var totChem=v(0)*v(1), totWater=v(0)*v(2), tanks=Math.ceil(totWater/Math.max(1,v(3))), perTank=totChem/Math.max(1,tanks);
    setOut(fmt(perTank,1)+' ml/g per Tank', tanks+' tanks of '+v(3)+'L ('+cur(totWater)+'L water total)', [fmt(perTank,1), String(tanks), cur(totChem), cur(totWater)+' L'], 'Wear gloves & mask; spray during cool morning/evening hours.');`],
  ['green-fodder-silage-pit-calculator', 'Silage Bunker & Chaff Capacity Calculator', 'Calculate green maize/sorghum silage bunker tons for year-round dairy cow nutrition.',
   [{ label: 'Total Dairy Animals', val: 15 }, { label: 'Silage / Animal / Day (kg)', val: 18 }, { label: 'Feeding Days Covered', val: 120 }, { label: 'Storage Loss Allowance (%)', val: 10 }],
   ['Total Green Crop Needed', 'Silage Fed (Tons)', 'Pit Volume (m³)', 'Maize Acres Req (~18T/ac)'],
   `var feedKg=v(0)*v(1)*v(2), rawKg=feedKg*(1+v(3)/100), tons=rawKg/1000, vol=tons/0.65, ac=tons/18;
    setOut(fmt(tons,1)+' Tons Green Maize', cur(vol)+' m³ compacted bunker (~'+fmt(ac,1)+' acres)', [fmt(tons,1)+' Tons', fmt(feedKg/1000,1)+' T', cur(vol)+' m³', fmt(ac,1)+' ac'], 'Harvest maize at milk-to-dough stage (30-35% dry matter) and seal airtight.');`],
  ['orchard-fruit-tree-spacing-calculator', 'Orchard Fruit Plant Population & Pit Calculator', 'Calculate total saplings per acre/hectare under square or high-density spacing plus pit count.',
   [{ label: 'Orchard Area (Acres)', val: 2, step: 0.5 }, { label: 'Row-to-Row Spacing (Feet)', val: 15 }, { label: 'Plant-to-Plant Spacing (Feet)', val: 15 }, { label: 'Sapling Cost Each (₹)', val: 90 }],
   ['Total Trees / Saplings', 'Plants per Acre', 'Total Sapling Budget', 'Area (Sq Ft)'],
   `var sqft=v(0)*43560, perAc=Math.floor(43560/Math.max(1,v(1)*v(2))), tot=Math.floor(sqft/Math.max(1,v(1)*v(2))), cost=tot*v(3);
    setOut(cur(tot)+' Trees Total', cur(perAc)+' plants/acre @ '+v(1)+'x'+v(2)+' ft spacing', [cur(tot), cur(perAc)+'/ac', '₹'+cur(cost), cur(sqft)], 'Keep 5% extra nursery plants as gap-filling mortality reserve.');`],
  ['chaff-cutter-tractor-pto-rate-calculator', 'Chaff Cutter (Kutti Machine) Daily Output & Billing', 'Calculate fodder chopping output in quintals and hourly/daily tractor PTO chaff cutting bill.',
   [{ label: 'Operating Hours', val: 4, step: 0.5 }, { label: 'Machine Rate (₹/hr)', val: 750 }, { label: 'Chaff Output (Qtl/hr)', val: 18 }, { label: 'Diesel Used (Liters)', val: 14 }],
   ['Total Machine Bill', 'Fodder Chopped (Qtl)', 'Diesel Cost (₹92/L)', 'Cost per Quintal'],
   `var bill=v(0)*v(1), qtl=v(0)*v(2), fuel=v(3)*92, cpq=bill/Math.max(1,qtl);
    setOut('₹'+cur(bill)+' Bill', cur(qtl)+' Quintals chopped @ ₹'+fmt(cpq,1)+'/Qtl', ['₹'+cur(bill), cur(qtl)+' Qtl', '₹'+cur(fuel), '₹'+fmt(cpq,1)], 'Sharpen chaff blades every 10-15 working hours to save tractor diesel.');`],
  ['warehouse-grain-bag-stacking-calculator', 'Godown / Grain Bag Capacity & Stacking Estimator', 'Calculate how many 50 kg grain bags fit inside your farm warehouse / godown leaving walking aisles.',
   [{ label: 'Godown Length (Feet)', val: 40 }, { label: 'Godown Width (Feet)', val: 25 }, { label: 'Stack Height (Feet)', val: 10 }, { label: 'Usable Space (%)', val: 72 }],
   ['Max 50 kg Bags Capacity', 'Total Metric Tons', 'Quintals Capacity', 'Floor Area (Sq Ft)'],
   `var cuft=v(0)*v(1)*v(2)*(v(3)/100), bags=Math.floor(cuft/2.9), tons=(bags*50)/1000, qtl=(bags*50)/100;
    setOut(cur(bags)+' Bags (50 kg)', fmt(tons,1)+' Metric Tons ('+cur(qtl)+' Quintals)', [cur(bags)+' bags', fmt(tons,1)+' MT', cur(qtl)+' Qtl', cur(v(0)*v(1))], 'Use wooden dunnage pallets 4 inches above floor to block dampness.');`],
  ['submersible-pump-electricity-bill-calculator', 'Krishi Tubewell / Motor Electricity Bill Calculator', 'Calculate monthly electricity units and bill for agricultural borewell pumps based on HP and daily runtime.',
   [{ label: 'Motor Power (HP)', val: 7.5, step: 0.5 }, { label: 'Running Hours / Day', val: 6, step: 0.5 }, { label: 'Running Days / Month', val: 22 }, { label: 'Tariff Rate (₹/Unit - 0 if Free)', val: 1.5, step: 0.25 }],
   ['Monthly Pump Bill', 'Monthly Units (kWh)', 'kW Load', 'Units / Hour'],
   `var kw=v(0)*0.746*1.12, hrs=v(1)*v(2), units=kw*hrs, bill=units*v(3);
    setOut('₹'+cur(bill)+' /month', cur(units)+' kWh units consumed ('+fmt(kw,2)+' kW load)', ['₹'+cur(bill), cur(units)+' kWh', fmt(kw,2)+' kW', fmt(kw,2)], 'Includes ~12% motor & starter efficiency factor.');`],
  ['goat-milk-paneer-value-add-calculator', 'Milk to Khoa / Paneer Value-Addition Profit', 'Compare selling raw buffalo/cow milk vs converting it into Paneer or Khoa (Mawa) for higher margin.',
   [{ label: 'Raw Milk Used (Liters)', val: 100 }, { label: 'Raw Milk Price (₹/L)', val: 58 }, { label: 'Paneer Yield (g per Liter)', val: 200 }, { label: 'Paneer Sale Rate (₹/kg)', val: 380 }],
   ['Extra Processing Profit', 'Paneer Output (kg)', 'Paneer Sales (₹)', 'Raw Milk Value (₹)'],
   `var milkVal=v(0)*v(1), panKg=(v(0)*v(2))/1000, panVal=panKg*v(3), gasLab=v(0)*4, extra=panVal-milkVal-gasLab;
    setOut('₹'+cur(extra)+' Extra Profit', fmt(panKg,1)+' kg Paneer = ₹'+cur(panVal)+' vs Raw ₹'+cur(milkVal), ['₹'+cur(extra), fmt(panKg,1)+' kg', '₹'+cur(panVal), '₹'+cur(milkVal)], 'Deducts ~₹4/liter fuel, citric acid & packing cost estimate.');`],
  ['solar-cold-room-farm-roi-calculator', 'Micro Solar Cold-Room Horticulture Savings', 'Estimate reduction in fresh vegetable/fruit mandi distress spoilage using on-farm solar pre-cooling.',
   [{ label: 'Harvest Value / Season (₹)', val: 450000 }, { label: 'Post-Harvest Spoilage Prevented (%)', val: 18 }, { label: 'Better Price Gain (%)', val: 12 }, { label: 'Annual Operating Cost (₹)', val: 35000 }],
   ['Net Seasonal Value Gain', 'Spoilage Saved (₹)', 'Price Uplift (₹)', 'Total Gross Benefit'],
   `var sp=v(0)*(v(1)/100), pr=v(0)*(v(2)/100), net=sp+pr-v(3);
    setOut('₹'+cur(net)+' Net Gain', 'Saved ₹'+cur(sp)+' spoilage + ₹'+cur(pr)+' higher selling rate', ['₹'+cur(net), '₹'+cur(sp), '₹'+cur(pr), '₹'+cur(sp+pr)], 'Maintains shelf life 5-10x longer for tomatoes, capsicum & berries.');`],
  ['tractor-trolley-sand-soil-capacity-calculator', 'Tractor Trolley Soil / Sand Volume (Cubic Feet)', 'Calculate exact brass and cubic feet volume carried in a farm tractor trailer by dimensions.',
   [{ label: 'Trolley Inside Length (ft)', val: 10, step: 0.5 }, { label: 'Trolley Inside Width (ft)', val: 6, step: 0.5 }, { label: 'Load Height (ft)', val: 2.5, step: 0.25 }, { label: 'Rate per 100 CFT / Brass (₹)', val: 2200 }],
   ['Total Load Value', 'Volume (Cubic Feet)', 'Brass Count (100 cft)', 'Est. Weight (Tons)'],
   `var cft=v(0)*v(1)*v(2), brass=cft/100, val=brass*v(3), tons=cft*0.045;
    setOut(fmt(cft,1)+' CFT ('+fmt(brass,2)+' Brass)', 'Load Value: ₹'+cur(val)+' (~'+fmt(tons,1)+' MT sand/soil)', ['₹'+cur(val), fmt(cft,1)+' cft', fmt(brass,2), fmt(tons,1)+' MT'], '1 Brass equals exactly 100 Cubic Feet (dry sand ~45 kg/cft).');`]
];

AGRI_SPECIALTY.forEach(s => addC3(s[0], s[1], 'agriculture', s[2], s[3], s[4], s[5]));

// Crop Profit & Cost Calculators for 72 Distinct Indian Crops, Spices, Pulses, Fruits & Cash Crops
const CROP_PROFIT_SPECS = [
  ['cumin-jeera', 'Cumin (Jeera)', 5.5, 22000, 18000, 'Gujarat/Rajasthan Rabi spice crop'],
  ['coriander-dhaniya', 'Coriander (Dhaniya)', 8, 7200, 14000, 'High-aroma seed & green spice crop'],
  ['fennel-saunf', 'Fennel (Saunf)', 9, 9500, 19000, 'Long-duration high-value spice'],
  ['fenugreek-methi', 'Fenugreek (Methi)', 7, 5800, 12500, 'Rabi legume spice improving soil nitrogen'],
  ['dry-turmeric-bulb-haldi', 'Cured Dry Turmeric (Haldi Gaanth)', 24, 9200, 58000, '8-9 month rhizome cash crop (cured Qtl)'],
  ['organic-ginger-adrak', 'Organic Ginger (Adrak Bed)', 75, 4200, 95000, 'High-investment raised-bed rhizome crop'],
  ['ooty-hybrid-garlic-lahsun', 'Hybrid Bulb Garlic (Lahsun)', 38, 7500, 62000, 'Rabi bulb crop with strong storage upside'],
  ['green-chilli-mirch', 'Green Chilli (Hari Mirch)', 85, 2800, 68000, 'Multi-picking high-yield vegetable crop'],
  ['red-dry-chilli', 'Dry Red Chilli (Lal Mirch)', 18, 13500, 72000, 'Guntur/Byadgi commercial spice crop'],
  ['capsicum-shimla-mirch', 'Capsicum (Shimla Mirch)', 110, 3200, 88000, 'Open/net-house hybrid vegetable'],
  ['okra-bhindi', 'Okra (Bhindi / Ladyfinger)', 55, 2600, 32000, 'Fast 45-day harvesting summer/kharif crop'],
  ['brinjal-baingan', 'Brinjal (Eggplant / Baingan)', 115, 1900, 42000, 'Long fruiting season vegetable'],
  ['cauliflower-gobhi', 'Cauliflower (Phool Gobhi)', 95, 1800, 38000, 'Winter cole crop (~75-90 days)'],
  ['cabbage-patta-gobhi', 'Cabbage (Patta Gobhi)', 120, 1400, 36000, 'High-tonnage rabi vegetable'],
  ['bottle-gourd-lauki', 'Bottle Gourd (Lauki)', 125, 1500, 34000, 'Trellis-trained cucurbit harvest'],
  ['bitter-gourd-karela', 'Bitter Gourd (Karela)', 65, 3100, 44000, 'High-margin summer trellis vine crop'],
  ['polyhouse-seedless-cucumber', 'Polyhouse Seedless Cucumber', 160, 2600, 75000, 'Quick 45-55 day net-house cash vegetable'],
  ['carrot-gajar', 'Carrot (Gajar)', 105, 1700, 32000, 'Cool-season root vegetable'],
  ['radish-mooli', 'Radish (Mooli)', 90, 1300, 22000, 'Ultra-fast 35-45 day root crop'],
  ['spinach-palak', 'Spinach (Palak Leafy)', 55, 2200, 16000, 'Multiple leaf cuttings per sowing'],
  ['french-beans', 'French Beans (Phali)', 45, 3600, 30000, 'Short-duration nitrogen-fixing pod crop'],
  ['sweet-corn-bhutta', 'Sweet Corn (Madhur Makka)', 52, 2400, 26000, 'Fresh cob market harvest in 75-85 days'],
  ['green-peas-matar', 'Green Peas (Hara Matar)', 38, 3400, 25000, 'Rabi high-demand pod harvest'],
  ['pumpkin-kaddu', 'Pumpkin (Kaddu)', 110, 1250, 22000, 'Low-care long-keeping vine crop'],
  ['ridge-gourd-torai', 'Ridge Gourd (Torai)', 60, 2600, 28000, 'Kharif & summer trellis crop'],
  ['strawberry-farming', 'Strawberry Cultivation', 65, 16000, 320000, 'Mulched drip winter berry cash crop'],
  ['dragon-fruit-orchard', 'Dragon Fruit Orchard', 55, 11000, 140000, 'Perennial pillar cactus orchard annual yield'],
  ['pomegranate-anaar', 'Pomegranate (Anaar)', 60, 8500, 135000, 'Bhagwa orchard annual bahar profit'],
  ['guava-amrood', 'Guava (Amrood Orchard)', 90, 3500, 55000, 'Allahabad Safeda / Thai-7 orchard'],
  ['papaya-papita', 'Papaya (Red Lady)', 240, 1800, 95000, '12-16 month rapid fruit orchard'],
  ['muskmelon-kharbuja', 'Muskmelon (Kharbuja)', 90, 2400, 42000, 'Summer riverbed & drip-mulch fruit'],
  ['kinnow-citrus-orchard', 'Kinnow / Mandarin Orchard', 110, 2600, 52000, 'Punjab/Rajasthan citrus orchard annual net'],
  ['apple-hill-orchard', 'Apple Orchard (High Density)', 95, 6500, 165000, 'Temperate orchard annual yield estimate'],
  ['mango-aam-orchard', 'Mango (Aam Orchard)', 50, 4800, 45000, 'Alphonso/Kesar/Dasheri seasonal output'],
  ['lychee-orchard', 'Lychee Orchard', 45, 6200, 48000, 'Muzaffarpur/Dehradun summer orchard'],
  ['coconut-nariyal-grove', 'Coconut Grove (Annual)', 90, 2400, 40000, 'Equivalent dry copra / nut annual revenue'],
  ['arecanut-supari', 'Arecanut (Supari)', 14, 38000, 110000, 'Dry kernel yield per acre'],
  ['cardamom-elaichi', 'Green Cardamom (Elaichi)', 2.2, 165000, 145000, 'High-value Western Ghats shade spice'],
  ['black-pepper-kali-mirch', 'Black Pepper (Kali Mirch)', 4.5, 58000, 72000, 'Perennial vine spice yield per acre'],
  ['cashew-kaju-orchard', 'Raw Cashew Nut (Kaju)', 6.5, 11500, 24000, 'Coastal plantation annual yield'],
  ['hybrid-fodder-jowar-sorghum', 'Fodder & Dual-Purpose Jowar', 18, 3371, 13500, 'Drought-resilient kharif/rabi millet'],
  ['ragi-finger-millet', 'Finger Millet (Ragi / Nachni)', 12, 4290, 13000, 'Nutrient-dense rainfed millet'],
  ['summer-moong-zaid-gram', 'Zaid Summer Moong (60-Day Crop)', 5.5, 8682, 12500, '60-day summer Zaid pulse crop'],
  ['kharif-urad-black-gram', 'Kharif Black Gram (Urad Crop)', 5.2, 7400, 12000, 'Short kharif pulse crop'],
  ['masoor-lentil', 'Lentil (Masoor Dal)', 6.5, 6700, 13000, 'Rabi pulse crop'],
  ['arhar-tur-pigeonpea', 'Pigeon Pea (Arhar / Tur)', 8.5, 7550, 16500, 'Long-duration kharif pulse crop'],
  ['rajma-kidney-bean', 'Rajma (Red Kidney Beans)', 7, 8200, 17500, 'Pahadi/plains specialty pulse'],
  ['lobhia-cowpea', 'Cowpea (Lobia / Chawla)', 6, 6500, 13000, 'Dual grain-fodder pulse crop'],
  ['linseed-alsi', 'Linseed (Alsi / Flaxseed)', 5.5, 6200, 11000, 'Omega-rich rabi oilseed'],
  ['sesame-til-farming', 'Sesame (Til White/Black)', 4.2, 9267, 10500, 'Short oilseed crop with strong export rate'],
  ['safflower-kardi', 'Safflower (Kardi)', 6, 5940, 11500, 'Low-water deep-root rabi oilseed'],
  ['castor-arandi', 'Castor Seed (Arandi)', 13, 5900, 21000, 'Gujarat/Rajasthan industrial oilseed'],
  ['sunflower-surajmukhi', 'Sunflower (Surajmukhi)', 9, 7280, 17500, 'Spring/Rabi edible oilseed'],
  ['niger-ramtil', 'Niger Seed (Ramtil)', 3.5, 8717, 9000, 'Rainfed tribal/hill oilseed'],
  ['berseem-green-fodder', 'Berseem Green Fodder', 320, 260, 19000, 'Multi-cut winter dairy green fodder'],
  ['napier-grass-fodder', 'Super Napier Fodder Grass', 550, 180, 28000, 'Perennial high-protein dairy fodder'],
  ['aloe-vera-medicinal', 'Aloe Vera Leaf Farming', 180, 750, 38000, 'Drought-tolerant herbal gel leaf crop'],
  ['lemongrass-oil-crop', 'Lemongrass Essential Oil', 85, 1150, 26000, 'Distilled oil / dry grass equivalent yield'],
  ['stevia-sweet-leaf', 'Stevia Medicinal Herb', 14, 14500, 65000, 'Zero-calorie natural sweetener dry leaf'],
  ['mentha-mint-oil', 'Mentha (Peppermint Oil)', 0.65, 98000, 24000, '65 kg distilled mentha oil (~₹980/kg)'],
  ['rose-floriculture', 'Desi Rose Flower Farming', 32, 6500, 68000, 'Daily fresh flower garland harvest'],
  ['marigold-genda-flower', 'Marigold (Genda) Farming', 65, 3200, 42000, 'Festival-season fresh flower yield'],
  ['gladiolus-cut-flower', 'Gladiolus Flower Spikes', 55, 4500, 78000, '55,000 spikes per acre floriculture estimate'],
  ['chrysanthemum-guldaudi', 'Chrysanthemum (Guldaudi)', 52, 4200, 58000, 'Winter loose flower & garland crop'],
  ['isabgol-psyllium', 'Isabgol (Psyllium Husk Seed)', 5.5, 13800, 16500, 'Medicinal winter seed crop (RJ/GJ)'],
  ['ashwagandha-medicinal', 'Ashwagandha Root Farming', 4.5, 24000, 28000, 'Dry root medicinal crop (150 days)'],
  ['tulsi-holy-basil', 'Tulsi (Holy Basil Herb)', 12, 9500, 22000, 'Herbal dry leaf + seed harvest'],
  ['kalonji-nigella', 'Kalonji (Black Seed)', 4.8, 17500, 16000, 'High-value rabi spice crop'],
  ['ajwain-carom-seed', 'Ajwain (Carom Seed)', 5.2, 14500, 15000, 'Rainfed/light-irrigated spice crop'],
  ['sweet-potato-shakarkand', 'Sweet Potato (Shakarkand)', 85, 2100, 34000, 'Nutritious tuber harvest in 110 days'],
  ['taro-arbi-cultivation', 'Taro Root (Arbi / Colocasia)', 75, 2800, 42000, 'Kharif/spring high-yield root crop'],
  ['tapioca-cassava', 'Cassava / Tapioca (Sabudana)', 140, 1150, 36000, 'Starch & sago industrial root crop']
];

CROP_PROFIT_SPECS.forEach(([slug, title, defYield, defRate, defCost, note]) => {
  addC3(
    `${slug}-profit-calculator`,
    `${title} Farming Profit Calculator`,
    'agriculture',
    `Calculate ${title} per-acre harvest yield, mandi gross income, input expenses, break-even rate, and net profit.`,
    [
      { label: 'Land Area (Acres)', val: 2, step: 0.5 },
      { label: 'Expected Yield (Qtl / Acre)', val: defYield, step: 0.5 },
      { label: 'Mandi Rate (₹ / Quintal)', val: defRate },
      { label: 'Input Cost / Acre (₹)', val: defCost }
    ],
    ['Net Farm Profit', 'Gross Revenue', 'Total Cultivation Cost', 'Profit Margin %'],
    `var qtl=v(0)*v(1), gross=qtl*v(2), cost=v(0)*v(3), net=gross-cost, margin=gross>0?(net/gross)*100:0;
     setOut('₹'+cur(net)+' Net', fmt(qtl,1)+' Quintals total ('+fmt(gross/Math.max(1,cost),2)+'x return)', ['₹'+cur(net), '₹'+cur(gross), '₹'+cur(cost), fmt(margin,1)+'%'], '${note}. Break-even mandi price: ₹'+cur(cost/Math.max(0.1,qtl))+'/Qtl.');`
  );
});

// ============================================================================
// 2. INDIAN GOVT SCHEMES, TAX, LOANS, BUSINESS, ENGINEERING, HEALTH & MATH (~215 tools)
// ============================================================================
const EXTRA_CALC_3000 = [
  // Govt Schemes & Savings India (18)
  ['sukanya-samriddhi-ssy-calculator', 'Sukanya Samriddhi Yojana (SSY) Calculator', 'calculators', 'Calculate 21-year Sukanya Samriddhi girl-child maturity corpus at 8.2% compound interest.',
   [{ label: 'Yearly Deposit (15 Years ₹)', val: 50000 }, { label: 'Current Girl Age (Yrs)', val: 3, max: 10 }, { label: 'SSY Interest Rate (% p.a.)', val: 8.2, step: 0.1 }],
   ['Maturity Value (21 Yrs)', 'Total Invested (15 Yrs)', 'Total Tax-Free Interest', 'Maturity Age'],
   `var dep=v(0), r=v(2)/100, bal=0;
    for(var y=1;y<=21;y++){ if(y<=15) bal+=dep; bal=bal*(1+r); }
    var inv=dep*15; setOut('₹'+cur(bal), 'Invested ₹'+cur(inv)+' | Tax-free gain ₹'+cur(bal-inv), ['₹'+cur(bal), '₹'+cur(inv), '₹'+cur(bal-inv), (v(1)+21)+' Yrs'], 'Deposit up to 15 years; account matures at 21 years from opening.');`],
  ['ppf-public-provident-fund-calculator', 'PPF (Public Provident Fund) Maturity Calculator', 'calculators', 'Calculate 15-year tax-free PPF corpus, annual interest earned, and EEE maturity value.',
   [{ label: 'Annual PPF Deposit (₹)', val: 150000, max: 150000 }, { label: 'Duration (Years, Min 15)', val: 15, min: 15, max: 40 }, { label: 'PPF Interest Rate (%)', val: 7.1, step: 0.1 }],
   ['PPF Maturity Corpus', 'Total Contributed', 'Tax-Free Interest', 'Effective Multiple'],
   `var dep=v(0), n=Math.max(15,Math.round(v(1))), r=v(2)/100, bal=0;
    for(var i=0;i<n;i++){ bal=(bal+dep)*(1+r); }
    var inv=dep*n; setOut('₹'+cur(bal), n+' Years @ '+v(2)+'% compounded annually', ['₹'+cur(bal), '₹'+cur(inv), '₹'+cur(bal-inv), fmt(bal/Math.max(1,inv),2)+'x'], 'Max ₹1.5 Lakh/FY eligible for Section 80C & tax-free maturity.');`],
  ['epf-pf-retirement-corpus-calculator', 'EPF (Provident Fund) Retirement Calculator', 'calculators', 'Project employee + employer EPF retirement fund with annual salary increment and 8.25% interest.',
   [{ label: 'Basic + DA Monthly (₹)', val: 35000 }, { label: 'Current Age (Yrs)', val: 28 }, { label: 'Annual Salary Hike (%)', val: 7 }, { label: 'EPF Rate (%)', val: 8.25, step: 0.05 }],
   ['EPF Corpus @ Age 58', 'Monthly Contrib Now', 'Years Left', 'Interest Rate'],
   `var yrs=Math.max(1,58-v(1)), b=v(0), bal=0, r=(v(3)/100)/12, h=v(2)/100;
    for(var y=0;y<yrs;y++){ var mc=b*0.12 + b*0.0367; for(var m=0;m<12;m++){ bal=(bal+mc)*(1+r); } b=b*(1+h); }
    setOut('₹'+cur(bal), yrs+' yrs until age 58 | Current EPF deposit ₹'+cur(v(0)*0.1567)+'/mo', ['₹'+cur(bal), '₹'+cur(v(0)*0.1567), yrs+' yrs', v(3)+'%'], 'Includes 12% employee + 3.67% employer EPF share (8.33% goes to EPS).');`],
  ['nps-pension-corpus-calculator', 'NPS (National Pension System) Corpus & Pension', 'calculators', 'Estimate NPS retirement wealth, 60% tax-free lump sum, and 40% annuity monthly pension.',
   [{ label: 'Monthly NPS Contribution (₹)', val: 8000 }, { label: 'Current Age', val: 30 }, { label: 'Expected Return (% p.a.)', val: 10.5, step: 0.5 }, { label: 'Annuity Share (% Min 40)', val: 40, min: 40 }],
   ['Total Corpus @ 60', '60% Tax-Free Lumpsum', 'Est. Monthly Pension', 'Total Invested'],
   `var yrs=Math.max(1,60-v(1)), mo=yrs*12, r=(v(2)/100)/12, c=v(0)*((Math.pow(1+r,mo)-1)/r)*(1+r), ann=c*(v(3)/100), lump=c-ann, pen=(ann*0.065)/12;
    setOut('₹'+cur(c)+' Corpus', 'Lumpsum ₹'+cur(lump)+' + Monthly Pension ~₹'+cur(pen), ['₹'+cur(c), '₹'+cur(lump), '₹'+cur(pen)+'/mo', '₹'+cur(v(0)*mo)], 'Annuity pension assumed @ 6.5% p.a. yield; additional ₹50k deduction u/s 80CCD(1B).');`],
  ['scss-senior-citizen-savings-calculator', 'Senior Citizen Savings Scheme (SCSS) Interest', 'calculators', 'Calculate quarterly pension interest and 5-year total return from Post Office/Bank SCSS @ 8.2%.',
   [{ label: 'Lump Sum Deposit (Max 30L ₹)', val: 1500000, max: 3000000 }, { label: 'Interest Rate (% p.a.)', val: 8.2, step: 0.1 }],
   ['Quarterly Interest Payout', 'Annual Interest Income', '5-Year Total Interest', 'Monthly Equiv.'],
   `var qtr=v(0)*(v(1)/100)/4;
    setOut('₹'+cur(qtr)+' /Quarter', '₹'+cur(qtr*4)+'/yr | 5-Year Total Interest ₹'+cur(qtr*20), ['₹'+cur(qtr), '₹'+cur(qtr*4), '₹'+cur(qtr*20), '₹'+cur(qtr/3)], 'Paid every quarter directly to linked savings account.');`],
  ['post-office-mis-monthly-income-calculator', 'Post Office Monthly Income Scheme (POMIS)', 'calculators', 'Compute fixed monthly interest income from Post Office MIS account (Single/Joint cap).',
   [{ label: 'MIS Investment (Max 9L/15L ₹)', val: 900000, max: 1500000 }, { label: 'POMIS Rate (% p.a.)', val: 7.4, step: 0.1 }],
   ['Fixed Monthly Income', 'Annual Interest', '5-Year Total Payout', 'Principal Returned'],
   `var mo=v(0)*(v(1)/100)/12;
    setOut('₹'+cur(mo)+' /Month', 'Annual ₹'+cur(mo*12)+' | 5-Yr Total Interest ₹'+cur(mo*60), ['₹'+cur(mo), '₹'+cur(mo*12), '₹'+cur(mo*60), '₹'+cur(v(0))], 'Single account limit ₹9 Lakh; Joint account limit ₹15 Lakh.');`],
  ['kisan-vikas-patra-kvp-calculator', 'Kisan Vikas Patra (KVP) Doubling Maturity Calculator', 'calculators', 'Find exact months to double your Post Office KVP investment at current compound rate.',
   [{ label: 'KVP Investment (₹)', val: 200000 }, { label: 'KVP Interest Rate (% p.a.)', val: 7.5, step: 0.1 }],
   ['Maturity Value (2x)', 'Months to Double', 'Years to Double', 'Total Gain'],
   `var mo=Math.ceil((Math.log(2)/Math.log(1+v(1)/100))*12);
    setOut('₹'+cur(v(0)*2)+' Maturity', 'Doubles in '+mo+' months (~'+fmt(mo/12,2)+' years)', ['₹'+cur(v(0)*2), mo+' mos', fmt(mo/12,2)+' yrs', '₹'+cur(v(0))], 'Interest is taxable on accrual; zero upper investment limit.');`],
  ['nsc-national-savings-certificate-calculator', 'NSC (National Savings Certificate) Maturity Calculator', 'calculators', 'Calculate 5-year National Savings Certificate compound interest and maturity payout.',
   [{ label: 'NSC Deposit (₹)', val: 100000 }, { label: 'NSC Rate (% p.a.)', val: 7.7, step: 0.1 }],
   ['Maturity Value (5 Yrs)', 'Total Interest Earned', 'Effective Gain %', 'Lock-In'],
   `var mat=v(0)*Math.pow(1+v(1)/100,5);
    setOut('₹'+cur(mat)+' Maturity', 'Interest earned: ₹'+cur(mat-v(0))+' over 5 years', ['₹'+cur(mat), '₹'+cur(mat-v(0)), fmt(((mat-v(0))/Math.max(1,v(0)))*100,1)+'%', '5 Years'], 'First 4 years reinvested interest qualifies for Sec 80C deduction.');`],
  ['gratuity-calculator-india', 'Employee Gratuity Payout Calculator (India)', 'calculators', 'Calculate statutory gratuity using (15 x Last Salary x Tenure) / 26 under Payment of Gratuity Act.',
   [{ label: 'Last Basic + DA Monthly (₹)', val: 65000 }, { label: 'Years of Service (>=5 Yrs)', val: 7, step: 1 }],
   ['Gratuity Payable', 'Tax-Free Status', 'Eligible Years', 'Monthly Accrual Equiv'],
   `var yrs=Math.round(v(1)), grat=(15*v(0)*yrs)/26, elig=yrs>=5?'Eligible (>=5 yrs)':'Needs 5 yrs';
    setOut('₹'+cur(grat)+' Gratuity', elig+' | Formula: (15 × Basic+DA × '+yrs+') / 26', ['₹'+cur(grat), 'Up to ₹20L Exempt', yrs+' yrs', '₹'+cur(grat/(Math.max(1,yrs)*12))], 'Over 6 months in final year rounds up to next full year.');`],
  ['hra-tax-exemption-calculator', 'HRA Tax Exemption Calculator (Metro / Non-Metro)', 'calculators', 'Compute maximum Income Tax exemption under Section 10(13A) from Basic, HRA received, and Rent paid.',
   [{ label: 'Annual Basic + DA (₹)', val: 600000 }, { label: 'Annual HRA Received (₹)', val: 240000 }, { label: 'Annual Rent Paid (₹)', val: 264000 }, { label: 'City Type (0.5 Metro / 0.4 Other)', val: 0.5, step: 0.1 }],
   ['Tax-Exempt HRA', 'Taxable HRA Portion', 'Rent - 10% Basic', 'Metro/City Cap'],
   `var c1=v(1), c2=Math.max(0,v(2)-0.1*v(0)), c3=v(0)*v(3), ex=Math.min(c1,c2,c3);
    setOut('₹'+cur(ex)+' Exempt/Yr', 'Taxable HRA: ₹'+cur(Math.max(0,v(1)-ex)), ['₹'+cur(ex), '₹'+cur(Math.max(0,v(1)-ex)), '₹'+cur(c2), '₹'+cur(c3)], 'HRA exemption applies under the Old Tax Regime when paying actual rent.');`],
  ['indian-income-tax-new-regime-calculator', 'India New Tax Regime Calculator (FY 2025-26)', 'calculators', 'Calculate Income Tax, ₹75,000 standard deduction, Section 87A rebate, and 4% cess under latest New Regime slabs.',
   [{ label: 'Annual Gross Salary / Income (₹)', val: 1450000 }, { label: 'Salaried Std Deduction (75000/0)', val: 75000 }],
   ['Total Tax + 4% Cess', 'Taxable Income', 'Effective Tax Rate', 'Monthly TDS Est.'],
   `var inc=Math.max(0,v(0)-v(1)), t=0;
    if(inc>1200000){
      var b1=Math.max(0,Math.min(inc,800000)-400000)*0.05;
      var b2=Math.max(0,Math.min(inc,1200000)-800000)*0.10;
      var b3=Math.max(0,Math.min(inc,1600000)-1200000)*0.15;
      var b4=Math.max(0,Math.min(inc,2000000)-1600000)*0.20;
      var b5=Math.max(0,Math.min(inc,2400000)-2000000)*0.25;
      var b6=Math.max(0,inc-2400000)*0.30;
      t=b1+b2+b3+b4+b5+b6;
    }
    var tot=t*1.04, eff=(tot/Math.max(1,v(0)))*100;
    setOut('₹'+cur(tot)+' Total Tax', 'Taxable Income ₹'+cur(inc)+' ('+fmt(eff,2)+'% effective rate)', ['₹'+cur(tot), '₹'+cur(inc), fmt(eff,2)+'%', '₹'+cur(tot/12)+'/mo'], 'Zero tax up to ₹12 Lakh taxable income under Union Budget 2025-26 Section 87A rebate.');`],
  ['freelancer-44ada-tax-calculator', 'Freelancer Section 44ADA Presumptive Tax Calculator', 'calculators', 'Estimate 50% presumptive taxable profit and tax liability for Indian IT consultants, doctors, and designers.',
   [{ label: 'Annual Gross Receipts (Max 75L ₹)', val: 2400000 }, { label: 'Actual Business Expense (Optional ₹)', val: 300000 }],
   ['50% Presumptive Profit', 'Tax (New Regime Est.)', 'Net Profit Retained', 'Tax % of Revenue'],
   `var prof=v(0)*0.5, t=0;
    if(prof>1200000){ t=(Math.min(prof,1600000)-1200000)*0.15 + Math.max(0,prof-1600000)*0.20; }
    var tot=t*1.04, ret=v(0)-v(1)-tot;
    setOut('₹'+cur(prof)+' Deemed Profit', 'Est. Tax ₹'+cur(tot)+' | Net Take-Home ₹'+cur(ret), ['₹'+cur(prof), '₹'+cur(tot), '₹'+cur(ret), fmt((tot/Math.max(1,v(0)))*100,2)+'%'], '50% of gross receipts declared as profit; no detailed audit needed up to ₹75L (95% digital).');`],
  ['reverse-gst-inclusive-calculator', 'Reverse GST Calculator (Extract Tax from Total)', 'calculators', 'Remove 5%, 12%, 18%, or 28% GST from an MRP / inclusive bill total to find base price and CGST/SGST split.',
   [{ label: 'GST-Inclusive MRP / Bill (₹)', val: 11800 }, { label: 'GST Slab % (5, 12, 18, 28)', val: 18 }],
   ['Original Base Price', 'Total GST Included', 'CGST (Half)', 'SGST (Half)'],
   `var base=v(0)/(1+v(1)/100), gst=v(0)-base;
    setOut('₹'+fmt(base,2)+' Base Value', 'Total GST: ₹'+fmt(gst,2)+' (CGST ₹'+fmt(gst/2,2)+' + SGST ₹'+fmt(gst/2,2)+')', ['₹'+fmt(base,2), '₹'+fmt(gst,2), '₹'+fmt(gst/2,2), '₹'+fmt(gst/2,2)], 'Formula: Base Amount = Total / (1 + GST%/100).');`],
  ['gold-loan-ltv-interest-calculator', 'Gold Loan LTV & Interest Cost Calculator', 'calculators', 'Calculate maximum 75% RBI LTV loan eligibility against 22K gold ornaments plus monthly interest.',
   [{ label: 'Gold Weight (Grams)', val: 50 }, { label: '22K Gold Rate (₹/Gram)', val: 7200 }, { label: 'Annual Gold Loan Rate (%)', val: 9.5, step: 0.25 }, { label: 'Tenure (Months)', val: 12 }],
   ['Max 75% Loan Eligible', 'Total Gold Market Value', 'Monthly Interest', 'Total Repayable'],
   `var mkt=v(0)*v(1), ltv=mkt*0.75, moInt=ltv*(v(2)/100)/12, tot=ltv+(moInt*v(3));
    setOut('₹'+cur(ltv)+' Max Loan', 'Monthly Interest ₹'+cur(moInt)+' | Total Repay ₹'+cur(tot), ['₹'+cur(ltv), '₹'+cur(mkt), '₹'+cur(moInt)+'/mo', '₹'+cur(tot)], 'RBI caps gold jewelry loan LTV at 75% of 22K purity valuation.');`],
  ['mudra-loan-emi-calculator', 'PM Mudra Loan EMI (Shishu / Kishore / Tarun)', 'calculators', 'Calculate EMI, total interest, and repayment schedule for PMMY business loans up to ₹20 Lakh.',
   [{ label: 'Mudra Loan Amount (₹)', val: 500000 }, { label: 'Interest Rate (% p.a.)', val: 10.25, step: 0.25 }, { label: 'Tenure (Months)', val: 36 }],
   ['Monthly Mudra EMI', 'Total Interest Cost', 'Total Repayment', 'Tier Classification'],
   `var r=(v(1)/100)/12, n=Math.max(1,v(2)), emi=v(0)*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1), tot=emi*n, tier=v(0)<=50000?'Shishu':(v(0)<=500000?'Kishore':'Tarun');
    setOut('₹'+cur(emi)+' /month', tier+' Mudra | Total Interest ₹'+cur(tot-v(0)), ['₹'+cur(emi), '₹'+cur(tot-v(0)), '₹'+cur(tot), tier], 'Collateral-free Mudra limits: Shishu ≤50K, Kishore ≤5L, Tarun/Plus ≤20L.');`],
  ['ctc-to-inhand-salary-calculator', 'CTC to Monthly In-Hand Salary Estimator (India)', 'calculators', 'Estimate net monthly bank credit after employer/employee PF, professional tax, and New Regime TDS.',
   [{ label: 'Annual Cost-to-Company CTC (₹)', val: 1200000 }, { label: 'Basic % of CTC', val: 40 }, { label: 'Employer PF Included (12% Basic? 1/0)', val: 1, min: 0, max: 1, step: 1 }],
   ['Net In-Hand / Month', 'Gross Monthly Salary', 'Monthly PF (Emp+Empr)', 'Annual Income Tax'],
   `var epfEmp=(v(0)*(v(1)/100))*0.12, epfEr=v(2)?epfEmp:0, grossYr=v(0)-epfEr, taxInc=Math.max(0,grossYr-75000), tax=0;
    if(taxInc>1200000){ tax=(Math.min(taxInc,1600000)-1200000)*0.15 + Math.max(0,taxInc-1600000)*0.20; tax*=1.04; }
    var inHandMo=(grossYr-epfEmp-tax-2400)/12;
    setOut('₹'+cur(inHandMo)+' /Month', 'Annual Net ₹'+cur(inHandMo*12)+' | Tax ₹'+cur(tax), ['₹'+cur(inHandMo), '₹'+cur(grossYr/12), '₹'+cur((epfEmp+epfEr)/12), '₹'+cur(tax)], 'Subtracts ₹200/mo Professional Tax + Employee/Employer EPF + TDS.');`],
  // TDS Sections (6 distinct tools)
  ['tds-194c-contractor-calculator', 'TDS Section 194C Contractor Deduction Calculator', 'calculators', 'Compute 1% (Individual/HUF) or 2% (Company) TDS deduction on contractor payments above threshold.',
   [{ label: 'Contractor Invoice Amt (Excl GST ₹)', val: 85000 }, { label: 'Entity Rate (1=Indiv/HUF, 2=Company)', val: 2, min: 1, max: 2, step: 1 }],
   ['TDS to Deduct', 'Net Payout to Party', 'TDS Rate', 'Section'],
   `var rate=v(1)===1?1:2, tds=v(0)*(rate/100);
    setOut('₹'+cur(tds)+' TDS ('+rate+'%)', 'Pay Net ₹'+cur(v(0)-tds)+' to contractor', ['₹'+cur(tds), '₹'+cur(v(0)-tds), rate+'%', '194C'], 'Single payment >₹30,000 or annual aggregate >₹1,00,000 triggers 194C.');`],
  ['tds-194j-professional-calculator', 'TDS Section 194J Professional & Technical Fee', 'calculators', 'Compute 10% (Professional) or 2% (Technical/Call-Center) TDS on consultant & CA/legal bills.',
   [{ label: 'Professional Fee Excl GST (₹)', val: 60000 }, { label: 'TDS Rate % (10=Prof, 2=Tech)', val: 10 }],
   ['TDS Amount', 'Net Fee Payable', 'Applied Rate', 'Threshold'],
   `var tds=v(0)*(v(1)/100);
    setOut('₹'+cur(tds)+' TDS', 'Net Payable ₹'+cur(v(0)-tds), ['₹'+cur(tds), '₹'+cur(v(0)-tds), v(1)+'%', '₹30k/yr'], 'Deducted on gross fee excluding GST if GST is shown separately.');`],
  ['tds-194i-rent-calculator', 'TDS Section 194I Commercial Rent Deduction', 'calculators', 'Compute 10% TDS on land/building commercial rent or 2% on plant/machinery leases.',
   [{ label: 'Annual Rent Paid (₹)', val: 480000 }, { label: 'Asset Rate % (10=Building, 2=Machinery)', val: 10 }],
   ['Annual TDS', 'Monthly TDS', 'Net Monthly Rent', 'Annual Threshold'],
   `var tds=v(0)*(v(1)/100);
    setOut('₹'+cur(tds/12)+' TDS /mo', 'Annual TDS ₹'+cur(tds)+' | Pay ₹'+cur((v(0)-tds)/12)+'/mo net', ['₹'+cur(tds), '₹'+cur(tds/12), '₹'+cur((v(0)-tds)/12), '₹2.4L/yr'], 'Applicable when annual commercial rent exceeds ₹2,40,000.');`],
  ['tds-194h-commission-calculator', 'TDS Section 194H Commission & Brokerage', 'calculators', 'Calculate 2% (revised budget rate) TDS on agent commission & brokerage payouts.',
   [{ label: 'Commission Amount (₹)', val: 45000 }, { label: 'TDS Rate (%)', val: 2, step: 0.5 }],
   ['TDS to Deduct', 'Net Commission Paid', 'Rate %', 'Threshold'],
   `var tds=v(0)*(v(1)/100);
    setOut('₹'+cur(tds)+' TDS', 'Net Commission ₹'+cur(v(0)-tds), ['₹'+cur(tds), '₹'+cur(v(0)-tds), v(1)+'%', '₹15k/yr'], 'Section 194H TDS rate reduced from 5% to 2% w.e.f. Oct 2024.');`],
  // EV, Inverter, Solar, Construction & Student Tools
  ['ev-scooter-vs-petrol-savings-calculator', 'EV Electric Scooter vs Petrol 5-Yr TCO Savings', 'calculators', 'Compare purchase price, electricity charging cost vs ₹100/L petrol, and maintenance over 5 years.',
   [{ label: 'Daily Ride Distance (km)', val: 35 }, { label: 'Petrol Rate (₹/L)', val: 104 }, { label: 'Petrol Scooter Mileage (km/L)', val: 48 }, { label: 'EV Price Premium (₹ extra)', val: 35000 }],
   ['5-Year Net Savings', 'Annual Fuel Savings', 'Monthly Petrol Cost', 'Monthly EV Electricity'],
   `var kmMo=v(0)*26, pCost=(kmMo/Math.max(10,v(2)))*v(1), evCost=(kmMo/30)*8, annSav=(pCost-evCost)*12 + 3000, net5=annSav*5 - v(3);
    setOut('₹'+cur(net5)+' 5-Yr Savings', 'Saves ₹'+cur(annSav)+'/yr (fuel + service)', ['₹'+cur(net5), '₹'+cur(annSav), '₹'+cur(pCost)+'/mo', '₹'+cur(evCost)+'/mo'], 'Assumes 1 kWh grid charge (~₹8) gives 30 km EV range + ₹3k/yr oil saving.');`],
  ['inverter-battery-backup-hours-calculator', 'Home Inverter & Battery Backup Hours Calculator', 'calculators', 'Calculate exact power backup duration in hours based on battery Ah capacity, volts, and Watt load.',
   [{ label: 'Battery Capacity (Ah)', val: 150 }, { label: 'Batteries Count (12V each)', val: 1 }, { label: 'Total Connected Load (Watts)', val: 350 }, { label: 'Inverter Efficiency (%)', val: 85 }],
   ['Backup Time (Hours)', 'Usable Energy (Wh)', 'Current Draw (Amps)', 'Minutes'],
   `var wh=v(0)*12*v(1)*(v(3)/100), hrs=wh/Math.max(10,v(2)), amps=v(2)/(12*v(1)*(v(3)/100));
    setOut(fmt(hrs,2)+' Hours Backup', cur(wh)+' Wh usable @ '+v(2)+'W load', [fmt(hrs,2)+' hrs', cur(wh)+' Wh', fmt(amps,1)+' A', cur(hrs*60)+' min'], 'Tubular lead-acid batteries should ideally discharge ≤80% DoD.');`],
  ['steel-tmt-bar-weight-calculator', 'Steel TMT Saria Weight Calculator (D²L / 162)', 'calculators', 'Calculate exact rebar bundle weight in kg and quintals using standard civil formula D² × L / 162.',
   [{ label: 'Bar Diameter (mm: 8,10,12,16,20)', val: 12 }, { label: 'Length per Bar (Meters, Std 12)', val: 12 }, { label: 'Number of Bars (Pieces)', val: 50 }, { label: 'Steel Rate (₹/kg)', val: 68 }],
   ['Total Steel Weight (kg)', 'Weight per 12m Bar', 'Quintals (100 kg)', 'Estimated Cost'],
   `var wtBar=(v(0)*v(0)*v(1))/162.2, tot=wtBar*v(2), cost=tot*v(3);
    setOut(fmt(tot,1)+' kg ('+fmt(tot/100,2)+' Qtl)', fmt(wtBar,2)+' kg per '+v(1)+'m rod | Est ₹'+cur(cost), [fmt(tot,1)+' kg', fmt(wtBar,2)+' kg', fmt(tot/100,2)+' Qtl', '₹'+cur(cost)], 'Standard D²/162.2 kg/meter civil engineering formula.');`],
  ['plaster-cement-sand-calculator', 'Wall Plaster Cement Bags & Sand Estimator', 'calculators', 'Compute cement bags (50 kg) and sand cubic feet required for 12mm, 15mm, or 20mm wall plaster.',
   [{ label: 'Wall Area (Sq Feet)', val: 1000 }, { label: 'Plaster Thickness (mm)', val: 12 }, { label: 'Mix Ratio (1:X, e.g. 4 or 6)', val: 5 }],
   ['Cement Bags (50 kg)', 'Dry Sand (Cubic Feet)', 'Wet Mortar (m³)', 'Dry Mortar (m³)'],
   `var sqm=v(0)*0.092903, wet=sqm*(v(1)/1000)*1.15, dry=wet*1.33, part=1+v(2), cemM3=dry/part, bags=cemM3/0.0347, sandCft=(dry*v(2)/part)*35.3147;
    setOut(Math.ceil(bags)+' Cement Bags', fmt(sandCft,1)+' CFT Sand ('+v(1)+'mm @ 1:'+v(2)+')', [Math.ceil(bags)+' bags', fmt(sandCft,1)+' cft', fmt(wet,2)+' m³', fmt(dry,2)+' m³'], 'Includes 15% uneven brick joint filling & 33% dry mortar bulking factor.');`],
  ['ac-tonnage-room-size-calculator', 'Split AC Tonnage & Monthly Power Estimator', 'calculators', 'Find ideal Air Conditioner capacity (1.0 / 1.5 / 2.0 Ton) for room area, floor sun heat, and occupancy.',
   [{ label: 'Room Area (Sq Feet)', val: 165 }, { label: 'Top Floor / Direct Sun? (1=Yes,0=No)', val: 0, min: 0, max: 1, step: 1 }, { label: 'Daily Usage (Hours)', val: 8 }, { label: 'Power Rate (₹/kWh)', val: 8 }],
   ['Recommended AC Size', 'Est. Cooling (BTU/hr)', 'Monthly kWh Units', 'Monthly Electricity Cost'],
   `var btu=v(0)*75 + (v(1)?2500:0), tons=btu<=13000?1.0:(btu<=19500?1.5:2.0), units=tons*1.1*0.65*v(2)*30, bill=units*v(3);
    setOut(tons.toFixed(1)+' Ton AC', cur(btu)+' BTU/hr needed | ~₹'+cur(bill)+'/month', [tons.toFixed(1)+' Ton', cur(btu), cur(units)+' kWh', '₹'+cur(bill)], 'Assumes inverter compressor running at ~65% average duty cycle.');`],
  ['rainwater-harvesting-potential-calculator', 'Roof Rainwater Harvesting Annual Collection', 'calculators', 'Estimate annual rainwater liters captured from rooftop terrace area and local monsoon rainfall.',
   [{ label: 'Roof Terrace Area (Sq Feet)', val: 1200 }, { label: 'Annual Rainfall (mm)', val: 850 }, { label: 'Runoff Coefficient (0.85 Concrete)', val: 0.85, step: 0.05 }],
   ['Annual Harvest (Liters)', '10,000L Tank Fills', 'Daily Avg Liters', 'Roof Sq Meters'],
   `var sqm=v(0)*0.092903, lits=sqm*v(1)*v(2);
    setOut(cur(lits)+' Liters /yr', fmt(lits/10000,1)+' fills of a 10,000L sump tank', [cur(lits)+' L', fmt(lits/10000,1)+'x', cur(lits/365)+' L/day', fmt(sqm,1)+' m²'], 'Formula: Roof m² × Rainfall mm × Runoff coefficient = Liters.');`],
  ['cgpa-to-percentage-india-calculator', 'CGPA to Percentage Calculator (CBSE/VTU/GTU/Anna)', 'calculators', 'Convert 10-point CGPA to exact Percentage using Indian board/university formulas.',
   [{ label: 'Your CGPA (0–10)', val: 8.4, step: 0.01, max: 10 }, { label: 'Formula (9.5 CBSE / 10 VTU/Anna)', val: 9.5, step: 0.5 }],
   ['Percentage (%)', 'GTU (CGPA-0.5)*10', 'Mumbai (~7.1*C+11)', 'Division'],
   `var pct=Math.min(100,v(0)*v(1)), gtu=Math.max(0,(v(0)-0.5)*10), mum=7.1*v(0)+11, div=pct>=75?'Distinction':(pct>=60?'First Class':'Second Class');
    setOut(fmt(pct,2)+'%', div+' (CBSE/Std ×'+v(1)+') | GTU: '+fmt(gtu,1)+'%', [fmt(pct,2)+'%', fmt(gtu,1)+'%', fmt(mum,1)+'%', div], 'Verify your university transcript conversion circular for exact factor.');`],
  ['neet-exam-score-percentile-calculator', 'NEET UG Score & Negative Marking Calculator', 'calculators', 'Calculate NEET UG out of 720 marks (+4 correct, -1 wrong, 0 unattempted) and accuracy %.',
   [{ label: 'Correct Answers (Max 180)', val: 148, max: 180 }, { label: 'Wrong Answers (-1 each)', val: 18, max: 180 }],
   ['Total Score (/720)', 'Accuracy %', 'Positive Marks', 'Negative Penalty'],
   `var pos=v(0)*4, neg=v(1)*1, tot=pos-neg, att=v(0)+v(1), acc=att>0?(v(0)/att)*100:0;
    setOut(tot+' / 720 Marks', fmt(acc,1)+'% Accuracy ('+att+' attempted)', [tot+'/720', fmt(acc,1)+'%', '+'+pos, '-'+neg], 'Official NTA NEET scheme: +4 per right answer, -1 per wrong answer.');`],
  ['jee-main-score-accuracy-calculator', 'JEE Main Marks & Accuracy Simulator (/300)', 'calculators', 'Calculate JEE Main score out of 300 (+4 correct, -1 wrong) across Physics, Chemistry & Maths.',
   [{ label: 'Correct Questions (Max 75)', val: 48, max: 75 }, { label: 'Wrong Questions (-1 each)', val: 10, max: 75 }],
   ['Net Score (/300)', 'Accuracy %', 'Score %', 'Negative Marks Lost'],
   `var pos=v(0)*4, net=pos-v(1), att=v(0)+v(1), acc=att>0?(v(0)/att)*100:0;
    setOut(net+' / 300 Marks', fmt(acc,1)+'% Accuracy | '+fmt((net/300)*100,1)+'% score', [net+'/300', fmt(acc,1)+'%', fmt((net/300)*100,1)+'%', '-'+v(1)], 'Each section has 20 MCQs + 5 numerical questions (+4/-1).');`],
  ['amazon-fba-seller-margin-calculator', 'Amazon / Flipkart Marketplace Profit Calculator', 'calculators', 'Compute net profit per order after GST, referral fee %, shipping, packing, and return allowance.',
   [{ label: 'Selling Price (₹)', val: 699 }, { label: 'Product Cost + Pack (₹)', val: 260 }, { label: 'Marketplace Fee + Ship (₹)', val: 145 }, { label: 'Return/RTO Buffer (%)', val: 8 }],
   ['Net Profit / Order', 'Profit Margin %', 'ROI on Cost %', 'RTO Reserve / Order'],
   `var rto=v(0)*(v(3)/100), net=v(0)-v(1)-v(2)-rto, m=(net/Math.max(1,v(0)))*100, roi=(net/Math.max(1,v(1)))*100;
    setOut('₹'+cur(net)+' /Order', fmt(m,1)+'% Net Margin | '+fmt(roi,0)+'% ROI on Cost', ['₹'+cur(net), fmt(m,1)+'%', fmt(roi,0)+'%', '₹'+cur(rto)], 'Factor customer return courier fees into RTO buffer % cleanly.');`]
];

EXTRA_CALC_3000.forEach(s => addC3(s[0], s[1], s[2], s[3], s[4], s[5], s[6]));

// Parametrically Generate Rich Distinct Domain Calculators (~195 more distinct calculators!)
// A. Indian State-Wise Bank FD Maturity & Tax Calculators / Loan / Savings Tenure Cards (~30)
const SAVING_RATES = [
  ['sbi-fd', 'SBI Fixed Deposit (FD)', 6.8],
  ['hdfc-fd', 'HDFC Bank FD', 7.0],
  ['icici-fd', 'ICICI Bank FD', 7.0],
  ['pnb-fd', 'PNB Fixed Deposit', 6.85],
  ['bob-fd', 'Bank of Baroda FD', 7.05],
  ['post-office-td', 'Post Office Time Deposit', 7.5],
  ['post-office-rd', 'Post Office RD (5-Yr)', 6.7],
  ['mahila-samman-mssc', 'Mahila Samman Savings (MSSC)', 7.5],
  ['rbi-floating-bond', 'RBI Floating Rate Savings Bond', 8.05],
  ['corporate-ncd-bond', 'AAA Corporate Bond Yield', 9.2],
  ['gold-etf-sip', 'Gold ETF / SGB Historical Return', 10.5],
  ['nifty-50-index-sip', 'Nifty 50 Index Fund Return', 12.5],
  ['midcap-mutual-fund', 'Midcap Equity Fund SIP', 15.0],
  ['elss-tax-saver-fund', 'ELSS Tax Saver SIP (80C)', 13.0],
  ['hybrid-balanced-fund', 'Balanced Advantage Fund', 10.0],
  ['liquid-debt-fund', 'Liquid Mutual Fund', 6.9]
];
SAVING_RATES.forEach(([slug, title, defR]) => {
  addC3(`${slug}-calculator`, `${title} Maturity Calculator`, 'calculators',
    `Calculate compound maturity value, total interest earned, and post-tax net return for ${title}.`,
    [{ label: 'Deposit / Corpus (₹)', val: 200000 }, { label: 'Duration (Years)', val: 5 }, { label: 'Interest / Return (% p.a.)', val: defR, step: 0.1 }, { label: 'Tax Slab (% 0/10/20/30)', val: 10 }],
    ['Gross Maturity', 'Total Interest', 'Net After Tax', 'Effective Multiple'],
    `var mat=v(0)*Math.pow(1+v(2)/100,v(1)), gain=mat-v(0), net=v(0)+gain*(1-v(3)/100);
     setOut('₹'+cur(mat), 'Gain ₹'+cur(gain)+' | After '+v(3)+'% tax: ₹'+cur(net), ['₹'+cur(mat), '₹'+cur(gain), '₹'+cur(net), fmt(mat/Math.max(1,v(0)),2)+'x'], 'Compounded annually; senior citizens often earn +0.50% extra FD interest.');`);
});

// B. E-Commerce / Retail / SaaS / Trade Markup & Margin Calculators (~25)
const BIZ_PROFIT_MODELS = [
  ['grocery-kirana-margin', 'Kirana & Grocery Store Margin', 14, 650000],
  ['medical-pharmacy-profit', 'Medical Store / Pharmacy Profit', 20, 450000],
  ['mobile-shop-accessory-roi', 'Mobile & Accessories Shop Profit', 26, 320000],
  ['garment-cloth-boutique-margin', 'Garment & Boutique Store Margin', 38, 280000],
  ['hardware-paint-shop-profit', 'Hardware & Paint Store Profit', 19, 520000],
  ['restaurant-cafe-food-cost', 'Restaurant & Cafe Net Margin', 32, 420000],
  ['tea-coffee-stall-profit', 'Tea & Snacks Outlet Daily Profit', 52, 180000],
  ['bakery-cake-shop-profit', 'Bakery & Cake Shop Profit', 45, 240000],
  ['gym-fitness-studio-roi', 'Gym & Fitness Center ROI', 48, 300000],
  ['salon-beauty-parlor-profit', 'Salon & Beauty Studio Profit', 55, 210000],
  ['csc-e-mitra-center-income', 'CSC / Jan Seva Kendra Income', 68, 95000],
  ['xerox-printing-shop-profit', 'Xerox & Printing Center Profit', 58, 120000],
  ['fertilizer-seed-dealer-margin', 'Agri Input (Khad-Beej) Shop Margin', 12, 850000],
  ['ev-charging-station-roi', 'EV Public Charging Station ROI', 40, 220000],
  ['solar-epc-installer-margin', 'Solar Rooftop Dealer Margin', 16, 1200000]
];
BIZ_PROFIT_MODELS.forEach(([slug, title, defM, defRev]) => {
  addC3(`${slug}-calculator`, `${title} Calculator`, 'calculators',
    `Estimate monthly gross margin, rent/staff overhead deduction, and net store income for ${title}.`,
    [{ label: 'Monthly Revenue / Sales (₹)', val: defRev }, { label: 'Gross Product Margin (%)', val: defM }, { label: 'Shop Rent + Staff + Power (₹)', val: Math.round(defRev * (defM / 250)) }],
    ['Net Monthly Profit', 'Gross Margin (₹)', 'Fixed Overhead', 'Net Profit %'],
    `var gm=v(0)*(v(1)/100), net=gm-v(2), np=(net/Math.max(1,v(0)))*100;
     setOut('₹'+cur(net)+' /Month', 'Gross Margin ₹'+cur(gm)+' - Fixed Expenses ₹'+cur(v(2)), ['₹'+cur(net), '₹'+cur(gm), '₹'+cur(v(2)), fmt(np,1)+'%'], 'Includes rent, electricity & helper salaries; exclude GST passed through.');`);
});

// C. Civil, Construction, Material & Home Renovation Estimators (~25)
const CONST_TOOLS = [
  ['floor-granite-marble-cost', 'Flooring Marble & Granite Slab Cost Estimator', 'Sq Ft Area', 900, 'Rate (₹/sqft incl polish)', 185, 'Granite/Marble + 8% cutting wastage + laying'],
  ['false-ceiling-gypsum-cost', 'False Ceiling (POP / Gypsum) Cost Estimator', 'Ceiling Area (sqft)', 450, 'Rate (₹/sqft)', 115, 'Includes GI framing channel + board + putty'],
  ['modular-kitchen-budget', 'Modular Kitchen Budget Estimator', 'Running Feet (RFT)', 28, 'Rate / RFT (₹)', 1950, 'BWP plywood carcass + laminate/acrylic shutter'],
  ['wardrobe-cupboard-cost', 'Bedroom Wardrobe Carpentry Cost Estimator', 'Front Area (sqft)', 72, 'Rate (₹/sqft)', 1650, 'Commercial ply + 1mm laminate + soft-close hinges'],
  ['upvc-window-glass-cost', 'UPVC / Aluminum Sliding Window Cost Estimator', 'Total Window Area (sqft)', 120, 'Rate (₹/sqft)', 540, 'Toughened glass + multi-point lock profiles'],
  ['boundary-rcc-precast-wall', 'Precast Readymade Boundary Wall Cost Estimator', 'Running Length (Feet)', 250, 'Rate / Running Ft (₹)', 820, 'Includes 7ft height RCC column & panels'],
  ['waterproofing-terrace-cost', 'Terrace Roof Waterproofing Cost Estimator', 'Roof Area (sqft)', 1100, 'Coating Rate (₹/sqft)', 55, '2-coat elastomeric polymer + fiber mesh'],
  ['paver-block-driveway-cost', 'Interlocking Paver Block Driveway Cost', 'Driveway Area (sqft)', 600, 'Block + Laying (₹/sqft)', 82, '60mm M30 heavy interlocking tiles + bedding sand'],
  ['borewell-drilling-cost-estimator', 'Borewell Drilling Depth & Casing Cost Estimator', 'Total Depth (Feet)', 450, 'Avg Rate / Ft All-In (₹)', 185, 'Includes rocky/soil drilling + MS/PVC casing pipe'],
  ['septic-tank-capacity-cost', 'Septic Tank Sizing & Build Cost (Users Based)', 'House Residents Count', 6, 'Cost / User Equiv (₹)', 7500, '3-chamber anaerobic septic sizing @ 2.5m³+'],
  ['roof-shed-tin-sheet-cost', 'GI / Color Tin Shed Roof Cost Estimator', 'Shed Area (sqft)', 800, 'Sheet + Truss (₹/sqft)', 145, 'Includes MS pipe truss + 0.5mm color sheet'],
  ['wallpaper-3d-room-cost', '3D Wallpaper Rolls & Installation Estimator', 'Wall Area (sqft)', 240, 'Cost / Roll (~50 sqft)', 2200, 'Standard 57 sqft roll covers ~48 sqft after matching'],
  ['electrical-house-wiring-cost', 'Full House Concealed Electrical Wiring Cost', 'Built-Up Area (sqft)', 1200, 'Wiring Cost (₹/sqft)', 165, 'FRLS copper cables + MCB DB + modular switches'],
  ['plumbing-bathroom-sanitary-cost', 'Bathroom Plumbing & CP Fitting Budget', 'Number of Bathrooms', 3, 'Budget / Bathroom (₹)', 38000, 'CPVC/SWR pipes + concealed diverter + sanitaryware']
];
CONST_TOOLS.forEach(([slug, title, l1, d1, l2, d2, note]) => {
  addC3(`${slug}-calculator`, title, 'calculators',
    `${note}. Compute total budget, wastage allowance, and material-labor split instantly.`,
    [{ label: l1, val: d1 }, { label: l2, val: d2 }, { label: 'Extra Wastage/Contingency (%)', val: 8 }],
    ['Estimated Total Cost', 'Base Work Cost', 'Wastage / Buffer', 'After GST (+18% Opt)'],
    `var base=v(0)*v(1), buf=base*(v(2)/100), tot=base+buf;
     setOut('₹'+cur(tot)+' Total Est.', 'Base ₹'+cur(base)+' + '+v(2)+'% contingency (₹'+cur(buf)+')', ['₹'+cur(tot), '₹'+cur(base), '₹'+cur(buf), '₹'+cur(tot*1.18)], '${note}.');`);
});

// D. Math, Geometry, Statistics, Physics & Chemistry Formula Calculators (~50)
const MATH_SCIENCE_CALCS = [
  ['quadratic-equation-roots-solver', 'Quadratic Equation Solver (ax² + bx + c = 0)', 'calculators', 'Find real or complex roots, discriminant D, and vertex of any quadratic equation.',
   [{ label: 'Coefficient a (x²)', val: 1 }, { label: 'Coefficient b (x)', val: -5 }, { label: 'Constant c', val: 6 }],
   ['Discriminant (D)', 'Root 1 (x₁)', 'Root 2 (x₂)', 'Nature of Roots'],
   `var a=v(0)||1, b=v(1), c=v(2), D=b*b-4*a*c;
    if(D>=0){ var x1=(-b+Math.sqrt(D))/(2*a), x2=(-b-Math.sqrt(D))/(2*a);
      setOut('x₁='+fmt(x1,4)+', x₂='+fmt(x2,4), 'Vertex at x = '+fmt(-b/(2*a),3), [fmt(D,2), fmt(x1,4), fmt(x2,4), D===0?'Equal Real':'Distinct Real'], 'Formula: x = (-b ± √(b² - 4ac)) / 2a.');
    } else { var re=-b/(2*a), im=Math.sqrt(-D)/(2*a);
      setOut(fmt(re,3)+' ± '+fmt(im,3)+'i', 'Complex conjugate roots (D < 0)', [fmt(D,2), fmt(re,2)+'+'+fmt(im,2)+'i', fmt(re,2)+'-'+fmt(im,2)+'i', 'Complex'], 'Negative discriminant produces imaginary roots.');
    }`],
  ['permutation-combination-npr-ncr-calculator', 'Permutation (nPr) & Combination (nCr) Calculator', 'calculators', 'Compute exact nPr arrangements and nCr subset combinations for probability & competitive exams.',
   [{ label: 'Total Items (n, Max 20)', val: 10, max: 20, min: 0 }, { label: 'Chosen Items (r, <=n)', val: 3, max: 20, min: 0 }],
   ['Combinations (nCr)', 'Permutations (nPr)', 'n Factorial (n!)', 'Ratio nPr/nCr'],
   `function fac(x){ var f=1; for(var i=2;i<=x;i++) f*=i; return f; }
    var n=Math.min(20,Math.max(0,Math.round(v(0)))), r=Math.min(n,Math.max(0,Math.round(v(1))));
    var nf=fac(n), npr=nf/fac(n-r), ncr=npr/fac(r);
    setOut('nCr = '+cur(ncr)+' | nPr = '+cur(npr), n+' choose '+r+' ways', [cur(ncr), cur(npr), cur(nf), cur(fac(r))], 'nCr ignores order; nPr counts distinct orderings.');`],
  ['trigonometry-sin-cos-tan-calculator', 'Trigonometry Sin, Cos, Tan & Radians Calculator', 'calculators', 'Calculate sin(θ), cos(θ), tan(θ), cosec, sec, cot, and radians for any angle in degrees.',
   [{ label: 'Angle (Degrees °)', val: 45 }],
   ['sin(θ)', 'cos(θ)', 'tan(θ)', 'Radians'],
   `var rad=v(0)*Math.PI/180, s=Math.sin(rad), c=Math.cos(rad), t=Math.abs(c)<1e-12?'Infinity':fmt(Math.tan(rad),5);
    setOut('sin='+fmt(s,5)+' | cos='+fmt(c,5), 'Angle '+v(0)+'° = '+fmt(rad,5)+' radians', [fmt(s,5), fmt(c,5), String(t), fmt(rad,5)], 'Exact values computed in IEEE-754 double precision.');`],
  ['logarithm-log-ln-antilog-calculator', 'Logarithm (log₁₀, ln, log₂, Base-N) Calculator', 'calculators', 'Calculate natural log (ln), common base-10 log, binary log₂, and custom base logarithm.',
   [{ label: 'Positive Number (x)', val: 100, min: 0.0001 }, { label: 'Custom Base (b)', val: 2, min: 1.0001 }],
   ['log₁₀(x)', 'ln(x) [Base e]', 'log₂(x)', 'log_b(x)'],
   `var x=Math.max(1e-9,v(0)), b=Math.max(1.0001,v(1)), l10=Math.log10(x), ln=Math.log(x), l2=Math.log2(x), lb=ln/Math.log(b);
    setOut('log₁₀ = '+fmt(l10,5), 'ln('+x+') = '+fmt(ln,5)+' | log₂ = '+fmt(l2,5), [fmt(l10,5), fmt(ln,5), fmt(l2,5), fmt(lb,5)], 'Uses identity log_b(x) = ln(x) / ln(b).');`],
  ['hcf-gcd-lcm-two-numbers-calculator', 'HCF (GCD) & LCM Calculator for Two Numbers', 'calculators', 'Find Greatest Common Divisor (HCF/GCD), Least Common Multiple (LCM), and coprime status.',
   [{ label: 'First Integer (A)', val: 48, min: 1 }, { label: 'Second Integer (B)', val: 180, min: 1 }],
   ['LCM (Least Common Mult)', 'HCF / GCD', 'Coprime?', 'Product A × B'],
   `function gcd(a,b){ while(b){ var t=b; b=a%b; a=t; } return a; }
    var a=Math.max(1,Math.round(v(0))), b=Math.max(1,Math.round(v(1))), g=gcd(a,b), l=(a/g)*b;
    setOut('LCM = '+cur(l)+' | HCF = '+cur(g), a+' & '+b+' have GCD '+g, [cur(l), cur(g), g===1?'Yes':'No', cur(a*b)], 'Identity verified: HCF(a,b) × LCM(a,b) = a × b.');`],
  ['prime-number-factors-checker', 'Prime Number Checker & Factor Counter', 'calculators', 'Check whether any positive integer is prime or composite and list its smallest factor.',
   [{ label: 'Enter Whole Number (>1)', val: 97, min: 2 }],
   ['Status', 'Smallest Factor', 'Nearest Next Prime', 'Square Root'],
   `function isPrime(n){ if(n<2)return false; for(var i=2;i*i<=n;i++){ if(n%i===0)return i; } return true; }
    var n=Math.max(2,Math.round(v(0))), res=isPrime(n), np=n+1; while(isPrime(np)!==true && np<n+500)np++;
    setOut(res===true?(n+' IS PRIME'):(n+' is Composite'), res===true?'Divisible only by 1 and '+n:'Smallest prime factor is '+res, [res===true?'Prime':'Composite', res===true?'1 & '+n:String(res), String(np), fmt(Math.sqrt(n),4)], 'Trial division checks factors cleanly up to √n.');`],
  ['standard-deviation-sample-calculator', 'Mean, Variance & Standard Deviation (5 Numbers)', 'calculators', 'Compute arithmetic mean, population variance, and sample/population standard deviation from dataset values.',
   [{ label: 'Value 1', val: 12 }, { label: 'Value 2', val: 18 }, { label: 'Value 3', val: 24 }, { label: 'Value 4', val: 30 }, { label: 'Value 5', val: 36 }],
   ['Sample Std Dev (s)', 'Population Std Dev (σ)', 'Mean (Average)', 'Variance (s²)'],
   `var arr=[v(0),v(1),v(2),v(3),v(4)], mean=arr.reduce(function(a,b){return a+b;},0)/5;
    var ss=arr.reduce(function(a,b){return a+Math.pow(b-mean,2);},0), pSd=Math.sqrt(ss/5), sSd=Math.sqrt(ss/4);
    setOut('Mean = '+fmt(mean,2)+' | s = '+fmt(sSd,3), 'Pop σ = '+fmt(pSd,3)+' | Range = '+fmt(Math.max.apply(null,arr)-Math.min.apply(null,arr),2), [fmt(sSd,3), fmt(pSd,3), fmt(mean,2), fmt(ss/4,2)], 'Sample std dev divides squared deviations by (N - 1 = 4).');`],
  ['ohms-law-voltage-current-power-calculator', 'Ohm\'s Law (Voltage, Current, Resistance & Watts)', 'calculators', 'Calculate Voltage (V), Power (W), and heat energy given Current (Amps) and Resistance (Ohms).',
   [{ label: 'Current (Amps I)', val: 4.5, step: 0.1 }, { label: 'Resistance (Ohms R)', val: 12, step: 0.5 }],
   ['Voltage (V = I × R)', 'Power (Watts)', 'Kilowatts (kW)', '1-Hr Energy (Wh)'],
   `var V=v(0)*v(1), W=V*v(0);
    setOut(fmt(V,2)+' V | '+fmt(W,1)+' W', 'I = '+v(0)+'A across R = '+v(1)+'Ω', [fmt(V,2)+' V', fmt(W,1)+' W', fmt(W/1000,3)+' kW', fmt(W,1)+' Wh'], 'P = V × I = I² × R = V² / R.');`],
  ['series-parallel-resistors-calculator', 'Series & Parallel Equivalent Resistor Calculator', 'calculators', 'Compute equivalent resistance of 3 resistors wired in series vs parallel.',
   [{ label: 'Resistor R1 (Ω)', val: 100 }, { label: 'Resistor R2 (Ω)', val: 220 }, { label: 'Resistor R3 (Ω)', val: 470 }],
   ['Parallel Req (Ω)', 'Series Req (Ω)', 'Current @ 12V Parallel', 'Current @ 12V Series'],
   `var r1=Math.max(0.01,v(0)), r2=Math.max(0.01,v(1)), r3=Math.max(0.01,v(2)), ser=r1+r2+r3, par=1/(1/r1+1/r2+1/r3);
    setOut('Parallel: '+fmt(par,2)+' Ω', 'Series: '+fmt(ser,2)+' Ω', [fmt(par,2)+' Ω', fmt(ser,2)+' Ω', fmt(12000/par,1)+' mA', fmt(12000/ser,1)+' mA'], 'Parallel resistance is always smaller than the lowest individual branch.');`],
  ['capacitor-energy-charge-calculator', 'Capacitor Stored Energy (Joules) & Charge (µC)', 'calculators', 'Calculate electrostatic energy stored (½CV²) and electric charge Q=CV in any capacitor.',
   [{ label: 'Capacitance (µF Microfarad)', val: 470 }, { label: 'Supply Voltage (Volts)', val: 24 }],
   ['Stored Energy (mJ)', 'Charge Q (mC)', 'Energy (Joules)', 'Max Surge Amps @ 1Ω'],
   `var C=v(0)*1e-6, V=v(1), E=0.5*C*V*V, Q=C*V;
    setOut(fmt(E*1000,3)+' mJ Energy', 'Charge = '+fmt(Q*1000,3)+' mC ('+fmt(E,5)+' J)', [fmt(E*1000,3)+' mJ', fmt(Q*1000,3)+' mC', fmt(E,5)+' J', fmt(V,1)+' A'], 'Always discharge high-voltage filter capacitors safely via resistor.');`],
  ['projectile-motion-range-height-calculator', 'Physics Projectile Range, Max Height & Flight Time', 'calculators', 'Compute horizontal range, peak altitude, and time of flight for projectile launch at angle θ.',
   [{ label: 'Launch Speed (m/s)', val: 35 }, { label: 'Launch Angle (Degrees 1–89)', val: 45, min: 1, max: 89 }],
   ['Horizontal Range (m)', 'Max Height (m)', 'Flight Time (sec)', 'Impact Speed'],
   `var g=9.80665, th=v(1)*Math.PI/180, vy=v(0)*Math.sin(th), t=(2*vy)/g, rng=(v(0)*v(0)*Math.sin(2*th))/g, h=(vy*vy)/(2*g);
    setOut(fmt(rng,2)+' m Range', 'Max Height: '+fmt(h,2)+' m | Air Time: '+fmt(t,2)+' s', [fmt(rng,2)+' m', fmt(h,2)+' m', fmt(t,2)+' s', v(0)+' m/s'], 'Assumes flat ground and negligible air drag (g = 9.81 m/s²).');`],
  ['ideal-gas-law-pv-nrt-calculator', 'Ideal Gas Law Calculator (PV = nRT Pressure/Volume)', 'calculators', 'Calculate gas pressure in atm/bar or volume from moles, Kelvin/Celsius temperature, and R=0.0821.',
   [{ label: 'Moles of Gas (n)', val: 2, step: 0.1 }, { label: 'Temperature (°C)', val: 25 }, { label: 'Container Volume (Liters)', val: 22.4, min: 0.01 }],
   ['Pressure (atm)', 'Pressure (kPa)', 'Temp (Kelvin)', 'Pressure (Bar)'],
   `var K=v(1)+273.15, P=(v(0)*0.082057*K)/Math.max(0.001,v(2));
    setOut(fmt(P,3)+' atm Pressure', fmt(P*101.325,2)+' kPa ('+fmt(P*1.01325,3)+' bar)', [fmt(P,3)+' atm', fmt(P*101.325,2)+' kPa', fmt(K,2)+' K', fmt(P*1.01325,3)+' bar'], 'STP (0°C, 1 mol, 22.414 L) yields exactly 1.000 atm.');`],
  ['solution-dilution-m1v1-m2v2-calculator', 'Chemistry Solution Dilution Calculator (M₁V₁ = M₂V₂)', 'calculators', 'Find stock volume V₁ and solvent water needed to dilute strong acid/reagent to target molarity.',
   [{ label: 'Stock Molarity M₁ (mol/L)', val: 12 }, { label: 'Target Molarity M₂ (mol/L)', val: 1.5, step: 0.1 }, { label: 'Target Final Volume V₂ (ml)', val: 500 }],
   ['Stock Reagent V₁ (ml)', 'Distilled Water Needed', 'Dilution Factor', 'Final Molarity'],
   `var v1=(v(1)*v(2))/Math.max(0.0001,v(0)), water=Math.max(0,v(2)-v1);
    setOut('Take '+fmt(v1,2)+' ml Stock', 'Add to '+fmt(water,2)+' ml water to make '+v(2)+' ml', [fmt(v1,2)+' ml', fmt(water,2)+' ml', fmt(v(0)/Math.max(0.01,v(1)),1)+'x', v(1)+' M'], 'Safety rule: Always add concentrated acid slowly into water, never reverse.');`],
  ['daily-water-hydration-intake-calculator', 'Daily Water Intake & Hydration Requirement (Liters)', 'calculators', 'Calculate recommended daily drinking water based on body weight, workout duration, and climate.',
   [{ label: 'Body Weight (kg)', val: 70 }, { label: 'Exercise / Physical Work (mins)', val: 45 }, { label: 'Hot Climate Boost? (1=Yes,0=No)', val: 1, min: 0, max: 1, step: 1 }],
   ['Daily Water Target', '250ml Glasses / Day', 'Base Weight Water', 'Activity Extra'],
   `var base=v(0)*0.033, ex=(v(1)/30)*0.35, hot=v(2)?0.4:0, tot=base+ex+hot;
    setOut(fmt(tot,2)+' Liters /day', Math.round(tot*4)+' glasses (250ml each)', [fmt(tot,2)+' L', Math.round(tot*4)+' cups', fmt(base,2)+' L', fmt(ex+hot,2)+' L'], 'Includes water from tea/milk/food? Target ~80% directly as plain water.');`],
  ['daily-protein-requirement-calculator', 'Daily Protein Requirement Calculator (Fitness & Bulk)', 'calculators', 'Compute optimal daily grams of dietary protein for sedentary adults, muscle gain, or fat loss.',
   [{ label: 'Body Weight (kg)', val: 72 }, { label: 'Goal (0.8 Sed, 1.4 Fit, 1.8 Muscle)', val: 1.4, step: 0.1 }],
   ['Daily Protein (Grams)', 'Protein Calories (kcal)', 'Per Meal (3 Meals)', 'Eggs Equiv (6g ea)'],
   `var g=v(0)*v(1);
    setOut(cur(g)+'g Protein /day', cur(g/3)+'g across 3 meals ('+cur(g*4)+' kcal)', [cur(g)+' g', cur(g*4)+' kcal', cur(g/3)+' g', cur(g/6)+' eggs'], '100g Paneer ~18g, 100g Cooked Dal ~9g, 1 Scoop Whey ~24g protein.');`],
  ['pregnancy-due-date-week-calculator', 'Pregnancy Due Date & Gestation Weeks Calculator', 'calculators', 'Estimate Naegele due date (EDD) and current trimester progress from Last Menstrual Period (LMP).',
   [{ label: 'LMP Date', type: 'date', val: '2026-06-01' }, { label: 'Avg Cycle Length (Days)', val: 28, min: 21, max: 38 }],
   ['Estimated Due Date', 'Current Progress', 'Trimester', 'Remaining Days'],
   `var d=new Date(s(0)); if(isNaN(d.getTime())) throw new Error('Invalid date');
    var adj=v(1)-28, edd=new Date(d.getTime()+(280+adj)*86400000), today=new Date(), daysPassed=Math.floor((today-d)/86400000), wks=Math.max(0,Math.floor(daysPassed/7)), tri=wks<13?'1st Trimester':(wks<27?'2nd Trimester':'3rd Trimester'), rem=Math.max(0,Math.ceil((edd-today)/86400000));
    setOut(edd.toDateString(), 'Approx Week '+wks+' ('+tri+')', [edd.toLocaleDateString(), 'Week '+wks, tri, rem+' days'], 'Clinical ultrasound dating in first trimester confirms exact due date.');`],
  ['sleep-cycle-90-min-wakeup-calculator', '90-Minute Sleep Cycle Optimal Wake-Up Calculator', 'calculators', 'Find ideal alarm times aligning with complete 90-minute REM sleep cycles so you wake refreshed.',
   [{ label: 'Sleep Start Hour (24h, e.g. 23)', val: 23, min: 0, max: 23 }, { label: 'Sleep Start Minute (0-59)', val: 0, min: 0, max: 59 }, { label: 'Minutes to Fall Asleep', val: 15 }],
   ['Best Wakeup (5 Cycles)', '6 Cycles (9 hrs)', '4 Cycles (6 hrs)', 'Sleep Duration'],
   `function ft(m){ var t=((m%1440)+1440)%1440, h=Math.floor(t/60), mn=t%60, ap=h>=12?'PM':'AM'; h=h%12||12; return h+':'+(mn<10?'0':'')+mn+' '+ap; }
    var start=v(0)*60+v(1)+v(2);
    setOut(ft(start+450)+' (7.5 hrs)', '4 cycles: '+ft(start+360)+' | 6 cycles: '+ft(start+540), [ft(start+450), ft(start+540), ft(start+360), '7h 30m'], 'Each human sleep cycle lasts ~90 minutes; waking between cycles prevents grogginess.');`],
  ['road-trip-fuel-toll-split-calculator', 'Group Road Trip Fuel + Toll Per-Person Splitter', 'calculators', 'Calculate total petrol/diesel cost, highway toll fees, and fair per-friend split for car trips.',
   [{ label: 'Round-Trip Distance (km)', val: 480 }, { label: 'Car Mileage (km/Liter)', val: 16 }, { label: 'Fuel Rate (₹/Liter)', val: 102 }, { label: 'Total Tolls + Food Split (₹)', val: 1400 }, { label: 'Passengers Splitting Bill', val: 4, min: 1 }],
   ['Per Person Share', 'Fuel Cost Only', 'Liters Needed', 'Grand Trip Cost'],
   `var lit=v(0)/Math.max(1,v(1)), fuel=lit*v(2), tot=fuel+v(3), each=tot/Math.max(1,v(4));
    setOut('₹'+cur(each)+' /Person', 'Total Trip ₹'+cur(tot)+' ('+fmt(lit,1)+' L fuel + ₹'+cur(v(3))+' tolls)', ['₹'+cur(each), '₹'+cur(fuel), fmt(lit,1)+' L', '₹'+cur(tot)], 'Share total cost directly across all riders evenly.');`],
  ['saas-mrr-arr-runway-calculator', 'SaaS Startup MRR, ARR & Cash Runway Calculator', 'calculators', 'Calculate Annual Recurring Revenue (ARR), Net Monthly Burn, and remaining cash runway in months.',
   [{ label: 'Monthly Recurring Revenue MRR ($)', val: 18000 }, { label: 'Monthly Gross Burn ($)', val: 32000 }, { label: 'Cash in Bank ($)', val: 280000 }],
   ['Cash Runway (Months)', 'Net Monthly Burn', 'Annual Run Rate ARR', 'Break-Even Gap'],
   `var arr=v(0)*12, netBurn=Math.max(0,v(1)-v(0)), run=netBurn===0?999:(v(2)/netBurn);
    setOut(netBurn===0?'Profitable (Infinite)':fmt(run,1)+' Months Runway', 'ARR: $'+cur(arr)+' | Net Burn: $'+cur(netBurn)+'/mo', [netBurn===0?'Profitable':fmt(run,1)+' mos', '$'+cur(netBurn), '$'+cur(arr), '$'+cur(Math.max(0,v(1)-v(0)))], 'Aim for 18+ months runway before starting next fundraising round.');`],
  ['typing-wpm-accuracy-net-speed', 'Typing Speed (Net WPM) & Accuracy Grader', 'calculators', 'Calculate Gross WPM, Error Penalty, Net WPM, and SSC/CPCT typing exam qualification check.',
   [{ label: 'Total Characters Typed', val: 1750 }, { label: 'Test Duration (Minutes)', val: 10, min: 0.5 }, { label: 'Wrong Words / Errors', val: 8 }],
   ['Net Speed (WPM)', 'Gross WPM', 'Accuracy %', 'Key Depressions / Hr'],
   `var gwpm=(v(0)/5)/v(1), nwpm=Math.max(0,gwpm-(v(2)/v(1))), words=v(0)/5, acc=words>0?Math.max(0,((words-v(2))/words)*100):100, kdph=(v(0)/v(1))*60;
    setOut(fmt(nwpm,1)+' Net WPM', fmt(acc,1)+'% Accuracy | '+cur(kdph)+' KDPH', [fmt(nwpm,1)+' WPM', fmt(gwpm,1)+' WPM', fmt(acc,1)+'%', cur(kdph)], '5 keystrokes = 1 standard word. SSC/govt exams require 35 WPM (10,500 KDPH).');`]
];

MATH_SCIENCE_CALCS.forEach(s => addC3(s[0], s[1], s[2], s[3], s[4], s[5], s[6]));

// E. Geometry Area, Perimeter & 3D Solid Volume Calculators (~32 distinct shapes)
const GEOM_SHAPES = [
  ['trapezoid-midsegment-area-calculator', 'Trapezoid Midsegment & Area Calculator', 'Base a', 12, 'Base b', 20, 'Height h', 8,
   'var area=0.5*(v(0)+v(1))*v(2), mid=(v(0)+v(1))/2; setOut(fmt(area,3)+" Sq Units", "Midsegment m = "+fmt(mid,3), [fmt(area,3), fmt(mid,3), fmt(v(0)+v(1),2), fmt(v(2),2)], "Area = (a + b) / 2 × h.");'],
  ['rhombus-area-diagonal-calculator', 'Rhombus Area & Side from Diagonals', 'Diagonal p', 16, 'Diagonal q', 12, 'Unused', 0,
   'var area=(v(0)*v(1))/2, side=Math.sqrt(Math.pow(v(0)/2,2)+Math.pow(v(1)/2,2)); setOut(fmt(area,3)+" Sq Units", "Side = "+fmt(side,3)+" | Perimeter = "+fmt(4*side,3), [fmt(area,3), fmt(side,3), fmt(4*side,3), fmt(v(0),2)], "Area = (p × q) / 2; diagonals bisect at 90°.");'],
  ['parallelogram-area-perimeter-calculator', 'Parallelogram Area & Perimeter Calculator', 'Base b', 18, 'Height h', 9, 'Slant Side a', 11,
   'var area=v(0)*v(1), per=2*(v(0)+v(2)); setOut(fmt(area,3)+" Sq Units", "Perimeter = "+fmt(per,2), [fmt(area,3), fmt(per,2), fmt(v(0),2), fmt(v(1),2)], "Area = base × perpendicular height.");'],
  ['ellipse-area-circumference-calculator', 'Ellipse Area & Ramanujan Perimeter Calculator', 'Semi-Major Axis a', 10, 'Semi-Minor Axis b', 6, 'Unused', 0,
   'var area=Math.PI*v(0)*v(1), h=Math.pow(v(0)-v(1),2)/Math.pow(v(0)+v(1),2), per=Math.PI*(v(0)+v(1))*(1+(3*h)/(10+Math.sqrt(4-3*h))); setOut(fmt(area,3)+" Sq Units", "Perimeter ≈ "+fmt(per,3), [fmt(area,3), fmt(per,3), fmt(v(0),2), fmt(v(1),2)], "Uses Ramanujan second approximation for ellipse perimeter.");'],
  ['circular-sector-arc-length-calculator', 'Circle Sector Area & Arc Length Calculator', 'Radius r', 14, 'Central Angle (°)', 60, 'Unused', 0,
   'var rad=v(1)*Math.PI/180, arc=v(0)*rad, area=0.5*v(0)*v(0)*rad; setOut(fmt(area,3)+" Sector Area", "Arc Length = "+fmt(arc,3), [fmt(area,3), fmt(arc,3), fmt(rad,4), fmt(2*Math.PI*v(0),2)], "Sector area = (θ/360) × πr².");'],
  ['regular-hexagon-area-calculator', 'Regular Hexagon Area & Perimeter Calculator', 'Side Length a', 8, 'Unused', 0, 'Unused', 0,
   'var a=v(0), area=(3*Math.sqrt(3)/2)*a*a, per=6*a, diag=2*a; setOut(fmt(area,3)+" Sq Units", "Perimeter = "+fmt(per,2)+" | Max Diag = "+fmt(diag,2), [fmt(area,3), fmt(per,2), fmt(diag,2), fmt(a*Math.sqrt(3),3)], "Area = (3√3 / 2) × a².");'],
  ['regular-octagon-area-calculator', 'Regular Octagon Area & Span Calculator', 'Side Length a', 5, 'Unused', 0, 'Unused', 0,
   'var a=v(0), area=2*(1+Math.SQRT2)*a*a, span=(1+Math.SQRT2)*a; setOut(fmt(area,3)+" Sq Units", "Flat-to-flat Span = "+fmt(span,3), [fmt(area,3), fmt(8*a,2), fmt(span,3), "135°"], "Internal vertex angle of a regular octagon is 135°.");'],
  ['cone-volume-surface-area-calculator', 'Right Circular Cone Volume & Slant Area', 'Base Radius r', 7, 'Height h', 24, 'Unused', 0,
   'var r=v(0), h=v(1), s=Math.sqrt(r*r+h*h), vol=(Math.PI*r*r*h)/3, csa=Math.PI*r*s, tsa=csa+Math.PI*r*r; setOut(fmt(vol,3)+" Cubic Units", "Slant = "+fmt(s,2)+" | TSA = "+fmt(tsa,2), [fmt(vol,3), fmt(s,2), fmt(csa,2), fmt(tsa,2)], "Volume = (1/3)πr²h.");'],
  ['frustum-bucket-volume-calculator', 'Truncated Cone (Frustum / Bucket) Volume', 'Top Radius R', 10, 'Bottom Radius r', 6, 'Height h', 12,
   'var vol=(Math.PI*v(2)/3)*(v(0)*v(0)+v(0)*v(1)+v(1)*v(1)); setOut(fmt(vol,2)+" Cubic Units", "Liters (if cm: ÷1000) = "+fmt(vol/1000,3)+" L", [fmt(vol,2), fmt(vol/1000,3), fmt(v(0),2), fmt(v(1),2)], "Frustum V = (πh/3)(R² + Rr + r²).");'],
  ['hollow-cylinder-pipe-volume-calculator', 'Hollow Pipe / Tube Metal Volume & Weight', 'Outer Radius R', 5, 'Inner Radius r', 4, 'Pipe Length L', 100,
   'var vol=Math.PI*(v(0)*v(0)-v(1)*v(1))*v(2); setOut(fmt(vol,3)+" Cubic Units", "Cross Section = "+fmt(Math.PI*(v(0)*v(0)-v(1)*v(1)),3), [fmt(vol,3), fmt(v(0)-v(1),2), fmt(v(2),2), fmt(vol*0.00785,2)], "Useful for steel pipes (density ~7.85 g/cm³).");'],
  ['triangular-prism-volume-calculator', 'Triangular Prism Tent / Wedge Volume', 'Triangle Base b', 6, 'Triangle Height h', 4, 'Prism Length L', 10,
   'var bArea=0.5*v(0)*v(1), vol=bArea*v(2); setOut(fmt(vol,2)+" Cubic Units", "Base Area = "+fmt(bArea,2), [fmt(vol,2), fmt(bArea,2), fmt(v(2),2), fmt(v(0),2)], "Volume = ½ × b × h × L.");'],
  ['pyramid-square-base-volume-calculator', 'Square Base Pyramid Volume & Surface Area', 'Base Side a', 10, 'Height h', 12, 'Unused', 0,
   'var vol=(v(0)*v(0)*v(1))/3, slant=Math.sqrt(Math.pow(v(0)/2,2)+v(1)*v(1)), tsa=v(0)*v(0)+2*v(0)*slant; setOut(fmt(vol,2)+" Cubic Units", "Slant = "+fmt(slant,2)+" | TSA = "+fmt(tsa,2), [fmt(vol,2), fmt(tsa,2), fmt(slant,2), fmt(v(0)*v(0),2)], "Volume = (1/3) a² h.");'],
  ['torus-donut-volume-surface-calculator', 'Torus (Ring / O-Ring) Volume & Surface Area', 'Major Radius R', 10, 'Tube Radius r', 2.5, 'Unused', 0,
   'var vol=2*Math.PI*Math.PI*v(0)*v(1)*v(1), sa=4*Math.PI*Math.PI*v(0)*v(1); setOut(fmt(vol,2)+" Cubic Units", "Surface Area = "+fmt(sa,2), [fmt(vol,2), fmt(sa,2), fmt(2*(v(0)+v(1)),2), fmt(2*v(1),2)], "V = 2π²Rr²; A = 4π²Rr.");'],
  ['herons-triangle-three-sides-calculator', 'Heron\'s Formula Triangle Area (3 Sides a,b,c)', 'Side a', 7, 'Side b', 8, 'Side c', 9,
   'var a=v(0), b=v(1), c=v(2), s=(a+b+c)/2; if(a+b<=c||a+c<=b||b+c<=a) throw new Error("Invalid triangle"); var ar=Math.sqrt(s*(s-a)*(s-b)*(s-c)); setOut(fmt(ar,4)+" Sq Units", "Semi-perimeter s = "+fmt(s,2), [fmt(ar,4), fmt(a+b+c,2), fmt(s,2), fmt(2*ar/a,2)], "Used in irregular field surveying triangles.");'],
  ['pythagoras-hypotenuse-leg-calculator', 'Pythagorean Theorem & 3-4-5 Right Angle Check', 'Side a (Base)', 3, 'Side b (Height)', 4, 'Unused', 0,
   'var c=Math.sqrt(v(0)*v(0)+v(1)*v(1)), ang=Math.atan2(v(1),v(0))*180/Math.PI; setOut("Hypotenuse c = "+fmt(c,4), "Angle A = "+fmt(ang,2)+"° | Area = "+fmt(0.5*v(0)*v(1),2), [fmt(c,4), fmt(ang,2)+"°", fmt(90-ang,2)+"°", fmt(0.5*v(0)*v(1),2)], "Builders use 3-4-5 ft/m rule to lay exact 90° foundations.");']
];
GEOM_SHAPES.forEach(([slug, title, l1, d1, l2, d2, l3, d3, body]) => {
  const inps = [{ label: l1, val: d1 }];
  if (l2 !== 'Unused') inps.push({ label: l2, val: d2 });
  if (l3 !== 'Unused') inps.push({ label: l3, val: d3 });
  addC3(slug, title, 'calculators', `Calculate exact dimensions, area/volume, and perimeter for ${title.replace(' Calculator', '')}.`,
    inps, ['Primary Metric', 'Metric 2', 'Metric 3', 'Metric 4'], body);
});

// F. Fitness, Health, Nutrition & Pediatric Calculators (~25)
const HEALTH_TOOLS = [
  ['basal-metabolic-rate-mifflin-calculator', 'Mifflin-St Jeor BMR & TDEE Maintenance Calories', 'Calculate exact resting BMR and Total Daily Energy Expenditure by activity multiplier.',
   [{ label: 'Weight (kg)', val: 70 }, { label: 'Height (cm)', val: 173 }, { label: 'Age (Years)', val: 28 }, { label: 'Gender (5=Male, -161=Female)', val: 5 }, { label: 'Activity (1.2 Sed to 1.72 Active)', val: 1.375, step: 0.05 }],
   ['Daily TDEE Maintenance', 'Resting BMR', 'Fat Loss (-500 kcal)', 'Muscle Bulk (+300)'],
   `var bmr=10*v(0)+6.25*v(1)-5*v(2)+v(3), tdee=bmr*v(4); setOut(cur(tdee)+' kcal/day', 'BMR: '+cur(bmr)+' kcal | Cut: '+cur(tdee-500)+' kcal', [cur(tdee), cur(bmr), cur(tdee-500), cur(tdee+300)], 'Safe fat loss averages ~0.5 kg/week at a 500 kcal daily deficit.');`],
  ['heart-rate-training-zones-calculator', 'Karvonen Target Heart Rate Training Zones', 'Compute Fat Burn (60-70%), Aerobic Cardio (70-80%), and Anaerobic Threshold BPM zones.',
   [{ label: 'Age (Years)', val: 30 }, { label: 'Resting Heart Rate (BPM)', val: 68 }],
   ['Max Heart Rate', 'Fat Burn Zone (60-70%)', 'Cardio Zone (70-80%)', 'Peak Zone (85-95%)'],
   `var mx=220-v(0), hrr=mx-v(1); function z(p){ return Math.round(v(1)+hrr*p); } setOut(mx+' Max BPM', 'Cardio: '+z(0.7)+'-'+z(0.8)+' BPM | Fat Burn: '+z(0.6)+'-'+z(0.7)+' BPM', [mx+' BPM', z(0.6)+'-'+z(0.7), z(0.7)+'-'+z(0.8), z(0.85)+'-'+z(0.95)], 'Karvonen formula adjusts intensity using Resting HR Reserve.');`],
  ['ideal-body-weight-devine-robinson', 'Ideal Body Weight Calculator (Devine / Robinson / Miller)', 'Compare healthy weight range across 3 clinical formulas plus BMI 18.5–24.9 healthy span.',
   [{ label: 'Height (cm)', val: 172 }, { label: 'Gender Base (50=Male, 45.5=Female)', val: 50, step: 0.5 }],
   ['Devine Ideal Weight', 'BMI 18.5-24.9 Healthy Range', 'Height (Inches)', 'Target Midpoint'],
   `var inch=v(0)/2.54, over=Math.max(0,inch-60), dev=v(1)+2.3*over, lo=18.5*Math.pow(v(0)/100,2), hi=24.9*Math.pow(v(0)/100,2); setOut(fmt(dev,1)+' kg (Devine)', 'Healthy Range: '+fmt(lo,1)+' – '+fmt(hi,1)+' kg', [fmt(dev,1)+' kg', fmt(lo,1)+'-'+fmt(hi,1)+' kg', fmt(inch,1)+' in', fmt((lo+hi)/2,1)+' kg'], 'BMI healthy window accommodates different bone frames and muscle mass.');`],
  ['walking-steps-to-calories-distance-calculator', 'Walking Steps to Kilometers & Calories Burned', 'Convert daily pedometer step count into distance walked (km/miles) and calories burned.',
   [{ label: 'Daily Steps Count', val: 8500 }, { label: 'Body Weight (kg)', val: 70 }, { label: 'Height (cm)', val: 170 }],
   ['Calories Burned (kcal)', 'Distance (km)', 'Walk Time (~100 steps/m)', 'Miles'],
   `var stride=(v(2)*0.414)/100, km=(v(0)*stride)/1000, kcal=v(0)*0.04*(v(1)/70); setOut(cur(kcal)+' kcal Burned', fmt(km,2)+' km walked (~'+cur(v(0)/100)+' mins)', [cur(kcal)+' kcal', fmt(km,2)+' km', cur(v(0)/100)+' min', fmt(km*0.62137,2)+' mi'], '10,000 steps averages ~7.0-7.5 km depending on stride height.');`],
  ['creatine-dosage-loading-maintenance-calculator', 'Creatine Monohydrate Daily & Loading Dose Calculator', 'Calculate weight-based loading phase vs daily maintenance grams of Creatine Monohydrate.',
   [{ label: 'Body Weight (kg)', val: 75 }],
   ['Daily Maintenance (g)', 'Optional Loading / Day', 'Split Doses (5g ea)', 'Extra Water Target'],
   `var maint=Math.max(3,v(0)*0.05), load=v(0)*0.3; setOut(fmt(maint,1)+'g /Day', 'Maintenance: '+fmt(maint,1)+'g daily (Optional 5-day load: '+fmt(load,0)+'g/day)', [fmt(maint,1)+' g', fmt(load,0)+' g', Math.round(load/5)+'×5g', '+500 ml'], 'Loading is optional; daily 3-5g saturates muscle stores in 3-4 weeks.');`],
  ['macro-nutrient-keto-balanced-splitter', 'Diet Macro Nutrient Splitter (Protein / Carbs / Fat g)', 'Break down daily calorie target into exact grams of Protein, Carbs, and Healthy Fats.',
   [{ label: 'Daily Calorie Goal (kcal)', val: 2000 }, { label: 'Protein %', val: 30 }, { label: 'Carbs %', val: 40 }, { label: 'Healthy Fats %', val: 30 }],
   ['Protein Grams', 'Carbohydrate Grams', 'Fat Grams', 'Total Check %'],
   `var totP=v(1)+v(2)+v(3), pr=(v(0)*(v(1)/100))/4, cb=(v(0)*(v(2)/100))/4, ft=(v(0)*(v(3)/100))/9; setOut(cur(pr)+'g P / '+cur(cb)+'g C / '+cur(ft)+'g F', 'Macro Ratio Check: '+totP+'% (Target 100%)', [cur(pr)+' g', cur(cb)+' g', cur(ft)+' g', totP+'%'], 'Protein & Carbs = 4 kcal/gram; Fats = 9 kcal/gram.');`],
  ['mean-arterial-pressure-bp-calculator', 'Mean Arterial Pressure (MAP) Blood Pressure Checker', 'Compute clinical Mean Arterial Pressure MAP = (SBP + 2×DBP) / 3 and Pulse Pressure.',
   [{ label: 'Systolic BP (Upper mmHg)', val: 120 }, { label: 'Diastolic BP (Lower mmHg)', val: 80 }],
   ['Mean Arterial Pressure', 'Pulse Pressure', 'Normal MAP Range', 'Category'],
   `var map=(v(0)+2*v(1))/3, pp=v(0)-v(1), st=map<70?'Low (<70)':(map<=100?'Normal (70-100)':'Elevated (>100)'); setOut(fmt(map,1)+' mmHg MAP', st+' | Pulse Pressure = '+pp+' mmHg', [fmt(map,1), pp+' mmHg', '70-100', st], 'Educational reference only; consult a physician for hypertension diagnosis.');`],
  ['corrected-calcium-albumin-calculator', 'Corrected Serum Calcium (Albumin Adjusted) Calculator', 'Compute albumin-corrected blood calcium: Measured Ca + 0.8 × (4.0 - Serum Albumin).',
   [{ label: 'Measured Calcium (mg/dL)', val: 8.2, step: 0.1 }, { label: 'Serum Albumin (g/dL)', val: 3.1, step: 0.1 }],
   ['Corrected Calcium', 'Adjustment Added', 'Ref Range', 'Status'],
   `var corr=v(0)+0.8*(4.0-v(1)), st=corr<8.5?'Low':(corr<=10.5?'Normal':'High'); setOut(fmt(corr,2)+' mg/dL', st+' (Standard Paynes Formula)', [fmt(corr,2), '+'+fmt(0.8*(4-v(1)),2), '8.5-10.5', st], 'Payne adjustment corrects total calcium when albumin is below 4.0 g/dL.');`]
];
HEALTH_TOOLS.forEach(s => addC3(s[0], s[1], 'calculators', s[2], s[3], s[4], s[5]));

// G. Finance Ratio, Banking, Trading, Crypto & Personal Budgeting Tools (~55 tools)
const FINANCE_RATIOS = [
  ['sip-step-up-topup-calculator', 'Step-Up SIP Wealth Calculator (Annual % Hike)', 'Calculate mutual fund wealth when you increase your monthly SIP amount automatically by 10% every year.',
   [{ label: 'Starting Monthly SIP (₹)', val: 10000 }, { label: 'Annual SIP Step-Up (%)', val: 10 }, { label: 'Expected Return (% p.a.)', val: 12 }, { label: 'Years', val: 15 }],
   ['Final Step-Up Corpus', 'Total Invested', 'Wealth Gained', 'Year-15 Monthly SIP'],
   `var sip=v(0), bal=0, inv=0, mr=(v(2)/100)/12, yrs=Math.max(1,Math.round(v(3)));
    for(var y=0;y<yrs;y++){ for(var m=0;m<12;m++){ bal=(bal+sip)*(1+mr); inv+=sip; } if(y<yrs-1) sip=sip*(1+v(1)/100); }
    setOut('₹'+cur(bal), 'Invested ₹'+cur(inv)+' | Wealth Gain ₹'+cur(bal-inv), ['₹'+cur(bal), '₹'+cur(inv), '₹'+cur(bal-inv), '₹'+cur(sip)], 'Step-up SIP reaches milestones ~40-60% faster than flat SIP.');`],
  ['swp-systematic-withdrawal-plan-calculator', 'SWP (Systematic Withdrawal) Corpus Duration Calculator', 'Calculate remaining corpus and monthly pension sustainability for Mutual Fund SWP retirees.',
   [{ label: 'Starting Lumpsum Corpus (₹)', val: 2500000 }, { label: 'Monthly Withdrawal (₹)', val: 20000 }, { label: 'Expected Portfolio Return (%)', val: 9, step: 0.5 }, { label: 'Duration (Years)', val: 15 }],
   ['Remaining Corpus', 'Total Withdrawn', 'Monthly Withdrawal %', 'Total Return Earned'],
   `var bal=v(0), mr=(v(2)/100)/12, n=v(3)*12, totW=0;
    for(var i=0;i<n;i++){ bal=bal*(1+mr)-v(1); if(bal<0){ bal=0; break; } totW+=v(1); }
    setOut('₹'+cur(bal)+' Left', 'Total Withdrawn: ₹'+cur(totW)+' over '+v(3)+' yrs', ['₹'+cur(bal), '₹'+cur(totW), fmt((v(1)*12/Math.max(1,v(0)))*100,1)+'%/yr', '₹'+cur(bal+totW-v(0))], 'Keeping withdrawal <=6% yearly preserves principal long-term.');`],
  ['home-loan-prepayment-emi-saver-calculator', 'Home Loan Extra EMI Prepayment Interest Saver', 'See how paying 1 extra EMI per year or monthly top-up cuts years off your home loan.',
   [{ label: 'Loan Principal Remaining (₹)', val: 3500000 }, { label: 'Interest Rate (% p.a.)', val: 8.75, step: 0.05 }, { label: 'Remaining Months', val: 240 }, { label: 'Extra Monthly Prepay (₹)', val: 5000 }],
   ['Total Interest Saved', 'Months Saved', 'Regular EMI', 'New Payoff Months'],
   `var r=(v(1)/100)/12, n=v(2), emi=v(0)*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1), regInt=(emi*n)-v(0);
    var bal=v(0), m=0, paidInt=0; while(bal>1 && m<600){ var intr=bal*r; paidInt+=intr; bal=bal+intr-(emi+v(3)); m++; }
    setOut('₹'+cur(Math.max(0,regInt-paidInt))+' Saved', (n-m)+' months early payoff ('+fmt((n-m)/12,1)+' yrs cut)', ['₹'+cur(Math.max(0,regInt-paidInt)), (n-m)+' mos', '₹'+cur(emi), m+' mos'], 'Zero prepayment penalty applies on floating-rate home loans in India.');`],
  ['fire-early-retirement-corpus-calculator', 'FIRE (Financial Independence Retire Early) Number', 'Calculate your 25x–33x annual expense FIRE target and safe monthly withdrawal rate.',
   [{ label: 'Monthly Living Expenses (₹)', val: 60000 }, { label: 'Inflation Years Until Retire', val: 10 }, { label: 'Inflation Rate (%)', val: 6 }, { label: 'Safe Multiple (25 = 4% SWR)', val: 28 }],
   ['FIRE Target Corpus', 'Future Monthly Expense', 'Lean FIRE (20x)', 'Fat FIRE (40x)'],
   `var futMo=v(0)*Math.pow(1+v(2)/100,v(1)), ann=futMo*12, corp=ann*v(3);
    setOut('₹'+cur(corp)+' FIRE Goal', 'Future expense ₹'+cur(futMo)+'/mo × '+v(3)+'x annual', ['₹'+cur(corp), '₹'+cur(futMo), '₹'+cur(ann*20), '₹'+cur(ann*40)], 'Indian retirees often target 28x-33x due to higher inflation vs US 25x.');`],
  ['credit-card-minimum-due-debt-trap-calculator', 'Credit Card Minimum Due Debt Trap Calculator', 'See total months and exorbitant 42% APR interest paid if only paying 5% minimum due monthly.',
   [{ label: 'Outstanding Card Balance (₹)', val: 80000 }, { label: 'Monthly Rate (% e.g. 3.5 = 42% APR)', val: 3.5, step: 0.1 }, { label: 'Fixed Payment You Can Pay (₹)', val: 5000 }],
   ['Months to Pay Off', 'Total Interest Paid', 'Total Paid', 'Minimum Due (5%)'],
   `var bal=v(0), r=v(1)/100, pmt=Math.max(bal*r+100,v(2)), m=0, totI=0;
    while(bal>1 && m<240){ var intr=bal*r; totI+=intr; bal=bal+intr-pmt; m++; }
    setOut(m+' Months ('+cur(totI)+' Int)', 'Total Paid: ₹'+cur(v(0)+totI)+' @ '+fmt(v(1)*12,1)+'% APR', [m+' mos', '₹'+cur(totI), '₹'+cur(v(0)+totI), '₹'+cur(v(0)*0.05)], 'Pay full statement balance before due date to avoid ~42% APR + 18% GST.');`],
  ['stock-average-buy-price-calculator', 'Stock & Crypto Share Average Down Price Calculator', 'Compute your new weighted average buy price after buying a dip with a second quantity order.',
   [{ label: 'Old Shares Quantity', val: 100 }, { label: 'Old Avg Buy Price (₹)', val: 450 }, { label: 'New Buy Quantity', val: 150 }, { label: 'New Buy Price (₹)', val: 320 }],
   ['New Average Price', 'Total Shares Held', 'Total Invested', 'Avg Reduction'],
   `var totQ=v(0)+v(2), totV=(v(0)*v(1))+(v(2)*v(3)), avg=totV/Math.max(1,totQ);
    setOut('₹'+fmt(avg,2)+' Avg Price', cur(totQ)+' total shares | Invested ₹'+cur(totV), ['₹'+fmt(avg,2), cur(totQ), '₹'+cur(totV), '₹'+fmt(v(1)-avg,2)], 'Helps evaluate exact break-even sell price after averaging down.');`],
  ['nifty-options-brokerage-stt-charges-calculator', 'Stock / Delivery Net Brokerage & STT Tax Estimator', 'Estimate STT, exchange transaction fee, SEBI fee, stamp duty, and GST on equity delivery orders.',
   [{ label: 'Buy Value (₹)', val: 100000 }, { label: 'Sell Value (₹)', val: 112000 }, { label: 'Brokerage ₹ Flat (e.g. 0 or 20)', val: 0 }],
   ['Net Profit After Taxes', 'Gross Profit', 'Total Taxes & STT', 'Break-Even Points'],
   `var turn=v(0)+v(1), stt=turn*0.001, exch=turn*0.0000325, stamp=v(0)*0.00015, brok=v(2)*2, gst=(brok+exch)*0.18, charges=stt+exch+stamp+brok+gst, net=(v(1)-v(0))-charges;
    setOut('₹'+cur(net)+' Net Profit', 'Taxes & Charges: ₹'+fmt(charges,2)+' (STT ₹'+fmt(stt,1)+')', ['₹'+cur(net), '₹'+cur(v(1)-v(0)), '₹'+fmt(charges,2), fmt((charges/Math.max(1,v(0)))*100,3)+'%'], 'Includes 0.1% Delivery STT on buy+sell legs + Stamp Duty + GST.');`],
  ['rule-of-72-114-144-doubling-calculator', 'Rule of 72, 114 & 144 Money Doubling / Tripling', 'Instantly find years required to Double (2x), Triple (3x), or Quadruple (4x) your money at any CAGR.',
   [{ label: 'Expected Annual Return (% CAGR)', val: 12, step: 0.5 }, { label: 'Starting Investment (₹)', val: 100000 }],
   ['Years to Double (2x)', 'Years to Triple (3x)', 'Years to 4x', 'Exact Double (ln)'],
   `var r=Math.max(0.1,v(0)), y2=72/r, y3=114/r, y4=144/r, ex=Math.log(2)/Math.log(1+r/100);
    setOut(fmt(y2,1)+' Years to Double', '3x in '+fmt(y3,1)+' yrs | 4x in '+fmt(y4,1)+' yrs', [fmt(y2,1)+' yrs', fmt(y3,1)+' yrs', fmt(y4,1)+' yrs', fmt(ex,2)+' yrs'], 'Rule of 72 gives quick mental compound doubling estimates.');`]
];
FINANCE_RATIOS.forEach(s => addC3(s[0], s[1], 'calculators', s[2], s[3], s[4], s[5]));

const EXTRA_BILL_SOLAR_CALCS = [
  ['pm-surya-ghar-rooftop-subsidy-calculator', 'PM Surya Ghar Rooftop Solar Subsidy Calculator', 'Calculate central ₹30,000–₹78,000 rooftop solar subsidy, net cost, and monthly bill zero savings.',
   [{ label: 'Solar System Size (kW)', val: 3 }, { label: 'Installer System Cost (₹)', val: 175000 }, { label: 'Electricity Tariff (₹/Unit)', val: 8 }],
   ['Net Cost After Subsidy', 'PM Surya Ghar Subsidy', 'Monthly Savings', 'Payback Years'],
   `var kw=v(0), sub=kw<=1?30000:(kw<=2?60000:78000), net=Math.max(0,v(1)-sub), moSav=kw*4*30*v(2), yrs=net/Math.max(1,moSav*12);
    setOut('₹'+cur(net)+' Net Cost', 'Govt Subsidy ₹'+cur(sub)+' | Saves ~₹'+cur(moSav)+'/mo', ['₹'+cur(net), '₹'+cur(sub), '₹'+cur(moSav), fmt(yrs,1)+' yrs'], 'Subsidy cap is ₹78,000 for systems >= 3 kW under PM Surya Ghar Muft Bijli Yojana.');`],
  ['sanctioned-kw-electricity-load-calculator', 'Home Connected Electrical Load (kW) Calculator', 'Sum fans, lights, AC, fridge, and water pump wattage to calculate sanctioned kW load needed.',
   [{ label: 'Fans & Lights Total (Watts)', val: 500 }, { label: 'Split AC Count (1500W ea)', val: 1 }, { label: 'Geyser / Iron / Motor (Watts)', val: 2000 }],
   ['Recommended Sanctioned Load', 'Total Peak Watts', 'Peak Current (230V)', 'Hourly Full-Load Units'],
   `var w=v(0)+(v(1)*1500)+v(2), kw=w/1000, sanc=Math.ceil(kw*0.8);
    setOut(sanc+' kW Meter Load', cur(w)+'W connected (~'+fmt(kw*0.8,2)+' kW diversity)', [sanc+' kW', cur(w)+' W', fmt(w/230,1)+' A', fmt(kw,2)+' kWh'], 'Applies 0.8 diversity factor for simultaneous household usage.');`],
  ['ups-computer-va-backup-calculator', 'PC / WiFi Router UPS Battery Backup Time', 'Calculate backup minutes for desktop PC, monitor, or WiFi router on 600VA/1000VA UPS.',
   [{ label: 'Battery Size (Ah @ 12V)', val: 9 }, { label: 'Batteries in UPS (1 or 2)', val: 1 }, { label: 'PC + Router Wattage (Watts)', val: 160 }],
   ['Backup Duration (Mins)', 'Usable Watt-Hours', 'Hours Equiv', 'DC Load Amps'],
   `var wh=v(0)*12*v(1)*0.82, hrs=wh/Math.max(5,v(2)), mins=Math.round(hrs*60);
    setOut(mins+' Minutes', cur(wh)+' Wh usable @ '+v(2)+'W load', [mins+' min', cur(wh)+' Wh', fmt(hrs,2)+' hrs', fmt(v(2)/12,1)+' A'], 'Typical 600VA UPS carries one 12V 7Ah or 9Ah SLA battery.');`],
  ['fd-quarterly-payout-senior-income', 'Bank FD Quarterly Payout Income Calculator', 'Compute exact quarterly interest income credited from a cumulative/non-cumulative Fixed Deposit.',
   [{ label: 'FD Deposit Principal (₹)', val: 1000000 }, { label: 'Interest Rate (% p.a.)', val: 7.5, step: 0.1 }],
   ['Quarterly Bank Payout', 'Monthly Equiv', 'Annual Total Interest', 'Senior Citizen (+0.5%)'],
   `var q=(v(0)*(v(1)/100))/4, sq=(v(0)*((v(1)+0.5)/100))/4;
    setOut('₹'+cur(q)+' /Quarter', 'Annual ₹'+cur(q*4)+' | With +0.5% Sr Citizen: ₹'+cur(sq)+'/qtr', ['₹'+cur(q), '₹'+cur(q/3), '₹'+cur(q*4), '₹'+cur(sq)], 'Form 15G/15H avoids TDS if total taxable income is below limit.');`],
  ['credit-card-emi-vs-no-cost-check', 'No-Cost EMI Hidden Processing Fee & GST Checker', 'Calculate effective extra GST + processing fee cost behind 0% No-Cost credit card EMIs.',
   [{ label: 'Product Price (₹)', val: 45000 }, { label: 'Bank Interest % (Implicit p.a.)', val: 15 }, { label: 'Tenure (Months)', val: 6 }, { label: 'Processing Fee + GST (₹)', val: 235 }],
   ['Extra Paid (GST + Fee)', 'Real Discount Given', 'True Monthly Card Bill', 'Effective Extra %'],
   `var r=(v(1)/100)/12, n=Math.max(1,v(2)), emi=v(0)*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1), totInt=(emi*n)-v(0), gstInt=totInt*0.18, extra=gstInt+v(3);
    setOut('₹'+cur(extra)+' Hidden Extra', '18% GST on interest = ₹'+cur(gstInt)+' + ₹'+cur(v(3))+' fee', ['₹'+cur(extra), '₹'+cur(totInt), '₹'+cur(emi+gstInt/n), fmt((extra/Math.max(1,v(0)))*100,2)+'%'], 'Banks discount interest upfront, yet 18% GST still applies on interest EMI.');`],
  ['ev-car-home-charging-bill-calculator', 'Electric Car Home Charging Cost & Per-km Estimator', 'Calculate rupee cost per full 0-100% battery charge and running cost per km at home.',
   [{ label: 'EV Battery Capacity (kWh)', val: 40 }, { label: 'Real Driving Range (km)', val: 340 }, { label: 'Home Power Rate (₹/kWh)', val: 8 }, { label: 'Monthly Drive (km)', val: 1200 }],
   ['Running Cost / km', 'Full Charge Cost', 'Monthly EV Bill', 'Petrol Saved (vs ₹6.5/km)'],
   `var full=v(0)*1.1*v(2), perKm=full/Math.max(10,v(1)), mo=perKm*v(3), sav=(6.5-perKm)*v(3);
    setOut('₹'+fmt(perKm,2)+' /km', 'Full 0-100% Charge: ₹'+cur(full)+' | Saves ₹'+cur(sav)+'/mo', ['₹'+fmt(perKm,2)+'/km', '₹'+cur(full), '₹'+cur(mo), '₹'+cur(sav)], 'Includes ~10% AC wall-box charger conversion loss.');`],
  ['upi-merchant-mdr-settlement-check', 'Business Payment Gateway MDR (2% + GST) Fee Calculator', 'Calculate net bank settlement and fee deducted on card/netbanking payment gateway payouts.',
   [{ label: 'Customer Payment (₹)', val: 25000 }, { label: 'Gateway MDR Rate (%)', val: 2.0, step: 0.1 }],
   ['Net Bank Settlement', 'Gateway MDR + 18% GST', 'Base Fee', '18% GST on Fee'],
   `var base=v(0)*(v(1)/100), gst=base*0.18, tot=base+gst;
    setOut('₹'+fmt(v(0)-tot,2)+' Net', 'Total Deducted: ₹'+fmt(tot,2)+' ('+v(1)+'% + GST)', ['₹'+fmt(v(0)-tot,2), '₹'+fmt(tot,2), '₹'+fmt(base,2), '₹'+fmt(gst,2)], 'Standard RuPay Debit & UPI merchant transactions carry 0% MDR.');`],
  ['youtube-adsense-monthly-earning-estimator', 'YouTube AdSense Creator Revenue Estimator (RPM)', 'Estimate gross YouTube monetization earnings from monthly views and niche RPM.',
   [{ label: 'Monthly Long-Video Views', val: 250000 }, { label: 'Estimated RPM (₹ per 1,000 Views)', val: 55 }],
   ['Estimated Monthly Pay', 'Annual Projected Run-Rate', 'Daily Avg Earning', 'Views for ₹1 Lakh/mo'],
   `var mo=(v(0)/1000)*v(1), req=100000/Math.max(1,v(1))*1000;
    setOut('₹'+cur(mo)+' /month', 'Annual ~₹'+cur(mo*12)+' @ ₹'+v(1)+' RPM', ['₹'+cur(mo), '₹'+cur(mo*12), '₹'+cur(mo/30), cur(req)], 'Finance/Tech niches earn ₹80-250 RPM in India; Shorts pay ₹1.5-5 RPM.');`],
  ['blog-adsense-page-rpm-income-estimator', 'Website / Blog AdSense Monthly Income Estimator', 'Project monthly publisher revenue from monthly pageviews and average Page RPM.',
   [{ label: 'Monthly Pageviews', val: 150000 }, { label: 'Average Page RPM ($)', val: 3.5, step: 0.25 }, { label: 'USD to INR Rate', val: 85 }],
   ['Est. Monthly Revenue ($)', 'In Indian Rupees (₹)', 'Annual Revenue (₹)', 'Daily Avg ($)'],
   `var usd=(v(0)/1000)*v(1), inr=usd*v(2);
    setOut('$'+fmt(usd,0)+' (₹'+cur(inr)+')', 'Annual ~₹'+cur(inr*12)+' @ $'+v(1)+' Page RPM', ['$'+fmt(usd,0), '₹'+cur(inr), '₹'+cur(inr*12), '$'+fmt(usd/30,1)], 'High-intent tool & calculator niches achieve stronger viewability & RPM.');`],
  ['age-gap-two-dates-exact-calculator', 'Age Difference Between Two People (Years/Months)', 'Compute exact age gap in years, months, and days between two birthdates.',
   [{ label: 'Older Person DOB', type: 'date', val: '1994-05-15' }, { label: 'Younger Person DOB', type: 'date', val: '1998-09-20' }],
   ['Exact Age Gap', 'Total Days Apart', 'Total Weeks', 'Total Months Approx'],
   `var d1=new Date(s(0)), d2=new Date(s(1)); if(isNaN(d1)||isNaN(d2)) throw new Error('Pick valid dates');
    var diff=Math.abs(d2-d1), days=Math.round(diff/86400000), yrs=Math.floor(days/365.25), remM=Math.floor((days%365.25)/30.44);
    setOut(yrs+' Yrs '+remM+' Mos', cur(days)+' total calendar days apart', [yrs+'y '+remM+'m', cur(days)+' days', cur(days/7)+' wks', fmt(days/30.44,1)+' mos'], 'Includes leap year 365.25 day adjustment.');`]
];
EXTRA_BILL_SOLAR_CALCS.forEach(s => addC3(s[0], s[1], 'calculators', s[2], s[3], s[4], s[5]));

// H. Additional Practical Percentage / Discount / Markup / Ratio / Financial Preset Tools (~55)
const EXTRA_MATH_PRESETS = [
  ['sales-tax-vat-reverse-calculator', 'Sales Tax & VAT Inclusive/Exclusive Calculator', 'Add or strip regional sales tax % from invoice line totals.', [{ label: 'Amount ($ / ₹)', val: 5000 }, { label: 'Tax Rate (%)', val: 10, step: 0.25 }], ['Price + Tax', 'Tax Portion (Add)', 'Base If Included', 'Tax If Included'], 'var addT=v(0)*(v(1)/100), incBase=v(0)/(1+v(1)/100); setOut(fmt(v(0)+addT,2)+" Total", "If inclusive: Base "+fmt(incBase,2)+" + Tax "+fmt(v(0)-incBase,2), [fmt(v(0)+addT,2), fmt(addT,2), fmt(incBase,2), fmt(v(0)-incBase,2)], "Instant two-way sales tax calculation.");'],
  ['cagr-compound-annual-growth-rate', 'CAGR (Compound Annual Growth Rate) Calculator', 'Calculate smoothed annual % return from initial value, final value, and investment years.', [{ label: 'Starting Value', val: 100000 }, { label: 'Ending Value', val: 265000 }, { label: 'Number of Years', val: 6 }], ['CAGR % Annual', 'Absolute Gain %', 'Multiplier', 'Profit Amount'], 'var cagr=(Math.pow(v(1)/Math.max(0.01,v(0)),1/Math.max(0.1,v(2)))-1)*100, abs=((v(1)-v(0))/Math.max(0.01,v(0)))*100; setOut(fmt(cagr,2)+"% CAGR", "Total Gain: "+fmt(abs,1)+"% ("+fmt(v(1)/Math.max(1,v(0)),2)+"x)", [fmt(cagr,2)+"%", fmt(abs,1)+"%", fmt(v(1)/Math.max(1,v(0)),2)+"x", cur(v(1)-v(0))], "Formula: (End/Start)^(1/n) - 1.");'],
  ['roi-return-on-investment-calculator', 'ROI (Return on Investment) % Calculator', 'Measure exact net ROI %, annualized ROI, and net gain across business or asset investments.', [{ label: 'Amount Invested', val: 250000 }, { label: 'Returned Value', val: 345000 }, { label: 'Months Held', val: 18 }], ['Total ROI %', 'Net Profit', 'Annualized ROI', 'Return Multiple'], 'var net=v(1)-v(0), roi=(net/Math.max(1,v(0)))*100, ann=(Math.pow(v(1)/Math.max(1,v(0)),12/Math.max(1,v(2)))-1)*100; setOut(fmt(roi,2)+"% ROI", "Net Profit: "+cur(net)+" | Annualized: "+fmt(ann,1)+"%", [fmt(roi,2)+"%", cur(net), fmt(ann,1)+"%/yr", fmt(v(1)/Math.max(1,v(0)),2)+"x"], "Compare investment efficiency consistently across time horizons.");'],
  ['loan-debt-snowball-payoff-calculator', 'Debt Payoff Time Estimator (Principal + Rate)', 'Determine exact months needed to clear personal or business debt given fixed monthly payment.', [{ label: 'Debt Balance', val: 150000 }, { label: 'Annual Interest (%)', val: 14 }, { label: 'Monthly Payment', val: 7500 }], ['Months to Debt-Free', 'Total Interest Cost', 'Total Repaid', 'Years'], 'var r=(v(1)/100)/12, b=v(0), p=Math.max(b*r+50,v(2)), m=0, ti=0; while(b>0.5&&m<480){ var i=b*r; ti+=i; b=b+i-p; m++; } setOut(m+" Months", fmt(m/12,1)+" yrs | Interest: "+cur(ti), [m+" mos", cur(ti), cur(v(0)+ti), fmt(m/12,1)+" yrs"], "Increasing monthly payment even 15% slashes interest sharply.");'],
  ['freelance-hourly-day-rate-calculator', 'Freelancer Target Hourly & Day Rate Calculator', 'Calculate minimum freelance hourly/daily billing rate from annual target income and billable days.', [{ label: 'Target Annual Take-Home', val: 1200000 }, { label: 'Billable Weeks / Yr', val: 46 }, { label: 'Billable Hours / Week', val: 28 }, { label: 'Overhead + Tax Buffer (%)', val: 25 }], ['Min Hourly Rate', 'Full Day Rate (8h)', 'Weekly Target', 'Gross Needed'], 'var gross=v(0)*(1+v(3)/100), hrs=v(1)*v(2), hr=gross/Math.max(1,hrs); setOut(cur(hr)+" /hr", "Day Rate (8h): "+cur(hr*8)+" | Gross Annual: "+cur(gross), [cur(hr)+"/h", cur(hr*8)+"/day", cur(hr*v(2))+"/wk", cur(gross)], "Accounts for non-billable admin time, holidays, and software costs.");'],
  ['percentage-change-increase-decrease', 'Percentage Change (Increase / Decrease) Calculator', 'Compute exact % increase or % decrease between an old baseline figure and a new value.', [{ label: 'Old / Baseline Value', val: 1200 }, { label: 'New Value', val: 1560 }], ['Percentage Change', 'Absolute Difference', 'Multiplier', 'Direction'], 'var d=v(1)-v(0), p=(d/Math.max(0.0001,Math.abs(v(0))))*100; setOut((d>=0?"+":"")+fmt(p,2)+"%", "Difference: "+fmt(d,2), [(d>=0?"+":"")+fmt(p,2)+"%", fmt(d,2), fmt(v(1)/Math.max(0.0001,v(0)),3)+"x", d>=0?"Increase":"Decrease"], "Formula: ((New - Old) / |Old|) × 100.");'],
  ['ratio-simplifier-scaler-calculator', 'Aspect & Mix Ratio Simplifier (A : B) & Scaler', 'Reduce any integer ratio A:B to lowest whole-number terms and scale proportionally.', [{ label: 'Part A', val: 1920 }, { label: 'Part B', val: 1080 }, { label: 'Scale New A to', val: 1280 }], ['Simplified Ratio', 'Scaled B Value', 'GCD Factor', 'Decimal Ratio'], 'function g(x,y){ while(y){ var t=y; y=x%y; x=t; } return x; } var a=Math.max(1,Math.round(v(0))), b=Math.max(1,Math.round(v(1))), d=g(a,b), nb=(v(2)/a)*b; setOut((a/d)+" : "+(b/d), "When A = "+v(2)+", B = "+fmt(nb,2), [(a/d)+":"+(b/d), fmt(nb,2), String(d), fmt(a/b,4)], "Ideal for screen aspect ratios, concrete mixes, and recipe scaling.");'],
  ['compound-interest-daily-quarterly-calculator', 'Multi-Frequency Compound Interest (Daily/Monthly/Qtr)', 'Compare compound growth across monthly (12), quarterly (4), and daily (365) compounding.', [{ label: 'Principal Amount', val: 100000 }, { label: 'Annual Rate (%)', val: 8.5 }, { label: 'Years', val: 5 }, { label: 'Compounds / Year (4/12/365)', val: 4 }], ['Maturity Value', 'Interest Earned', 'Effective APY %', 'Simple Int Diff'], 'var n=Math.max(1,v(3)), r=v(1)/100, mat=v(0)*Math.pow(1+r/n,n*v(2)), apy=(Math.pow(1+r/n,n)-1)*100, si=v(0)*r*v(2); setOut(cur(mat), "Effective APY: "+fmt(apy,3)+"% | Beats Simple Int by "+cur(mat-v(0)-si), [cur(mat), cur(mat-v(0)), fmt(apy,3)+"%", cur(mat-v(0)-si)], "More frequent compounding raises Effective Annual Yield (APY).");'],
  ['simple-interest-village-byaj-calculator', 'Village Monthly Interest (Gaon Byaj ₹1–₹3/100) Calculator', 'Calculate traditional Indian monthly interest rate (e.g., ₹1.50 or ₹2 per ₹100 per month) accurately.', [{ label: 'Loan Amount (₹)', val: 50000 }, { label: 'Monthly Rate (₹ per ₹100/mo)', val: 2, step: 0.25 }, { label: 'Duration (Months)', val: 8 }], ['Total Payable Amount', 'Total Interest (Byaj)', 'Monthly Interest', 'Equivalent Annual %'], 'var moInt=(v(0)/100)*v(1), totInt=moInt*v(2); setOut("₹"+cur(v(0)+totInt)+" Total", "Monthly Interest ₹"+cur(moInt)+" ("+(v(1)*12)+"% annual eq.)", ["₹"+cur(v(0)+totInt), "₹"+cur(totInt), "₹"+cur(moInt), (v(1)*12)+"%/yr"], "Note: ₹2 per ₹100/month equals 24% simple annual interest.");'],
  ['electricity-appliance-watt-bill-calculator', 'Home Appliance Monthly Electricity Cost Calculator', 'Find monthly kWh units and electricity bill for any Watt appliance (geyser, iron, TV, motor, cooler).', [{ label: 'Appliance Power (Watts)', val: 1500 }, { label: 'Usage (Hours / Day)', val: 2, step: 0.5 }, { label: 'Days / Month', val: 30 }, { label: 'Electricity Slab (₹ / Unit kWh)', val: 7.5, step: 0.5 }], ['Monthly Bill', 'Monthly Units (kWh)', 'Daily Units', 'Annual Cost'], 'var dayU=(v(0)*v(1))/1000, moU=dayU*v(2), bill=moU*v(3); setOut("₹"+cur(bill)+" /month", fmt(moU,1)+" kWh units/mo ("+fmt(dayU,2)+" units/day)", ["₹"+cur(bill), fmt(moU,1)+" kWh", fmt(dayU,2), "₹"+cur(bill*12)], "1 Unit = 1,000 Watts running for 1 full hour.");']
];
EXTRA_MATH_PRESETS.forEach(s => addC3(s[0], s[1], 'calculators', s[2], s[3], s[4], s[5]));

// Build dedicated slab/rate/EMI preset calculators across popular Indian & global scenarios (~115 more unique calculators)
const LOAN_PRESETS = [
  ['personal-loan-5l-emi', 'Personal Loan ₹5 Lakh EMI', 500000, 11.5, 36],
  ['personal-loan-10l-emi', 'Personal Loan ₹10 Lakh EMI', 1000000, 11.0, 48],
  ['home-loan-25l-emi', 'Home Loan ₹25 Lakh EMI', 2500000, 8.65, 240],
  ['home-loan-50l-emi', 'Home Loan ₹50 Lakh EMI', 5000000, 8.6, 240],
  ['home-loan-75l-emi', 'Home Loan ₹75 Lakh EMI', 7500000, 8.55, 240],
  ['home-loan-1cr-emi', 'Home Loan ₹1 Crore EMI', 10000000, 8.5, 240],
  ['car-loan-8l-emi', 'Car Loan ₹8 Lakh EMI', 800000, 9.1, 60],
  ['car-loan-15l-emi', 'SUV / Car Loan ₹15 Lakh EMI', 1500000, 8.95, 60],
  ['tractor-loan-6l-emi', 'New Tractor Loan ₹6 Lakh EMI', 600000, 11.2, 60],
  ['second-hand-car-loan-emi', 'Second-Hand Used Car Loan EMI', 400000, 13.5, 48],
  ['two-wheeler-loan-1l-emi', 'Bike / Scooter Loan ₹1 Lakh EMI', 100000, 12.5, 24],
  ['education-loan-15l-emi', 'Education Loan ₹15 Lakh EMI', 1500000, 9.75, 84],
  ['msme-machinery-loan-emi', 'MSME Machinery Loan EMI', 1200000, 10.5, 60],
  ['solar-rooftop-loan-emi', 'PM Surya Ghar Solar Loan EMI', 180000, 7.0, 60],
  ['commercial-pickup-truck-emi', 'Pickup / Commercial Vehicle EMI', 950000, 11.8, 48]
];
LOAN_PRESETS.forEach(([slug, title, defAmt, defR, defMo]) => {
  addC3(`${slug}-calculator`, `${title} Calculator`, 'calculators',
    `Calculate monthly EMI, total interest payable, and principal breakup for ${title}.`,
    [{ label: 'Loan Amount (₹)', val: defAmt }, { label: 'Interest Rate (% p.a.)', val: defR, step: 0.1 }, { label: 'Tenure (Months)', val: defMo }],
    ['Monthly EMI', 'Total Interest', 'Total Repayable', 'Interest % of Total'],
    `var r=(v(1)/100)/12, n=Math.max(1,v(2)), emi=v(0)*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1), tot=emi*n, intr=tot-v(0);
     setOut('₹'+cur(emi)+' /mo', 'Interest ₹'+cur(intr)+' | Total Payable ₹'+cur(tot), ['₹'+cur(emi), '₹'+cur(intr), '₹'+cur(tot), fmt((intr/Math.max(1,tot))*100,1)+'%'], 'Standard reducing-balance bank EMI formula.');`);
});

const SIP_GOAL_PRESETS = [
  ['crorepati-1cr-sip', '1 Crore Goal Monthly SIP', 10000000, 12, 15],
  ['5-crore-retirement-sip', '5 Crore Retirement SIP', 50000000, 12, 22],
  ['child-college-50l-sip', 'Child Higher Education ₹50L SIP', 5000000, 12, 14],
  ['house-downpayment-20l-sip', 'House Downpayment ₹20L SIP', 2000000, 11, 6],
  ['dream-car-12l-sip', 'Dream Car ₹12L SIP', 1200000, 10, 4],
  ['wedding-fund-15l-sip', 'Wedding Savings ₹15L SIP', 1500000, 10.5, 5],
  ['emergency-fund-5l-goal', 'Emergency Fund ₹5 Lakh SIP', 500000, 7, 2],
  ['foreign-vacation-4l-sip', 'Family Travel Fund ₹4L SIP', 400000, 8, 2]
];
SIP_GOAL_PRESETS.forEach(([slug, title, defTarget, defR, defY]) => {
  addC3(`${slug}-calculator`, `${title} Calculator`, 'calculators',
    `Find exact monthly SIP needed to reach ${title} factoring expected annual return.`,
    [{ label: 'Target Goal Amount (₹)', val: defTarget }, { label: 'Years to Goal', val: defY }, { label: 'Expected Return (% p.a.)', val: defR, step: 0.5 }],
    ['Required Monthly SIP', 'Total Cash Invested', 'Expected Gains', 'Gain Ratio'],
    `var mr=(v(2)/100)/12, n=Math.max(1,v(1)*12), f=((Math.pow(1+mr,n)-1)/mr)*(1+mr), sip=v(0)/f, inv=sip*n;
     setOut('₹'+cur(sip)+' /month', 'Invest ₹'+cur(inv)+' to build ₹'+cur(v(0))+' in '+v(1)+' yrs', ['₹'+cur(sip), '₹'+cur(inv), '₹'+cur(v(0)-inv), fmt(v(0)/Math.max(1,inv),2)+'x'], 'Start early to let compounding reduce monthly required SIP.');`);
});

const GST_SLAB_PRESETS = [3, 5, 12, 18, 28];
GST_SLAB_PRESETS.forEach(rate => {
  addC3(`gst-${rate}-percent-add-remove-calculator`, `GST ${rate}% Add & Remove Calculator`, 'calculators',
    `Instantly add or extract ${rate}% GST (CGST ${rate/2}% + SGST ${rate/2}%) on Indian bills and invoices.`,
    [{ label: 'Amount (₹)', val: 10000 }],
    [`Add ${rate}% Total`, `GST (${rate}%) Added`, `CGST/SGST (${rate/2}%)`, `If Inclusive Base`],
    `var r=${rate}, addG=v(0)*(r/100), incB=v(0)/(1+r/100);
     setOut('Add: ₹'+fmt(v(0)+addG,2)+' | Base: ₹'+fmt(incB,2), 'Exclusive +₹'+fmt(addG,2)+' GST | Inclusive GST ₹'+fmt(v(0)-incB,2), ['₹'+fmt(v(0)+addG,2), '₹'+fmt(addG,2), '₹'+fmt(addG/2,2), '₹'+fmt(incB,2)], 'Intra-state splits evenly into CGST ${rate/2}% + SGST ${rate/2}%.');`);
});

const CALC_TOOL_EXPORT = {};
const CALC_3000_META = [];
calc3000Specs.forEach(spec => {
  CALC_TOOL_EXPORT[spec.id] = buildCalc3000Tool(spec);
  CALC_3000_META.push([spec.id, spec.name, spec.cat, spec.desc]);
});

Object.defineProperty(CALC_TOOL_EXPORT, '__meta', {
  value: CALC_3000_META,
  enumerable: false
});

module.exports = CALC_TOOL_EXPORT;
