import { createContext, useContext, useState } from 'react';

const dict = {
  en: { home: 'Home', about: 'About Us', services: 'Services', work: 'Our Work', team: 'Team', careers: 'Careers', contact: 'Contact', book: 'Book a Consultation', explore: 'Explore Services' },
  hi: { home: 'होम', about: 'हमारे बारे में', services: 'सेवाएं', work: 'हमारा कार्य', team: 'टीम', careers: 'करियर', contact: 'संपर्क करें', book: 'परामर्श बुक करें', explore: 'सेवाएं देखें' },
};
const Ctx = createContext({ lang: 'en', setLang: () => {}, t: (k) => k });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }) {
  const [lang, setL] = useState(() => localStorage.getItem('lang') || 'en');
  const setLang = (l) => { setL(l); localStorage.setItem('lang', l); document.documentElement.lang = l; };
  return <Ctx.Provider value={{ lang, setLang, t: (k) => dict[lang][k] || dict.en[k] || k }}>{children}</Ctx.Provider>;
}
