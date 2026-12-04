import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  Check, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  PhoneCall, 
  Clock, 
  Award,
  ChevronRight,
  Sparkles,
  Zap,
  Target
} from 'lucide-react';
import { PageHero, Section, Seo, Skeleton, Reveal } from '../components/common/ui';
import ServiceCard from '../components/cards/ServiceCard';
import useFetch from '../hooks/useFetch';
import { assetUrl } from '../services/api';
import { Icon } from '../utils/icons';
import { useSettings } from '../context/SettingsContext';
import { useLang } from '../utils/i18n';
import { getServiceImage } from '../utils/serviceImages';
import { 
  getServiceTitle, 
  getServiceShort, 
  getServiceCategory, 
  getServiceOverview, 
  getServiceWhatWeDo, 
  getServiceDeliverables, 
  getServiceBenefits 
} from '../utils/serviceTranslations';

export default function ServiceDetails() {
  const { slug } = useParams();
  const { site } = useSettings();
  const { lang } = useLang();
  const isHi = lang === 'hi';
  
  // API Fetch
  const { data: apiData, loading, error } = useFetch(`/services/${slug}`, [slug]);
  const all = useFetch('/services?limit=50');

  const s = apiData;

  // Scroll to top on slug change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // If even local fallback is not found
  if (!s && !loading) {
    return (
      <div className="container-x py-20 text-center">
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="grid h-12 w-12 mx-auto place-items-center rounded-2xl bg-orange/10 text-orange mb-4">
            <Target size={24} />
          </div>
          <h2 className="text-2xl font-bold text-navy">
            {isHi ? "सेवा उपलब्ध नहीं है" : "Service Not Found"}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {isHi ? `अनुरोधित अभियान विभाग "${slug}" नहीं मिला।` : `The requested campaign vertical "${slug}" could not be located.`}
          </p>
          <div className="mt-6">
            <Link to="/services" className="btn btn-primary">
              {isHi ? "सभी 12 सेवाएं देखें" : "View All 12 Services"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // If still loading and no local data at all
  if (!s && loading) {
    return (
      <div className="container-x py-16 space-y-6">
        <Skeleton className="h-48" />
        <div className="grid gap-8 lg:grid-cols-3">
          <Skeleton className="h-96 lg:col-span-2" />
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  const title = getServiceTitle(s, lang);
  const short = getServiceShort(s, lang);
  const category = getServiceCategory(s, lang);
  const overview = getServiceOverview(s, lang) || short;
  const whatWeDoList = getServiceWhatWeDo(s, lang);
  const deliverablesList = getServiceDeliverables(s, lang);
  const benefitsList = getServiceBenefits(s, lang);

  // Safe related services
  const allItems = all.data?.items || [];
  const relatedSlugs = Array.isArray(s?.related) ? s.related : [];
  const related = allItems.filter((x) => x.slug !== s.slug && relatedSlugs.includes(x.slug)).slice(0, 3);
  const finalRelated = related.length > 0 ? related : allItems.filter((x) => x.slug !== s.slug).slice(0, 3);

  const imgUrl = s?.banner || s?.image ? assetUrl(s.banner || s.image) : getServiceImage(s);

  return (
    <>
      <Seo 
        title={`${title} | ${site?.name || 'MatShakti'}`} 
        description={short} 
        image={imgUrl} 
      />

      {/* Page Hero */}
      <PageHero 
        badge={category}
        title={title} 
        text={short} 
        crumbs={[[isHi ? 'सेवाएं' : 'Services', '/services'], [title]]} 
      />

      {/* Main Content Workspace */}
      <Section className="bg-slate-50 !py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          
          {/* Main Content Column */}
          <div className="space-y-8 lg:col-span-8">
            
            {/* Real Feature Image Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-md">
              <div className="relative h-72 md:h-96 w-full overflow-hidden">
                <img 
                  src={imgUrl} 
                  alt={title} 
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = getServiceImage({ slug: s.slug });
                  }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                
                {/* Overlay details */}
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-navy/90 px-3.5 py-1 text-xs font-bold text-orange uppercase tracking-wider backdrop-blur-md border border-white/10 shadow-sm">
                    {isHi ? "परीक्षित युद्ध प्रोटोकॉल" : "FIELD TESTED PROTOCOL"}
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="flex items-center gap-2 text-xs font-semibold text-orange">
                    <Icon name={s.icon} size={20} />
                    <span>{isHi ? "परिचालन विनिर्देश" : "OPERATIONAL SPECIFICATION"}</span>
                  </div>
                  <h2 className="mt-1 font-heading text-2xl md:text-3xl font-extrabold !text-white leading-tight">
                    {title}
                  </h2>
                </div>
              </div>

              {/* Quick Specs Strip */}
              <div className="grid grid-cols-3 divide-x divide-slate-100 bg-white p-4 text-center text-xs">
                <div>
                  <span className="text-slate-400 block font-medium">{isHi ? "तैनाती समय" : "Turnaround"}</span>
                  <span className="font-bold text-navy text-sm mt-0.5 block">{isHi ? "तत्काल सक्रिय" : "Immediate Setup"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">{isHi ? "कवरेज" : "Coverage"}</span>
                  <span className="font-bold text-navy text-sm mt-0.5 block">{isHi ? "100% सूक्ष्म" : "100% Granular"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">{isHi ? "अनुपालन" : "Compliance"}</span>
                  <span className="font-bold text-emerald-600 text-sm mt-0.5 block">{isHi ? "ECI प्रमाणित" : "ECI Certified"}</span>
                </div>
              </div>
            </div>

            {/* Strategic Overview */}
            <div className="card border-slate-200/90 p-8 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-orange">
                {isHi ? "रणनीतिक दायरा" : "STRATEGIC SCOPE"}
              </span>
              <h3 className="mt-1 text-2xl font-extrabold text-navy">
                {isHi ? "सिंहावलोकन व चुनावी प्रभाव" : "Overview & Campaign Impact"}
              </h3>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                {overview}
              </p>
            </div>

            {/* What We Do & Key Deliverables */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* What We Do */}
              <div className="card border-slate-200/90 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange/10 text-orange">
                      <Check size={18} />
                    </span>
                    <h3 className="text-lg font-bold text-navy">
                      {isHi ? "हम क्या क्रियान्वित करते हैं" : "What We Execute"}
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-600">
                    {whatWeDoList.map((i, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 size={15} className="mt-0.5 text-orange shrink-0" />
                        <span className="leading-relaxed">{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 text-[11px] font-semibold text-slate-400">
                  {isHi ? "दैनिक वॉर रूम सत्यापन" : "Daily War Room Verification"}
                </div>
              </div>

              {/* Key Deliverables */}
              <div className="card border-slate-200/90 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Award size={18} />
                    </span>
                    <h3 className="text-lg font-bold text-navy">
                      {isHi ? "प्रमुख परिणाम व डिलीवरी" : "Key Deliverables"}
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-600">
                    {deliverablesList.map((i, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 size={15} className="mt-0.5 text-emerald-600 shrink-0" />
                        <span className="leading-relaxed">{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 text-[11px] font-semibold text-slate-400">
                  {isHi ? "सत्यापित रिपोर्ट व विश्लेषण" : "Signed Dossiers & Raw Data"}
                </div>
              </div>
            </div>

            {/* Benefits */}
            {benefitsList.length > 0 && (
              <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-orange">
                  {isHi ? "ठोस लाभ" : "TANGIBLE ADVANTAGES"}
                </span>
                <h3 className="mt-1 text-xl font-bold text-navy">
                  {isHi ? "प्रत्याशी के लिए रणनीतिक लाभ" : "Strategic Benefits for the Candidate"}
                </h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {benefitsList.map((b, idx) => (
                    <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                      <span className="font-heading text-lg font-extrabold text-orange">0{idx + 1}</span>
                      <p className="mt-1.5 text-xs font-semibold text-slate-700 leading-relaxed">{b}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Sticky Sidebar Column */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              
              {/* War Room Consultation Card */}
              <div className="overflow-hidden rounded-3xl bg-gradient-to-b from-[#040e1f] via-[#071936] to-[#0c234a] p-6 text-white shadow-xl border border-white/10">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange">
                  <Sparkles size={14} />
                  <span>{isHi ? "वॉर रूम ब्रीफिंग" : "WAR ROOM BRIEFING"}</span>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold !text-white leading-tight">
                  {isHi ? `${title} तैनात करें` : `Deploy ${title}`}
                </h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  {isHi 
                    ? "हमें अपने निर्वाचन क्षेत्र का नाम, चुनाव की तारीख और वर्तमान चुनौतियां बताएं। हम तत्काल तैनाती समयरेखा तैयार करेंगे।" 
                    : "Tell us your constituency name, election date, and current challenges. We will prepare an immediate deployment timeline."}
                </p>

                <div className="mt-5 space-y-2 border-y border-white/10 py-4 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>{isHi ? "द्विपक्षीय गैर-प्रकटीकरण समझौता (NDA) गारंटी" : "Non-Disclosure Agreement guaranteed"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>{isHi ? "ज़मीनी फील्ड टीम की ऑन-साइट तैनाती" : "On-site field team deployment"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>{isHi ? "24/7 केंद्रीय कमांड टेलीमेट्री" : "24/7 central command telemetry"}</span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Link 
                    to={`/book-consultation?service=${encodeURIComponent(title)}`} 
                    className="btn btn-primary w-full shadow-lg shadow-orange/30 py-3.5 text-sm font-bold"
                  >
                    {isHi ? "वॉर रूम ब्रीफिंग शेड्यूल करें" : "Schedule War Room Briefing"}
                  </Link>
                  <a 
                    href={`tel:${site?.phone || '+91 98765 43210'}`} 
                    className="btn btn-outline w-full py-3 text-xs flex items-center justify-center gap-2"
                  >
                    <PhoneCall size={14} /> {isHi ? "डायरेक्ट हेल्पलाइन" : "Direct Desk"}: {site?.phone || '+91 98765 43210'}
                  </a>
                </div>
              </div>

              {/* Need Multi-Vertical Package Box */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-sm font-bold text-navy flex items-center gap-2">
                  <Zap size={16} className="text-orange" />
                  <span>{isHi ? "संपूर्ण 360° चुनावी पैकेज" : "Full 360° Campaign Package"}</span>
                </h4>
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  {isHi 
                    ? "इस सेवा को ज़मीनी कैडर और डिजिटल वॉर रूम के साथ जोड़ें ताकि चुनावी क्षेत्र में एक साथ चौतरफा प्रभाव बन सके।"
                    : "Combine this vertical with Ground Operations and Digital War Room for synchronized field dominance."}
                </p>
                <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-orange hover:underline">
                  {isHi ? "सभी 12 सेवाएं देखें" : "View all 12 services"} <ChevronRight size={14} />
                </Link>
              </div>

            </div>
          </aside>

        </div>
      </Section>

      {/* Related Services */}
      {finalRelated.length > 0 && (
        <Section 
          title={isHi ? "संबंधित समन्वित सेवाएं" : "Synergistic Campaign Verticals"} 
          sub={isHi ? "ये विभाग अधिकतम चुनावी प्रभाव के लिए इस सेवा के साथ सीधे जुड़ते हैं।" : "These verticals integrate directly with this service to maximize electoral impact."} 
          className="bg-white"
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {finalRelated.map((r) => (
              <Reveal key={r._id || r.slug}>
                <ServiceCard s={r} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
