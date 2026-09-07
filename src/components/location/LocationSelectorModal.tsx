'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from '@/context/LocationContext';
import { SUPPORTED_COUNTRIES, CountryCode } from '@/types/location';
import { Globe, Plane, X, Check } from 'lucide-react';

interface LocationSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LocationSelectorModal: React.FC<LocationSelectorModalProps> = ({ isOpen, onClose }) => {
  const { location, setLocation, resetLocation } = useLocation();
  const [currentCountry, setCurrentCountry] = useState<CountryCode>(location.currentCountry);
  const [homeCountry, setHomeCountry] = useState<CountryCode>(location.homeCountry);
  const [isTravelling, setIsTravelling] = useState<boolean>(location.isTravelling);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync internal state when modal opens or location changes
  useEffect(() => {
    if (isOpen) {
      setCurrentCountry(location.currentCountry);
      setHomeCountry(location.homeCountry);
      setIsTravelling(location.isTravelling);
    }
  }, [isOpen, location]);

  if (!isOpen || !mounted) return null;

  const handleSave = () => {
    setLocation({
      currentCountry,
      homeCountry,
      isTravelling: currentCountry !== homeCountry,
    });
    onClose();
  };

  const handleReset = () => {
    resetLocation();
    setCurrentCountry('IN');
    setHomeCountry('IN');
    setIsTravelling(false);
    onClose();
  };

  const modalContent = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-charcoal-950/60 backdrop-blur-sm animate-in fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-stone-200 shadow-2xl space-y-6 relative my-auto max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
          aria-label="Close location modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div>
          <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-wider mb-1">
            <Globe className="w-4 h-4" />
            <span>Privacy-First Localization</span>
          </div>
          <h2 className="text-2xl font-extrabold text-charcoal-900 tracking-tight">
            Set Your Location Context
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            WhatNow? tailors emergency procedures and official helplines to your location. No GPS required.
          </p>
        </div>

        {/* Travel Mode Toggle */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
              <Plane className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-amber-950">Currently Travelling Abroad?</div>
              <div className="text-xs text-amber-800">
                Enables foreign police FIR steps and consular embassy routing
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsTravelling(!isTravelling)}
            className={`w-12 h-7 rounded-full transition-colors relative p-1 shrink-0 ${
              isTravelling ? 'bg-amber-600' : 'bg-stone-300'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                isTravelling ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Location Selectors */}
        <div className="space-y-4">
          {/* Current Location */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
              Current Location (Where incident occurred)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SUPPORTED_COUNTRIES.map((c) => {
                const isSelected = currentCountry === c.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => {
                      setCurrentCountry(c.code);
                      if (!isTravelling) setHomeCountry(c.code);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2 ${
                      isSelected
                        ? 'border-amber-600 bg-amber-50/80 text-amber-950 font-bold shadow-soft-xs'
                        : 'border-stone-200 hover:border-stone-300 text-stone-700 font-medium bg-white'
                    }`}
                  >
                    <span className="text-lg">{c.flag}</span>
                    <span className="text-xs truncate">{c.name}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-amber-600 ml-auto shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Home / Issuing Country (Shown when travelling or selected) */}
          {(isTravelling || currentCountry !== homeCountry) && (
            <div className="animate-in fade-in">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                Home Country / Issuing Authority
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SUPPORTED_COUNTRIES.map((c) => {
                  const isSelected = homeCountry === c.code;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setHomeCountry(c.code)}
                      className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2 ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/80 text-emerald-950 font-bold shadow-soft-xs'
                          : 'border-stone-200 hover:border-stone-300 text-stone-700 font-medium bg-white'
                      }`}
                    >
                      <span className="text-lg">{c.flag}</span>
                      <span className="text-xs truncate">{c.name}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600 ml-auto shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-stone-500 hover:text-stone-800 transition-colors"
          >
            Reset to Default (India)
          </button>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-warm-50 font-bold text-xs shadow-soft-sm transition-all"
            >
              Apply Location
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
