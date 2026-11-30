import { useForm } from 'react-hook-form';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { errMsg } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const { admin, ready, login } = useAuth();
  const nav = useNavigate();
  const toast = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  if (ready && admin) return <Navigate to="/admin" replace />;
  const submit = async (d) => {
    try { await login(d.email, d.password); nav('/admin'); } catch (e) { toast.error(errMsg(e)); }
  };
  return (
    <div className="grid min-h-screen place-items-center bg-navy p-4">
      <form onSubmit={handleSubmit(submit)} noValidate className="card w-full max-w-sm space-y-4">
        <div className="text-center">
          <img src="/matshakti-logo-transparent.png" alt="MatShakti" className="h-11 mx-auto object-contain mb-3" />
          <h1 className="text-2xl font-bold font-heading text-navy">Admin Login</h1>
          <p className="text-xs text-muted mt-0.5">MatShakti War Room Command Console</p>
        </div>
        <div><label className="label" htmlFor="em">Email</label><input id="em" type="email" autoComplete="username" className="input" {...register('email', { required: 'Email is required' })} />{errors.email && <p className="err">{errors.email.message}</p>}</div>
        <div><label className="label" htmlFor="pw">Password</label><input id="pw" type="password" autoComplete="current-password" className="input" {...register('password', { required: 'Password is required' })} />{errors.password && <p className="err">{errors.password.message}</p>}</div>
        <button className="btn btn-primary w-full" disabled={isSubmitting}>{isSubmitting ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  );
}
