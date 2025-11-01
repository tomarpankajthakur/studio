'use client';

import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';

type IdentityMode = 'social' | 'professional';

interface IdentityContextType {
  mode: IdentityMode;
  toggleMode: () => void;
}

const IdentityContext = createContext<IdentityContextType | undefined>(undefined);

export function IdentityProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<IdentityMode>('social');

  const toggleMode = () => {
    setMode((prevMode) => (prevMode === 'social' ? 'professional' : 'social'));
  };

  const value = useMemo(() => ({ mode, toggleMode }), [mode]);

  return (
    <IdentityContext.Provider value={value}>
      {children}
    </IdentityContext.Provider>
  );
}

export function useIdentity() {
  const context = useContext(IdentityContext);
  if (context === undefined) {
    throw new Error('useIdentity must be used within an IdentityProvider');
  }
  return context;
}
