import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Ctx = createContext(null);
export const useToast = () => useContext(Ctx);

const STYLES = {
  ok: {
    Icon: CheckCircle2,
    border: 'border-emerald-200 border-l-4 border-l-emerald-500',
    iconBox: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80',
    titleColor: 'text-emerald-900',
    bar: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    defaultTitleEn: 'Success',
    defaultTitleHi: 'सफलतापूर्वक सहेजा गया',
  },
  err: {
    Icon: AlertCircle,
    border: 'border-red-200 border-l-4 border-l-red-500',
    iconBox: 'bg-red-50 text-red-600 ring-1 ring-red-200/80',
    titleColor: 'text-red-900',
    bar: 'bg-gradient-to-r from-red-500 to-rose-400',
    defaultTitleEn: 'Action Failed',
    defaultTitleHi: 'त्रुटि हुई',
  },
  info: {
    Icon: Info,
    border: 'border-slate-200 border-l-4 border-l-orange',
    iconBox: 'bg-orange/10 text-orange ring-1 ring-orange/25',
    titleColor: 'text-navy',
    bar: 'bg-gradient-to-r from-navy to-orange',
    defaultTitleEn: 'Notice',
    defaultTitleHi: 'सूचना',
  },
};

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    const t = timers.current.get(id);
    if (t) {
      clearTimeout(t);
      timers.current.delete(id);
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const push = useCallback((type, msg, opts = {}) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const duration = opts.duration ?? (type === 'err' ? 5500 : 4500);
    const isHi = typeof document !== 'undefined' && document.documentElement.lang === 'hi';
    const meta = STYLES[type] || STYLES.info;
    const title = opts.title || (isHi ? meta.defaultTitleHi : meta.defaultTitleEn);

    setItems((prev) => [...prev.slice(-3), { id, type, title, msg, duration }]);

    const timer = setTimeout(() => {
      timers.current.delete(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    }, duration);
    timers.current.set(id, timer);
  }, []);

  const api = useMemo(
    () => ({
      success: (m, opts) => push('ok', m, opts),
      error: (m, opts) => push('err', m, opts),
      info: (m, opts) => push('info', m, opts),
      dismiss,
    }),
    [push, dismiss]
  );

  return (
    <Ctx.Provider value={api}>
      {children}
      <div
        className="pointer-events-none fixed top-4 left-4 right-4 sm:left-auto sm:right-5 sm:top-5 z-[150] flex sm:w-[400px] flex-col gap-3"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          {items.map((item) => {
            const meta = STYLES[item.type] || STYLES.info;
            const Icon = meta.Icon;
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: -18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 36, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className={`pointer-events-auto relative overflow-hidden rounded-2xl border bg-white/95 backdrop-blur-md shadow-[0_20px_50px_-12px_rgba(11,35,69,0.28)] ${meta.border}`}
              >
                <div className="flex items-start gap-3.5 px-4 py-3.5">
                  <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${meta.iconBox}`}>
                    <Icon size={19} strokeWidth={2.25} />
                  </div>
                  <div className="min-w-0 flex-1 pr-1">
                    <p className={`text-sm font-bold leading-snug ${meta.titleColor}`}>
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[13px] font-medium leading-relaxed text-slate-600 break-words">
                      {item.msg}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => dismiss(item.id)}
                    aria-label="Close notification"
                    className="shrink-0 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-navy"
                  >
                    <X size={16} />
                  </button>
                </div>
                <motion.div
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{ duration: item.duration / 1000, ease: 'linear' }}
                  style={{ transformOrigin: 'left' }}
                  className={`h-1 w-full ${meta.bar}`}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}
