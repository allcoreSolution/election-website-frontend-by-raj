import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../services/api';

const defaults = {
  site: {
    name: 'MatShakti',
    subname: 'STRATEGY • CONNECT • EMPOWER',
    logo: '/matshakti-logo-transparent.png',
    favicon: '/favicon.png',
    phone: '+91 98765 43210',
    email: 'info@matshakti.in',
    whatsapp: '+91 98765 43210',
    address: 'New Delhi, India',
    hours: '24/7 Strategic War Room Desk',
    tagline: 'सशक्त भारत, सशक्त लोकतंत्र — End-to-end election campaign solutions: from research and strategy to on-ground execution and election-day management.',
    facebook: '',
    instagram: '',
    youtube: '',
    x: '',
    linkedin: '',
  },
  home: {
    heroTitle: 'Campaigns built on research, run on the ground.',
    heroText: 'MatShakti manages the complete election campaign: research, strategy, communication, field teams and election-day coordination.',
    introTitle: 'A 360° partner for election campaigns',
    introText: 'MatShakti brings research, strategy, media, digital and field operations together under one accountable team.',
  },
  about: {},
  seo: {},
};

const Ctx = createContext({
  ...defaults,
  reloadSettings: () => {},
  updateSettingGroup: () => {},
});

export const useSettings = () => useContext(Ctx);

export function SettingsProvider({ children }) {
  const [s, setS] = useState(defaults);

  const fetchSettings = useCallback(() => {
    api.get('/settings').then((r) => {
      const out = {};
      Object.keys(defaults).forEach((g) => {
        const clean = Object.fromEntries(
          Object.entries(r.data?.[g] || {}).filter(([, v]) => v !== undefined && v !== null && v !== '')
        );
        out[g] = { ...defaults[g], ...clean };
      });
      setS((prev) => ({ ...prev, ...out }));
    }).catch(() => {});
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettingGroup = useCallback((group, values) => {
    setS((prev) => ({
      ...prev,
      [group]: { ...prev[group], ...values }
    }));
  }, []);

  return (
    <Ctx.Provider value={{ ...s, reloadSettings: fetchSettings, updateSettingGroup }}>
      {children}
    </Ctx.Provider>
  );
}
