import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { 
  Phone, Mail, MapPin, Send, ShieldCheck, Clock, 
  Lock, CheckCircle2, MessageSquare, ChevronDown, ChevronUp,
  Building2, Globe2, Sparkles, AlertCircle
} from 'lucide-react';
import { PageHero, PageStatsStrip, Section, Seo, Field, Reveal } from '../components/common/ui';
import Honeypot from '../components/forms/Honeypot';
import { rules } from '../components/forms/rules';
import { useSettings } from '../context/SettingsContext';
import { useToast } from '../context/ToastContext';
import api, { errMsg } from '../services/api';

const QUICK_SUBJECTS = [
  'Full Assembly Election Campaign',
  'Constituency Survey & Psephology',
  'Digital War Room & Video Production',
  'Candidate Image & Public Perception',
  'Panna Pramukh & Cadre Training',
  'General Strategic Inquiry'
];

const FAQS = [
  {
    q: 'How strictly is candidate confidentiality maintained?',
    a: 'Confidentiality is our cardinal rule. All communications, voter survey findings, demographic research, and war room telemetry are protected by legally binding bilateral Non-Disclosure Agreements (NDAs). We never disclose client identities or campaign strategies.'
  },
  {
    q: 'Does Janmat360 work with rival candidates in the same election?',
    a: 'Strictly No. We maintain a non-negotiable exclusivity policy per constituency. Once engaged with a party or candidate for a specific assembly seat or parliamentary constituency, we never advise opposing candidates in that same race.'
  },
  {
    q: 'How fast can a Janmat360 war room be operational on the ground?',
    a: 'Our rapid-response psephology units deploy within 48 to 72 hours of signing. Baseline field surveys commence immediately, and a full-fledged district war room is typically operational within 7 to 10 days.'
  },
  {
    q: 'Can we commission only a baseline voter survey before a full campaign?',
    a: 'Yes. Many political leaders commission our Diagnostic Constituency Baseline Poll first to assess ground realities, anti-incumbency, and winnability before deciding to launch a full-scale 360° campaign.'
  }
];

export default function Contact() {
  const { site } = useSettings();
  const toast = useToast();
  const [openFaq, setOpenFaq] = useState(0);

  const { register, handleSubmit, setValue, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      subject: QUICK_SUBJECTS[0]
    }
  });

  const submit = async (d) => {
    try { 
      await api.post('/contacts', d); 
      toast.success('Your confidential inquiry has been logged in our war room. A senior strategist will reach out within 4 hours.'); 
      reset({
        name: '',
        email: '',
        phone: '',
        organization: '',
        subject: QUICK_SUBJECTS[0],
        message: ''
      }); 
    }
    catch (e) { 
      toast.error(errMsg(e)); 
    }
  };

  const contactPhone = site.phone || '+91 98765 43210';
  const contactEmail = site.email || 'info@janmat360.in';
  const contactAddress = site.address || 'Barakhamba Road, Connaught Place, New Delhi - 110001';

  return (
    <>
      <Seo 
        page="contact" 
        title="Contact War Room Command Center | Janmat360"
        description="Connect directly with Janmat360 political campaign strategists, psephologists, and media architects. Strict confidentiality guaranteed under bilateral NDAs."
      />

      {/* Consistent Navy Page Hero */}
      <PageHero 
        badge="WAR ROOM DIRECT DESK"
        title="Connect with Our Campaign Command Center" 
        text="Initiate a confidential briefing with our senior psephologists, campaign managers, and communications directors. All consultations are protected by strict non-disclosure protocols." 
        crumbs={[['Contact']]} 
      />

      {/* Experience & Trust Strip */}
      <PageStatsStrip stats={[
        { value: '4 Hours', label: 'Average Strategic Response' },
        { value: '100%', label: 'Confidentiality & NDA Protected' },
        { value: '24/7', label: 'Active Election War Room' },
        { value: 'Pan-India', label: 'New Delhi HQ & State Desks' },
      ]} />

      {/* Main Section */}
      <Section className="bg-slate-50 !py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          
          {/* Left Column (5 Cols): Direct Hotlines & Protocols */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange">
                DIRECT CHANNELS
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold font-heading text-navy">
                Reach Our Strategic Leadership
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Whether planning a Vidhan Sabha battle, Lok Sabha constituency mobilization, or baseline psephology survey, our advisory desk is ready to assist.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              {/* Phone Card */}
              <div className="card hover:border-orange hover:shadow-md transition duration-300 flex items-start gap-4 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange/10 text-orange font-bold">
                  <Phone size={22} />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Campaign Hotline & WhatsApp
                  </div>
                  <a 
                    href={`tel:${contactPhone.replace(/\s+/g, '')}`} 
                    className="text-lg font-bold font-heading text-navy hover:text-orange transition-colors block mt-0.5"
                  >
                    {contactPhone}
                  </a>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <Clock size={12} className="text-orange" /> Available 9:00 AM - 9:00 PM IST (24/7 in Active Cycles)
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="card hover:border-orange hover:shadow-md transition duration-300 flex items-start gap-4 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange/10 text-orange font-bold">
                  <Mail size={22} />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Encrypted Strategic Dispatch
                  </div>
                  <a 
                    href={`mailto:${contactEmail}`} 
                    className="text-lg font-bold font-heading text-navy hover:text-orange transition-colors block mt-0.5"
                  >
                    {contactEmail}
                  </a>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <ShieldCheck size={12} className="text-emerald-600" /> Monitored directly by Managing Partners
                  </p>
                </div>
              </div>

              {/* Office Card */}
              <div className="card hover:border-orange hover:shadow-md transition duration-300 flex items-start gap-4 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange/10 text-orange font-bold">
                  <MapPin size={22} />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    National War Room Headquarters
                  </div>
                  <p className="text-sm font-bold text-navy mt-0.5">
                    {contactAddress}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Central Delhi Strategy Suite • In-person consultations by prior appointment only
                  </p>
                </div>
              </div>
            </div>

            {/* Confidentiality Guarantee Card */}
            <div className="rounded-2xl border border-orange/20 bg-orange/5 p-5 text-navy">
              <div className="flex items-center gap-2 font-bold text-orange text-sm mb-1.5">
                <Lock size={16} /> Strict Confidentiality Protocol
              </div>
              <p className="text-xs leading-relaxed text-slate-700">
                All client engagements, candidate identities, survey polling samples, and strategic roadmaps are safeguarded by mutual Non-Disclosure Agreements (NDAs). Your political plans remain 100% proprietary.
              </p>
            </div>

            {/* Regional Desks */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                <Globe2 size={14} className="text-orange" /> Regional Field Desks
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="border-l-2 border-orange pl-2.5">
                  <span className="font-bold text-navy block">Northern Desk</span>
                  <span className="text-slate-500">Lucknow & Chandigarh</span>
                </div>
                <div className="border-l-2 border-orange pl-2.5">
                  <span className="font-bold text-navy block">Western Desk</span>
                  <span className="text-slate-500">Mumbai & Ahmedabad</span>
                </div>
                <div className="border-l-2 border-orange pl-2.5">
                  <span className="font-bold text-navy block">Eastern Desk</span>
                  <span className="text-slate-500">Patna & Kolkata</span>
                </div>
                <div className="border-l-2 border-orange pl-2.5">
                  <span className="font-bold text-navy block">Central Desk</span>
                  <span className="text-slate-500">Bhopal & Raipur</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (7 Cols): High-Impact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="card shadow-md border-slate-200 p-6 sm:p-8">
              <div className="border-b border-slate-200 pb-5 mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-3 py-1 text-xs font-bold text-orange">
                  <Sparkles size={12} /> Confidential Dispatch Form
                </span>
                <h3 className="mt-2 text-2xl font-bold font-heading text-navy">
                  Send a Campaign Inquiry
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Please provide details about your election timeline, target constituency, or research requirements.
                </p>
              </div>

              {/* Quick Subject Selectors */}
              <div className="mb-6">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Select Primary Interest / Service Need:
                </label>
                <div className="flex flex-wrap gap-2">
                  {QUICK_SUBJECTS.map((sub) => (
                    <button
                      type="button"
                      key={sub}
                      onClick={() => setValue('subject', sub, { shouldValidate: true })}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-orange hover:bg-orange/5 hover:text-orange transition-all active:scale-95"
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit(submit)} noValidate className="space-y-4">
                <Honeypot register={register} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Full Name *" error={errors.name?.message}>
                    <input 
                      placeholder="e.g. Anand Vikram Singh" 
                      className="input" 
                      autoComplete="name" 
                      {...register('name', rules.name)} 
                    />
                  </Field>

                  <Field label="Phone / WhatsApp *" error={errors.phone?.message}>
                    <input 
                      placeholder="+91 98765 43210" 
                      className="input" 
                      inputMode="tel" 
                      autoComplete="tel" 
                      {...register('phone', { pattern: rules.phone.pattern })} 
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Official Email Address *" error={errors.email?.message}>
                    <input 
                      placeholder="anand@example.com" 
                      className="input" 
                      type="email" 
                      autoComplete="email" 
                      {...register('email', rules.email)} 
                    />
                  </Field>

                  <Field label="Party / Candidate / Organization" error={errors.organization?.message}>
                    <input 
                      placeholder="e.g. Independent / Political Party / Campaign Core Team" 
                      className="input" 
                      {...register('organization')} 
                    />
                  </Field>
                </div>

                <Field label="Inquiry Subject *" error={errors.subject?.message}>
                  <input 
                    placeholder="e.g. Vidhan Sabha 2024 Campaign Management" 
                    className="input" 
                    {...register('subject', { required: 'Subject is required' })} 
                  />
                </Field>

                <Field label="Constituency Details & Strategic Briefing *" error={errors.message?.message}>
                  <textarea 
                    rows={5} 
                    placeholder="Please include state, target constituency name/tier, current ground challenges, survey scope, or proposed election timeline..." 
                    className="input resize-none" 
                    {...register('message', { 
                      required: 'Message is required', 
                      minLength: { value: 10, message: 'Please write at least 10 characters' } 
                    })} 
                  />
                </Field>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5 text-xs text-slate-500">
                  <ShieldCheck size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    Your inquiry is strictly confidential. Under no circumstances is campaign information disclosed or shared with any third party.
                  </span>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit" 
                    className="btn btn-primary w-full py-3.5 text-base font-bold shadow-lg shadow-orange/20" 
                    disabled={isSubmitting}
                  >
                    <Send size={18} />
                    {isSubmitting ? 'Transmitting to Command Center…' : 'Submit Confidential Inquiry'}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </Section>

      {/* Frequently Asked Questions Section */}
      <Section className="bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-orange">
              WAR ROOM PROTOCOL FAQ
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold font-heading text-navy">
              Frequently Addressed Inquiries
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Key operational policies regarding confidentiality, exclusivity, and ground deployments.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between p-5 text-left font-bold text-navy hover:text-orange transition-colors"
                  >
                    <span className="text-base font-heading">{faq.q}</span>
                    <span className="ml-4 shrink-0 rounded-full bg-slate-100 p-1 text-slate-600">
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600 bg-slate-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Section>
    </>
  );
}
