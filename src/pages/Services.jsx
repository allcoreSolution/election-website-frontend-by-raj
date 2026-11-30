import { useEffect, useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  PhoneCall,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { PageHero, PageStatsStrip, Section, Seo, Skeleton, Empty, Reveal } from '../components/common/ui';
import ServiceCard from '../components/cards/ServiceCard';
import useFetch from '../hooks/useFetch';
import { useSettings } from '../context/SettingsContext';
import { assetUrl } from '../services/api';
import { Icon } from '../utils/icons';
import { getServiceImage } from '../utils/serviceImages';

const categories = [
  { id: 'all', label: 'All Services (12)' },
  { id: 'research', label: 'Research & Data', keywords: ['research', 'survey', 'analysis'] },
  { id: 'strategy', label: 'Strategy & Narrative', keywords: ['strategy', 'communication', 'creative'] },
  { id: 'ground', label: 'Ground Cadre & Booth', keywords: ['ground', 'event', 'rally', 'volunteer', 'booth', 'election-day'] },
  { id: 'digital', label: 'Digital & Media', keywords: ['digital', 'media', 'social'] }
];

export default function Services() {
  const { site } = useSettings();
  const { data, loading, error } = useFetch('/services?limit=50');
  const [params] = useSearchParams();
  const [sel, setSel] = useState(0);
  const [activeCat, setActiveCat] = useState('all');

  const items = data?.items || [];

  useEffect(() => {
    const sParam = params.get('s');
    if (sParam && items.length > 0) {
      const idx = items.findIndex((x) => x.slug === sParam);
      if (idx >= 0) setSel(idx);
    }
  }, [data, params]);

  const filteredItems = useMemo(() => {
    if (activeCat === 'all') return items;
    const cat = categories.find((c) => c.id === activeCat);
    if (!cat?.keywords) return items;
    return items.filter((s) => {
      const slugLower = (s.slug || '').toLowerCase();
      const titleLower = (s.title || '').toLowerCase();
      return cat.keywords.some((k) => slugLower.includes(k) || titleLower.includes(k));
    });
  }, [items, activeCat]);

  const activeService = items[sel] || items[0];

  return (
    <>
      <Seo 
        page="services" 
        title="Election Campaign Services | Janmat360" 
        description="Comprehensive election campaign management services: research, surveys, ground operations, booth management, and digital war rooms."
      />

      {/* Modern Page Hero */}
      <PageHero 
        badge="360° CAMPAIGN CAPABILITIES"
        title="Full-Spectrum Election Warfare & Campaign Services" 
        text="Twelve specialized campaign verticals engineered to convert micro-booth voter sentiment into decisive electoral mandates." 
        crumbs={[['Services']]} 
      />

      {/* Quick Credentials Strip */}
      <PageStatsStrip stats={[
        { value: '12 Verticals', label: 'End-to-End Capabilities' },
        { value: '180+', label: 'Campaigns Steered' },
        { value: '94.8%', label: 'Seat Accuracy' },
        { value: '100%', label: 'Strict Confidentiality' },
      ]} />

      {/* Services Section */}
      <Section className="bg-slate-50 !py-12">
        {error ? (
          <Empty text="Could not load services. Please refresh the page." />
        ) : loading ? (
          <div className="space-y-6">
            <Skeleton className="h-20" />
            <Skeleton className="h-96" />
          </div>
        ) : items.length === 0 ? (
          <Empty text="No services currently listed." />
        ) : (
          <>
            {/* Interactive Selector Pill Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <SlidersHorizontal size={14} className="text-orange" />
                  Select Vertical to Inspect Details
                </span>
                <span className="text-xs text-orange font-semibold">12 Core Capabilities</span>
              </div>

              {/* Service Carousel/Selector Chips */}
              <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none" role="tablist">
                {items.map((x, i) => (
                  <button
                    key={x._id}
                    onClick={() => setSel(i)}
                    role="tab"
                    aria-selected={i === sel}
                    className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition shadow-sm ${
                      i === sel
                        ? 'border-orange bg-navy text-white ring-2 ring-orange/30'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-orange hover:bg-orange/5'
                    }`}
                  >
                    <Icon name={x.icon} size={16} className={i === sel ? 'text-orange' : 'text-slate-400'} />
                    <span className="whitespace-nowrap">{x.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Deep-Dive Spotlight Card */}
            {activeService && (
              <motion.div
                key={activeService._id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl"
              >
                <div className="grid lg:grid-cols-12">
                  
                  {/* Left Column: Real Photo & Metric Badges */}
                  <div className="relative min-h-[300px] lg:col-span-5 lg:min-h-full">
                    <img
                      src={activeService.image ? assetUrl(activeService.image) : getServiceImage(activeService)}
                      alt={activeService.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

                    {/* Overlay Badges */}
                    <div className="absolute top-4 left-4">
                      <span className="rounded-full bg-orange px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-md">
                        FEATURED VERTICAL
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <div className="flex items-center gap-2 text-xs font-semibold text-orange">
                        <Icon name={activeService.icon} size={18} />
                        <span>FIELD-PROVEN CAPABILITY</span>
                      </div>
                      <h3 className="mt-1 font-heading text-2xl font-extrabold !text-white leading-tight">
                        {activeService.title}
                      </h3>
                      <p className="mt-2 text-xs text-slate-300 line-clamp-2">
                        {activeService.short}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Execution Details */}
                  <div className="p-6 md:p-8 lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                          TACTICAL EXECUTION SCOPE
                        </span>
                        <Link 
                          to={`/services/${activeService.slug}`} 
                          className="text-xs font-bold text-orange hover:underline flex items-center gap-1"
                        >
                          Full Blueprint <ChevronRight size={14} />
                        </Link>
                      </div>

                      <h2 className="mt-3 text-2xl md:text-3xl font-extrabold text-navy">
                        {activeService.title}
                      </h2>
                      <p className="mt-2 text-sm text-muted leading-relaxed">
                        {activeService.overview || activeService.short}
                      </p>

                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {/* What We Do */}
                        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-navy flex items-center gap-1.5 mb-2.5">
                            <span className="grid h-5 w-5 place-items-center rounded bg-orange/10 text-orange">
                              <Check size={12} />
                            </span>
                            What We Execute
                          </h4>
                          <ul className="space-y-1.5 text-xs text-slate-600">
                            {activeService.whatWeDo?.slice(0, 4).map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-orange shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Deliverables */}
                        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-navy flex items-center gap-1.5 mb-2.5">
                            <span className="grid h-5 w-5 place-items-center rounded bg-orange/10 text-orange">
                              <CheckCircle2 size={12} />
                            </span>
                            Key Deliverables
                          </h4>
                          <ul className="space-y-1.5 text-xs text-slate-600">
                            {activeService.deliverables?.slice(0, 4).map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Link
                          to={`/book-consultation?service=${encodeURIComponent(activeService.title)}`}
                          className="btn btn-primary shadow-md shadow-orange/20"
                        >
                          Book Strategy Session <ArrowRight size={16} />
                        </Link>
                        <Link
                          to={`/services/${activeService.slug}`}
                          className="btn btn-ghost"
                        >
                          Read Case Details
                        </Link>
                      </div>
                      <span className="text-xs text-slate-400">
                        100% Confidential War Room Setup
                      </span>
                    </div>

                  </div>

                </div>
              </motion.div>
            )}

            {/* Category Filter for Full Grid */}
            <div className="mt-16">
              <div className="max-w-2xl mx-auto text-center mb-8">
                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-navy">All 12 Campaign Verticals</h3>
                <p className="text-xs sm:text-sm text-muted mt-1">Explore individual capabilities designed for multi-tiered Indian elections.</p>

                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setActiveCat(c.id)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        activeCat === c.id
                          ? 'bg-orange text-white shadow-sm'
                          : 'bg-white text-slate-600 border border-slate-200 hover:border-orange'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Full Services Grid with Real Photos */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((s) => (
                  <Reveal key={s._id}>
                    <ServiceCard s={s} />
                  </Reveal>
                ))}
              </div>
            </div>
          </>
        )}
      </Section>

      {/* The 360° Integration Flywheel */}
      <Section className="bg-white" title="How the 12 Verticals Integrate" sub="No vertical operates alone. Real campaigns win when data, digital and ground converge.">
        <div className="grid gap-6 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
            <span className="font-heading text-2xl font-extrabold text-orange">01</span>
            <h4 className="mt-2 text-base font-bold text-navy">Research Informs Message</h4>
            <p className="mt-2 text-xs text-muted leading-relaxed">Surveys and public opinion polls reveal real public grievances, defining what the candidate must speak.</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
            <span className="font-heading text-2xl font-extrabold text-orange">02</span>
            <h4 className="mt-2 text-base font-bold text-navy">Digital Amplifies Ground</h4>
            <p className="mt-2 text-xs text-muted leading-relaxed">Every rally, padyatra, and local speech is packaged into viral WhatsApp reels within 60 minutes.</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
            <span className="font-heading text-2xl font-extrabold text-orange">03</span>
            <h4 className="mt-2 text-base font-bold text-navy">Cadre Verifies Reach</h4>
            <p className="mt-2 text-xs text-muted leading-relaxed">Panna Pramukhs track whether campaign promises and candidate letters reached every household.</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
            <span className="font-heading text-2xl font-extrabold text-orange">04</span>
            <h4 className="mt-2 text-base font-bold text-navy">GOTV Converts into Votes</h4>
            <p className="mt-2 text-xs text-muted leading-relaxed">Polling day war room tracks turnout hour-by-hour to ensure targeted voters cast their ballot.</p>
          </div>
        </div>
      </Section>

      {/* Closing CTA */}
      <Section className="py-10 bg-slate-50">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#040e1f] via-navy to-[#113264] p-8 md:p-12 text-white shadow-xl">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-orange/20 blur-3xl pointer-events-none" />
          
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="rounded-full bg-orange/20 px-3 py-1 text-xs font-semibold text-orange border border-orange/30">
                CUSTOM CAMPAIGN BLUEPRINT
              </span>
              <h2 className="mt-3 text-3xl font-extrabold !text-white md:text-4xl">
                Need a Custom Combination of Services?
              </h2>
              <p className="mt-2 text-slate-300 text-sm md:text-base leading-relaxed">
                Whether you need full 360° campaign management or specific modules like Panna Pramukh training or Digital War Room, we craft bespoke deployment plans.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/book-consultation" className="btn btn-primary shadow-lg shadow-orange/30 px-6 py-3.5">
                Request Tailored Scope
              </Link>
              <a href={`tel:${site.phone}`} className="btn btn-outline px-5 py-3.5 flex items-center gap-2">
                <PhoneCall size={16} /> Hotline: {site.phone}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
