import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Navigate, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { errMsg } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const { admin, ready, login } = useAuth();
  const nav = useNavigate();
  const toast = useToast();
  const [showPw, setShowPw] = useState(false);
  const [loginError, setLoginError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  if (ready && admin) return <Navigate to="/admin" replace />;

  const submit = async (d) => {
    setLoginError('');
    try {
      await login(d.email.trim(), d.password);
      toast.success('Welcome back to MatShakti War Room Console!', { title: 'Login Successful' });
      nav('/admin');
    } catch (e) {
      const msg = errMsg(e);
      setLoginError(msg);
      toast.error(msg, { title: 'Login Failed' });
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-navy p-4">
      <form onSubmit={handleSubmit(submit)} noValidate className="card w-full max-w-sm space-y-4 shadow-2xl">
        <div className="text-center">
          <img src="/matshakti-logo-light.png" alt="MatShakti" className="h-12 mx-auto object-contain mb-3" />
          <h1 className="text-2xl font-bold font-heading text-navy">Admin Login</h1>
          <p className="text-xs text-muted mt-0.5">MatShakti War Room Command Console</p>
        </div>

        {loginError && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700" role="alert">
            <AlertCircle size={15} className="shrink-0 mt-0.5 text-red-600" />
            <span>{loginError}</span>
          </div>
        )}

        <div>
          <label className="label" htmlFor="em">Email</label>
          <input
            id="em"
            type="email"
            autoComplete="username"
            placeholder="admin@janmat360.in"
            className="input"
            {...register('email', { required: 'Email is required' })}
          />
          {errors.email && <p className="err">{errors.email.message}</p>}
        </div>

        <div>
          <label className="label" htmlFor="pw">Password</label>
          <div className="relative">
            <input
              id="pw"
              type={showPw ? 'text' : 'password'}
              autoComplete="current-password"
              className="input pr-10"
              {...register('password', { required: 'Password is required' })}
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              aria-label={showPw ? 'Hide password' : 'Show password'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-navy"
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && <p className="err">{errors.password.message}</p>}
        </div>

        <button className="btn btn-primary w-full" disabled={isSubmitting}>
          <Lock size={15} />
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
