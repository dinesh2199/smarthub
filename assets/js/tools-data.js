/**
 * SMARTHUB - Centralized Tools Registry Data
 * Contains all 39 online tools categorized and mapped with search metadata.
 */

const SMARTHUB_CATEGORIES = [
  {
    id: "ai",
    name: "AI Tools",
    desc: "AI email writer, paragraph rewriter, grammar checker, and resume builder.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
    badge: "5 Tools"
  },
  {
    id: "image",
    name: "Image Tools",
    desc: "Canva-style photo editor, retro & camera filters, SVG & halftone art, color tools, video-to-GIF/frames, compress, crop and convert.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    badge: "41 Tools"
  },
  {
    id: "pdf",
    name: "PDF Tools",
    desc: "Edit, sign, fill forms, whiteout, scan, booklet-make, merge, split, compress, convert CBZ/Word and rotate PDFs in your browser.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    badge: "17 Tools"
  },
  {
    id: "calculators",
    name: "Calculators",
    desc: "Instant financial, age, percentage, EMI, GST and invoice calculators.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/></svg>`,
    badge: "7 Tools"
  },
  {
    id: "qr",
    name: "QR Code Tools",
    desc: "Generate custom QR codes for websites, WhatsApp, WiFi networks and text.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><line x1="10" y1="7" x2="10" y2="7.01"/><line x1="14" y1="10" x2="14" y2="10.01"/><line x1="7" y1="10" x2="7" y2="10.01"/><line x1="10" y1="14" x2="10" y2="14.01"/></svg>`,
    badge: "4 Tools"
  },
  {
    id: "text",
    name: "Text Tools",
    desc: "Handwriting converters, bionic reading, font pairs, lorem ipsum, word/character counters, case converter and text-to-speech.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
    badge: "11 Tools"
  },
  {
    id: "developer",
    name: "Developer Tools",
    desc: "JSON and HTML formatters, CSS minifier, Base64 encoder/decoder and secure password generator.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    badge: "5 Tools"
  },
  {
    id: "converters",
    name: "Unit Converters",
    desc: "Quick, accurate conversions for distance, weight, temperature and digital storage.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M4 9h16"/><path d="m9 10-5 5 5 5"/><path d="M20 15H4"/></svg>`,
    badge: "4 Tools"
  },
  {
    id: "other",
    name: "Other Tools",
    desc: "Useful productivity utilities including stopwatch, timer, calendar and random generator.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    badge: "4 Tools"
  },
  {
    id: "agriculture",
    name: "Farmer Tools",
    desc: "Tractor rent & fuel calculator, bigha land converter, crop yield profit, fertilizer and irrigation calculators.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="4"/><path d="M9 18h5"/><path d="M9 15h4l1-5H9v5z"/><path d="M14 10h4v2h-4z"/><path d="M6 15V9h3"/></svg>`,
    badge: "5 Tools"
  },
  {
    id: "social",
    name: "Social Media Tools",
    desc: "Instagram, TikTok, YouTube, X, WhatsApp, Discord mockups, Wrapped recaps, football cards, posters, Minecraft & emoji tools.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    badge: "117 Tools"
  }
];

const SMARTHUB_TOOLS = [
  // Image Tools (8)
  {
    id: "photo-editor",
    name: "Photo Editor Studio",
    seoTitle: "Free Online Photo Editor – Photo Editing, Filters, Brightness, 4K & 16K HD | SmartHub",
    category: "image",
    categoryName: "Image Tools",
    desc: "All-in-one Canva-style online photo editing tool: 20+ filters, brightness, light, blur photo fixer (de-blur), HD / 4K / 8K / 16K upscale, crop, text, stickers, draw, frames & full quality export.",
    popular: true,
    recent: true,
    trending: true,
    keywords: ["photo editor", "photo editing", "online photo editor", "free photo editing", "photo editor online free", "canva photo editor", "image editor", "photo filter", "brightness editor", "contrast", "saturation", "hd photo converter", "4k photo converter", "8k photo", "16k photo converter", "blur photo to hd", "deblur photo online", "fix blurry photo", "full quality photo download", "crop rotate photo", "add text to photo", "stickers", "photo frame", "tasveer edit", "foto edit", "smarthub photo editor"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
  },
  {
    id: "image-compressor",
    name: "Image Compressor",
    category: "image",
    categoryName: "Image Tools",
    desc: "Compress JPG, PNG, and WebP images to smaller file sizes with real-time preview and quality control.",
    popular: true,
    recent: false,
    keywords: ["image compressor", "compress image", "reduce photo size", "optimize jpg", "shrink png", "kb mb reducer"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/><path d="M12 7v6m-3-3l3 3 3-3"/></svg>`
  },
  {
    id: "image-resizer",
    name: "Image Resizer",
    category: "image",
    categoryName: "Image Tools",
    desc: "Resize pictures by pixel dimensions or percentage with quick presets for Passport photo, Instagram, YouTube, and PAN card.",
    popular: true,
    recent: false,
    keywords: ["image resizer", "resize image", "passport size photo", "instagram photo resizer", "youtube thumbnail resizer", "pan card photo resize", "scale photo"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 3H3v18h18V3z"/><path d="M21 9h-6V3"/><path d="M9 21v-6H3"/></svg>`
  },
  {
    id: "jpg-to-png",
    name: "JPG to PNG Converter",
    category: "image",
    categoryName: "Image Tools",
    desc: "Convert JPEG and JPG photos to high quality lossless PNG format in seconds.",
    popular: false,
    recent: true,
    keywords: ["jpg to png", "jpeg to png", "convert image", "convert jpg", "lossless png"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 16V4m0 0L3 8m4-4l4 4"/><path d="M17 8v12m0 0l4-4m-4 4l-4-4"/></svg>`
  },
  {
    id: "png-to-jpg",
    name: "PNG to JPG Converter",
    category: "image",
    categoryName: "Image Tools",
    desc: "Convert PNG images to standard lightweight JPG format with custom background color fill.",
    popular: false,
    recent: false,
    keywords: ["png to jpg", "png to jpeg", "convert png", "image format converter"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 16V4m0 0l4 4m-4-4l-4 4"/><path d="M7 8v12m0 0l-4-4m4 4l4-4"/></svg>`
  },
  {
    id: "image-cropper",
    name: "Image Cropper",
    category: "image",
    categoryName: "Image Tools",
    desc: "Crop any photo with customizable crop boxes, freeform or preset social media aspect ratios.",
    popular: true,
    recent: true,
    keywords: ["image cropper", "crop photo", "cut picture", "square crop", "avatar cropper"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg>`
  },
  {
    id: "image-to-pdf",
    name: "Image to PDF Converter",
    category: "image",
    categoryName: "Image Tools",
    desc: "Convert single or multiple JPG and PNG images into a clean, unified PDF document.",
    popular: true,
    recent: false,
    keywords: ["image to pdf", "jpg to pdf", "png to pdf", "photos to pdf document"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="10" cy="13" r="1.5"/><polyline points="15 17 12 14 9 17"/></svg>`
  },

  // PDF Tools (6)
  {
    id: "pdf-to-jpg",
    name: "PDF to JPG Converter",
    category: "pdf",
    categoryName: "PDF Tools",
    desc: "Extract pages from your PDF documents and convert each page into crisp, high-resolution JPG images.",
    popular: true,
    recent: false,
    keywords: ["pdf to jpg", "pdf to image", "extract pdf pages", "pdf to jpeg"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18l4-4-4-4"/><line x1="8" y1="14" x2="16" y2="14"/></svg>`
  },
  {
    id: "jpg-to-pdf",
    name: "JPG to PDF Converter",
    category: "pdf",
    categoryName: "PDF Tools",
    desc: "Batch convert JPG photos into high-quality PDFs with custom orientation and margins.",
    popular: false,
    recent: true,
    keywords: ["jpg to pdf", "jpeg to pdf converter", "pictures to pdf file", "documents pdf"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 12v6m-3-3l3 3 3-3"/></svg>`
  },
  {
    id: "merge-pdf",
    name: "Merge PDF",
    category: "pdf",
    categoryName: "PDF Tools",
    desc: "Combine multiple PDF documents into a single organized file in seconds.",
    popular: true,
    recent: false,
    keywords: ["merge pdf", "combine pdf", "join pdf", "unite pdf files"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 7h8m-8 4h8m-8 4h5"/><rect x="4" y="3" width="16" height="18" rx="2"/></svg>`
  },
  {
    id: "split-pdf",
    name: "Split PDF",
    category: "pdf",
    categoryName: "PDF Tools",
    desc: "Separate one PDF into individual pages or extract custom page ranges effortlessly.",
    popular: false,
    recent: false,
    keywords: ["split pdf", "separate pdf", "extract pdf pages", "cut pdf"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8l-5-5z"/><line x1="4" y1="12" x2="20" y2="12"/></svg>`
  },
  {
    id: "compress-pdf",
    name: "Compress PDF",
    category: "pdf",
    categoryName: "PDF Tools",
    desc: "Reduce PDF document file size while preserving readability and image quality.",
    popular: true,
    recent: true,
    keywords: ["compress pdf", "reduce pdf size", "shrink pdf", "optimize pdf"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 13l3 3 3-3"/><path d="M9 17l3-3 3 3"/></svg>`
  },
  {
    id: "rotate-pdf",
    name: "Rotate PDF",
    category: "pdf",
    categoryName: "PDF Tools",
    desc: "Rotate PDF pages 90, 180, or 270 degrees and permanently save the corrected orientation.",
    popular: false,
    recent: false,
    keywords: ["rotate pdf", "turn pdf", "flip pdf pages", "pdf orientation"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><polyline points="21 3 21 8 16 8"/></svg>`
  },

  // Calculators (6)
  {
    id: "age-calculator",
    name: "Age Calculator",
    category: "calculators",
    categoryName: "Calculators",
    desc: "Calculate your exact age in years, months, days, hours, and find upcoming birthday countdown.",
    popular: true,
    recent: false,
    keywords: ["age calculator", "calculate age", "birthday calculator", "how old am i"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><circle cx="12" cy="15" r="2"/></svg>`
  },
  {
    id: "gst-calculator",
    name: "GST Calculator India",
    category: "calculators",
    categoryName: "Calculators",
    desc: "Calculate Indian Goods and Services Tax (GST) with 5%, 12%, 18%, 28% slabs, CGST, SGST & IGST breakdown.",
    popular: true,
    recent: false,
    keywords: ["gst calculator india", "gst calculator", "cgst sgst igst", "gst tax rates", "gst online calculator", "reverse gst", "inclusive gst", "exclusive gst"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`
  },
  {
    id: "invoice-generator",
    name: "Invoice Generator",
    category: "calculators",
    categoryName: "Calculators",
    desc: "Create and download professional PDF invoices online with GST calculation, customizable items, and company branding.",
    popular: true,
    recent: true,
    keywords: ["invoice generator", "free invoice maker", "gst invoice generator", "bill generator", "pdf invoice", "online invoice maker", "business invoice template"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`
  },
  {
    id: "emi-calculator",
    name: "EMI Calculator",
    category: "calculators",
    categoryName: "Calculators",
    desc: "Calculate home, car, or personal loan monthly EMI with total interest and payment summary.",
    popular: true,
    recent: false,
    keywords: ["emi calculator", "loan calculator", "monthly installment", "interest calculator", "home loan emi"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="6" y1="12" x2="18" y2="12"/><line x1="12" y1="8" x2="12" y2="16"/></svg>`
  },
  {
    id: "percentage-calculator",
    name: "Percentage Calculator",
    category: "calculators",
    categoryName: "Calculators",
    desc: "Quickly compute percentages, percentage increase or decrease, and ratio proportions.",
    popular: false,
    recent: true,
    keywords: ["percentage calculator", "percent off", "percentage increase", "math calculator"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>`
  },
  {
    id: "discount-calculator",
    name: "Discount Calculator",
    category: "calculators",
    categoryName: "Calculators",
    desc: "Find final sale price and total savings after applying percentage discounts and coupon deductions.",
    popular: false,
    recent: false,
    keywords: ["discount calculator", "sale calculator", "price savings", "shopping discount"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`
  },
  {
    id: "profit-loss-calculator",
    name: "Profit & Loss Calculator",
    category: "calculators",
    categoryName: "Calculators",
    desc: "Determine net profit or loss amount and percentage margin based on cost price and selling price.",
    popular: false,
    recent: true,
    keywords: ["profit and loss", "profit loss calculator", "margin calculator", "cost price selling price"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`
  },

  // QR Code Tools (4)
  {
    id: "qr-code-generator",
    name: "QR Code Generator",
    category: "qr",
    categoryName: "QR Code Tools",
    desc: "Create custom QR codes from any text or links with customizable colors and instant PNG download.",
    popular: true,
    recent: false,
    keywords: ["qr code generator", "create qr code", "make qr", "custom qr code maker"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><circle cx="6.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="6.5" r="1.5"/><circle cx="6.5" cy="17.5" r="1.5"/></svg>`
  },
  {
    id: "website-qr-code",
    name: "Website QR Code",
    category: "qr",
    categoryName: "QR Code Tools",
    desc: "Generate scannable QR codes specifically optimized for website URLs and landing pages.",
    popular: false,
    recent: true,
    keywords: ["website qr code", "url qr code", "link qr code", "qr for web page"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
  },
  {
    id: "whatsapp-qr-code",
    name: "WhatsApp QR Code",
    category: "qr",
    categoryName: "QR Code Tools",
    desc: "Generate direct WhatsApp chat QR codes with pre-filled greeting messages for business or personal use.",
    popular: true,
    recent: false,
    keywords: ["whatsapp qr code", "wa qr code", "chat qr code", "direct whatsapp link"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`
  },
  {
    id: "wifi-qr-code",
    name: "WiFi QR Code",
    category: "qr",
    categoryName: "QR Code Tools",
    desc: "Allow guests to scan and instantly connect to your home or office WiFi without typing passwords.",
    popular: false,
    recent: true,
    keywords: ["wifi qr code", "wireless qr code", "wifi connect qr", "scan wifi password"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`
  },

  // Text Tools (5)
  {
    id: "word-counter",
    name: "Word Counter",
    category: "text",
    categoryName: "Text Tools",
    desc: "Count words, characters, sentences, paragraphs and calculate estimated reading and speaking times.",
    popular: true,
    recent: false,
    keywords: ["word counter", "count words", "character counter", "reading time", "text analyzer"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`
  },
  {
    id: "character-counter",
    name: "Character Counter",
    category: "text",
    categoryName: "Text Tools",
    desc: "Detailed character counter with spaces, without spaces, bytes length, and social media post limits.",
    popular: false,
    recent: false,
    keywords: ["character counter", "letter counter", "tweet counter", "sms length checker"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`
  },
  {
    id: "case-converter",
    name: "Case Converter",
    category: "text",
    categoryName: "Text Tools",
    desc: "Convert text instantly between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, and snake_case.",
    popular: true,
    recent: false,
    keywords: ["case converter", "uppercase", "lowercase", "title case", "camelcase", "slugify"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7V5h10v2"/><path d="M8 5v14"/><path d="M15 13v-2h6v2"/><path d="M18 11v8"/></svg>`
  },
  {
    id: "remove-extra-spaces",
    name: "Remove Extra Spaces",
    category: "text",
    categoryName: "Text Tools",
    desc: "Clean up messy text by removing duplicate spaces, leading/trailing whitespace, and redundant empty lines.",
    popular: false,
    recent: true,
    keywords: ["remove extra spaces", "clean text", "trim spaces", "remove blank lines", "text formatter"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/><circle cx="12" cy="12" r="3"/></svg>`
  },
  {
    id: "text-to-speech",
    name: "Text to Speech",
    category: "text",
    categoryName: "Text Tools",
    desc: "Convert written text into natural spoken voice using your browser's speech synthesis engine.",
    popular: true,
    recent: false,
    keywords: ["text to speech", "tts", "read text aloud", "voice reader", "speech synthesizer"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`
  },

  // Developer Tools (4)
  {
    id: "json-formatter",
    name: "JSON Formatter & Validator",
    category: "developer",
    categoryName: "Developer Tools",
    desc: "Format, beautify, minify, and validate JSON code with syntax error detection and quick copy.",
    popular: true,
    recent: false,
    keywords: ["json formatter", "json beautifier", "json validator", "json parser", "minify json"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
  },
  {
    id: "html-formatter",
    name: "HTML Formatter",
    category: "developer",
    categoryName: "Developer Tools",
    desc: "Beautify messy HTML code with proper indentation or minify it for maximum webpage performance.",
    popular: false,
    recent: false,
    keywords: ["html formatter", "html beautifier", "format html", "minify html", "clean html code"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="7 8 3 12 7 16"/><polyline points="17 8 21 12 17 16"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`
  },
  {
    id: "base64-encoder",
    name: "Base64 Encoder / Decoder",
    category: "developer",
    categoryName: "Developer Tools",
    desc: "Encode string text into Base64 format or decode Base64 strings back to readable text securely.",
    popular: false,
    recent: true,
    keywords: ["base64 encoder", "base64 decoder", "encode base64", "decode base64", "binary to text"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`
  },
  {
    id: "password-generator",
    name: "Password Generator",
    category: "developer",
    categoryName: "Developer Tools",
    desc: "Generate ultra-secure, cryptographically random passwords with custom length and character sets.",
    popular: true,
    recent: false,
    keywords: ["password generator", "strong password", "random password", "secure password maker"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/><circle cx="12" cy="16" r="1"/></svg>`
  },

  // Unit Converters (4)
  {
    id: "km-to-miles",
    name: "KM to Miles Converter",
    category: "converters",
    categoryName: "Unit Converters",
    desc: "Convert kilometers to miles, meters, feet, and nautical miles with exact conversion formulas.",
    popular: true,
    recent: false,
    keywords: ["km to miles", "kilometers to miles", "distance converter", "miles to km", "length converter"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 14 5-5-5-5"/><path d="M4 9h16"/><path d="m9 10-5 5 5 5"/><path d="M20 15H4"/></svg>`
  },
  {
    id: "kg-to-pounds",
    name: "KG to Pounds Converter",
    category: "converters",
    categoryName: "Unit Converters",
    desc: "Convert kilograms to pounds (lbs), grams, ounces, and stones with precision calculations.",
    popular: false,
    recent: false,
    keywords: ["kg to pounds", "kilograms to lbs", "weight converter", "lbs to kg", "mass conversion"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`
  },
  {
    id: "celsius-to-fahrenheit",
    name: "Celsius to Fahrenheit",
    category: "converters",
    categoryName: "Unit Converters",
    desc: "Convert temperatures between Celsius (°C), Fahrenheit (°F), and Kelvin (K) instantaneously.",
    popular: false,
    recent: true,
    keywords: ["celsius to fahrenheit", "temperature converter", "fahrenheit to celsius", "degrees conversion"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>`
  },
  {
    id: "mb-to-gb",
    name: "MB to GB Converter",
    category: "converters",
    categoryName: "Unit Converters",
    desc: "Convert digital storage between Bytes, KB, MB, GB, and TB using binary (1024) or decimal standards.",
    popular: false,
    recent: false,
    keywords: ["mb to gb", "megabytes to gigabytes", "data converter", "storage converter", "gb to mb"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`
  },

  // Other Tools (4)
  {
    id: "stopwatch",
    name: "Stopwatch",
    category: "other",
    categoryName: "Other Tools",
    desc: "Precise online stopwatch with millisecond accuracy, start/pause controls, and lap split recording.",
    popular: true,
    recent: false,
    keywords: ["stopwatch", "online stopwatch", "lap timer", "chronometer", "time tracker"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3L2 6"/><path d="M22 6l-3-3"/><path d="M12 2v3"/></svg>`
  },
  {
    id: "timer",
    name: "Countdown Timer",
    category: "other",
    categoryName: "Other Tools",
    desc: "Set custom hours, minutes, and seconds countdown timers with visual progress bar and completion sound.",
    popular: false,
    recent: true,
    keywords: ["timer", "countdown timer", "online timer", "clock alarm", "study timer"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14 14"/></svg>`
  },
  {
    id: "calendar",
    name: "Interactive Calendar",
    category: "other",
    categoryName: "Other Tools",
    desc: "Browse any month and year, check day-of-week, jump to today, and view week numbers effortlessly.",
    popular: false,
    recent: false,
    keywords: ["calendar", "online calendar", "monthly calendar", "date picker", "day of week"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
  },
  {
    id: "random-number-generator",
    name: "Random Number Generator",
    category: "other",
    categoryName: "Other Tools",
    desc: "Generate truly random numbers within custom ranges, generate multiple picks, or roll dice.",
    popular: false,
    recent: true,
    keywords: ["random number generator", "rng", "pick random number", "dice roller", "lottery generator"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="4"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/><circle cx="16" cy="8" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="8" cy="16" r="1.5" fill="currentColor"/><circle cx="16" cy="16" r="1.5" fill="currentColor"/></svg>`
  },
  {
    id: "ai-email-writer",
    name: "AI Email Writer",
    category: "ai",
    categoryName: "AI Tools",
    desc: "Generate high-converting, professional emails for job applications, cold outreach, follow-ups, and customer support.",
    popular: true,
    recent: true,
    trending: true,
    keywords: ["ai email writer", "email generator", "cover letter email", "cold outreach", "resignation email"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`
  },
  {
    id: "ai-paragraph-rewriter",
    name: "AI Paragraph Rewriter",
    category: "ai",
    categoryName: "AI Tools",
    desc: "Paraphrase and rewrite articles or essays in fluent, professional, simplified, creative, or concise styles.",
    popular: true,
    recent: true,
    trending: true,
    keywords: ["ai paragraph rewriter", "paraphrasing tool", "rewrite text", "article rewriter", "content rewriter"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`
  },
  {
    id: "ai-grammar-checker",
    name: "AI Grammar Checker",
    category: "ai",
    categoryName: "AI Tools",
    desc: "Detect spelling mistakes, grammatical errors, duplicate words, and punctuation flaws with 1-click automatic fixes.",
    popular: true,
    recent: true,
    trending: true,
    keywords: ["ai grammar checker", "spell check online", "proofreader", "grammar corrector", "essay checker"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`
  },
  {
    id: "ai-resume-builder",
    name: "AI Resume Builder",
    category: "ai",
    categoryName: "AI Tools",
    desc: "Build clean, ATS-compliant professional resumes with real-time preview and instant PDF/Print download.",
    popular: true,
    recent: true,
    trending: true,
    keywords: ["ai resume builder", "cv maker", "free resume generator", "ats resume", "resume pdf"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="10" cy="13" r="2"/><line x1="8" y1="17" x2="12" y2="17"/></svg>`
  },
  {
    id: "ai-text-generator",
    name: "AI Text & Idea Generator",
    category: "ai",
    categoryName: "AI Tools",
    desc: "Generate viral blog intros, engaging social media posts, e-commerce descriptions, and brand slogans.",
    popular: true,
    recent: true,
    trending: true,
    keywords: ["ai text generator", "ai copywriter", "blog intro generator", "slogan maker", "social caption"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`
  },
  {
    id: "background-remover",
    name: "Background Remover",
    category: "image",
    categoryName: "Image Tools",
    desc: "Automatically remove backgrounds from photos and products with smart sensitivity controls and transparent PNG download.",
    popular: true,
    recent: true,
    trending: true,
    keywords: ["background remover", "remove bg", "transparent background", "photo cutout", "white background"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`
  },
  {
    id: "css-minifier",
    name: "CSS Minifier & Formatter",
    category: "developer",
    categoryName: "Developer Tools",
    desc: "Minify CSS code to reduce file size and optimize page load speed, or format unreadable CSS.",
    popular: false,
    recent: true,
    trending: false,
    keywords: ["css minifier", "minify css", "css compressor", "css beautifier", "format css"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`
  },
  {
    id: "pdf-to-word",
    name: "PDF to Word Converter",
    category: "pdf",
    categoryName: "PDF Tools",
    desc: "Extract text, headings, and formatting from PDF documents into editable Microsoft Word (.doc) and .txt files.",
    popular: true,
    recent: true,
    trending: true,
    keywords: ["pdf to word", "pdf to doc", "convert pdf to word", "extract text from pdf", "pdf to text"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`
  },
  // Farmer & Agriculture Tools (5)
  {
    id: "tractor-calculator",
    name: "Tractor Work & Rent Calculator",
    category: "agriculture",
    categoryName: "Farmer Tools",
    desc: "Calculate tractor ploughing, rotavator, and haulage charges by hours or bigha/acre, with diesel consumption, driver wages, and printable bill receipt.",
    popular: true,
    recent: true,
    trending: true,
    keywords: ["farmer", "kisan", "farmer tools", "fa", "tractor", "tractor calculator", "tractor jutai calculator", "tractor rent calculator", "tractor hourly rate", "rotavator cost", "diesel consumption tractor", "tractor bill receipt", "kisan tractor hisab", "tractor bigha calculator", "tractor chal raha hai calculator", "tractor chala"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="4"/><path d="M9 18h5"/><path d="M9 15h4l1-5H9v5z"/><path d="M14 10h4v2h-4z"/><path d="M6 15V9h3"/></svg>`
  },
  {
    id: "bigha-calculator",
    name: "Bigha & Land Area Calculator",
    category: "agriculture",
    categoryName: "Farmer Tools",
    desc: "Convert and calculate land area across Gujarat, Rajasthan, UP, MP, Punjab, and Bengal Bigha, Acre, Hectare, Guntha, Biswa, and irregular 4-sided field shapes.",
    popular: true,
    recent: true,
    trending: true,
    keywords: ["farmer", "kisan", "farmer tools", "fa", "bigha", "vigha", "bigha calculator", "bigha to acre", "land measurement calculator", "jamin nap calculator", "guntha to bigha", "acre to bigha", "vigha calculator", "hectare to bigha", "khet ka rakba", "patwari jamin calculator", "bigha converter", "jamin ka vigha calculator", "jamin", "zamin"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/><path d="M15 9v12"/><path d="M3 15h18"/></svg>`
  },
  {
    id: "crop-profit-calculator",
    name: "Crop Yield & Profit Calculator",
    category: "agriculture",
    categoryName: "Farmer Tools",
    desc: "Calculate gross revenue, cultivation costs (seeds, fertilizer, sprays, tractor, harvesting), net profit, and ROI per Bigha or Acre for any crop.",
    popular: true,
    recent: true,
    trending: false,
    keywords: ["farmer", "kisan", "farmer tools", "fa", "fasal", "crop profit calculator", "fasal munafa calculator", "crop yield calculator", "kisan income calculator", "wheat profit calculator", "cotton yield profit", "agriculture profit calculator", "cost of cultivation"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/><path d="M18 9l2-2m-2 4l2 2"/></svg>`
  },
  {
    id: "fertilizer-calculator",
    name: "Fertilizer & NPK Dosage Calculator",
    category: "agriculture",
    categoryName: "Farmer Tools",
    desc: "Calculate exact number of bags and kg required for Urea, DAP, MOP (Potash), and SSP based on crop type, land area in Bigha/Acre, and N-P-K recommendation.",
    popular: false,
    recent: true,
    trending: false,
    keywords: ["farmer", "kisan", "farmer tools", "khad", "urea", "dap", "fertilizer calculator", "khad calculator", "urea dap calculator", "npk calculator", "fertilizer bags per acre", "fertilizer dosage per bigha", "kisan khad hisab"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`
  },
  {
    id: "irrigation-calculator",
    name: "Tubewell & Irrigation Water Calculator",
    category: "agriculture",
    categoryName: "Farmer Tools",
    desc: "Calculate total water required, tubewell/motor run time in hours and minutes, power consumption in kWh, and diesel or electricity cost for farm irrigation.",
    popular: false,
    recent: true,
    trending: false,
    keywords: ["farmer", "kisan", "farmer tools", "sichai", "tubewell", "motor", "water pump", "irrigation calculator", "tubewell calculator", "motor run time calculator", "sichai calculator", "water pump calculator", "drip irrigation water calculator", "borewell water calculation"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/><path d="M12 12v4"/></svg>`
  }
];

(function appendExpandedSmartHubTools() {
  const CAT_ICONS = {
    text: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
    image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    pdf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    social: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`
  };
  const CAT_NAMES = { text: "Text Tools", image: "Image Tools", pdf: "PDF Tools", social: "Social Media Tools" };
  function reg(cat, list) {
    list.forEach(([id, name, desc, extraKw]) => {
      SMARTHUB_TOOLS.push({
        id,
        name,
        category: cat,
        categoryName: CAT_NAMES[cat],
        desc,
        popular: false,
        recent: true,
        trending: false,
        keywords: [name.toLowerCase(), id.replace(/-/g, ' '), ...(extraKw || [])],
        icon: CAT_ICONS[cat]
      });
    });
  }

  reg('text', [
    ["text-to-handwriting", "Text to Handwriting Converter", "Convert typed text into realistic handwritten pages on ruled, grid, or plain paper and export PNG."],
    ["handwriting-to-font", "Handwriting to Font Converter", "Draw your own alphabet glyphs on canvas and preview custom handwritten typography sentences."],
    ["handwriting-worksheet-generator", "Handwriting Worksheet Generator", "Create printable dotted and traced 4-line handwriting practice worksheets for kids and students."],
    ["bionic-reading-converter", "Bionic Reading Converter", "Bold word fixation prefixes to read long articles and study notes faster with higher focus."],
    ["lorem-ipsum-generator", "Lorem Ipsum Generator", "Generate placeholder paragraphs, sentences, words, or HTML tags in one click."],
    ["google-fonts-pair-finder", "Google Fonts Pair Finder", "Explore curated Google Font pairings with live editable headings, body copy, and CSS @import snippet."]
  ]);

  reg('image', [
    ["online-photo-booth", "Online Photo Booth", "Snap 4-shot photo strips using your webcam or uploaded photos with retro filters and frames."],
    ["newspaper-generator", "Newspaper Generator", "Create realistic vintage front-page newspaper mockups with custom headlines, dates, and photos."],
    ["add-date-stamp", "Add Date Stamp to Photo", "Stamp classic 90s amber, red, or white digital camera date and time marks onto any picture."],
    ["ten-year-challenge-filter", "10 Year Challenge Filter", "Create side-by-side Then vs Now comparison collages with vintage and modern styling."],
    ["disposable-camera-filter", "Disposable Camera Filter", "Apply authentic Kodak/Fuji disposable film warmth, grain, and orange light leaks to photos."],
    ["digicam-filter", "Digicam Filter", "Give photos an early-2000s Y2K CCD digital camera flash look with retro timestamp."],
    ["fisheye-filter", "Fisheye Filter", "Apply real radial barrel-distortion fisheye lens effects to photos with adjustable strength."],
    ["image-filters", "Image Filters Lab", "Apply instant artistic photo filters including Vivid, Noir B&W, Sepia, Golden Hour, and Cyber."],
    ["photo-censor", "Photo Censor", "Blur, pixelate, or black-bar sensitive faces, license plates, or text on photos privately."],
    ["screenshot-stitcher", "Screenshot Stitcher", "Combine multiple vertical or horizontal screenshots into one seamless long PNG image."],
    ["screenshot-editor", "Screenshot Editor", "Beautify screenshots with macOS window chrome, gradient backdrops, padding, and soft shadows."],
    ["image-average-color", "Image Average Color Finder", "Calculate the exact average HEX and RGB color of any uploaded picture."],
    ["image-color-extractor", "Image Color Extractor", "Extract the top 8 dominant colors and HEX palette from any photo with 1-click copy."],
    ["image-color-picker", "Image Color Picker", "Click any pixel on an image to pick exact HEX and RGB color values."],
    ["svg-blob-generator", "SVG Blob Generator", "Generate organic customizable SVG gradient blobs with complexity and randomness sliders."],
    ["svg-pattern-generator", "SVG Pattern Generator", "Design repeatable seamless SVG and CSS background patterns (dots, grid, stripes, crosses)."],
    ["svg-to-png-converter", "SVG to PNG Converter", "Convert SVG files or markup into crisp 1x, 2x, or 4x HD PNG images."],
    ["svg-stroke-to-fill", "SVG Stroke to Fill Converter", "Convert SVG line/circle/shape strokes into clean filled geometry paths."],
    ["image-to-base64", "Image to Base64 Converter", "Convert JPG, PNG, or WebP images into Base64 Data URI strings instantly."],
    ["image-caption-generator", "Image Caption Generator", "Analyze photo tone and generate ready-to-post Instagram, travel, and aesthetic captions."],
    ["image-metadata-viewer", "Image Metadata Viewer", "Inspect image dimensions, file size, MIME type, and EXIF metadata presence locally."],
    ["remove-metadata-image", "Remove Metadata from Image", "Strip EXIF, GPS, and camera metadata from photos for 100% privacy before sharing."],
    ["halftone-generator", "Halftone Generator", "Turn any photo into a retro comic-book or newspaper halftone dot matrix."],
    ["image-dithering", "Image Dithering", "Convert photos using Floyd-Steinberg 1-bit black & white or 4-shade GameBoy dithering."],
    ["pixel-sorting", "Pixel Sorting", "Create glitch-art pixel sorting effects sorted by pixel brightness threshold."],
    ["image-to-ascii-art", "Image to ASCII Art", "Convert any photo into detailed text-based ASCII art with adjustable column width."],
    ["video-to-ascii-art", "Video to ASCII Art", "Play MP4 or WebM videos as live animated ASCII art characters directly in your browser."],
    ["video-to-frames", "Video to Frames", "Extract high-resolution PNG frames from any MP4 or WebM video clip."],
    ["video-to-live-photo", "Video to Live Photo", "Convert short videos into a paired keyframe still JPG and motion loop clip."],
    ["video-to-motion-photo", "Video to Motion Photo", "Generate crisp Motion Photo cover stills from video clips locally."],
    ["live-photo-to-video", "Live Photo to Video", "Convert Live Photo clips into playable standard video downloads."],
    ["live-photo-to-gif", "Live Photo to GIF", "Encode Live Photos and short clips into real animated .GIF images directly in your browser."],
    ["motion-photo-to-video", "Motion Photo to Video", "Extract the hidden embedded MP4 video from Android Motion Photo JPG files."]
  ]);

  reg('pdf', [
    ["pdf-editor", "PDF Editor", "Add text, whiteout boxes, and handwritten signatures directly onto PDF pages in your browser."],
    ["sign-pdf", "Sign PDF", "Draw your signature on a pad and place it onto any page of your PDF document."],
    ["fill-pdf-form", "Fill PDF Form", "Detect and fill interactive AcroForm fields and checkboxes inside PDF forms privately."],
    ["whiteout-pdf", "Whiteout PDF", "Drag whiteout or colored redaction boxes over sensitive details on PDF pages."],
    ["add-text-to-pdf", "Add Text to PDF", "Click anywhere on a PDF page to add custom text annotations with font size and color."],
    ["scanned-pdf-converter", "Scanned PDF Converter", "Convert clean digital PDFs into realistic scanned paper-look PDFs with tilt and grain."],
    ["document-scanner", "Document Scanner", "Enhance document photos with Magic Color or B&W scan filters and export PNG or PDF."],
    ["pdf-booklet-maker", "PDF Booklet Maker", "Impose PDF pages in saddle-stitch 2-up booklet order ready for double-sided printing."],
    ["comic-reader", "Comic Reader", "Read .CBZ, .ZIP comic archives, or image folders in single-page or vertical webtoon mode."],
    ["cbz-to-pdf", "CBZ to PDF Converter", "Unpack .CBZ comic book archives and compile all pages into a clean portable PDF."]
  ]);

  reg('social', [
    ["instagram-unfollowers-checker", "Instagram Unfollowers Checker", "Compare your Instagram followers and following exports privately without logging in."],
    ["instagram-post-generator", "Instagram Post Generator", "Create realistic Instagram post mockups with custom photo, caption, likes, and dark mode."],
    ["instagram-story-generator", "Instagram Story Generator", "Design realistic vertical Instagram Story mockups and export HD PNG."],
    ["instagram-reel-generator", "Instagram Reel Generator", "Create Instagram Reels frame mockups with handle, views, and comments."],
    ["instagram-live-generator", "Instagram Live Generator", "Generate realistic Instagram LIVE broadcast screen mockups."],
    ["instagram-dm-generator", "Instagram DM Generator", "Simulate realistic Instagram direct message conversations and download PNG."],
    ["instagram-call-screen-generator", "Instagram Call Screen Generator", "Create realistic Instagram audio and video call screen mockups."],
    ["instagram-notes-generator", "Instagram Notes Generator", "Design shareable Instagram Notes bubble cards with custom avatar and text."],
    ["instagram-comment-generator", "Instagram Comment Generator", "Create crisp Instagram comment cards for memes and story replies."],
    ["instagram-profile-generator", "Instagram Profile Generator", "Generate Instagram profile header and bio mockups with custom follower counts."],
    ["instagram-filters", "Instagram Filters", "Preview and export Instagram-style filtered post mockups."],
    ["instagram-feed-generator", "Instagram Feed Generator", "Preview your cohesive Instagram feed post look and caption layout."],
    ["instagram-grid-maker", "Instagram Grid Maker", "Split any photo into 3×1, 3×2, or 3×3 seamless Instagram grid tiles and download ZIP."],
    ["instagram-photo-downloader", "Instagram Photo Downloader", "Parse Instagram post/reel URLs, extract shortcodes, and open clean public embed views."],
    ["instagram-wrapped", "Instagram Wrapped", "Create a colorful 2026 Instagram Wrapped story recap card."],
    ["tiktok-post-generator", "TikTok Post Generator", "Generate vertical TikTok video frame mockups with likes and comments."],
    ["tiktok-live-generator", "TikTok LIVE Generator", "Create realistic TikTok LIVE stream screen mockups."],
    ["tiktok-profile-generator", "TikTok Profile Generator", "Generate custom TikTok creator profile cards with follower & like counters."],
    ["tiktok-comment-generator", "TikTok Comment Generator", "Create authentic TikTok comment overlay cards for video edits."],
    ["tiktok-dm-generator", "TikTok DM Generator", "Simulate realistic TikTok direct message conversations and download PNG."],
    ["tiktok-wrapped", "TikTok Wrapped", "Design a personalized 2026 TikTok Wrapped recap card."],
    ["tweet-generator", "Tweet Generator", "Create realistic Twitter / X post mockups with verified checkmark and metrics."],
    ["twitter-dm-generator", "Twitter DM Generator", "Generate custom Twitter / X direct message conversation screenshots."],
    ["tweet-to-image-converter", "Tweet to Image Converter", "Turn any tweet text into a clean shareable social media image card."],
    ["twitter-ad-revenue-generator", "Twitter Ad Revenue Generator", "Create fun X Creator Ad Revenue sharing payout mockup cards."],
    ["youtube-video-page-generator", "YouTube Video Page Generator", "Design realistic YouTube video player & channel info mockups."],
    ["youtube-shorts-generator", "YouTube Shorts Generator", "Create vertical YouTube Shorts UI mockups with views and comments."],
    ["youtube-channel-generator", "YouTube Channel Generator", "Generate YouTube channel banner and subscriber profile mockups."],
    ["youtube-comment-generator", "YouTube Comment Generator", "Create realistic YouTube comment thread cards with likes and replies."],
    ["youtube-wrapped", "YouTube Wrapped", "Generate a 2026 YouTube Watch Recap story card."],
    ["youtube-thumbnail-grabber", "YouTube Thumbnail Grabber", "Extract and download HD 1280×720, SD, and HQ thumbnails from any YouTube video URL."],
    ["vimeo-thumbnail-grabber", "Vimeo Thumbnail Grabber", "Fetch high-resolution thumbnail previews from public Vimeo video links."],
    ["facebook-post-generator", "Facebook Post Generator", "Design realistic Facebook status and photo post mockups."],
    ["facebook-story-generator", "Facebook Story Generator", "Create vertical Facebook Story mockups and download HD PNG."],
    ["facebook-comment-generator", "Facebook Comment Generator", "Generate clean Facebook comment card screenshots."],
    ["messenger-chat-generator", "Messenger Chat Generator", "Build custom Facebook Messenger chat conversations and export PNG."],
    ["fake-chat-generator", "Fake Chat Generator", "Create realistic mobile chat conversations with light/dark mode and PNG export."],
    ["whatsapp-chat-generator", "WhatsApp Chat Generator", "Simulate authentic WhatsApp chats with blue ticks, timestamps, and dark mode."],
    ["whatsapp-call-screen-generator", "WhatsApp Call Screen Generator", "Generate realistic WhatsApp voice/video call screen mockups."],
    ["whatsapp-status-generator", "WhatsApp Status Generator", "Design shareable WhatsApp Status screen mockups."],
    ["whatsapp-wrapped", "WhatsApp Wrapped", "Create a fun 2026 WhatsApp Chat Wrapped summary card."],
    ["imessage-chat-generator", "iMessage Chat Generator", "Create iPhone iMessage blue/gray chat bubble conversations."],
    ["facetime-call-screen-generator", "FaceTime Call Screen Generator", "Generate realistic Apple FaceTime call screen mockups."],
    ["discord-call-screen-generator", "Discord Call Screen Generator", "Create Discord voice channel call screen mockups."],
    ["iphone-call-screen-generator", "iPhone Call Screen Generator", "Design realistic iOS incoming or active phone call screens."],
    ["iphone-call-history-generator", "iPhone Call History Generator", "Generate custom iPhone recent calls log mockups."],
    ["android-text-message-generator", "Android Text Message Generator", "Simulate Google Messages Android SMS chat threads."],
    ["telegram-chat-generator", "Telegram Chat Generator", "Create realistic Telegram messenger chat screenshots."],
    ["discord-message-generator", "Discord Message Generator", "Generate custom Discord server channel message screenshots."],
    ["discord-dm-generator", "Discord DM Generator", "Simulate Discord direct message conversations in dark or light mode."],
    ["discord-profile-generator", "Discord Profile Generator", "Create custom Discord user profile cards with status and bio."],
    ["snapchat-chat-generator", "Snapchat Chat Generator", "Generate realistic Snapchat chat message mockups."],
    ["snapchat-caption-maker", "Snapchat Caption Maker", "Create classic Snapchat-style photo caption bars and cards."],
    ["linkedin-post-generator", "LinkedIn Post Generator", "Design professional LinkedIn post mockups for presentations and previews."],
    ["teams-chat-generator", "Teams Chat Generator", "Create Microsoft Teams workplace chat conversation mockups."],
    ["threads-post-generator", "Threads Post Generator", "Generate clean Meta Threads post cards in light or dark mode."],
    ["bluesky-post-generator", "Bluesky Post Generator", "Create Bluesky social post mockups with custom handle and metrics."],
    ["chatgpt-conversation-generator", "ChatGPT Conversation Generator", "Simulate clean AI prompt and response chat threads and export PNG."],
    ["screen-time-generator", "Screen Time Generator", "Create customizable iOS Screen Time weekly bar chart mockups."],
    ["android-screen-time-generator", "Android Screen Time Generator", "Generate Android Digital Wellbeing ring chart and unlock mockups."],
    ["lyrics-card-generator", "Lyrics Card Generator", "Design Spotify-style shareable song lyrics cards with album art."],
    ["lyrics-video-maker", "Lyrics Video Maker", "Animate multi-line song lyrics on gradient canvas and record WebM video."],
    ["album-chart-maker", "Album Chart Maker", "Build 3×3 Topster-style favorite album collage charts."],
    ["album-cover-maker", "Album Cover Maker", "Create square album cover artwork mockups with custom typography."],
    ["line-distribution-maker", "Line Distribution Maker", "Visualize member singing times and percentages as a clean horizontal bar chart."],
    ["bias-sorter", "Bias Sorter", "Rank your favorite idols, artists, or characters using a 1-on-1 tournament sorter."],
    ["photocard-maker", "Photocard Maker", "Design collectible holographic-style photocards and export PNG."],
    ["football-player-card-maker", "Football Player Card Maker", "Build FUT-style Gold, TOTY, or Hero football player cards with custom stats & photo."],
    ["football-manager-profile-generator", "Football Manager Profile Generator", "Create custom football head coach and manager profile banners."],
    ["transfermarkt-profile-generator", "Transfermarkt Profile Generator", "Generate football player market value and contract profile cards."],
    ["jersey-font-generator", "Jersey Font Generator", "Create custom football jersey back mockups with bold player name and number."],
    ["football-shirt-font-generator", "Football Shirt Font Generator", "Generate athletic block football shirt typography banners."],
    ["football-tactics-board", "Football Tactics Board", "Drag 11 players across a live pitch and draw tactical arrows, then download PNG."],
    ["football-lineup-builder", "Football Lineup Builder", "Pick 4-3-3, 4-4-2, or 4-2-3-1 formations, edit player names, and export Starting XI PNG."],
    ["kpop-photobooth", "K-pop Photobooth", "Create K-pop 4-cut photobooth themed recap and frame cards."],
    ["iphone-notes-app-generator", "iPhone Notes App Generator", "Create Apple Notes style checklist and story cards."],
    ["fake-notification-generator", "Fake Notification Generator", "Design realistic iOS lockscreen notification banner mockups."],
    ["spotify-wrapped", "Spotify Wrapped", "Generate colorful 2026 Spotify Wrapped listening summary cards."],
    ["apple-music-wrapped", "Apple Music Wrapped", "Create Apple Music Replay 2026 story cards."],
    ["spotify-receipt-generator", "Spotify Receipt Generator", "Generate Receiptify-style printed music receipt PNGs with your top tracks."],
    ["netflix-wrapped", "Netflix Wrapped", "Design a 2026 Netflix Watch History recap story card."],
    ["letterboxd-wrapped", "Letterboxd Wrapped", "Create a 2026 Film Diary & top movies Wrapped card."],
    ["strava-wrapped", "Strava Wrapped", "Generate a 2026 Strava running and cycling activity recap card."],
    ["photo-dump-maker", "Photo Dump Maker", "Arrange 4 favorite moments into a clean 2×2 aesthetic Photo Dump collage."],
    ["signature-generator", "Signature Generator", "Draw smooth handwritten signatures with custom ink color and export transparent PNG."],
    ["photo-to-signature", "Photo to Signature", "Convert a photo of a paper signature into a clean transparent PNG cutout."],
    ["polaroid-maker", "Polaroid Maker", "Frame any photo in a classic vintage white Polaroid border with custom caption."],
    ["print-polaroid-pictures", "Print Polaroid Pictures", "Arrange up to 4 Polaroid photos on a printable A4 layout sheet."],
    ["year-in-review-maker", "Year in Review Maker", "Design a personalized Year in Review highlight card for social stories."],
    ["open-graph-meta-generator", "Open Graph Meta Generator", "Generate SEO Open Graph and Twitter Card HTML meta tags in seconds."],
    ["achievement-generator", "Achievement Generator", "Create custom gaming-style Achievement Unlocked banners."],
    ["playstation-trophy-generator", "PlayStation Trophy Generator", "Design PlayStation Platinum/Gold Trophy unlocked notification banners."],
    ["steam-achievement-generator", "Steam Achievement Generator", "Create Steam rare achievement unlocked banners with custom rarity %."],
    ["steam-wrapped", "Steam Wrapped", "Generate a 2026 Steam Replay gaming summary card."],
    ["steam-account-value-calculator", "Steam Account Value Calculator", "Estimate total store value, sale value, and cost per hour for your game library."],
    ["steam-random-game-picker", "Steam Random Game Picker", "Enter your backlog games and let the picker randomly choose what to play tonight."],
    ["gta-wasted-generator", "GTA Wasted Generator", "Add the iconic GTA Wasted grayscale overlay and text to any photo."],
    ["mission-passed-generator", "Mission Passed Generator", "Add the classic golden GTA Mission Passed Respect+ banner onto photos."],
    ["you-died-generator", "You Died Generator", "Create Dark Souls style YOU DIED dramatic photo banners."],
    ["wanted-poster-maker", "Wanted Poster Maker", "Turn any photo into a vintage Old West Wanted Reward poster."],
    ["one-piece-wanted-poster-maker", "One Piece Wanted Poster Maker", "Create anime-style Dead or Alive Berry bounty Wanted posters."],
    ["missing-poster-generator", "Missing Poster Generator", "Design high-visibility Missing pet or fun meme posters."],
    ["emoji-kitchen", "Emoji Kitchen", "Combine two emojis into a fun mashup sticker and download PNG."],
    ["emoji-mixer", "Emoji Mixer", "Mix and layer expressive emoji combos with instant PNG export."],
    ["emoji-kitchen-game", "Emoji Kitchen Game", "Play a mystery emoji mashup challenge and create fun combinations."],
    ["minecraft-achievement-generator", "Minecraft Achievement Generator", "Create Minecraft Advancement Made banners with custom icons and text."],
    ["minecraft-circle-generator", "Minecraft Circle Generator", "Calculate exact pixel-block circle blueprints for any odd diameter in Minecraft."],
    ["minecraft-sphere-generator", "Minecraft Sphere Generator", "Plan 3D Minecraft spheres layer-by-layer with exact block counts."],
    ["minecraft-dome-generator", "Minecraft Dome Generator", "Generate layer-by-layer voxel dome building blueprints for Minecraft."],
    ["reddit-post-generator", "Reddit Post Generator", "Create realistic Reddit thread post cards with subreddit and upvote counts."],
    ["pinterest-post-generator", "Pinterest Post Generator", "Design vertical Pinterest Pin mockups with custom image and title."],
    ["twitch-chat-overlay", "Twitch Chat Overlay", "Preview and export Twitch stream chat overlay mockup cards."],
    ["fake-twitch-chat-generator", "Fake Twitch Chat Generator", "Simulate custom Twitch live chat messages and download PNG."],
    ["hinge-profile-generator", "Hinge Profile Generator", "Create Hinge dating profile prompt cards with custom photo and bio."],
    ["tinder-profile-generator", "Tinder Profile Generator", "Generate realistic Tinder swipe profile cards with custom photo and bio."],
    ["tinder-chat-generator", "Tinder Chat Generator", "Simulate Tinder match chat conversations and export PNG."],
    ["bumble-profile-generator", "Bumble Profile Generator", "Design yellow-accented Bumble dating profile card mockups."]
  ]);
})();

if (typeof window !== "undefined") {
  window.SMARTHUB_CATEGORIES = SMARTHUB_CATEGORIES;
  window.SMARTHUB_TOOLS = SMARTHUB_TOOLS;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { SMARTHUB_CATEGORIES, SMARTHUB_TOOLS };
}
