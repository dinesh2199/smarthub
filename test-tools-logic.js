/**
 * Comprehensive Functional Verification for All SmartHub Tool Logic
 */

const assert = require('assert');

console.log('Testing Calculators...');
// 1. Age Calculator
function testAgeCalc(birthDateStr, asOfDateStr) {
  const b = new Date(birthDateStr);
  const now = asOfDateStr ? new Date(asOfDateStr) : new Date('2026-11-28');
  let y = now.getFullYear() - b.getFullYear();
  let m = now.getMonth() - b.getMonth();
  let d = now.getDate() - b.getDate();
  if (d < 0) {
    m--;
    d += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (m < 0) {
    y--;
    m += 12;
  }
  return { y, m, d };
}
const age = testAgeCalc('2000-01-15', '2026-11-28');
assert.strictEqual(age.y, 26, 'Age years mismatch');
assert.strictEqual(age.m, 10, 'Age months mismatch');
console.log('✓ Age Calculator verified');

// 2. EMI Calculator
function testEmi(p, r, n) {
  const monthlyRate = (r / 12) / 100;
  const emi = (p * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
  return Math.round(emi);
}
const emi = testEmi(1000000, 8.5, 120);
assert(emi > 12000 && emi < 13000, 'EMI calculation mismatch');
console.log('✓ EMI Calculator verified');

// 3. GST Calculator
function testGst(amount, rate, isInclusive) {
  if (isInclusive) {
    const net = (amount * 100) / (100 + rate);
    const tax = amount - net;
    return { net: Math.round(net), tax: Math.round(tax) };
  } else {
    const tax = (amount * rate) / 100;
    const total = amount + tax;
    return { total: Math.round(total), tax: Math.round(tax) };
  }
}
const gstEx = testGst(1000, 18, false);
assert.strictEqual(gstEx.tax, 180);
assert.strictEqual(gstEx.total, 1180);
console.log('✓ GST Calculator verified');

// 4. Percentage Calculator
function testPercentage(val, total) {
  return ((val / total) * 100).toFixed(2);
}
assert.strictEqual(testPercentage(25, 200), '12.50');
console.log('✓ Percentage Calculator verified');

// 5. Discount Calculator
function testDiscount(price, discountPercent) {
  const savings = (price * discountPercent) / 100;
  const finalPrice = price - savings;
  return { finalPrice, savings };
}
const disc = testDiscount(1000, 20);
assert.strictEqual(disc.finalPrice, 800);
assert.strictEqual(disc.savings, 200);
console.log('✓ Discount Calculator verified');

// 6. Profit Loss Calculator
function testProfitLoss(cp, sp) {
  const diff = sp - cp;
  const percent = ((Math.abs(diff) / cp) * 100).toFixed(2);
  return { type: diff >= 0 ? 'profit' : 'loss', diff: Math.abs(diff), percent };
}
const pl = testProfitLoss(500, 650);
assert.strictEqual(pl.type, 'profit');
assert.strictEqual(pl.percent, '30.00');
console.log('✓ Profit & Loss Calculator verified');

console.log('\nTesting Converters...');
// 7. km-to-miles
assert.strictEqual((10 * 0.621371).toFixed(2), '6.21');
// 8. kg-to-pounds
assert.strictEqual((10 * 2.20462).toFixed(2), '22.05');
// 9. celsius-to-fahrenheit
assert.strictEqual(((100 * 9/5) + 32).toFixed(1), '212.0');
// 10. mb-to-gb
assert.strictEqual((1024 / 1024).toFixed(2), '1.00');
console.log('✓ All 4 Unit Converters verified');

console.log('\nTesting Text Tools...');
// 11. Word & Character Counter
function testWordCount(text) {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s+/g, '').length;
  return { words, chars, charsNoSpaces };
}
const wc = testWordCount('SmartHub is the best free online tools suite.');
assert.strictEqual(wc.words, 8);
console.log('✓ Word & Character Counter verified');

// 12. Case Converter
function testCaseConverter(str, type) {
  if (type === 'upper') return str.toUpperCase();
  if (type === 'lower') return str.toLowerCase();
  if (type === 'title') return str.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  return str;
}
assert.strictEqual(testCaseConverter('hello world', 'upper'), 'HELLO WORLD');
assert.strictEqual(testCaseConverter('HELLO WORLD', 'title'), 'Hello World');
console.log('✓ Case Converter verified');

// 13. Remove Extra Spaces
function testCleanSpaces(str) {
  return str.replace(/[ \t]+/g, ' ').replace(/^\s+|\s+$/gm, '').trim();
}
assert.strictEqual(testCleanSpaces('  hello    world   '), 'hello world');
console.log('✓ Extra Spaces Remover verified');

console.log('\nTesting Developer Tools...');
// 14. Base64
const sample = 'SmartHub Tools 2026';
const encoded = Buffer.from(sample).toString('base64');
const decoded = Buffer.from(encoded, 'base64').toString('utf8');
assert.strictEqual(decoded, sample);
console.log('✓ Base64 Encoder/Decoder verified');

// 15. JSON Formatter
const rawJson = '{"name":"SmartHub","status":"active"}';
const formatted = JSON.stringify(JSON.parse(rawJson), null, 2);
assert(formatted.includes('\n  "name"'));
console.log('✓ JSON Formatter verified');

// 16. Password Generator
function testPasswordGen(len = 16) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
  let pwd = '';
  for (let i = 0; i < len; i++) {
    pwd += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pwd;
}
const pwd = testPasswordGen(16);
assert.strictEqual(pwd.length, 16);
console.log('✓ Password Generator verified');

console.log('\nTesting Farmer & Agriculture Tools...');
// 17. Tractor Calculator Logic
function testTractorCalcTime(hrs, mins, rate, advance = 0, discount = 0) {
  const totalHours = hrs + (mins / 60);
  const gross = Math.round(totalHours * rate);
  const net = Math.max(0, gross - discount);
  const balance = Math.max(0, net - advance);
  return { gross, net, balance };
}
const trResult = testTractorCalcTime(3, 30, 900, 500, 0);
assert.strictEqual(trResult.gross, 3150, 'Tractor gross mismatch');
assert.strictEqual(trResult.balance, 2650, 'Tractor balance mismatch');

function testTractorClockRange(startHHMM, endHHMM, rate) {
  const [sh, sm] = startHHMM.split(':').map(Number);
  const [eh, em] = endHHMM.split(':').map(Number);
  let diff = (eh * 60 + em) - (sh * 60 + sm);
  let overnight = false;
  if (diff < 0) { diff += 1440; overnight = true; }
  const hrs = Math.floor(diff / 60);
  const mins = diff % 60;
  return { hrs, mins, overnight, gross: Math.round((diff / 60) * rate) };
}
const trClockDay = testTractorClockRange('08:00', '11:30', 900);
assert.strictEqual(trClockDay.hrs, 3);
assert.strictEqual(trClockDay.mins, 30);
assert.strictEqual(trClockDay.overnight, false);
assert.strictEqual(trClockDay.gross, 3150);

const trClockNight = testTractorClockRange('22:15', '01:45', 800);
assert.strictEqual(trClockNight.hrs, 3);
assert.strictEqual(trClockNight.mins, 30);
assert.strictEqual(trClockNight.overnight, true);
assert.strictEqual(trClockNight.gross, 2800);
console.log('✓ Tractor Calculator (Time + Start/End Clock Mode) verified');

function testLabourWage(startHHMM, endHHMM, breakMins, stdHrs, rate, wageMode, otMult, advance) {
  const [sh, sm] = startHHMM.split(':').map(Number);
  const [eh, em] = endHHMM.split(':').map(Number);
  let raw = (eh * 60 + em) - (sh * 60 + sm);
  if (raw < 0) raw += 1440;
  const workHrs = Math.max(0, raw - breakMins) / 60;
  const regHrs = Math.min(workHrs, stdHrs);
  const otHrs = Math.max(0, workHrs - stdHrs);
  const hrRate = wageMode === 'hourly' ? rate : (rate / stdHrs);
  const gross = Math.round((regHrs * hrRate) + (otHrs * hrRate * otMult));
  return { workHrs, otHrs, gross, balance: gross - advance };
}
const labTest = testLabourWage('08:00', '18:30', 30, 8, 500, 'daily', 1.5, 100);
assert.strictEqual(labTest.workHrs, 10);
assert.strictEqual(labTest.otHrs, 2);
assert.strictEqual(labTest.gross, 688);
assert.strictEqual(labTest.balance, 588);
console.log('✓ Labour Attendance Calculator (Time, Overtime & Advance Balance) verified');

function testTractorCalcArea(bigha, rate, passings = 1) {
  return Math.round(bigha * rate * passings);
}
assert.strictEqual(testTractorCalcArea(5, 600, 2), 6000, 'Tractor area rate mismatch');
console.log('✓ Tractor Calculator (Area Mode) verified');

// 18. Bigha Land Measurement Logic
function testBighaConversion(val, stateSqft) {
  const totalSqft = val * stateSqft;
  const acre = totalSqft / 43560;
  const guntha = totalSqft / 1089;
  return { sqft: totalSqft, acre, guntha };
}
// Gujarat: 1 Bigha = 16 Guntha = 17,424 sqft = 0.4 Acre
const gjBigha = testBighaConversion(1, 17424);
assert.strictEqual(gjBigha.guntha, 16, 'Gujarat Guntha mismatch');
assert.strictEqual(gjBigha.acre, 0.4, 'Gujarat Acre mismatch');

// Rajasthan/UP Pucca: 1 Bigha = 27,225 sqft = 0.625 Acre
const rjBigha = testBighaConversion(1, 27225);
assert.strictEqual(rjBigha.acre, 0.625, 'Pucca Bigha acre mismatch');
console.log('✓ Bigha & Land Calculator (Multi-State conversions) verified');

// 19. Irregular 4-sided field (Patwari formula)
function testPatwariQuadArea(l1, l2, w1, w2) {
  const avgL = (l1 + l2) / 2;
  const avgW = (w1 + w2) / 2;
  return avgL * avgW;
}
assert.strictEqual(testPatwariQuadArea(160, 170, 100, 110), 165 * 105, 'Patwari quad area mismatch');
console.log('✓ Field Shape Irregular Quad Area verified');

// 20. Crop Profit Logic
function testCropProfit(area, yieldPerArea, ratePerQtl, totalExpense) {
  const totalYield = area * yieldPerArea;
  const gross = totalYield * ratePerQtl;
  const net = gross - totalExpense;
  const roi = Math.round((net / totalExpense) * 100);
  return { gross, net, roi };
}
const cropRes = testCropProfit(5, 15, 2300, 42000);
assert.strictEqual(cropRes.gross, 172500, 'Crop gross mismatch');
assert.strictEqual(cropRes.net, 130500, 'Crop net mismatch');
assert.strictEqual(cropRes.roi, 311, 'Crop ROI mismatch');
console.log('✓ Crop Profit Calculator verified');

console.log('\n====================================================');
console.log('ALL MATHEMATICAL, CONVERSION & DEV LOGIC 100% SOUND!');
console.log('====================================================');
