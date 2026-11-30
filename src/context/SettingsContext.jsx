import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const defaults = {
  site: { phone: '+91 98765 43210', email: 'info@janmat360.in', address: 'New Delhi, India', tagline: 'End-to-end election campaign solutions: from research and strategy to on-ground execution and election-day management.' },
  home: { heroTitle: 'Campaigns built on research, run on the ground.', heroText: 'Janmat360 manages the complete election campaign: research, strategy, communication, field teams and election-day coordination.', introTitle: 'A 360° partner for election campaigns', introText: 'Janmat360 brings research, strategy, media, digital and field operations together under one accountable team.' },
  about: {}, seo: {},
};
const Ctx = createContext(defaults);
export const useSettings = () => useContext(Ctx);

export function SettingsProvider({ children }) {
  const [s, setS] = useState(defaults);
  useEffect(() => {
    api.get('/settings').then((r) => {
      const out = {};
      Object.keys(defaults).forEach((g) => {
        const clean = Object.fromEntries(Object.entries(r.data[g] || {}).filter(([, v]) => v !== ''));
        out[g] = { ...defaults[g], ...clean };
      });
      setS(out);
    }).catch(() => {});
  }, []);
  return <Ctx.Provider value={s}>{children}</Ctx.Provider>;
}
