import React from 'react';
import Link from 'next/link';
import { Compass, ArrowRight, AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-warm-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full text-center bg-white p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-soft-md space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
          <AlertCircle className="w-7 h-7" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900 tracking-tight">
          We couldn&apos;t find that one.
        </h1>

        <p className="text-stone-600 text-sm leading-relaxed">
          Try describing what happened differently or browse our full emergency directory.
        </p>

        <div className="pt-2 space-y-3">
          <Link
            href="/emergencies"
            className="w-full inline-flex justify-center items-center gap-2 py-3.5 px-4 rounded-xl bg-charcoal-900 text-warm-50 font-bold text-sm shadow-soft-sm hover:bg-charcoal-800 transition-all"
          >
            <Compass className="w-4 h-4" />
            <span>Browse All Emergency Scenarios</span>
          </Link>

          <Link
            href="/"
            className="block text-xs font-semibold text-stone-500 hover:text-stone-800"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
