'use client';

import React, { useState } from 'react';
import { useLocation } from '@/context/LocationContext';
import { SUPPORTED_COUNTRIES } from '@/types/location';
import { LocationSelectorModal } from './LocationSelectorModal';
import { MapPin, Plane, ChevronDown } from 'lucide-react';

export const LocationBadge: React.FC = () => {
  const { location } = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentObj = SUPPORTED_COUNTRIES.find((c) => c.code === location.currentCountry) || SUPPORTED_COUNTRIES[0];
  const homeObj = SUPPORTED_COUNTRIES.find((c) => c.code === location.homeCountry) || SUPPORTED_COUNTRIES[0];

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-100/80 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 text-charcoal-900 text-xs font-semibold transition-all group"
        title="Click to set your location context"
      >
        <span className="text-base leading-none">{currentObj.flag}</span>

        {location.isTravelling ? (
          <span className="flex items-center gap-1 text-amber-800 font-bold">
            <Plane className="w-3 h-3 text-amber-600" />
            <span>Travelling ({currentObj.code})</span>
          </span>
        ) : (
          <span className="text-stone-700 group-hover:text-amber-900">{currentObj.name}</span>
        )}

        <ChevronDown className="w-3 h-3 text-stone-400 group-hover:text-amber-700 transition-colors" />
      </button>

      <LocationSelectorModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
