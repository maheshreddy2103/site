export interface StoreInfo {
  shortName: string
  legalName: string
  tagline: string
  cityBadge: string
  cin: string
  gstin: string
  address: string
  primaryPhone: string
  secondaryPhones: string[]
  email: string
  vyaparifyUrl: string
  bankName: string
  bankBranch: string
  bankAccountHolder: string
  bankAccountNumber: string
  bankIfsc: string
}

export const DEFAULT_STORE_INFO: StoreInfo = {
  shortName: 'SHREE ANJINIPUTRA HOMEPLUS',
  legalName: 'SHREE ANJINIPUTRA HOMEPLUS APPLIANCES CLUB MARKETING PRIVATE LIMITED',
  tagline: 'Appliances Club Marketing Pvt. Ltd. • Made for Every Home',
  cityBadge: 'KURNOOL',
  cin: 'U47594AP2026PTC128392',
  gstin: '37ABVCS1206R1ZJ',
  address: 'H.No. 76/106-A-5-3, Guru Raghavendra Nagar, SAP Camp-KNL, Kurnool - 518003, Andhra Pradesh, India',
  primaryPhone: '+91 63041 87944',
  secondaryPhones: ['84639 87609', '79970 75880', '93807 25849'],
  email: 'anjiputrahapclub@gmail.com',
  vyaparifyUrl: 'https://h-id.vyaparify.com/shree-anjiniputra-homeplus-appliances-cl',
  bankName: 'HDFC BANK',
  bankBranch: 'BELLARY CHOWRASTHA KURNOOL',
  bankAccountHolder: 'SHREE ANJINIPUTRA HOMEPLUS APL CL PVTLTD',
  bankAccountNumber: '50200121525081',
  bankIfsc: 'HDFC0006035'
}

export const CLUB_PLANS = [
  {
    id: 'standard',
    name: 'Standard Plan',
    tierLabel: 'STANDARD MEMBER',
    monthly: 1000,
    totalPaid: 12000,
    bonus: 1200,
    maturityValue: 13200
  },
  {
    id: 'prime',
    name: 'Prime Plan',
    tierLabel: 'PRIME MEMBER',
    monthly: 2000,
    totalPaid: 24000,
    bonus: 2400,
    maturityValue: 26400
  },
  {
    id: 'vip',
    name: 'VIP Plan',
    tierLabel: 'VIP MEMBER',
    monthly: 3500,
    totalPaid: 42000,
    bonus: 4200,
    maturityValue: 46200
  }
] as const

export const OFFICIAL_CLUB_RULES: string[] = [
  'One Membership ID per individual member with mandatory KYC verification (Aadhaar / Mobile / Address Proof).',
  'Membership tenure is 12 consecutive monthly installments paid on or before the 5th of every month.',
  'Accepted payment modes: Cash at Kurnool showroom, UPI Scan & Pay, Debit/Credit Card, or Direct HDFC Bank Transfer.',
  'Members must always collect an official printed or digital payment receipt for every installment paid.',
  'On successful completion of 12 timely installments, members receive a 10% yearly bonus added directly to their Store Purchase Wallet.',
  'The 12-month principal + 10% bonus is 100% redeemable against home appliances, electronics, smartphones, and furniture at our Kurnool showroom.',
  'Members enjoy 0% EMI interest and ₹0 processing fee on eligible appliance purchases with no CIBIL score or salary slip required.',
  'Every active member paying on time gets entry into 12 monthly loyalty mega prize draws (12 Months = 12 Mega Prize Chances).',
  'Prize draw selections are conducted transparently at the Guru Raghavendra Nagar, Kurnool showroom in front of club members.',
  'Cash withdrawal is not applicable on the 10% bonus amount; the bonus is strictly redeemable as product purchase value.',
  'Members who miss more than 2 consecutive due dates may forfeit that month’s prize draw eligibility until dues are regularized.',
  'In case of early cancellation, only actual verified principal deposited will be settled as store credit or per company policy after verification.',
  'All branded appliances carry official manufacturer warranty serviced directly by authorized brand service centers.',
  'All disputes are subject strictly to the jurisdiction of courts in Kurnool, Andhra Pradesh.',
  'Shree Anjiniputra HomePlus Appliances Club Marketing Pvt. Ltd. reserves the right to update club guidelines with prior notice to registered members.'
]

export const COPY = {
  en: {
    promoTicker: '0% EMI Interest • ₹0 Processing Fee • 10% Yearly Membership Bonus',
    searchPlaceholder: 'Search Smart TVs, Refrigerators, Washing Machines, ACs...',
    navAppliances: 'Appliances',
    navCalculators: '0% EMI & 10% Bonus',
    navMembership: 'Membership Card',
    navStoreJobs: 'Kurnool Store & Jobs',
    navCompare: 'Compare',
    navCart: 'Cart',
    heroEyebrow: 'YOUR TRUSTED HOME APPLIANCES PARTNER IN KURNOOL',
    heroMega: '12 MONTHS = 12 MEGA PRIZE CHANCES',
    heroTitleStart: 'Upgrade Your Home with',
    heroTitleHighlight: '0% EMI Interest & 10% Yearly Member Bonus',
    ctaCatalog: 'Explore Appliances Catalog',
    ctaCalc: 'Calculate ₹8,000 Savings & 10% Bonus',
    ctaJoin: 'Join HomePlus Club (₹2,000/mo)',
    catalogEyebrow: 'AUTHORIZED MULTI-BRAND SHOWROOM CATALOG',
    catalogTitle: 'Home Appliances, Electronics & Home Comforts',
    calcEyebrow: 'TRANSPARENT MATH • VERIFIED FROM OUR OFFICIAL BROCHURE',
    calcTitle: 'HomePlus 10% Yearly Bonus & Zero-Cost EMI Savings Calculator',
    memberEyebrow: '4-STEP MEMBERSHIP PROCESS • PRIME / VIP / STANDARD PLANS',
    memberTitle: 'HomePlus Appliances Club Membership & Digital Passbook',
    storeEyebrow: 'VISIT OUR KURNOOL SHOWROOM • JOIN OUR TEAM',
    storeTitle: 'Kurnool Showroom Location, Vision & Recruitment Hub',
    langToggle: 'తెలుగు / EN'
  },
  te: {
    promoTicker: '0% EMI వడ్డీ • ₹0 ప్రాసెసింగ్ ఫీజు • 10% వార్షిక సభ్యత్వ బోనస్',
    searchPlaceholder: 'స్మార్ట్ టీవీలు, ఫ్రిజ్‌లు, వాషింగ్ మెషీన్లు, ఏసీలను వెతకండి...',
    navAppliances: 'ఉపకరణాలు',
    navCalculators: '0% EMI & 10% బోనస్',
    navMembership: 'మెంబర్‌షిప్ కార్డ్',
    navStoreJobs: 'కర్నూల్ స్టోర్ & ఉద్యోగాలు',
    navCompare: 'పోల్చండి',
    navCart: 'కార్ట్',
    heroEyebrow: 'కర్నూల్‌లో మీ నమ్మకమైన హోమ్ అప్లయన్సెస్ భాగస్వామి',
    heroMega: '12 నెలలు = 12 మెగా బహుమతి అవకాశాలు',
    heroTitleStart: 'మీ ఇంటిని అప్‌గ్రేడ్ చేయండి —',
    heroTitleHighlight: '0% EMI వడ్డీ & 10% వార్షిక సభ్యత్వ బోనస్‌తో',
    ctaCatalog: 'అప్లయన్సెస్ కేటలాగ్ చూడండి',
    ctaCalc: '₹8,000 ఆదా & 10% బోనస్ లెక్కించండి',
    ctaJoin: 'హోమ్‌ప్లస్ క్లబ్‌లో చేరండి (₹2,000/నెల)',
    catalogEyebrow: 'అధీకృత మల్టీ-బ్రాండ్ షోరూమ్ కేటలాగ్',
    catalogTitle: 'హోమ్ అప్లయన్సెస్, ఎలక్ట్రానిక్స్ & హోమ్ కంఫర్ట్స్',
    calcEyebrow: 'పారదర్శక గణితం • అధికారిక బ్రోచర్ నుండి ధృవీకరించబడింది',
    calcTitle: 'హోమ్‌ప్లస్ 10% వార్షిక బోనస్ & జీరో-కాస్ట్ EMI క్యాలిక్యులేటర్',
    memberEyebrow: '4-దశల మెంబర్‌షిప్ ప్రక్రియ • ప్రైమ్ / VIP / స్టాండర్డ్ ప్లాన్లు',
    memberTitle: 'హోమ్‌ప్లస్ అప్లయన్సెస్ క్లబ్ మెంబర్‌షిప్ & డిజిటల్ పాస్‌బుక్',
    storeEyebrow: 'మా కర్నూల్ షోరూమ్‌ను సందర్శించండి • మా బృందంలో చేరండి',
    storeTitle: 'కర్నూల్ షోరూమ్ చిరునామా, లక్ష్యం & ఉద్యోగ అవకాశాలు',
    langToggle: 'EN / తెలుగు'
  }
} as const
