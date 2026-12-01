import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import Modal from './Modal';
import FieldInput from './FieldInput';
import api, { errMsg } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function RecordForm({ cfg, record, onClose, onSaved }) {
  const toast = useToast();
  const isNew = !record._id;
  const defaults = useMemo(() => {
    const o = {};
    cfg.fields.forEach((f) => {
      if (f.readOnly) return;
      let v = record[f.name];
      if (f.type === 'list') v = (v || []).join('\n');
      else if (f.type === 'checkbox') v = isNew ? (f.default ?? false) : !!v;
      else if (f.type === 'select' && isNew) v = f.options[0];
      o[f.name] = v ?? '';
    });
    return o;
  }, []); // eslint-disable-line
  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm({ defaultValues: defaults });

  const submit = async (d) => {
    const body = {};
    cfg.fields.forEach((f) => {
      if (f.readOnly) return;
      let v = d[f.name];
      if (f.type === 'list') v = String(v).split('\n').map((x) => x.trim()).filter(Boolean);
      if (f.type === 'number') v = Number(v) || 0;
      body[f.name] = v;
    });
    try {
      const entityName = cfg.title.replace(/s$/, '');
      if (isNew) await api.post(cfg.endpoint, body); else await api.put(`${cfg.endpoint}/${record._id}`, body);
      toast.success(`${entityName} ${isNew ? 'added' : 'updated'} successfully!`);
      onSaved();
    } catch (e) { toast.error(errMsg(e)); }
  };

  return (
    <Modal title={`${isNew ? 'Add' : 'Edit'} ${cfg.title.replace(/s$/, '')}`} onClose={onClose} wide>
      <form onSubmit={handleSubmit(submit)} className="max-h-[70vh] space-y-4 overflow-y-auto pr-1">
        {cfg.fields.map((f) => <FieldInput key={f.name} f={f} register={register} setValue={setValue} watch={watch} errors={errors} record={record} />)}
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save'}</button>
        </div>
      </form>
    </Modal>
  );
}
