import React from 'react'
import { ExternalLink } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function Footer() {
  const { storeInfo, setRulesOpen } = useStore()

  return (
    <footer className="bg-[#0B2B2E] text-teal-100/85 border-t border-teal-800/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="space-y-1.5">
          <p className="text-xs sm:text-sm font-extrabold tracking-wide text-white uppercase">
            {storeInfo.legalName}
          </p>
          <p className="text-[11px] sm:text-xs text-teal-100/70 leading-relaxed max-w-2xl">
            CIN: {storeInfo.cin} • GSTIN: {storeInfo.gstin} • {storeInfo.address}
          </p>
        </div>

        <div className="flex flex-col gap-2 text-xs lg:items-end shrink-0">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setRulesOpen(true)}
              className="underline decoration-teal-400/60 underline-offset-4 hover:text-amber-300 transition cursor-pointer"
            >
              Membership Rules &amp; T&amp;C
            </button>
            <a
              href={storeInfo.vyaparifyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 underline decoration-teal-400/60 underline-offset-4 hover:text-amber-300 transition"
            >
              <span>Vyaparify Storefront</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <p className="text-[11px] text-teal-200/55">
            © 2026 Shree Anjiniputra HomePlus. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
