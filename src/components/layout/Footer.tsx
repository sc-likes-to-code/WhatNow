'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Heart, Lock, Globe } from 'lucide-react';
import { allEmergencies } from '@/data/emergencies';

export const Footer: React.FC = () => {
  const totalScenarios = allEmergencies.length;

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-16 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Top / Brand Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-stone-800">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt="WhatNow? Logo"
                className="w-10 h-10 rounded-xl shadow-soft-xs object-cover group-hover:scale-105 transition-transform"
              />
              <span className="text-2xl sm:text-3xl font-extrabold text-stone-100 tracking-tight group-hover:text-amber-400 transition-colors">
                WhatNow<span className="text-amber-500">?</span>
              </span>
            </Link>

            <p className="text-amber-400 font-semibold text-xs sm:text-sm tracking-wide uppercase">
              Something happened? Know what to do next.
            </p>

            <p className="text-stone-400 text-xs sm:text-sm max-w-md leading-relaxed">
              A practical first-response guide for unexpected situations — helping you understand what to do next, what to avoid, and where to turn.
            </p>

            <div className="flex items-center gap-4 pt-1 text-xs sm:text-sm text-stone-400">
              <span className="flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-emerald-400" />
                Local storage privacy
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Verified sources
              </span>
            </div>
          </div>

          {/* Navigation Columns (7 cols on desktop) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
            {/* Group 1: WhatNow? */}
            <div className="space-y-3">
              <h4 className="font-extrabold text-stone-100 uppercase tracking-wider text-[11px] text-amber-400/90">
                WhatNow?
              </h4>
              <ul className="space-y-2 text-stone-400">
                <li>
                  <Link href="/about" className="hover:text-stone-100 transition-colors">
                    About WhatNow?
                  </Link>
                </li>
                <li>
                  <Link href="/about/creator" className="hover:text-stone-100 transition-colors">
                    About Creator
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="hover:text-stone-100 transition-colors">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/emergencies" className="hover:text-stone-100 transition-colors">
                    Emergency Guides
                  </Link>
                </li>
                <li>
                  <Link href="/emergencies/discover" className="hover:text-stone-100 transition-colors">
                    Guided Diagnosis
                  </Link>
                </li>
                <li>
                  <Link href="/trust" className="hover:text-stone-100 transition-colors">
                    Trust & Sources
                  </Link>
                </li>
              </ul>
            </div>

            {/* Group 2: Explore */}
            <div className="space-y-3">
              <h4 className="font-extrabold text-stone-100 uppercase tracking-wider text-[11px] text-amber-400/90">
                Explore
              </h4>
              <ul className="space-y-2 text-stone-400">
                <li>
                  <Link href="/emergencies" className="hover:text-stone-100 transition-colors">
                    All {totalScenarios} Situations
                  </Link>
                </li>
                <li>
                  <Link href="/emergencies?category=travel" className="hover:text-stone-100 transition-colors">
                    Travel & Flights
                  </Link>
                </li>
                <li>
                  <Link href="/emergencies?category=personal" className="hover:text-stone-100 transition-colors">
                    Personal & Identity
                  </Link>
                </li>
                <li>
                  <Link href="/emergencies?category=money" className="hover:text-stone-100 transition-colors">
                    Money & Cards
                  </Link>
                </li>
                <li>
                  <Link href="/emergencies?category=digital" className="hover:text-stone-100 transition-colors">
                    Digital & Accounts
                  </Link>
                </li>
                <li>
                  <Link href="/emergencies?category=vehicle" className="hover:text-stone-100 transition-colors">
                    Home & Vehicle
                  </Link>
                </li>
              </ul>
            </div>

            {/* Group 3: Support */}
            <div className="space-y-3">
              <h4 className="font-extrabold text-stone-100 uppercase tracking-wider text-[11px] text-amber-400/90">
                Support
              </h4>
              <ul className="space-y-2 text-stone-400">
                <li>
                  <Link href="/faq" className="hover:text-stone-100 transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/report" className="hover:text-stone-100 transition-colors">
                    Report an Issue
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-stone-100 transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/accessibility" className="hover:text-stone-100 transition-colors">
                    Accessibility
                  </Link>
                </li>
              </ul>
            </div>

            {/* Group 4: Legal & Privacy */}
            <div className="space-y-3">
              <h4 className="font-extrabold text-stone-100 uppercase tracking-wider text-[11px] text-amber-400/90">
                Legal & Privacy
              </h4>
              <ul className="space-y-2 text-stone-400">
                <li>
                  <Link href="/privacy" className="hover:text-stone-100 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-stone-100 transition-colors">
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link href="/disclaimer" className="hover:text-stone-100 transition-colors">
                    Disclaimer
                  </Link>
                </li>
                <li>
                  <Link href="/ai-safety" className="hover:text-stone-100 transition-colors">
                    AI & Safety
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 WhatNow? All rights reserved.</p>
          <p className="flex items-center gap-1 text-stone-400">
            <span>An independent project, built with care</span>
            <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500 inline" />
          </p>
        </div>
      </div>
    </footer>
  );
};
