import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowRight, 
  MapPin, 
  Calendar, 
  Award, 
  TrendingUp, 
  CheckCircle2, 
  PhoneCall, 
  Sparkles,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { PageHero, Section, Seo, Skeleton, Reveal } from '../components/common/ui';
import useFetch from '../hooks/useFetch';
import { assetUrl } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { useLang } from '../utils/i18n';

export default function ProjectDetails() {
  const { slug } = useParams();
  const { site } = useSettings();
  const { lang } = useLang();
  const isHi = lang === 'hi';
  
  // API Fetch
  const { data: apiData, loading } = useFetch(`/projects/${slug}`, [slug]);
  const allProjectsFetch = useFetch('/projects?limit=50');

  const p = apiData;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!p && loading) {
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

  if (!p && !loading) {
    return (
      <div className="container-x py-20 text-center">
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="grid h-12 w-12 mx-auto place-items-center rounded-2xl bg-orange/10 text-orange mb-4">
            <Award size={24} />
          </div>
          <h2 className="text-2xl font-bold text-navy">
            {isHi ? "केस स्टडी उपलब्ध नहीं है" : "Case Study Not Found"}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {isHi ? `अनुरोधित चुनावी केस स्टडी "${slug}" नहीं मिली।` : `The requested election case study "${slug}" could not be located.`}
          </p>
          <div className="mt-6">
            <Link to="/our-work" className="btn btn-primary">
              {isHi ? "सभी केस स्टडी देखें" : "View All Case Studies"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const allItems = allProjectsFetch.data?.items || [];
  const otherProjects = allItems.filter((x) => x.slug !== p.slug).slice(0, 3);
  const coverImg = p.cover ? assetUrl(p.cover) : 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80';

  return (
    <>
      <Seo 
        title={`${p.title} | ${site?.name || 'MatShakti'} Case Study`} 
        description={p.summary} 
        image={coverImg} 
      />

      {/* Page Hero */}
      <PageHero 
        badge={`${p.category} ${isHi ? 'केस स्टडी' : 'CASE STUDY'}`}
        title={p.title} 
        text={p.summary} 
        crumbs={[[isHi ? 'हमारा कार्य' : 'Our Work', '/our-work'], [p.title]]} 
      />

      <Section className="bg-slate-50 !py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          
          {/* Main Case Study Column */}
          <div className="space-y-8 lg:col-span-8">
            
            {/* Real Cover Photo Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-md">
              <div className="relative h-72 md:h-96 w-full overflow-hidden">
                <img 
                  src={coverImg} 
                  alt={p.title} 
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                
                {/* Overlay Badges */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="rounded-full bg-navy/90 px-3.5 py-1 text-xs font-bold text-orange uppercase tracking-wider backdrop-blur-md border border-white/10 shadow-sm">
                    {p.category}
                  </span>
                  {p.year && (
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      {p.year}
                    </span>
                  )}
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  {p.client && (
                    <div className="flex items-center gap-2 text-xs font-semibold text-orange mb-1">
                      <MapPin size={14} />
                      <span>{p.client}</span>
                    </div>
                  )}
                  <h2 className="font-heading text-2xl md:text-3xl font-extrabold !text-white leading-tight">
                    {p.title}
                  </h2>
                </div>
              </div>

              {/* Quick Case Study Strip */}
              <div className="grid grid-cols-3 divide-x divide-slate-100 bg-white p-4 text-center text-xs">
                <div>
                  <span className="text-slate-400 block font-medium">{isHi ? "चुनावी स्तर" : "Election Tier"}</span>
                  <span className="font-bold text-navy text-sm mt-0.5 block">{p.category}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">{isHi ? "वर्ष" : "Campaign Year"}</span>
                  <span className="font-bold text-navy text-sm mt-0.5 block">{p.year || '2024'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">{isHi ? "परिणाम" : "Status"}</span>
                  <span className="font-bold text-emerald-600 text-sm mt-0.5 block flex items-center justify-center gap-1">
                    <CheckCircle2 size={13} /> {isHi ? "जनादेश प्राप्त" : "Mandate Won"}
                  </span>
                </div>
              </div>
            </div>

            {/* Comprehensive Case Study Narrative */}
            <div className="card border-slate-200/90 p-8 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-orange">
                {isHi ? "पूर्ण अभियान प्रकटीकरण" : "FULL CAMPAIGN DISCLOSURE"}
              </span>
              <h3 className="mt-1 text-2xl font-extrabold text-navy">
                {isHi ? "रणनीति, निष्पादन और चुनावी प्रभाव" : "Strategy, Execution & Electoral Impact"}
              </h3>
              
              <div className="mt-6 prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm sm:text-base space-y-4">
                {p.description ? (
                  p.description.split('\n\n').map((paragraph, idx) => {
                    if (paragraph.startsWith('### ')) {
                      return (
                        <h4 key={idx} className="mt-6 mb-2 font-heading text-lg font-bold text-navy">
                          {paragraph.replace('### ', '')}
                        </h4>
                      );
                    }
                    if (paragraph.startsWith('- ')) {
                      const bullets = paragraph.split('\n').filter(Boolean);
                      return (
                        <ul key={idx} className="space-y-1.5 my-3 pl-2">
                          {bullets.map((b, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2 text-sm text-slate-700">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange shrink-0" />
                              <span>{b.replace(/^- \s*/, '')}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    if (/^\d+\.\s/.test(paragraph)) {
                      const ordered = paragraph.split('\n').filter(Boolean);
                      return (
                        <ol key={idx} className="space-y-2 my-3 pl-2">
                          {ordered.map((item, oIdx) => (
                            <li key={oIdx} className="flex items-start gap-2 text-sm text-slate-700">
                              <span className="font-bold text-orange shrink-0">{oIdx + 1}.</span>
                              <span>{item.replace(/^\d+\.\s*/, '')}</span>
                            </li>
                          ))}
                        </ol>
                      );
                    }
                    return (
                      <p key={idx} className="text-sm leading-relaxed text-slate-600">
                        {paragraph}
                      </p>
                    );
                  })
                ) : (
                  <p>{p.summary}</p>
                )}
              </div>
            </div>

            {/* Gallery Images if available */}
            {p.images?.length > 0 && (
              <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-orange">
                  {isHi ? "ज़मीनी साक्ष्य" : "ON-GROUND EVIDENCE"}
                </span>
                <h3 className="mt-1 text-xl font-bold text-navy">
                  {isHi ? "अभियान फोटोग्राफिक रिकॉर्ड" : "Campaign Photographic Records"}
                </h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {p.images.map((img, idx) => (
                    <div key={idx} className="relative h-56 overflow-hidden rounded-2xl bg-slate-100">
                      <img 
                        src={assetUrl(img)} 
                        alt={`${p.title} gallery ${idx + 1}`} 
                        loading="lazy" 
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Sticky Sidebar Column */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              
              {/* Metric Highlight Box */}
              {p.metric && (
                <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                    <TrendingUp size={16} />
                    <span>{isHi ? "प्रमाणित चुनावी परिणाम" : "KEY OUTCOME ACHIEVED"}</span>
                  </div>
                  <div className="mt-2 text-3xl font-extrabold text-navy">
                    {p.metric}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    {isHi ? "निर्वाचन आयोग द्वारा सत्यापित अंतिम मतगणना परिणाम।" : "Verified electoral margin shift over previous baseline election."}
                  </p>
                </div>
              )}

              {/* Consultation Card */}
              <div className="overflow-hidden rounded-3xl bg-gradient-to-b from-[#040e1f] via-[#071936] to-[#0c234a] p-6 text-white shadow-xl border border-white/10">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange">
                  <Sparkles size={14} />
                  <span>{isHi ? "वॉर रूम परामर्श" : "WAR ROOM STRATEGY"}</span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold !text-white leading-tight">
                  {isHi ? "क्या आपकी सीट पर भी समान चुनौतियां हैं?" : "Facing Similar Battleground Dynamics?"}
                </h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  {isHi 
                    ? "हमारे वरिष्ठ रणनीतिकारों के साथ 30 मिनट की गोपनीय चर्चा में अपने क्षेत्र का आकलन कराएं।"
                    : "Connect with our directors for a confidential preliminary briefing on your constituency demographics."}
                </p>

                <div className="mt-5 space-y-2 border-y border-white/10 py-3.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    <span>{isHi ? "100% द्विपक्षीय एनडीए (NDA) संरक्षित" : "100% Bilateral NDA Protection"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    <span>{isHi ? "सूक्ष्म-बूथ स्तरीय रणनीतिक दृष्टिकोण" : "Granular booth-level strategy"}</span>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <Link 
                    to={`/book-consultation?project=${encodeURIComponent(p.title)}`} 
                    className="btn btn-primary w-full shadow-lg shadow-orange/30 py-3 text-xs font-bold"
                  >
                    {isHi ? "रणनीतिक परामर्श बुक करें" : "Book Strategy Consultation"}
                  </Link>
                  <a 
                    href={`tel:${site?.phone || '+91 98765 43210'}`} 
                    className="btn btn-outline w-full py-2.5 text-xs flex items-center justify-center gap-2"
                  >
                    <PhoneCall size={13} /> {isHi ? "सीधी हेल्पलाइन" : "Direct Hotline"}: {site?.phone || '+91 98765 43210'}
                  </a>
                </div>
              </div>

              {/* Other Victories Box */}
              {otherProjects.length > 0 && (
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h4 className="text-sm font-bold text-navy mb-3">
                    {isHi ? "अन्य चुनावी विजय" : "Other Battleground Victories"}
                  </h4>
                  <div className="space-y-3">
                    {otherProjects.map((item) => (
                      <Link 
                        key={item._id || item.slug} 
                        to={`/our-work/${item.slug}`} 
                        className="group block rounded-xl border border-slate-100 bg-slate-50/70 p-3 hover:border-orange transition"
                      >
                        <span className="text-[10px] font-bold text-orange uppercase tracking-wider block">
                          {item.category}
                        </span>
                        <h5 className="text-xs font-bold text-navy group-hover:text-orange transition-colors mt-0.5 line-clamp-1">
                          {item.title}
                        </h5>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </aside>

        </div>
      </Section>
    </>
  );
}
