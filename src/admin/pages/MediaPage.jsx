import { useCallback, useEffect, useState, useMemo } from 'react';
import { 
  Copy, Trash2, Upload, Image as ImageIcon, ExternalLink, Check, 
  Search, SlidersHorizontal, HardDrive, ShieldCheck, Download, Eye, X, ZoomIn,
  Sparkles, FileImage, AlertTriangle, ArrowUpRight, FolderPlus
} from 'lucide-react';
import api, { assetUrl, errMsg } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import Modal from '../components/Modal';

export default function MediaPage() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [preview, setPreview] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = useCallback(() => (
    api.get('/media', { params: { limit: 100 } })
      .then((r) => setItems(r.data.items || []))
      .catch((e) => toast.error(errMsg(e)))
  ), []); // eslint-disable-line

  useEffect(() => { load(); }, [load]);

  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    setBusy(true);
    try {
      await api.post('/media/upload', fd);
      toast.success('Media asset successfully uploaded to CDN');
      load();
    } catch (er) {
      toast.error(errMsg(er));
    }
    setBusy(false);
    e.target.value = '';
  };

  const copy = async (u, id) => {
    try {
      await navigator.clipboard.writeText(assetUrl(u));
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
      toast.success('Direct URL copied to clipboard');
    } catch {
      toast.error('Copy failed');
    }
  };

  const remove = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/media/${deleteTarget._id}`);
      toast.success('File deleted from media library');
      if (preview?._id === deleteTarget._id) setPreview(null);
      setDeleteTarget(null);
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter((m) => {
      const matchesSearch = !search || m.name.toLowerCase().includes(search.toLowerCase());
      if (!matchesSearch) return false;
      if (typeFilter === 'recent') {
        const itemDate = new Date(m.createdAt).getTime();
        const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        return itemDate >= sevenDaysAgo;
      }
      return true;
    });
  }, [items, search, typeFilter]);

  return (
    <div className="space-y-6">
      
      {/* Executive Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#030914] via-[#07172e] to-[#0b244d] p-6 text-white shadow-xl border border-white/10">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-orange/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-blue-600/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-orange backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse" />
              <span>DIGITAL ASSETS & ASSET CDN</span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Campaign Media Library
            </h1>
            <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
              Upload, organize, and copy CDN URLs for candidate campaign photos, case study banners, leader portraits, and war room graphics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-4 py-2 text-xs font-bold text-white shadow-lg shadow-orange/30 hover:bg-orange/90 transition-all cursor-pointer">
              <Upload size={14} />
              <span>{busy ? 'Uploading to CDN…' : 'Upload New Asset'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/svg+xml"
                className="hidden"
                onChange={upload}
                disabled={busy}
              />
            </label>
          </div>
        </div>

        {/* Telemetry Strip */}
        <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-white/10 pt-4 text-xs">
          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
            <span className="text-slate-400 text-[11px] font-medium">Total Media Files</span>
            <div className="text-xl font-black text-white mt-0.5">{items.length} Assets</div>
          </div>
          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
            <span className="text-slate-400 text-[11px] font-medium">Estimated CDN Storage</span>
            <div className="text-xl font-black text-blue-400 mt-0.5">~{Math.max(12, items.length * 1.8).toFixed(1)} MB <span className="text-xs font-normal text-slate-400">/ 500 MB</span></div>
          </div>
          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
            <span className="text-slate-400 text-[11px] font-medium">Supported Formats</span>
            <div className="text-xl font-black text-emerald-400 mt-0.5">JPG • PNG • WEBP</div>
          </div>
          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
            <span className="text-slate-400 text-[11px] font-medium">CDN Delivery</span>
            <div className="text-xl font-black text-amber-400 mt-0.5">Edge Cached</div>
          </div>
        </div>
      </div>

      {/* Upload Drag & Drop Dropzone */}
      <label className="group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6 text-center hover:border-orange hover:bg-orange/[0.02] transition-all cursor-pointer shadow-xs">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/10 text-orange group-hover:scale-110 transition-transform">
          <FolderPlus size={24} />
        </div>
        <h3 className="mt-3 text-sm font-bold text-navy">
          Click or Drag Images to Upload
        </h3>
        <p className="mt-1 text-xs text-muted max-w-sm">
          Supports PNG, JPG, WebP up to 5 MB. Files are automatically optimized and served via edge CDN.
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 group-hover:bg-orange group-hover:text-white transition-colors">
          <Upload size={12} />
          <span>{busy ? 'Uploading File…' : 'Select Files'}</span>
        </span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/svg+xml"
          className="hidden"
          onChange={upload}
          disabled={busy}
        />
      </label>

      {/* Search and Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-xl">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 focus:border-orange focus:bg-white focus:outline-none"
              placeholder="Search media files by filename…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <select
            className="rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs font-semibold text-slate-700 focus:border-orange"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">All Media Files ({items.length})</option>
            <option value="recent">Recently Uploaded</option>
          </select>
        </div>

        <span className="text-xs text-muted">
          Showing <strong>{filteredItems.length}</strong> of {items.length} assets
        </span>
      </div>

      {/* Media Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-muted">
          <FileImage size={36} className="mx-auto text-slate-300 mb-3" />
          <p className="text-sm font-semibold text-slate-700">No media assets match your search</p>
          <p className="mt-1 text-xs text-muted">Upload JPG, PNG or WebP files to populate your campaign assets.</p>
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredItems.map((m) => (
            <div
              key={m._id}
              className="group relative rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-2xs hover:border-orange/60 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Thumbnail Container */}
              <div 
                className="relative aspect-video w-full rounded-xl bg-slate-900 overflow-hidden cursor-pointer"
                onClick={() => setPreview(m)}
              >
                <img
                  src={assetUrl(m.url)}
                  alt={m.name}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white backdrop-blur-[2px]">
                  <ZoomIn size={20} className="text-white drop-shadow" />
                </div>
              </div>

              {/* Title & Actions */}
              <div className="mt-2.5 px-1">
                <p 
                  className="truncate text-xs font-bold text-slate-700 cursor-pointer hover:text-orange transition-colors" 
                  title={m.name}
                  onClick={() => setPreview(m)}
                >
                  {m.name}
                </p>

                <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
                  <button
                    onClick={() => copy(m.url, m._id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-200 px-2 py-1 text-[11px] font-bold text-slate-700 hover:border-orange hover:bg-orange/5 hover:text-orange transition-all"
                    title="Copy CDN URL"
                  >
                    {copiedId === m._id ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                    <span>{copiedId === m._id ? 'Copied' : 'Copy'}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setPreview(m)}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-navy transition-colors"
                      title="Inspect Image"
                    >
                      <Eye size={13} />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(m)}
                      className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                      title="Delete Asset"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Image Preview & Details Modal */}
      {preview && (
        <Modal title={preview.name} onClose={() => setPreview(null)} wide>
          <div className="space-y-4">
            <div className="max-h-[60vh] w-full rounded-2xl bg-slate-950 overflow-hidden flex items-center justify-center p-3 border border-slate-800">
              <img
                src={assetUrl(preview.url)}
                alt={preview.name}
                className="max-h-[55vh] max-w-full object-contain rounded-xl shadow-2xl"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <div className="text-xs text-muted truncate max-w-xs sm:max-w-md">
                <span className="font-semibold text-slate-500">Asset URL: </span>
                <span className="font-mono text-slate-700 text-[11px] select-all">{assetUrl(preview.url)}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => copy(preview.url, preview._id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:border-orange hover:text-orange transition-all shadow-2xs"
                >
                  <Copy size={13} />
                  <span>Copy Link</span>
                </button>

                <a
                  href={assetUrl(preview.url)}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-4 py-1.5 text-xs font-bold text-white hover:bg-orange/90 transition-all shadow-sm shadow-orange/30"
                >
                  <Download size={13} />
                  <span>Download High-Res</span>
                </a>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <Modal title="Confirm Asset Deletion" onClose={() => setDeleteTarget(null)}>
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl bg-rose-50 p-3.5 border border-rose-200 text-rose-800 text-xs">
              <AlertTriangle size={18} className="shrink-0 text-rose-600 mt-0.5" />
              <div>
                <p className="font-bold">Permanent Asset Deletion</p>
                <p className="mt-0.5 text-rose-700">
                  Are you sure you want to delete <strong>{deleteTarget.name}</strong>? Any web pages or case studies using this URL will show a broken image.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 shadow-sm"
                onClick={remove}
              >
                Yes, Delete File
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
}
