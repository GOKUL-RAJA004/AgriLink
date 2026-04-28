import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { User, Booking, Language } from '../types';
import { translations } from '../data/mockData';

export const LANG_MAP: Record<Language, { label: string; speechCode: string }> = {
  ta: { label: 'தமிழ்', speechCode: 'ta-IN' },
  en: { label: 'English', speechCode: 'en-IN' },
  hi: { label: 'हिन्दी', speechCode: 'hi-IN' },
  ml: { label: 'മലയാളം', speechCode: 'ml-IN' },
  te: { label: 'తెలుగు', speechCode: 'te-IN' },
  kn: { label: 'ಕನ್ನಡ', speechCode: 'kn-IN' },
};

const getSavedLang = (): Language => {
  try { const l = localStorage.getItem('agrilink_lang'); if (l && l in LANG_MAP) return l as Language; } catch {}
  return 'ta';
};

interface AppState { user: User | null; isLoggedIn: boolean; bookings: Booking[]; language: Language; voiceActive: boolean; }
interface AppContextType extends AppState {
  login: (user: User) => void; logout: () => void; setLanguage: (lang: Language) => void;
  addBooking: (booking: Booking) => void; updateBookingStatus: (id: string, status: Booking['status']) => void;
  toggleVoice: () => void; t: (key: string) => string;
}
const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    user: { id: 'u1', name: 'Gokul', role: 'farmer', phone: '+91 98765 43210', location: 'Coimbatore, Tamil Nadu', avatar: '', language: 'ta' },
    isLoggedIn: true,
    bookings: [
      { id: 'b-demo1', type: 'machine', itemId: 'm1', itemName: 'Mahindra 575 DI', provider: 'Kumar', date: '2026-04-29', timeSlot: 'morning', duration: 4, durationUnit: 'hours', totalPrice: 3200, status: 'confirmed', location: 'Salem', bookedAt: '2026-04-28T08:00:00' },
      { id: 'b-demo2', type: 'worker', itemId: 'w1', itemName: 'Ramesh A', provider: 'Ramesh A', date: '2026-04-30', timeSlot: 'fullday', duration: 2, durationUnit: 'days', totalPrice: 1200, status: 'pending', location: 'Coimbatore', bookedAt: '2026-04-28T09:00:00' },
      { id: 'b-demo3', type: 'machine', itemId: 'm2', itemName: 'DJI Agras T30', provider: 'Senthil', date: '2026-04-25', timeSlot: 'afternoon', duration: 3, durationUnit: 'hours', totalPrice: 4500, status: 'completed', location: 'Erode', bookedAt: '2026-04-24T10:00:00' }
    ],
    language: getSavedLang(),
    voiceActive: false,
  });

  useEffect(() => { try { localStorage.setItem('agrilink_lang', state.language); } catch {} }, [state.language]);

  const login = useCallback((user: User) => setState(prev => ({ ...prev, user, isLoggedIn: true, language: user.language as Language })), []);
  const logout = useCallback(() => setState(prev => ({ ...prev, user: null, isLoggedIn: false })), []);
  const setLanguage = useCallback((language: Language) => setState(prev => ({ ...prev, language })), []);
  const addBooking = useCallback((booking: Booking) => setState(prev => ({ ...prev, bookings: [booking, ...prev.bookings] })), []);
  const updateBookingStatus = useCallback((id: string, status: Booking['status']) => setState(prev => ({ ...prev, bookings: prev.bookings.map(b => b.id === id ? { ...b, status } : b) })), []);
  const toggleVoice = useCallback(() => setState(prev => ({ ...prev, voiceActive: !prev.voiceActive })), []);
  const t = useCallback((key: string): string => translations[state.language]?.[key] || translations['en']?.[key] || key, [state.language]);

  return (
    <AppContext.Provider value={{ ...state, login, logout, setLanguage, addBooking, updateBookingStatus, toggleVoice, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() { const ctx = useContext(AppContext); if (!ctx) throw new Error('useApp must be used within AppProvider'); return ctx; }
