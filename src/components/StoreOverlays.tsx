import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  X,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  Phone,
  Scale,
  ClipboardList,
  Store,
  RotateCcw,
  Star,
  ArrowRight,
  ExternalLink
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { productsData, estimateOtherStoreSavings } from '../data/products'
import { OFFICIAL_CLUB_RULES } from '../data/storeContent'

function formatINR(n: number) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

export default function StoreOverlays() {
  const {
    storeInfo,
    updateStoreInfo,
    resetStoreInfo,
    cartProducts,
    cartTotal,
    cartOpen,
    setCartOpen,
    addToCart,
    removeFromCart,
    updateCartQty,
    clearCart,
    compareIds,
    compareOpen,
    setCompareOpen,
    toggleCompare,
    clearCompare,
    rulesOpen,
    setRulesOpen,
    editStoreOpen,
    setEditStoreOpen,
    activeProductSku,
    setActiveProductSku,
    toastMessage,
    showToast
  } = useStore()

  const [draftStore, setDraftStore] = useState(storeInfo)
  const [emiTenure, setEmiTenure] = useState<6 | 9 | 12>(12)
  const [orderSubmitted, setOrderSubmitted] = useState(false)

  useEffect(() => {
    setDraftStore(storeInfo)
  }, [storeInfo, editStoreOpen])

  const compareProducts = compareIds
    .map((id) => productsData.find((p) => p.sku === id))
    .filter(Boolean) as typeof productsData

  const activeProduct = activeProductSku
    ? productsData.find((p) => p.sku === activeProductSku) || null
    : null

  const cleanPhone = storeInfo.primaryPhone.replace(/[^\d]/g, '')
  const whatsappText = encodeURIComponent(
    `Namaste ${storeInfo.shortName}! I would like to enquire about my Showroom Order:\n` +
      cartProducts
        .map(
          (i, idx) =>
            `${idx + 1}. ${i.product.brand} ${i.product.name} (${i.product.model}) x${i.quantity} — ${formatINR(i.product.price * i.quantity)}`
        )
        .join('\n') +
      `\nTotal: ${formatINR(cartTotal)} (0% Member EMI: ${formatINR(Math.round(cartTotal / 12))}/mo × 12)`
  )

  return (
    <>
      {/* 1. Cart Slide-over Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-[80] flex justify-end bg-slate-950/60 backdrop-blur-xs">
          <div className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 bg-[#0B1221] text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                  <ShoppingCart className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold tracking-tight">Showroom Inquiry Cart</h3>
                  <p className="text-[11px] text-amber-300">0% Member EMI • ₹0 Processing Fee</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false)
                  setOrderSubmitted(false)
                }}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {orderSubmitted ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-3">
                  <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
                  <h4 className="text-base font-extrabold text-emerald-900">Showroom Order Inquiry Ready!</h4>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Visit our Kurnool showroom or send your list directly on WhatsApp for priority reservation with 0% Member EMI.
                  </p>
                  <div className="flex flex-col gap-2 pt-2">
                    <a
                      href={`https://wa.me/${cleanPhone}?text=${whatsappText}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      <span>Send Inquiry on WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderSubmitted(false)
                        setCartOpen(false)
                      }}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Continue Browsing
                    </button>
                  </div>
                </div>
              ) : cartProducts.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingCart className="h-10 w-10 text-slate-300 mx-auto" />
                  <p className="text-sm font-bold text-slate-700">Your showroom cart is empty</p>
                  <p className="text-xs text-slate-500">Add appliances to calculate combined 0% Member EMI & savings.</p>
                </div>
              ) : (
                cartProducts.map(({ product, quantity }) => (
                  <div
                    key={product.sku}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-20 w-20 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-amber-700">{product.brand} • {product.model}</span>
                          <h4 className="text-xs font-bold text-slate-900 line-clamp-2">{product.name}</h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.sku)}
                          className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                          title="Remove"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div>
                          <span className="text-sm font-extrabold text-slate-900">{formatINR(product.price * quantity)}</span>
                          <span className="block text-[10px] text-emerald-700 font-semibold">
                            0% EMI: {formatINR(Math.round((product.price * quantity) / 12))}/mo
                          </span>
                        </div>
                        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.sku, quantity - 1)}
                            className="p-1 text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-slate-900">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.sku, quantity + 1)}
                            className="p-1 text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartProducts.length > 0 && !orderSubmitted && (
              <div className="border-t border-slate-200 bg-slate-50 p-5 space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Showroom Order Total</span>
                    <span className="font-extrabold text-slate-900 text-sm">{formatINR(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>12-Mo 0% Member EMI</span>
                    <span>{formatINR(Math.round(cartTotal / 12))} / month</span>
                  </div>
                  <div className="flex justify-between text-amber-800 font-semibold">
                    <span>Est. Savings vs. Other Showrooms</span>
                    <span>~{formatINR(estimateOtherStoreSavings(cartTotal))}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setOrderSubmitted(true)}
                    className="col-span-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-3 text-xs font-extrabold text-white shadow-md hover:from-amber-400 hover:to-orange-500 transition cursor-pointer"
                  >
                    Reserve Order Inquiry (Kurnool Showroom)
                  </button>
                  <a
                    href={`tel:${storeInfo.primaryPhone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B1221] px-3 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Showroom</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      clearCart()
                      showToast('Cart cleared')
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Compare Modal */}
      {compareOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs">
          <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#0B1221] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Scale className="h-5 w-5 text-amber-400" />
                <div>
                  <h3 className="text-base font-extrabold">Side-by-Side Appliance Comparison</h3>
                  <p className="text-[11px] text-slate-300">Compare up to 3 appliances with HomePlus 0% Member EMI</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {compareProducts.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCompare}
                    className="rounded-lg border border-white/20 px-3 py-1.5 text-[11px] font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="overflow-auto p-6">
              {compareProducts.length === 0 ? (
                <div className="py-14 text-center space-y-2">
                  <p className="text-sm font-bold text-slate-800">No appliances selected to compare.</p>
                  <p className="text-xs text-slate-500">Click "⇄ Compare" on any appliance card to compare models side by side.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                    <thead>
                      <tr>
                        <th className="w-40 border-b border-slate-200 p-3 text-slate-500 uppercase tracking-wider font-bold">Feature</th>
                        {compareProducts.map((p) => (
                          <th key={p.sku} className="border-b border-slate-200 p-3 align-top">
                            <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-3 space-y-2">
                              <button
                                type="button"
                                onClick={() => toggleCompare(p.sku)}
                                className="absolute right-2 top-2 rounded-full bg-white p-1 text-slate-400 hover:text-rose-600 shadow-xs cursor-pointer"
                                title="Remove"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                              <img src={p.image} alt={p.name} className="h-28 w-full rounded-xl object-cover" />
                              <div>
                                <span className="text-[10px] font-bold uppercase text-amber-700">{p.brand} • {p.model}</span>
                                <h4 className="text-xs font-extrabold text-slate-900 line-clamp-2 mt-0.5">{p.name}</h4>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  addToCart(p.sku)
                                  setCompareOpen(false)
                                  setCartOpen(true)
                                }}
                                className="w-full rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 py-2 text-[11px] font-bold text-white cursor-pointer"
                              >
                                + Add to Order
                              </button>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-3 font-bold text-slate-600">Showroom Price</td>
                        {compareProducts.map((p) => (
                          <td key={p.sku} className="p-3">
                            <span className="text-base font-extrabold text-slate-900">{p.formattedPrice}</span>
                            <span className="ml-2 text-slate-400 line-through">{formatINR(p.mrp)}</span>
                            <span className="ml-2 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">{p.discountPercent}% OFF</span>
                          </td>
                        ))}
                      </tr>
                      <tr className="bg-amber-50/40">
                        <td className="p-3 font-bold text-amber-900">0% Member EMI (12m)</td>
                        {compareProducts.map((p) => (
                          <td key={p.sku} className="p-3 font-extrabold text-emerald-700">
                            {formatINR(p.monthlyEmi12)} / month
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-slate-600">Est. Savings vs Others</td>
                        {compareProducts.map((p) => (
                          <td key={p.sku} className="p-3 font-bold text-amber-700">
                            ~{formatINR(estimateOtherStoreSavings(p.price))} saved
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-slate-600">Energy / Tier Badge</td>
                        {compareProducts.map((p) => (
                          <td key={p.sku} className="p-3 font-semibold text-slate-800">{p.badge}</td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-slate-600">Warranty</td>
                        {compareProducts.map((p) => (
                          <td key={p.sku} className="p-3 text-slate-700">{p.warranty}</td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-slate-600">Key Highlights</td>
                        {compareProducts.map((p) => (
                          <td key={p.sku} className="p-3">
                            <ul className="space-y-1 text-slate-700">
                              {p.highlights.map((h, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Product EMI & Specs Quick Modal */}
      {activeProduct && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs">
          <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#0B1221] px-6 py-4 text-white">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  {activeProduct.brand} • Model {activeProduct.model}
                </span>
                <h3 className="text-base font-extrabold line-clamp-1">{activeProduct.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProductSku(null)}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <img src={activeProduct.image} alt={activeProduct.name} className="h-56 w-full object-cover" />
                  <span className="absolute left-3 top-3 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-extrabold text-white">
                    {activeProduct.discountPercent}% OFF
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-900 flex items-center gap-1 shadow-xs">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                    {activeProduct.rating} ({activeProduct.reviewsCount})
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-extrabold text-slate-900">{activeProduct.formattedPrice}</span>
                    <span className="text-sm text-slate-400 line-through">{formatINR(activeProduct.mrp)}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">{activeProduct.description}</p>
                  <div className="rounded-2xl border border-amber-200 bg-[#FEF9EC] p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-bold text-amber-900">
                      <span>HOMEPLUS 0% MEMBER EMI</span>
                      <span>₹0 Processing Fee</span>
                    </div>
                    <div className="flex gap-1.5">
                      {([6, 9, 12] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setEmiTenure(m)}
                          className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition cursor-pointer ${
                            emiTenure === m
                              ? 'bg-[#0B1221] text-white'
                              : 'bg-white text-slate-700 border border-amber-200 hover:bg-amber-100/60'
                          }`}
                        >
                          {m} Mo
                        </button>
                      ))}
                    </div>
                    <div className="flex items-baseline justify-between pt-1">
                      <span className="text-lg font-extrabold text-emerald-700">
                        {formatINR(Math.round(activeProduct.price / emiTenure))}/mo
                      </span>
                      <span className="text-[11px] font-bold text-amber-800">
                        Save ~{formatINR(estimateOtherStoreSavings(activeProduct.price))} vs others
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2.5">Key Specifications</h4>
                  <dl className="space-y-1.5 text-xs">
                    {Object.entries(activeProduct.specs).map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-3 border-b border-slate-200/70 pb-1 last:border-0">
                        <dt className="text-slate-500">{k}</dt>
                        <dd className="font-bold text-slate-900 text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2.5">Features &amp; Warranty</h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {activeProduct.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 rounded-lg bg-white px-3 py-2 text-[11px] font-semibold text-slate-700 border border-slate-200">
                    Warranty: {activeProduct.warranty}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(activeProduct.sku)
                    setActiveProductSku(null)
                    setCartOpen(true)
                  }}
                  className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-3 text-xs font-extrabold text-white shadow-md hover:from-amber-400 hover:to-orange-500 cursor-pointer"
                >
                  + Add to Showroom Order
                </button>
                <Link
                  to={`/products/${activeProduct.sku}`}
                  onClick={() => setActiveProductSku(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-slate-800 hover:bg-slate-50"
                >
                  <span>Full Product Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Official 15 Rules & T&C Modal */}
      {rulesOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs">
          <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#0B1221] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ClipboardList className="h-5 w-5 text-amber-400" />
                <div>
                  <h3 className="text-base font-extrabold">15 Official HomePlus Club Rules &amp; T&amp;C</h3>
                  <p className="text-[11px] text-amber-300">{storeInfo.shortName} • {storeInfo.cityBadge}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRulesOpen(false)}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-y-auto p-6 space-y-2.5">
              {OFFICIAL_CLUB_RULES.map((rule, idx) => (
                <div key={idx} className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-extrabold text-amber-800 border border-amber-200">
                    {idx + 1}
                  </span>
                  <span>{rule}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-6 py-3 flex justify-end">
              <button
                type="button"
                onClick={() => setRulesOpen(false)}
                className="rounded-xl bg-[#0B1221] px-5 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                Close Rules
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Edit Store Info Modal */}
      {editStoreOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#0B1221] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Store className="h-5 w-5 text-amber-400" />
                <div>
                  <h3 className="text-base font-extrabold">Edit Store Information</h3>
                  <p className="text-[11px] text-slate-300">Changes save locally in your browser</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditStoreOpen(false)}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                updateStoreInfo(draftStore)
                setEditStoreOpen(false)
              }}
              className="overflow-y-auto p-6 space-y-3 text-xs"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1 sm:col-span-2">
                  <span className="font-bold text-slate-700">Showroom Display Name</span>
                  <input
                    value={draftStore.shortName}
                    onChange={(e) => setDraftStore({ ...draftStore, shortName: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-amber-500"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">Primary Phone</span>
                  <input
                    value={draftStore.primaryPhone}
                    onChange={(e) => setDraftStore({ ...draftStore, primaryPhone: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-amber-500"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">Email</span>
                  <input
                    value={draftStore.email}
                    onChange={(e) => setDraftStore({ ...draftStore, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-amber-500"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">CIN</span>
                  <input
                    value={draftStore.cin}
                    onChange={(e) => setDraftStore({ ...draftStore, cin: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-amber-500"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">GSTIN</span>
                  <input
                    value={draftStore.gstin}
                    onChange={(e) => setDraftStore({ ...draftStore, gstin: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-amber-500"
                  />
                </label>
                <label className="space-y-1 sm:col-span-2">
                  <span className="font-bold text-slate-700">Showroom Address</span>
                  <textarea
                    rows={2}
                    value={draftStore.address}
                    onChange={(e) => setDraftStore({ ...draftStore, address: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-amber-500"
                  />
                </label>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    resetStoreInfo()
                    setEditStoreOpen(false)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Defaults</span>
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditStoreOpen(false)}
                    className="rounded-xl border border-slate-300 px-4 py-2 font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2 font-extrabold text-white shadow-sm cursor-pointer"
                  >
                    Save Store Info
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-[90] flex items-center gap-2 rounded-2xl bg-[#0B1221] px-4 py-3 text-xs font-bold text-white shadow-xl border border-amber-500/40">
          <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  )
}
