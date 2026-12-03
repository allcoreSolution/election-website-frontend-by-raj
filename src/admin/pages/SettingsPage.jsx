import { useEffect, useState, useMemo, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { 
  Save, ShieldCheck, Globe, PenSquare, Sparkles, ExternalLink, 
  Search, SlidersHorizontal, Phone, Mail, MapPin, Share2, 
  CheckCircle2, AlertCircle, Eye, Info, Layers, Users, 
  Briefcase, CalendarCheck, MessageSquareQuote, Check,
  Upload, Image as ImageIcon, Trash2, MessageCircle, Clock,
  Building2, Compass, Radio
} from 'lucide-react';
import { SETTINGS } from '../config';
import FieldInput from '../components/FieldInput';
import api, { errMsg, assetUrl } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useSettings } from '../../context/SettingsContext';

// Helper for SEO page configuration
const SEO_SECTIONS = [
  {
    id: 'global',
    name: 'Global & OpenGraph',
    icon: Globe,
    description: 'Default fallback title, description, and social share thumbnail (OG image)',
    fields: [
      { name: 'defaultTitle', label: 'Default Meta Title', placeholder: 'MatShakti | India’s Premier Political Consulting & War Room Desk' },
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
  const { updateSettingGroup, reloadSettings } = useSettings();
  const { register, handleSubmit, setValue, watch, reset, formState: { isSubmitting } } = useForm({ defaultValues: initial || {} });
  const [activeSeoTab, setActiveSeoTab] = useState('global');
  const [previewPage, setPreviewPage] = useState('default');

  useEffect(() => {
    if (initial && Object.keys(initial).length > 0) {
      reset(initial);
    }
  }, [initial, reset]);

  const watchedValues = watch();

  const save = async (value) => {
    try {
      await api.put('/settings/seo', { value });
      if (updateSettingGroup) updateSettingGroup('seo', value);
      if (reloadSettings) reloadSettings();
      toast.success('SEO Meta architecture updated successfully');
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  // Determine current simulated snippet values
  const currentTitle = previewPage === 'default' 
    ? (watchedValues.defaultTitle || 'MatShakti | India’s Premier Political Consulting & War Room Desk')
    : (watchedValues[`${previewPage}_title`] || watchedValues.defaultTitle || `MatShakti - ${previewPage.toUpperCase()} Portal`);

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
              M
            </div>
            <div className="text-[12px] text-[#202124] leading-none font-medium truncate">
              matshakti.in <span className="text-slate-400 font-normal">› {currentSlug || 'home'}</span>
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
                  placeholder="MatShakti | India’s Premier Political Consulting & War Room Desk"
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
                <label className="label">Global SEO Keywords (comma-separated)</label>
                <input
                  type="text"
                  className="input"
                  placeholder="MatShakti, election campaign management, political consulting India, gram panchayat election strategy, booth management, voter survey"
                  {...register('defaultKeywords')}
                />
                <p className="mt-1 text-[11px] text-muted">Used for search engine indexing across pages without custom keyword overrides.</p>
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
                      placeholder={`e.g. ${p.title} | MatShakti`}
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
                  <div>
                    <label className="label text-[11px]">Page Keywords (Optional)</label>
                    <input
                      type="text"
                      className="input text-xs"
                      placeholder={`e.g. ${p.title.toLowerCase()}, matshakti, election strategy`}
                      {...register(`${p.key}_keywords`)}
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
                      placeholder={`e.g. ${p.title} | MatShakti`}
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
                  <div>
                    <label className="label text-[11px]">Page Keywords (Optional)</label>
                    <input
                      type="text"
                      className="input text-xs"
                      placeholder={`e.g. ${p.title.toLowerCase()}, matshakti, political advisory`}
                      {...register(`${p.key}_keywords`)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Global Save Action Bar */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span>Canonical tags, JSON-LD schema,</span>
            </span>
            <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="font-mono font-semibold text-orange hover:underline">sitemap.xml</a>
            <span>&amp;</span>
            <a href="/robots.txt" target="_blank" rel="noreferrer" className="font-mono font-semibold text-orange hover:underline">robots.txt</a>
            <span>active</span>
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

// --- Logo & Media Uploader Component ---
function LogoUploader({ value, onChange, label, hint, dimensions }) {
  const toast = useToast();
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    setUploading(true);
    try {
      const r = await api.post('/media/upload', fd);
      onChange(r.data.url);
      toast.success(`${label} uploaded successfully`);
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-navy flex items-center gap-1.5">
          <ImageIcon size={14} className="text-orange" />
          <span>{label}</span>
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-[11px] text-red-500 hover:text-red-700 font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Trash2 size={12} />
            <span>Remove</span>
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
        {/* Visual Preview Box */}
        <div className="h-16 w-32 rounded-xl border-2 border-dashed border-slate-300 bg-white flex items-center justify-center p-2 overflow-hidden shrink-0 shadow-2xs">
          {value ? (
            <img src={assetUrl(value)} alt="Preview" className="h-full w-full object-contain" />
          ) : (
            <div className="text-[10px] text-slate-400 text-center font-semibold">No Image Set</div>
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Paste Image URL or upload from your device"
              className="input text-xs flex-1"
            />
            <label className="btn btn-ghost !py-2 !px-3 shrink-0 cursor-pointer text-xs font-semibold inline-flex items-center gap-1.5">
              <Upload size={14} className="text-orange" />
              <span>{uploading ? 'Uploading…' : 'Upload'}</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml,image/x-icon"
                className="hidden"
                disabled={uploading}
                onChange={handleUpload}
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between text-[11px] text-muted">
            <span>{hint || 'Supports PNG, SVG, JPG, or WEBP.'}</span>
            {dimensions && <span className="font-medium text-slate-500">Rec: {dimensions}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Specialized Website Settings View ---
function SiteSettingsManager({ initial }) {
  const toast = useToast();
  const { updateSettingGroup, reloadSettings } = useSettings();
  const [activeTab, setActiveTab] = useState('brand');
  
  const siteDefaults = {
    name: 'MatShakti',
    subname: 'STRATEGY • CONNECT • EMPOWER',
    logo: '/matshakti-logo-light.png',
    favicon: '/favicon.png?v=4',
    phone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    email: 'info@matshakti.in',
    altEmail: '',
    address: 'New Delhi, India',
    hours: '24/7 Strategic War Room Desk',
    tagline: 'सशक्त भारत, सशक्त लोकतंत्र — End-to-end election campaign solutions: from research and strategy to on-ground execution and election-day management.',
    mapsUrl: '',
    facebook: '',
    instagram: '',
    youtube: '',
    x: '',
    linkedin: '',
  };

  const { register, handleSubmit, setValue, watch, reset, formState: { isSubmitting } } = useForm({
    defaultValues: {
      ...siteDefaults,
      ...(initial || {}),
    }
  });

  useEffect(() => {
    if (initial && Object.keys(initial).length > 0) {
      reset({
        ...siteDefaults,
        ...initial,
      });
    }
  }, [initial, reset]);

  const watched = watch();

  const save = async (value) => {
    try {
      const payload = {
        ...value,
        logo: watched.logo !== undefined ? watched.logo : (value.logo || ''),
        favicon: watched.favicon !== undefined ? watched.favicon : (value.favicon || ''),
      };
      await api.put('/settings/site', { value: payload });
      if (updateSettingGroup) updateSettingGroup('site', payload);
      if (reloadSettings) reloadSettings();
      toast.success('Website logo, name, phone, email & location coordinates updated successfully!');
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  return (
    <form onSubmit={handleSubmit(save)} className="space-y-6">
      {/* Hidden inputs to guarantee registration of logo and favicon in form data */}
      <input type="hidden" {...register('logo')} />
      <input type="hidden" {...register('favicon')} />
      
      {/* Live Website Header Simulator (Interactive Preview) */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-orange/10 text-orange flex items-center justify-center font-bold text-xs">
              <Eye size={16} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-navy flex items-center gap-2">
                <span>Website Live Header & Identity Preview</span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                  Live Sync
                </span>
              </h2>
              <p className="text-[11px] text-muted">Preview how your brand identity, logo, phone, and location look on the public website</p>
            </div>
          </div>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-orange hover:underline"
          >
            <span>Visit Live Website</span>
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Realistic Mock Navigation Bar */}
        <div className="overflow-hidden rounded-xl border border-slate-300/80 shadow-md">
          {/* Simulated TopBar */}
          <div className="bg-[#071a35] px-4 py-1.5 text-[11px] text-slate-200 flex flex-wrap items-center justify-between gap-2 border-b border-white/10">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="flex items-center gap-1.5 text-slate-200">
                <Phone size={11} className="text-orange" />
                <span>{watched.phone || '+91 98765 43210'}</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-200">
                <Mail size={11} className="text-orange" />
                <span>{watched.email || 'info@matshakti.in'}</span>
              </span>
              <span className="hidden sm:flex items-center gap-1.5 text-slate-300">
                <MapPin size={11} className="text-orange" />
                <span>{watched.address || 'New Delhi, India'}</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400">
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-slate-200 font-semibold">{watched.hours || '24/7 War Room Desk'}</span>
            </div>
          </div>

          {/* Simulated Main Navbar */}
          <div className="bg-white px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {watched.logo ? (
                <img
                  src={assetUrl(watched.logo)}
                  alt="Site Logo"
                  className="h-8 w-auto max-w-[120px] object-contain"
                />
              ) : (
                <div className="h-8 w-8 rounded-lg bg-orange/10 border border-orange/30 text-orange flex items-center justify-center font-black text-xs">
                  {watched.name ? watched.name.charAt(0) : 'J'}
                </div>
              )}
              <div className="leading-tight">
                <div className="font-heading text-lg font-extrabold text-navy">
                  {watched.name || 'MatShakti'}
                </div>
                <div className="text-[8px] font-semibold tracking-wider text-muted uppercase">
                  {watched.subname || 'ELECTION CAMPAIGN MANAGEMENT'}
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4 text-xs font-medium text-slate-600">
              <span className="text-orange font-bold">Home</span>
              <span>About Us</span>
              <span>Services</span>
              <span>Our Work</span>
              <span>Contact</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-orange px-3 py-1.5 text-xs font-bold text-white shadow-xs">
                Book Consultation
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Setting Category Switcher Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200/90 shadow-xs">
        {[
          { id: 'brand', label: 'Brand & Logo Identity', icon: Sparkles },
          { id: 'contact', label: 'Hotline, Email & Location', icon: Phone },
          { id: 'social', label: 'Social & Broadcast Channels', icon: Share2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-orange text-white shadow-sm shadow-orange/30'
                  : 'text-slate-600 hover:text-navy hover:bg-slate-100'
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      {activeTab === 'brand' && (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-navy flex items-center gap-2">
                <Sparkles size={16} className="text-orange" />
                <span>Brand Identity, Website Name & Logos</span>
              </h3>
              <p className="text-[11px] text-muted">Change your company branding, upload custom logos, and customize header titles</p>
            </div>
            <span className="rounded-lg bg-orange/10 px-2.5 py-0.5 text-[10px] font-bold text-orange uppercase tracking-wider">
              Branding
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="label">Website / Company Name</label>
              <input
                type="text"
                className="input font-semibold"
                placeholder="MatShakti"
                {...register('name')}
              />
              <p className="mt-1 text-[11px] text-muted">Displayed in header, footer, page titles, and legal references</p>
            </div>

            <div>
              <label className="label">Subtitle / Organization Department</label>
              <input
                type="text"
                className="input font-semibold"
                placeholder="ELECTION CAMPAIGN MANAGEMENT"
                {...register('subname')}
              />
              <p className="mt-1 text-[11px] text-muted">Small uppercase badge under the main brand title</p>
            </div>

            <div className="md:col-span-2">
              <LogoUploader
                value={watched.logo}
                onChange={(url) => setValue('logo', url, { shouldDirty: true })}
                label="Primary Website Header & Brand Logo"
                hint="Upload your transparent logo PNG or SVG to replace default text brand mark."
                dimensions="Recommended height: 40px - 80px (transparent background)"
              />
            </div>

            <div className="md:col-span-2">
              <LogoUploader
                value={watched.favicon}
                onChange={(url) => setValue('favicon', url, { shouldDirty: true })}
                label="Browser Favicon / Tab Icon"
                hint="Displayed in browser tabs and bookmarks."
                dimensions="Recommended: 32x32px or 64x64px (.ico, .png, or .svg)"
              />
            </div>

            <div className="md:col-span-2">
              <label className="label">Brand Mission & Tagline</label>
              <textarea
                rows={2}
                className="input text-xs"
                placeholder="End-to-end election campaign solutions: from research and strategy to on-ground execution and election-day management."
                {...register('tagline')}
              />
              <p className="mt-1 text-[11px] text-muted">Displayed in the footer brand column and public campaign introduction</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'contact' && (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-navy flex items-center gap-2">
                <Phone size={16} className="text-orange" />
                <span>Headquarters Coordinates, Hotline & Inquiries</span>
              </h3>
              <p className="text-[11px] text-muted">Configure official contact numbers, strategic dispatch email, and office location</p>
            </div>
            <span className="rounded-lg bg-orange/10 px-2.5 py-0.5 text-[10px] font-bold text-orange uppercase tracking-wider">
              Coordinates
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="label !mb-0 font-bold flex items-center gap-1.5">
                  <Phone size={13} className="text-orange" />
                  <span>Primary War Room Hotline</span>
                </label>
                {watched.phone && (
                  <a href={`tel:${watched.phone}`} className="text-[11px] text-orange hover:underline">
                    Test Call
                  </a>
                )}
              </div>
              <input
                type="text"
                className="input font-semibold"
                placeholder="+91 98765 43210"
                {...register('phone')}
              />
              <p className="mt-1 text-[11px] text-muted">Displayed in top bar, footer, and call action triggers</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="label !mb-0 font-bold flex items-center gap-1.5">
                  <MessageCircle size={13} className="text-emerald-500" />
                  <span>WhatsApp Business / War Room Number</span>
                </label>
                {watched.whatsapp && (
                  <a
                    href={`https://wa.me/${watched.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-emerald-600 hover:underline"
                  >
                    Test WhatsApp
                  </a>
                )}
              </div>
              <input
                type="text"
                className="input font-semibold"
                placeholder="+91 98765 43210"
                {...register('whatsapp')}
              />
              <p className="mt-1 text-[11px] text-muted">Used for 1-click WhatsApp candidate consultation chats</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="label !mb-0 font-bold flex items-center gap-1.5">
                  <Mail size={13} className="text-orange" />
                  <span>Official Gmail / Strategic Email</span>
                </label>
                {watched.email && (
                  <a href={`mailto:${watched.email}`} className="text-[11px] text-orange hover:underline">
                    Test Mail
                  </a>
                )}
              </div>
              <input
                type="email"
                className="input font-semibold"
                placeholder="info@matshakti.in"
                {...register('email')}
              />
              <p className="mt-1 text-[11px] text-muted">Primary intake address for candidate briefs and war room dispatch</p>
            </div>

            <div>
              <label className="label flex items-center gap-1.5">
                <Mail size={13} className="text-slate-400" />
                <span>Secondary / Escalation Email (Optional)</span>
              </label>
              <input
                type="email"
                className="input"
                placeholder="warroom@matshakti.in"
                {...register('altEmail')}
              />
              <p className="mt-1 text-[11px] text-muted">Backup address for high-priority confidential queries</p>
            </div>

            <div className="md:col-span-2">
              <label className="label flex items-center gap-1.5">
                <MapPin size={13} className="text-orange" />
                <span>Physical Headquarters / Office Location</span>
              </label>
              <input
                type="text"
                className="input font-semibold"
                placeholder="Barakhamba Road, Connaught Place, New Delhi - 110001"
                {...register('address')}
              />
              <p className="mt-1 text-[11px] text-muted">Full office address shown on Contact page and Website Footer</p>
            </div>

            <div>
              <label className="label flex items-center gap-1.5">
                <Clock size={13} className="text-slate-400" />
                <span>Operational Hours / War Room Desk Status</span>
              </label>
              <input
                type="text"
                className="input"
                placeholder="24/7 Strategic War Room Desk"
                {...register('hours')}
              />
              <p className="mt-1 text-[11px] text-muted">Displayed on top bar and contact status indicators</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="label !mb-0 flex items-center gap-1.5">
                  <Compass size={13} className="text-slate-400" />
                  <span>Google Maps Directions Link (Optional)</span>
                </label>
                {watched.mapsUrl && (
                  <a href={watched.mapsUrl} target="_blank" rel="noreferrer" className="text-[11px] text-orange hover:underline">
                    Open Map
                  </a>
                )}
              </div>
              <input
                type="url"
                className="input text-xs"
                placeholder="https://maps.google.com/?q=New+Delhi"
                {...register('mapsUrl')}
              />
              <p className="mt-1 text-[11px] text-muted">Link for candidates to navigate directly to headquarters</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'social' && (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-5">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-navy flex items-center gap-2">
                <Share2 size={16} className="text-orange" />
                <span>Official Social Broadcast Channels & Networks</span>
              </h3>
              <p className="text-[11px] text-muted">Manage external communication handles linked to the website topbar and footer</p>
            </div>
            <span className="rounded-lg bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 uppercase tracking-wider border border-emerald-200">
              Live Handles
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              { key: 'facebook', label: 'Facebook Page URL', color: 'text-blue-600', placeholder: 'https://facebook.com/matshakti' },
              { key: 'instagram', label: 'Instagram Handle URL', color: 'text-pink-600', placeholder: 'https://instagram.com/matshakti' },
              { key: 'youtube', label: 'YouTube Official Channel', color: 'text-red-600', placeholder: 'https://youtube.com/@matshakti' },
              { key: 'x', label: 'X (Twitter) War Room Handle', color: 'text-slate-900', placeholder: 'https://x.com/matshakti' },
              { key: 'linkedin', label: 'LinkedIn Enterprise Page', color: 'text-sky-700', placeholder: 'https://linkedin.com/company/matshakti' },
            ].map((s) => {
              const url = watched[s.key];
              return (
                <div key={s.key} className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className={`label !mb-0 font-bold text-xs ${s.color}`}>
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
      )}

      {/* Global Save Action Bar */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs flex flex-wrap items-center justify-between gap-3 sticky bottom-4 z-20">
        <div className="flex items-center gap-2 text-xs text-muted">
          <ShieldCheck size={16} className="text-emerald-500 shrink-0" />
          <span>Website header, footer, topbar & contact channels synchronize instantly upon saving</span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-orange px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-orange/30 hover:bg-orange/90 disabled:opacity-50 transition-all cursor-pointer"
        >
          <Save size={14} />
          <span>{isSubmitting ? 'Saving Settings…' : 'Save Website Settings'}</span>
        </button>
      </div>
    </form>
  );
}

// --- Standard Generic Group for Content & Other Views ---
function ContentGroup({ g, initial }) {
  const toast = useToast();
  const { updateSettingGroup, reloadSettings } = useSettings();
  const { register, handleSubmit, setValue, watch, reset, formState: { isSubmitting } } = useForm({ defaultValues: initial || {} });

  useEffect(() => {
    if (initial && Object.keys(initial).length > 0) {
      reset(initial);
    }
  }, [initial, reset]);

  const save = async (value) => {
    try {
      await api.put(`/settings/${g.key}`, { value });
      if (updateSettingGroup) updateSettingGroup(g.key, value);
      if (reloadSettings) reloadSettings();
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
