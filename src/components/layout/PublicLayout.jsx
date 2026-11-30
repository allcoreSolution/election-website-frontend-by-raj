import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, Twitter, Menu, X, ChevronDown, CalendarCheck } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { useLang } from '../../utils/i18n';
import useFetch from '../../hooks/useFetch';
import { assetUrl } from '../../services/api';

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
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const { data } = useFetch('/services?limit=20');
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); setDd(false); }, [pathname]);
  const cls = ({ isActive }) => `border-b-2 py-4 text-[13.5px] sm:text-[14px] font-medium transition ${isActive ? 'border-orange text-orange font-bold' : 'border-transparent hover:text-orange'}`;
  
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-2xs">
      <div className="container-x flex h-[56px] sm:h-[60px] items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group" aria-label={`${site.name || 'Janmat360'} home`}>
          {site.logo ? (
            <img
              src={assetUrl(site.logo)}
              alt={site.name || 'Janmat360'}
              className="h-8 sm:h-9 w-auto max-w-[120px] sm:max-w-[150px] object-contain transition-transform group-hover:scale-105"
            />
          ) : null}
          <div className="font-heading leading-none">
            <span className="text-[20px] sm:text-[23px] font-extrabold tracking-tight text-navy block">
              {site.name ? (
                site.name.includes('360') ? (
                  <>
                    {site.name.split('360')[0]}
                    <span className="text-orange">360{site.name.split('360')[1] || '°'}</span>
                  </>
                ) : (
                  site.name
                )
              ) : (
                <>JANMAT<span className="text-orange">360°</span></>
              )}
            </span>
            <small className="mt-0.5 block text-[8px] sm:text-[8.5px] font-semibold tracking-[0.2em] text-muted uppercase">
              {site.subname || 'ELECTION CAMPAIGN MANAGEMENT'}
            </small>
          </div>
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
                        {data.items.map((s) => <Link key={s._id} to={`/services/${s.slug}`} className="rounded-lg px-3 py-2 text-sm hover:bg-light hover:text-orange">{s.title}</Link>)}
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
              <div className="flex items-center gap-2">
                {site.logo && (
                  <img src={assetUrl(site.logo)} alt={site.name || 'Logo'} className="h-7 w-auto object-contain" />
                )}
                <div>
                  <div className="font-heading text-lg font-extrabold text-navy">{site.name || 'JANMAT360°'}</div>
                  <div className="text-[8px] font-semibold tracking-wider text-muted uppercase">{site.subname || 'ELECTION CAMPAIGN MANAGEMENT'}</div>
                </div>
              </div>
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
  const { t } = useLang();
  const { data } = useFetch('/services?limit=6');
  return (
    <footer className="border-t border-slate-800 bg-[#071a35] text-sm text-slate-300">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4">
        {/* Brand Column */}
        <div className="md:col-span-1 space-y-3">
          <Link to="/" className="flex items-center gap-2.5 group block">
            {site.logo ? (
              <img
                src={assetUrl(site.logo)}
                alt={site.name || 'Janmat360'}
                className="h-8 sm:h-9 w-auto max-w-[120px] object-contain brightness-0 invert"
              />
            ) : null}
            <div>
              <span className="font-heading text-2xl font-extrabold text-white block">
                {site.name ? (
                  site.name.includes('360') ? (
                    <>
                      {site.name.split('360')[0]}
                      <span className="text-orange">360{site.name.split('360')[1] || '°'}</span>
                    </>
                  ) : (
                    site.name
                  )
                ) : (
                  <>JANMAT<span className="text-orange">360°</span></>
                )}
              </span>
              <small className="block text-[9px] font-semibold tracking-[0.2em] text-slate-400 mt-0.5 uppercase">
                {site.subname || 'ELECTION CAMPAIGN MANAGEMENT'}
              </small>
            </div>
          </Link>
          <p className="text-xs text-slate-400 leading-relaxed">
            {site.tagline || 'End-to-end election campaign solutions: from research and strategy to on-ground execution and election-day management.'}
          </p>
          <div className="space-y-1.5 pt-1 text-xs text-slate-300">
            {site.address && (
              <div className="flex items-start gap-2">
                <MapPin size={13} className="text-orange shrink-0 mt-0.5" />
                <span className="text-slate-300">{site.address}</span>
              </div>
            )}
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
          <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-white">Company</h4>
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
          <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-white">Services</h4>
          <ul className="space-y-2 text-xs">
            {data?.items?.map((s) => (
              <li key={s._id}>
                <Link to={`/services/${s.slug}`} className="hover:text-orange transition-colors">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Legal Column */}
        <div>
          <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-white">Contact</h4>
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
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="block text-slate-400 hover:text-orange transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-4">
        <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 text-center sm:text-left">
          <div>© {new Date().getFullYear()} Janmat360. All rights reserved.</div>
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
