import { createContext, useContext, useState, type ReactNode } from 'react';

export type ShopMode = 'retail' | 'wholesale';

type ModeContextValue = {
  mode: ShopMode;
  setMode: (m: ShopMode) => void;
  toggleMode: () => void;
};

const ModeContext = createContext<ModeContextValue | undefined>(undefined);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ShopMode>('retail');
  const toggleMode = () => setMode((m) => (m === 'retail' ? 'wholesale' : 'retail'));
  return <ModeContext.Provider value={{ mode, setMode, toggleMode }}>{children}</ModeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error('useMode must be used within ModeProvider');
  return ctx;
}
