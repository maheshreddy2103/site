import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Scale, RotateCcw, Search, Sparkles } from 'lucide-react'
import {
  productsData,
  CATALOG_CATEGORIES,
  HOMEPLUS_BRANDS,
  estimateOtherStoreSavings
} from '../data/products'
import { useStore } from '../context/StoreContext'

function formatINR(n: number) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

export default function Products() {
  const { addToCart, compareIds, toggleCompare, setActiveProductSku } = useStore()
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [selectedBrand, setSelectedBrand] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [maxPrice, setMaxPrice] = useState(125000)
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'discount'>('featured')
  const [showMemberEmi, setShowMemberEmi] = useState(true)

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return [...productsData]
      .filter((p) => {
        const matchCat =
          selectedCategory === 'All' ||
          p.catalogCategory === selectedCategory ||
          p.category === selectedCategory
        const matchBrand = selectedBrand === 'All' || p.brand === selectedBrand
        const matchPrice = p.price <= maxPrice
        const matchSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q)
        return matchCat && matchBrand && matchPrice && matchSearch
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price
        if (sortBy === 'price-high') return b.price - a.price
        if (sortBy === 'discount') return b.discountPercent - a.discountPercent
        return 0
      })
  }, [selectedCategory, selectedBrand, maxPrice, searchQuery, sortBy])

  const resetFilters = () => {
    setSelectedCategory('All')
    setSelectedBrand('All')
    setSearchQuery('')
    setMaxPrice(125000)
    setSortBy('featured')
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-12 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-[#FEF9EC] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-800 mb-2">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              <span>Authorized Multi-Brand Showroom Catalog</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Home Appliances, Electronics &amp; Home Comforts
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Every item qualifies for HomePlus 0% Member EMI, ₹0 Processing Fee, and No CIBIL requirement.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-[#FEF9EC] px-4 py-2.5 text-xs font-bold text-amber-950 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showMemberEmi}
              onChange={(e) => setShowMemberEmi(e.target.checked)}
              className="h-4 w-4 accent-amber-600"
            />
            <span>Show 0% Member EMI &amp; Savings</span>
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
                    ? 'bg-[#0B1221] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${active ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Filters */}
        <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs md:grid-cols-12 md:items-center">
          <div className="md:col-span-3 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search model or brand..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs outline-none focus:border-amber-500"
            />
          </div>
          <div className="md:col-span-2">
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-amber-500"
            >
              <option value="All">All Brands</option>
              {HOMEPLUS_BRANDS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-1">
              <span>MAX PRICE</span>
              <span className="text-amber-700">{formatINR(maxPrice)}</span>
            </div>
            <input
              type="range"
              min={5000}
              max={125000}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 accent-amber-500"
            />
          </div>
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-amber-500"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="discount">Highest Discount %</option>
            </select>
          </div>
          <div className="md:col-span-2 flex items-center justify-end gap-2">
            <span className="text-xs font-bold text-slate-600">{filteredProducts.length}/{productsData.length}</span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((p) => {
            const inCompare = compareIds.includes(p.sku)
            return (
              <article
                key={p.sku}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-amber-400 hover:shadow-lg transition"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                    <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute left-2.5 top-2.5 rounded-lg bg-[#0B1221]/90 px-2 py-0.5 text-[10px] font-extrabold uppercase text-white">{p.brand}</span>
                    <span className="absolute right-2.5 top-2.5 rounded-lg bg-rose-600 px-2 py-0.5 text-[10px] font-extrabold text-white">{p.discountPercent}% OFF</span>
                    <span className="absolute bottom-2.5 left-2.5 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold text-slate-700">{p.badge}</span>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="text-[10px] font-mono text-slate-400">Model: {p.model}</div>
                    <Link to={`/products/${p.sku}`} className="block text-sm font-extrabold text-slate-900 line-clamp-2 hover:text-amber-700">
                      {p.name}
                    </Link>
                    <ul className="space-y-1 text-[11px] text-slate-600">
                      {p.highlights.map((h, i) => (
                        <li key={i} className="truncate">• {h}</li>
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
                    <div className="rounded-xl border border-amber-200/80 bg-[#FEF9EC] px-2.5 py-2 text-[11px]">
                      <div className="font-extrabold text-emerald-700">0% Member EMI: {formatINR(p.monthlyEmi12)}/mo × 12</div>
                      <div className="text-amber-900">Save ~{formatINR(estimateOtherStoreSavings(p.price))} vs other stores</div>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => addToCart(p.sku)}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-2 text-xs font-extrabold text-white hover:from-amber-400 hover:to-orange-500 cursor-pointer"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    <span>+ Add to Showroom Order</span>
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => toggleCompare(p.sku)}
                      className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold cursor-pointer ${
                        inCompare ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Scale className="h-3 w-3" />
                      <span>{inCompare ? '✓ In Compare' : '⇄ Compare'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveProductSku(p.sku)}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-bold text-slate-800 hover:border-amber-400 hover:bg-amber-50 cursor-pointer"
                    >
                      EMI &amp; Specs
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export { productsData } from '../data/products'
