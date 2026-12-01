import { useEffect, useState } from 'react';
import {
  Mail, Send, Eye, Copy, CheckCircle2, AlertTriangle,
  Smartphone, Monitor, Sparkles, UserCheck, FileCode2,
  Settings2, Save, ShieldCheck, ChevronDown, ChevronUp, Wifi
} from 'lucide-react';
import api, { errMsg } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useSettings } from '../../context/SettingsContext';

const PRESETS = [
  {
    id: 'inquiry',
    label: 'Inquiry Follow-up (EN)',
    badge: 'STRATEGY DESK',
    subject: 'Response to Your Campaign Inquiry - MatShakti',
    intro: 'Thank you for connecting with the MatShakti Election War Room. Our senior campaign strategy team has reviewed your constituency briefing.',
    message: 'We would be pleased to schedule a confidential 30-minute assessment call to discuss booth telemetry, voter survey scope, and ground mobilization plans tailored to your seat.\n\nPlease share your preferred date and time slot, or reply directly to this email.',
    ctaLabel: 'Book Strategy Consultation',
  },
  {
    id: 'inquiry-hi',
    label: 'पूछताछ उत्तर (हिंदी)',
    badge: 'रणनीति डेस्क',
    subject: 'आपकी चुनावी पूछताछ पर उत्तर - MatShakti',
    intro: 'MatShakti चुनावी वॉर रूम से संपर्क करने के लिए धन्यवाद। हमारी वरिष्ठ रणनीति टीम ने आपके निर्वाचन क्षेत्र के विवरण की समीक्षा की है।',
    message: 'हम आपके क्षेत्र की बूथ स्थिति, मतदाता सर्वेक्षण और ज़मीनी प्रचार रणनीति पर एक गोपनीय 30 मिनट की समीक्षा बैठक करना चाहते हैं।\n\nकृपया अपनी सुविधा अनुसार समय साझा करें या सीधे इस ईमेल पर उत्तर दें।',
    ctaLabel: 'परामर्श स्लॉट बुक करें',
  },
  {
    id: 'consultation',
    label: 'Consultation Confirmed',
    badge: 'SLOT CONFIRMED',
    subject: 'Your Confidential Briefing Slot is Confirmed - MatShakti',
    intro: 'Your closed-door consultation with our Chief Campaign Strategist has been confirmed.',
    message: 'Our research desk is preparing a preliminary demographic brief for your constituency ahead of our discussion. All shared information remains strictly protected under our bilateral NDA protocol.\n\nWe look forward to speaking with you.',
    ctaLabel: 'Visit MatShakti Portal',
  },
  {
    id: 'village',
    label: 'Gram Panchayat Proposal',
    badge: 'GRAMIN WAR ROOM',
    subject: 'Gram Panchayat & Village Election Strategy Plan - MatShakti',
    intro: 'Thank you for reaching out regarding rural local body and Gram Panchayat campaign management.',
    message: 'Our rural campaign wing specializes in ward-by-ward voter outreach, village development Sankalp Patra drafting, regional dialect WhatsApp messaging, and polling-day booth coverage.\n\nReply to this message to receive a tailored campaign checklist for your Panchayat.',
    ctaLabel: 'Explore Village Services',
  },
];

const APPS_SCRIPT_SNIPPET = `function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  MailApp.sendEmail({
    to: d.to,
    subject: d.subject,
    htmlBody: d.html,
    name: d.senderName || 'MatShakti'
  });
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

export default function EmailPage() {
  const toast = useToast();
  const { site } = useSettings();
  const [status, setStatus] = useState(null);
  const [leads, setLeads] = useState([]);
  const [sending, setSending] = useState(false);
  const [savingCfg, setSavingCfg] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [sendError, setSendError] = useState('');
  const [previewHtml, setPreviewHtml] = useState('');
  const [viewMode, setViewMode] = useState('desktop');

  const [cfg, setCfg] = useState({
    provider: 'smtp',
    senderName: 'MatShakti',
    senderEmail: '',
    notifyEmail: '',
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    smtpUser: '',
    smtpPass: '',
    apiKey: '',
    webhookUrl: '',
  });

  const [form, setForm] = useState({
    to: '',
    recipientName: '',
    badge: PRESETS[0].badge,
    subject: PRESETS[0].subject,
    intro: PRESETS[0].intro,
    message: PRESETS[0].message,
    ctaLabel: PRESETS[0].ctaLabel,
    ctaUrl: typeof window !== 'undefined' ? `${window.location.origin}/book-consultation` : '',
  });

  const applyStatusToState = (d) => {
    if (!d) return;
    setStatus(d);
    setCfg((prev) => ({
      ...prev,
      provider: d.provider || 'smtp',
      senderName: d.senderName || site?.name || 'MatShakti',
      senderEmail: d.senderEmail || site?.email || '',
      notifyEmail: d.notifyEmail || site?.email || '',
      smtpHost: d.smtpHost || 'smtp.gmail.com',
      smtpPort: d.smtpPort || 587,
      smtpUser: d.smtpUser || '',
      webhookUrl: d.webhookUrl || '',
      smtpPass: '',
      apiKey: '',
    }));
  };

  useEffect(() => {
    api.get('/email/status').then((r) => applyStatusToState(r.data)).catch(() => {});
    Promise.all([
      api.get('/contacts?limit=20').catch(() => ({ data: { items: [] } })),
      api.get('/consultations?limit=20').catch(() => ({ data: { items: [] } })),
    ]).then(([cRes, bRes]) => {
      const cList = (cRes.data?.items || []).map((x) => ({
        id: `c-${x._id}`,
        name: x.name,
        email: x.email,
        tag: `Contact: ${x.subject || 'Inquiry'}`,
      }));
      const bList = (bRes.data?.items || []).map((x) => ({
        id: `b-${x._id}`,
        name: x.name,
        email: x.email,
        tag: `Consultation: ${x.service || 'Slot'}`,
      }));
      setLeads([...bList, ...cList].filter((l) => l.email));
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      api.post('/email/preview', form)
        .then((r) => setPreviewHtml(r.data?.html || ''))
        .catch(() => {});
    }, 250);
    return () => clearTimeout(timer);
  }, [form]);

  const applyPreset = (p) => {
    setForm((prev) => ({
      ...prev,
      badge: p.badge,
      subject: p.subject,
      intro: p.intro,
      message: p.message,
      ctaLabel: p.ctaLabel,
    }));
    toast.info(`Loaded "${p.label}" template`, { title: 'Template Applied' });
  };

  const selectLead = (leadId) => {
    const found = leads.find((l) => l.id === leadId);
    if (!found) return;
    setForm((prev) => ({
      ...prev,
      to: found.email,
      recipientName: found.name,
    }));
  };

  const copyText = async (text, label) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied to clipboard!`);
    } catch {
      toast.error('Copy failed');
    }
  };

  const saveEmailConfig = async (e) => {
    e.preventDefault();
    setSavingCfg(true);
    setSendError('');
    try {
      const r = await api.put('/email/config', cfg);
      applyStatusToState(r.data);
      toast.success(r.data?.message || 'Email settings saved successfully!', { title: 'Settings Saved' });
    } catch (err) {
      toast.error(errMsg(err), { title: 'Save Failed' });
    } finally {
      setSavingCfg(false);
    }
  };

  const testConnection = async () => {
    setVerifying(true);
    setSendError('');
    try {
      const r = await api.post('/email/verify');
      toast.success(r.data?.message || 'Mailer connection verified!', { title: 'Connection Verified' });
    } catch (err) {
      const msg = errMsg(err);
      setSendError(msg);
      toast.error(msg, { title: 'Connection Issue' });
    } finally {
      setVerifying(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    setSending(true);
    setSendError('');
    try {
      const r = await api.post('/email/send', form);
      toast.success(r.data?.message || 'Branded email sent successfully!', { title: 'Email Dispatched' });
    } catch (err) {
      const msg = errMsg(err);
      setSendError(msg);
      toast.error(msg, { title: 'Email Not Sent' });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-3 py-1 text-xs font-bold text-orange">
            <Mail size={13} /> MATSHAKTI EMAIL DISPATCH CENTER
          </span>
          <h1 className="mt-2 text-2xl font-bold font-heading text-navy">
            {site?.name || 'MatShakti'} Branded Email Studio
          </h1>
          <p className="text-sm text-muted">
            Configure Gmail / HTTPS delivery, preview the official {site?.name || 'MatShakti'} email page, and send branded emails.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowConfig((v) => !v)}
            className="btn btn-navy text-xs py-2 px-3.5"
          >
            <Settings2 size={14} />
            <span>{showConfig ? 'Hide Mailer Settings' : 'Gmail & Mailer Settings'}</span>
            {showConfig ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          <button
            type="button"
            onClick={() => copyText(previewHtml, 'MatShakti HTML email page')}
            className="btn btn-ghost text-xs py-2 px-3.5"
          >
            <Copy size={14} /> Copy Email HTML
          </button>
        </div>
      </div>

      {/* Mailer Status Strip */}
      {status && (
        <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs ${
          status.configured
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
            : 'border-amber-200 bg-amber-50 text-amber-900'
        }`}>
          <div className="flex items-center gap-2.5">
            {status.configured ? (
              <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle size={18} className="text-amber-600 shrink-0" />
            )}
            <div>
              <span className="font-bold">
                {status.configured ? `Mailer Active (${(status.provider || 'smtp').toUpperCase()}):` : 'Email Delivery Needs Setup:'}
              </span>{' '}
              {status.configured
                ? `Sending as ${status.from} | Admin alerts: ${status.notifyEmail}`
                : 'Click "Gmail & Mailer Settings" above to save your Gmail / Brevo / Webhook details.'}
            </div>
          </div>

          <button
            type="button"
            onClick={testConnection}
            disabled={verifying}
            className="inline-flex items-center gap-1.5 rounded-lg border border-current/20 bg-white/80 px-3 py-1.5 text-[11px] font-bold hover:bg-white transition"
          >
            <Wifi size={13} />
            {verifying ? 'Checking…' : 'Verify Connection'}
          </button>
        </div>
      )}

      {/* Detailed Send/Connection Alert (e.g. Render SMTP port block guidance) */}
      {sendError && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800" role="alert">
          <AlertTriangle size={17} className="text-red-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold">Delivery Notice</div>
            <div>{sendError}</div>
          </div>
        </div>
      )}

      {/* Collapsible Email / Gmail Settings Form (Saves directly to MongoDB!) */}
      {showConfig && (
        <form onSubmit={saveEmailConfig} className="card space-y-5 border-orange/30 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-navy flex items-center gap-2">
                <ShieldCheck size={17} className="text-orange" /> Save Mailer &amp; Gmail Configuration
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Saved securely in MongoDB. Note: Render Free servers block outbound SMTP ports (465/587) — use <strong>Google Apps Script</strong> or <strong>Brevo/Resend HTTPS API</strong> for 100% live Render delivery!
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCfg((c) => ({ ...c, provider: 'smtp', smtpHost: 'smtp.gmail.com', smtpPort: 587 }))}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy hover:border-orange"
            >
              Fill Gmail SMTP Defaults
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="label text-xs">Delivery Mode</label>
              <select
                className="input"
                value={cfg.provider}
                onChange={(e) => setCfg((c) => ({ ...c, provider: e.target.value }))}
              >
                <option value="webhook">Gmail Apps Script (HTTPS - Free on Render)</option>
                <option value="brevo">Brevo HTTPS API (Free 300/day on Render)</option>
                <option value="resend">Resend HTTPS API (Free on Render)</option>
                <option value="smtp">Gmail / Custom SMTP (Local / Paid Host)</option>
              </select>
            </div>
            <div>
              <label className="label text-xs">Sender Name</label>
              <input
                className="input"
                value={cfg.senderName}
                onChange={(e) => setCfg((c) => ({ ...c, senderName: e.target.value }))}
                placeholder="MatShakti"
              />
            </div>
            <div>
              <label className="label text-xs">Sender Email (From)</label>
              <input
                type="email"
                className="input"
                value={cfg.senderEmail}
                onChange={(e) => setCfg((c) => ({ ...c, senderEmail: e.target.value }))}
                placeholder="matshakti@gmail.com"
              />
            </div>
            <div>
              <label className="label text-xs">Admin Alert Email (Notify)</label>
              <input
                type="email"
                className="input"
                value={cfg.notifyEmail}
                onChange={(e) => setCfg((c) => ({ ...c, notifyEmail: e.target.value }))}
                placeholder="matshakti@gmail.com"
              />
            </div>
          </div>

          {cfg.provider === 'smtp' && (
            <div className="grid gap-4 sm:grid-cols-4 rounded-xl bg-slate-50 p-4 border border-slate-200">
              <div>
                <label className="label text-xs">SMTP Host</label>
                <input
                  className="input"
                  value={cfg.smtpHost}
                  onChange={(e) => setCfg((c) => ({ ...c, smtpHost: e.target.value }))}
                  placeholder="smtp.gmail.com"
                />
              </div>
              <div>
                <label className="label text-xs">SMTP Port</label>
                <input
                  type="number"
                  className="input"
                  value={cfg.smtpPort}
                  onChange={(e) => setCfg((c) => ({ ...c, smtpPort: Number(e.target.value) || 587 }))}
                />
              </div>
              <div>
                <label className="label text-xs">Gmail / SMTP Username</label>
                <input
                  className="input"
                  value={cfg.smtpUser}
                  onChange={(e) => setCfg((c) => ({ ...c, smtpUser: e.target.value }))}
                  placeholder="yourgmail@gmail.com"
                />
              </div>
              <div>
                <label className="label text-xs">
                  App Password {status?.hasPassword ? '(Saved — leave blank to keep)' : ''}
                </label>
                <input
                  type="password"
                  className="input"
                  value={cfg.smtpPass}
                  onChange={(e) => setCfg((c) => ({ ...c, smtpPass: e.target.value }))}
                  placeholder={status?.hasPassword ? '••••••••••••' : '16-char Google App Password'}
                />
              </div>
            </div>
          )}

          {(cfg.provider === 'brevo' || cfg.provider === 'resend') && (
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
              <label className="label text-xs">
                {cfg.provider === 'brevo' ? 'Brevo API Key (xkeysib-...)' : 'Resend API Key (re_...)'}{' '}
                {status?.hasApiKey ? '(Saved — leave blank to keep)' : ''}
              </label>
              <input
                type="password"
                className="input"
                value={cfg.apiKey}
                onChange={(e) => setCfg((c) => ({ ...c, apiKey: e.target.value }))}
                placeholder={status?.hasApiKey ? '••••••••••••' : 'Paste HTTPS API key here'}
              />
            </div>
          )}

          {cfg.provider === 'webhook' && (
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-3">
              <div>
                <label className="label text-xs">Google Apps Script Web App URL (Sends via Your Own Gmail!)</label>
                <input
                  type="url"
                  className="input"
                  value={cfg.webhookUrl}
                  onChange={(e) => setCfg((c) => ({ ...c, webhookUrl: e.target.value }))}
                  placeholder="https://script.google.com/macros/s/.../exec"
                />
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3 text-[11px] text-slate-600 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy">Quick Setup (script.google.com ➔ New Project ➔ Deploy as Web App ➔ Anyone):</span>
                  <button
                    type="button"
                    onClick={() => copyText(APPS_SCRIPT_SNIPPET, 'Google Apps Script code')}
                    className="text-orange font-bold hover:underline"
                  >
                    Copy Script
                  </button>
                </div>
                <pre className="overflow-x-auto rounded bg-slate-900 p-2 text-[10px] text-slate-100">{APPS_SCRIPT_SNIPPET}</pre>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button type="button" onClick={testConnection} disabled={verifying} className="btn btn-ghost">
              <Wifi size={15} /> {verifying ? 'Testing…' : 'Verify Connection'}
            </button>
            <button type="submit" disabled={savingCfg} className="btn btn-primary">
              <Save size={15} /> {savingCfg ? 'Saving…' : 'Save Email Settings'}
            </button>
          </div>
        </form>
      )}

      {/* Main Split Studio: Compose Form (Left) + Live Email Page Preview (Right) */}
      <div className="grid gap-6 xl:grid-cols-12 items-start">
        {/* Left: Composer */}
        <form onSubmit={handleSend} className="xl:col-span-5 card space-y-4 shadow-sm">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-navy flex items-center gap-2">
              <Sparkles size={16} className="text-orange" /> Compose Branded Email
            </h2>
            <p className="text-[11px] text-muted mt-0.5">
              Choose a quick template or pick a recent lead below
            </p>
          </div>

          {/* Preset Templates */}
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
              Quick Templates
            </label>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-navy hover:border-orange hover:bg-orange/5 hover:text-orange transition"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Pick Lead */}
          {leads.length > 0 && (
            <div>
              <label className="label flex items-center gap-1.5 text-xs">
                <UserCheck size={13} className="text-orange" /> Quick Pick from Inquiries / Consultations
              </label>
              <select className="input text-xs" defaultValue="" onChange={(e) => selectLead(e.target.value)}>
                <option value="">-- Select a lead to auto-fill email --</option>
                {leads.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} ({l.email}) — {l.tag}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label text-xs">Recipient Email *</label>
              <input
                type="email"
                required
                className="input"
                placeholder="candidate@example.com"
                value={form.to}
                onChange={(e) => setForm((f) => ({ ...f, to: e.target.value }))}
              />
            </div>
            <div>
              <label className="label text-xs">Recipient Name</label>
              <input
                type="text"
                className="input"
                placeholder="e.g. Anand Vikram Singh"
                value={form.recipientName}
                onChange={(e) => setForm((f) => ({ ...f, recipientName: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="label text-xs">Email Subject *</label>
              <input
                type="text"
                required
                className="input"
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
              />
            </div>
            <div>
              <label className="label text-xs">Header Badge</label>
              <input
                type="text"
                className="input"
                value={form.badge}
                onChange={(e) => setForm((f) => ({ ...f, badge: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label className="label text-xs">Intro Highlight Line</label>
            <input
              type="text"
              className="input"
              value={form.intro}
              onChange={(e) => setForm((f) => ({ ...f, intro: e.target.value }))}
            />
          </div>

          <div>
            <label className="label text-xs">Message Body *</label>
            <textarea
              rows={5}
              required
              className="input resize-y"
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label text-xs">Action Button Text</label>
              <input
                type="text"
                className="input"
                value={form.ctaLabel}
                onChange={(e) => setForm((f) => ({ ...f, ctaLabel: e.target.value }))}
              />
            </div>
            <div>
              <label className="label text-xs">Action Button URL</label>
              <input
                type="url"
                className="input"
                value={form.ctaUrl}
                onChange={(e) => setForm((f) => ({ ...f, ctaUrl: e.target.value }))}
              />
            </div>
          </div>

          <button type="submit" disabled={sending} className="btn btn-primary w-full py-3">
            <Send size={16} />
            {sending ? 'Sending Branded Email…' : `Send ${site?.name || 'MatShakti'} Email`}
          </button>
        </form>

        {/* Right: Live Email Page Preview */}
        <div className="xl:col-span-7 card !p-0 overflow-hidden shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy text-white">
                <Eye size={16} />
              </span>
              <div>
                <h2 className="text-sm font-bold text-navy flex items-center gap-1.5">
                  <span>Live {site?.name || 'MatShakti'} Email Page Preview</span>
                </h2>
                <p className="text-[11px] text-muted">Exact HTML email layout recipients see in Gmail / Outlook</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setViewMode('desktop')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'desktop' ? 'bg-navy text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Monitor size={13} /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewMode('mobile')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'mobile' ? 'bg-navy text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Smartphone size={13} /> Mobile
              </button>
            </div>
          </div>

          <div className="bg-slate-200/70 p-4 flex justify-center">
            {previewHtml ? (
              <iframe
                title="MatShakti Email Page Preview"
                srcDoc={previewHtml}
                sandbox=""
                className={`h-[680px] rounded-xl border border-slate-300 bg-white shadow-inner transition-all duration-300 ${
                  viewMode === 'mobile' ? 'w-[375px]' : 'w-full'
                }`}
              />
            ) : (
              <div className="grid h-[680px] w-full place-items-center text-sm text-muted">
                <span className="flex items-center gap-2"><FileCode2 size={16} /> Rendering email preview…</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
