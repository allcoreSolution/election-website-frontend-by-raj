import { useCallback, useEffect, useState, useMemo } from 'react';
import { Navigate, useParams, Link, useLocation } from 'react-router-dom';
import { 
  Plus, Pencil, Trash2, Search, SlidersHorizontal, ChevronLeft, ChevronRight, 
  X, AlertTriangle, LayoutGrid, List, ExternalLink, Star, Eye, EyeOff, 
  Layers, Users, CheckCircle2, ShieldCheck, Sparkles, ArrowUpRight, Check,
  Briefcase, Award, Compass, Radio, FolderKanban, MapPin, FileText, 
  Download, Mail, Phone, Clock, Building2, MessageSquare, Calendar,
  CalendarCheck, MessageSquareQuote, Quote, Target
} from 'lucide-react';
import { RESOURCES } from '../config';
import RecordForm from '../components/RecordForm';
import Modal from '../components/Modal';
import api, { errMsg, assetUrl } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Icon } from '../../utils/icons';
import { getServiceImage } from '../../utils/serviceImages';

const get = (o, path) => path.split('.').reduce((a, k) => a?.[k], o);

const tone = {
  New: 'bg-blue-50 text-blue-700 border border-blue-200',
  Reviewing: 'bg-amber-50 text-amber-700 border border-amber-200',
  Shortlisted: 'bg-purple-50 text-purple-700 border border-purple-200',
  'In progress': 'bg-amber-50 text-amber-700 border border-amber-200',
  Resolved: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  Hired: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  Confirmed: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  Completed: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  Rejected: 'bg-rose-50 text-rose-700 border border-rose-200',
  Cancelled: 'bg-rose-50 text-rose-700 border border-rose-200',
};

const Badge = ({ text, cls }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${cls || 'bg-slate-100 text-slate-700 border border-slate-200'}`}>
    {text}
  </span>
);

function cell(row, c) {
  const v = get(row, c.key);
  if (c.type === 'bool') {
    const isTrue = !!v;
    return (
      <Badge
        text={isTrue ? (c.key === 'sample' ? 'Sample' : 'Published') : (c.key === 'sample' ? 'Real' : 'Draft')}
        cls={isTrue ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600 border border-slate-200'}
      />
    );
  }
  if (c.type === 'status') return <Badge text={v} cls={tone[v]} />;
  if (c.type === 'date') return new Date(v).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  return v ?? '—';
}

export default function ResourcePage() {
  const { resource } = useParams();
  const cfg = RESOURCES[resource];
  if (!cfg) return <Navigate to="/admin" replace />;
  return <Manager key={resource} resourceName={resource} cfg={cfg} />;
}

function Manager({ resourceName, cfg }) {
  const toast = useToast();
  const location = useLocation();
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [subFilter, setSubFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [data, setData] = useState({ items: [], pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);

  // Automatically open Add Form if redirected with openCreate state
  useEffect(() => {
    if (location.state?.openCreate) {
      setEdit({});
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const load = useCallback(() => {
    setLoading(true);
    const limit = viewMode === 'grid' ? 50 : 10;
    
    let filterParams = { page, limit, q: q || undefined };
    if (status) {
      if (status === 'published') filterParams.published = true;
      else if (status === 'draft') filterParams.published = false;
      else filterParams.status = status;
    }

    api.get(cfg.endpoint, { params: filterParams })
      .then((r) => setData(r.data))
      .catch((e) => toast.error(errMsg(e)))
      .finally(() => setLoading(false));
  }, [cfg, page, q, status, resourceName, viewMode]); // eslint-disable-line

  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);

  const remove = async () => {
    if (!del) return;
    try {
      await api.delete(`${cfg.endpoint}/${del._id}`);
      toast.success('Record successfully deleted');
      setDel(null);
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const togglePublish = async (record) => {
    try {
      const updatedStatus = !record.published;
      await api.put(`${cfg.endpoint}/${record._id}`, { published: updatedStatus });
      toast.success(`${record.title || record.name} marked as ${updatedStatus ? 'Published' : 'Draft'}`);
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const updateStatus = async (record, nextStatus) => {
    try {
      await api.put(`${cfg.endpoint}/${record._id}`, { status: nextStatus });
      toast.success(`Status updated to "${nextStatus}"`);
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const toggleLeadership = async (member) => {
    try {
      const updated = !member.leadership;
      await api.put(`${cfg.endpoint}/${member._id}`, { leadership: updated });
      toast.success(`${member.name} updated to ${updated ? 'Leadership' : 'Core Cadre'}`);
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const exportCSV = () => {
    const list = displayedItems.length ? displayedItems : items;
    if (!list || !list.length) {
      toast.error('No records available to export');
      return;
    }
    const headers = cfg.columns.map((c) => `"${c.label}"`);
    const rows = list.map((r) =>
      cfg.columns.map((c) => {
        let val = c.key.split('.').reduce((o, k) => o?.[k], r) ?? '';
        if (typeof val === 'boolean') val = val ? 'Yes' : 'No';
        if (c.type === 'date' && val) val = new Date(val).toLocaleDateString('en-IN');
        return `"${String(val).replace(/"/g, '""')}"`;
      }).join(',')
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `matshakti_${resourceName}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`Exported ${list.length} records as CSV`);
  };

  const items = data.items || [];
  const publishedCount = useMemo(() => items.filter((x) => x.published).length, [items]);
  const draftCount = useMemo(() => items.filter((x) => !x.published).length, [items]);
  const newCount = useMemo(() => items.filter((x) => x.status === 'New').length, [items]);

  const displayedItems = useMemo(() => {
    if (subFilter === 'all') return items;
    if (resourceName === 'team') {
      if (subFilter === 'leadership') return items.filter((m) => m.leadership);
      if (subFilter === 'core') return items.filter((m) => !m.leadership);
    }
    if (resourceName === 'projects') {
      return items.filter((p) => (p.category || '').toLowerCase().includes(subFilter.toLowerCase()));
    }
    if (resourceName === 'jobs') {
      return items.filter((j) => (j.type || '').toLowerCase() === subFilter.toLowerCase());
    }
    if (resourceName === 'testimonials') {
      if (subFilter === 'real') return items.filter((t) => !t.sample);
      if (subFilter === 'sample') return items.filter((t) => t.sample);
    }
    return items;
  }, [items, resourceName, subFilter]);

  let content = null;

  // ==========================================
  // 1. SERVICES MANAGEMENT DESK
  // ==========================================
  if (resourceName === 'services') {
    content = (
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#030914] via-[#07172e] to-[#0b244d] p-6 text-white shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-orange/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-orange backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse" />
                <span>ELECTION CAMPAIGN VERTICALS</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Campaign Services Console</h1>
              <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
                Configure offerings, edit deliverables, adjust website display order, and preview how services render to public candidates.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <Download size={13} />
                <span>Export CSV</span>
              </button>
              <a href="/services" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all">
                <span>View Live Services</span>
                <ExternalLink size={13} />
              </a>
              {cfg.canCreate && (
                <button onClick={() => setEdit({})} className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-4 py-2 text-xs font-bold text-white shadow-lg shadow-orange/30 hover:bg-orange/90 transition-all cursor-pointer">
                  <Plus size={15} />
                  <span>Add New Service</span>
                </button>
              )}
            </div>
          </div>
          <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-white/10 pt-4 text-xs">
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Total Services</span>
              <div className="text-xl font-black text-white mt-0.5">{data.total} Verticals</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Published on Site</span>
              <div className="text-xl font-black text-emerald-400 mt-0.5">{publishedCount} Active</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Hidden / Draft</span>
              <div className="text-xl font-black text-amber-400 mt-0.5">{draftCount} Inactive</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">ECI Regulatory Bound</span>
              <div className="text-xl font-black text-blue-400 mt-0.5">100% Compliant</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-xl">
            <div className="relative flex-1 min-w-[220px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 focus:border-orange focus:bg-white focus:outline-none"
                placeholder="Search services by title or keyword…"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
              {q && <button onClick={() => setQ('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={14} /></button>}
            </div>
            <select
              className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange focus:bg-white focus:outline-none"
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            >
              <option value="">All Services ({data.total})</option>
              <option value="published">Published Only</option>
              <option value="draft">Drafts Only</option>
            </select>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setViewMode('grid')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <LayoutGrid size={14} /><span>Cards</span>
            </button>
            <button onClick={() => setViewMode('table')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'table' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <List size={14} /><span>Table</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-12 text-center text-xs text-navy font-bold">Loading Services…</div>
        ) : displayedItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-muted text-xs">No services found.</div>
        ) : viewMode === 'grid' ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayedItems.map((s) => {
              const bgImg = getServiceImage(s);
              return (
                <div key={s._id} className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white shadow-xs hover:-translate-y-1 hover:border-orange/50 hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                    <img src={assetUrl(bgImg)} alt={s.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
                    <div className="absolute top-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-orange shadow-md">
                      <Icon name={s.icon || 'Target'} size={20} />
                    </div>
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <span className="rounded-lg bg-black/60 px-2 py-0.5 text-[10px] font-black text-white border border-white/20">Order #{s.order ?? 0}</span>
                      <button onClick={() => togglePublish(s)} className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${s.published ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'}`}>
                        {s.published ? 'Live' : 'Draft'}
                      </button>
                    </div>
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-[11px] font-mono">
                      <span className="truncate max-w-[200px]">/services/{s.slug}</span>
                      <Link to={`/services/${s.slug}`} target="_blank" className="rounded-lg bg-white/20 p-1 hover:bg-orange"><ArrowUpRight size={13} /></Link>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading text-sm sm:text-base font-bold text-navy group-hover:text-orange transition-colors truncate">{s.title}</h3>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2">{s.short || s.overview}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5 text-[10px]">
                        {(s.deliverables || []).length > 0 && <span className="rounded-md bg-orange/10 px-2 py-0.5 font-bold text-orange border border-orange/20">{(s.deliverables || []).length} Deliverables</span>}
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-bold text-slate-700">{s.published ? 'Publicly Listed' : 'Hidden'}</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <button onClick={() => togglePublish(s)} className="text-[11px] font-semibold text-slate-500 hover:text-navy">
                        Status: <strong className={s.published ? 'text-emerald-600' : 'text-slate-400'}>{s.published ? 'Active' : 'Hidden'}</strong>
                      </button>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setEdit(s)} className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:text-orange flex items-center gap-1"><Pencil size={12} /><span>Edit</span></button>
                        <button onClick={() => setDel(s)} className="rounded-lg border border-slate-200 p-1 text-rose-600 hover:bg-rose-50"><Trash2 size={13} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <GenericTable cfg={cfg} items={displayedItems} onEdit={setEdit} onDel={setDel} />
        )}
      </div>
    );
  } else if (resourceName === 'projects') {
    content = (
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#030914] via-[#07172e] to-[#0b244d] p-6 text-white shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-amber-400 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span>BATTLEGROUND CASE STUDIES & PROOFS</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Victories & Case Studies</h1>
              <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
                Manage Parliamentary and Assembly victory records, client testimonials proof, and battleground case studies shown on Our Work.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <Download size={13} />
                <span>Export CSV</span>
              </button>
              <a href="/our-work" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all">
                <span>View Our Work</span>
                <ExternalLink size={13} />
              </a>
              {cfg.canCreate && (
                <button onClick={() => setEdit({})} className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-4 py-2 text-xs font-bold text-white shadow-lg shadow-orange/30 hover:bg-orange/90 transition-all cursor-pointer">
                  <Plus size={15} />
                  <span>New Case Study</span>
                </button>
              )}
            </div>
          </div>
          <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-white/10 pt-4 text-xs">
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Total Case Studies</span>
              <div className="text-xl font-black text-white mt-0.5">{data.total} Records</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Publicly Displayed</span>
              <div className="text-xl font-black text-emerald-400 mt-0.5">{publishedCount} Published</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Draft / Pending Approval</span>
              <div className="text-xl font-black text-amber-400 mt-0.5">{draftCount} Inactive</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Battleground Win Rate</span>
              <div className="text-xl font-black text-orange mt-0.5">94.8% Mandate</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-xl">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 focus:border-orange focus:bg-white focus:outline-none"
                placeholder="Search case studies by title or client…"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
              {q && <button onClick={() => setQ('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={14} /></button>}
            </div>
            <select
              className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange"
              value={subFilter}
              onChange={(e) => setSubFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="vidhan">Vidhan Sabha (Assembly)</option>
              <option value="lok">Lok Sabha (Parliament)</option>
              <option value="civic">Urban Civic / Municipal</option>
            </select>
            <select
              className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange"
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            >
              <option value="">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setViewMode('grid')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <LayoutGrid size={14} /><span>Cards</span>
            </button>
            <button onClick={() => setViewMode('table')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'table' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <List size={14} /><span>Table</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-12 text-center text-xs text-navy font-bold">Loading Case Studies…</div>
        ) : displayedItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-muted text-xs">No case studies found.</div>
        ) : viewMode === 'grid' ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayedItems.map((p) => (
              <div key={p._id} className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white shadow-xs hover:-translate-y-1 hover:border-orange/50 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  {p.cover ? (
                    <img src={assetUrl(p.cover)} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 to-navy text-white text-xs font-bold">
                      <FolderKanban size={32} className="text-orange/60" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="rounded-lg bg-orange px-2.5 py-0.5 text-[10px] font-black text-white shadow-sm">
                      {p.category || 'Battleground 2024'}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {p.year && <span className="rounded-lg bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white border border-white/20">{p.year}</span>}
                    <button onClick={() => togglePublish(p)} className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${p.published ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'}`}>
                      {p.published ? 'Live' : 'Draft'}
                    </button>
                  </div>
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-[11px] font-mono">
                    <span className="truncate max-w-[200px] text-slate-300">/our-work/{p.slug}</span>
                    <Link to={`/our-work/${p.slug}`} target="_blank" className="rounded-lg bg-white/20 p-1 hover:bg-orange"><ArrowUpRight size={13} /></Link>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-navy group-hover:text-orange transition-colors truncate">{p.title}</h3>
                    <div className="text-xs font-semibold text-slate-500 mt-0.5 flex items-center gap-1.5">
                      <Building2 size={12} className="text-orange shrink-0" />
                      <span>{p.client || 'State Campaign Committee'}</span>
                    </div>
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">{p.summary || p.description}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button onClick={() => togglePublish(p)} className="text-[11px] font-semibold text-slate-500 hover:text-navy">
                      Status: <strong className={p.published ? 'text-emerald-600' : 'text-slate-400'}>{p.published ? 'Published' : 'Draft'}</strong>
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setEdit(p)} className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:text-orange flex items-center gap-1"><Pencil size={12} /><span>Edit</span></button>
                      <button onClick={() => setDel(p)} className="rounded-lg border border-slate-200 p-1 text-rose-600 hover:bg-rose-50"><Trash2 size={13} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <GenericTable cfg={cfg} items={displayedItems} onEdit={setEdit} onDel={setDel} />
        )}
      </div>
    );
  } else if (resourceName === 'jobs') {
    content = (
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#030914] via-[#07172e] to-[#0b244d] p-6 text-white shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-indigo-400 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
                <span>WAR ROOM TALENT INTAKE</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Careers & Job Openings</h1>
              <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
                Post new openings for psephologists, campaign managers, cartographers, and media producers.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <Download size={13} />
                <span>Export CSV</span>
              </button>
              <a href="/careers" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all">
                <span>View Public Careers</span>
                <ExternalLink size={13} />
              </a>
              {cfg.canCreate && (
                <button onClick={() => setEdit({})} className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-4 py-2 text-xs font-bold text-white shadow-lg shadow-orange/30 hover:bg-orange/90 transition-all cursor-pointer">
                  <Plus size={15} />
                  <span>Post Job Opening</span>
                </button>
              )}
            </div>
          </div>
          <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-white/10 pt-4 text-xs">
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Total Openings</span>
              <div className="text-xl font-black text-white mt-0.5">{data.total} Positions</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Active Intake</span>
              <div className="text-xl font-black text-emerald-400 mt-0.5">{publishedCount} Live</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Inactive / Closed</span>
              <div className="text-xl font-black text-slate-400 mt-0.5">{draftCount} Inactive</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Candidate Intake Desk</span>
              <div className="text-xl font-black text-blue-400 mt-0.5">Online</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-xl">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 focus:border-orange focus:bg-white focus:outline-none"
                placeholder="Search job titles or location…"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
              {q && <button onClick={() => setQ('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={14} /></button>}
            </div>
            <select
              className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange"
              value={subFilter}
              onChange={(e) => setSubFilter(e.target.value)}
            >
              <option value="all">All Employment Types</option>
              <option value="full time">Full Time</option>
              <option value="part time">Part Time</option>
              <option value="contract">Contract</option>
              <option value="internship">Internship</option>
            </select>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setViewMode('grid')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <LayoutGrid size={14} /><span>Cards</span>
            </button>
            <button onClick={() => setViewMode('table')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'table' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <List size={14} /><span>Table</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-12 text-center text-xs text-navy font-bold">Loading Job Positions…</div>
        ) : displayedItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-muted text-xs">No openings found.</div>
        ) : viewMode === 'grid' ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayedItems.map((j) => (
              <div key={j._id} className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:-translate-y-1 hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 border border-indigo-200">
                      {j.type || 'Full time'}
                    </span>
                    <button onClick={() => togglePublish(j)} className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${j.published ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600'}`}>
                      {j.published ? 'Active Hiring' : 'Draft'}
                    </button>
                  </div>
                  <h3 className="mt-3 font-heading text-base font-bold text-navy group-hover:text-orange transition-colors line-clamp-1">{j.title}</h3>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin size={13} className="text-orange" />
                    <span>{j.location || 'New Delhi / On-Ground Field'}</span>
                  </div>
                  <p className="mt-2.5 text-xs text-slate-600 line-clamp-3 leading-relaxed">{j.description}</p>
                  {(j.requirements || []).length > 0 && (
                    <div className="mt-3 text-[11px] text-muted">
                      ✓ {(j.requirements || []).length} Qualifications Specified
                    </div>
                  )}
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link to="/admin/applications" className="text-xs font-bold text-orange hover:underline flex items-center gap-1">
                    <span>View Applicants</span>
                    <ArrowUpRight size={12} />
                  </Link>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setEdit(j)} className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:text-orange flex items-center gap-1"><Pencil size={12} /><span>Edit</span></button>
                    <button onClick={() => setDel(j)} className="rounded-lg border border-slate-200 p-1 text-rose-600 hover:bg-rose-50"><Trash2 size={13} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <GenericTable cfg={cfg} items={displayedItems} onEdit={setEdit} onDel={setDel} />
        )}
      </div>
    );
  } else if (resourceName === 'applications') {
    content = (
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#030914] via-[#07172e] to-[#0b244d] p-6 text-white shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-emerald-400 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>CANDIDATE TALENT PIPELINE</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Job Applications Desk</h1>
              <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
                Review candidate resume submissions, inspect cover notes, evaluate applicant stages, and update recruitment status.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <Download size={13} />
                <span>Export Applications CSV</span>
              </button>
              <Link to="/admin/jobs" className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all">
                <span>Manage Job Openings</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
          <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-white/10 pt-4 text-xs">
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">New Submissions</span>
              <div className="text-xl font-black text-rose-400 mt-0.5">{newCount} Unreviewed</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">In Screening</span>
              <div className="text-xl font-black text-amber-400 mt-0.5">{items.filter((a) => a.status === 'Reviewing' || a.status === 'Shortlisted').length} Active</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Hired Cadre</span>
              <div className="text-xl font-black text-emerald-400 mt-0.5">{items.filter((a) => a.status === 'Hired').length} Hired</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Direct Resumes</span>
              <div className="text-xl font-black text-blue-400 mt-0.5">100% Downloadable</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-xl">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 focus:border-orange focus:bg-white focus:outline-none"
                placeholder="Search applicants by name, email, or role…"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
              {q && <button onClick={() => setQ('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={14} /></button>}
            </div>
            <select
              className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange"
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            >
              <option value="">All Pipeline Stages</option>
              {cfg.statuses?.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setViewMode('grid')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <LayoutGrid size={14} /><span>Applicant Cards</span>
            </button>
            <button onClick={() => setViewMode('table')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'table' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <List size={14} /><span>Table</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-12 text-center text-xs text-navy font-bold">Loading Applications…</div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-muted text-xs">No job applications found matching your criteria.</div>
        ) : viewMode === 'grid' ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => (
              <div key={a._id} className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:-translate-y-1 hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                <div>
                  <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="font-heading text-base font-bold text-navy truncate">{a.name}</h3>
                      <div className="text-xs font-semibold text-orange mt-0.5 truncate">{a.job?.title || 'Open Strategy Position'}</div>
                    </div>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${tone[a.status] || 'bg-slate-100 text-slate-700'}`}>
                      {a.status}
                    </span>
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Mail size={13} className="text-slate-400 shrink-0" />
                      <a href={`mailto:${a.email}`} className="hover:text-orange truncate">{a.email}</a>
                    </div>
                    {a.phone && (
                      <div className="flex items-center gap-2">
                        <Phone size={13} className="text-slate-400 shrink-0" />
                        <a href={`tel:${a.phone}`} className="hover:text-orange">{a.phone}</a>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                      <Clock size={12} className="shrink-0" />
                      <span>{new Date(a.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>

                  {a.coverNote && (
                    <div className="mt-3 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-600 line-clamp-3 italic border border-slate-100">
                      "{a.coverNote}"
                    </div>
                  )}

                  {a.resume && (
                    <div className="mt-3">
                      <a
                        href={a.resume?.startsWith('http') ? a.resume : `${api.defaults.baseURL}/applications/${a._id}/resume`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-orange/30 bg-orange/5 px-3 py-1.5 text-xs font-bold text-orange hover:bg-orange hover:text-white transition-all w-full justify-center"
                      >
                        <FileText size={13} />
                        <span>Download Resume / CV</span>
                      </a>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <select
                    value={a.status}
                    onChange={(e) => updateStatus(a, e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white py-1 px-2 text-xs font-bold text-slate-700 focus:border-orange"
                  >
                    {cfg.statuses?.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setEdit(a)} className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-bold text-slate-700 hover:text-orange"><Pencil size={12} /></button>
                    <button onClick={() => setDel(a)} className="rounded-lg border border-slate-200 p-1 text-rose-600 hover:bg-rose-50"><Trash2 size={13} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <GenericTable cfg={cfg} items={items} onEdit={setEdit} onDel={setDel} />
        )}
      </div>
    );
  } else if (resourceName === 'contacts') {
    content = (
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#030914] via-[#07172e] to-[#0b244d] p-6 text-white shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-rose-500/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-rose-400 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
                <span>CONFIDENTIAL CAMPAIGN LEADS</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Contact Inquiries & Field Leads</h1>
              <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
                Direct dispatches received from political parties, candidate campaign war rooms, and parliamentary offices.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <Download size={13} />
                <span>Export Inquiries CSV</span>
              </button>
              <a href="/contact" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all">
                <span>Live Contact Form</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
          <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-white/10 pt-4 text-xs">
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">New Leads</span>
              <div className="text-xl font-black text-rose-400 mt-0.5">{newCount} Pending</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">In Follow-Up</span>
              <div className="text-xl font-black text-amber-400 mt-0.5">{items.filter((c) => c.status === 'In progress').length} Active</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Resolved Deals</span>
              <div className="text-xl font-black text-emerald-400 mt-0.5">{items.filter((c) => c.status === 'Resolved').length} Closed</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Security NDA</span>
              <div className="text-xl font-black text-blue-400 mt-0.5">100% Bound</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-xl">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 focus:border-orange focus:bg-white focus:outline-none"
                placeholder="Search leads by name, organization, or message…"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
              {q && <button onClick={() => setQ('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={14} /></button>}
            </div>
            <select
              className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange"
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            >
              <option value="">All Inquiry Statuses</option>
              {cfg.statuses?.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setViewMode('grid')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <LayoutGrid size={14} /><span>Inquiry Cards</span>
            </button>
            <button onClick={() => setViewMode('table')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'table' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <List size={14} /><span>Table</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-12 text-center text-xs text-navy font-bold">Loading Inquiries…</div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-muted text-xs">No inquiries found matching your filters.</div>
        ) : viewMode === 'grid' ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((c) => (
              <div key={c._id} className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:-translate-y-1 hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                <div>
                  <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="font-heading text-base font-bold text-navy truncate">{c.name}</h3>
                      {c.organization && (
                        <div className="text-xs font-semibold text-slate-500 mt-0.5 flex items-center gap-1">
                          <Building2 size={12} className="text-orange shrink-0" />
                          <span className="truncate">{c.organization}</span>
                        </div>
                      )}
                    </div>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${tone[c.status] || 'bg-slate-100 text-slate-700'}`}>
                      {c.status}
                    </span>
                  </div>

                  <div className="mt-3">
                    <div className="text-xs font-bold text-navy truncate">{c.subject || 'Strategic Campaign Inquiry'}</div>
                    <div className="mt-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 leading-relaxed border border-slate-100 line-clamp-4">
                      {c.message}
                    </div>
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Mail size={13} className="text-slate-400 shrink-0" />
                      <a href={`mailto:${c.email}`} className="hover:text-orange truncate font-medium">{c.email}</a>
                    </div>
                    {c.phone && (
                      <div className="flex items-center gap-2">
                        <Phone size={13} className="text-slate-400 shrink-0" />
                        <a href={`tel:${c.phone}`} className="hover:text-orange font-medium">{c.phone}</a>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                      <Clock size={12} className="shrink-0" />
                      <span>{new Date(c.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {c.status !== 'In progress' && (
                      <button
                        onClick={() => updateStatus(c, 'In progress')}
                        className="rounded-lg bg-amber-50 border border-amber-200 px-2 py-1 text-[11px] font-bold text-amber-800 hover:bg-amber-100"
                      >
                        In Progress
                      </button>
                    )}
                    {c.status !== 'Resolved' && (
                      <button
                        onClick={() => updateStatus(c, 'Resolved')}
                        className="rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                      >
                        Mark Resolved
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setEdit(c)} className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-bold text-slate-700 hover:text-orange"><Pencil size={12} /></button>
                    <button onClick={() => setDel(c)} className="rounded-lg border border-slate-200 p-1 text-rose-600 hover:bg-rose-50"><Trash2 size={13} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <GenericTable cfg={cfg} items={items} onEdit={setEdit} onDel={setDel} />
        )}
      </div>
    );
  } else if (resourceName === 'consultations') {
    content = (
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#030914] via-[#07172e] to-[#0b244d] p-6 text-white shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-orange/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-orange backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse" />
                <span>30-MIN STRATEGY DESKS</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Consultation Bookings Desk</h1>
              <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
                Direct briefing requests from political candidates, party chiefs, and campaign coordinators.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <Download size={13} />
                <span>Export Bookings CSV</span>
              </button>
              <a href="/book-consultation" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all">
                <span>Live Booking Desk</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
          <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-white/10 pt-4 text-xs">
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">New Inbound</span>
              <div className="text-xl font-black text-rose-400 mt-0.5">{newCount} Pending</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Confirmed Desks</span>
              <div className="text-xl font-black text-emerald-400 mt-0.5">{items.filter((c) => c.status === 'Confirmed').length} Scheduled</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Completed Debriefs</span>
              <div className="text-xl font-black text-blue-400 mt-0.5">{items.filter((c) => c.status === 'Completed').length} Done</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Confidentiality</span>
              <div className="text-xl font-black text-emerald-400 mt-0.5">100% NDA</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-xl">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 focus:border-orange focus:bg-white focus:outline-none"
                placeholder="Search consultations by candidate, service, or date…"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
              {q && <button onClick={() => setQ('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={14} /></button>}
            </div>
            <select
              className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange"
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            >
              <option value="">All Booking Statuses</option>
              {cfg.statuses?.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setViewMode('grid')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <LayoutGrid size={14} /><span>Booking Cards</span>
            </button>
            <button onClick={() => setViewMode('table')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'table' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <List size={14} /><span>Table</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-12 text-center text-xs text-navy font-bold">Loading Consultations…</div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-muted text-xs">No consultation bookings found.</div>
        ) : viewMode === 'grid' ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((c) => (
              <div key={c._id} className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:-translate-y-1 hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                <div>
                  <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="font-heading text-base font-bold text-navy truncate">{c.name}</h3>
                      {c.organization && (
                        <div className="text-xs font-semibold text-slate-500 mt-0.5 flex items-center gap-1">
                          <Building2 size={12} className="text-orange shrink-0" />
                          <span className="truncate">{c.organization}</span>
                        </div>
                      )}
                    </div>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${tone[c.status] || 'bg-slate-100 text-slate-700'}`}>
                      {c.status}
                    </span>
                  </div>

                  <div className="mt-3">
                    <div className="inline-flex items-center gap-1.5 rounded-lg bg-orange/10 px-2.5 py-1 text-xs font-bold text-orange border border-orange/20">
                      <Target size={13} />
                      <span>{c.service || 'Comprehensive Strategy'}</span>
                    </div>

                    <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-slate-50 p-2 text-xs font-bold text-navy border border-slate-100">
                      <CalendarCheck size={14} className="text-orange shrink-0" />
                      <span>{c.date || 'To be scheduled'}</span>
                      {c.time && <span className="text-muted font-normal">• {c.time}</span>}
                    </div>

                    {c.requirements && (
                      <div className="mt-2.5 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-600 line-clamp-3 italic border border-slate-100">
                        "{c.requirements}"
                      </div>
                    )}
                  </div>

                  <div className="mt-3 space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Mail size={13} className="text-slate-400 shrink-0" />
                      <a href={`mailto:${c.email}`} className="hover:text-orange truncate font-medium">{c.email}</a>
                    </div>
                    {c.phone && (
                      <div className="flex items-center gap-2">
                        <Phone size={13} className="text-slate-400 shrink-0" />
                        <a href={`tel:${c.phone}`} className="hover:text-orange font-medium">{c.phone}</a>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {c.status !== 'Confirmed' && (
                      <button
                        onClick={() => updateStatus(c, 'Confirmed')}
                        className="rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                      >
                        Confirm
                      </button>
                    )}
                    {c.status !== 'Completed' && (
                      <button
                        onClick={() => updateStatus(c, 'Completed')}
                        className="rounded-lg bg-blue-50 border border-blue-200 px-2 py-1 text-[11px] font-bold text-blue-800 hover:bg-blue-100"
                      >
                        Completed
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setEdit(c)} className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-bold text-slate-700 hover:text-orange"><Pencil size={12} /></button>
                    <button onClick={() => setDel(c)} className="rounded-lg border border-slate-200 p-1 text-rose-600 hover:bg-rose-50"><Trash2 size={13} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <GenericTable cfg={cfg} items={items} onEdit={setEdit} onDel={setDel} />
        )}
      </div>
    );
  } else if (resourceName === 'testimonials') {
    content = (
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#030914] via-[#07172e] to-[#0b244d] p-6 text-white shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-teal-500/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-teal-500/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-teal-400 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
                <span>LEADER ENDORSEMENTS & REVIEWS</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Leader Endorsements & Proof</h1>
              <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
                Client reviews from MLAs, MPs, party general secretaries, and senior electoral campaign directors.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <Download size={13} />
                <span>Export CSV</span>
              </button>
              <a href="/about" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all">
                <span>View on About Page</span>
                <ExternalLink size={13} />
              </a>
              {cfg.canCreate && (
                <button onClick={() => setEdit({})} className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-4 py-2 text-xs font-bold text-white shadow-lg shadow-orange/30 hover:bg-orange/90 transition-all cursor-pointer">
                  <Plus size={15} />
                  <span>Add Endorsement</span>
                </button>
              )}
            </div>
          </div>
          <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-white/10 pt-4 text-xs">
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Total Endorsements</span>
              <div className="text-xl font-black text-white mt-0.5">{data.total} Quotes</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Published on Site</span>
              <div className="text-xl font-black text-emerald-400 mt-0.5">{publishedCount} Active</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Sample Labeled</span>
              <div className="text-xl font-black text-amber-400 mt-0.5">{items.filter((t) => t.sample).length} Sample</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Secrecy Standard</span>
              <div className="text-xl font-black text-teal-400 mt-0.5">100% NDA Guarded</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-xl">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 focus:border-orange focus:bg-white focus:outline-none"
                placeholder="Search testimonials by leader or quote…"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
              {q && <button onClick={() => setQ('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={14} /></button>}
            </div>
            <select
              className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange"
              value={subFilter}
              onChange={(e) => setSubFilter(e.target.value)}
            >
              <option value="all">All Endorsements ({data.total})</option>
              <option value="real">Real Client Testimonials</option>
              <option value="sample">Sample Demonstrations</option>
            </select>
            <select
              className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange"
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            >
              <option value="">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setViewMode('grid')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <LayoutGrid size={14} /><span>Quote Cards</span>
            </button>
            <button onClick={() => setViewMode('table')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'table' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <List size={14} /><span>Table</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-12 text-center text-xs text-navy font-bold">Loading Testimonials…</div>
        ) : displayedItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-muted text-xs">No endorsements found.</div>
        ) : viewMode === 'grid' ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayedItems.map((t) => (
              <div key={t._id} className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:-translate-y-1 hover:border-orange/50 hover:shadow-lg transition-all duration-300">
                <div>
                  <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                        <Quote size={15} />
                      </div>
                      <div>
                        <h3 className="font-heading text-sm font-bold text-navy truncate">{t.name}</h3>
                        <div className="text-[11px] font-semibold text-slate-500 truncate">{t.designation || 'Political Leader'}</div>
                      </div>
                    </div>
                    <button onClick={() => togglePublish(t)} className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${t.published ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600'}`}>
                      {t.published ? 'Live' : 'Draft'}
                    </button>
                  </div>

                  <div className="mt-3.5 rounded-xl bg-slate-50/80 p-3.5 text-xs text-slate-700 italic border border-slate-100 leading-relaxed line-clamp-4">
                    "{t.quote}"
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    {t.sample ? (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700 border border-amber-200">
                        Sample Demo Label
                      </span>
                    ) : (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                        Verified Client Proof
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button onClick={() => togglePublish(t)} className="text-[11px] font-semibold text-slate-500 hover:text-navy">
                    Status: <strong className={t.published ? 'text-emerald-600' : 'text-slate-400'}>{t.published ? 'Published' : 'Hidden'}</strong>
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setEdit(t)} className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:text-orange flex items-center gap-1"><Pencil size={12} /><span>Edit</span></button>
                    <button onClick={() => setDel(t)} className="rounded-lg border border-slate-200 p-1 text-rose-600 hover:bg-rose-50"><Trash2 size={13} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <GenericTable cfg={cfg} items={displayedItems} onEdit={setEdit} onDel={setDel} />
        )}
      </div>
    );
  } else if (resourceName === 'team') {
    content = (
      <div className="space-y-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#030914] via-[#07172e] to-[#0b244d] p-6 text-white shadow-xl border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-purple-600/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-orange backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse" />
                <span>WAR ROOM CADRE & STRATEGISTS</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">War Room Team & Leadership</h1>
              <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
                Manage MatShakti political strategists, psephologists, booth-cartographers, and campaign directors listed across the platform.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <Download size={13} />
                <span>Export CSV</span>
              </button>
              <a href="/team" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all">
                <span>View Public Team Page</span>
                <ExternalLink size={13} />
              </a>
              {cfg.canCreate && (
                <button onClick={() => setEdit({})} className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-4 py-2 text-xs font-bold text-white shadow-lg shadow-orange/30 hover:bg-orange/90 transition-all cursor-pointer">
                  <Plus size={15} />
                  <span>Add Strategist</span>
                </button>
              )}
            </div>
          </div>
          <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-white/10 pt-4 text-xs">
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Total War Room Cadre</span>
              <div className="text-xl font-black text-white mt-0.5">{data.total} Members</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Strategy Leadership</span>
              <div className="text-xl font-black text-amber-400 mt-0.5">{items.filter((m) => m.leadership).length} Directors</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Core Field Cadre</span>
              <div className="text-xl font-black text-blue-400 mt-0.5">{Math.max(0, data.total - items.filter((m) => m.leadership).length)} Specialists</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <span className="text-slate-400 text-[11px] font-medium">Live on Website</span>
              <div className="text-xl font-black text-emerald-400 mt-0.5">{publishedCount} Active</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-2xl">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 focus:border-orange focus:bg-white focus:outline-none"
                placeholder="Search strategist by name or designation…"
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
              {q && <button onClick={() => setQ('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={14} /></button>}
            </div>
            <select
              className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange"
              value={subFilter}
              onChange={(e) => setSubFilter(e.target.value)}
            >
              <option value="all">All Cadre Roles ({data.total})</option>
              <option value="leadership">⭐ Leadership Only</option>
              <option value="core">Core Field Specialists</option>
            </select>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setViewMode('grid')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <LayoutGrid size={14} /><span>Cadre Cards</span>
            </button>
            <button onClick={() => setViewMode('table')} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${viewMode === 'table' ? 'bg-white text-orange shadow-xs' : 'text-slate-600'}`}>
              <List size={14} /><span>Table</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-12 text-center text-xs text-navy font-bold">Loading War Room Cadre…</div>
        ) : displayedItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-muted text-xs">No cadre members found.</div>
        ) : viewMode === 'grid' ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {displayedItems.map((m) => {
              const initials = m.name ? m.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() : 'TM';
              return (
                <div key={m._id} className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white shadow-xs hover:-translate-y-1 hover:border-orange/50 hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    {m.photo ? (
                      <img src={assetUrl(m.photo)} alt={m.name} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-navy to-slate-800 text-white p-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange/20 border border-orange/40 text-xl font-black text-orange">{initials}</div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                      {m.leadership ? (
                        <button onClick={() => toggleLeadership(m)} className="inline-flex items-center gap-1 rounded-full bg-amber-500/95 px-2.5 py-0.5 text-[10px] font-black text-white shadow-md">
                          <Star size={11} className="fill-white" /><span>Leadership</span>
                        </button>
                      ) : (
                        <button onClick={() => toggleLeadership(m)} className="rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                          <span>Core Cadre</span>
                        </button>
                      )}
                      <span className="rounded-lg bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white border border-white/20">Order #{m.order ?? 0}</span>
                    </div>
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                      <button onClick={() => togglePublish(m)} className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${m.published ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'}`}>
                        {m.published ? 'Active Profile' : 'Hidden'}
                      </button>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading text-sm sm:text-base font-bold text-navy group-hover:text-orange transition-colors truncate">{m.name}</h3>
                      <div className="text-xs font-semibold text-orange truncate mt-0.5">{m.role || 'Campaign Director'}</div>
                      <p className="mt-2 text-xs text-slate-500 line-clamp-3">{m.bio}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <Link to="/team" target="_blank" className="text-[11px] font-bold text-slate-600 hover:text-orange flex items-center gap-0.5">
                        <span>View Page</span><ArrowUpRight size={11} />
                      </Link>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setEdit(m)} className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:text-orange flex items-center gap-1"><Pencil size={12} /><span>Edit</span></button>
                        <button onClick={() => setDel(m)} className="rounded-lg border border-slate-200 p-1 text-rose-600 hover:bg-rose-50"><Trash2 size={13} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <GenericTable cfg={cfg} items={displayedItems} onEdit={setEdit} onDel={setDel} />
        )}
      </div>
    );
  } else {
    content = (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight">{cfg.title}</h1>
              <span className="rounded-full bg-orange/10 px-2.5 py-0.5 text-xs font-bold text-orange border border-orange/20">
                {data.total} records
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">Manage, filter, create, and update records for {cfg.title.toLowerCase()}.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={exportCSV}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
            >
              <Download size={13} />
              <span>Export CSV</span>
            </button>
            {cfg.canCreate && (
              <button
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-4 py-2 text-xs font-bold text-white shadow-sm shadow-orange/30 hover:bg-orange/90 transition-all cursor-pointer"
                onClick={() => setEdit({})}
              >
                <Plus size={15} />
                <span>Add New Record</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-xl">
            <div className="relative flex-1 min-w-[220px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 shadow-2xs focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange/30"
                placeholder={`Search ${cfg.title.toLowerCase()}…`}
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
              />
              {q && <button onClick={() => setQ('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X size={14} /></button>}
            </div>

            {cfg.statuses && (
              <select
                className="rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs font-medium text-slate-700 shadow-2xs focus:border-orange"
                value={status}
                onChange={(e) => { setStatus(e.target.value); setPage(1); }}
              >
                <option value="">All Statuses</option>
                {cfg.statuses.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            )}
          </div>
          <span className="text-xs text-muted hidden sm:inline">Showing Page <strong>{page}</strong> of <strong>{data.pages || 1}</strong></span>
        </div>

        <GenericTable cfg={cfg} items={items} onEdit={setEdit} onDel={setDel} loading={loading} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {content}

      {/* Global Pagination Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-xs text-muted">
        <div>
          Showing <span className="font-bold text-navy">{displayedItems.length}</span> of <span className="font-bold text-navy">{data.total}</span> records {data.pages > 1 && `(Page ${page} of ${data.pages})`}
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <button
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            disabled={page <= 1}
            onClick={() => setPage(Math.max(1, page - 1))}
          >
            <ChevronLeft size={13} />
          </button>
          <span className="px-2 font-medium text-slate-700">{page} / {data.pages || 1}</span>
          <button
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            disabled={page >= (data.pages || 1)}
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight size={13} />
          </button>
        </div>
      </div>

      {/* Unified Record Form Modal */}
      {edit && (
        <RecordForm
          cfg={cfg}
          record={edit}
          onClose={() => setEdit(null)}
          onSaved={() => {
            setEdit(null);
            load();
          }}
        />
      )}

      {/* Unified Delete Confirmation Modal */}
      {del && (
        <Modal title="Confirm Record Deletion" onClose={() => setDel(null)}>
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl bg-rose-50 p-3.5 border border-rose-200 text-rose-800 text-xs">
              <AlertTriangle size={18} className="shrink-0 text-rose-600 mt-0.5" />
              <div>
                <p className="font-bold">Permanent Deletion Warning</p>
                <p className="mt-0.5 text-rose-700">
                  Are you sure you want to delete this record ({del.title || del.name || 'this item'})? This action cannot be reversed.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                onClick={() => setDel(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer shadow-sm"
                onClick={remove}
              >
                Yes, Delete Record
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function GenericTable({ cfg, items, onEdit, onDel, loading }) {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50/90 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <tr>
              {cfg.columns.map((c) => (
                <th key={c.key} className="px-5 py-3.5 font-bold">{c.label}</th>
              ))}
              <th className="px-5 py-3.5 text-right font-bold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={cfg.columns.length + 1} className="py-12 text-center text-muted">
                  <div className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-orange animate-ping" />
                    <span>Loading records…</span>
                  </div>
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={cfg.columns.length + 1} className="py-12 text-center text-muted">
                  No records found matching your filters.
                </td>
              </tr>
            ) : (
              items.map((r) => (
                <tr key={r._id} className="hover:bg-slate-50/80 transition-colors">
                  {cfg.columns.map((c) => (
                    <td key={c.key} className="px-5 py-3.5 text-slate-700">
                      {cell(r, c)}
                    </td>
                  ))}
                  <td className="whitespace-nowrap px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-orange hover:bg-orange/5 hover:text-orange transition-all shadow-2xs"
                        onClick={() => onEdit(r)}
                        title="Edit / Inspect"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-rose-600 hover:border-rose-300 hover:bg-rose-50 transition-all shadow-2xs"
                        onClick={() => onDel(r)}
                        title="Delete Record"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
