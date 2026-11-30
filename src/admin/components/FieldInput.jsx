import { useState } from 'react';
import { Upload } from 'lucide-react';
import api, { assetUrl, errMsg } from '../../services/api';
import { useToast } from '../../context/ToastContext';

function ImageInput({ f, register, setValue, watch }) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const v = watch(f.name);
  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData(); fd.append('file', file);
    setBusy(true);
    try { const r = await api.post('/media/upload', fd); setValue(f.name, r.data.url, { shouldDirty: true }); }
    catch (er) { toast.error(errMsg(er)); }
    setBusy(false); e.target.value = '';
  };
  return (
    <div className="space-y-2">
      <input className="input" placeholder="Image URL, or upload below" {...register(f.name)} />
      <label className="btn btn-ghost cursor-pointer !py-2"><Upload size={15} />{busy ? 'Uploading…' : 'Upload image'}<input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={upload} /></label>
      {v && <img src={assetUrl(v)} alt="Preview" className="h-20 rounded-lg border" />}
    </div>
  );
}

export default function FieldInput({ f, register, setValue, watch, errors, record }) {
  const err = errors?.[f.name]?.message;
  let control;
  if (f.readOnly) {
    const val = f.name.split('.').reduce((o, k) => o?.[k], record) ?? '';
    control = f.type === 'link' && record?._id
      ? <a className="font-medium text-orange underline" href={`${api.defaults.baseURL}/applications/${record._id}/resume`} target="_blank" rel="noreferrer">Download resume</a>
      : <p className="whitespace-pre-line rounded-lg bg-slate-50 px-3 py-2 text-sm">{String(val) || '—'}</p>;
  } else if (f.type === 'textarea' || f.type === 'list') control = <textarea rows={f.rows || 3} className="input" {...register(f.name, { required: f.required && 'Required' })} />;
  else if (f.type === 'select') control = <select className="input" {...register(f.name)}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>;
  else if (f.type === 'checkbox') return (
    <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" className="h-4 w-4 accent-orange" {...register(f.name)} />{f.label}</label>
  );
  else if (f.type === 'image') control = <ImageInput f={f} register={register} setValue={setValue} watch={watch} />;
  else control = <input type={f.type === 'number' ? 'number' : 'text'} className="input" {...register(f.name, { required: f.required && 'Required' })} />;
  return (
    <div>
      <label className="label">{f.label}</label>
      {control}
      {err && <p className="err">{err}</p>}
    </div>
  );
}
