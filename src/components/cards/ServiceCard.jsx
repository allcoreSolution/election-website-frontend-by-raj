import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Icon } from '../../utils/icons';
import { getServiceImage } from '../../utils/serviceImages';
import { assetUrl } from '../../services/api';
import { useLang } from '../../utils/i18n';
import { 
  getServiceTitle, 
  getServiceShort, 
  getServiceCategory, 
  getServiceDeliverables 
} from '../../utils/serviceTranslations';

export default function ServiceCard({ s }) {
  const { lang, t } = useLang();
  const imgUrl = s.image ? assetUrl(s.image) : getServiceImage(s);

  const title = getServiceTitle(s, lang);
  const short = getServiceShort(s, lang);
  const category = getServiceCategory(s, lang);
  const deliverables = getServiceDeliverables(s, lang);

  return (
    <Link 
      to={`/services/${s.slug}`} 
      className="card group flex h-full flex-col justify-between overflow-hidden !p-0 border-slate-200/90 bg-white transition duration-300 hover:-translate-y-1 hover:border-orange hover:shadow-lg hover:shadow-orange/10"
    >
      {/* Compact Real Image Header */}
      <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-slate-100">
        <img 
          src={imgUrl} 
          alt={title} 
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = getServiceImage({ slug: s.slug });
          }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Floating Category Pill */}
        <div className="absolute top-2.5 left-2.5">
          <span className="rounded-full bg-navy/85 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-orange uppercase backdrop-blur-md border border-white/10 shadow-sm">
            {category}
          </span>
        </div>

        {/* Compact Floating Icon */}
        <div className="absolute bottom-2.5 right-2.5 grid h-8 w-8 place-items-center rounded-lg bg-orange text-white shadow-md transition group-hover:scale-110">
          <Icon name={s.icon} size={16} />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <h3 className="text-base font-bold text-navy group-hover:text-orange transition-colors line-clamp-1">
            {title}
          </h3>

          <p className="mt-1.5 text-xs text-muted leading-relaxed line-clamp-2">
            {short}
          </p>

          {/* Quick Deliverables Preview if available */}
          {deliverables?.length > 0 && (
            <div className="mt-2.5 space-y-1 border-t border-slate-100 pt-2">
              {deliverables.slice(0, 2).map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                  <CheckCircle2 size={12} className="text-orange shrink-0" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Link */}
        <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange">
          <span>{lang === 'hi' ? 'सेवा विवरण देखें' : 'Explore Service'}</span>
          <span className="grid h-6 w-6 place-items-center rounded-full bg-orange/10 transition group-hover:bg-orange group-hover:text-white">
            <ArrowRight size={13} className="transition group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
