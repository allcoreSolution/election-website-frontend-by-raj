import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { PageHero, PageStatsStrip, Section, Seo, Field } from '../components/common/ui';
import Honeypot from '../components/forms/Honeypot';
import { rules } from '../components/forms/rules';
import { useToast } from '../context/ToastContext';
import { useLang } from '../utils/i18n';
import { getServiceTitle } from '../utils/serviceTranslations';
import useFetch from '../hooks/useFetch';
import api, { errMsg } from '../services/api';

const slots = ['10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

export default function Consultation() {
  const [params] = useSearchParams();
  const toast = useToast();
  const { lang } = useLang();
  const isHi = lang === 'hi';
  const [submitted, setSubmitted] = useState(null);
  const { data } = useFetch('/services?limit=50');
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ defaultValues: { service: params.get('service') || '' } });
  const today = new Date().toISOString().slice(0, 10);

  const submit = async (d) => {
    try { 
      await api.post('/consultations', d); 
      setSubmitted({ name: d.name, service: d.service, date: d.date, time: d.time });
      toast.success(
        isHi ? 'परामर्श अनुरोध प्राप्त हुआ। हम शीघ्र ही समय की पुष्टि करेंगे।' : 'Consultation request received. We will confirm the slot shortly.',
        { title: isHi ? 'परामर्श स्लॉट अनुरोध दर्ज!' : 'Consultation Request Sent' }
      ); 
      reset(); 
    } catch (e) { 
      toast.error(errMsg(e)); 
    }
  };

  return (
    <>
      <Seo 
        page="consultation" 
        title={isHi ? "परामर्श बुक करें | MatShakti चुनावी वॉर रूम" : "Book a Consultation | MatShakti"} 
        description={isHi ? "MatShakti चुनावी रणनीति टीम के साथ गोपनीय परामर्श बुक करें।" : "Book a consultation with the MatShakti election campaign team."} 
      />
      <PageHero 
        badge={isHi ? "रणनीतिक परामर्श अपॉइंटमेंट" : "STRATEGY DESK APPOINTMENT"}
        title={isHi ? "गोपनीय परामर्श सत्र बुक करें" : "Book a Confidential Consultation"} 
        text={isHi ? "अपनी पसंद की सेवा और समय चुनें। हमारे वरिष्ठ चुनावी रणनीतिकार फ़ोन या एन्क्रिप्टेड संदेश द्वारा पुष्टि करेंगे।" : "Choose a service and a preferred slot. Our senior political strategists will confirm via phone or encrypted dispatch."} 
        crumbs={[[isHi ? 'परामर्श बुक करें' : 'Book a Consultation']]} 
      />
      <PageStatsStrip stats={[
        { value: '30 Mins', label: isHi ? 'प्रारंभिक रणनीति समीक्षा' : 'Preliminary Strategy Audit' },
        { value: '100%', label: isHi ? 'एनडीए द्वारा संरक्षित' : 'Protected Under NDA' },
        { value: 'Zero Cost', label: isHi ? 'निःशुल्क गोपनीय मूल्यांकन' : 'Confidential Assessment' },
        { value: '4 Hours', label: isHi ? 'त्वरित पुष्टि समय' : 'Fast War Room Confirmation' },
      ]} />
      <Section>
        {submitted ? (
          <div className="card mx-auto max-w-2xl border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50/40 p-8 sm:p-10 text-center shadow-lg">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/25">
              <CheckCircle2 size={34} />
            </div>
            <h2 className="mt-5 text-2xl font-bold font-heading text-navy">
              {isHi ? 'परामर्श स्लॉट अनुरोध दर्ज हो गया है!' : 'Consultation Request Confirmed!'}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              {isHi
                ? `धन्यवाद ${submitted.name}, आपका रणनीतिक परामर्श अनुरोध सफलतापूर्वक सहेजा गया है। हमारे वरिष्ठ समन्वयक शीघ्र ही आपके स्लॉट की पुष्टि करेंगे।`
                : `Thank you ${submitted.name}. Your strategy consultation slot has been logged. Our coordinator will confirm your briefing shortly.`}
            </p>
            <div className="mt-6 grid gap-3 rounded-xl border border-emerald-200/80 bg-white p-4 text-left text-xs sm:grid-cols-3">
              <div>
                <span className="text-slate-400 uppercase font-semibold block">{isHi ? 'सेवा' : 'Service'}</span>
                <span className="mt-0.5 block font-bold text-navy">{getServiceTitle({ title: submitted.service }, lang)}</span>
              </div>
              <div>
                <span className="text-slate-400 uppercase font-semibold block">{isHi ? 'तारीख' : 'Preferred Date'}</span>
                <span className="mt-0.5 block font-bold text-navy">{submitted.date}</span>
              </div>
              <div>
                <span className="text-slate-400 uppercase font-semibold block">{isHi ? 'समय' : 'Time Slot'}</span>
                <span className="mt-0.5 flex items-center gap-1 font-bold text-orange"><Clock size={12} /> {submitted.time}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/70 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                <ShieldCheck size={14} /> {isHi ? '100% एनडीए संरक्षित' : '100% NDA Protected'}
              </span>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="btn btn-navy px-6 py-2.5 text-sm"
              >
                {isHi ? 'एक और परामर्श बुक करें' : 'Book Another Slot'}
              </button>
            </div>
          </div>
        ) : (
        <form onSubmit={handleSubmit(submit)} noValidate className="card relative mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
          <Honeypot register={register} />
          <Field label={isHi ? "पूरा नाम *" : "Full name *"} error={errors.name?.message}>
            <input className="input" autoComplete="name" placeholder={isHi ? "उदा. आनंद विक्रम सिंह" : "e.g. Anand Vikram Singh"} {...register('name', rules.name)} />
          </Field>
          <Field label={isHi ? "ईमेल *" : "Email *"} error={errors.email?.message}>
            <input className="input" type="email" autoComplete="email" placeholder="email@example.com" {...register('email', rules.email)} />
          </Field>
          <Field label={isHi ? "फ़ोन / व्हाट्सएप *" : "Phone *"} error={errors.phone?.message}>
            <input className="input" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" {...register('phone', rules.phone)} />
          </Field>
          <Field label={isHi ? "पार्टी / प्रत्याशी / संगठन" : "Organization / Party"}>
            <input className="input" placeholder={isHi ? "पार्टी या संगठन का नाम" : "Party or Organization"} {...register('organization')} />
          </Field>
          <Field label={isHi ? "अपेक्षित सेवा *" : "Required service *"} error={errors.service?.message} className="sm:col-span-2">
            <select className="input" {...register('service', { required: isHi ? 'कृपया एक सेवा चुनें' : 'Select a service' })}>
              <option value="">{isHi ? "सेवा चुनें" : "Select a service"}</option>
              {data?.items?.map((s) => <option key={s._id} value={s.title}>{getServiceTitle(s, lang)}</option>)}
            </select>
          </Field>
          <Field label={isHi ? "पसंदीदा तारीख *" : "Preferred date *"} error={errors.date?.message}>
            <input type="date" min={today} className="input" {...register('date', { required: isHi ? 'तारीख चुनें' : 'Choose a date', validate: (v) => v >= today || (isHi ? 'तारीख अतीत में नहीं हो सकती' : 'Date cannot be in the past') })} />
          </Field>
          <Field label={isHi ? "पसंदीदा समय *" : "Preferred time *"} error={errors.time?.message}>
            <select className="input" {...register('time', { required: isHi ? 'समय चुनें' : 'Choose a time' })}>
              <option value="">{isHi ? "समय चुनें" : "Select a time"}</option>
              {slots.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
          <Field label={isHi ? "परियोजना आवश्यकताएं व विवरण" : "Project requirements"} className="sm:col-span-2">
            <textarea rows={4} placeholder={isHi ? "निर्वाचन क्षेत्र का नाम, चुनाव की समयरेखा व मुख्य मुद्दे..." : "Constituency name, election timeline, key ground requirements..."} className="input" {...register('requirements', { maxLength: { value: 3000, message: 'Too long' } })} />
          </Field>
          <div className="sm:col-span-2">
            <button className="btn btn-primary" disabled={isSubmitting}>
              <CalendarCheck size={16} />
              {isSubmitting ? (isHi ? 'अनुरोध भेजा जा रहा है…' : 'Sending…') : (isHi ? 'परामर्श का अनुरोध भेजें' : 'Request consultation')}
            </button>
          </div>
        </form>
        )}
      </Section>
    </>
  );
}
