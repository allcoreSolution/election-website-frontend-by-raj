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
import { useLang } from '../utils/i18n';
import api, { errMsg } from '../services/api';

const QUICK_SUBJECTS_EN = [
  'Full Assembly Election Campaign',
  'Constituency Survey & Psephology',
  'Digital War Room & Video Production',
  'Candidate Image & Public Perception',
  'Panna Pramukh & Cadre Training',
  'General Strategic Inquiry'
];

const QUICK_SUBJECTS_HI = [
  'विधानसभा संपूर्ण चुनावी अभियान',
  'निर्वाचन क्षेत्र सर्वेक्षण व चुनाव विश्लेषण',
  'डिजिटल वॉर रूम व वीडियो निर्माण',
  'प्रत्याशी छवि व जनमत परसेप्शन',
  'पन्ना प्रमुख व कैडर प्रशिक्षण',
  'सामान्य रणनीतिक परामर्श'
];

const FAQS_EN = [
  {
    q: 'How strictly is candidate confidentiality maintained?',
    a: 'Confidentiality is our cardinal rule. All communications, voter survey findings, demographic research, and war room telemetry are protected by legally binding bilateral Non-Disclosure Agreements (NDAs). We never disclose client identities or campaign strategies.'
  },
  {
    q: 'Does MatShakti work with rival candidates in the same election?',
    a: 'Strictly No. We maintain a non-negotiable exclusivity policy per constituency. Once engaged with a party or candidate for a specific assembly seat or parliamentary constituency, we never advise opposing candidates in that same race.'
  },
  {
    q: 'How fast can a MatShakti war room be operational on the ground?',
    a: 'Our rapid-response psephology units deploy within 48 to 72 hours of signing. Baseline field surveys commence immediately, and a full-fledged district war room is typically operational within 7 to 10 days.'
  },
  {
    q: 'Can we commission only a baseline voter survey before a full campaign?',
    a: 'Yes. Many political leaders commission our Diagnostic Constituency Baseline Poll first to assess ground realities, anti-incumbency, and winnability before deciding to launch a full-scale 360° campaign.'
  }
];

const FAQS_HI = [
  {
    q: 'प्रत्याशी की गोपनीयता किस स्तर पर रखी जाती है?',
    a: 'गोपनीयता हमारा सर्वोच्च नियम है। सभी संवाद, मतदाता सर्वेक्षण, जनसांख्यिकी डेटा और वॉर रूम रिपोर्ट कानूनी रूप से बाध्यकारी द्विपक्षीय एनडीए (NDA) द्वारा सुरक्षित रहते हैं। हम कभी भी प्रत्याशी की पहचान या रणनीति उजागर नहीं करते।'
  },
  {
    q: 'क्या MatShakti एक ही चुनाव में प्रतिद्वंद्वी प्रत्याशियों के साथ भी काम करता है?',
    a: 'कदापि नहीं। हम प्रत्येक निर्वाचन क्षेत्र में पूर्ण विशिष्टता (Exclusivity) नीति का पालन करते हैं। किसी विधानसभा या लोकसभा क्षेत्र में एक प्रत्याशी से जुड़ने के बाद हम उस चुनाव में किसी विपक्षी प्रत्याशी के लिए काम नहीं करते।'
  },
  {
    q: 'MatShakti का वॉर रूम ज़मीन पर कितनी जल्दी सक्रिय हो सकता है?',
    a: 'हमारी त्वरित सर्वेक्षण इकाइयां अनुबंध के 48 से 72 घंटों के भीतर ज़मीन पर तैनात हो जाती हैं। प्राथमिक सर्वेक्षण तुरंत शुरू होता है और 7 से 10 दिनों में पूर्ण-सुसज्जित जिला वॉर रूम सक्रिय हो जाता है।'
  },
  {
    q: 'क्या हम पूर्ण अभियान से पहले केवल प्राथमिक मतदाता सर्वेक्षण करा सकते हैं?',
    a: 'हाँ। कई राजनीतिक दल व नेता पहले ज़मीनी हकीकत, सत्ता-विरोधी लहर और जीत की संभावनाओं को समझने के लिए हमारा डायग्नोस्टिक बेसलाइन सर्वे कराते हैं, फिर 360° संपूर्ण अभियान पर निर्णय लेते हैं।'
  }
];

export default function Contact() {
  const { site } = useSettings();
  const { lang } = useLang();
  const isHi = lang === 'hi';
  const toast = useToast();
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(null);

  const subjects = isHi ? QUICK_SUBJECTS_HI : QUICK_SUBJECTS_EN;
  const faqs = isHi ? FAQS_HI : FAQS_EN;

  const { register, handleSubmit, setValue, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      subject: subjects[0]
    }
  });

  const submit = async (d) => {
    try { 
      await api.post('/contacts', d); 
      const refId = `MS-${Date.now().toString().slice(-6)}`;
      setSubmitted({ name: d.name, subject: d.subject, refId });
      toast.success(
        isHi ? 'आपकी गोपनीय पूछताछ दर्ज कर ली गई है। हमारे वरिष्ठ रणनीतिकार 4 घंटे के भीतर आपसे संपर्क करेंगे।' : 'Your confidential inquiry has been logged in our war room. A senior strategist will reach out within 4 hours.',
        { title: isHi ? 'पूछताछ सफलतापूर्वक दर्ज!' : 'Inquiry Logged Successfully' }
      ); 
      reset({
        name: '',
        email: '',
        phone: '',
        organization: '',
        subject: subjects[0],
        message: ''
      }); 
    }
    catch (e) { 
      toast.error(errMsg(e)); 
    }
  };

  const contactPhone = site.phone || '+91 98765 43210';
  const contactEmail = site.email || 'info@matshakti.in';
  const contactAddress = site.address || 'Barakhamba Road, Connaught Place, New Delhi - 110001';

  return (
    <>
      <Seo 
        page="contact" 
        title={isHi ? "संपर्क करें | MatShakti चुनावी वॉर रूम कमांड सेंटर" : "Contact War Room Command Center | MatShakti"}
        description={isHi ? "MatShakti राजनीतिक रणनीतिकारों और चुनाव विश्लेषकों से सीधे संपर्क करें। द्विपक्षीय एनडीए के तहत 100% गोपनीयता की गारंटी।" : "Connect directly with MatShakti political campaign strategists, psephologists, and media architects. Strict confidentiality guaranteed under bilateral NDAs."}
      />

      {/* Page Hero */}
      <PageHero 
        badge={isHi ? "वॉर रूम डायरेक्ट डेस्क" : "WAR ROOM DIRECT DESK"}
        title={isHi ? "हमारे चुनावी कमांड सेंटर से सीधा संपर्क करें" : "Connect with Our Campaign Command Center"} 
        text={isHi ? "हमारे वरिष्ठ चुनाव विश्लेषकों, अभियान प्रबंधकों और संचार निदेशकों के साथ गोपनीय परामर्श प्रारंभ करें। सभी बातचीत सख्त एनडीए नियमों के तहत सुरक्षित है।" : "Initiate a confidential briefing with our senior psephologists, campaign managers, and communications directors. All consultations are protected by strict non-disclosure protocols."} 
        crumbs={[[isHi ? 'संपर्क करें' : 'Contact']]} 
      />

      {/* Experience & Trust Strip */}
      <PageStatsStrip stats={[
        { value: '4 Hours', label: isHi ? 'औसत रणनीतिक प्रतिक्रिया' : 'Average Strategic Response' },
        { value: '100%', label: isHi ? 'गोपनीयता व एनडीए संरक्षित' : 'Confidentiality & NDA Protected' },
        { value: '24/7', label: isHi ? 'सक्रिय चुनावी वॉर रूम' : 'Active Election War Room' },
        { value: 'Pan-India', label: isHi ? 'नई दिल्ली मुख्यालय व राज्य डेस्क' : 'New Delhi HQ & State Desks' },
      ]} />

      {/* Main Section */}
      <Section className="bg-slate-50 !py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          
          {/* Left Column: Direct Hotlines & Protocols */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange">
                {isHi ? "प्रत्यक्ष संपर्क सूत्र" : "DIRECT CHANNELS"}
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold font-heading text-navy">
                {isHi ? "रणनीतिक नेतृत्व से संपर्क करें" : "Reach Our Strategic Leadership"}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {isHi 
                  ? "चाहे आप विधानसभा चुनाव की तैयारी कर रहे हों, लोकसभा निर्वाचन क्षेत्र प्रबंधन या जनमत सर्वेक्षण, हमारा रणनीतिक डेस्क आपकी सहायता के लिए तैयार है।" 
                  : "Whether planning a Vidhan Sabha battle, Lok Sabha constituency mobilization, or baseline psephology survey, our advisory desk is ready to assist."}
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
                    {isHi ? "अभियान हेल्पलाइन व व्हाट्सएप" : "Campaign Hotline & WhatsApp"}
                  </div>
                  <a 
                    href={`tel:${contactPhone.replace(/\s+/g, '')}`} 
                    className="text-lg font-bold font-heading text-navy hover:text-orange transition-colors block mt-0.5"
                  >
                    {contactPhone}
                  </a>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <Clock size={12} className="text-orange" /> {isHi ? "प्रातः 9:00 से रात्रि 9:00 बजे तक (सक्रिय चुनावों में 24/7)" : "Available 9:00 AM - 9:00 PM IST (24/7 in Active Cycles)"}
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
                    {isHi ? "एन्क्रिप्टेड रणनीतिक ईमेल" : "Encrypted Strategic Dispatch"}
                  </div>
                  <a 
                    href={`mailto:${contactEmail}`} 
                    className="text-lg font-bold font-heading text-navy hover:text-orange transition-colors block mt-0.5"
                  >
                    {contactEmail}
                  </a>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <ShieldCheck size={12} className="text-emerald-600" /> {isHi ? "वरिष्ठ साझेदारों द्वारा सीधे मॉनिटर" : "Monitored directly by Managing Partners"}
                  </p>
                </div>
              </div>

              {/* Physical Headquarters */}
              <div className="card hover:border-orange hover:shadow-md transition duration-300 flex items-start gap-4 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange/10 text-orange font-bold">
                  <MapPin size={22} />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {isHi ? "राष्ट्रीय मुख्यालय व वॉर रूम" : "National Headquarters & War Room"}
                  </div>
                  <div className="text-sm font-bold font-heading text-navy mt-0.5 leading-snug">
                    {contactAddress}
                  </div>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <Lock size={12} className="text-orange" /> {isHi ? "पूर्व अपॉइंटमेंट द्वारा सुरक्षित प्रवेश" : "Strict In-Person Access by Prior Clearance Only"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Confidential Form */}
          <div className="lg:col-span-7">
            <div className="card shadow-md border-slate-200 p-6 sm:p-8">
              <div className="border-b border-slate-200 pb-5 mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-3 py-1 text-xs font-bold text-orange">
                  <Sparkles size={12} /> {isHi ? "गोपनीय प्रेषण फॉर्म" : "Confidential Dispatch Form"}
                </span>
                <h3 className="mt-2 text-2xl font-bold font-heading text-navy">
                  {isHi ? "चुनावी पूछताछ भेजें" : "Send a Campaign Inquiry"}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  {isHi ? "कृपया अपने चुनावी समय, लक्षित निर्वाचन क्षेत्र या आवश्यक सेवा का विवरण साझा करें।" : "Please provide details about your election timeline, target constituency, or research requirements."}
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50/40 p-6 sm:p-8 text-center shadow-sm">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/25">
                    <CheckCircle2 size={30} />
                  </div>
                  <h4 className="mt-4 text-xl font-bold font-heading text-navy">
                    {isHi ? 'आपकी पूछताछ सफलतापूर्वक दर्ज हो गई है!' : 'Confidential Inquiry Logged!'}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {isHi
                      ? `धन्यवाद ${submitted.name}, आपका संदेश ("${submitted.subject}") हमारे वॉर रूम डेस्क को प्राप्त हो गया है। हमारे वरिष्ठ रणनीतिकार 4 घंटे के भीतर संपर्क करेंगे।`
                      : `Thank you ${submitted.name}. Your inquiry ("${submitted.subject}") has been safely received by our war room desk. A senior strategist will reach out within 4 hours.`}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-xs font-semibold text-emerald-800">
                    <ShieldCheck size={14} className="text-emerald-600" />
                    <span>{isHi ? `संदर्भ आईडी: ${submitted.refId}` : `Reference ID: ${submitted.refId}`}</span>
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="btn btn-navy px-6 py-2.5 text-sm"
                    >
                      {isHi ? 'नई पूछताछ भेजें' : 'Send Another Inquiry'}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Quick Subject Selectors */}
              <div className="mb-6">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  {isHi ? "प्राथमिक आवश्यकता / सेवा चुनें:" : "Select Primary Interest / Service Need:"}
                </label>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((sub) => (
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
                  <Field label={isHi ? "पूरा नाम *" : "Full Name *"} error={errors.name?.message}>
                    <input 
                      placeholder={isHi ? "उदा. आनंद विक्रम सिंह" : "e.g. Anand Vikram Singh"} 
                      className="input" 
                      autoComplete="name" 
                      {...register('name', rules.name)} 
                    />
                  </Field>

                  <Field label={isHi ? "फ़ोन / व्हाट्सएप *" : "Phone / WhatsApp *"} error={errors.phone?.message}>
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
                  <Field label={isHi ? "ईमेल पता *" : "Official Email Address *"} error={errors.email?.message}>
                    <input 
                      placeholder="anand@example.com" 
                      className="input" 
                      type="email" 
                      autoComplete="email" 
                      {...register('email', rules.email)} 
                    />
                  </Field>

                  <Field label={isHi ? "पार्टी / प्रत्याशी / संगठन" : "Party / Candidate / Organization"} error={errors.organization?.message}>
                    <input 
                      placeholder={isHi ? "उदा. निर्दलीय / राजनीतिक दल / कोर टीम" : "e.g. Independent / Political Party / Campaign Core Team"} 
                      className="input" 
                      {...register('organization')} 
                    />
                  </Field>
                </div>

                <Field label={isHi ? "पूछताछ का विषय *" : "Inquiry Subject *"} error={errors.subject?.message}>
                  <input 
                    placeholder={isHi ? "उदा. विधानसभा 2024 अभियान प्रबंधन" : "e.g. Vidhan Sabha 2024 Campaign Management"} 
                    className="input" 
                    {...register('subject', { required: isHi ? 'विषय आवश्यक है' : 'Subject is required' })} 
                  />
                </Field>

                <Field label={isHi ? "निर्वाचन क्षेत्र विवरण व रणनीतिक आवश्यकताएं *" : "Constituency Details & Strategic Briefing *"} error={errors.message?.message}>
                  <textarea 
                    rows={5} 
                    placeholder={isHi ? "कृपया राज्य, लक्षित सीट का नाम, वर्तमान ज़मीनी चुनौतियां, सर्वेक्षण का दायरा या आगामी चुनाव का समय बताएं..." : "Please include state, target constituency name/tier, current ground challenges, survey scope, or proposed election timeline..."} 
                    className="input resize-none" 
                    {...register('message', { 
                      required: isHi ? 'विवरण आवश्यक है' : 'Message is required', 
                      minLength: { value: 10, message: isHi ? 'कृपया कम से कम 10 अक्षर लिखें' : 'Please write at least 10 characters' } 
                    })} 
                  />
                </Field>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5 text-xs text-slate-500">
                  <ShieldCheck size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {isHi ? "आपकी पूछताछ पूर्णतः गोपनीय है। किसी भी परिस्थिति में चुनावी जानकारी किसी तीसरे पक्ष के साथ साझा नहीं की जाती।" : "Your inquiry is strictly confidential. Under no circumstances is campaign information disclosed or shared with any third party."}
                  </span>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit" 
                    className="btn btn-primary w-full py-3.5 text-base font-bold shadow-lg shadow-orange/20" 
                    disabled={isSubmitting}
                  >
                    <Send size={18} />
                    {isSubmitting ? (isHi ? 'कमांड सेंटर को भेजा जा रहा है…' : 'Transmitting to Command Center…') : (isHi ? 'गोपनीय पूछताछ भेजें' : 'Submit Confidential Inquiry')}
                  </button>
                </div>
              </form>
                </>
              )}
            </div>
          </div>

        </div>
      </Section>

      {/* Frequently Asked Questions Section */}
      <Section className="bg-white !py-14 border-t border-slate-200">
        <Reveal className="max-w-2xl mx-auto text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-orange">
            {isHi ? "अक्सर पूछे जाने वाले प्रश्न" : "TRANSPARENCY & PROTOCOL"}
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold font-heading text-navy">
            {isHi ? "सख्त एनडीए व चुनावी साझेदारी नियम" : "Confidentiality & Operational FAQs"}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {isHi ? "प्रत्याशियों और दलों के साथ हमारे काम करने के नैतिक और कानूनी नियम।" : "Direct answers regarding our bilateral secrecy norms, exclusivity, and ground deployments."}
          </p>
        </Reveal>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="card border-slate-200 overflow-hidden p-0 transition-all"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-heading font-bold text-navy hover:text-orange transition-colors"
              >
                <span className="text-sm sm:text-base">{faq.q}</span>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-600">
                  {openFaq === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
