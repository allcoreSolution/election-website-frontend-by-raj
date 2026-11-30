import { useEffect, useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { 
  Save, ShieldCheck, Globe, PenSquare, Sparkles, ExternalLink, 
  Search, SlidersHorizontal, Phone, Mail, MapPin, Share2, 
  CheckCircle2, AlertCircle, Eye, Info, Layers, Users, 
  Briefcase, CalendarCheck, MessageSquareQuote, Check
} from 'lucide-react';
import { SETTINGS } from '../config';
import FieldInput from '../components/FieldInput';
import api, { errMsg } from '../../services/api';
import { useToast } from '../../context/ToastContext';

// Helper for SEO page configuration
const SEO_SECTIONS = [
  {
    id: 'global',
    name: 'Global & OpenGraph',
    icon: Globe,
    description: 'Default fallback title, description, and social share thumbnail (OG image)',
    fields: [
      { name: 'defaultTitle', label: 'Default Meta Title', placeholder: 'Janmat360 | India’s Premier Political Consulting & War Room Desk' },
      { name: 'defaultDescription', label: 'Default Meta Description', type: 'textarea', placeholder: 'Election strategy, booth mobilization, caste demographic analysis, and 360-degree political campaign intelligence.' },
      { name: 'ogImage', label: 'Default Social Share Image (1200x630px)', type: 'image' }
    ]
  },
  {
    id: 'core',
    name: 'Core Pages',
    icon: Layers,
    description: 'Meta titles and search snippets for main public landing pages',
    fields: [
      { page: 'home', label: 'Home Page', path: '/' },
      { page: 'about', label: 'About Us', path: '/about' },
      { page: 'services', label: 'Services & Verticals', path: '/services' },
      { page: 'work', label: 'Case Studies / Victories', path: '/work' },
    ]
  },
  {
    id: 'outreach',
    name: 'Outreach & Intake',
    icon: Users,
    description: 'Meta titles for team, recruitment, direct hotline, and bookings',
    fields: [
      { page: 'team', label: 'War Room Cadre (Team)', path: '/team' },
      { page: 'careers', label: 'Talent & Careers', path: '/careers' },
      { page: 'contact', label: 'Contact & Inquiries', path: '/contact' },
      { page: 'consultation', label: 'Strategy Consultations', path: '/consultation' },
    ]
  }
];

// --- Specialized SEO Management View ---
function SeoManager({ initial }) {
  const toast = useToast();
  const { register, handleSubmit, setValue, watch, formState: { isSubmitting } } = useForm({ defaultValues: initial || {} });
  const [activeSeoTab, setActiveSeoTab] = useState('global');
  const [previewPage, setPreviewPage] = useState('default');

  const watchedValues = watch();

  const save = async (value) => {
    try {
      await api.put('/settings/seo', { value });
      toast.success('SEO Meta architecture updated successfully');
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  // Determine current simulated snippet values
  const currentTitle = previewPage === 'default' 
    ? (watchedValues.defaultTitle || 'Janmat360 | India’s Premier Political Consulting & War Room Desk')
    : (watchedValues[`${previewPage}_title`] || watchedValues.defaultTitle || `Janmat360 - ${previewPage.toUpperCase()} Portal`);

  const currentDesc = previewPage === 'default'
    ? (watchedValues.defaultDescription || 'Election strategy, booth mobilization, caste demographic analysis, and 360-degree political campaign intelligence across India.')
    : (watchedValues[`${previewPage}_desc`] || watchedValues.defaultDescription || 'Strategic battleground management, voter sentiment intelligence, and micro-booth execution.');

  const currentSlug = previewPage === 'default' ? '' : previewPage;

  return (
    <form onSubmit={handleSubmit(save)} className="space-y-6">
      {/* Live Google Search Result Simulator (SERP Preview) */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-orange/10 text-orange flex items-center justify-center font-bold text-xs">
              <Eye size={16} />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-navy flex items-center gap-2">
                <span>Google SERP Live Simulator</span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                  Real-time Preview
                </span>
              </h2>
              <p className="text-[11px] text-muted">See how your link appears to voters and party leadership in search engines</p>
            </div>
          </div>

          {/* Page Simulator Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Preview Target:</span>
            <select
              value={previewPage}
              onChange={(e) => setPreviewPage(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-navy focus:border-orange focus:bg-white focus:outline-hidden"
            >
              <option value="default">Global Site Default</option>
              <option value="home">Home Page (/)</option>
              <option value="about">About Page (/about)</option>
              <option value="services">Services Page (/services)</option>
              <option value="work">Case Studies (/work)</option>
              <option value="team">Team Page (/team)</option>
              <option value="careers">Careers Page (/careers)</option>
              <option value="contact">Contact Page (/contact)</option>
              <option value="consultation">Consultation Page (/consultation)</option>
            </select>
          </div>
        </div>

        {/* Realistic Google Search Card */}
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5 max-w-2xl">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="h-5 w-5 rounded-full bg-orange flex items-center justify-center text-[10px] font-black text-white shadow-xs">
              J
            </div>
            <div className="text-[12px] text-[#202124] leading-none font-medium truncate">
              janmat360.in <span className="text-slate-400 font-normal">› {currentSlug || 'home'}</span>
            </div>
          </div>
          <h3 className="text-base sm:text-lg font-medium text-[#1a0dab] hover:underline cursor-pointer leading-snug line-clamp-1">
            {currentTitle}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#4d5156] leading-relaxed line-clamp-2">
            {currentDesc}
          </p>

          {/* Character Length Indicators */}
          <div className="mt-3.5 flex flex-wrap items-center gap-4 border-t border-slate-200/60 pt-2 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500">Title Length:</span>
              <span className={`font-bold ${currentTitle.length > 60 ? 'text-amber-600' : 'text-emerald-600'}`}>
                {currentTitle.length} / 60 chars
              </span>
              {currentTitle.length > 60 && <span className="text-[10px] text-amber-500">(May truncate in mobile SERP)</span>}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500">Description Length:</span>
              <span className={`font-bold ${currentDesc.length > 160 ? 'text-amber-600' : 'text-emerald-600'}`}>
                {currentDesc.length} / 160 chars
              </span>
              {currentDesc.length > 160 && <span className="text-[10px] text-amber-500">(Search engines usually show up to 160)</span>}
            </div>
          </div>
        </div>
      </div>

      {/* SEO Section Tabs Navigation */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200/90 shadow-xs">
        {SEO_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSeoTab === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSeoTab(sec.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                isActive
                  ? 'bg-orange text-white shadow-sm shadow-orange/30'
                  : 'text-slate-600 hover:text-navy hover:bg-slate-100'
              }`}
            >
              <Icon size={14} />
              <span>{sec.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-6">
        {activeSeoTab === 'global' && (
          <div className="space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-navy flex items-center gap-2">
                <Globe size={15} className="text-orange" />
                <span>Global Fallback & Social Sharing (OG Tags)</span>
              </h3>
              <p className="text-[11px] text-muted">Used whenever a specific page does not declare custom meta overrides</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="label">Global Default Title</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Janmat360 | India’s Premier Political Consulting & War Room Desk"
                  {...register('defaultTitle')}
                />
              </div>

              <div>
                <label className="label">Global Default Meta Description</label>
                <textarea
                  rows={3}
                  className="input"
                  placeholder="Election strategy, booth mobilization, caste demographic analysis, and 360-degree political campaign intelligence."
                  {...register('defaultDescription')}
                />
              </div>

              <div>
                <label className="label">Default Social Share Thumbnail (OG Image)</label>
                <FieldInput
                  f={{ name: 'ogImage', label: 'Social Share Image', type: 'image' }}
                  register={register}
                  setValue={setValue}
                  watch={watch}
                  errors={{}}
                />
                <p className="mt-1 text-[11px] text-muted">Recommended dimension: 1200 x 630 pixels. Appears when shared on WhatsApp, Facebook, or X.</p>
              </div>
            </div>
          </div>
        )}

        {activeSeoTab === 'core' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-navy flex items-center gap-2">
                <Layers size={15} className="text-orange" />
                <span>Core Landing Pages Meta Settings</span>
              </h3>
              <p className="text-[11px] text-muted">Customize the title and meta snippet for your primary traffic drivers</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                { key: 'home', title: 'Home Page', path: '/' },
                { key: 'about', title: 'About Us', path: '/about' },
                { key: 'services', title: 'Services & Verticals', path: '/services' },
                { key: 'work', title: 'Victories & Case Studies', path: '/work' },
              ].map((p) => (
                <div key={p.key} className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
                    <span className="text-xs font-bold text-navy">{p.title}</span>
                    <span className="text-[11px] font-mono font-semibold text-orange bg-orange/10 px-2 py-0.5 rounded-md">
                      {p.path}
                    </span>
                  </div>
                  <div>
                    <label className="label text-[11px]">Page Title</label>
                    <input
                      type="text"
                      className="input text-xs"
                      placeholder={`e.g. ${p.title} | Janmat360`}
                      {...register(`${p.key}_title`)}
                    />
                  </div>
                  <div>
                    <label className="label text-[11px]">Page Meta Description</label>
                    <textarea
                      rows={2}
                      className="input text-xs"
                      placeholder={`Search snippet for ${p.title.toLowerCase()}...`}
                      {...register(`${p.key}_desc`)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSeoTab === 'outreach' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-navy flex items-center gap-2">
                <Users size={15} className="text-orange" />
                <span>Mobilization & Direct Intake Pages</span>
              </h3>
              <p className="text-[11px] text-muted">SEO optimization for candidate booking portals, job board, and cadre roster</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                { key: 'team', title: 'War Room Cadre', path: '/team' },
                { key: 'careers', title: 'Careers & Recruitment', path: '/careers' },
                { key: 'contact', title: 'Contact Desk', path: '/contact' },
                { key: 'consultation', title: 'Candidate Consultations', path: '/consultation' },
              ].map((p) => (
                <div key={p.key} className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
                    <span className="text-xs font-bold text-navy">{p.title}</span>
                    <span className="text-[11px] font-mono font-semibold text-orange bg-orange/10 px-2 py-0.5 rounded-md">
                      {p.path}
                    </span>
                  </div>
                  <div>
                    <label className="label text-[11px]">Page Title</label>
                    <input
                      type="text"
                      className="input text-xs"
                      placeholder={`e.g. ${p.title} | Janmat360`}
                      {...register(`${p.key}_title`)}
                    />
                  </div>
                  <div>
                    <label className="label text-[11px]">Page Meta Description</label>
                    <textarea
                      rows={2}
                      className="input text-xs"
                      placeholder={`Search snippet for ${p.title.toLowerCase()}...`}
                      {...register(`${p.key}_desc`)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Global Save Action Bar */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span>Canonical tags and robots indexing auto-synchronized</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-xl bg-orange px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-orange/30 hover:bg-orange/90 disabled:opacity-50 transition-all cursor-pointer"
          >
            <Save size={14} />
            <span>{isSubmitting ? 'Saving SEO Meta…' : 'Save SEO Meta Architecture'}</span>
          </button>
        </div>
      </div>
    </form>
  );
}

// --- Specialized Website Settings View ---
function SiteSettingsManager({ initial }) {
  const toast = useToast();
  const { register, handleSubmit, setValue, watch, formState: { isSubmitting } } = useForm({ defaultValues: initial || {} });

  const watched = watch();

  const save = async (value) => {
    try {
      await api.put('/settings/site', { value });
      toast.success('Website operational coordinates saved successfully');
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  return (
    <form onSubmit={handleSubmit(save)} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        
        {/* Card 1: Official War Room Coordinates */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-navy flex items-center gap-2">
                <Phone size={16} className="text-orange" />
                <span>Headquarters & Operational Hotline</span>
              </h2>
              <p className="text-[11px] text-muted">Public contact details displayed across site footer and headers</p>
            </div>
            <span className="rounded-lg bg-orange/10 px-2.5 py-0.5 text-[10px] font-bold text-orange uppercase tracking-wider">
              Hotline
            </span>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="label flex items-center gap-1.5">
                <Phone size={13} className="text-slate-400" />
                <span>War Room Hotline Number</span>
              </label>
              <input
                type="text"
                className="input"
                placeholder="+91 98765 43210 / 011-2345678"
                {...register('phone')}
              />
            </div>

            <div>
              <label className="label flex items-center gap-1.5">
                <Mail size={13} className="text-slate-400" />
                <span>Strategic Dispatch Email</span>
              </label>
              <input
                type="email"
                className="input"
                placeholder="warroom@janmat360.in"
                {...register('email')}
              />
            </div>

            <div>
              <label className="label flex items-center gap-1.5">
                <MapPin size={13} className="text-slate-400" />
                <span>Physical Headquarters / War Room Location</span>
              </label>
              <input
                type="text"
                className="input"
                placeholder="4th Floor, Janmat Tower, Ring Road, New Delhi 110001"
                {...register('address')}
              />
            </div>

            <div>
              <label className="label flex items-center gap-1.5">
                <Sparkles size={13} className="text-slate-400" />
                <span>Brand Mission Tagline</span>
              </label>
              <textarea
                rows={2}
                className="input"
                placeholder="360° Political Intelligence, Micro-Booth Strategy & Electoral Victory Engineering."
                {...register('tagline')}
              />
            </div>
          </div>
        </div>

        {/* Card 2: Social Media & Broadcast Nodes */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-navy flex items-center gap-2">
                <Share2 size={16} className="text-orange" />
                <span>Strategic Social Broadcast Channels</span>
              </h2>
              <p className="text-[11px] text-muted">External social handles connected to candidate outreach and PR</p>
            </div>
            <span className="rounded-lg bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 uppercase tracking-wider border border-emerald-200">
              Live Handles
            </span>
          </div>

          <div className="space-y-3">
            {[
              { key: 'facebook', label: 'Facebook Page URL', color: 'text-blue-600', placeholder: 'https://facebook.com/janmat360' },
              { key: 'instagram', label: 'Instagram Handle URL', color: 'text-pink-600', placeholder: 'https://instagram.com/janmat360' },
              { key: 'youtube', label: 'YouTube Official Channel', color: 'text-red-600', placeholder: 'https://youtube.com/@janmat360' },
              { key: 'x', label: 'X (Twitter) War Room Handle', color: 'text-slate-900', placeholder: 'https://x.com/janmat360' },
              { key: 'linkedin', label: 'LinkedIn Enterprise Page', color: 'text-sky-700', placeholder: 'https://linkedin.com/company/janmat360' },
            ].map((s) => {
              const url = watched[s.key];
              return (
                <div key={s.key}>
                  <div className="flex items-center justify-between mb-1">
                    <label className={`label !mb-0 font-bold ${s.color}`}>
                      {s.label}
                    </label>
                    {url && (
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-orange hover:underline inline-flex items-center gap-0.5"
                      >
                        <span>Test Link</span>
                        <ExternalLink size={10} />
                      </a>
                    )}
                  </div>
                  <input
                    type="url"
                    className="input text-xs"
                    placeholder={s.placeholder}
                    {...register(s.key)}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Save Action Row */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <ShieldCheck size={14} className="text-emerald-500" />
          <span>Footer links and candidate communication forms sync instantly upon saving</span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-orange px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-orange/30 hover:bg-orange/90 disabled:opacity-50 transition-all cursor-pointer"
        >
          <Save size={14} />
          <span>{isSubmitting ? 'Saving Settings…' : 'Save Operational Settings'}</span>
        </button>
      </div>
    </form>
  );
}

// --- Standard Generic Group for Content & Other Views ---
function ContentGroup({ g, initial }) {
  const toast = useToast();
  const { register, handleSubmit, setValue, watch, formState: { isSubmitting } } = useForm({ defaultValues: initial });

  const save = async (value) => {
    try {
      await api.put(`/settings/${g.key}`, { value });
      toast.success(`${g.title} saved successfully`);
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  return (
    <form onSubmit={handleSubmit(save)} className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-5">
      <div className="border-b border-slate-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-navy flex items-center gap-2">
            <span>{g.title}</span>
          </h2>
          <p className="text-[11px] text-muted mt-0.5">Edit headlines, copy, narrative text, and display parameters</p>
        </div>
        <div className="flex items-center gap-2">
          {g.key === 'home' && (
            <a href="/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:text-orange">
              <span>Preview Home</span>
              <ExternalLink size={11} />
            </a>
          )}
          {g.key === 'about' && (
            <a href="/about" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:text-orange">
              <span>Preview About</span>
              <ExternalLink size={11} />
            </a>
          )}
          <span className="rounded-lg bg-orange/10 px-2.5 py-0.5 text-[11px] font-bold text-orange border border-orange/20 uppercase tracking-wider">
            {g.key}
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {g.fields.map((f) => (
          <div key={f.name} className={f.type === 'textarea' || f.type === 'image' ? 'md:col-span-2' : ''}>
            <FieldInput f={f} register={register} setValue={setValue} watch={watch} errors={{}} />
          </div>
        ))}
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] text-muted flex items-center gap-1">
          <ShieldCheck size={13} className="text-emerald-500" />
          <span>Real-time persistence enabled</span>
        </span>
        <button
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-5 py-2 text-xs font-bold text-white shadow-sm shadow-orange/30 hover:bg-orange/90 disabled:opacity-50 transition-all cursor-pointer"
          disabled={isSubmitting}
        >
          <Save size={14} />
          <span>{isSubmitting ? 'Saving changes…' : `Save ${g.title}`}</span>
        </button>
      </div>
    </form>
  );
}

// --- Main SettingsPage Component ---
export default function SettingsPage({ kind }) {
  const cfg = SETTINGS[kind];
  const [vals, setVals] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    api.get('/settings')
      .then((r) => setVals(r.data))
      .catch(() => setVals({}));
  }, []);

  if (!vals) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-muted text-xs font-bold">
        <div className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-orange animate-ping" />
          <span>Loading configuration desk…</span>
        </div>
      </div>
    );
  }

  // Choose specialized banner copy depending on kind
  const bannerConfig = {
    seo: {
      tag: 'SEARCH ENGINE OPTIMIZATION & SERP PROTOCOL',
      title: 'SEO & Meta Architecture',
      desc: 'Configure canonical page titles, meta descriptions, Open Graph preview tags, and search bot indexing across all electoral portals.',
    },
    settings: {
      tag: 'WAR ROOM IDENTITY & TELEMETRY NODES',
      title: 'Website & Operational Settings',
      desc: 'Configure central helpline coordinates, official headquarters address, verified brand tagline, and outbound social broadcasting channels.',
    },
    content: {
      tag: 'NARRATIVE & DISPATCH REPOSITORY',
      title: 'Website Content & Copy Management',
      desc: 'Configure war room headlines, hero text, core value points, and verified campaign numbers.',
    }
  }[kind] || {
    tag: 'CONFIGURATION MANAGEMENT',
    title: cfg.title,
    desc: 'Manage operational parameters and global parameters.',
  };

  const displayedGroups = activeTab === 'all' 
    ? cfg.groups 
    : cfg.groups.filter((g) => g.key === activeTab);

  return (
    <div className="space-y-6">
      {/* Executive Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#030914] via-[#07172e] to-[#0b244d] p-6 text-white shadow-xl border border-white/10">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-orange/15 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-orange backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse" />
              <span>{bannerConfig.tag}</span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{bannerConfig.title}</h1>
            <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
              {bannerConfig.desc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all shadow-sm"
            >
              <span>Preview Live Site</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </div>

      {/* RENDER DEDICATED VIEW BY KIND */}
      {kind === 'seo' ? (
        <SeoManager initial={vals.seo || {}} />
      ) : kind === 'settings' ? (
        <SiteSettingsManager initial={vals.site || {}} />
      ) : (
        <>
          {/* Tabs navigation for Content */}
          {cfg.groups.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-2 rounded-2xl border border-slate-200/90 shadow-xs">
              <button
                onClick={() => setActiveTab('all')}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  activeTab === 'all'
                    ? 'bg-orange text-white shadow-sm'
                    : 'text-slate-600 hover:text-navy hover:bg-slate-100'
                }`}
              >
                All Sections ({cfg.groups.length})
              </button>
              {cfg.groups.map((g) => (
                <button
                  key={g.key}
                  onClick={() => setActiveTab(g.key)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                    activeTab === g.key
                      ? 'bg-orange text-white shadow-sm'
                      : 'text-slate-600 hover:text-navy hover:bg-slate-100'
                  }`}
                >
                  {g.title}
                </button>
              ))}
            </div>
          )}

          {/* Render Active Groups */}
          <div className="space-y-6">
            {displayedGroups.map((g) => (
              <ContentGroup key={g.key} g={g} initial={vals[g.key] || {}} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
