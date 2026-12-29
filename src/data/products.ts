export interface Product {
  sku: string
  model: string
  name: string
  brand: string
  category:
    | 'Refrigerators'
    | 'Air Conditioners'
    | 'Washing Machines'
    | 'Televisions'
    | 'Kitchen Appliances'
    | 'Water Purifiers'
    | 'Smartphones'
    | 'Smart TVs'
    | 'Home Appliances'
    | 'Laptops'
    | 'Gold & Jewellery'
  catalogCategory:
    | 'Smart LED/QLED TVs & Audio'
    | 'Refrigerators'
    | 'Washing Machines'
    | 'Split ACs & Coolers'
    | 'Kitchen, Microwave & Purifiers'
  price: number
  mrp: number
  discountPercent: number
  formattedPrice: string
  monthlyEmi12: number
  badge: string
  warranty: string
  availability: string
  rating: number
  reviewsCount: number
  image: string
  description: string
  highlights: string[]
  features: string[]
  specs: { [key: string]: string }
  partner: string
}

export const CATALOG_CATEGORIES = [
  { id: 'All', label: 'All Categories', icon: '🏠' },
  { id: 'Smart LED/QLED TVs & Audio', label: 'Smart LED/QLED TVs & Audio', icon: '📺' },
  { id: 'Refrigerators', label: 'Refrigerators', icon: '🧊' },
  { id: 'Washing Machines', label: 'Washing Machines', icon: '🧺' },
  { id: 'Split ACs & Coolers', label: 'Split ACs & Coolers', icon: '❄️' },
  { id: 'Kitchen, Microwave & Purifiers', label: 'Kitchen, Microwave & Purifiers', icon: '🍳' }
] as const

export const HOMEPLUS_BRANDS = [
  'LG',
  'Samsung',
  'Sony',
  'Haier',
  'Bosch',
  'Whirlpool',
  'Godrej',
  'Daikin',
  'JBL',
  'Bajaj',
  'Croma',
  'Havells'
] as const

export function estimateOtherStoreSavings(price: number): number {
  // Matches brochure math: ₹30,000 -> ~₹3,000 fee (10%) + ~₹5,000 interest (16.67%) = ₹8,000
  return Math.round(price * (8000 / 30000))
}

export const productsData: Product[] = [
  // Smart LED/QLED TVs & Audio (4)
  {
    sku: 'KD-43X75L',
    model: 'KD-43X75L',
    name: 'Sony Bravia 108 cm (43") 4K Ultra HD Smart LED Google TV',
    brand: 'Sony',
    category: 'Televisions',
    catalogCategory: 'Smart LED/QLED TVs & Audio',
    price: 51990,
    mrp: 69900,
    discountPercent: 25,
    formattedPrice: '₹51,990',
    monthlyEmi12: Math.round(51990 / 12),
    badge: '5 Star Smart UHD',
    warranty: '1 Year Comprehensive + 1 Year Panel Warranty',
    availability: 'In Stock · Kurnool Showroom & Doorstep Delivery',
    rating: 4.9,
    reviewsCount: 1640,
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80',
    description: 'Vibrant 4K Ultra HD Google TV powered by Sony 4K X1 Processor with Dolby Audio 20W output, built-in Chromecast, and hands-free voice remote.',
    highlights: ['4K X1 Processor', 'Google TV & Voice Remote', 'Dolby Audio 20W'],
    features: [
      '4K Processor X1 with 4K X-Reality PRO clarity',
      'Google TV with Voice Remote & Apple AirPlay support',
      'Dolby Audio 20W Open Baffle Speaker system',
      'X-Protection PRO safeguards against dust, humidity & surges'
    ],
    specs: {
      'Model Number': 'KD-43X75L',
      'Screen Size': '108 cm (43 inches)',
      'Resolution': '4K Ultra HD (3840 × 2160)',
      'Audio Output': '20W Dolby Audio',
      'Smart OS': 'Google TV'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: '32LR605B6LC',
    model: '32LR605B6LC',
    name: 'LG 80 cm (32") AI Smart HD Ready LED TV',
    brand: 'LG',
    category: 'Televisions',
    catalogCategory: 'Smart LED/QLED TVs & Audio',
    price: 18390,
    mrp: 20990,
    discountPercent: 12,
    formattedPrice: '₹18,390',
    monthlyEmi12: Math.round(18390 / 12),
    badge: 'BEE 4 Star',
    warranty: '1 Year LG Standard Warranty',
    availability: 'In Stock · Kurnool Showroom',
    rating: 4.7,
    reviewsCount: 980,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80',
    description: 'Compact AI Smart LED TV with webOS, HDR10 Pro picture enhancement, and AI Acoustic Tuning ideal for bedrooms and living spaces.',
    highlights: ['webOS Smart TV', 'AI Acoustic Tuning', 'HDR10 Pro'],
    features: [
      'α5 AI Processor Gen6 with HDR10 Pro',
      'webOS Smart TV with OTT apps built in',
      'AI Acoustic Tuning optimizes audio for your room',
      '2 HDMI ports, 1 USB port, Dual-band Wi-Fi'
    ],
    specs: {
      'Model Number': '32LR605B6LC',
      'Screen Size': '80 cm (32 inches)',
      'Resolution': 'HD Ready (1366 × 768)',
      'Energy Rating': 'BEE 4 Star',
      'Smart OS': 'LG webOS'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: '75QNED8GA6A',
    model: '75QNED8GA6A',
    name: 'LG 189 cm (75") QNED 4K Ultra HD Smart QLED TV',
    brand: 'LG',
    category: 'Televisions',
    catalogCategory: 'Smart LED/QLED TVs & Audio',
    price: 119990,
    mrp: 239690,
    discountPercent: 50,
    formattedPrice: '₹1,19,990',
    monthlyEmi12: Math.round(119990 / 12),
    badge: 'Flagship QNED',
    warranty: '1 Year Comprehensive Warranty',
    availability: 'In Stock · Free Wall Installation',
    rating: 4.9,
    reviewsCount: 410,
    image: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&w=800&q=80',
    description: 'Flagship 75-inch theatre experience combining Quantum Dot and NanoCell color technologies with 120Hz smooth motion and Dolby Vision & Atmos.',
    highlights: ['Quantum Dot NanoCell', '120Hz Refresh Rate', 'Dolby Vision & Atmos'],
    features: [
      'Quantum Dot + NanoCell QNED Color display',
      'Native 120Hz refresh rate for sports & gaming',
      'Dolby Vision IQ & Dolby Atmos cinema sound',
      'ThinQ AI with Magic Remote included'
    ],
    specs: {
      'Model Number': '75QNED8GA6A',
      'Screen Size': '189 cm (75 inches)',
      'Resolution': '4K Ultra HD (3840 × 2160)',
      'Refresh Rate': '120 Hz',
      'HDR': 'Dolby Vision / HDR10 / HLG'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: 'BAR800MK2BLKJIN',
    model: 'BAR800MK2BLKJIN',
    name: 'JBL Bar 800MK2 7.1 Ch 720W Dolby Atmos Soundbar System',
    brand: 'JBL',
    category: 'Televisions',
    catalogCategory: 'Smart LED/QLED TVs & Audio',
    price: 75000,
    mrp: 124999,
    discountPercent: 40,
    formattedPrice: '₹75,000',
    monthlyEmi12: Math.round(75000 / 12),
    badge: 'Cinema Audio',
    warranty: '1 Year JBL Official Warranty',
    availability: 'In Stock · Live Demo in Showroom',
    rating: 4.8,
    reviewsCount: 315,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    description: 'Room-filling 720W true Dolby Atmos home cinema soundbar with detachable wireless surround speakers and a powerful 10-inch subwoofer.',
    highlights: ['720W Total Output', 'True Dolby Atmos 7.1 Ch', 'Detachable Surround Speakers'],
    features: [
      '720W peak power output with deep wireless subwoofer',
      'True 7.1 channel Dolby Atmos with up-firing drivers',
      'Battery-powered detachable wireless surround speakers',
      'PureVoice dialogue enhancement & HDMI eARC'
    ],
    specs: {
      'Model Number': 'BAR800MK2BLKJIN',
      'Channels': '7.1 Channel True Dolby Atmos',
      'Total Output': '720 Watts',
      'Connectivity': 'HDMI eARC, Wi-Fi, Bluetooth, AirPlay',
      'Subwoofer': '10" Wireless Subwoofer'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },

  // Refrigerators (3)
  {
    sku: 'IF-PRO-278',
    model: 'IF PRO 278',
    name: 'Whirlpool 235L Frost-Free IntelliFresh Pro Convertible Refrigerator',
    brand: 'Whirlpool',
    category: 'Refrigerators',
    catalogCategory: 'Refrigerators',
    price: 32990,
    mrp: 40900,
    discountPercent: 19,
    formattedPrice: '₹32,990',
    monthlyEmi12: Math.round(32990 / 12),
    badge: '2 Star Inverter',
    warranty: '1 Year Product + 10 Years Compressor',
    availability: 'In Stock · Same-Day Kurnool Delivery',
    rating: 4.8,
    reviewsCount: 1520,
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=800&q=80',
    description: 'Smart convertible double-door refrigerator with Intellisense Inverter technology, MicroBlock bacterial protection, and up to 15 days garden freshness.',
    highlights: ['235 Litres Double Door', 'Convertible Freezer-to-Fridge', 'Intellisense Inverter'],
    features: [
      'Convertible 5-in-1 freezer-to-fridge modes',
      'Intellisense Inverter for quiet, energy-saving cooling',
      'Adaptive Intelligence microprocessor adjusts airflow automatically',
      'Toughened glass spill-proof shelves & stabilizer-free operation'
    ],
    specs: {
      'Model Number': 'IF PRO 278',
      'Capacity': '235 Litres Double Door',
      'Energy Rating': '2 Star Inverter',
      'Defrost': 'Frost-Free',
      'Compressor': 'Intellisense Inverter'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: 'GLT4026SNBM',
    model: 'GLT4026SNBM',
    name: 'LG 398L Black Glass Frost-Free Double Door Refrigerator',
    brand: 'LG',
    category: 'Refrigerators',
    catalogCategory: 'Refrigerators',
    price: 55990,
    mrp: 74490,
    discountPercent: 25,
    formattedPrice: '₹55,990',
    monthlyEmi12: Math.round(55990 / 12),
    badge: '2 Star Smart',
    warranty: '1 Year Product + 10 Years Inverter Compressor',
    availability: 'In Stock · Kurnool Showroom',
    rating: 4.8,
    reviewsCount: 890,
    image: './images/lg-black-fridge.jpg',
    description: 'Premium black glass finish refrigerator with DoorCooling+ for faster even cooling, Smart Inverter Compressor, and LG ThinQ Wi-Fi control.',
    highlights: ['398 Litres Capacity', 'Smart Inverter Compressor', 'DoorCooling+ & Wi-Fi ThinQ'],
    features: [
      'DoorCooling+ cools door baskets up to 35% faster',
      'Smart Inverter Compressor with low vibration',
      'Wi-Fi ThinQ smart diagnosis & temperature control',
      'Multi Air Flow cooling & Moist Balance Crisper'
    ],
    specs: {
      'Model Number': 'GLT4026SNBM',
      'Capacity': '398 Litres Double Door',
      'Finish': 'Premium Black Glass',
      'Energy Rating': '2 Star Smart',
      'Smart Control': 'LG ThinQ Wi-Fi'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: 'RT56HG7A61SLTL',
    model: 'RT56HG7A61SLTL',
    name: 'Samsung 530L Bespoke AI Wi-Fi EZ Clean Steel Refrigerator',
    brand: 'Samsung',
    category: 'Refrigerators',
    catalogCategory: 'Refrigerators',
    price: 78290,
    mrp: 94990,
    discountPercent: 18,
    formattedPrice: '₹78,290',
    monthlyEmi12: Math.round(78290 / 12),
    badge: 'Bespoke AI Series',
    warranty: '1 Year Comprehensive + 20 Years Digital Inverter',
    availability: 'In Stock · Free Setup',
    rating: 4.9,
    reviewsCount: 640,
    image: 'https://images.unsplash.com/photo-1536353284924-9220c464e262?auto=format&fit=crop&w=800&q=80',
    description: 'Large-family Bespoke AI refrigerator featuring Twin Cooling Plus, SmartThings AI Energy Mode, and sleek EZ Clean Steel exterior.',
    highlights: ['530 Litres Large Family', 'Bespoke AI Energy Mode', 'Twin Cooling Plus'],
    features: [
      'AI Energy Mode saves up to 10% additional electricity',
      'Twin Cooling Plus maintains independent humidity levels',
      '5-in-1 Convertible modes for festive storage flexibility',
      'Digital Inverter Compressor with 20-year warranty'
    ],
    specs: {
      'Model Number': 'RT56HG7A61SLTL',
      'Capacity': '530 Litres',
      'Finish': 'EZ Clean Steel',
      'Cooling': 'Twin Cooling Plus',
      'Smart Features': 'SmartThings Wi-Fi AI'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },

  // Washing Machines (3)
  {
    sku: 'HW70-IM12929',
    model: 'HW70-IM12929',
    name: 'Haier 7 kg AI Inverter PuriSteam Front Load Washing Machine',
    brand: 'Haier',
    category: 'Washing Machines',
    catalogCategory: 'Washing Machines',
    price: 32600,
    mrp: 46000,
    discountPercent: 29,
    formattedPrice: '₹32,600',
    monthlyEmi12: Math.round(32600 / 12),
    badge: '5 Star Inverter',
    warranty: '2 Years Comprehensive + 12 Years Motor',
    availability: 'In Stock · Free Installation',
    rating: 4.8,
    reviewsCount: 1120,
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80',
    description: 'Gentle yet thorough front-load washing machine with a spacious 525mm Super Drum, PuriSteam allergen removal, and Anti-Bacterial gasket.',
    highlights: ['7 kg Fully Automatic Front Load', '525mm Super Drum', 'PuriSteam & Anti-Bacterial'],
    features: [
      '525mm Super Drum gives fabrics extra drop height for better wash',
      'PuriSteam cycle sanitizes clothes & reduces creases',
      'Anti-Bacterial Technology (ABT) gasket & detergent drawer',
      'AI Inverter Motor delivers quiet, energy-efficient spinning'
    ],
    specs: {
      'Model Number': 'HW70-IM12929',
      'Capacity': '7 kg Front Load',
      'Energy Rating': '5 Star Inverter',
      'Drum': '525mm Stainless Steel Super Drum',
      'Special Cycle': 'PuriSteam Hygiene Wash'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: 'WGA1320TIN',
    model: 'WGA1320TIN',
    name: 'Bosch 8 kg 1400 RPM Front Load Washing Machine with Heater',
    brand: 'Bosch',
    category: 'Washing Machines',
    catalogCategory: 'Washing Machines',
    price: 36000,
    mrp: 62990,
    discountPercent: 42,
    formattedPrice: '₹36,000',
    monthlyEmi12: Math.round(36000 / 12),
    badge: '5 Star German Eng.',
    warranty: '2 Years Product + 10 Years Motor',
    availability: 'In Stock · Free Home Demo',
    rating: 4.9,
    reviewsCount: 1475,
    image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80',
    description: 'German-engineered 8 kg front loader featuring VarioDrum care, built-in heater, 1400 RPM fast spin, and whisper-quiet EcoSilence Drive motor.',
    highlights: ['8 kg VarioDrum Front Loader', '1400 RPM Fast Spin', 'EcoSilence Drive Motor'],
    features: [
      'EcoSilence Drive brushless motor for durability & silence',
      'ActiveWater Plus adjusts water per load automatically',
      'In-built heater removes tough Indian oil & collar stains',
      'Anti-Vibration side panels for stable high-speed spinning'
    ],
    specs: {
      'Model Number': 'WGA1320TIN',
      'Capacity': '8 kg Front Load',
      'Max Spin Speed': '1400 RPM',
      'Energy Rating': '5 Star',
      'Motor': 'EcoSilence Drive'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: 'WSEDGE-90-TB3',
    model: 'WSEDGE 90 5.0 TB3+',
    name: 'Godrej 9.0 kg 5 Star Edge Semi-Automatic Washing Machine',
    brand: 'Godrej',
    category: 'Washing Machines',
    catalogCategory: 'Washing Machines',
    price: 14500,
    mrp: 21000,
    discountPercent: 31,
    formattedPrice: '₹14,500',
    monthlyEmi12: Math.round(14500 / 12),
    badge: 'BEE 5 Star',
    warranty: '2 Years Comprehensive + 5 Years Wash Motor',
    availability: 'In Stock · Ready for Pickup / Delivery',
    rating: 4.6,
    reviewsCount: 830,
    image: './images/godrej-washer.jpg',
    description: 'Heavy-duty 9 kg semi-automatic washer built for large Indian families with Tri-Roto Scrub Pulsator and rust-proof polypropylene body.',
    highlights: ['9.0 kg Heavy Duty Capacity', 'Tri-Roto Scrub Pulsator', 'Rust-Proof Polypropylene Body'],
    features: [
      'Massive 9.0 kg tub handles bedsheets and heavy curtains',
      'Tri-Roto Scrub Pulsator delivers thorough hand-wash action',
      'Rust-proof, shock-proof durable polypropylene cabinet',
      'Active Soak feature loosens stubborn dirt easily'
    ],
    specs: {
      'Model Number': 'WSEDGE 90 5.0 TB3+',
      'Capacity': '9.0 kg Semi-Automatic',
      'Energy Rating': 'BEE 5 Star',
      'Body Material': 'Rust-Proof Polypropylene',
      'Pulsator': 'Tri-Roto Scrub'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },

  // Split ACs & Coolers (3)
  {
    sku: 'AR60H19D1PW',
    model: 'AR60H19D1PW',
    name: 'Samsung 1.42 Ton AI Digital Inverter WindFree Split AC (2026 BEE)',
    brand: 'Samsung',
    category: 'Air Conditioners',
    catalogCategory: 'Split ACs & Coolers',
    price: 39990,
    mrp: 83990,
    discountPercent: 52,
    formattedPrice: '₹39,990',
    monthlyEmi12: Math.round(39990 / 12),
    badge: '3 Star (2026 BEE)',
    warranty: '1 Year Comprehensive + 10 Years Compressor',
    availability: 'In Stock · Express Installation',
    rating: 4.8,
    reviewsCount: 1340,
    image: './images/samsung-ac.jpg',
    description: 'Draft-free cooling through 23,000 WindFree microholes with 5-Step Convertible AI Inverter cooling and copper anti-bacterial filtration.',
    highlights: ['5-Step Convertible Cooling', 'WindFree 23,000 Microholes', 'Copper Anti-Bacterial Filter'],
    features: [
      'WindFree cooling disperses air gently without harsh drafts',
      '5-Step Convertible modes save energy for solo or full rooms',
      '100% Copper condenser with DuraFin Ultra coating',
      'Freeze Wash self-clean maintains fresh indoor airflow'
    ],
    specs: {
      'Model Number': 'AR60H19D1PW',
      'Tonnage': '1.42 Ton Split AC',
      'Energy Rating': '3 Star (2026 BEE)',
      'Filter': 'Copper Anti-Bacterial Filter',
      'Modes': '5-Step Convertible'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: 'FTL50UV16',
    model: 'FTL50UV16',
    name: 'Daikin 1.5 Ton 3 Star Copper Condenser Split Air Conditioner',
    brand: 'Daikin',
    category: 'Air Conditioners',
    catalogCategory: 'Split ACs & Coolers',
    price: 36690,
    mrp: 51250,
    discountPercent: 28,
    formattedPrice: '₹36,690',
    monthlyEmi12: Math.round(36690 / 12),
    badge: 'BEE 3 Star',
    warranty: '1 Year Product + 5 Years Compressor',
    availability: 'In Stock · Ideal for Kurnool Summers',
    rating: 4.8,
    reviewsCount: 1620,
    image: './images/daikin-ac.jpg',
    description: 'Engineered for extreme Rayalaseema summers with high ambient cooling, 100% copper condenser, Coanda airflow, and instant Power Chill.',
    highlights: ['1.5 Ton High Ambient Cooling', '100% Copper Condenser', 'Coanda Airflow & Power Chill'],
    features: [
      'High ambient operation built for peak summer temperatures',
      '100% Copper condenser coils for durability & easy servicing',
      'Coanda airflow pushes cool air across the ceiling evenly',
      'Power Chill drops room temperature rapidly'
    ],
    specs: {
      'Model Number': 'FTL50UV16',
      'Tonnage': '1.5 Ton',
      'Energy Rating': 'BEE 3 Star',
      'Condenser': '100% Copper',
      'Special Feature': 'Coanda Airflow + Power Chill'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: 'TMH20-480110',
    model: 'TMH20-480110',
    name: 'Bajaj TMH20 20L Tall Tower Air Cooler with Ice Chamber',
    brand: 'Bajaj',
    category: 'Air Conditioners',
    catalogCategory: 'Split ACs & Coolers',
    price: 4590,
    mrp: 5990,
    discountPercent: 23,
    formattedPrice: '₹4,590',
    monthlyEmi12: Math.round(4590 / 12),
    badge: 'High Air Throw',
    warranty: '1 Year Bajaj Warranty',
    availability: 'In Stock · Same-Day Delivery',
    rating: 4.5,
    reviewsCount: 2150,
    image: './images/bajaj-cooler.jpg',
    description: 'Sleek space-saving tower air cooler featuring Typhoon Blower technology, ice chamber, 20L tank, and 4-way deflection louvers.',
    highlights: ['20 Litres Water Tank', 'Typhoon Blower Technology', '4-Way Deflection Louvers'],
    features: [
      '20L tank ideal for bedrooms and study spaces',
      'Typhoon Blower delivers powerful air throw across the room',
      'Built-in ice chamber for extra-chilled breeze',
      'Anti-bacterial Hexacool honeycomb pads'
    ],
    specs: {
      'Model Number': 'TMH20-480110',
      'Tank Capacity': '20 Litres',
      'Type': 'Personal Tower Air Cooler',
      'Air Throw': '4-Way Deflection',
      'Pad Type': 'Hexacool Honeycomb'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },

  // Kitchen, Microwave & Purifiers (3)
  {
    sku: 'HIL2201CSSH',
    model: 'HIL2201CSSH',
    name: 'Haier 22L Convection Microwave Oven with Rotisserie & Grill',
    brand: 'Haier',
    category: 'Kitchen Appliances',
    catalogCategory: 'Kitchen, Microwave & Purifiers',
    price: 12700,
    mrp: 15000,
    discountPercent: 15,
    formattedPrice: '₹12,700',
    monthlyEmi12: Math.round(12700 / 12),
    badge: 'Convection Pro',
    warranty: '1 Year Product + 3 Years Magnetron',
    availability: 'In Stock · Kurnool Showroom',
    rating: 4.7,
    reviewsCount: 740,
    image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=800&q=80',
    description: 'Versatile 22L convection microwave with stainless steel cavity, Indian auto-cook menus, oil-free health fry mode, and motorized rotisserie.',
    highlights: ['22 Litres Stainless Cavity', 'Auto Cook Indian Menus', 'Oil-Free Health Fry Mode'],
    features: [
      'Stainless steel cavity ensures uniform heating & easy cleaning',
      'Pre-programmed Indian auto-cook menus',
      'Oil-Free Health Fry mode for crisp guilt-free snacks',
      'Grill + Rotisserie functions for baking & roasting'
    ],
    specs: {
      'Model Number': 'HIL2201CSSH',
      'Capacity': '22 Litres',
      'Type': 'Convection + Grill + Rotisserie',
      'Cavity': 'Stainless Steel',
      'Mode': 'Oil-Free Health Fry'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: 'AG1115',
    model: 'AG1115',
    name: 'Croma 60 cm 1500 m³/hr Auto Clean Motion-Sensor Wall Chimney',
    brand: 'Croma',
    category: 'Kitchen Appliances',
    catalogCategory: 'Kitchen, Microwave & Purifiers',
    price: 14999,
    mrp: 26000,
    discountPercent: 42,
    formattedPrice: '₹14,999',
    monthlyEmi12: Math.round(14999 / 12),
    badge: 'Auto-Clean 60cm',
    warranty: '1 Year Comprehensive + 5 Years Motor',
    availability: 'In Stock · Kurnool Showroom',
    rating: 4.6,
    reviewsCount: 510,
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80',
    description: 'High-suction 1500 m³/hr kitchen chimney with touch and wave motion sensors plus thermal auto-clean oil collector built for heavy Indian cooking.',
    highlights: ['1500 m³/hr Suction Power', 'Touch & Wave Motion Sensor', 'Thermal Auto-Clean Oil Collector'],
    features: [
      'Powerful 1500 m³/hr suction eliminates smoke & spice fumes',
      'Touch panel plus wave-hand gesture motion sensor',
      'One-touch thermal auto-clean collects grease in tray',
      'Bright LED task lights illuminate your cooktop'
    ],
    specs: {
      'Model Number': 'AG1115',
      'Size': '60 cm Wall-Mount',
      'Suction Capacity': '1500 m³/hr',
      'Controls': 'Touch & Wave Motion Sensor',
      'Cleaning': 'Thermal Auto-Clean'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  },
  {
    sku: 'HEXO-PLUS-1100W',
    model: 'HEXO-PLUS-1100W',
    name: 'Havells Hexo Plus 1100W Heavy Duty 4-Jar Mixer Grinder',
    brand: 'Havells',
    category: 'Kitchen Appliances',
    catalogCategory: 'Kitchen, Microwave & Purifiers',
    price: 8495,
    mrp: 15495,
    discountPercent: 45,
    formattedPrice: '₹8,495',
    monthlyEmi12: Math.round(8495 / 12),
    badge: '5 Year Motor Warranty',
    warranty: '2 Years Product + 5 Years Motor',
    availability: 'In Stock · Instant Pickup',
    rating: 4.8,
    reviewsCount: 1890,
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=80',
    description: 'Heavy-duty 1100W pure copper ball-bearing mixer grinder with 4 stainless steel jars and LED speed indicator ring built for dosa batter & tough spices.',
    highlights: ['1100W Pure Copper Ball-Bearing Motor', '4 Heavy Stainless Steel Jars', 'LED Speed Indicator Ring'],
    features: [
      '1100W high-torque pure copper motor handles wet grinding effortlessly',
      '4 heavy-gauge stainless steel jars with flow breakers',
      'LED speed indicator ring & ergonomic twist-lock handles',
      'Overload protector safeguards motor during prolonged use'
    ],
    specs: {
      'Model Number': 'HEXO-PLUS-1100W',
      'Motor Power': '1100W Pure Copper',
      'Jars Included': '4 Stainless Steel Jars',
      'Indicator': 'LED Speed Ring',
      'Motor Warranty': '5 Years'
    },
    partner: 'Shree Anjiniputra HomePlus Authorized Showroom, Kurnool'
  }
]
