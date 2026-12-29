import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Search,
  ShoppingCart,
  BarChart3,
  Phone,
  Pencil,
  Globe,
  Menu,
  X,
  User as UserIcon,
  LogIn
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useStore } from '../context/StoreContext'
import { COPY } from '../data/storeContent'
import LogoutButton from './LogoutButton'

export default function Navbar() {
  const { user } = useAuth()
  const {
    language,
    toggleLanguage,
    storeInfo,
    searchQuery,
    setSearchQuery,
    cartCount,
    compareIds,
    setCartOpen,
    setCompareOpen,
    setEditStoreOpen
  } = useStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const t = COPY[language]

  const userRole = user?.role
  const portalPath =
    userRole === 'Customer'
      ? '/customer/dashboard'
      : userRole === 'Admin' || userRole === 'CEO'
      ? '/admin/dashboard'
      : userRole === 'Manager'
      ? '/manager/dashboard'
      : userRole === 'Finance Manager' || userRole === 'Finance'
      ? '/finance/dashboard'
      : userRole === 'Sales Manager' || userRole === 'Sales'
      ? '/sales/dashboard'
      : userRole
      ? '/employee/dashboard'
      : null

  const goToSection = (sectionId: string) => {
    setMobileMenuOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    goToSection('appliances')
  }

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Top Announcement & Utility Bar */}
      <div className="bg-[#0B2B2E] text-slate-200 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <span className="font-bold text-amber-300">{t.promoTicker}</span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline font-mono text-[10px] text-teal-100/75">
              CIN: {storeInfo.cin} • GSTIN: {storeInfo.gstin}
            </span>
          </div>
          <div className="flex items-center gap-2.5 ml-auto">
            <a
              href={`tel:${storeInfo.primaryPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1 font-bold text-teal-200 hover:text-white transition"
            >
              <Phone className="h-3 w-3" />
              <span>{storeInfo.primaryPhone}</span>
            </a>
            <span className="text-white/30">|</span>
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-semibold text-white hover:bg-white/20 transition cursor-pointer"
            >
              <Globe className="h-3 w-3 text-amber-300" />
              <span>{t.langToggle}</span>
            </button>
            <button
              type="button"
              onClick={() => setEditStoreOpen(true)}
              className="hidden sm:inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-semibold text-slate-100 hover:bg-white/20 hover:text-white transition cursor-pointer"
            >
              <Pencil className="h-3 w-3 text-amber-300" />
              <span>Edit Store Info</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main White Showroom Header */}
      <header className="w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Row: Brand + Search */}
          <div className="flex items-center justify-between gap-4 py-3">
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 via-teal-700 to-[#0B2B2E] text-amber-300 shadow-md shadow-teal-700/20 font-black text-base tracking-tight border border-amber-300/30">
                HA
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-black tracking-tight text-[#0F292E] group-hover:text-teal-700 transition">
                    {storeInfo.shortName}
                  </span>
                  <span className="hidden sm:inline-block rounded-md bg-teal-50 border border-teal-200 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-teal-800">
                    {storeInfo.cityBadge}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium leading-tight">
                  {storeInfo.tagline}
                </span>
              </div>
            </Link>

            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md ml-auto">
              <div className="relative w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F7F7] pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 outline-none focus:bg-white focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 transition"
                />
              </div>
            </form>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Navigation Bar Row */}
          <div className="hidden lg:flex items-center justify-between gap-4 border-t border-slate-100 py-2">
            <nav className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => goToSection('appliances')}
                className="rounded-lg px-3 py-1.5 text-[13px] font-bold text-[#0F292E] hover:bg-teal-50 hover:text-teal-800 transition cursor-pointer"
              >
                {t.navAppliances}
              </button>
              <button
                type="button"
                onClick={() => goToSection('calculators')}
                className="rounded-lg px-3 py-1.5 text-[13px] font-bold text-[#0F292E] hover:bg-teal-50 hover:text-teal-800 transition cursor-pointer"
              >
                {t.navCalculators}
              </button>
              <button
                type="button"
                onClick={() => goToSection('membership')}
                className="rounded-lg px-3 py-1.5 text-[13px] font-bold text-[#0F292E] hover:bg-teal-50 hover:text-teal-800 transition cursor-pointer"
              >
                {t.navMembership}
              </button>
              <button
                type="button"
                onClick={() => goToSection('store-jobs')}
                className="rounded-lg px-3 py-1.5 text-[13px] font-bold text-[#0F292E] hover:bg-teal-50 hover:text-teal-800 transition cursor-pointer"
              >
                {t.navStoreJobs}
              </button>
            </nav>

            <div className="flex items-center gap-2.5">
              {/* Compare Pill */}
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-teal-200 bg-[#F0F9F8] px-3.5 py-1.5 text-[13px] font-bold text-teal-900 hover:bg-teal-100/80 transition cursor-pointer"
              >
                <BarChart3 className="h-3.5 w-3.5 text-teal-700" />
                <span>{t.navCompare}</span>
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-amber-500 px-1.5 text-[11px] font-extrabold text-white">
                  {compareIds.length}
                </span>
              </button>

              {/* Cart Button */}
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-700 px-4 py-1.5 text-[13px] font-extrabold text-white shadow-sm shadow-teal-700/25 hover:from-teal-500 hover:to-emerald-600 transition cursor-pointer"
              >
                <ShoppingCart className="h-3.5 w-3.5" />
                <span>{t.navCart}</span>
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#0B2B2E] px-1.5 text-[11px] font-extrabold text-amber-300">
                  {cartCount}
                </span>
              </button>

              <div className="h-5 w-px bg-slate-200 mx-0.5" />

              {user ? (
                <div className="flex items-center gap-2">
                  {portalPath && (
                    <Link
                      to={portalPath}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
                    >
                      <UserIcon className="h-3.5 w-3.5 text-teal-700" />
                      <span>{user.name ? user.name.split(' ')[0] : 'Portal'}</span>
                    </Link>
                  )}
                  <LogoutButton />
                </div>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0F292E] hover:bg-teal-50 hover:border-teal-200 transition"
                >
                  <LogIn className="h-3.5 w-3.5 text-teal-700" />
                  <span>Login</span>
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-slate-100 py-3 space-y-3">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F7F7] pl-10 pr-4 py-2 text-xs text-slate-900 outline-none focus:border-teal-600"
                />
              </form>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button type="button" onClick={() => goToSection('appliances')} className="rounded-xl bg-[#F4F7F7] px-3 py-2.5 text-left font-bold text-[#0F292E]">
                  {t.navAppliances}
                </button>
                <button type="button" onClick={() => goToSection('calculators')} className="rounded-xl bg-[#F4F7F7] px-3 py-2.5 text-left font-bold text-[#0F292E]">
                  {t.navCalculators}
                </button>
                <button type="button" onClick={() => goToSection('membership')} className="rounded-xl bg-[#F4F7F7] px-3 py-2.5 text-left font-bold text-[#0F292E]">
                  {t.navMembership}
                </button>
                <button type="button" onClick={() => goToSection('store-jobs')} className="rounded-xl bg-[#F4F7F7] px-3 py-2.5 text-left font-bold text-[#0F292E]">
                  {t.navStoreJobs}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setCompareOpen(true)
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-200 bg-[#F0F9F8] px-3 py-2 text-xs font-bold text-teal-900"
                >
                  <BarChart3 className="h-3.5 w-3.5" />
                  {t.navCompare} ({compareIds.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setCartOpen(true)
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-700 px-3 py-2 text-xs font-extrabold text-white"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  {t.navCart} ({cartCount})
                </button>
                <Link
                  to={portalPath || '/login'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800"
                >
                  {user ? 'Portal' : 'Login'}
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </div>
  )
}
