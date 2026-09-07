'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Compass, ShieldCheck, Menu, X, ArrowRight, Lock } from 'lucide-react';
import { LocationBadge } from '@/components/location/LocationBadge';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-warm-50/90 backdrop-blur-md border-b border-stone-200/70 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 md:h-22">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/logo.png"
              alt="WhatNow? Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shadow-soft-sm group-hover:scale-105 transition-transform object-cover"
            />
            <div className="flex flex-col">
              <span className="font-bold text-xl sm:text-2xl text-charcoal-900 tracking-tight leading-none group-hover:text-charcoal-700 transition-colors">
                WhatNow<span className="text-amber-600 font-extrabold">?</span>
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase font-semibold text-stone-500 tracking-widest mt-0.5">
                First Response Engine
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-8 shrink-0">
            <Link
              href="/emergencies"
              className="text-stone-700 hover:text-charcoal-950 font-medium text-sm sm:text-base transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Compass className="w-4 h-4 text-stone-500" />
              <span>Emergencies</span>
            </Link>

            <Link
              href="/trust"
              className="text-stone-700 hover:text-charcoal-950 font-medium text-sm sm:text-base transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Trust & Sources</span>
            </Link>

            <Link
              href="/how-it-works"
              className="text-stone-700 hover:text-charcoal-950 font-medium text-sm sm:text-base transition-colors whitespace-nowrap"
            >
              How it works
            </Link>
          </nav>

          {/* Location Badge & Primary CTA */}
          <div className="hidden sm:flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <LocationBadge />

            <Link
              href="/emergencies"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-warm-50 font-medium text-sm sm:text-base shadow-soft-sm transition-all active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span>Find what to do</span>
              <ArrowRight className="w-4 h-4 text-stone-300" />
            </Link>
          </div>

          {/* Mobile Location Badge & Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <LocationBadge />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 hover:bg-stone-200/60 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-warm-50 border-b border-stone-200 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2">
          <Link
            href="/emergencies"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-stone-800 hover:bg-stone-100"
          >
            Emergencies Directory
          </Link>
          <Link
            href="/trust"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-stone-800 hover:bg-stone-100"
          >
            Trust & Sources Center
          </Link>

          <Link
            href="/how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-stone-800 hover:bg-stone-100"
          >
            How it works
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-stone-800 hover:bg-stone-100"
          >
            About & Privacy
          </Link>
          <div className="pt-2">
            <Link
              href="/emergencies"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex justify-center items-center gap-2 px-4 py-3 rounded-xl bg-charcoal-900 text-warm-50 font-semibold text-sm shadow-soft-sm"
            >
              <span>Find what to do</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
