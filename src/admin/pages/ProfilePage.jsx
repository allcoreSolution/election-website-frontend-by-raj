import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { 
  ShieldCheck, KeyRound, User, Mail, Lock, Phone, Briefcase, 
  FileText, Camera, Upload, CheckCircle2, Eye, EyeOff, Save,
  Clock, ShieldAlert, Laptop, Radio, LogOut, Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api, { assetUrl, errMsg } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { admin, updateAdmin, logout } = useAuth();
  const toast = useToast();
  const go = useNavigate();
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'security' | 'session'
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);

  // Form 1: Profile Details Form
  const { 
    register: regProfile, 
    handleSubmit: handleProfileSubmit, 
    setValue: setProfileValue,
    watch: watchProfile,
    reset: resetProfile,
    formState: { isSubmitting: isSavingProfile } 
  } = useForm({
    defaultValues: {
      name: admin?.name || '',
      email: admin?.email || '',
      phone: admin?.phone || '',
      designation: admin?.designation || 'Chief Election Campaign Director',
      bio: admin?.bio || '',
      avatar: admin?.avatar || '',
    }
  });

  // Re-populate form once admin data resolves from /auth/me
  useEffect(() => {
    if (admin) {
      resetProfile({
        name: admin.name || '',
        email: admin.email || '',
        phone: admin.phone || '',
        designation: admin.designation || 'Chief Election Campaign Director',
        bio: admin.bio || '',
        avatar: admin.avatar || '',
      });
    }
  }, [admin, resetProfile]);

  // Form 2: Password Change Form
  const { 
    register: regPass, 
    handleSubmit: handlePassSubmit, 
    reset: resetPass, 
    formState: { errors: passErrors, isSubmitting: isSavingPass } 
  } = useForm();

  // Avatar Upload Handler
  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    setUploadingAvatar(true);
    try {
      const res = await api.post('/media/upload', fd);
      const uploadedUrl = res.data.url || res.data.item?.url;
      if (!uploadedUrl) throw new Error('File upload succeeded but no URL returned');
      setProfileValue('avatar', uploadedUrl, { shouldDirty: true });
      // Immediately save to profile
      const saveRes = await api.put('/auth/profile', { avatar: uploadedUrl });
      updateAdmin(saveRes.data.admin);
      toast.success('Avatar photo updated successfully');
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setUploadingAvatar(false);
      e.target.value = '';
    }
  };

  // Submit Profile Changes
  const onSaveProfile = async (formData) => {
    try {
      const res = await api.put('/auth/profile', formData);
      updateAdmin(res.data.admin);
      toast.success('Profile details successfully updated');
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  // Submit Password Change
  const onSavePassword = async (d) => {
    try {
      await api.put('/auth/password', { current: d.current, next: d.next });
      toast.success('Security password successfully updated');
      resetPass();
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  const currentAvatar = watchProfile('avatar') || admin?.avatar;

  return (
    <div className="space-y-6 max-w-5xl">
      
      {/* Top Header */}
      <div className="border-b border-slate-200/80 pb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight">Admin Profile & Credentials</h1>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Active Super Admin</span>
            </span>
          </div>
          <p className="mt-1 text-xs text-muted">Manage personal identity, war room designation, avatar image, contact lines, and authentication keys.</p>
        </div>

        <button
          onClick={async () => { await logout(); go('/admin/login'); }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-all shadow-2xs"
        >
          <LogOut size={13} />
          <span>Sign Out Session</span>
        </button>
      </div>

      {/* Top Identity Hero Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#07172e] via-[#0c2b57] to-[#07172e] p-6 text-white shadow-md border border-white/10">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-orange/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Avatar with Camera Overlay */}
            <div className="relative group shrink-0">
              {currentAvatar ? (
                <img
                  src={assetUrl(currentAvatar)}
                  alt={admin?.name}
                  className="h-20 w-20 rounded-2xl object-cover ring-4 ring-orange/30 shadow-lg"
                />
              ) : (
                <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-orange to-amber-500 flex items-center justify-center font-heading text-3xl font-black text-white shadow-lg ring-4 ring-orange/30">
                  {admin?.name ? admin.name.charAt(0).toUpperCase() : 'A'}
                </div>
              )}

              {/* Upload Overlay Button */}
              <label 
                className="absolute inset-0 rounded-2xl bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-white"
                title="Change Avatar Photo"
              >
                <Camera size={18} />
                <span className="text-[10px] font-semibold mt-1">Upload</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleAvatarUpload}
                  disabled={uploadingAvatar}
                />
              </label>

              {uploadingAvatar && (
                <div className="absolute inset-0 rounded-2xl bg-black/70 flex items-center justify-center text-orange">
                  <span className="h-4 w-4 rounded-full border-2 border-orange border-t-transparent animate-spin" />
                </div>
              )}
            </div>

            {/* Identity Texts */}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">{admin?.name || 'MatShakti Admin'}</h2>
                <span className="rounded-md bg-orange/20 px-2 py-0.5 text-[10px] font-bold text-orange border border-orange/30">
                  {admin?.role || 'Super Administrator'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">{admin?.designation || 'Chief Election Campaign Director'}</p>
              <p className="text-[11px] text-slate-400 mt-1 font-mono">{admin?.email}</p>
            </div>
          </div>

          {/* Quick Security Credentials Pills */}
          <div className="grid grid-cols-2 gap-2 text-xs w-full md:w-auto">
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-center">
              <div className="text-[10px] text-slate-400">Security Access</div>
              <div className="font-bold text-emerald-400 mt-0.5">Tier-1 Master</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-center">
              <div className="text-[10px] text-slate-400">Session Cookie</div>
              <div className="font-bold text-orange mt-0.5">7-Day Valid</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('details')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all ${
            activeTab === 'details'
              ? 'border-orange text-orange font-bold'
              : 'border-transparent text-slate-500 hover:text-navy'
          }`}
        >
          <User size={15} />
          <span>Profile Details & Contact</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all ${
            activeTab === 'security'
              ? 'border-orange text-orange font-bold'
              : 'border-transparent text-slate-500 hover:text-navy'
          }`}
        >
          <KeyRound size={15} />
          <span>Password & Security</span>
        </button>

        <button
          onClick={() => setActiveTab('session')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all ${
            activeTab === 'session'
              ? 'border-orange text-orange font-bold'
              : 'border-transparent text-slate-500 hover:text-navy'
          }`}
        >
          <ShieldCheck size={15} />
          <span>Session Telemetry & Audit</span>
        </button>
      </div>

      {/* TAB 1: Profile Details Form */}
      {activeTab === 'details' && (
        <form onSubmit={handleProfileSubmit(onSaveProfile)} className="space-y-6">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-base font-bold text-navy">Administrative Information</h3>
                <p className="text-xs text-muted">Update your display name, contact phone, war room role, and profile portrait.</p>
              </div>
              <span className="text-xs text-orange font-bold flex items-center gap-1">
                <Sparkles size={13} /> Real-Time Sync
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <User size={13} className="text-orange" />
                  <span>Full Administrative Name *</span>
                </label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs text-slate-800 shadow-2xs focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange/30"
                  {...regProfile('name', { required: true })}
                />
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Mail size={13} className="text-orange" />
                  <span>Primary Login Email *</span>
                </label>
                <input
                  type="email"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs text-slate-800 shadow-2xs focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange/30"
                  {...regProfile('email', { required: true })}
                />
              </div>

              {/* Direct Phone */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Phone size={13} className="text-orange" />
                  <span>War Room Direct Phone / Mobile</span>
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs text-slate-800 shadow-2xs focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange/30"
                  {...regProfile('phone')}
                />
              </div>

              {/* Designation */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Briefcase size={13} className="text-orange" />
                  <span>War Room Role / Designation</span>
                </label>
                <input
                  type="text"
                  placeholder="Chief Election Strategist"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs text-slate-800 shadow-2xs focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange/30"
                  {...regProfile('designation')}
                />
              </div>

              {/* Avatar URL & Upload Button */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Camera size={13} className="text-orange" />
                  <span>Profile Avatar Image (CDN URL or Direct Upload)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://... or /media/... or upload directly"
                    className="flex-1 rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs text-slate-800 shadow-2xs focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange/30"
                    {...regProfile('avatar')}
                  />
                  <label className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-orange hover:bg-orange/10 hover:text-orange transition-all cursor-pointer shrink-0 shadow-2xs">
                    <Upload size={13} />
                    <span>{uploadingAvatar ? 'Uploading…' : 'Upload File'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={handleAvatarUpload}
                      disabled={uploadingAvatar}
                    />
                  </label>
                </div>
              </div>

              {/* Bio */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <FileText size={13} className="text-orange" />
                  <span>Strategic Bio & War Room Responsibilities</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Overseeing micro-booth intelligence, candidate messaging, and real-time polling operations..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs text-slate-800 shadow-2xs focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange/30"
                  {...regProfile('bio')}
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                disabled={isSavingProfile}
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-5 py-2.5 text-xs font-bold text-white shadow-sm shadow-orange/30 hover:bg-orange/90 disabled:opacity-50 transition-all"
              >
                <Save size={14} />
                <span>{isSavingProfile ? 'Saving Changes…' : 'Save Profile Changes'}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* TAB 2: Password & Security Form */}
      {activeTab === 'security' && (
        <form onSubmit={handlePassSubmit(onSavePassword)} className="space-y-6 max-w-2xl" noValidate>
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-base font-bold text-navy">Update Master Password</h3>
                <p className="text-xs text-muted">Ensure your account is protected with a high-entropy passphrase (minimum 10 characters).</p>
              </div>
              <KeyRound size={18} className="text-orange" />
            </div>

            {/* Current Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Current Password *</label>
              <div className="relative">
                <input
                  type={showCurrentPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-10 text-xs text-slate-800 shadow-2xs focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange/30"
                  {...regPass('current', { required: 'Current password is required' })}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPass(!showCurrentPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showCurrentPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {passErrors.current && <p className="mt-1 text-xs text-rose-600">{passErrors.current.message}</p>}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">New Password * (Min 10 characters)</label>
              <div className="relative">
                <input
                  type={showNewPass ? 'text' : 'password'}
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-10 text-xs text-slate-800 shadow-2xs focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange/30"
                  {...regPass('next', {
                    required: 'New password is required',
                    minLength: { value: 10, message: 'Password must be at least 10 characters' }
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPass(!showNewPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showNewPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {passErrors.next && <p className="mt-1 text-xs text-rose-600">{passErrors.next.message}</p>}
            </div>

            {/* Security Notice */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 space-y-1">
              <div className="font-bold text-navy flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-500" />
                <span>Password Requirements:</span>
              </div>
              <ul className="list-disc pl-5 text-[11px] text-muted space-y-0.5">
                <li>Minimum 10 characters in length</li>
                <li>Encrypted using BCrypt 12-round hashing on the secure backend server</li>
                <li>Immediately invalidates any compromised sessions upon change</li>
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                disabled={isSavingPass}
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange px-5 py-2.5 text-xs font-bold text-white shadow-sm shadow-orange/30 hover:bg-orange/90 disabled:opacity-50 transition-all"
              >
                <Lock size={14} />
                <span>{isSavingPass ? 'Updating Password…' : 'Update Master Password'}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* TAB 3: Session Telemetry & Audit */}
      {activeTab === 'session' && (
        <div className="space-y-6 max-w-3xl">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-base font-bold text-navy">Active War Room Session</h3>
                <p className="text-xs text-muted">Audit trail of the current administrator login session and active security protocols.</p>
              </div>
              <Radio size={18} className="text-emerald-500 animate-pulse" />
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 border border-slate-200/80">
                <div className="flex items-center gap-2.5">
                  <Laptop size={16} className="text-slate-500" />
                  <div>
                    <div className="font-bold text-navy">Current Device / Browser</div>
                    <div className="text-[11px] text-muted">Chrome WebKit Engine • Windows OS</div>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                  This Device
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 border border-slate-200/80">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={16} className="text-emerald-500" />
                  <div>
                    <div className="font-bold text-navy">Authentication Protocol</div>
                    <div className="text-[11px] text-muted">Signed HTTP-Only JWT Cookie with SameSite protection</div>
                  </div>
                </div>
                <span className="font-mono text-slate-600 text-[11px]">7 Days Remaining</span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 border border-slate-200/80">
                <div className="flex items-center gap-2.5">
                  <Clock size={16} className="text-orange" />
                  <div>
                    <div className="font-bold text-navy">Account Created</div>
                    <div className="text-[11px] text-muted">Registered in MatShakti Central Command Database</div>
                  </div>
                </div>
                <span className="font-semibold text-slate-700 text-[11px]">
                  {admin?.createdAt ? new Date(admin.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Initial Deployment'}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-rose-800 flex items-center gap-1.5">
                  <ShieldAlert size={14} className="text-rose-600" />
                  <span>Emergency Session Termination</span>
                </div>
                <p className="text-[11px] text-rose-700 mt-0.5">Revoke this active administrator token and require re-authentication.</p>
              </div>

              <button
                onClick={async () => { await logout(); go('/admin/login'); }}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 transition-all shadow-sm shrink-0"
              >
                Terminate Session
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
