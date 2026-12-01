import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { assetUrl } from '../../services/api';

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.45, delay }}>
    {children}
  </motion.div>
);

export const Skeleton = ({ className = 'h-40' }) => <div className={`animate-pulse rounded-2xl bg-slate-200 ${className}`} />;

export const Empty = ({ text }) => (
  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-muted">{text}</div>
);

export const Field = ({ label, error, children, className = '' }) => (
  <div className={className}>
    <label className="label">{label}</label>
    {children}
    {error && <p className="err" role="alert">{error}</p>}
  </div>
);

export const Section = ({ title, sub, children, className = '', id }) => (
  <section id={id} className={`py-14 md:py-20 ${className}`}>
    <div className="container-x">
      {title && (
        <Reveal className="mb-10 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-heading text-navy md:text-4xl">{title}</h2>
          {sub && <p className="mt-3 text-sm text-slate-600">{sub}</p>}
        </Reveal>
      )}
      {children}
    </div>
  </section>
);

export const PageHero = ({ title, text, crumbs = [], badge }) => (
  <div className="relative overflow-hidden bg-[#030914] text-white py-12 md:py-16 border-b border-white/10 text-center">
    {/* Ambient war room radial glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[340px] bg-gradient-to-b from-orange/20 via-blue-600/10 to-transparent blur-3xl pointer-events-none" />
    <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />
    <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-orange/15 blur-3xl pointer-events-none" />
    
    {/* High-tech fine grid overlay */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_60%,transparent_100%)] pointer-events-none" />

    <div className="container-x relative max-w-4xl mx-auto flex flex-col items-center text-center">
      {crumbs.length > 0 && (
        <nav className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md text-xs font-medium text-slate-300 shadow-sm" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-orange transition-colors">Home</Link>
          {crumbs.map(([l, to]) => (
            <span key={l} className="flex items-center gap-1.5">
              <ChevronRight size={12} className="text-slate-400" />
              {to ? <Link to={to} className="hover:text-orange transition-colors">{l}</Link> : <span className="text-orange font-semibold">{l}</span>}
            </span>
          ))}
        </nav>
      )}

      {badge && (
        <div className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-orange/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange border border-orange/30 shadow-[0_0_15px_rgba(249,115,22,0.15)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange"></span>
          </span>
          <span>{badge}</span>
        </div>
      )}

      <h1 className="text-3xl font-extrabold !text-white sm:text-4xl md:text-5xl tracking-tight leading-tight text-center drop-shadow-sm">
        {title}
      </h1>

      {text && (
        <p className="mt-4 max-w-2xl text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed text-center">
          {text}
        </p>
      )}
    </div>
  </div>
);

export const PageStatsStrip = ({ stats = [] }) => {
  if (!stats || stats.length === 0) return null;
  return (
    <div className="relative bg-[#020712] border-b border-white/10 py-6 sm:py-7">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {stats.map((s, idx) => (
            <div
              key={idx}
              className="group relative rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center backdrop-blur-md transition-all duration-300 hover:border-orange/40 hover:bg-white/[0.06] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(249,115,22,0.12)] overflow-hidden"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-10 bg-gradient-to-r from-transparent via-orange/60 to-transparent group-hover:w-full transition-all duration-500" />
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-orange tracking-tight">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-slate-300 font-medium tracking-wide">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export function Seo({ page, title, description, keywords, image }) {
  const { seo, site } = useSettings();
  const brandName = site?.name || 'MatShakti';
  const defaultBrandTitle = `${brandName} | Election Campaign Management`;
  const t = (page && seo[`${page}_title`]) || title || seo.defaultTitle || defaultBrandTitle;
  const d = (page && seo[`${page}_desc`]) || description || seo.defaultDescription || '';
  const k = (page && seo[`${page}_keywords`]) || keywords || seo.defaultKeywords || '';
  const rawImg = image || seo.ogImage || '/matshakti-logo.png';
  const img = rawImg.startsWith('http') ? rawImg : `${window.location.origin}${assetUrl(rawImg)}`;

  useEffect(() => {
    document.title = t;
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    const set = (attr, key, val) => {
      if (!val) return;
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
      el.setAttribute('content', val);
    };

    set('name', 'description', d);
    if (k) set('name', 'keywords', k);
    set('name', 'robots', 'index, follow');
    set('property', 'og:type', 'website');
    set('property', 'og:site_name', brandName);
    set('property', 'og:title', t);
    set('property', 'og:description', d);
    set('property', 'og:image', img);
    set('property', 'og:url', canonicalUrl);
    set('name', 'twitter:card', 'summary_large_image');
    set('name', 'twitter:title', t);
    set('name', 'twitter:description', d);
    set('name', 'twitter:image', img);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ld = document.getElementById('matshakti-ld-json');
    if (!ld) {
      ld = document.createElement('script');
      ld.id = 'matshakti-ld-json';
      ld.type = 'application/ld+json';
      document.head.appendChild(ld);
    }
    const sameAs = ['facebook', 'instagram', 'youtube', 'x', 'linkedin'].map((s) => site?.[s]).filter(Boolean);
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: brandName,
      url: window.location.origin,
      description: d || seo.defaultDescription || 'End-to-end election campaign management.',
      telephone: site?.phone || '+91 98765 43210',
      email: site?.email || 'info@matshakti.in',
      address: {
        '@type': 'PostalAddress',
        streetAddress: site?.address || 'New Delhi, India',
        addressCountry: 'IN',
      },
      ...(sameAs.length > 0 ? { sameAs } : {}),
    });

    const favUrl = site?.favicon ? assetUrl(site.favicon) : '/favicon.png?v=3';
    const favLinks = document.querySelectorAll("link[rel*='icon']");
    if (favLinks.length > 0) {
      favLinks.forEach((l) => {
        if (!favUrl.toLowerCase().includes('.ico') && l.getAttribute('type') === 'image/x-icon') {
          l.setAttribute('type', 'image/png');
        }
        l.href = favUrl;
      });
    } else {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/png';
      link.href = favUrl;
      document.head.appendChild(link);
    }
  }, [t, d, k, img, brandName, site, seo.defaultDescription]);
  return null;
}
