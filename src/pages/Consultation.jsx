import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { CalendarCheck } from 'lucide-react';
import { PageHero, PageStatsStrip, Section, Seo, Field } from '../components/common/ui';
import Honeypot from '../components/forms/Honeypot';
import { rules } from '../components/forms/rules';
import { useToast } from '../context/ToastContext';
import useFetch from '../hooks/useFetch';
import api, { errMsg } from '../services/api';

const slots = ['10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

export default function Consultation() {
  const [params] = useSearchParams();
  const toast = useToast();
  const { data } = useFetch('/services?limit=50');
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ defaultValues: { service: params.get('service') || '' } });
  const today = new Date().toISOString().slice(0, 10);
  const submit = async (d) => {
    try { await api.post('/consultations', d); toast.success('Consultation request received. We will confirm the slot shortly.'); reset(); }
    catch (e) { toast.error(errMsg(e)); }
  };
  return (
    <>
      <Seo page="consultation" title="Book a Consultation | Janmat360" description="Book a consultation with the Janmat360 election campaign team." />
      <PageHero 
        badge="STRATEGY DESK APPOINTMENT"
        title="Book a Confidential Consultation" 
        text="Choose a service and a preferred slot. Our senior political strategists will confirm via phone or encrypted dispatch." 
        crumbs={[['Book a Consultation']]} 
      />
      <PageStatsStrip stats={[
        { value: '30 Mins', label: 'Preliminary Strategy Audit' },
        { value: '100%', label: 'Protected Under NDA' },
        { value: 'Zero Cost', label: 'Confidential Assessment' },
        { value: '4 Hours', label: 'Fast War Room Confirmation' },
      ]} />
      <Section>
        <form onSubmit={handleSubmit(submit)} noValidate className="card relative mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
          <Honeypot register={register} />
          <Field label="Full name" error={errors.name?.message}><input className="input" autoComplete="name" {...register('name', rules.name)} /></Field>
          <Field label="Email" error={errors.email?.message}><input className="input" type="email" autoComplete="email" {...register('email', rules.email)} /></Field>
          <Field label="Phone" error={errors.phone?.message}><input className="input" inputMode="tel" autoComplete="tel" {...register('phone', rules.phone)} /></Field>
          <Field label="Organization / Party"><input className="input" {...register('organization')} /></Field>
          <Field label="Required service" error={errors.service?.message} className="sm:col-span-2">
            <select className="input" {...register('service', { required: 'Select a service' })}>
              <option value="">Select a service</option>{data?.items?.map((s) => <option key={s._id}>{s.title}</option>)}
            </select>
          </Field>
          <Field label="Preferred date" error={errors.date?.message}><input type="date" min={today} className="input" {...register('date', { required: 'Choose a date', validate: (v) => v >= today || 'Date cannot be in the past' })} /></Field>
          <Field label="Preferred time" error={errors.time?.message}>
            <select className="input" {...register('time', { required: 'Choose a time' })}><option value="">Select a time</option>{slots.map((s) => <option key={s}>{s}</option>)}</select>
          </Field>
          <Field label="Project requirements" className="sm:col-span-2"><textarea rows={4} className="input" {...register('requirements', { maxLength: { value: 3000, message: 'Too long' } })} /></Field>
          <div className="sm:col-span-2"><button className="btn btn-primary" disabled={isSubmitting}><CalendarCheck size={16} />{isSubmitting ? 'Sending…' : 'Request consultation'}</button></div>
        </form>
      </Section>
    </>
  );
}
