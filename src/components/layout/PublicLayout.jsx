import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, Twitter, Menu, X, ChevronDown, CalendarCheck } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { useLang } from '../../utils/i18n';
import useFetch from '../../hooks/useFetch';
import { assetUrl } from '../../services/api';
import { getServiceTitle } from '../../utils/serviceTranslations';

const links = [['/', 'home'], ['/about', 'about'], ['/services', 'services'], ['/our-work', 'work'], ['/team', 'team'], ['/careers', 'careers'], ['/contact', 'contact']];
const socials = [['facebook', Facebook], ['instagram', Instagram], ['youtube', Youtube], ['x', Twitter], ['linkedin', Linkedin]];

function TopBar() {
  const { site } = useSettings();
  const { lang, setLang } = useLang();
  return (
    <div className="bg-[#071a35] text-[11px] sm:text-xs text-slate-200 border-b border-white/10">
      <div className="container-x flex flex-wrap items-center justify-between gap-2 py-1 sm:py-1.5">
        <div className="flex flex-wrap gap-x-5 gap-y-0.5">
          {site.phone && (
            <a href={`tel:${site.phone}`} className="flex items-center gap-1.5 hover:text-orange transition">
              <Phone size={12} className="text-orange" />
              <span>{site.phone}</span>
            </a>
          )}
          {site.email && (
            <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 sm:flex hover:text-orange transition">
              <Mail size={12} className="text-orange" />
              <span>{site.email}</span>
            </a>
          )}
          {site.address && (
            <span className="hidden items-center gap-1.5 md:flex">
              <MapPin size={12} className="text-orange" />
              <span>{site.address}</span>
            </span>
          )}
        </div>
        <div className="flex items-center gap-2.5">
          {socials.filter(([k]) => site[k]).map(([k, I]) => (
            <a key={k} href={site[k]} target="_blank" rel="noreferrer" aria-label={k} className="hover:text-orange transition"><I size={13} /></a>
          ))}
          <span className="hidden h-3.5 w-px bg-white/20 sm:block" />
          <button onClick={() => setLang('hi')} className={`hover:text-orange transition ${lang === 'hi' ? 'font-bold text-orange' : ''}`}>हिंदी</button>
          <span className="text-white/40">|</span>
          <button onClick={() => setLang('en')} className={`hover:text-orange transition ${lang === 'en' ? 'font-bold text-orange' : ''}`}>English</button>
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const { site } = useSettings();
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const { data } = useFetch('/services?limit=20');
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); setDd(false); }, [pathname]);
  const cls = ({ isActive }) => `border-b-2 py-4 text-[13.5px] sm:text-[14px] font-medium transition ${isActive ? 'border-orange text-orange font-bold' : 'border-transparent hover:text-orange'}`;
  
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-2xs">
      <div className="container-x flex h-[64px] sm:h-[72px] items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group shrink-0" aria-label={`${site.name || 'MatShakti'} home`}>
          <img
            src={assetUrl(site.logo || '/matshakti-logo-light.png')}
            alt={site.name || 'MatShakti'}
            className="h-12 sm:h-14 md:h-[60px] w-auto max-w-[220px] sm:max-w-[270px] object-contain transition-transform group-hover:scale-105"
          />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {links.map(([to, k]) =>
            k === 'services' ? (
              <div key={k} className="relative" onMouseEnter={() => setDd(true)} onMouseLeave={() => setDd(false)}>
                <NavLink to={to} className={(p) => cls(p) + ' inline-flex items-center gap-1'}>{t(k)}<ChevronDown size={14} /></NavLink>
                <AnimatePresence>
                  {dd && data?.items?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }}
                      className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
                      <div className="grid grid-cols-2 gap-1">
                        {data.items.map((s) => <Link key={s._id} to={`/services/${s.slug}`} className="rounded-lg px-3 py-2 text-sm hover:bg-light hover:text-orange">{getServiceTitle(s, lang)}</Link>)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : <NavLink key={k} to={to} end={to === '/'} className={cls}>{t(k)}</NavLink>
          )}
        </nav>
        <Link to="/book-consultation" className="btn btn-primary py-2 px-4 text-xs font-bold shadow-md shadow-orange/20 hover:shadow-orange/30 hover:-translate-y-0.5 transition hidden lg:inline-flex"><CalendarCheck size={15} />{t('book')}</Link>
        <button className="rounded-lg border border-slate-300 p-1.5 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={18} /></button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white p-6" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <img
                src={assetUrl(site.logo || '/matshakti-logo-light.png')}
                alt={site.name || 'MatShakti'}
                className="h-12 w-auto max-w-[220px] object-contain"
              />
              <button className="rounded-lg border border-slate-300 p-2" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
            </div>
            {links.map(([to, k]) => <NavLink key={k} to={to} end={to === '/'} className={({ isActive }) => `border-b border-slate-100 py-3 text-xl font-semibold ${isActive ? 'text-orange' : ''}`}>{t(k)}</NavLink>)}
            <Link to="/book-consultation" className="btn btn-primary mt-6"><CalendarCheck size={18} />{t('book')}</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  const { site } = useSettings();
  const { t, lang } = useLang();
  const { data } = useFetch('/services?limit=6');
  return (
    <footer className="border-t border-slate-800 bg-[#071a35] text-sm text-slate-300">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4">
        {/* Brand Column */}
        <div className="md:col-span-1 space-y-3">
          <Link to="/" className="block group mb-3" aria-label={`${site.name || 'MatShakti'} home`}>
            <img
              src={assetUrl(site.logo && site.logo !== '/matshakti-logo-light.png' ? site.logo : '/matshakti-logo-transparent.png')}
              alt={site.name || 'MatShakti'}
              className="h-14 sm:h-16 w-auto max-w-[250px] object-contain transition-transform group-hover:scale-105"
            />
          </Link>
          <p className="text-xs text-slate-400 leading-relaxed">
            {site.tagline || 'सशक्त भारत, सशक्त लोकतंत्र — End-to-end election campaign solutions: from research and strategy to on-ground execution and election-day management.'}
          </p>
          <div className="space-y-1.5 pt-1 text-xs text-slate-300">
            {site.phone && (
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-orange shrink-0" />
                <a href={`tel:${site.phone}`} className="hover:text-orange transition-colors">{site.phone}</a>
              </div>
            )}
            {site.email && (
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-orange shrink-0" />
                <a href={`mailto:${site.email}`} className="hover:text-orange transition-colors">{site.email}</a>
              </div>
            )}
            {site.address && (
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin size={13} className="text-orange shrink-0 mt-0.5" />
                <span>{site.address}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 pt-2">
            {socials.filter(([k]) => site[k]).map(([k, I]) => (
              <a 
                key={k} 
                href={site[k]} 
                target="_blank" 
                rel="noreferrer" 
                aria-label={k} 
                className="grid h-8 w-8 place-items-center rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:border-orange hover:bg-orange hover:text-white transition-all"
              >
                <I size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Company Column */}
        <div>
          <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-white">{t('company')}</h4>
          <ul className="space-y-2 text-xs">
            {links.map(([to, k]) => (
              <li key={k}>
                <Link to={to} className="hover:text-orange transition-colors">
                  {t(k)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column */}
        <div>
          <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-white">{t('services')}</h4>
          <ul className="space-y-2 text-xs">
            {data?.items?.map((s) => (
              <li key={s._id}>
                <Link to={`/services/${s.slug}`} className="hover:text-orange transition-colors">
                  {getServiceTitle(s, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Legal Column */}
        <div>
          <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-white">{t('contact')}</h4>
          <div className="space-y-2 text-xs text-slate-300">
            {site.phone && (
              <a href={`tel:${site.phone}`} className="flex items-center gap-2 hover:text-orange transition-colors">
                <Phone size={13} className="text-orange shrink-0" />
                <span>{site.phone}</span>
              </a>
            )}
            {site.email && (
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-orange transition-colors">
                <Mail size={13} className="text-orange shrink-0" />
                <span>{site.email}</span>
              </a>
            )}
            {site.address && (
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin size={13} className="text-orange shrink-0 mt-0.5" />
                <span>{site.address}</span>
              </div>
            )}
            <div className="pt-2 border-t border-white/10 space-y-1.5">
              <Link to="/privacy-policy" className="block text-slate-400 hover:text-orange transition-colors">
                {t('privacyPolicy')}
              </Link>
              <Link to="/terms-and-conditions" className="block text-slate-400 hover:text-orange transition-colors">
                {t('termsConditions')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-4">
        <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 text-center sm:text-left">
          <div>© {new Date().getFullYear()} {site.name || 'MatShakti'}. {t('allRightsReserved')}</div>
          <div className="text-[11px] text-slate-400">ECI Regulatory Compliant • Strict NDA Secrecy Protocol</div>
        </div>
      </div>
    </footer>
  );
}

export default function PublicLayout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded focus:bg-white focus:p-3">Skip to content</a>
      <TopBar />
      <Navbar />
      <motion.main id="main" key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
        <Outlet />
      </motion.main>
      <Footer />
    </>
  );
}
