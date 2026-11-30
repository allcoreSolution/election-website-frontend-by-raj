import { useEffect, useState, useRef } from 'react';
import { NavLink, Navigate, Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Layers, FolderKanban, Users, Briefcase, FileText, 
  Mail, CalendarCheck, MessageSquareQuote, PenSquare, Image, Search, 
  Settings, UserCircle, LogOut, Menu, X, ExternalLink, ChevronRight,
  Home, PanelLeftClose, PanelLeft, ShieldCheck, ChevronDown, KeyRound,
  Sparkles, Bell
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { assetUrl } from '../services/api';

const nav = [
  ['/admin', 'Dashboard', LayoutDashboard, true],
  ['/admin/services', 'Services', Layers],
  ['/admin/projects', 'Projects', FolderKanban],
  ['/admin/team', 'Team', Users],
  ['/admin/jobs', 'Careers', Briefcase],
  ['/admin/applications', 'Job Applications', FileText],
  ['/admin/contacts', 'Contact Inquiries', Mail],
  ['/admin/consultations', 'Consultations', CalendarCheck],
  ['/admin/testimonials', 'Testimonials', MessageSquareQuote],
  ['/admin/content', 'Website Content', PenSquare],
  ['/admin/media', 'Media Library', Image],
  ['/admin/seo', 'SEO', Search],
  ['/admin/settings', 'Settings', Settings],
  ['/admin/profile', 'Admin Profile', UserCircle],
];

export function Protected() {
  const { admin, ready } = useAuth();
  if (!ready) return <div className="grid min-h-screen place-items-center">Loading…</div>;
  return admin ? <AdminLayout /> : <Navigate to="/admin/login" replace />;
}

function AdminLayout() {
  const { admin, logout } = useAuth();
  const { site } = useSettings();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { pathname } = useLocation();
  const go = useNavigate();
  const dropdownRef = useRef(null);

  // Close dropdown and mobile sidebar on route change
  useEffect(() => { 
    setMobileOpen(false); 
    setProfileOpen(false);
  }, [pathname]);

  // Click outside to close profile dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    if (profileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileOpen]);

  useEffect(() => {
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex,nofollow'; document.head.appendChild(m);
    document.title = 'War Room Admin | Janmat360';
    return () => m.remove();
  }, []);

  const currentNav = nav.find(([to, , , end]) => end ? pathname === to : pathname.startsWith(to));
  const pageTitle = currentNav ? currentNav[1] : 'Dashboard';

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      
      {/* FIXED SIDEBAR */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 flex flex-col justify-between overflow-y-auto bg-[#07172e] p-4 text-white transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'lg:translate-x-0' : 'lg:-translate-x-full'
        } ${
          mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Logo & Header */}
          <div className="mb-5 flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/5 p-3">
            <div className="flex items-center gap-2.5">
              {site.logo ? (
                <img
                  src={assetUrl(site.logo)}
                  alt="Logo"
                  className="h-8 w-auto max-w-[80px] object-contain brightness-0 invert"
                />
              ) : (
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange to-amber-500 flex items-center justify-center font-black text-white text-xs shadow-md shadow-orange/30">
                  {site.name ? site.name.charAt(0) : '360°'}
                </div>
              )}
              <div>
                <div className="font-heading text-base font-extrabold tracking-tight leading-tight text-white">
                  {site.name ? site.name : <>JANMAT<span className="text-orange">360°</span></>}
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>War Room Console</span>
                </div>
              </div>
            </div>

            {/* Hide Sidebar button */}
            <button 
              onClick={() => { setSidebarOpen(false); setMobileOpen(false); }}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
              title="Collapse Navigation"
              aria-label="Collapse Navigation"
            >
              <PanelLeftClose size={17} />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1" aria-label="Admin Navigation">
            {nav.map(([to, l, I, end]) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => `group flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-orange to-orange/90 text-white shadow-md shadow-orange/20 font-semibold'
                    : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <I size={16} className="transition-colors group-hover:text-orange shrink-0" />
                  <span className="truncate">{l}</span>
                </div>
                <ChevronRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="mt-4 border-t border-white/10 pt-3">
          <Link
            to="/admin/profile"
            className="mb-2.5 flex items-center gap-2.5 rounded-xl bg-white/[0.04] p-2 border border-white/5 hover:bg-white/[0.08] transition-colors"
          >
            {admin?.avatar ? (
              <img src={assetUrl(admin.avatar)} alt={admin.name} className="h-8 w-8 rounded-full object-cover ring-1 ring-orange/40 shrink-0" />
            ) : (
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange to-amber-500 flex items-center justify-center font-bold text-white text-xs shadow-sm shrink-0">
                {admin?.name ? admin.name.charAt(0).toUpperCase() : 'A'}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-white">{admin?.name || 'Janmat Admin'}</div>
              <div className="text-[10px] text-slate-400 truncate">{admin?.role || 'Super Admin'}</div>
            </div>
            <ChevronRight size={13} className="text-slate-400" />
          </Link>
          <button
            onClick={async () => { await logout(); go('/admin/login'); }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500 hover:text-white transition-all"
          >
            <LogOut size={13} />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-xs lg:hidden" 
          onClick={() => setMobileOpen(false)} 
          aria-hidden="true" 
        />
      )}

      {/* MAIN CONTENT WRAPPER */}
      <div className={`min-h-screen flex flex-col transition-all duration-300 ease-in-out ${
        sidebarOpen ? 'lg:pl-64' : 'lg:pl-0'
      }`}>
        
        {/* Top Sticky Navbar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200/90 bg-white/95 px-4 md:px-6 backdrop-blur-md shadow-xs">
          
          {/* Left: Home / Toggle Sidebar Icon & Clean Breadcrumb */}
          <div className="flex items-center gap-3">
            {/* Desktop Toggle Button with Home Icon */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-orange hover:bg-orange/10 hover:text-orange transition-all shadow-2xs"
              title={sidebarOpen ? "Hide Navigation Sidebar" : "Show Navigation Sidebar"}
            >
              <Home size={14} className="text-orange" />
              <span>{sidebarOpen ? 'Hide Nav' : 'Show Nav'}</span>
            </button>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 text-slate-600 hover:text-navy rounded-lg hover:bg-slate-100"
              aria-label="Open Navigation"
            >
              <Menu size={18} />
            </button>

            <div className="h-4 w-px bg-slate-200 hidden sm:block" />

            {/* Breadcrumb Path */}
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <span className="text-slate-400">War Room</span>
              <ChevronRight size={12} className="text-slate-300" />
              <span className="font-bold text-navy text-xs sm:text-sm">{pageTitle}</span>
            </div>
          </div>

          {/* Right: Status Pill, View Site & Interactive Profile Dropdown */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="hidden md:flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 border border-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>War Room Online</span>
            </div>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-orange/30 bg-orange/5 px-2.5 py-1 text-xs font-semibold text-orange hover:bg-orange hover:text-white transition-all shadow-2xs"
            >
              <span>View Website</span>
              <ExternalLink size={12} />
            </a>

            <div className="h-5 w-px bg-slate-200 hidden sm:block" />

            {/* Profile Dropdown Container */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className={`flex items-center gap-2 rounded-xl p-1.5 transition-all ${
                  profileOpen ? 'bg-orange/10 ring-2 ring-orange/30' : 'hover:bg-slate-100'
                }`}
                aria-expanded={profileOpen}
                aria-haspopup="true"
                title="Admin Account Options"
              >
                {admin?.avatar ? (
                  <img src={assetUrl(admin.avatar)} alt={admin.name} className="h-7 w-7 rounded-full object-cover ring-2 ring-orange/40 shrink-0" />
                ) : (
                  <div className="h-7 w-7 rounded-full bg-navy text-white flex items-center justify-center text-xs font-bold ring-2 ring-orange/30 shrink-0">
                    {admin?.name ? admin.name.charAt(0).toUpperCase() : 'A'}
                  </div>
                )}
                <div className="hidden sm:block text-left leading-tight">
                  <div className="text-xs font-bold text-navy">{admin?.name || 'Admin'}</div>
                </div>
                <ChevronDown size={13} className={`text-slate-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu Modal */}
              {profileOpen && (
                <div className="absolute right-0 top-11 z-50 w-64 rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150">
                  {/* User Profile Header */}
                  <div className="border-b border-slate-100 px-3 py-2.5 mb-1.5 bg-slate-50/70 rounded-xl">
                    <div className="flex items-center gap-2.5">
                      {admin?.avatar ? (
                        <img src={assetUrl(admin.avatar)} alt={admin.name} className="h-10 w-10 rounded-full object-cover ring-2 ring-orange/40 shadow-sm shrink-0" />
                      ) : (
                        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-orange to-amber-500 flex items-center justify-center font-bold text-white text-sm shadow-sm shrink-0">
                          {admin?.name ? admin.name.charAt(0).toUpperCase() : 'A'}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-bold text-navy">{admin?.name || 'Administrator'}</div>
                        <div className="truncate text-[11px] text-muted">{admin?.email || 'admin@janmat360.in'}</div>
                        <span className="mt-1 inline-block rounded-full bg-emerald-50 px-2 py-0.2 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                          {admin?.role || 'Super Administrator'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Links List */}
                  <div className="space-y-0.5 text-xs">
                    <Link
                      to="/admin/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-orange/10 hover:text-orange transition-colors"
                    >
                      <UserCircle size={15} className="text-orange" />
                      <span>My Profile & Password</span>
                    </Link>

                    <Link
                      to="/admin/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-orange/10 hover:text-orange transition-colors"
                    >
                      <Settings size={15} className="text-slate-500" />
                      <span>Global Site Settings</span>
                    </Link>

                    <Link
                      to="/admin/seo"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-orange/10 hover:text-orange transition-colors"
                    >
                      <Search size={15} className="text-slate-500" />
                      <span>SEO Metadata Optimizer</span>
                    </Link>

                    <Link
                      to="/admin/media"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-orange/10 hover:text-orange transition-colors"
                    >
                      <Image size={15} className="text-slate-500" />
                      <span>Media Library Assets</span>
                    </Link>

                    <Link
                      to="/admin/content"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-orange/10 hover:text-orange transition-colors"
                    >
                      <PenSquare size={15} className="text-slate-500" />
                      <span>Website Content Editor</span>
                    </Link>
                  </div>

                  {/* Logout Button */}
                  <div className="mt-1.5 border-t border-slate-100 pt-1.5">
                    <button
                      onClick={async () => {
                        setProfileOpen(false);
                        await logout();
                        go('/admin/login');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      <LogOut size={14} />
                      <span>Sign Out of Console</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Page Content Outlet */}
        <main className="p-4 md:p-6 flex-1 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

    </div>
  );
}
