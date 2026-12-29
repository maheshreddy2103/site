import React, { useMemo, useState, useEffect } from 'react'
import {
  CheckCircle2,
  ArrowRight,
  Copy,
  Check,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ClipboardList,
  RotateCcw,
  Sparkles,
  Scale,
  ShoppingCart,
  Calculator,
  CreditCard,
  ShieldCheck,
  Gift,
  Briefcase,
  Printer,
  Calendar
} from 'lucide-react'
import {
  productsData,
  CATALOG_CATEGORIES,
  HOMEPLUS_BRANDS,
  estimateOtherStoreSavings
} from '../data/products'
import { CLUB_PLANS, COPY } from '../data/storeContent'
import { useStore } from '../context/StoreContext'

function formatINR(n: number) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

interface MemberForm {
  fullName: string
  fatherSpouse: string
  dob: string
  mobile: string
  planId: 'standard' | 'prime' | 'vip'
  locality: string
  execId: string
  memberId: string
}

const DEFAULT_MEMBER: MemberForm = {
  fullName: 'Rameshwar Reddy K',
  fatherSpouse: 'Srinivasulu Reddy',
  dob: '1992-06-15',
  mobile: '+91 98480 12345',
  planId: 'prime',
  locality: 'Guru Raghavendra Nagar, Kurnool',
  execId: 'SAP-KNL-014',
  memberId: 'SAP-2026-8841'
}

const LEDGER_MONTHS = [
  { num: 1, label: 'Nov 2026', due: '05 Nov 2026', rcpt: 'RCPT-KNL-1041', mode: 'HDFC Bank / Cash' },
  { num: 2, label: 'Dec 2026', due: '05 Dec 2026', rcpt: 'RCPT-KNL-1042', mode: 'UPI Scan & Pay' },
  { num: 3, label: 'Jan 2027', due: '05 Jan 2027', rcpt: 'RCPT-KNL-1043', mode: 'HDFC Bank / Cash' },
  { num: 4, label: 'Feb 2027', due: '05 Feb 2027', rcpt: 'RCPT-KNL-1044', mode: 'UPI Scan & Pay' },
  { num: 5, label: 'Mar 2027', due: '05 Mar 2027', rcpt: 'RCPT-KNL-1045', mode: 'HDFC Bank / Cash' },
  { num: 6, label: 'Apr 2027', due: '05 Apr 2027', rcpt: 'RCPT-KNL-1046', mode: 'UPI Scan & Pay' },
  { num: 7, label: 'May 2027', due: '05 May 2027', rcpt: 'RCPT-KNL-1047', mode: 'HDFC Bank / Cash' },
  { num: 8, label: 'Jun 2027', due: '05 Jun 2027', rcpt: 'RCPT-KNL-1048', mode: 'UPI Scan & Pay' },
  { num: 9, label: 'Jul 2027', due: '05 Jul 2027', rcpt: 'RCPT-KNL-1049', mode: 'HDFC Bank / Cash' },
  { num: 10, label: 'Aug 2027', due: '05 Aug 2027', rcpt: 'RCPT-KNL-1050', mode: 'UPI Scan & Pay' },
  { num: 11, label: 'Sep 2027', due: '05 Sep 2027', rcpt: 'RCPT-KNL-1051', mode: 'HDFC Bank / Cash' },
  { num: 12, label: 'Oct 2027', due: '05 Oct 2027', rcpt: 'RCPT-KNL-1052', mode: 'HDFC Bank / Cash' }
]

export default function Home() {
  const {
    language,
    storeInfo,
    searchQuery,
    setSearchQuery,
    addToCart,
    compareIds,
    toggleCompare,
    setActiveProductSku,
    setRulesOpen,
    showToast
  } = useStore()

  const t = COPY[language]

  // Catalog filters
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [selectedBrand, setSelectedBrand] = useState<string>('All')
  const [maxPrice, setMaxPrice] = useState<number>(125000)
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'discount'>('featured')
  const [showMemberEmi, setShowMemberEmi] = useState<boolean>(true)

  // Calculators
  const [monthlyClubAmount, setMonthlyClubAmount] = useState<number>(2000)
  const [simPrice, setSimPrice] = useState<number>(30000)

  // Membership card form + ledger
  const [memberForm, setMemberForm] = useState<MemberForm>(() => {
    try {
      const saved = localStorage.getItem('homeplus_member')
      if (saved) return { ...DEFAULT_MEMBER, ...JSON.parse(saved) }
    } catch {}
    return DEFAULT_MEMBER
  })
  const [activeMember, setActiveMember] = useState<MemberForm>(memberForm)
  const [paidMonths, setPaidMonths] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('homeplus_paid_months')
      if (saved) return JSON.parse(saved)
    } catch {}
    return [1, 2, 3]
  })
  const [bankCopied, setBankCopied] = useState(false)

  // Visit Pass & Job Application forms
  const [visitName, setVisitName] = useState('')
  const [visitMobile, setVisitMobile] = useState('')
  const [visitDate, setVisitDate] = useState('2026-11-20')
  const [visitPass, setVisitPass] = useState<{ code: string; name: string; mobile: string; date: string } | null>(null)

  const [jobName, setJobName] = useState('')
  const [jobMobile, setJobMobile] = useState('')
  const [jobRole, setJobRole] = useState('Sales Executive (Full-Time)')
  const [jobLocality, setJobLocality] = useState('')
  const [jobSubmitted, setJobSubmitted] = useState<{ name: string; role: string } | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem('homeplus_paid_months', JSON.stringify(paidMonths))
    } catch {}
  }, [paidMonths])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  // Filtered products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = productsData.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.catalogCategory === selectedCategory
      const matchBrand = selectedBrand === 'All' || p.brand === selectedBrand
      const matchPrice = p.price <= maxPrice
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.catalogCategory.toLowerCase().includes(q)
      return matchCat && matchBrand && matchPrice && matchSearch
    })
    return [...list].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      if (sortBy === 'discount') return b.discountPercent - a.discountPercent
      return 0
    })
  }, [selectedCategory, selectedBrand, maxPrice, sortBy, searchQuery])

  const resetCatalogFilters = () => {
    setSelectedCategory('All')
    setSelectedBrand('All')
    setMaxPrice(125000)
    setSortBy('featured')
    setSearchQuery('')
  }

  // Calculator math
  const totalClubPaid = monthlyClubAmount * 12
  const clubBonus = Math.round(totalClubPaid * 0.1)
  const clubWallet = totalClubPaid + clubBonus
  const unlockedAppliances = productsData.filter((p) => p.price <= clubWallet)

  // Simulator math: matches brochure exactly for ₹30,000 -> +₹3,000 fee + ₹5,000 interest = ₹38,000
  const simOtherFee = Math.round(simPrice * 0.1)
  const simOtherInterest = Math.round(simPrice * (5000 / 30000))
  const simOtherTotal = simPrice + simOtherFee + simOtherInterest
  const simSavings = simOtherTotal - simPrice
  const simMonthlyEmi = Math.round(simPrice / 12)

  // Active plan
  const currentPlan = CLUB_PLANS.find((pl) => pl.id === activeMember.planId) || CLUB_PLANS[1]
  const amountPaidSoFar = paidMonths.length * currentPlan.monthly

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault()
    setActiveMember(memberForm)
    try {
      localStorage.setItem('homeplus_member', JSON.stringify(memberForm))
    } catch {}
    showToast(`Digital Membership Card updated for ${memberForm.fullName}!`)
  }

  const toggleMonthPaid = (monthNum: number) => {
    setPaidMonths((prev) =>
      prev.includes(monthNum)
        ? prev.filter((m) => m !== monthNum)
        : [...prev, monthNum].sort((a, b) => a - b)
    )
  }

  const copyBankDetails = async () => {
    const text = `Bank: ${storeInfo.bankName}\nBranch: ${storeInfo.bankBranch}\nA/C Holder: ${storeInfo.bankAccountHolder}\nA/C Number: ${storeInfo.bankAccountNumber}\nIFSC: ${storeInfo.bankIfsc}`
    try {
      await navigator.clipboard.writeText(text)
    } catch {}
    setBankCopied(true)
    showToast('Official HDFC Bank details copied!')
    setTimeout(() => setBankCopied(false), 2200)
  }

  const handleVisitPass = (e: React.FormEvent) => {
    e.preventDefault()
    const code = `HP-KNL-${Math.floor(1000 + Math.random() * 9000)}`
    setVisitPass({ code, name: visitName, mobile: visitMobile, date: visitDate })
    showToast(`Priority Showroom Visit Pass ${code} generated!`)
  }

  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setJobSubmitted({ name: jobName, role: jobRole })
    setJobName('')
    setJobMobile('')
    setJobLocality('')
    showToast('Application submitted for Kurnool team!')
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900">
      {/* ================================================================
          SECTION 1: HERO & OFFICIAL BROCHURE COMPARISON
      ================================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1221] via-[#101A30] to-[#0B1221] text-white border-b border-amber-500/20">
        {/* Subtle radial amber accents */}
        <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-10 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                <span>★ {t.heroEyebrow}</span>
                <span className="text-amber-500/60">•</span>
                <span className="text-white">{t.heroMega}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.1] tracking-tight text-white">
                {t.heroTitleStart}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">
                  {t.heroTitleHighlight}
                </span>
              </h1>

              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
                Experience transparent, stress-free shopping at{' '}
                <strong className="text-white">Shree Anjiniputra HomePlus Appliances Club</strong>{' '}
                (Guru Raghavendra Nagar, SAP Camp-KNL, Kurnool). Shop top brands—LG, Samsung, Sony,
                Bosch, Haier, Whirlpool, Daikin &amp; Godrej—with{' '}
                <strong className="text-amber-300">₹0 Processing Fees</strong> and{' '}
                <strong className="text-amber-300">No CIBIL or Salary Slip Required</strong> for club members.
              </p>

              {/* 4 Stat Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { val: '₹0 Fee', sub: 'Zero Processing & Zero EMI Interest' },
                  { val: '+10% Bonus', sub: 'Yearly Interest Added to Your Wallet' },
                  { val: 'No CIBIL', sub: 'No Salary Slip or Job Proof Needed' },
                  { val: 'Save ₹8,000+', sub: 'On a ₹30,000 Fridge vs Other Stores' }
                ].map((stat) => (
                  <div
                    key={stat.val}
                    className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm"
                  >
                    <div className="text-lg font-extrabold text-amber-400">{stat.val}</div>
                    <div className="mt-0.5 text-[11px] leading-snug text-slate-300">{stat.sub}</div>
                  </div>
                ))}
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => scrollTo('appliances')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-amber-500/25 hover:from-amber-400 hover:to-orange-500 transition cursor-pointer whitespace-nowrap"
                >
                  <span>{t.ctaCatalog}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('calculators')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition cursor-pointer whitespace-nowrap"
                >
                  <Calculator className="h-3.5 w-3.5 text-amber-300" />
                  <span>{t.ctaCalc}</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('membership')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-500/10 px-3.5 py-2.5 text-xs font-bold text-amber-300 hover:bg-amber-500/20 transition cursor-pointer whitespace-nowrap"
                >
                  <CreditCard className="h-3.5 w-3.5" />
                  <span>{t.ctaJoin}</span>
                </button>
              </div>
            </div>

            {/* Right: Official Brochure Comparison Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-amber-400/30 bg-white p-5 sm:p-6 text-slate-900 shadow-2xl">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-amber-700">
                      OFFICIAL BROCHURE COMPARISON
                    </span>
                    <h2 className="mt-0.5 text-lg sm:text-xl font-extrabold text-slate-900">
                      ₹30,000 Refrigerator Purchase
                    </h2>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-100 border border-emerald-200 px-3 py-1 text-xs font-extrabold text-emerald-800">
                    You Save ₹8,000
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {/* Other Showrooms */}
                  <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 space-y-2">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-rose-700">
                      OTHER SHOWROOMS
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">MRP Price:</span>
                      <span className="font-bold">₹30,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Processing Fee:</span>
                      <span className="font-bold text-rose-700">+₹3,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">18% EMI Interest:</span>
                      <span className="font-bold text-rose-700">+₹5,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">CIBIL &amp; Salary Slip:</span>
                      <span className="font-bold text-rose-700">Mandatory</span>
                    </div>
                    <div className="border-t border-rose-200 pt-2 flex justify-between text-sm font-extrabold text-rose-800">
                      <span>Total Paid:</span>
                      <span>₹38,000</span>
                    </div>
                  </div>

                  {/* Our Showroom */}
                  <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50/70 p-3.5 space-y-2">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                      OUR SHOWROOM (MEMBER)
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-700">Product Price:</span>
                      <span className="font-bold">₹30,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-700">Processing Fee:</span>
                      <span className="font-bold text-emerald-700">₹0</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-700">Interest on EMI:</span>
                      <span className="font-bold text-emerald-700">₹0 (0%)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-700">CIBIL / Salary Slip:</span>
                      <span className="font-bold text-emerald-700">Not Required</span>
                    </div>
                    <div className="border-t border-emerald-300 pt-2 flex justify-between text-sm font-extrabold text-emerald-800">
                      <span>Total Paid:</span>
                      <span>₹30,000</span>
                    </div>
                  </div>
                </div>

                {/* 10% Yearly Membership Highlight */}
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-[#FEF9EC] p-3.5">
                  <div className="text-xs leading-snug text-slate-800">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-800">
                      10% Yearly Membership Interest Benefit:
                    </span>
                    Pay ₹2,000 × 12 months (₹24,000) → Get{' '}
                    <strong className="text-amber-900 font-extrabold">₹26,400</strong> for appliance shopping!
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollTo('membership')}
                    className="shrink-0 rounded-xl bg-[#0B1221] px-4 py-2 text-xs font-extrabold text-white hover:bg-slate-800 transition cursor-pointer"
                  >
                    Get Card
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: AUTHORIZED MULTI-BRAND SHOWROOM CATALOG (16 PRODUCTS)
      ================================================================ */}
      <section id="appliances" className="scroll-mt-40 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-700">
              {t.catalogEyebrow}
            </span>
            <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              {t.catalogTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Compare verified showroom prices, toggle HomePlus 0% Member EMI, or add items to your inquiry order.
            </p>
          </div>

          <label className="inline-flex items-center gap-2.5 rounded-xl border border-amber-200 bg-[#FEF9EC] px-4 py-2.5 text-xs font-bold text-amber-950 cursor-pointer select-none shadow-xs">
            <input
              type="checkbox"
              checked={showMemberEmi}
              onChange={(e) => setShowMemberEmi(e.target.checked)}
              className="h-4 w-4 rounded accent-amber-600 cursor-pointer"
            />
            <span>Show HomePlus Member 0% EMI &amp; Savings vs. Other Stores</span>
          </label>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {CATALOG_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'All'
                ? productsData.length
                : productsData.filter((p) => p.catalogCategory === cat.id).length
            const active = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#0B1221] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                    active ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Filter Controls Card */}
        <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs md:grid-cols-12 md:items-center">
          <div className="md:col-span-3 space-y-1">
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
              FILTER BY BRAND
            </label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="All">All Authorized Brands ({HOMEPLUS_BRANDS.length})</option>
              {HOMEPLUS_BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4 space-y-1">
            <div className="flex justify-between text-[10px] font-extrabold uppercase tracking-wider">
              <span className="text-slate-500">MAX PRICE BUDGET</span>
              <span className="text-amber-700">UP TO {formatINR(maxPrice)}</span>
            </div>
            <input
              type="range"
              min={5000}
              max={125000}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 rounded-lg bg-slate-200 accent-amber-500 cursor-pointer"
            />
          </div>

          <div className="md:col-span-3 space-y-1">
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
              SORT APPLIANCES BY
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="featured">Featured Showroom Bestsellers</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="discount">Highest Discount %</option>
            </select>
          </div>

          <div className="md:col-span-2 flex md:flex-col items-center md:items-end justify-between gap-1 text-xs">
            <span className="font-bold text-slate-600">
              Showing <strong className="text-slate-900">{filteredProducts.length}</strong> of {productsData.length}
            </span>
            <button
              type="button"
              onClick={resetCatalogFilters}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset Filters</span>
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-14 text-center space-y-3">
            <p className="text-sm font-bold text-slate-800">No appliances matched your filters.</p>
            <button
              type="button"
              onClick={resetCatalogFilters}
              className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              Show All 16 Appliances
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((p) => {
              const inCompare = compareIds.includes(p.sku)
              const estSavings = estimateOtherStoreSavings(p.price)
              return (
                <article
                  key={p.sku}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-amber-400 hover:shadow-lg transition-all duration-200"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                      <img
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-2.5 top-2.5 rounded-lg bg-[#0B1221]/90 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                        {p.brand}
                      </span>
                      <span className="absolute right-2.5 top-2.5 rounded-lg bg-rose-600 px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                        {p.discountPercent}% OFF
                      </span>
                      <span className="absolute bottom-2.5 left-2.5 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold text-slate-700 border border-slate-200/80">
                        {p.badge}
                      </span>
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="text-[10px] font-mono font-semibold text-slate-400">
                        Model: {p.model}
                      </div>
                      <h3 className="text-sm font-extrabold leading-snug text-slate-900 line-clamp-2 group-hover:text-amber-800 transition">
                        {p.name}
                      </h3>
                      <ul className="space-y-1 pt-1 text-[11px] text-slate-600">
                        {p.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-amber-600 font-bold">•</span>
                            <span className="line-clamp-1">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 bg-slate-50/70 p-4 space-y-2.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-slate-900">{p.formattedPrice}</span>
                      <span className="text-xs text-slate-400 line-through">{formatINR(p.mrp)}</span>
                    </div>

                    {showMemberEmi && (
                      <div className="rounded-xl border border-amber-200/80 bg-[#FEF9EC] px-2.5 py-2 text-[11px] leading-snug">
                        <div className="font-extrabold text-emerald-700">
                          0% Member EMI: {formatINR(p.monthlyEmi12)}/mo × 12
                        </div>
                        <div className="text-amber-900 font-medium">
                          Save ~{formatINR(estSavings)} in fees/interest vs other stores
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => addToCart(p.sku)}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-2 text-xs font-extrabold text-white shadow-xs hover:from-amber-400 hover:to-orange-500 transition cursor-pointer"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>+ Add to Showroom Order</span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => toggleCompare(p.sku)}
                        className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                          inCompare
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Scale className="h-3 w-3" />
                        <span>{inCompare ? '✓ In Compare' : '⇄ Compare'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveProductSku(p.sku)}
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-bold text-slate-800 hover:border-amber-400 hover:bg-amber-50 transition cursor-pointer"
                      >
                        EMI &amp; Specs
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* Furniture & Home Comforts Banner */}
        <div className="flex flex-col gap-4 rounded-3xl border border-amber-300/60 bg-gradient-to-r from-[#FEF9EC] via-amber-50 to-orange-50 p-6 sm:flex-row sm:items-center sm:justify-between shadow-xs">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
              <Gift className="h-4 w-4 text-amber-600" />
              <span>FURNITURE &amp; HOME COMFORTS DEPARTMENT • MONTHLY LOYALTY GIVEAWAYS</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Also Available in Our Showroom &amp; Monthly Member Prize Draws
            </h3>
            <p className="text-xs leading-relaxed text-slate-700">
              Per our official HomePlus Appliances Club catalog, members can also redeem their balance or win monthly prizes across:{' '}
              <strong>
                Sofa Sets, Dining Table Sets, Wall Drops &amp; Wardrobes, Double Beds, Cots, Mattresses, Dressing Tables, Study Tables, Chairs, Smartphones (5G), Kitchen Appliances &amp; Home Decor.
              </strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollTo('store-jobs')}
            className="shrink-0 rounded-xl bg-[#0B1221] px-5 py-3 text-xs font-extrabold text-white hover:bg-slate-800 transition cursor-pointer"
          >
            Enquire About Furniture &amp; Combos
          </button>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: INTERACTIVE CALCULATORS (10% BONUS & 0% EMI SIMULATOR)
      ================================================================ */}
      <section id="calculators" className="scroll-mt-40 bg-white border-y border-slate-200 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-700">
              {t.calcEyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              {t.calcTitle}
            </h2>
            <p className="text-sm text-slate-600">
              Test how much you earn with our 12-month membership wallet and how much you save compared to standard finance showrooms.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Benefit #1: 12-Month Membership Maturity Calculator */}
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-5 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                    BENEFIT #1 • 10% YEARLY INTEREST
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    12-Month Membership Maturity Calculator
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Pay monthly for 12 months and get 10% extra added to your appliance shopping wallet.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMonthlyClubAmount(2000)}
                  className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Reset
                </button>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    MONTHLY MEMBERSHIP PAYMENT
                  </span>
                  <span className="text-xl font-extrabold text-amber-700">
                    {formatINR(monthlyClubAmount)} / month
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={10000}
                  step={500}
                  value={monthlyClubAmount}
                  onChange={(e) => setMonthlyClubAmount(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 accent-amber-500 cursor-pointer"
                />
                <div className="flex flex-wrap gap-2">
                  {[
                    { val: 1000, label: '₹1,000/mo' },
                    { val: 2000, label: '₹2,000/mo (Brochure)' },
                    { val: 3000, label: '₹3,000/mo' },
                    { val: 5000, label: '₹5,000/mo' }
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setMonthlyClubAmount(preset.val)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                        monthlyClubAmount === preset.val
                          ? 'bg-[#0B1221] text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-amber-50'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <div className="text-[10px] font-bold uppercase text-slate-500">12 Months Paid</div>
                  <div className="mt-1 text-lg sm:text-xl font-extrabold text-slate-900">{formatINR(totalClubPaid)}</div>
                  <div className="text-[10px] text-slate-500">{formatINR(monthlyClubAmount)} × 12</div>
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5">
                  <div className="text-[10px] font-bold uppercase text-emerald-700">+10% Yearly Bonus</div>
                  <div className="mt-1 text-lg sm:text-xl font-extrabold text-emerald-700">+{formatINR(clubBonus)}</div>
                  <div className="text-[10px] text-emerald-700">Guaranteed Benefit</div>
                </div>
                <div className="rounded-2xl border border-amber-300 bg-[#FEF9EC] p-3.5">
                  <div className="text-[10px] font-bold uppercase text-amber-800">Total Purchase Wallet</div>
                  <div className="mt-1 text-lg sm:text-xl font-extrabold text-amber-900">{formatINR(clubWallet)}</div>
                  <div className="text-[10px] text-amber-800">100% Usable in Store</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="uppercase tracking-wider text-slate-500">
                    APPLIANCES YOU CAN BUY DIRECTLY:
                  </span>
                  <span className="text-emerald-700">
                    {unlockedAppliances.length} of {productsData.length} appliances unlocked
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                  {unlockedAppliances.length === 0 ? (
                    <span className="text-xs text-slate-500">Increase monthly savings to unlock appliances.</span>
                  ) : (
                    unlockedAppliances.map((item) => (
                      <button
                        key={item.sku}
                        type="button"
                        onClick={() => setActiveProductSku(item.sku)}
                        className="rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                      >
                        ✓ {item.brand} {item.model} ({item.formattedPrice})
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Benefit #2: Other Showrooms vs. Our Showroom Simulator */}
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-5 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                    BENEFIT #2 • 0% INTEREST &amp; ₹0 FEE
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Other Showrooms vs. Our Showroom Simulator
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Compare total out-of-pocket cost on any appliance purchase price.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSimPrice(30000)}
                  className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Reset
                </button>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    SELECT APPLIANCE PURCHASE PRICE (MRP)
                  </span>
                  <span className="text-xl font-extrabold text-slate-900">{formatINR(simPrice)}</span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={120000}
                  step={500}
                  value={simPrice}
                  onChange={(e) => setSimPrice(Number(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-200 accent-amber-500 cursor-pointer"
                />
                <div className="flex flex-wrap gap-2">
                  {[
                    { val: 18390, label: '₹18,390 (32" TV)' },
                    { val: 30000, label: '₹30,000 (Fridge)' },
                    { val: 39990, label: '₹39,990 (Split AC)' },
                    { val: 51990, label: '₹51,990 (43" 4K TV)' }
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setSimPrice(preset.val)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                        simPrice === preset.val
                          ? 'bg-[#0B1221] text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-amber-50'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 space-y-2">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-rose-700">
                    OTHER SHOWROOMS (NO CLUB)
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Product Price:</span>
                    <span className="font-bold">{formatINR(simPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Processing Fees (~10%):</span>
                    <span className="font-bold text-rose-700">+{formatINR(simOtherFee)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Interest on EMI (~18%):</span>
                    <span className="font-bold text-rose-700">+{formatINR(simOtherInterest)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">CIBIL / Salary Slips:</span>
                    <span className="font-bold text-rose-700">Required</span>
                  </div>
                  <div className="border-t border-rose-200 pt-2 flex justify-between text-sm font-extrabold text-rose-800">
                    <span>Total You Pay:</span>
                    <span>{formatINR(simOtherTotal)}</span>
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50/70 p-4 space-y-2">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                    OUR SHOWROOM (WITH MEMBERSHIP)
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Product Price:</span>
                    <span className="font-bold">{formatINR(simPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Processing Fees:</span>
                    <span className="font-bold text-emerald-700">₹0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Interest on EMI:</span>
                    <span className="font-bold text-emerald-700">₹0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">CIBIL / Salary Slips:</span>
                    <span className="font-bold text-emerald-700">Not Required</span>
                  </div>
                  <div className="border-t border-emerald-300 pt-2 flex justify-between text-sm font-extrabold text-emerald-800">
                    <span>Total You Pay:</span>
                    <span>{formatINR(simPrice)}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl bg-[#0B1221] px-5 py-4 text-white">
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                    YOUR DIRECT NET SAVINGS
                  </div>
                  <div className="text-base font-extrabold">
                    You Save {formatINR(simSavings)} (₹0 Extra Charges!)
                  </div>
                </div>
                <div className="sm:text-right">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">12-Month Member EMI</div>
                  <div className="text-lg font-extrabold text-emerald-400">{formatINR(simMonthlyEmi)} / mo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: MEMBERSHIP CARD GENERATOR, BANK DETAILS & PASSBOOK LEDGER
      ================================================================ */}
      <section id="membership" className="scroll-mt-40 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-700">
              {t.memberEyebrow}
            </span>
            <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              {t.memberTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Register online to generate your personalized HomePlus Membership ID Card, inspect the 12-month payment schedule, or pay via our official Kurnool HDFC Bank account.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRulesOpen(true)}
            className="shrink-0 inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-[#FEF9EC] px-4 py-2.5 text-xs font-extrabold text-amber-950 hover:bg-amber-100 transition cursor-pointer"
          >
            <ClipboardList className="h-4 w-4 text-amber-700" />
            <span>View All 15 Official Club Rules &amp; T&amp;C</span>
          </button>
        </div>

        {/* 4-Step Process */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { num: '1', title: 'Registration', desc: 'Join our membership with one ID per member and mandatory KYC verification.' },
            { num: '2', title: 'Membership Card', desc: 'Receive your personalized Prime, VIP, or Standard passbook card with member ID.' },
            { num: '3', title: 'Pay Monthly (12 Months)', desc: 'Pay on or before the due date via Cash, UPI, Card, or HDFC Bank Transfer & collect receipt.' },
            { num: '4', title: 'Choose Favourite Products', desc: 'Use 100% of your payments + 10% yearly bonus to buy appliances & enter 12 monthly draws!' }
          ].map((step) => (
            <div key={step.num} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-xs font-extrabold text-white">
                {step.num}
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">{step.title}</h3>
              <p className="text-xs leading-relaxed text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Form + Bank & Digital Card */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Registration Form */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900">Generate Your Membership Card</h3>
            <form onSubmit={handleSaveMember} className="space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="font-bold text-slate-700">Full Name *</span>
                <input
                  required
                  value={memberForm.fullName}
                  onChange={(e) => setMemberForm({ ...memberForm, fullName: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-slate-900 outline-none focus:bg-white focus:border-amber-500"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-bold text-slate-700">Father / Spouse Name</span>
                  <input
                    value={memberForm.fatherSpouse}
                    onChange={(e) => setMemberForm({ ...memberForm, fatherSpouse: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-slate-900 outline-none focus:bg-white focus:border-amber-500"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-bold text-slate-700">Date of Birth</span>
                  <input
                    type="date"
                    value={memberForm.dob}
                    onChange={(e) => setMemberForm({ ...memberForm, dob: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-slate-900 outline-none focus:bg-white focus:border-amber-500"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-bold text-slate-700">Mobile Number *</span>
                  <input
                    required
                    value={memberForm.mobile}
                    onChange={(e) => setMemberForm({ ...memberForm, mobile: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-slate-900 outline-none focus:bg-white focus:border-amber-500"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-bold text-slate-700">Membership Plan Tier</span>
                  <select
                    value={memberForm.planId}
                    onChange={(e) => setMemberForm({ ...memberForm, planId: e.target.value as any })}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 font-semibold text-slate-900 outline-none focus:bg-white focus:border-amber-500"
                  >
                    {CLUB_PLANS.map((pl) => (
                      <option key={pl.id} value={pl.id}>
                        {pl.name} ({formatINR(pl.monthly)} / mo)
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="font-bold text-slate-700">City / Locality (Kurnool)</span>
                <input
                  value={memberForm.locality}
                  onChange={(e) => setMemberForm({ ...memberForm, locality: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-slate-900 outline-none focus:bg-white focus:border-amber-500"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-bold text-slate-700">Sales Executive ID (Optional)</span>
                <input
                  value={memberForm.execId}
                  onChange={(e) => setMemberForm({ ...memberForm, execId: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-slate-900 outline-none focus:bg-white focus:border-amber-500"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-3 text-xs font-extrabold text-white shadow-md hover:from-amber-400 hover:to-orange-500 transition cursor-pointer"
              >
                Save &amp; Activate Digital Member Card
              </button>
            </form>
          </div>

          {/* Right: Bank Account Card + Digital ID Card Preview */}
          <div className="lg:col-span-7 space-y-5">
            {/* Official Bank Details */}
            <div className="rounded-3xl border border-amber-200 bg-[#FEF9EC] p-5 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
                  OFFICIAL COMPANY BANK ACCOUNT
                </span>
                <button
                  type="button"
                  onClick={copyBankDetails}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1221] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-slate-800 transition cursor-pointer"
                >
                  {bankCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{bankCopied ? 'Copied!' : 'Copy Account Info'}</span>
                </button>
              </div>
              <div className="grid gap-2 text-xs sm:grid-cols-2">
                <div><span className="text-slate-600">Bank Name:</span> <strong className="text-slate-900">{storeInfo.bankName}</strong></div>
                <div><span className="text-slate-600">Branch:</span> <strong className="text-slate-900">{storeInfo.bankBranch}</strong></div>
                <div className="sm:col-span-2"><span className="text-slate-600">A/C Holder:</span> <strong className="text-slate-900">{storeInfo.bankAccountHolder}</strong></div>
                <div><span className="text-slate-600">A/C Number:</span> <strong className="font-mono text-amber-900">{storeInfo.bankAccountNumber}</strong></div>
                <div><span className="text-slate-600">IFSC Code:</span> <strong className="font-mono text-amber-900">{storeInfo.bankIfsc}</strong></div>
              </div>
              <p className="text-[11px] text-amber-900/80 border-t border-amber-200/80 pt-2">
                Payment Modes Accepted: Cash, UPI Scan &amp; Pay, Card, or Direct Bank Transfer. Always collect a receipt for every payment.
              </p>
            </div>

            {/* Digital Membership Card */}
            <div className="overflow-hidden rounded-3xl border-2 border-amber-400/50 bg-gradient-to-br from-[#0B1221] via-[#131D33] to-[#0B1221] text-white shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/5 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 font-black text-white">
                    HA
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-widest text-amber-300 uppercase">
                      {storeInfo.shortName}
                    </div>
                    <h4 className="text-sm font-extrabold">APPLIANCES CLUB MEMBERSHIP CARD</h4>
                    <div className="text-[10px] font-mono text-slate-400">
                      CIN: {storeInfo.cin} • GSTIN: {storeInfo.gstin}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block rounded-full bg-amber-500 px-3 py-0.5 text-[10px] font-extrabold text-[#0B1221] uppercase">
                    {currentPlan.tierLabel}
                  </span>
                  <div className="mt-1 font-mono text-xs font-bold text-amber-300">
                    ID: {activeMember.memberId}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3 text-xs">
                <div>
                  <span className="text-[10px] uppercase text-slate-400 block">Member Full Name</span>
                  <span className="font-extrabold text-white text-sm">{activeMember.fullName}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-slate-400 block">Father / Spouse</span>
                  <span className="font-bold text-slate-100">{activeMember.fatherSpouse || '—'}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-slate-400 block">Mobile Number</span>
                  <span className="font-bold text-slate-100">{activeMember.mobile}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-slate-400 block">Monthly Installment</span>
                  <span className="font-extrabold text-amber-300">{formatINR(currentPlan.monthly)} / Month (12 Mos)</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-slate-400 block">Maturity Value (+10% Bonus)</span>
                  <span className="font-extrabold text-emerald-400">{formatINR(currentPlan.maturityValue)} Store Wallet</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-slate-400 block">Location &amp; Exec ID</span>
                  <span className="font-semibold text-slate-100">
                    {activeMember.locality} {activeMember.execId ? `(${activeMember.execId})` : ''}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/25 px-6 py-3 text-[10px] text-slate-300">
                <span>Registered Office: H.No. 76/106-A-5-3, Guru Raghavendra Nagar, SAP Camp-KNL, Kurnool - 518003</span>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-amber-300">Customer Care: 6304187944</span>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2 py-0.5 text-[10px] font-bold text-white hover:bg-white/10 cursor-pointer"
                  >
                    <Printer className="h-3 w-3" /> Print
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 12-Month Passbook Ledger */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h4 className="text-lg font-extrabold text-slate-900">Interactive 12-Month Passbook Ledger</h4>
              <p className="text-xs text-slate-600">
                Click any month's status button to simulate paying installments and watch your 10% bonus grow.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPaidMonths([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])}
                className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition cursor-pointer"
              >
                Simulate All 12 Paid
              </button>
              <button
                type="button"
                onClick={() => setPaidMonths([1, 2, 3])}
                className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                Reset to Month 3
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <span className="text-[11px] font-bold uppercase text-slate-500">Installments Paid</span>
              <div className="mt-1 text-2xl font-extrabold text-slate-900">{paidMonths.length} / 12 Months</div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-[#FEF9EC] p-4">
              <span className="text-[11px] font-bold uppercase text-amber-800">Amount Paid So Far</span>
              <div className="mt-1 text-2xl font-extrabold text-amber-900">{formatINR(amountPaidSoFar)}</div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <span className="text-[11px] font-bold uppercase text-emerald-800">Projected 12-Mo Wallet (+10%)</span>
              <div className="mt-1 text-2xl font-extrabold text-emerald-700">{formatINR(currentPlan.maturityValue)}</div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead className="bg-[#0B1221] text-[11px] uppercase tracking-wider text-slate-200">
                <tr>
                  <th className="px-4 py-3 font-bold">Month</th>
                  <th className="px-4 py-3 font-bold">Due Date</th>
                  <th className="px-4 py-3 font-bold">Installment</th>
                  <th className="px-4 py-3 font-bold">Receipt No.</th>
                  <th className="px-4 py-3 font-bold">Mode</th>
                  <th className="px-4 py-3 font-bold text-right">Status / Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {LEDGER_MONTHS.map((m) => {
                  const isPaid = paidMonths.includes(m.num)
                  return (
                    <tr key={m.num} className={isPaid ? 'bg-emerald-50/40' : 'bg-white hover:bg-slate-50'}>
                      <td className="px-4 py-2.5 font-bold text-slate-900">#{m.num} ({m.label})</td>
                      <td className="px-4 py-2.5 text-slate-600">{m.due}</td>
                      <td className="px-4 py-2.5 font-extrabold text-slate-900">{formatINR(currentPlan.monthly)}</td>
                      <td className="px-4 py-2.5 font-mono text-slate-600">{isPaid ? m.rcpt : '—'}</td>
                      <td className="px-4 py-2.5 text-slate-600">{isPaid ? m.mode : 'Pending'}</td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => toggleMonthPaid(m.num)}
                          className={`rounded-lg px-3 py-1 text-[11px] font-bold transition cursor-pointer ${
                            isPaid
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200'
                              : 'bg-amber-500 text-white hover:bg-amber-600'
                          }`}
                        >
                          {isPaid ? '✓ Paid' : 'Mark Paid'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: KURNOOL SHOWROOM LOCATION, VISION & RECRUITMENT HUB
          (Matches screenshot media_0.png closely!)
      ================================================================ */}
      <section id="store-jobs" className="scroll-mt-40 bg-white border-t border-slate-200 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-700">
              {t.storeEyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              {t.storeTitle}
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* Left White Showroom Card */}
            <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-5">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                    REGISTERED OFFICE &amp; SHOWROOM
                  </span>
                  <h3 className="mt-1 text-base sm:text-lg font-extrabold leading-snug text-slate-900">
                    {storeInfo.legalName}
                  </h3>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-100 border border-emerald-200 px-3 py-1 text-[11px] font-extrabold text-emerald-800">
                  Open Daily
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">OUR VISION</div>
                  <p className="leading-relaxed text-slate-700">
                    To bring the joy of modern home appliances to every home with trust, affordable EMIs and an exceptional customer experience.{' '}
                    <strong className="text-slate-900">Modern Appliances • Stronger Families • Brighter Tomorrows.</strong>
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">OUR MISSION</div>
                  <p className="leading-relaxed text-slate-700">
                    To make home appliance buying simple and stress-free through transparent pricing, easy EMI options and member-focused benefits, while building long-term trust with every customer.
                  </p>
                </div>
              </div>

              {/* Contact List */}
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-slate-900">Showroom &amp; Registered Office Address:</div>
                    <div className="text-slate-600">{storeInfo.address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-slate-900">Direct Helpline &amp; Membership Numbers:</div>
                    <div className="flex flex-wrap gap-x-1.5 text-slate-600">
                      <a href={`tel:${storeInfo.primaryPhone.replace(/\s+/g, '')}`} className="font-extrabold text-amber-700 hover:underline">
                        {storeInfo.primaryPhone}
                      </a>
                      <span>(Primary)</span>
                      {storeInfo.secondaryPhones.map((ph) => (
                        <React.Fragment key={ph}>
                          <span>•</span>
                          <a href={`tel:+91${ph.replace(/\s+/g, '')}`} className="hover:text-amber-700 hover:underline">
                            {ph}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-slate-900">Email &amp; Online Storefront:</div>
                    <div className="flex flex-wrap items-center gap-x-2">
                      <a href={`mailto:${storeInfo.email}`} className="font-bold text-amber-700 hover:underline">
                        {storeInfo.email}
                      </a>
                      <span className="text-slate-400">•</span>
                      <a
                        href={storeInfo.vyaparifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-amber-700 hover:underline"
                      >
                        <span>Open SmartHub × Vyaparify Digital Store</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Priority Showroom Visit Pass Box */}
              <div className="rounded-2xl border border-amber-200 bg-[#FEF9EC] p-5 space-y-3">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
                  <Calendar className="h-3.5 w-3.5 text-amber-700" />
                  <span>BOOK A PRIORITY KURNOOL SHOWROOM VISIT / PRODUCT DEMO</span>
                </div>

                {visitPass ? (
                  <div className="rounded-xl border border-emerald-300 bg-white p-4 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-emerald-700">✓ Priority Visit Pass Generated</span>
                      <span className="font-mono font-extrabold text-[#0B1221]">{visitPass.code}</span>
                    </div>
                    <p className="text-slate-700">
                      Guest: <strong>{visitPass.name}</strong> ({visitPass.mobile}) • Date: <strong>{visitPass.date}</strong>
                    </p>
                    <button
                      type="button"
                      onClick={() => setVisitPass(null)}
                      className="text-[11px] font-bold text-amber-700 underline cursor-pointer"
                    >
                      Book Another Visit
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleVisitPass} className="space-y-3">
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      <input
                        required
                        placeholder="Your Name *"
                        value={visitName}
                        onChange={(e) => setVisitName(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-900 placeholder-slate-400 outline-none focus:border-amber-500"
                      />
                      <input
                        required
                        placeholder="Mobile Number *"
                        value={visitMobile}
                        onChange={(e) => setVisitMobile(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-900 placeholder-slate-400 outline-none focus:border-amber-500"
                      />
                      <input
                        type="date"
                        required
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-900 outline-none focus:border-amber-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#0B1221] px-4 py-3 text-xs font-extrabold text-white shadow-sm hover:bg-slate-800 transition cursor-pointer"
                    >
                      Generate Priority Showroom Visit Pass
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Dark Navy Recruitment Card */}
            <div className="lg:col-span-6 rounded-3xl bg-[#0B1221] p-6 sm:p-7 text-white shadow-2xl space-y-5 border border-white/10">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>WE ARE HIRING IN KURNOOL &amp; SURROUNDING AREAS!</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  Join Our Showroom &amp; Club Marketing Team
                </h3>
                <p className="text-xs text-slate-300">
                  Full-Time &amp; Part-Time openings with attractive monthly salary and benefits.
                </p>
              </div>

              {/* Roles */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1.5">
                  <div className="text-sm font-extrabold text-white">1. Sales Executive</div>
                  <p className="text-[11px] leading-relaxed text-slate-300">
                    Guide showroom visitors, explain HomePlus 0% EMI &amp; 10% yearly bonus benefits, and manage member registrations.
                  </p>
                  <div className="text-[10px] font-bold text-amber-300">Full-Time &amp; Part-Time • Kurnool</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1.5">
                  <div className="text-sm font-extrabold text-white">2. Field Worker / Marketing Executive</div>
                  <p className="text-[11px] leading-relaxed text-slate-300">
                    Promote HomePlus Appliances Club memberships across Kurnool &amp; surrounding mandals and assist member onboarding.
                  </p>
                  <div className="text-[10px] font-bold text-amber-300">Full-Time &amp; Part-Time • Kurnool District</div>
                </div>
              </div>

              {/* 4 Amber-bordered Benefit Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                {[
                  { title: 'Fixed Salary', sub: 'Monthly Payout' },
                  { title: 'Petrol Allowance', sub: 'Daily Field Support' },
                  { title: 'High Incentives', sub: 'Per Member Enrolled' },
                  { title: 'PF Facility', sub: 'Long-Term Security' }
                ].map((b) => (
                  <div
                    key={b.title}
                    className="rounded-xl border border-amber-500/35 bg-amber-500/5 px-2.5 py-3"
                  >
                    <div className="text-xs font-extrabold text-amber-400">{b.title}</div>
                    <div className="mt-0.5 text-[10px] text-slate-300">{b.sub}</div>
                  </div>
                ))}
              </div>

              {/* Quick Online Job Application Form */}
              <div className="space-y-3 pt-1">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                  QUICK ONLINE JOB APPLICATION
                </div>

                {jobSubmitted ? (
                  <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs space-y-1.5">
                    <div className="flex items-center gap-2 font-extrabold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Application Received!</span>
                    </div>
                    <p className="text-slate-200">
                      Thank you, <strong>{jobSubmitted.name}</strong>! Our Kurnool HR desk will contact you regarding the{' '}
                      <strong>{jobSubmitted.role}</strong> role.
                    </p>
                    <button
                      type="button"
                      onClick={() => setJobSubmitted(null)}
                      className="text-[11px] font-bold text-amber-300 underline cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleJobSubmit} className="space-y-3 text-xs">
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <input
                        required
                        placeholder="Full Name *"
                        value={jobName}
                        onChange={(e) => setJobName(e.target.value)}
                        className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-white placeholder-slate-400 outline-none focus:border-amber-400"
                      />
                      <input
                        required
                        placeholder="Mobile / WhatsApp Number *"
                        value={jobMobile}
                        onChange={(e) => setJobMobile(e.target.value)}
                        className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-white placeholder-slate-400 outline-none focus:border-amber-400"
                      />
                      <select
                        value={jobRole}
                        onChange={(e) => setJobRole(e.target.value)}
                        className="rounded-xl border border-white/15 bg-[#131D33] px-3.5 py-2.5 text-white outline-none focus:border-amber-400"
                      >
                        <option value="Sales Executive (Full-Time)">Sales Executive (Full-Time)</option>
                        <option value="Sales Executive (Part-Time)">Sales Executive (Part-Time)</option>
                        <option value="Field Worker (Full-Time)">Field Worker (Full-Time)</option>
                        <option value="Field Worker (Part-Time)">Field Worker (Part-Time)</option>
                      </select>
                      <input
                        required
                        placeholder="Your Locality in Kurnool *"
                        value={jobLocality}
                        onChange={(e) => setJobLocality(e.target.value)}
                        className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-white placeholder-slate-400 outline-none focus:border-amber-400"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-amber-500/20 hover:from-amber-400 hover:to-orange-500 transition cursor-pointer"
                    >
                      Submit Application for Kurnool Team
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
