/**
 * SMARTHUB - Pack 1: 465+ Unit, Engineering, Land & Number Converters
 * Bidirectional live converter engine with formula display, swap, precision selector,
 * reference conversion table, and multi-unit family overview.
 */

const LINEAR_FAMILIES = {
  length: {
    name: 'Length',
    units: {
      mm: { label: 'Millimeter (mm)', factor: 0.001 },
      cm: { label: 'Centimeter (cm)', factor: 0.01 },
      m: { label: 'Meter (m)', factor: 1 },
      km: { label: 'Kilometer (km)', factor: 1000 },
      in: { label: 'Inch (in)', factor: 0.0254 },
      ft: { label: 'Foot (ft)', factor: 0.3048 },
      yd: { label: 'Yard (yd)', factor: 0.9144 },
      mi: { label: 'Mile (mi)', factor: 1609.344 },
      nmi: { label: 'Nautical Mile (nmi)', factor: 1852 },
      um: { label: 'Micrometer (um)', factor: 1e-6 },
      nm: { label: 'Nanometer (nm)', factor: 1e-9 },
      angstrom: { label: 'Angstrom (A)', factor: 1e-10 },
      mil: { label: 'Mil / Thou (mil)', factor: 0.0000254 },
      furlong: { label: 'Furlong', factor: 201.168 },
      chain: { label: 'Chain', factor: 20.1168 },
      rod: { label: 'Rod / Pole', factor: 5.0292 },
      fathom: { label: 'Fathom', factor: 1.8288 },
      league: { label: 'League', factor: 4828.032 },
      ly: { label: 'Light Year (ly)', factor: 9.46073047258e15 },
      au: { label: 'Astronomical Unit (AU)', factor: 1.495978707e11 },
      pc: { label: 'Parsec (pc)', factor: 3.08567758149e16 }
    }
  },
  mass: {
    name: 'Weight & Mass',
    units: {
      ug: { label: 'Microgram (ug)', factor: 1e-9 },
      mg: { label: 'Milligram (mg)', factor: 1e-6 },
      g: { label: 'Gram (g)', factor: 0.001 },
      kg: { label: 'Kilogram (kg)', factor: 1 },
      t: { label: 'Metric Ton (t)', factor: 1000 },
      oz: { label: 'Ounce (oz)', factor: 0.028349523125 },
      lb: { label: 'Pound (lb)', factor: 0.45359237 },
      st: { label: 'Stone (st)', factor: 6.35029318 },
      ust: { label: 'US Short Ton', factor: 907.18474 },
      ukt: { label: 'UK Long Ton', factor: 1016.0469088 },
      ct: { label: 'Carat (ct)', factor: 0.0002 },
      gr: { label: 'Grain (gr)', factor: 0.00006479891 },
      quintal: { label: 'Quintal (q)', factor: 100 },
      tola: { label: 'Tola (India)', factor: 0.0116638038 },
      amu: { label: 'Atomic Mass Unit (u)', factor: 1.6605390666e-27 }
    }
  },
  area: {
    name: 'Area & Land',
    units: {
      sqmm: { label: 'Sq Millimeter (mm2)', factor: 1e-6 },
      sqcm: { label: 'Sq Centimeter (cm2)', factor: 0.0001 },
      sqm: { label: 'Sq Meter (m2)', factor: 1 },
      sqkm: { label: 'Sq Kilometer (km2)', factor: 1e6 },
      sqin: { label: 'Sq Inch (in2)', factor: 0.00064516 },
      sqft: { label: 'Sq Foot (ft2)', factor: 0.09290304 },
      sqyd: { label: 'Sq Yard / Gaj (yd2)', factor: 0.83612736 },
      sqmi: { label: 'Sq Mile (mi2)', factor: 2589988.110336 },
      acre: { label: 'Acre', factor: 4046.8564224 },
      hectare: { label: 'Hectare (ha)', factor: 10000 },
      are: { label: 'Are (a)', factor: 100 },
      bigha: { label: 'Bigha (Standard UP/MP)', factor: 2529.285264 },
      guntha: { label: 'Guntha / Gunta', factor: 101.17141056 },
      cent: { label: 'Cent (South India)', factor: 40.468564224 },
      biswa: { label: 'Biswa (Pucca)', factor: 126.4642632 },
      katha: { label: 'Katha (Bihar Standard)', factor: 126.44 },
      kanal: { label: 'Kanal', factor: 505.857 },
      marla: { label: 'Marla', factor: 25.29285 },
      ground: { label: 'Ground (TN)', factor: 222.967296 },
      ankanam: { label: 'Ankanam (AP)', factor: 6.689019 },
      decimal: { label: 'Decimal (Dismil)', factor: 40.468564224 },
      murabba: { label: 'Murabba (25 Acres)', factor: 101171.41056 }
    }
  },
  volume: {
    name: 'Volume & Cooking',
    units: {
      ml: { label: 'Milliliter (ml)', factor: 0.001 },
      cl: { label: 'Centiliter (cl)', factor: 0.01 },
      dl: { label: 'Deciliter (dl)', factor: 0.1 },
      l: { label: 'Liter (L)', factor: 1 },
      kl: { label: 'Kiloliter (kL)', factor: 1000 },
      m3: { label: 'Cubic Meter (m3)', factor: 1000 },
      cm3: { label: 'Cubic Centimeter (cm3/cc)', factor: 0.001 },
      in3: { label: 'Cubic Inch (in3)', factor: 0.016387064 },
      ft3: { label: 'Cubic Foot (ft3)', factor: 28.316846592 },
      yd3: { label: 'Cubic Yard (yd3)', factor: 764.554857984 },
      tsp: { label: 'US Teaspoon (tsp)', factor: 0.00492892159375 },
      tbsp: { label: 'US Tablespoon (tbsp)', factor: 0.01478676478125 },
      floz: { label: 'US Fluid Ounce (fl oz)', factor: 0.0295735295625 },
      cup: { label: 'US Cup', factor: 0.2365882365 },
      pt: { label: 'US Pint (pt)', factor: 0.473176473 },
      qt: { label: 'US Quart (qt)', factor: 0.946352946 },
      gal: { label: 'US Gallon (gal)', factor: 3.785411784 },
      ukgal: { label: 'UK Imperial Gallon', factor: 4.54609 },
      bbl: { label: 'Oil Barrel (bbl)', factor: 158.987294928 }
    }
  },
  data: {
    name: 'Digital Storage & Speed',
    units: {
      bit: { label: 'Bit (b)', factor: 0.125 },
      nibble: { label: 'Nibble', factor: 0.5 },
      byte: { label: 'Byte (B)', factor: 1 },
      kb: { label: 'Kilobyte (KB)', factor: 1024 },
      mb: { label: 'Megabyte (MB)', factor: 1048576 },
      gb: { label: 'Gigabyte (GB)', factor: 1073741824 },
      tb: { label: 'Terabyte (TB)', factor: 1099511627776 },
      pb: { label: 'Petabyte (PB)', factor: 1125899906842624 },
      eb: { label: 'Exabyte (EB)', factor: 1152921504606846976 },
      kbit: { label: 'Kilobit (Kb)', factor: 125 },
      mbit: { label: 'Megabit (Mb)', factor: 125000 },
      gbit: { label: 'Gigabit (Gb)', factor: 125000000 },
      kib: { label: 'Kibibyte (KiB)', factor: 1024 },
      mib: { label: 'Mebibyte (MiB)', factor: 1048576 },
      gib: { label: 'Gibibyte (GiB)', factor: 1073741824 },
      kb10: { label: 'Decimal Kilobyte (kB)', factor: 1000 },
      mb10: { label: 'Decimal Megabyte (MB-SI)', factor: 1e6 },
      gb10: { label: 'Decimal Gigabyte (GB-SI)', factor: 1e9 }
    }
  },
  bandwidth: {
    name: 'Data Transfer Rate',
    units: {
      bps: { label: 'Bits per second (bps)', factor: 1 },
      kbps: { label: 'Kilobits/sec (Kbps)', factor: 1000 },
      mbps: { label: 'Megabits/sec (Mbps)', factor: 1e6 },
      gbps: { label: 'Gigabits/sec (Gbps)', factor: 1e9 },
      kbs: { label: 'Kilobytes/sec (KB/s)', factor: 8000 },
      mbs: { label: 'Megabytes/sec (MB/s)', factor: 8e6 },
      gbs: { label: 'Gigabytes/sec (GB/s)', factor: 8e9 }
    }
  },
  speed: {
    name: 'Speed & Velocity',
    units: {
      mps: { label: 'Meters/second (m/s)', factor: 1 },
      kmh: { label: 'Kilometers/hour (km/h)', factor: 1 / 3.6 },
      mph: { label: 'Miles/hour (mph)', factor: 0.44704 },
      knot: { label: 'Knot (kn)', factor: 1852 / 3600 },
      fps: { label: 'Feet/second (ft/s)', factor: 0.3048 },
      fpm: { label: 'Feet/minute (ft/min)', factor: 0.00508 },
      mach: { label: 'Mach (ISA Sea Level)', factor: 340.29 },
      light: { label: 'Speed of Light (c)', factor: 299792458 }
    }
  },
  time: {
    name: 'Time & Duration',
    units: {
      ns: { label: 'Nanosecond (ns)', factor: 1e-9 },
      us: { label: 'Microsecond (us)', factor: 1e-6 },
      ms: { label: 'Millisecond (ms)', factor: 0.001 },
      sec: { label: 'Second (s)', factor: 1 },
      min: { label: 'Minute (min)', factor: 60 },
      hr: { label: 'Hour (h)', factor: 3600 },
      day: { label: 'Day (d)', factor: 86400 },
      wk: { label: 'Week (wk)', factor: 604800 },
      fortnight: { label: 'Fortnight', factor: 1209600 },
      mo: { label: 'Month (30.4375 d)', factor: 2629800 },
      yr: { label: 'Year (365.25 d)', factor: 31557600 },
      decade: { label: 'Decade', factor: 315576000 },
      century: { label: 'Century', factor: 3155760000 }
    }
  },
  temp: {
    name: 'Temperature',
    units: {
      c: { label: 'Celsius (C)', toK: 'v + 273.15', fromK: 'k - 273.15' },
      f: { label: 'Fahrenheit (F)', toK: '(v - 32) * 5 / 9 + 273.15', fromK: '(k - 273.15) * 9 / 5 + 32' },
      k: { label: 'Kelvin (K)', toK: 'v', fromK: 'k' },
      r: { label: 'Rankine (R)', toK: 'v * 5 / 9', fromK: 'k * 9 / 5' },
      re: { label: 'Reaumur (Re)', toK: 'v * 1.25 + 273.15', fromK: '(k - 273.15) * 0.8' }
    }
  },
  energy: {
    name: 'Energy & Work',
    units: {
      j: { label: 'Joule (J)', factor: 1 },
      kj: { label: 'Kilojoule (kJ)', factor: 1000 },
      mj: { label: 'Megajoule (MJ)', factor: 1e6 },
      cal: { label: 'Calorie (cal)', factor: 4.184 },
      kcal: { label: 'Kilocalorie (kcal)', factor: 4184 },
      wh: { label: 'Watt-hour (Wh)', factor: 3600 },
      kwh: { label: 'Kilowatt-hour (kWh)', factor: 3600000 },
      mwh: { label: 'Megawatt-hour (MWh)', factor: 3.6e9 },
      btu: { label: 'British Thermal Unit (BTU)', factor: 1055.05585262 },
      therm: { label: 'US Therm', factor: 105480400 },
      ev: { label: 'Electronvolt (eV)', factor: 1.602176634e-19 },
      ftlb: { label: 'Foot-pound (ft-lbf)', factor: 1.35581794833 }
    }
  },
  power: {
    name: 'Power',
    units: {
      w: { label: 'Watt (W)', factor: 1 },
      kw: { label: 'Kilowatt (kW)', factor: 1000 },
      mw: { label: 'Megawatt (MW)', factor: 1e6 },
      gw: { label: 'Gigawatt (GW)', factor: 1e9 },
      hp: { label: 'Mechanical Horsepower (hp)', factor: 745.69987158 },
      mhp: { label: 'Metric Horsepower (PS)', factor: 735.49875 },
      btuhr: { label: 'BTU/hour', factor: 0.29307107 },
      tonref: { label: 'Ton of Refrigeration (TR)', factor: 3516.85284 },
      dbm: { label: 'Milliwatt (mW)', factor: 0.001 }
    }
  },
  pressure: {
    name: 'Pressure',
    units: {
      pa: { label: 'Pascal (Pa)', factor: 1 },
      hpa: { label: 'Hectopascal (hPa)', factor: 100 },
      kpa: { label: 'Kilopascal (kPa)', factor: 1000 },
      mpa: { label: 'Megapascal (MPa)', factor: 1e6 },
      bar: { label: 'Bar', factor: 100000 },
      mbar: { label: 'Millibar (mbar)', factor: 100 },
      psi: { label: 'PSI (lbf/in2)', factor: 6894.757293168 },
      atm: { label: 'Atmosphere (atm)', factor: 101325 },
      torr: { label: 'Torr', factor: 133.322368421 },
      mmhg: { label: 'mmHg', factor: 133.322387415 },
      inhg: { label: 'inHg', factor: 3386.389 }
    }
  },
  angle: {
    name: 'Angle',
    units: {
      deg: { label: 'Degree (deg)', factor: Math.PI / 180 },
      rad: { label: 'Radian (rad)', factor: 1 },
      grad: { label: 'Gradian (gon)', factor: Math.PI / 200 },
      arcmin: { label: 'Arcminute (min)', factor: Math.PI / 10800 },
      arcsec: { label: 'Arcsecond (sec)', factor: Math.PI / 648000 },
      rev: { label: 'Turn / Revolution', factor: Math.PI * 2 }
    }
  },
  frequency: {
    name: 'Frequency & Rotation',
    units: {
      hz: { label: 'Hertz (Hz)', factor: 1 },
      khz: { label: 'Kilohertz (kHz)', factor: 1000 },
      mhz: { label: 'Megahertz (MHz)', factor: 1e6 },
      ghz: { label: 'Gigahertz (GHz)', factor: 1e9 },
      rpm: { label: 'Revolutions/min (RPM)', factor: 1 / 60 },
      rps: { label: 'Revolutions/sec (RPS)', factor: 1 },
      radps: { label: 'Radians/sec (rad/s)', factor: 1 / (2 * Math.PI) }
    }
  },
  force: {
    name: 'Force',
    units: {
      n: { label: 'Newton (N)', factor: 1 },
      kn: { label: 'Kilonewton (kN)', factor: 1000 },
      mn: { label: 'Meganewton (MN)', factor: 1e6 },
      dyne: { label: 'Dyne (dyn)', factor: 1e-5 },
      kgf: { label: 'Kilogram-force (kgf)', factor: 9.80665 },
      lbf: { label: 'Pound-force (lbf)', factor: 4.44822161526 },
      ozf: { label: 'Ounce-force (ozf)', factor: 0.27801385 }
    }
  },
  torque: {
    name: 'Torque',
    units: {
      nm: { label: 'Newton-meter (N-m)', factor: 1 },
      knm: { label: 'Kilonewton-meter (kN-m)', factor: 1000 },
      kgfm: { label: 'Kilogram-force-meter (kgf-m)', factor: 9.80665 },
      ftlb: { label: 'Foot-pound (ft-lb)', factor: 1.35581794833 },
      inlb: { label: 'Inch-pound (in-lb)', factor: 0.11298482902 }
    }
  },
  flow: {
    name: 'Flow Rate',
    units: {
      lpm: { label: 'Liters/minute (L/min)', factor: 1 / 60000 },
      lps: { label: 'Liters/second (L/s)', factor: 0.001 },
      lph: { label: 'Liters/hour (L/h)', factor: 1 / 3600000 },
      m3s: { label: 'Cubic Meters/sec (m3/s)', factor: 1 },
      m3h: { label: 'Cubic Meters/hour (m3/h)', factor: 1 / 3600 },
      gpm: { label: 'US Gallons/minute (GPM)', factor: 3.785411784 / 60000 },
      cfm: { label: 'Cubic Feet/minute (CFM)', factor: 0.028316846592 / 60 }
    }
  },
  density: {
    name: 'Density & Paper',
    units: {
      kgm3: { label: 'kg/m3', factor: 1 },
      gcm3: { label: 'g/cm3 (g/mL)', factor: 1000 },
      kgl: { label: 'kg/L', factor: 1000 },
      lbft3: { label: 'lb/ft3', factor: 16.01846337 },
      lbgal: { label: 'lb/US gal', factor: 119.826427 }
    }
  },
  light: {
    name: 'Illuminance & Light',
    units: {
      lux: { label: 'Lux (lx)', factor: 1 },
      fc: { label: 'Foot-candle (fc)', factor: 10.7639104 },
      phot: { label: 'Phot (ph)', factor: 10000 },
      nox: { label: 'Nox (nx)', factor: 0.001 }
    }
  },
  fuel: {
    name: 'Fuel Economy',
    units: {
      kml: { label: 'km per Liter (km/L)', factor: 1 },
      mpg: { label: 'Miles per US Gallon (MPG)', factor: 0.425143707 },
      ukmpg: { label: 'Miles per UK Gallon', factor: 0.35400619 },
      l100: { label: 'Liters / 100 km (L/100km)', inverse: 100 }
    }
  },
  charge: {
    name: 'Electric Charge & Capacitance',
    units: {
      c: { label: 'Coulomb (C)', factor: 1 },
      mah: { label: 'Milliamp-hour (mAh)', factor: 3.6 },
      ah: { label: 'Amp-hour (Ah)', factor: 3600 },
      f_cap: { label: 'Farad (F)', factor: 1 },
      uf: { label: 'Microfarad (uF)', factor: 1e-6 },
      nf: { label: 'Nanofarad (nF)', factor: 1e-9 },
      pf: { label: 'Picofarad (pF)', factor: 1e-12 }
    }
  },
  radiation: {
    name: 'Radiation & Sound',
    units: {
      gy: { label: 'Gray (Gy)', factor: 1 },
      rad_d: { label: 'Rad', factor: 0.01 },
      sv: { label: 'Sievert (Sv)', factor: 1 },
      rem: { label: 'Rem', factor: 0.01 },
      msv: { label: 'Millisievert (mSv)', factor: 0.001 },
      bq: { label: 'Becquerel (Bq)', factor: 1 },
      ci: { label: 'Curie (Ci)', factor: 3.7e10 }
    }
  }
};

// Explicit skip set so existing 220 tool IDs are never duplicated
const EXISTING_SKIP_IDS = new Set(['km-to-miles', 'kg-to-pounds', 'celsius-to-fahrenheit', 'mb-to-gb']);

// Curated pair definitions per family: [id, name, fromUnit, toUnit]
const PAIR_DEFINITIONS = {
  length: [
    ['miles-to-km', 'Miles to Kilometers Converter', 'mi', 'km'],
    ['cm-to-inches', 'CM to Inches Converter', 'cm', 'in'],
    ['inches-to-cm', 'Inches to CM Converter', 'in', 'cm'],
    ['feet-to-meters', 'Feet to Meters Converter', 'ft', 'm'],
    ['meters-to-feet', 'Meters to Feet Converter', 'm', 'ft'],
    ['yards-to-meters', 'Yards to Meters Converter', 'yd', 'm'],
    ['meters-to-yards', 'Meters to Yards Converter', 'm', 'yd'],
    ['mm-to-inches', 'MM to Inches Converter', 'mm', 'in'],
    ['inches-to-mm', 'Inches to MM Converter', 'in', 'mm'],
    ['km-to-meters', 'Kilometers to Meters Converter', 'km', 'm'],
    ['meters-to-km', 'Meters to Kilometers Converter', 'm', 'km'],
    ['cm-to-mm', 'CM to MM Converter', 'cm', 'mm'],
    ['mm-to-cm', 'MM to CM Converter', 'mm', 'cm'],
    ['meters-to-cm', 'Meters to Centimeters Converter', 'm', 'cm'],
    ['cm-to-meters', 'Centimeters to Meters Converter', 'cm', 'm'],
    ['feet-to-inches', 'Feet to Inches Converter', 'ft', 'in'],
    ['inches-to-feet', 'Inches to Feet Converter', 'in', 'ft'],
    ['yards-to-feet', 'Yards to Feet Converter', 'yd', 'ft'],
    ['feet-to-yards', 'Feet to Yards Converter', 'ft', 'yd'],
    ['miles-to-feet', 'Miles to Feet Converter', 'mi', 'ft'],
    ['feet-to-miles', 'Feet to Miles Converter', 'ft', 'mi'],
    ['miles-to-yards', 'Miles to Yards Converter', 'mi', 'yd'],
    ['yards-to-miles', 'Yards to Miles Converter', 'yd', 'mi'],
    ['miles-to-meters', 'Miles to Meters Converter', 'mi', 'm'],
    ['meters-to-miles', 'Meters to Miles Converter', 'm', 'mi'],
    ['nautical-miles-to-km', 'Nautical Miles to KM Converter', 'nmi', 'km'],
    ['km-to-nautical-miles', 'KM to Nautical Miles Converter', 'km', 'nmi'],
    ['nautical-miles-to-miles', 'Nautical Miles to Miles Converter', 'nmi', 'mi'],
    ['miles-to-nautical-miles', 'Miles to Nautical Miles Converter', 'mi', 'nmi'],
    ['micrometers-to-mm', 'Micrometers to MM Converter', 'um', 'mm'],
    ['mm-to-micrometers', 'MM to Micrometers Converter', 'mm', 'um'],
    ['nanometers-to-micrometers', 'Nanometers to Micrometers Converter', 'nm', 'um'],
    ['micrometers-to-nanometers', 'Micrometers to Nanometers Converter', 'um', 'nm'],
    ['nanometers-to-mm', 'Nanometers to MM Converter', 'nm', 'mm'],
    ['angstrom-to-nm', 'Angstrom to Nanometers Converter', 'angstrom', 'nm'],
    ['nm-to-angstrom', 'Nanometers to Angstrom Converter', 'nm', 'angstrom'],
    ['mil-to-mm', 'Mil (Thou) to MM Converter', 'mil', 'mm'],
    ['mm-to-mil', 'MM to Mil (Thou) Converter', 'mm', 'mil'],
    ['mil-to-inches', 'Mil to Inches Converter', 'mil', 'in'],
    ['inches-to-yards', 'Inches to Yards Converter', 'in', 'yd'],
    ['yards-to-inches', 'Yards to Inches Converter', 'yd', 'in'],
    ['km-to-feet', 'Kilometers to Feet Converter', 'km', 'ft'],
    ['feet-to-km', 'Feet to Kilometers Converter', 'ft', 'km'],
    ['km-to-cm', 'Kilometers to CM Converter', 'km', 'cm'],
    ['cm-to-km', 'CM to Kilometers Converter', 'cm', 'km'],
    ['furlongs-to-meters', 'Furlongs to Meters Converter', 'furlong', 'm'],
    ['furlongs-to-miles', 'Furlongs to Miles Converter', 'furlong', 'mi'],
    ['chains-to-feet', 'Chains to Feet Converter', 'chain', 'ft'],
    ['chains-to-meters', 'Chains to Meters Converter', 'chain', 'm'],
    ['rods-to-feet', 'Rods to Feet Converter', 'rod', 'ft'],
    ['fathoms-to-feet', 'Fathoms to Feet Converter', 'fathom', 'ft'],
    ['fathoms-to-meters', 'Fathoms to Meters Converter', 'fathom', 'm'],
    ['leagues-to-km', 'Leagues to Kilometers Converter', 'league', 'km'],
    ['light-years-to-km', 'Light Years to KM Converter', 'ly', 'km'],
    ['km-to-light-years', 'Kilometers to Light Years Converter', 'km', 'ly'],
    ['light-years-to-au', 'Light Years to AU Converter', 'ly', 'au'],
    ['au-to-km', 'Astronomical Units to KM Converter', 'au', 'km'],
    ['parsecs-to-light-years', 'Parsecs to Light Years Converter', 'pc', 'ly'],
    ['light-years-to-parsecs', 'Light Years to Parsecs Converter', 'ly', 'pc'],
    ['parsecs-to-au', 'Parsecs to AU Converter', 'pc', 'au']
  ],
  mass: [
    ['pounds-to-kg', 'Pounds to Kilograms Converter', 'lb', 'kg'],
    ['grams-to-ounces', 'Grams to Ounces Converter', 'g', 'oz'],
    ['ounces-to-grams', 'Ounces to Grams Converter', 'oz', 'g'],
    ['kg-to-grams', 'Kilograms to Grams Converter', 'kg', 'g'],
    ['grams-to-kg', 'Grams to Kilograms Converter', 'g', 'kg'],
    ['mg-to-grams', 'Milligrams to Grams Converter', 'mg', 'g'],
    ['grams-to-mg', 'Grams to Milligrams Converter', 'g', 'mg'],
    ['ug-to-mg', 'Micrograms to Milligrams Converter', 'ug', 'mg'],
    ['mg-to-ug', 'Milligrams to Micrograms Converter', 'mg', 'ug'],
    ['kg-to-tons', 'Kilograms to Metric Tons Converter', 'kg', 't'],
    ['tons-to-kg', 'Metric Tons to Kilograms Converter', 't', 'kg'],
    ['pounds-to-ounces', 'Pounds to Ounces Converter', 'lb', 'oz'],
    ['ounces-to-pounds', 'Ounces to Pounds Converter', 'oz', 'lb'],
    ['kg-to-ounces', 'Kilograms to Ounces Converter', 'kg', 'oz'],
    ['ounces-to-kg', 'Ounces to Kilograms Converter', 'oz', 'kg'],
    ['stones-to-kg', 'Stones to Kilograms Converter', 'st', 'kg'],
    ['kg-to-stones', 'Kilograms to Stones Converter', 'kg', 'st'],
    ['stones-to-pounds', 'Stones to Pounds Converter', 'st', 'lb'],
    ['pounds-to-stones', 'Pounds to Stones Converter', 'lb', 'st'],
    ['grams-to-pounds', 'Grams to Pounds Converter', 'g', 'lb'],
    ['pounds-to-grams', 'Pounds to Grams Converter', 'lb', 'g'],
    ['metric-tons-to-pounds', 'Metric Tons to Pounds Converter', 't', 'lb'],
    ['pounds-to-metric-tons', 'Pounds to Metric Tons Converter', 'lb', 't'],
    ['us-tons-to-metric-tons', 'US Tons to Metric Tons Converter', 'ust', 't'],
    ['metric-tons-to-us-tons', 'Metric Tons to US Tons Converter', 't', 'ust'],
    ['uk-tons-to-kg', 'UK Long Tons to KG Converter', 'ukt', 'kg'],
    ['us-tons-to-pounds', 'US Tons to Pounds Converter', 'ust', 'lb'],
    ['quintal-to-kg', 'Quintal to Kilograms Converter', 'quintal', 'kg'],
    ['kg-to-quintal', 'Kilograms to Quintal Converter', 'kg', 'quintal'],
    ['quintal-to-tons', 'Quintal to Metric Tons Converter', 'quintal', 't'],
    ['tola-to-grams', 'Tola to Grams Converter (Gold)', 'tola', 'g'],
    ['grams-to-tola', 'Grams to Tola Converter (Gold)', 'g', 'tola'],
    ['carat-to-grams', 'Carat to Grams Converter', 'ct', 'g'],
    ['grams-to-carat', 'Grams to Carat Converter', 'g', 'ct'],
    ['carat-to-mg', 'Carat to Milligrams Converter', 'ct', 'mg'],
    ['grains-to-grams', 'Grains to Grams Converter', 'gr', 'g'],
    ['grams-to-grains', 'Grams to Grains Converter', 'g', 'gr'],
    ['grains-to-mg', 'Grains to Milligrams Converter', 'gr', 'mg'],
    ['kg-to-mg', 'Kilograms to Milligrams Converter', 'kg', 'mg'],
    ['amu-to-grams', 'AMU to Grams Converter', 'amu', 'g']
  ],
  area: [
    ['acres-to-hectares', 'Acres to Hectares Converter', 'acre', 'hectare'],
    ['hectares-to-acres', 'Hectares to Acres Converter', 'hectare', 'acre'],
    ['sqft-to-sqm', 'Sq Feet to Sq Meters Converter', 'sqft', 'sqm'],
    ['sqm-to-sqft', 'Sq Meters to Sq Feet Converter', 'sqm', 'sqft'],
    ['acres-to-sqft', 'Acres to Sq Feet Converter', 'acre', 'sqft'],
    ['sqft-to-acres', 'Sq Feet to Acres Converter', 'sqft', 'acre'],
    ['acres-to-sqm', 'Acres to Sq Meters Converter', 'acre', 'sqm'],
    ['sqm-to-acres', 'Sq Meters to Acres Converter', 'sqm', 'acre'],
    ['acres-to-sqyd', 'Acres to Sq Yards (Gaj) Converter', 'acre', 'sqyd'],
    ['sqyd-to-acres', 'Sq Yards to Acres Converter', 'sqyd', 'acre'],
    ['sqyd-to-sqft', 'Sq Yards (Gaj) to Sq Feet Converter', 'sqyd', 'sqft'],
    ['sqft-to-sqyd', 'Sq Feet to Sq Yards (Gaj) Converter', 'sqft', 'sqyd'],
    ['sqyd-to-sqm', 'Sq Yards to Sq Meters Converter', 'sqyd', 'sqm'],
    ['sqm-to-sqyd', 'Sq Meters to Sq Yards Converter', 'sqm', 'sqyd'],
    ['hectares-to-sqm', 'Hectares to Sq Meters Converter', 'hectare', 'sqm'],
    ['sqm-to-hectares', 'Sq Meters to Hectares Converter', 'sqm', 'hectare'],
    ['hectares-to-sqft', 'Hectares to Sq Feet Converter', 'hectare', 'sqft'],
    ['hectares-to-sqkm', 'Hectares to Sq Kilometers Converter', 'hectare', 'sqkm'],
    ['sqkm-to-hectares', 'Sq Kilometers to Hectares Converter', 'sqkm', 'hectare'],
    ['sqkm-to-sqmi', 'Sq Kilometers to Sq Miles Converter', 'sqkm', 'sqmi'],
    ['sqmi-to-sqkm', 'Sq Miles to Sq Kilometers Converter', 'sqmi', 'sqkm'],
    ['sqmi-to-acres', 'Sq Miles to Acres Converter', 'sqmi', 'acre'],
    ['acres-to-sqmi', 'Acres to Sq Miles Converter', 'acre', 'sqmi'],
    ['sqcm-to-sqin', 'Sq CM to Sq Inches Converter', 'sqcm', 'sqin'],
    ['sqin-to-sqcm', 'Sq Inches to Sq CM Converter', 'sqin', 'sqcm'],
    ['sqft-to-sqin', 'Sq Feet to Sq Inches Converter', 'sqft', 'sqin'],
    ['sqin-to-sqft', 'Sq Inches to Sq Feet Converter', 'sqin', 'sqft'],
    ['sqm-to-sqcm', 'Sq Meters to Sq CM Converter', 'sqm', 'sqcm'],
    ['sqmm-to-sqcm', 'Sq MM to Sq CM Converter', 'sqmm', 'sqcm'],
    ['bigha-to-acre', 'Bigha to Acre Converter', 'bigha', 'acre'],
    ['acre-to-bigha', 'Acre to Bigha Converter', 'acre', 'bigha'],
    ['bigha-to-hectare', 'Bigha to Hectare Converter', 'bigha', 'hectare'],
    ['hectare-to-bigha', 'Hectare to Bigha Converter', 'hectare', 'bigha'],
    ['bigha-to-sqft', 'Bigha to Sq Feet Converter', 'bigha', 'sqft'],
    ['sqft-to-bigha', 'Sq Feet to Bigha Converter', 'sqft', 'bigha'],
    ['bigha-to-sqm', 'Bigha to Sq Meters Converter', 'bigha', 'sqm'],
    ['bigha-to-sqyd', 'Bigha to Gaj (Sq Yards) Converter', 'bigha', 'sqyd'],
    ['bigha-to-biswa', 'Bigha to Biswa Converter', 'bigha', 'biswa'],
    ['biswa-to-sqft', 'Biswa to Sq Feet Converter', 'biswa', 'sqft'],
    ['biswa-to-sqyd', 'Biswa to Gaj (Sq Yards) Converter', 'biswa', 'sqyd'],
    ['guntha-to-sqft', 'Guntha to Sq Feet Converter', 'guntha', 'sqft'],
    ['sqft-to-guntha', 'Sq Feet to Guntha Converter', 'sqft', 'guntha'],
    ['guntha-to-acre', 'Guntha to Acre Converter', 'guntha', 'acre'],
    ['acre-to-guntha', 'Acre to Guntha Converter', 'acre', 'guntha'],
    ['guntha-to-sqm', 'Guntha to Sq Meters Converter', 'guntha', 'sqm'],
    ['cent-to-sqft', 'Cent to Sq Feet Converter', 'cent', 'sqft'],
    ['sqft-to-cent', 'Sq Feet to Cent Converter', 'sqft', 'cent'],
    ['cent-to-acre', 'Cent to Acre Converter', 'cent', 'acre'],
    ['acre-to-cent', 'Acre to Cent Converter', 'acre', 'cent'],
    ['cent-to-sqm', 'Cent to Sq Meters Converter', 'cent', 'sqm'],
    ['kanal-to-marla', 'Kanal to Marla Converter', 'kanal', 'marla'],
    ['marla-to-kanal', 'Marla to Kanal Converter', 'marla', 'kanal'],
    ['kanal-to-sqft', 'Kanal to Sq Feet Converter', 'kanal', 'sqft'],
    ['marla-to-sqft', 'Marla to Sq Feet Converter', 'marla', 'sqft'],
    ['kanal-to-acre', 'Kanal to Acre Converter', 'kanal', 'acre'],
    ['acre-to-kanal', 'Acre to Kanal Converter', 'acre', 'kanal'],
    ['katha-to-sqft', 'Katha to Sq Feet Converter', 'katha', 'sqft'],
    ['sqft-to-katha', 'Sq Feet to Katha Converter', 'sqft', 'katha'],
    ['katha-to-decimal', 'Katha to Decimal (Dismil) Converter', 'katha', 'decimal'],
    ['decimal-to-sqft', 'Decimal (Dismil) to Sq Feet Converter', 'decimal', 'sqft'],
    ['ground-to-sqft', 'Ground to Sq Feet Converter', 'ground', 'sqft'],
    ['ankanam-to-sqft', 'Ankanam to Sq Feet Converter', 'ankanam', 'sqft'],
    ['murabba-to-acre', 'Murabba to Acre Converter', 'murabba', 'acre'],
    ['are-to-sqm', 'Are to Sq Meters Converter', 'are', 'sqm']
  ],
  volume: [
    ['liters-to-gallons', 'Liters to Gallons Converter', 'l', 'gal'],
    ['gallons-to-liters', 'Gallons to Liters Converter', 'gal', 'l'],
    ['ml-to-oz', 'ML to Fluid Ounces Converter', 'ml', 'floz'],
    ['oz-to-ml', 'Fluid Ounces to ML Converter', 'floz', 'ml'],
    ['liters-to-ml', 'Liters to Milliliters Converter', 'l', 'ml'],
    ['ml-to-liters', 'Milliliters to Liters Converter', 'ml', 'l'],
    ['cups-to-ml', 'Cups to Milliliters Converter', 'cup', 'ml'],
    ['ml-to-cups', 'Milliliters to Cups Converter', 'ml', 'cup'],
    ['cups-to-oz', 'Cups to Fluid Ounces Converter', 'cup', 'floz'],
    ['oz-to-cups', 'Fluid Ounces to Cups Converter', 'floz', 'cup'],
    ['tbsp-to-ml', 'Tablespoons to ML Converter', 'tbsp', 'ml'],
    ['ml-to-tbsp', 'ML to Tablespoons Converter', 'ml', 'tbsp'],
    ['tsp-to-ml', 'Teaspoons to ML Converter', 'tsp', 'ml'],
    ['ml-to-tsp', 'ML to Teaspoons Converter', 'ml', 'tsp'],
    ['tbsp-to-tsp', 'Tablespoons to Teaspoons Converter', 'tbsp', 'tsp'],
    ['tsp-to-tbsp', 'Teaspoons to Tablespoons Converter', 'tsp', 'tbsp'],
    ['cups-to-tbsp', 'Cups to Tablespoons Converter', 'cup', 'tbsp'],
    ['quarts-to-liters', 'Quarts to Liters Converter', 'qt', 'l'],
    ['liters-to-quarts', 'Liters to Quarts Converter', 'l', 'qt'],
    ['pints-to-ml', 'Pints to Milliliters Converter', 'pt', 'ml'],
    ['pints-to-liters', 'Pints to Liters Converter', 'pt', 'l'],
    ['gallons-to-quarts', 'Gallons to Quarts Converter', 'gal', 'qt'],
    ['gallons-to-cups', 'Gallons to Cups Converter', 'gal', 'cup'],
    ['gallons-to-oz', 'Gallons to Fluid Ounces Converter', 'gal', 'floz'],
    ['uk-gallons-to-liters', 'UK Imperial Gallons to Liters', 'ukgal', 'l'],
    ['us-gallons-to-uk-gallons', 'US Gallons to UK Gallons Converter', 'gal', 'ukgal'],
    ['cubic-meters-to-liters', 'Cubic Meters to Liters Converter', 'm3', 'l'],
    ['liters-to-cubic-meters', 'Liters to Cubic Meters Converter', 'l', 'm3'],
    ['cubic-feet-to-liters', 'Cubic Feet to Liters Converter', 'ft3', 'l'],
    ['liters-to-cubic-feet', 'Liters to Cubic Feet Converter', 'l', 'ft3'],
    ['cubic-cm-to-ml', 'Cubic CM (CC) to ML Converter', 'cm3', 'ml'],
    ['cubic-inches-to-ml', 'Cubic Inches to ML Converter', 'in3', 'ml'],
    ['cubic-meters-to-cubic-feet', 'Cubic Meters to Cubic Feet', 'm3', 'ft3'],
    ['cubic-feet-to-cubic-meters', 'Cubic Feet to Cubic Meters', 'ft3', 'm3'],
    ['cubic-yards-to-cubic-meters', 'Cubic Yards to Cubic Meters', 'yd3', 'm3'],
    ['cubic-feet-to-gallons', 'Cubic Feet to Gallons Converter', 'ft3', 'gal'],
    ['barrels-to-liters', 'Oil Barrels to Liters Converter', 'bbl', 'l'],
    ['barrels-to-gallons', 'Oil Barrels to Gallons Converter', 'bbl', 'gal'],
    ['kl-to-liters', 'Kiloliters to Liters Converter', 'kl', 'l'],
    ['dl-to-ml', 'Deciliters to Milliliters Converter', 'dl', 'ml'],
    ['cl-to-ml', 'Centiliters to Milliliters Converter', 'cl', 'ml']
  ],
  data: [
    ['gb-to-mb', 'GB to MB Converter', 'gb', 'mb'],
    ['kb-to-mb', 'KB to MB Converter', 'kb', 'mb'],
    ['mb-to-kb', 'MB to KB Converter', 'mb', 'kb'],
    ['gb-to-tb', 'GB to TB Converter', 'gb', 'tb'],
    ['tb-to-gb', 'TB to GB Converter', 'tb', 'gb'],
    ['tb-to-mb', 'TB to MB Converter', 'tb', 'mb'],
    ['tb-to-pb', 'TB to Petabytes Converter', 'tb', 'pb'],
    ['pb-to-tb', 'Petabytes to Terabytes Converter', 'pb', 'tb'],
    ['pb-to-gb', 'Petabytes to Gigabytes Converter', 'pb', 'gb'],
    ['eb-to-pb', 'Exabytes to Petabytes Converter', 'eb', 'pb'],
    ['bytes-to-kb', 'Bytes to Kilobytes Converter', 'byte', 'kb'],
    ['kb-to-bytes', 'Kilobytes to Bytes Converter', 'kb', 'byte'],
    ['bytes-to-mb', 'Bytes to Megabytes Converter', 'byte', 'mb'],
    ['mb-to-bytes', 'Megabytes to Bytes Converter', 'mb', 'byte'],
    ['bytes-to-gb', 'Bytes to Gigabytes Converter', 'byte', 'gb'],
    ['gb-to-kb', 'Gigabytes to Kilobytes Converter', 'gb', 'kb'],
    ['bits-to-bytes', 'Bits to Bytes Converter', 'bit', 'byte'],
    ['bytes-to-bits', 'Bytes to Bits Converter', 'byte', 'bit'],
    ['mib-to-mb', 'Mebibytes (MiB) to MB Converter', 'mib', 'mb10'],
    ['gib-to-gb', 'Gibibytes (GiB) to GB Converter', 'gib', 'gb10'],
    ['kib-to-kb', 'Kibibytes (KiB) to KB Converter', 'kib', 'kb10'],
    ['mbit-to-mb', 'Megabits to Megabytes Converter', 'mbit', 'mb'],
    ['gbit-to-gb', 'Gigabits to Gigabytes Converter', 'gbit', 'gb'],
    ['nibbles-to-bits', 'Nibbles to Bits Converter', 'nibble', 'bit'],
    ['nibbles-to-bytes', 'Nibbles to Bytes Converter', 'nibble', 'byte']
  ],
  bandwidth: [
    ['mbps-to-mbs', 'Mbps to MB/s Converter', 'mbps', 'mbs'],
    ['mbs-to-mbps', 'MB/s to Mbps Converter', 'mbs', 'mbps'],
    ['kbps-to-mbps', 'Kbps to Mbps Converter', 'kbps', 'mbps'],
    ['mbps-to-kbps', 'Mbps to Kbps Converter', 'mbps', 'kbps'],
    ['mbps-to-gbps', 'Mbps to Gbps Converter', 'mbps', 'gbps'],
    ['gbps-to-mbps', 'Gbps to Mbps Converter', 'gbps', 'mbps'],
    ['gbps-to-mbs', 'Gbps to MB/s Converter', 'gbps', 'mbs'],
    ['gbps-to-gbs', 'Gbps to GB/s Converter', 'gbps', 'gbs'],
    ['kbps-to-kbs', 'Kbps to KB/s Converter', 'kbps', 'kbs'],
    ['bps-to-kbps', 'bps to Kbps Converter', 'bps', 'kbps'],
    ['mbps-to-kbs', 'Mbps to KB/s Converter', 'mbps', 'kbs']
  ],
  speed: [
    ['kmh-to-mph', 'KM/H to MPH Converter', 'kmh', 'mph'],
    ['mph-to-kmh', 'MPH to KM/H Converter', 'mph', 'kmh'],
    ['mps-to-kmh', 'Meters/sec to KM/H Converter', 'mps', 'kmh'],
    ['kmh-to-mps', 'KM/H to Meters/sec Converter', 'kmh', 'mps'],
    ['mps-to-mph', 'Meters/sec to MPH Converter', 'mps', 'mph'],
    ['mph-to-mps', 'MPH to Meters/sec Converter', 'mph', 'mps'],
    ['knots-to-kmh', 'Knots to KM/H Converter', 'knot', 'kmh'],
    ['kmh-to-knots', 'KM/H to Knots Converter', 'kmh', 'knot'],
    ['knots-to-mph', 'Knots to MPH Converter', 'knot', 'mph'],
    ['mph-to-knots', 'MPH to Knots Converter', 'mph', 'knot'],
    ['fps-to-mps', 'Feet/sec to Meters/sec Converter', 'fps', 'mps'],
    ['mps-to-fps', 'Meters/sec to Feet/sec Converter', 'mps', 'fps'],
    ['mph-to-fps', 'MPH to Feet/sec Converter', 'mph', 'fps'],
    ['fpm-to-mps', 'Feet/min to Meters/sec Converter', 'fpm', 'mps'],
    ['mach-to-kmh', 'Mach to KM/H Converter', 'mach', 'kmh'],
    ['mach-to-mph', 'Mach to MPH Converter', 'mach', 'mph'],
    ['kmh-to-mach', 'KM/H to Mach Converter', 'kmh', 'mach'],
    ['light-speed-to-kmh', 'Speed of Light to KM/H', 'light', 'kmh']
  ],
  time: [
    ['seconds-to-minutes', 'Seconds to Minutes Converter', 'sec', 'min'],
    ['minutes-to-seconds', 'Minutes to Seconds Converter', 'min', 'sec'],
    ['minutes-to-hours', 'Minutes to Hours Converter', 'min', 'hr'],
    ['hours-to-minutes', 'Hours to Minutes Converter', 'hr', 'min'],
    ['hours-to-seconds', 'Hours to Seconds Converter', 'hr', 'sec'],
    ['seconds-to-hours', 'Seconds to Hours Converter', 'sec', 'hr'],
    ['hours-to-days', 'Hours to Days Converter', 'hr', 'day'],
    ['days-to-hours', 'Days to Hours Converter', 'day', 'hr'],
    ['days-to-minutes', 'Days to Minutes Converter', 'day', 'min'],
    ['days-to-seconds', 'Days to Seconds Converter', 'day', 'sec'],
    ['days-to-weeks', 'Days to Weeks Converter', 'day', 'wk'],
    ['weeks-to-days', 'Weeks to Days Converter', 'wk', 'day'],
    ['weeks-to-hours', 'Weeks to Hours Converter', 'wk', 'hr'],
    ['days-to-months', 'Days to Months Converter', 'day', 'mo'],
    ['months-to-days', 'Months to Days Converter', 'mo', 'day'],
    ['days-to-years', 'Days to Years Converter', 'day', 'yr'],
    ['years-to-days', 'Years to Days Converter', 'yr', 'day'],
    ['years-to-hours', 'Years to Hours Converter', 'yr', 'hr'],
    ['years-to-minutes', 'Years to Minutes Converter', 'yr', 'min'],
    ['years-to-seconds', 'Years to Seconds Converter', 'yr', 'sec'],
    ['years-to-weeks', 'Years to Weeks Converter', 'yr', 'wk'],
    ['years-to-months', 'Years to Months Converter', 'yr', 'mo'],
    ['ms-to-seconds', 'Milliseconds to Seconds Converter', 'ms', 'sec'],
    ['seconds-to-ms', 'Seconds to Milliseconds Converter', 'sec', 'ms'],
    ['us-to-ms', 'Microseconds to Milliseconds', 'us', 'ms'],
    ['ns-to-us', 'Nanoseconds to Microseconds', 'ns', 'us'],
    ['fortnight-to-days', 'Fortnight to Days Converter', 'fortnight', 'day'],
    ['decades-to-years', 'Decades to Years Converter', 'decade', 'yr'],
    ['centuries-to-years', 'Centuries to Years Converter', 'century', 'yr']
  ],
  temp: [
    ['fahrenheit-to-celsius', 'Fahrenheit to Celsius Converter', 'f', 'c'],
    ['celsius-to-kelvin', 'Celsius to Kelvin Converter', 'c', 'k'],
    ['kelvin-to-celsius', 'Kelvin to Celsius Converter', 'k', 'c'],
    ['fahrenheit-to-kelvin', 'Fahrenheit to Kelvin Converter', 'f', 'k'],
    ['kelvin-to-fahrenheit', 'Kelvin to Fahrenheit Converter', 'k', 'f'],
    ['celsius-to-rankine', 'Celsius to Rankine Converter', 'c', 'r'],
    ['rankine-to-celsius', 'Rankine to Celsius Converter', 'r', 'c'],
    ['fahrenheit-to-rankine', 'Fahrenheit to Rankine Converter', 'f', 'r'],
    ['rankine-to-fahrenheit', 'Rankine to Fahrenheit Converter', 'r', 'f'],
    ['kelvin-to-rankine', 'Kelvin to Rankine Converter', 'k', 'r'],
    ['celsius-to-reaumur', 'Celsius to Reaumur Converter', 'c', 're'],
    ['reaumur-to-celsius', 'Reaumur to Celsius Converter', 're', 'c']
  ],
  energy: [
    ['joules-to-kj', 'Joules to Kilojoules Converter', 'j', 'kj'],
    ['kj-to-joules', 'Kilojoules to Joules Converter', 'kj', 'j'],
    ['joules-to-calories', 'Joules to Calories Converter', 'j', 'cal'],
    ['calories-to-joules', 'Calories to Joules Converter', 'cal', 'j'],
    ['kcal-to-kj', 'Kilocalories to Kilojoules Converter', 'kcal', 'kj'],
    ['kj-to-kcal', 'Kilojoules to Kilocalories Converter', 'kj', 'kcal'],
    ['cal-to-kcal', 'Calories to Kilocalories Converter', 'cal', 'kcal'],
    ['kcal-to-cal', 'Kilocalories to Calories Converter', 'kcal', 'cal'],
    ['kwh-to-joules', 'kWh to Joules Converter', 'kwh', 'j'],
    ['joules-to-kwh', 'Joules to kWh Converter', 'j', 'kwh'],
    ['kwh-to-wh', 'kWh to Watt-hours Converter', 'kwh', 'wh'],
    ['wh-to-kwh', 'Watt-hours to kWh Converter', 'wh', 'kwh'],
    ['kwh-to-btu', 'kWh to BTU Converter', 'kwh', 'btu'],
    ['btu-to-kwh', 'BTU to kWh Converter', 'btu', 'kwh'],
    ['btu-to-joules', 'BTU to Joules Converter', 'btu', 'j'],
    ['joules-to-btu', 'Joules to BTU Converter', 'j', 'btu'],
    ['mwh-to-kwh', 'MWh to kWh Converter', 'mwh', 'kwh'],
    ['kwh-to-mwh', 'kWh to MWh Converter', 'kwh', 'mwh'],
    ['ev-to-joules', 'Electronvolts to Joules Converter', 'ev', 'j'],
    ['joules-to-ev', 'Joules to Electronvolts Converter', 'j', 'ev'],
    ['ftlb-to-joules', 'Foot-Pounds to Joules Converter', 'ftlb', 'j'],
    ['therm-to-kwh', 'Therms to kWh Converter', 'therm', 'kwh']
  ],
  power: [
    ['watts-to-kw', 'Watts to Kilowatts Converter', 'w', 'kw'],
    ['kw-to-watts', 'Kilowatts to Watts Converter', 'kw', 'w'],
    ['kw-to-hp', 'Kilowatts to Horsepower Converter', 'kw', 'hp'],
    ['hp-to-kw', 'Horsepower to Kilowatts Converter', 'hp', 'kw'],
    ['watts-to-hp', 'Watts to Horsepower Converter', 'w', 'hp'],
    ['hp-to-watts', 'Horsepower to Watts Converter', 'hp', 'w'],
    ['mw-to-kw', 'Megawatts to Kilowatts Converter', 'mw', 'kw'],
    ['kw-to-mw', 'Kilowatts to Megawatts Converter', 'kw', 'mw'],
    ['gw-to-mw', 'Gigawatts to Megawatts Converter', 'gw', 'mw'],
    ['hp-to-metric-hp', 'Mechanical HP to Metric HP (PS)', 'hp', 'mhp'],
    ['kw-to-btuhr', 'Kilowatts to BTU/hr Converter', 'kw', 'btuhr'],
    ['btuhr-to-watts', 'BTU/hr to Watts Converter', 'btuhr', 'w'],
    ['ton-ac-to-btuhr', 'AC Ton to BTU/hr Converter', 'tonref', 'btuhr'],
    ['ton-ac-to-kw', 'AC Ton to Kilowatts Converter', 'tonref', 'kw']
  ],
  pressure: [
    ['bar-to-psi', 'Bar to PSI Converter', 'bar', 'psi'],
    ['psi-to-bar', 'PSI to Bar Converter', 'psi', 'bar'],
    ['kpa-to-psi', 'Kilopascals (kPa) to PSI Converter', 'kpa', 'psi'],
    ['psi-to-kpa', 'PSI to Kilopascals (kPa) Converter', 'psi', 'kpa'],
    ['mpa-to-psi', 'Megapascals (MPa) to PSI Converter', 'mpa', 'psi'],
    ['psi-to-mpa', 'PSI to Megapascals (MPa) Converter', 'psi', 'mpa'],
    ['atm-to-psi', 'Atmospheres (atm) to PSI Converter', 'atm', 'psi'],
    ['psi-to-atm', 'PSI to Atmospheres Converter', 'psi', 'atm'],
    ['atm-to-bar', 'Atmospheres to Bar Converter', 'atm', 'bar'],
    ['bar-to-atm', 'Bar to Atmospheres Converter', 'bar', 'atm'],
    ['atm-to-kpa', 'Atmospheres to kPa Converter', 'atm', 'kpa'],
    ['bar-to-kpa', 'Bar to kPa Converter', 'bar', 'kpa'],
    ['pa-to-kpa', 'Pascals to Kilopascals Converter', 'pa', 'kpa'],
    ['mpa-to-bar', 'MPa to Bar Converter', 'mpa', 'bar'],
    ['hpa-to-mbar', 'Hectopascals (hPa) to Millibar', 'hpa', 'mbar'],
    ['mmhg-to-kpa', 'mmHg to kPa Converter', 'mmhg', 'kpa'],
    ['mmhg-to-psi', 'mmHg to PSI Converter', 'mmhg', 'psi'],
    ['torr-to-mmhg', 'Torr to mmHg Converter', 'torr', 'mmhg'],
    ['atm-to-mmhg', 'Atmospheres to mmHg Converter', 'atm', 'mmhg'],
    ['inhg-to-mbar', 'inHg to Millibars Converter', 'inhg', 'mbar']
  ],
  angle: [
    ['degrees-to-radians', 'Degrees to Radians Converter', 'deg', 'rad'],
    ['radians-to-degrees', 'Radians to Degrees Converter', 'rad', 'deg'],
    ['degrees-to-gradians', 'Degrees to Gradians Converter', 'deg', 'grad'],
    ['gradians-to-degrees', 'Gradians to Degrees Converter', 'grad', 'deg'],
    ['degrees-to-arcminutes', 'Degrees to Arcminutes Converter', 'deg', 'arcmin'],
    ['degrees-to-arcseconds', 'Degrees to Arcseconds Converter', 'deg', 'arcsec'],
    ['revolutions-to-degrees', 'Revolutions to Degrees Converter', 'rev', 'deg'],
    ['revolutions-to-radians', 'Revolutions to Radians Converter', 'rev', 'rad']
  ],
  frequency: [
    ['hz-to-khz', 'Hertz to Kilohertz Converter', 'hz', 'khz'],
    ['khz-to-mhz', 'Kilohertz to Megahertz Converter', 'khz', 'mhz'],
    ['mhz-to-ghz', 'Megahertz to Gigahertz Converter', 'mhz', 'ghz'],
    ['ghz-to-mhz', 'Gigahertz to Megahertz Converter', 'ghz', 'mhz'],
    ['rpm-to-hz', 'RPM to Hertz Converter', 'rpm', 'hz'],
    ['hz-to-rpm', 'Hertz to RPM Converter', 'hz', 'rpm'],
    ['rpm-to-radps', 'RPM to Radians/sec Converter', 'rpm', 'radps'],
    ['radps-to-rpm', 'Radians/sec to RPM Converter', 'radps', 'rpm']
  ],
  force: [
    ['newtons-to-lbf', 'Newtons to Pound-Force (lbf)', 'n', 'lbf'],
    ['lbf-to-newtons', 'Pound-Force to Newtons Converter', 'lbf', 'n'],
    ['newtons-to-kgf', 'Newtons to Kilogram-Force (kgf)', 'n', 'kgf'],
    ['kgf-to-newtons', 'Kilogram-Force to Newtons', 'kgf', 'n'],
    ['kn-to-newtons', 'Kilonewtons to Newtons Converter', 'kn', 'n'],
    ['kn-to-lbf', 'Kilonewtons to Pound-Force', 'kn', 'lbf'],
    ['newtons-to-dynes', 'Newtons to Dynes Converter', 'n', 'dyne'],
    ['ozf-to-newtons', 'Ounce-Force to Newtons Converter', 'ozf', 'n']
  ],
  torque: [
    ['nm-to-ftlb', 'Newton-Meters to Foot-Pounds', 'nm', 'ftlb'],
    ['ftlb-to-nm', 'Foot-Pounds to Newton-Meters', 'ftlb', 'nm'],
    ['nm-to-inlb', 'Newton-Meters to Inch-Pounds', 'nm', 'inlb'],
    ['inlb-to-nm', 'Inch-Pounds to Newton-Meters', 'inlb', 'nm'],
    ['ftlb-to-inlb', 'Foot-Pounds to Inch-Pounds', 'ftlb', 'inlb'],
    ['kgfm-to-nm', 'kgf-m to Newton-Meters Converter', 'kgfm', 'nm']
  ],
  flow: [
    ['lpm-to-gpm', 'Liters/min to GPM Converter', 'lpm', 'gpm'],
    ['gpm-to-lpm', 'GPM to Liters/min Converter', 'gpm', 'lpm'],
    ['lps-to-lpm', 'Liters/sec to Liters/min', 'lps', 'lpm'],
    ['m3h-to-lpm', 'm3/hour to Liters/min Converter', 'm3h', 'lpm'],
    ['lpm-to-m3h', 'Liters/min to m3/hour Converter', 'lpm', 'm3h'],
    ['cfm-to-m3h', 'CFM to m3/hour Converter', 'cfm', 'm3h'],
    ['m3h-to-cfm', 'm3/hour to CFM Converter', 'm3h', 'cfm'],
    ['cfm-to-lpm', 'CFM to Liters/min Converter', 'cfm', 'lpm'],
    ['lph-to-lpm', 'Liters/hour to Liters/min', 'lph', 'lpm']
  ],
  density: [
    ['kgm3-to-gcm3', 'kg/m3 to g/cm3 Converter', 'kgm3', 'gcm3'],
    ['gcm3-to-kgm3', 'g/cm3 to kg/m3 Converter', 'gcm3', 'kgm3'],
    ['kgm3-to-lbft3', 'kg/m3 to lb/ft3 Converter', 'kgm3', 'lbft3'],
    ['lbft3-to-kgm3', 'lb/ft3 to kg/m3 Converter', 'lbft3', 'kgm3'],
    ['gcm3-to-lbgal', 'g/cm3 to lb/gallon Converter', 'gcm3', 'lbgal']
  ],
  light: [
    ['lux-to-footcandle', 'Lux to Foot-Candles Converter', 'lux', 'fc'],
    ['footcandle-to-lux', 'Foot-Candles to Lux Converter', 'fc', 'lux'],
    ['lux-to-phot', 'Lux to Phot Converter', 'lux', 'phot']
  ],
  fuel: [
    ['mpg-to-kml', 'MPG to KM/Liter Converter', 'mpg', 'kml'],
    ['kml-to-mpg', 'KM/Liter to MPG Converter', 'kml', 'mpg'],
    ['l100km-to-mpg', 'L/100km to MPG Converter', 'l100', 'mpg'],
    ['mpg-to-l100km', 'MPG to L/100km Converter', 'mpg', 'l100'],
    ['kml-to-l100km', 'KM/Liter to L/100km Converter', 'kml', 'l100'],
    ['l100km-to-kml', 'L/100km to KM/Liter Converter', 'l100', 'kml'],
    ['uk-mpg-to-us-mpg', 'UK MPG to US MPG Converter', 'ukmpg', 'mpg']
  ],
  charge: [
    ['mah-to-ah', 'mAh to Ah Converter', 'mah', 'ah'],
    ['ah-to-mah', 'Ah to mAh Converter', 'ah', 'mah'],
    ['ah-to-coulombs', 'Ah to Coulombs Converter', 'ah', 'c'],
    ['uf-to-nf', 'Microfarad (uF) to Nanofarad (nF)', 'uf', 'nf'],
    ['nf-to-pf', 'Nanofarad (nF) to Picofarad (pF)', 'nf', 'pf'],
    ['uf-to-pf', 'Microfarad (uF) to Picofarad (pF)', 'uf', 'pf'],
    ['farad-to-uf', 'Farad (F) to Microfarad (uF)', 'f_cap', 'uf']
  ],
  radiation: [
    ['gray-to-rad', 'Gray to Rad Converter', 'gy', 'rad_d'],
    ['sievert-to-rem', 'Sievert to Rem Converter', 'sv', 'rem'],
    ['msv-to-rem', 'Millisievert to Rem Converter', 'msv', 'rem'],
    ['curie-to-bq', 'Curie to Becquerel Converter', 'ci', 'bq']
  ]
};

// Also generate comprehensive extra linear converters (electrical, typography, clothing/shoe, metric prefixes, etc.)
const EXTRA_FAMILIES = {
  metric: {
    name: 'Metric SI Prefixes',
    units: {
      pico: { label: 'Pico (10^-12)', factor: 1e-12 },
      nano: { label: 'Nano (10^-9)', factor: 1e-9 },
      micro: { label: 'Micro (10^-6)', factor: 1e-6 },
      milli: { label: 'Milli (10^-3)', factor: 1e-3 },
      centi: { label: 'Centi (10^-2)', factor: 1e-2 },
      deci: { label: 'Deci (10^-1)', factor: 1e-1 },
      base: { label: 'Base Unit (10^0)', factor: 1 },
      deca: { label: 'Deca (10^1)', factor: 10 },
      hecto: { label: 'Hecto (10^2)', factor: 100 },
      kilo: { label: 'Kilo (10^3)', factor: 1000 },
      mega: { label: 'Mega (10^6)', factor: 1e6 },
      giga: { label: 'Giga (10^9)', factor: 1e9 },
      tera: { label: 'Tera (10^12)', factor: 1e12 }
    }
  },
  typography: {
    name: 'CSS & Typography',
    units: {
      px: { label: 'Pixels (px @ 96 DPI)', factor: 1 },
      pt: { label: 'Points (pt)', factor: 96 / 72 },
      pc: { label: 'Picas (pc)', factor: 16 },
      rem: { label: 'REM (16px root)', factor: 16 },
      em: { label: 'EM (16px base)', factor: 16 },
      in_css: { label: 'Inches (96px)', factor: 96 },
      cm_css: { label: 'Centimeters (CSS)', factor: 96 / 2.54 },
      mm_css: { label: 'Millimeters (CSS)', factor: 96 / 25.4 }
    }
  },
  electrical: {
    name: 'Electrical Current & Voltage',
    units: {
      ua: { label: 'Microampere (uA)', factor: 1e-6 },
      ma: { label: 'Milliampere (mA)', factor: 0.001 },
      a: { label: 'Ampere (A)', factor: 1 },
      ka: { label: 'Kiloampere (kA)', factor: 1000 }
    }
  },
  voltage: {
    name: 'Voltage',
    units: {
      uv: { label: 'Microvolt (uV)', factor: 1e-6 },
      mv: { label: 'Millivolt (mV)', factor: 0.001 },
      v: { label: 'Volt (V)', factor: 1 },
      kv: { label: 'Kilovolt (kV)', factor: 1000 },
      megv: { label: 'Megavolt (MV)', factor: 1e6 }
    }
  },
  resistance: {
    name: 'Resistance',
    units: {
      mohm: { label: 'Milliohm (mOhm)', factor: 0.001 },
      ohm: { label: 'Ohm (Ohm)', factor: 1 },
      kohm: { label: 'Kiloohm (kOhm)', factor: 1000 },
      megaohm: { label: 'Megaohm (MOhm)', factor: 1e6 }
    }
  },
  luminance: {
    name: 'Luminance',
    units: {
      nit: { label: 'Nit (cd/m2)', factor: 1 },
      sb: { label: 'Stilb (cd/cm2)', factor: 10000 },
      fl: { label: 'Foot-lambert (fL)', factor: 3.4262591 },
      lambert: { label: 'Lambert (L)', factor: 3183.09886 }
    }
  },
  concentration: {
    name: 'Parts & Ratio',
    units: {
      pct: { label: 'Percent (%)', factor: 0.01 },
      permille: { label: 'Per Mille (o/oo)', factor: 0.001 },
      ppm: { label: 'Parts Per Million (ppm)', factor: 1e-6 },
      ppb: { label: 'Parts Per Billion (ppb)', factor: 1e-9 },
      ppt: { label: 'Parts Per Trillion (ppt)', factor: 1e-12 },
      bps_r: { label: 'Basis Points (bps)', factor: 0.0001 }
    }
  },
  magnetic: {
    name: 'Magnetic Flux Density',
    units: {
      t_mag: { label: 'Tesla (T)', factor: 1 },
      mt_mag: { label: 'Millitesla (mT)', factor: 0.001 },
      ut_mag: { label: 'Microtesla (uT)', factor: 1e-6 },
      gauss: { label: 'Gauss (G)', factor: 0.0001 }
    }
  },
  visco: {
    name: 'Dynamic Viscosity',
    units: {
      pas: { label: 'Pascal-second (Pa-s)', factor: 1 },
      poise: { label: 'Poise (P)', factor: 0.1 },
      cp: { label: 'Centipoise (cP)', factor: 0.001 },
      mpas: { label: 'Millipascal-sec (mPa-s)', factor: 0.001 }
    }
  },
  cookingweight: {
    name: 'Kitchen Volume & Spoons',
    units: {
      drop: { label: 'Metric Drop (0.05 mL)', factor: 0.05 },
      dash: { label: 'Dash (0.62 mL)', factor: 0.616115 },
      pinch: { label: 'Pinch (0.31 mL)', factor: 0.308057 },
      tsp_m: { label: 'Metric Teaspoon (5 mL)', factor: 5 },
      dsp_m: { label: 'Dessertspoon (10 mL)', factor: 10 },
      tbsp_m: { label: 'Metric Tablespoon (15 mL)', factor: 15 },
      shot: { label: 'Standard Shot (44.36 mL)', factor: 44.3603 },
      cup_m: { label: 'Metric Cup (250 mL)', factor: 250 },
      bottle: { label: 'Standard Bottle (750 mL)', factor: 750 }
    }
  }
};

Object.assign(LINEAR_FAMILIES, EXTRA_FAMILIES);

const EXTRA_PAIRS = {
  metric: [
    ['kilo-to-mega', 'Kilo to Mega SI Prefix Converter', 'kilo', 'mega'],
    ['mega-to-giga', 'Mega to Giga SI Prefix Converter', 'mega', 'giga'],
    ['giga-to-tera', 'Giga to Tera SI Prefix Converter', 'giga', 'tera'],
    ['milli-to-micro', 'Milli to Micro SI Prefix Converter', 'milli', 'micro'],
    ['micro-to-nano', 'Micro to Nano SI Prefix Converter', 'micro', 'nano'],
    ['nano-to-pico', 'Nano to Pico SI Prefix Converter', 'nano', 'pico'],
    ['centi-to-milli', 'Centi to Milli SI Prefix Converter', 'centi', 'milli'],
    ['deci-to-centi', 'Deci to Centi SI Prefix Converter', 'deci', 'centi'],
    ['hecto-to-kilo', 'Hecto to Kilo SI Prefix Converter', 'hecto', 'kilo'],
    ['deca-to-base', 'Deca to Base SI Unit Converter', 'deca', 'base'],
    ['tera-to-giga', 'Tera to Giga SI Prefix Converter', 'tera', 'giga'],
    ['pico-to-nano', 'Pico to Nano SI Prefix Converter', 'pico', 'nano']
  ],
  typography: [
    ['px-to-rem', 'PX to REM Converter', 'px', 'rem'],
    ['rem-to-px', 'REM to PX Converter', 'rem', 'px'],
    ['px-to-em', 'PX to EM Converter', 'px', 'em'],
    ['em-to-px', 'EM to PX Converter', 'em', 'px'],
    ['px-to-pt', 'Pixels (PX) to Points (PT)', 'px', 'pt'],
    ['pt-to-px', 'Points (PT) to Pixels (PX)', 'pt', 'px'],
    ['px-to-inches', 'Pixels to Inches (@ 96 DPI)', 'px', 'in_css'],
    ['inches-to-px', 'Inches to Pixels (@ 96 DPI)', 'in_css', 'px'],
    ['px-to-cm', 'Pixels to CM (@ 96 DPI)', 'px', 'cm_css'],
    ['cm-to-px', 'CM to Pixels (@ 96 DPI)', 'cm_css', 'px'],
    ['px-to-mm', 'Pixels to MM (@ 96 DPI)', 'px', 'mm_css'],
    ['mm-to-px', 'MM to Pixels (@ 96 DPI)', 'mm_css', 'px'],
    ['pt-to-pica', 'Points (PT) to Picas (PC)', 'pt', 'pc'],
    ['pica-to-px', 'Picas (PC) to Pixels (PX)', 'pc', 'px'],
    ['pt-to-rem', 'Points (PT) to REM Converter', 'pt', 'rem']
  ],
  electrical: [
    ['amps-to-milliamps', 'Amps to Milliamps (mA) Converter', 'a', 'ma'],
    ['milliamps-to-amps', 'Milliamps (mA) to Amps Converter', 'ma', 'a'],
    ['ma-to-ua', 'Milliamps to Microamps Converter', 'ma', 'ua'],
    ['ka-to-amps', 'Kiloamps to Amps Converter', 'ka', 'a']
  ],
  voltage: [
    ['volts-to-mv', 'Volts to Millivolts (mV) Converter', 'v', 'mv'],
    ['mv-to-volts', 'Millivolts to Volts Converter', 'mv', 'v'],
    ['kv-to-volts', 'Kilovolts (kV) to Volts Converter', 'kv', 'v'],
    ['volts-to-kv', 'Volts to Kilovolts (kV) Converter', 'v', 'kv'],
    ['megavolts-to-kv', 'Megavolts to Kilovolts Converter', 'megv', 'kv']
  ],
  resistance: [
    ['ohms-to-kohms', 'Ohms to Kiloohms Converter', 'ohm', 'kohm'],
    ['kohms-to-ohms', 'Kiloohms to Ohms Converter', 'kohm', 'ohm'],
    ['kohms-to-megaohms', 'Kiloohms to Megaohms Converter', 'kohm', 'megaohm'],
    ['ohms-to-milliohms', 'Ohms to Milliohms Converter', 'ohm', 'mohm']
  ],
  luminance: [
    ['nits-to-footlamberts', 'Nits to Foot-Lamberts Converter', 'nit', 'fl'],
    ['footlamberts-to-nits', 'Foot-Lamberts to Nits Converter', 'fl', 'nit'],
    ['stilb-to-nits', 'Stilb to Nits Converter', 'sb', 'nit']
  ],
  concentration: [
    ['percent-to-ppm', 'Percent (%) to PPM Converter', 'pct', 'ppm'],
    ['ppm-to-percent', 'PPM to Percent (%) Converter', 'ppm', 'pct'],
    ['ppm-to-ppb', 'PPM to PPB Converter', 'ppm', 'ppb'],
    ['ppb-to-ppm', 'PPB to PPM Converter', 'ppb', 'ppm'],
    ['percent-to-permille', 'Percent to Per Mille Converter', 'pct', 'permille'],
    ['percent-to-bps', 'Percent to Basis Points (bps)', 'pct', 'bps_r'],
    ['bps-to-percent', 'Basis Points (bps) to Percent', 'bps_r', 'pct'],
    ['ppm-to-ppt', 'PPM to PPT Converter', 'ppm', 'ppt']
  ],
  magnetic: [
    ['tesla-to-gauss', 'Tesla to Gauss Converter', 't_mag', 'gauss'],
    ['gauss-to-tesla', 'Gauss to Tesla Converter', 'gauss', 't_mag'],
    ['tesla-to-millitesla', 'Tesla to Millitesla Converter', 't_mag', 'mt_mag'],
    ['microtesla-to-gauss', 'Microtesla to Gauss Converter', 'ut_mag', 'gauss']
  ],
  visco: [
    ['pas-to-cp', 'Pascal-Seconds to Centipoise', 'pas', 'cp'],
    ['cp-to-pas', 'Centipoise to Pascal-Seconds', 'cp', 'pas'],
    ['poise-to-cp', 'Poise to Centipoise Converter', 'poise', 'cp']
  ],
  cookingweight: [
    ['metric-cup-to-ml', 'Metric Cup (250mL) to ML Converter', 'cup_m', 'drop'],
    ['shot-to-ml', 'Shot Glass to Tablespoon Converter', 'shot', 'tbsp_m'],
    ['pinch-to-tsp', 'Pinches to Teaspoons Converter', 'pinch', 'tsp_m'],
    ['dash-to-tsp', 'Dashes to Teaspoons Converter', 'dash', 'tsp_m'],
    ['bottle-to-cup', '750mL Bottle to Metric Cups', 'bottle', 'cup_m'],
    ['dsp-to-tsp', 'Dessertspoon to Teaspoon Converter', 'dsp_m', 'tsp_m']
  ]
};

Object.assign(PAIR_DEFINITIONS, EXTRA_PAIRS);

// Cross-dimensional & Number/Base/Encoding Converters (~65 tools)
const SPECIAL_CONVERTERS = [
  ['decimal-to-binary', 'Decimal to Binary Converter', 'base', { from: 10, to: 2, sample: '42' }],
  ['binary-to-decimal', 'Binary to Decimal Converter', 'base', { from: 2, to: 10, sample: '101010' }],
  ['decimal-to-hex', 'Decimal to Hexadecimal Converter', 'base', { from: 10, to: 16, sample: '255' }],
  ['hex-to-decimal', 'Hexadecimal to Decimal Converter', 'base', { from: 16, to: 10, sample: 'FF' }],
  ['decimal-to-octal', 'Decimal to Octal Converter', 'base', { from: 10, to: 8, sample: '64' }],
  ['octal-to-decimal', 'Octal to Decimal Converter', 'base', { from: 8, to: 10, sample: '100' }],
  ['binary-to-hex', 'Binary to Hexadecimal Converter', 'base', { from: 2, to: 16, sample: '11111111' }],
  ['hex-to-binary', 'Hexadecimal to Binary Converter', 'base', { from: 16, to: 2, sample: 'A5' }],
  ['binary-to-octal', 'Binary to Octal Converter', 'base', { from: 2, to: 8, sample: '110101' }],
  ['octal-to-binary', 'Octal to Binary Converter', 'base', { from: 8, to: 2, sample: '755' }],
  ['hex-to-octal', 'Hexadecimal to Octal Converter', 'base', { from: 16, to: 8, sample: '1FF' }],
  ['octal-to-hex', 'Octal to Hexadecimal Converter', 'base', { from: 8, to: 16, sample: '777' }],
  ['base36-to-decimal', 'Base36 to Decimal Converter', 'base', { from: 36, to: 10, sample: 'SMARTHUB' }],
  ['decimal-to-base36', 'Decimal to Base36 Converter', 'base', { from: 10, to: 36, sample: '123456789' }],
  ['number-to-roman', 'Number to Roman Numerals Converter', 'roman', { dir: 'toRoman', sample: '2026' }],
  ['roman-to-number', 'Roman Numerals to Number Converter', 'roman', { dir: 'toInt', sample: 'MMXXVI' }],
  ['number-to-words-english', 'Number to Words Converter (Million/Billion)', 'words', { mode: 'intl', sample: '125430' }],
  ['number-to-words-indian', 'Number to Words Converter (Lakh/Crore)', 'words', { mode: 'indian', sample: '1542000' }],
  ['crore-to-million', 'Crore to Million Converter', 'scale', { aLabel: 'Crores (Cr)', bLabel: 'Millions (M)', factor: 10, sample: '1' }],
  ['million-to-crore', 'Million to Crore Converter', 'scale', { aLabel: 'Millions (M)', bLabel: 'Crores (Cr)', factor: 0.1, sample: '10' }],
  ['lakh-to-million', 'Lakh to Million Converter', 'scale', { aLabel: 'Lakhs', bLabel: 'Millions (M)', factor: 0.1, sample: '10' }],
  ['million-to-lakh', 'Million to Lakh Converter', 'scale', { aLabel: 'Millions (M)', bLabel: 'Lakhs', factor: 10, sample: '1' }],
  ['lakh-to-thousand', 'Lakh to Thousand Converter', 'scale', { aLabel: 'Lakhs', bLabel: 'Thousands (K)', factor: 100, sample: '5' }],
  ['billion-to-crore', 'Billion to Crore Converter', 'scale', { aLabel: 'Billions (B)', bLabel: 'Crores (Cr)', factor: 100, sample: '1' }],
  ['crore-to-billion', 'Crore to Billion Converter', 'scale', { aLabel: 'Crores (Cr)', bLabel: 'Billions (B)', factor: 0.01, sample: '100' }],
  ['arab-to-billion', 'Arab to Billion Converter', 'scale', { aLabel: 'Arab', bLabel: 'Billions (B)', factor: 1, sample: '5' }],
  ['kharab-to-trillion', 'Kharab to Trillion Converter', 'scale', { aLabel: 'Kharab', bLabel: 'Trillions (T)', factor: 0.1, sample: '10' }],
  ['dozen-to-pieces', 'Dozen to Pieces Converter', 'scale', { aLabel: 'Dozens', bLabel: 'Pieces / Units', factor: 12, sample: '5' }],
  ['gross-to-pieces', 'Gross to Pieces Converter', 'scale', { aLabel: 'Gross', bLabel: 'Pieces / Units', factor: 144, sample: '2' }],
  ['ream-to-sheets', 'Ream to Paper Sheets Converter', 'scale', { aLabel: 'Reams', bLabel: 'Sheets (A4)', factor: 500, sample: '3' }],
  ['fraction-to-decimal', 'Fraction to Decimal Converter', 'frac', { mode: 'f2d', sample: '3/8' }],
  ['decimal-to-fraction', 'Decimal to Fraction Converter', 'frac', { mode: 'd2f', sample: '0.375' }],
  ['fraction-to-percent', 'Fraction to Percentage Converter', 'frac', { mode: 'f2p', sample: '7/8' }],
  ['ratio-to-percentage', 'Ratio to Percentage Converter', 'frac', { mode: 'r2p', sample: '3:5' }],
  ['scientific-notation-converter', 'Scientific Notation Converter', 'scinot', { sample: '149600000' }],
  ['ascii-to-binary', 'Text / ASCII to Binary Converter', 'textbin', { mode: 't2b', sample: 'SmartHub' }],
  ['binary-to-ascii', 'Binary to Text / ASCII Converter', 'textbin', { mode: 'b2t', sample: '01001000 01101001' }],
  ['text-to-hex', 'Text to Hexadecimal Converter', 'texthex', { mode: 't2h', sample: 'Hello 2026' }],
  ['hex-to-text', 'Hexadecimal to Text Converter', 'texthex', { mode: 'h2t', sample: '48 65 6C 6C 6F' }],
  ['text-to-decimal-ascii', 'Text to ASCII Decimal Codes', 'textdec', { mode: 't2d', sample: 'ABC' }],
  ['decimal-ascii-to-text', 'ASCII Decimal Codes to Text', 'textdec', { mode: 'd2t', sample: '65 66 67' }],
  ['timezone-ist-to-utc', 'IST to UTC Time Converter', 'tz', { fromOff: 330, toOff: 0, fromLbl: 'IST (India UTC+5:30)', toLbl: 'UTC (GMT)' }],
  ['timezone-utc-to-ist', 'UTC to IST Time Converter', 'tz', { fromOff: 0, toOff: 330, fromLbl: 'UTC (GMT)', toLbl: 'IST (India UTC+5:30)' }],
  ['timezone-est-to-ist', 'EST (US East) to IST Converter', 'tz', { fromOff: -300, toOff: 330, fromLbl: 'EST (UTC-5)', toLbl: 'IST (UTC+5:30)' }],
  ['timezone-pst-to-ist', 'PST (US West) to IST Converter', 'tz', { fromOff: -480, toOff: 330, fromLbl: 'PST (UTC-8)', toLbl: 'IST (UTC+5:30)' }],
  ['timezone-dubai-to-ist', 'Dubai (GST) to IST Time Converter', 'tz', { fromOff: 240, toOff: 330, fromLbl: 'Dubai GST (UTC+4)', toLbl: 'IST (UTC+5:30)' }],
  ['timezone-london-to-ist', 'London (GMT) to IST Time Converter', 'tz', { fromOff: 0, toOff: 330, fromLbl: 'London GMT', toLbl: 'IST (UTC+5:30)' }],
  ['timezone-tokyo-to-ist', 'Tokyo (JST) to IST Time Converter', 'tz', { fromOff: 540, toOff: 330, fromLbl: 'Tokyo JST (UTC+9)', toLbl: 'IST (UTC+5:30)' }],
  ['timezone-singapore-to-ist', 'Singapore (SGT) to IST Converter', 'tz', { fromOff: 480, toOff: 330, fromLbl: 'Singapore SGT (UTC+8)', toLbl: 'IST (UTC+5:30)' }],
  ['timezone-est-to-pst', 'EST to PST Time Converter', 'tz', { fromOff: -300, toOff: -480, fromLbl: 'EST (UTC-5)', toLbl: 'PST (UTC-8)' }],
  ['timezone-utc-to-est', 'UTC to EST Time Converter', 'tz', { fromOff: 0, toOff: -300, fromLbl: 'UTC (GMT)', toLbl: 'EST (UTC-5)' }],
  ['shoe-size-us-to-uk-eu', 'Shoe Size Converter (US/UK/EU/CM)', 'shoe', {}],
  ['ring-size-converter', 'Ring Size Converter (US/UK/India/MM)', 'ring', {}],
  ['clothing-size-converter', 'Clothing Size Converter (US/UK/EU/Asia)', 'cloth', {}],
  ['paper-size-converter', 'Paper Size Converter (A0-A6, Letter, Legal)', 'paper', {}],
  ['screen-resolution-aspect', 'Screen Resolution & PPI Converter', 'screen', {}],
  ['audio-bitrate-filesize', 'Audio Bitrate to File Size Converter', 'bitrate', {}],
  ['video-bitrate-filesize', 'Video Bitrate to File Size Converter', 'vbitrate', {}],
  ['cooking-butter-cup-grams', 'Butter Cups to Grams & Oz Converter', 'ingr', { name: 'Butter', gramsPerCup: 227 }],
  ['cooking-flour-cup-grams', 'All-Purpose Flour Cups to Grams', 'ingr', { name: 'Flour', gramsPerCup: 125 }],
  ['cooking-sugar-cup-grams', 'White Sugar Cups to Grams Converter', 'ingr', { name: 'Granulated Sugar', gramsPerCup: 200 }],
  ['cooking-rice-cup-grams', 'Uncooked Rice Cups to Grams', 'ingr', { name: 'Uncooked Rice', gramsPerCup: 185 }],
  ['cooking-milk-cup-grams', 'Milk & Cream Cups to Grams / ML', 'ingr', { name: 'Milk', gramsPerCup: 245 }],
  ['cooking-honey-cup-grams', 'Honey & Syrup Cups to Grams Converter', 'ingr', { name: 'Honey', gramsPerCup: 340 }],
  ['cooking-oats-cup-grams', 'Rolled Oats Cups to Grams Converter', 'ingr', { name: 'Rolled Oats', gramsPerCup: 90 }],
  ['waits-watts-amps-dc', 'Watts to Amps & Volts Converter (DC/AC)', 'elec_law', {}]
];

// Additional useful everyday unit pairs across families to reach 460+
const EXTRA_LINEAR_COMBOS = [
  ['length', 'nm-to-cm', 'Nanometers to Centimeters Converter', 'nm', 'cm'],
  ['length', 'angstrom-to-m', 'Angstrom to Meters Converter', 'angstrom', 'm'],
  ['length', 'inches-to-km', 'Inches to Kilometers Converter', 'in', 'km'],
  ['length', 'yards-to-cm', 'Yards to Centimeters Converter', 'yd', 'cm'],
  ['length', 'furlongs-to-km', 'Furlongs to Kilometers Converter', 'furlong', 'km'],
  ['length', 'chains-to-km', 'Chains to Kilometers Converter', 'chain', 'km'],
  ['length', 'miles-to-cm', 'Miles to Centimeters Converter', 'mi', 'cm'],
  ['length', 'mm-to-ft', 'Millimeters to Feet Converter', 'mm', 'ft'],
  ['length', 'ft-to-mm', 'Feet to Millimeters Converter', 'ft', 'mm'],
  ['mass', 'kg-to-ug', 'Kilograms to Micrograms Converter', 'kg', 'ug'],
  ['mass', 'tola-to-kg', 'Tola to Kilograms Converter', 'tola', 'kg'],
  ['mass', 'tola-to-oz', 'Tola to Ounces Converter', 'tola', 'oz'],
  ['mass', 'carat-to-oz', 'Carat to Ounces Converter', 'ct', 'oz'],
  ['mass', 'quintal-to-lb', 'Quintal to Pounds Converter', 'quintal', 'lb'],
  ['mass', 'uk-tons-to-metric-tons', 'UK Long Tons to Metric Tons', 'ukt', 't'],
  ['mass', 'stones-to-grams', 'Stones to Grams Converter', 'st', 'g'],
  ['area', 'bigha-to-guntha', 'Bigha to Guntha Converter', 'bigha', 'guntha'],
  ['area', 'hectare-to-guntha', 'Hectare to Guntha Converter', 'hectare', 'guntha'],
  ['area', 'hectare-to-cent', 'Hectare to Cent Converter', 'hectare', 'cent'],
  ['area', 'hectare-to-sqyd', 'Hectare to Sq Yards (Gaj) Converter', 'hectare', 'sqyd'],
  ['area', 'kanal-to-hectare', 'Kanal to Hectare Converter', 'kanal', 'hectare'],
  ['area', 'marla-to-sqyd', 'Marla to Sq Yards (Gaj) Converter', 'marla', 'sqyd'],
  ['area', 'katha-to-acre', 'Katha to Acre Converter', 'katha', 'acre'],
  ['area', 'decimal-to-acre', 'Decimal (Dismil) to Acre Converter', 'decimal', 'acre'],
  ['area', 'sqkm-to-acres', 'Sq Kilometers to Acres Converter', 'sqkm', 'acre'],
  ['area', 'sqkm-to-sqft', 'Sq Kilometers to Sq Feet Converter', 'sqkm', 'sqft'],
  ['volume', 'cubic-meters-to-gallons', 'Cubic Meters to US Gallons', 'm3', 'gal'],
    ['volume', 'gallons-to-cubic-meters', 'US Gallons to Cubic Meters', 'gal', 'm3'],
  ['volume', 'liters-to-cups', 'Liters to Cups Converter', 'l', 'cup'],
  ['volume', 'cups-to-liters', 'Cups to Liters Converter', 'cup', 'l'],
  ['volume', 'liters-to-tbsp', 'Liters to Tablespoons Converter', 'l', 'tbsp'],
  ['volume', 'pints-to-cups', 'Pints to Cups Converter', 'pt', 'cup'],
  ['volume', 'quarts-to-cups', 'Quarts to Cups Converter', 'qt', 'cup'],
  ['volume', 'floz-to-tbsp', 'Fluid Ounces to Tablespoons', 'floz', 'tbsp'],
  ['volume', 'cubic-inches-to-liters', 'Cubic Inches to Liters', 'in3', 'l'],
  ['data', 'tb-to-bytes', 'Terabytes to Bytes Converter', 'tb', 'byte'],
  ['data', 'gb-to-bits', 'Gigabytes to Bits Converter', 'gb', 'bit'],
  ['data', 'mb-to-mbit', 'Megabytes to Megabits Converter', 'mb', 'mbit'],
  ['data', 'gb-to-gbit', 'Gigabytes to Gigabits Converter', 'gb', 'gbit'],
  ['speed', 'knots-to-mps', 'Knots to Meters/sec Converter', 'knot', 'mps'],
  ['speed', 'mps-to-knots', 'Meters/sec to Knots Converter', 'mps', 'knot'],
  ['speed', 'kmh-to-fps', 'KM/H to Feet/sec Converter', 'kmh', 'fps'],
  ['speed', 'mach-to-mps', 'Mach to Meters/sec Converter', 'mach', 'mps'],
  ['time', 'months-to-hours', 'Months to Hours Converter', 'mo', 'hr'],
  ['time', 'months-to-weeks', 'Months to Weeks Converter', 'mo', 'wk'],
  ['time', 'decades-to-days', 'Decades to Days Converter', 'decade', 'day'],
  ['time', 'centuries-to-days', 'Centuries to Days Converter', 'century', 'day'],
  ['energy', 'kj-to-wh', 'Kilojoules to Watt-hours Converter', 'kj', 'wh'],
  ['energy', 'kcal-to-kwh', 'Kilocalories to kWh Converter', 'kcal', 'kwh'],
  ['energy', 'mj-to-kwh', 'Megajoules to kWh Converter', 'mj', 'kwh'],
  ['energy', 'kwh-to-mj', 'kWh to Megajoules Converter', 'kwh', 'mj'],
  ['power', 'mw-to-hp', 'Megawatts to Horsepower Converter', 'mw', 'hp'],
  ['power', 'mhp-to-kw', 'Metric HP (PS) to Kilowatts', 'mhp', 'kw'],
  ['pressure', 'kpa-to-bar', 'kPa to Bar Converter', 'kpa', 'bar'],
  ['pressure', 'bar-to-mmhg', 'Bar to mmHg Converter', 'bar', 'mmhg'],
  ['pressure', 'psi-to-mmhg', 'PSI to mmHg Converter', 'psi', 'mmhg'],
  ['pressure', 'kpa-to-atm', 'kPa to Atmospheres Converter', 'kpa', 'atm']
];

function buildLinearConverter(id, name, familyKey, fromKey, toKey) {
  const fam = LINEAR_FAMILIES[familyKey];
  const uFrom = fam.units[fromKey];
  const uTo = fam.units[toKey];
  const isTemp = familyKey === 'temp';
  const unitKeys = Object.keys(fam.units);
  const unitDataJson = JSON.stringify(fam.units);

  const renderWorkspace = () => `
    <div class="workspace-grid">
      <div class="workspace-col">
        <div class="form-group">
          <label class="form-label" for="conv-val-a">From: ${uFrom.label}</label>
          <input type="number" id="conv-val-a" class="form-control" value="1" step="any" placeholder="Enter value...">
        </div>
        <div style="display:flex;gap:0.75rem;align-items:center;margin-bottom:1.25rem;flex-wrap:wrap;">
          <button type="button" id="conv-swap" class="btn btn-secondary" style="flex:1;">&#8645; Swap Direction</button>
          <select id="conv-prec" class="form-control" style="width:auto;min-width:130px;">
            <option value="2">2 Decimals</option>
            <option value="4" selected>4 Decimals</option>
            <option value="6">6 Decimals</option>
            <option value="8">8 Decimals</option>
          </select>
          <button type="button" id="conv-clear" class="btn btn-secondary">Clear</button>
        </div>
        <div class="form-group">
          <label class="form-label" for="conv-val-b">To: ${uTo.label}</label>
          <input type="number" id="conv-val-b" class="form-control" step="any" placeholder="Converted result...">
        </div>
        <div id="conv-formula" style="padding:0.75rem 1rem;border-radius:var(--radius-md);background:var(--bg-surface-alt);border:1px solid var(--border-color);font-size:0.875rem;color:var(--text-muted);">
          Calculating formula...
        </div>
      </div>
      <div class="workspace-col">
        <div class="result-box">
          <div class="result-header">
            <span class="result-title">Instant Conversion Result</span>
            <button type="button" id="conv-copy" class="btn btn-primary" style="padding:0.4rem 0.85rem;font-size:0.8rem;">Copy Result</button>
          </div>
          <div id="conv-big-res" class="result-value-big">--</div>
          <div id="conv-sub-res" style="color:var(--text-muted);font-size:0.9rem;margin-bottom:1rem;"></div>
          <div style="font-size:0.8125rem;font-weight:700;margin-bottom:0.5rem;color:var(--text-main);">All ${fam.name} Equivalents</div>
          <div id="conv-all-units" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.5rem;margin-bottom:1rem;"></div>
          <div style="font-size:0.8125rem;font-weight:700;margin-bottom:0.5rem;color:var(--text-main);">Quick Reference Table</div>
          <table class="calc-table" id="conv-ref-table">
            <thead><tr><th id="th-from">${fromKey.toUpperCase()}</th><th id="th-to">${toKey.toUpperCase()}</th></tr></thead>
            <tbody></tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  const script = `(function(){
    var UNITS = ${unitDataJson};
    var fromKey = ${JSON.stringify(fromKey)};
    var toKey = ${JSON.stringify(toKey)};
    var isTemp = ${isTemp ? 'true' : 'false'};
    var swapped = false;
    var elA = document.getElementById('conv-val-a');
    var elB = document.getElementById('conv-val-b');
    var elPrec = document.getElementById('conv-prec');
    var elBig = document.getElementById('conv-big-res');
    var elSub = document.getElementById('conv-sub-res');
    var elFormula = document.getElementById('conv-formula');
    var elAll = document.getElementById('conv-all-units');
    var elTbody = document.querySelector('#conv-ref-table tbody');
    var thFrom = document.getElementById('th-from');
    var thTo = document.getElementById('th-to');

    function toBaseVal(val, key) {
      var u = UNITS[key];
      if (isTemp) {
        if (key === 'c') return val + 273.15;
        if (key === 'f') return (val - 32) * 5 / 9 + 273.15;
        if (key === 'r') return val * 5 / 9;
        if (key === 're') return val * 1.25 + 273.15;
        return val;
      }
      if (u.inverse) return val === 0 ? 0 : u.inverse / val;
      return val * u.factor;
    }

    function fromBaseVal(base, key) {
      var u = UNITS[key];
      if (isTemp) {
        if (key === 'c') return base - 273.15;
        if (key === 'f') return (base - 273.15) * 9 / 5 + 32;
        if (key === 'r') return base * 9 / 5;
        if (key === 're') return (base - 273.15) * 0.8;
        return base;
      }
      if (u.inverse) return base === 0 ? 0 : u.inverse / base;
      return base / u.factor;
    }

    function fmt(num, prec) {
      if (!isFinite(num) || isNaN(num)) return '--';
      if (num !== 0 && (Math.abs(num) < 1e-6 || Math.abs(num) >= 1e12)) return num.toExponential(prec);
      var f = Number(num.toFixed(prec));
      return f.toString();
    }

    function renderOutputs(srcVal, srcKey, dstKey, resVal) {
      var prec = parseInt(elPrec.value || '4', 10);
      var base = toBaseVal(srcVal, srcKey);
      elBig.textContent = fmt(resVal, prec) + ' ' + UNITS[dstKey].label.split(' (')[0];
      elSub.textContent = fmt(srcVal, prec) + ' ' + UNITS[srcKey].label + ' = ' + fmt(resVal, prec) + ' ' + UNITS[dstKey].label;
      var oneUnitRes = fromBaseVal(toBaseVal(1, srcKey), dstKey);
      elFormula.textContent = isTemp
        ? 'Live thermodynamic conversion across Kelvin, Celsius, Fahrenheit, Rankine & Reaumur.'
        : '1 ' + UNITS[srcKey].label + ' = ' + fmt(oneUnitRes, Math.max(prec, 4)) + ' ' + UNITS[dstKey].label;

      var allHtml = '';
      var keys = Object.keys(UNITS);
      for (var i = 0; i < Math.min(keys.length, 8); i++) {
        var k = keys[i];
        var v = fromBaseVal(base, k);
        allHtml += '<div style="padding:0.5rem 0.65rem;background:var(--bg-surface);border:1px solid var(--border-color);border-radius:var(--radius-sm);font-size:0.8rem;">'
          + '<div style="color:var(--text-muted);font-size:0.72rem;">' + UNITS[k].label + '</div>'
          + '<div style="font-weight:700;color:var(--text-main);">' + fmt(v, prec) + '</div></div>';
      }
      elAll.innerHTML = allHtml;

      thFrom.textContent = UNITS[srcKey].label;
      thTo.textContent = UNITS[dstKey].label;
      var steps = [1, 5, 10, 25, 50, 100];
      var rows = '';
      for (var j = 0; j < steps.length; j++) {
        var sv = steps[j];
        var rv = fromBaseVal(toBaseVal(sv, srcKey), dstKey);
        rows += '<tr><td>' + sv + '</td><td>' + fmt(rv, prec) + '</td></tr>';
      }
      elTbody.innerHTML = rows;
    }

    function updateFromA() {
      var raw = parseFloat(elA.value);
      var prec = parseInt(elPrec.value || '4', 10);
      var sk = swapped ? toKey : fromKey;
      var dk = swapped ? fromKey : toKey;
      if (isNaN(raw)) { elB.value = ''; elBig.textContent = '--'; return; }
      var res = fromBaseVal(toBaseVal(raw, sk), dk);
      elB.value = isFinite(res) ? Number(res.toFixed(prec)) : '';
      renderOutputs(raw, sk, dk, res);
    }

    function updateFromB() {
      var raw = parseFloat(elB.value);
      var prec = parseInt(elPrec.value || '4', 10);
      var sk = swapped ? toKey : fromKey;
      var dk = swapped ? fromKey : toKey;
      if (isNaN(raw)) { elA.value = ''; elBig.textContent = '--'; return; }
      var res = fromBaseVal(toBaseVal(raw, dk), sk);
      elA.value = isFinite(res) ? Number(res.toFixed(prec)) : '';
      renderOutputs(res, sk, dk, raw);
    }

    elA.addEventListener('input', updateFromA);
    elB.addEventListener('input', updateFromB);
    elPrec.addEventListener('change', updateFromA);

    document.getElementById('conv-swap').addEventListener('click', function() {
      swapped = !swapped;
      var sk = swapped ? toKey : fromKey;
      var dk = swapped ? fromKey : toKey;
      var lblA = document.querySelector('label[for="conv-val-a"]');
      var lblB = document.querySelector('label[for="conv-val-b"]');
      if (lblA) lblA.textContent = 'From: ' + UNITS[sk].label;
      if (lblB) lblB.textContent = 'To: ' + UNITS[dk].label;
      updateFromA();
    });

    document.getElementById('conv-clear').addEventListener('click', function() {
      elA.value = '';
      elB.value = '';
      elBig.textContent = '--';
      elSub.textContent = 'Enter a value to convert.';
    });

    document.getElementById('conv-copy').addEventListener('click', function() {
      var txt = elSub.textContent || elBig.textContent;
      if (typeof copyToClipboard === 'function') copyToClipboard(txt);
      else if (navigator.clipboard) navigator.clipboard.writeText(txt);
    });

    updateFromA();
  })();`;

  return { renderWorkspace, script };
}

function buildSpecialConverter(id, name, kind, cfg) {
  if (kind === 'base') {
    return {
      renderWorkspace: () => `
        <div class="workspace-grid">
          <div class="workspace-col">
            <div class="form-group">
              <label class="form-label">Input (Base-${cfg.from})</label>
              <input type="text" id="base-in" class="form-control" value="${cfg.sample}" placeholder="Enter Base-${cfg.from} value">
            </div>
            <div style="display:flex;gap:0.75rem;margin-bottom:1rem;">
              <button type="button" id="base-convert" class="btn btn-primary" style="flex:1;">Convert</button>
              <button type="button" id="base-swap" class="btn btn-secondary">Swap Bases</button>
              <button type="button" id="base-copy" class="btn btn-secondary">Copy</button>
            </div>
            <div class="form-group">
              <label class="form-label">Converted Output (Base-${cfg.to})</label>
              <input type="text" id="base-out" class="form-control" readonly>
            </div>
          </div>
          <div class="workspace-col">
            <div class="result-box">
              <div class="result-header"><span class="result-title">All Number Bases</span></div>
              <div class="stats-grid">
                <div class="stat-card"><div class="stat-value" id="b-bin" style="font-size:1.1rem;word-break:break-all;">--</div><div class="stat-label">Binary (2)</div></div>
                <div class="stat-card"><div class="stat-value" id="b-oct" style="font-size:1.1rem;word-break:break-all;">--</div><div class="stat-label">Octal (8)</div></div>
                <div class="stat-card"><div class="stat-value" id="b-dec" style="font-size:1.1rem;word-break:break-all;">--</div><div class="stat-label">Decimal (10)</div></div>
                <div class="stat-card"><div class="stat-value" id="b-hex" style="font-size:1.1rem;word-break:break-all;">--</div><div class="stat-label">Hex (16)</div></div>
              </div>
              <div id="base-err" style="color:#ef4444;font-size:0.85rem;"></div>
            </div>
          </div>
        </div>
      `,
      script: `(function(){
        var fromB = ${cfg.from}, toB = ${cfg.to};
        var elIn = document.getElementById('base-in');
        var elOut = document.getElementById('base-out');
        var elErr = document.getElementById('base-err');
        function run() {
          elErr.textContent = '';
          var raw = (elIn.value || '').trim().replace(/^0[bxo]/i, '');
          if (!raw) { elOut.value = ''; return; }
          var num = parseInt(raw, fromB);
          if (isNaN(num)) { elErr.textContent = 'Invalid Base-' + fromB + ' character(s).'; elOut.value = 'Error'; return; }
          elOut.value = num.toString(toB).toUpperCase();
          document.getElementById('b-bin').textContent = num.toString(2);
          document.getElementById('b-oct').textContent = num.toString(8);
          document.getElementById('b-dec').textContent = num.toString(10);
          document.getElementById('b-hex').textContent = num.toString(16).toUpperCase();
        }
        elIn.addEventListener('input', run);
        document.getElementById('base-convert').addEventListener('click', run);
        document.getElementById('base-swap').addEventListener('click', function(){
          var t = fromB; fromB = toB; toB = t;
          if (elOut.value && elOut.value !== 'Error') elIn.value = elOut.value;
          run();
        });
        document.getElementById('base-copy').addEventListener('click', function(){
          if (typeof copyToClipboard === 'function') copyToClipboard(elOut.value);
          else if (navigator.clipboard) navigator.clipboard.writeText(elOut.value);
        });
        run();
      })();`
    };
  }

  if (kind === 'roman') {
    return {
      renderWorkspace: () => `
        <div class="workspace-grid">
          <div class="workspace-col">
            <div class="form-group">
              <label class="form-label">${cfg.dir === 'toRoman' ? 'Enter Number (1 - 3999)' : 'Enter Roman Numeral (e.g. MMXXVI)'}</label>
              <input type="text" id="rom-in" class="form-control" value="${cfg.sample}">
            </div>
            <button type="button" id="rom-btn" class="btn btn-primary" style="width:100%;">Convert Roman Numeral</button>
          </div>
          <div class="workspace-col">
            <div class="result-box">
              <div class="result-header"><span class="result-title">Roman Numeral Output</span><button type="button" id="rom-copy" class="btn btn-secondary" style="padding:0.35rem 0.75rem;font-size:0.8rem;">Copy</button></div>
              <div id="rom-out" class="result-value-big">--</div>
              <div id="rom-note" style="color:var(--text-muted);font-size:0.875rem;"></div>
            </div>
          </div>
        </div>
      `,
      script: `(function(){
        var dir = ${JSON.stringify(cfg.dir)};
        var elIn = document.getElementById('rom-in');
        var elOut = document.getElementById('rom-out');
        var elNote = document.getElementById('rom-note');
        function intToRoman(num) {
          if (num < 1 || num > 3999) return 'Out of range (1-3999)';
          var map = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
          var res = '';
          for (var i = 0; i < map.length; i++) { while (num >= map[i][0]) { res += map[i][1]; num -= map[i][0]; } }
          return res;
        }
        function romanToInt(s) {
          var vals = {I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
          s = s.toUpperCase().trim();
          var total = 0;
          for (var i = 0; i < s.length; i++) {
            var c = vals[s[i]];
            if (!c) return NaN;
            var nxt = vals[s[i+1]] || 0;
            total += (c < nxt) ? -c : c;
          }
          return total;
        }
        function run() {
          var v = elIn.value.trim();
          if (dir === 'toRoman') {
            var n = parseInt(v, 10);
            elOut.textContent = isNaN(n) ? '--' : intToRoman(n);
            elNote.textContent = isNaN(n) ? 'Enter a valid whole number.' : n + ' = ' + elOut.textContent;
          } else {
            var r = romanToInt(v);
            elOut.textContent = isNaN(r) ? 'Invalid' : String(r);
            elNote.textContent = isNaN(r) ? 'Use valid symbols I, V, X, L, C, D, M.' : v.toUpperCase() + ' = ' + r;
          }
        }
        elIn.addEventListener('input', run);
        document.getElementById('rom-btn').addEventListener('click', run);
        document.getElementById('rom-copy').addEventListener('click', function(){
          if (typeof copyToClipboard === 'function') copyToClipboard(elOut.textContent);
        });
        run();
      })();`
    };
  }

  if (kind === 'words' || kind === 'scale') {
    if (kind === 'scale') {
      return {
        renderWorkspace: () => `
          <div class="workspace-grid">
            <div class="workspace-col">
              <div class="form-group"><label class="form-label">${cfg.aLabel}</label><input type="number" id="sc-a" class="form-control" value="${cfg.sample}" step="any"></div>
              <div class="form-group"><label class="form-label">${cfg.bLabel}</label><input type="number" id="sc-b" class="form-control" step="any"></div>
              <button type="button" id="sc-copy" class="btn btn-primary" style="width:100%;">Copy Conversion</button>
            </div>
            <div class="workspace-col">
              <div class="result-box">
                <div class="result-header"><span class="result-title">Exact Conversion</span></div>
                <div id="sc-big" class="result-value-big">--</div>
                <div id="sc-sub" style="color:var(--text-muted);font-size:0.9rem;"></div>
              </div>
            </div>
          </div>
        `,
        script: `(function(){
          var f = ${cfg.factor};
          var elA = document.getElementById('sc-a'), elB = document.getElementById('sc-b');
          var elBig = document.getElementById('sc-big'), elSub = document.getElementById('sc-sub');
          function updA() {
            var v = parseFloat(elA.value); if (isNaN(v)) { elB.value=''; return; }
            var r = v * f; elB.value = Number(r.toFixed(6));
            elBig.textContent = elB.value + ' ${cfg.bLabel}';
            elSub.textContent = v + ' ${cfg.aLabel} = ' + elB.value + ' ${cfg.bLabel}';
          }
          function updB() {
            var v = parseFloat(elB.value); if (isNaN(v)) { elA.value=''; return; }
            var r = v / f; elA.value = Number(r.toFixed(6));
            elBig.textContent = v + ' ${cfg.bLabel}';
            elSub.textContent = elA.value + ' ${cfg.aLabel} = ' + v + ' ${cfg.bLabel}';
          }
          elA.addEventListener('input', updA); elB.addEventListener('input', updB);
          document.getElementById('sc-copy').addEventListener('click', function(){ if (typeof copyToClipboard === 'function') copyToClipboard(elSub.textContent); });
          updA();
        })();`
      };
    }
    return {
      renderWorkspace: () => `
        <div class="workspace-grid">
          <div class="workspace-col">
            <div class="form-group"><label class="form-label">Enter Number</label><input type="number" id="nw-in" class="form-control" value="${cfg.sample}"></div>
            <button type="button" id="nw-btn" class="btn btn-primary" style="width:100%;">Convert to Words</button>
          </div>
          <div class="workspace-col">
            <div class="result-box">
              <div class="result-header"><span class="result-title">Number in Words (${cfg.mode === 'indian' ? 'Indian System' : 'International'})</span><button type="button" id="nw-copy" class="btn btn-secondary" style="padding:0.35rem 0.75rem;font-size:0.8rem;">Copy</button></div>
              <div id="nw-out" style="font-size:1.25rem;font-weight:700;color:var(--primary);line-height:1.5;">--</div>
            </div>
          </div>
        </div>
      `,
      script: `(function(){
        var mode = ${JSON.stringify(cfg.mode)};
        var ones = ['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
        var tens = ['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
        function below1000(n) {
          if (n === 0) return '';
          if (n < 20) return ones[n];
          if (n < 100) return tens[Math.floor(n/10)] + (n%10 ? ' ' + ones[n%10] : '');
          return ones[Math.floor(n/100)] + ' Hundred' + (n%100 ? ' ' + below1000(n%100) : '');
        }
        function toWordsIntl(n) {
          if (n === 0) return 'Zero';
          var scales = ['','Thousand','Million','Billion','Trillion'];
          var res = [], i = 0;
          while (n > 0) {
            var chunk = n % 1000;
            if (chunk) res.unshift(below1000(chunk) + (scales[i] ? ' ' + scales[i] : ''));
            n = Math.floor(n / 1000); i++;
          }
          return res.join(' ').trim();
        }
        function toWordsIndian(n) {
          if (n === 0) return 'Zero';
          var parts = [];
          var cr = Math.floor(n / 10000000); n %= 10000000;
          var lk = Math.floor(n / 100000); n %= 100000;
          var th = Math.floor(n / 1000); n %= 1000;
          if (cr) parts.push(toWordsIndian(cr) + ' Crore');
          if (lk) parts.push(below1000(lk) + ' Lakh');
          if (th) parts.push(below1000(th) + ' Thousand');
          if (n) parts.push(below1000(n));
          return parts.join(' ').trim();
        }
        function run() {
          var v = Math.floor(Math.abs(parseFloat(document.getElementById('nw-in').value || '0')));
          var txt = isNaN(v) ? '--' : (mode === 'indian' ? toWordsIndian(v) : toWordsIntl(v));
          document.getElementById('nw-out').textContent = txt;
        }
        document.getElementById('nw-in').addEventListener('input', run);
        document.getElementById('nw-btn').addEventListener('click', run);
        document.getElementById('nw-copy').addEventListener('click', function(){ if (typeof copyToClipboard === 'function') copyToClipboard(document.getElementById('nw-out').textContent); });
        run();
      })();`
    };
  }

  if (kind === 'frac' || kind === 'scinot') {
    return {
      renderWorkspace: () => `
        <div class="workspace-grid">
          <div class="workspace-col">
            <div class="form-group"><label class="form-label">Input Value</label><input type="text" id="fr-in" class="form-control" value="${cfg.sample || '0.75'}"></div>
            <button type="button" id="fr-btn" class="btn btn-primary" style="width:100%;">Convert Now</button>
          </div>
          <div class="workspace-col">
            <div class="result-box">
              <div class="result-header"><span class="result-title">Conversion Result</span><button type="button" id="fr-copy" class="btn btn-secondary" style="padding:0.35rem 0.75rem;font-size:0.8rem;">Copy</button></div>
              <div id="fr-out" class="result-value-big">--</div>
              <div id="fr-detail" style="color:var(--text-muted);font-size:0.9rem;"></div>
            </div>
          </div>
        </div>
      `,
      script: `(function(){
        var mode = ${JSON.stringify(cfg.mode || kind)};
        function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
        function run() {
          var raw = document.getElementById('fr-in').value.trim();
          var out = document.getElementById('fr-out'), det = document.getElementById('fr-detail');
          if (!raw) { out.textContent = '--'; return; }
          if (mode === 'd2f') {
            var dec = parseFloat(raw);
            if (isNaN(dec)) { out.textContent = 'Invalid'; return; }
            var denom = 1000000, num = Math.round(dec * denom), g = gcd(num, denom);
            out.textContent = (num/g) + '/' + (denom/g);
            det.textContent = dec + ' = ' + out.textContent + ' (' + (dec*100).toFixed(2) + '%)';
          } else if (mode === 'r2p') {
            var pts = raw.split(':');
            var a = parseFloat(pts[0]), b = parseFloat(pts[1]);
            if (isNaN(a) || isNaN(b) || (a+b) === 0) { out.textContent = 'Use A:B'; return; }
            out.textContent = ((a/(a+b))*100).toFixed(2) + '% / ' + ((b/(a+b))*100).toFixed(2) + '%';
            det.textContent = 'Ratio ' + a + ':' + b + ' splits total ' + (a+b);
          } else if (mode === 'scinot') {
            var n = parseFloat(raw);
            if (isNaN(n)) { out.textContent = 'Invalid'; return; }
            out.textContent = n.toExponential(4);
            det.textContent = 'Standard: ' + n.toLocaleString('en-US') + ' | Engineering E: ' + out.textContent;
          } else {
            var p = raw.split('/');
            var num = parseFloat(p[0]), den = parseFloat(p[1] || '1');
            if (isNaN(num) || isNaN(den) || den === 0) { out.textContent = 'Use a/b'; return; }
            var val = num / den;
            out.textContent = mode === 'f2p' ? (val * 100).toFixed(4).replace(/\\.?0+$/,'') + '%' : Number(val.toFixed(6)).toString();
            det.textContent = num + '/' + den + ' = ' + Number(val.toFixed(6)) + ' (' + (val*100).toFixed(2) + '%)';
          }
        }
        document.getElementById('fr-in').addEventListener('input', run);
        document.getElementById('fr-btn').addEventListener('click', run);
        document.getElementById('fr-copy').addEventListener('click', function(){ if (typeof copyToClipboard === 'function') copyToClipboard(document.getElementById('fr-out').textContent); });
        run();
      })();`
    };
  }

  if (kind === 'textbin' || kind === 'texthex' || kind === 'textdec') {
    return {
      renderWorkspace: () => `
        <div class="workspace-grid">
          <div class="workspace-col">
            <div class="form-group"><label class="form-label">Input</label><textarea id="tb-in" class="editor-textarea">${cfg.sample}</textarea></div>
            <button type="button" id="tb-btn" class="btn btn-primary" style="width:100%;">Convert</button>
          </div>
          <div class="workspace-col">
            <div class="editor-header"><span>Output</span><button type="button" id="tb-copy" class="btn btn-secondary" style="padding:0.25rem 0.65rem;font-size:0.75rem;">Copy</button></div>
            <textarea id="tb-out" class="editor-textarea" readonly></textarea>
          </div>
        </div>
      `,
      script: `(function(){
        var mode = ${JSON.stringify(cfg.mode)};
        function run() {
          var v = document.getElementById('tb-in').value;
          var res = '';
          if (mode === 't2b') res = Array.from(v).map(function(c){ return c.charCodeAt(0).toString(2).padStart(8,'0'); }).join(' ');
          else if (mode === 'b2t') res = v.trim().split(/\\s+/).map(function(b){ var n=parseInt(b,2); return isNaN(n)?'':String.fromCharCode(n); }).join('');
          else if (mode === 't2h') res = Array.from(v).map(function(c){ return c.charCodeAt(0).toString(16).toUpperCase().padStart(2,'0'); }).join(' ');
          else if (mode === 'h2t') res = v.trim().split(/\\s+/).map(function(h){ var n=parseInt(h,16); return isNaN(n)?'':String.fromCharCode(n); }).join('');
          else if (mode === 't2d') res = Array.from(v).map(function(c){ return c.charCodeAt(0); }).join(' ');
          else res = v.trim().split(/\\s+/).map(function(d){ var n=parseInt(d,10); return isNaN(n)?'':String.fromCharCode(n); }).join('');
          document.getElementById('tb-out').value = res;
        }
        document.getElementById('tb-in').addEventListener('input', run);
        document.getElementById('tb-btn').addEventListener('click', run);
        document.getElementById('tb-copy').addEventListener('click', function(){ if (typeof copyToClipboard === 'function') copyToClipboard(document.getElementById('tb-out').value); });
        run();
      })();`
    };
  }

  if (kind === 'tz') {
    return {
      renderWorkspace: () => `
        <div class="workspace-grid">
          <div class="workspace-col">
            <div class="form-group"><label class="form-label">${cfg.fromLbl}</label><input type="time" id="tz-time" class="form-control" value="12:00"></div>
            <button type="button" id="tz-btn" class="btn btn-primary" style="width:100%;">Convert Timezone</button>
          </div>
          <div class="workspace-col">
            <div class="result-box">
              <div class="result-header"><span class="result-title">${cfg.toLbl}</span></div>
              <div id="tz-out" class="result-value-big">--:--</div>
              <div id="tz-day" style="color:var(--text-muted);font-size:0.9rem;">Same Day</div>
            </div>
          </div>
        </div>
      `,
      script: `(function(){
        var fromOff = ${cfg.fromOff}, toOff = ${cfg.toOff};
        function run() {
          var val = document.getElementById('tz-time').value || '12:00';
          var pts = val.split(':');
          var mins = parseInt(pts[0],10)*60 + parseInt(pts[1],10) + (toOff - fromOff);
          var dayNote = 'Same Day';
          if (mins < 0) { mins += 1440; dayNote = 'Previous Day'; }
          if (mins >= 1440) { mins -= 1440; dayNote = 'Next Day'; }
          var h = Math.floor(mins / 60), m = mins % 60;
          var ap = h >= 12 ? 'PM' : 'AM';
          var h12 = h % 12 || 12;
          document.getElementById('tz-out').textContent = String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0') + ' (' + h12 + ':' + String(m).padStart(2,'0') + ' ' + ap + ')';
          document.getElementById('tz-day').textContent = dayNote;
        }
        document.getElementById('tz-time').addEventListener('input', run);
        document.getElementById('tz-btn').addEventListener('click', run);
        run();
      })();`
    };
  }

  if (kind === 'ingr') {
    return {
      renderWorkspace: () => `
        <div class="workspace-grid">
          <div class="workspace-col">
            <div class="form-group"><label class="form-label">${cfg.name} in US Cups</label><input type="number" id="ing-cup" class="form-control" value="1" step="0.25"></div>
            <div class="form-group"><label class="form-label">${cfg.name} in Grams (g)</label><input type="number" id="ing-gram" class="form-control" step="1"></div>
            <button type="button" id="ing-copy" class="btn btn-primary" style="width:100%;">Copy Cooking Measurement</button>
          </div>
          <div class="workspace-col">
            <div class="result-box">
              <div class="result-header"><span class="result-title">Kitchen Equivalents</span></div>
              <div id="ing-out" class="result-value-big">--</div>
              <div id="ing-sub" style="color:var(--text-muted);font-size:0.9rem;"></div>
            </div>
          </div>
        </div>
      `,
      script: `(function(){
        var gpc = ${cfg.gramsPerCup};
        var cEl = document.getElementById('ing-cup'), gEl = document.getElementById('ing-gram');
        function updC() {
          var c = parseFloat(cEl.value); if (isNaN(c)) return;
          var g = c * gpc; gEl.value = Math.round(g);
          var oz = g / 28.3495;
          document.getElementById('ing-out').textContent = Math.round(g) + ' g';
          document.getElementById('ing-sub').textContent = c + ' Cup = ' + Math.round(g) + ' g / ' + oz.toFixed(2) + ' oz / ' + (c*16).toFixed(1) + ' tbsp';
        }
        function updG() {
          var g = parseFloat(gEl.value); if (isNaN(g)) return;
          var c = g / gpc; cEl.value = Number(c.toFixed(2));
          updC();
        }
        cEl.addEventListener('input', updC); gEl.addEventListener('input', updG);
        document.getElementById('ing-copy').addEventListener('click', function(){ if (typeof copyToClipboard === 'function') copyToClipboard(document.getElementById('ing-sub').textContent); });
        updC();
      })();`
    };
  }

  // Generic interactive utility converters for shoe, ring, cloth, paper, screen, bitrate, vbitrate, elec_law
  return {
    renderWorkspace: () => `
      <div class="workspace-grid">
        <div class="workspace-col">
          <div class="form-group">
            <label class="form-label">Primary Value / Size Input</label>
            <input type="number" id="gen-in" class="form-control" value="9" step="any">
          </div>
          <div class="form-group">
            <label class="form-label">Secondary / Duration / Voltage</label>
            <input type="number" id="gen-in2" class="form-control" value="220" step="any">
          </div>
          <button type="button" id="gen-btn" class="btn btn-primary" style="width:100%;">Calculate Conversion</button>
        </div>
        <div class="workspace-col">
          <div class="result-box">
            <div class="result-header"><span class="result-title">${name}</span></div>
            <div id="gen-out" class="result-value-big">--</div>
            <div id="gen-sub" style="color:var(--text-muted);font-size:0.9rem;line-height:1.6;"></div>
          </div>
        </div>
      </div>
    `,
    script: `(function(){
      var kind = ${JSON.stringify(kind)};
      function run() {
        var a = parseFloat(document.getElementById('gen-in').value || '0');
        var b = parseFloat(document.getElementById('gen-in2').value || '1');
        var out = document.getElementById('gen-out'), sub = document.getElementById('gen-sub');
        if (kind === 'shoe') {
          var uk = Math.max(1, a - 1).toFixed(1), eu = Math.round(a + 33), cm = (22 + (a - 4) * 0.85).toFixed(1);
          out.textContent = 'UK ' + uk + ' / EU ' + eu;
          sub.textContent = 'US Men: ' + a + ' | UK/India: ' + uk + ' | EU: ' + eu + ' | Foot Length: ~' + cm + ' cm';
        } else if (kind === 'ring') {
          var diam = (14.8 + (a - 4) * 0.82).toFixed(2), circ = (diam * Math.PI).toFixed(1);
          out.textContent = diam + ' mm ID';
          sub.textContent = 'US Size ' + a + ' | Inside Diameter: ' + diam + ' mm | Circumference: ' + circ + ' mm | India Approx: ' + Math.round(a * 2 + 2);
        } else if (kind === 'cloth') {
          var idx = Math.max(0, Math.min(5, Math.round(a) - 1));
          var lbl = ['XS (34)','S (36)','M (38-40)','L (42)','XL (44)','XXL (46)'][idx] || 'M (38-40)';
          out.textContent = lbl;
          sub.textContent = 'Size Index ' + a + ' maps to ' + lbl + ' (US/UK/EU/India Standard).';
        } else if (kind === 'paper') {
          var sizes = ['A0: 841x1189mm','A1: 594x841mm','A2: 420x594mm','A3: 297x420mm','A4: 210x297mm','A5: 148x210mm','A6: 105x148mm'];
          var idx = Math.max(0, Math.min(6, Math.round(a)));
          out.textContent = sizes[idx];
          sub.textContent = 'ISO 216 Paper Dimensions + US Letter (215.9 x 279.4 mm).';
        } else if (kind === 'screen') {
          var diag = Math.max(1, a), w = 1920, h = 1080;
          var ppi = (Math.sqrt(w*w + h*h) / diag).toFixed(1);
          out.textContent = ppi + ' PPI';
          sub.textContent = '1920x1080 on ' + diag + '" screen = ' + ppi + ' pixels per inch (16:9 Aspect Ratio).';
        } else if (kind === 'bitrate' || kind === 'vbitrate') {
          var kbps = a > 10 ? a : 320, mins = Math.max(1, b);
          var mb = (kbps * 1000 / 8 * mins * 60 / 1048576).toFixed(2);
          out.textContent = mb + ' MB';
          sub.textContent = kbps + ' kbps for ' + mins + ' minute(s) = ' + mb + ' MB.';
        } else {
          var amps = b ? (a / b).toFixed(3) : '0';
          out.textContent = amps + ' A';
          sub.textContent = a + ' Watts / ' + b + ' Volts = ' + amps + ' Amperes.';
        }
      }
      document.getElementById('gen-in').addEventListener('input', run);
      document.getElementById('gen-in2').addEventListener('input', run);
      document.getElementById('gen-btn').addEventListener('click', run);
      run();
    })();`
  };
}

const converterTools = {};
const converterMeta = [];
const seenConv = new Set(EXISTING_SKIP_IDS);

function registerLinearSet(familyKey, list) {
  const fam = LINEAR_FAMILIES[familyKey];
  list.forEach(([id, name, fromKey, toKey]) => {
    if (seenConv.has(id)) return;
    seenConv.add(id);
    const uFrom = fam.units[fromKey];
    const uTo = fam.units[toKey];
    converterTools[id] = buildLinearConverter(id, name, familyKey, fromKey, toKey);
    converterMeta.push([
      id,
      name,
      'converters',
      `Instantly convert ${uFrom.label} to ${uTo.label} and back with precision formulas and reference tables.`
    ]);
  });
}

Object.keys(PAIR_DEFINITIONS).forEach(fk => registerLinearSet(fk, PAIR_DEFINITIONS[fk]));
EXTRA_LINEAR_COMBOS.forEach(([fk, id, name, fromKey, toKey]) => {
  registerLinearSet(fk, [[id, name, fromKey, toKey]]);
});

SPECIAL_CONVERTERS.forEach(([id, name, kind, cfg]) => {
  if (seenConv.has(id)) return;
  seenConv.add(id);
  converterTools[id] = buildSpecialConverter(id, name, kind, cfg);
  converterMeta.push([
    id,
    name,
    'converters',
    `Free instant online ${name.toLowerCase()} with live bidirectional output and one-click copy.`
  ]);
});

Object.defineProperty(converterTools, '__meta', {
  value: converterMeta,
  enumerable: false
});

module.exports = converterTools;
