'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserLocationState, CountryCode, SUPPORTED_COUNTRIES } from '@/types/location';

interface LocationContextType {
  location: UserLocationState;
  setLocation: (newLoc: Partial<UserLocationState>) => void;
  resetLocation: () => void;
}

const DEFAULT_LOCATION: UserLocationState = {
  currentCountry: 'IN',
  homeCountry: 'IN',
  isTravelling: false,
  isCustomized: false,
};

const LocationContext = createContext<LocationContextType>({
  location: DEFAULT_LOCATION,
  setLocation: () => {},
  resetLocation: () => {},
});

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location, setLocationState] = useState<UserLocationState>(DEFAULT_LOCATION);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('whatnow_user_location');
      if (saved) {
        const parsed = JSON.parse(saved);
        setLocationState((prev) => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      // Ignore storage errors
    }
  }, []);

  const setLocation = (newLoc: Partial<UserLocationState>) => {
    setLocationState((prev) => {
      const updated = { ...prev, ...newLoc, isCustomized: true };
      try {
        localStorage.setItem('whatnow_user_location', JSON.stringify({
          currentCountry: updated.currentCountry,
          homeCountry: updated.homeCountry,
          isTravelling: updated.currentCountry !== updated.homeCountry,
        }));
      } catch (e) {}
      return updated;
    });
  };

  const resetLocation = () => {
    setLocationState(DEFAULT_LOCATION);
    try {
      localStorage.removeItem('whatnow_user_location');
    } catch (e) {}
  };

  return (
    <LocationContext.Provider value={{ location, setLocation, resetLocation }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);
