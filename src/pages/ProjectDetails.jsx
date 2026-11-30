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
import { fallbackProjects, findProjectBySlug } from '../data/fallbackProjects';

export default function ProjectDetails() {
  const { slug } = useParams();
  const { site } = useSettings();
  
  // API Fetch
  const { data: apiData, loading } = useFetch(`/projects/${slug}`, [slug]);
  const allProjectsFetch = useFetch('/projects?limit=50');

  // Fallback if API hasn't loaded or fails
  const localFallback = findProjectBySlug(slug);
  const p = apiData || localFallback;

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
          <h2 className="text-2xl font-bold text-navy">Case Study Not Found</h2>
          <p className="mt-2 text-sm text-muted">
            The requested election case study "{slug}" could not be located.
          </p>
          <div className="mt-6">
            <Link to="/our-work" className="btn btn-primary">
              View All Case Studies
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const allItems = allProjectsFetch.data?.items?.length > 0 ? allProjectsFetch.data.items : fallbackProjects;
  const otherProjects = allItems.filter((x) => x.slug !== p.slug).slice(0, 3);
  const coverImg = p.cover ? assetUrl(p.cover) : 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80';

  return (
    <>
      <Seo 
        title={`${p.title} | Janmat360 Case Study`} 
        description={p.summary} 
        image={coverImg} 
      />

      {/* Page Hero */}
      <PageHero 
        badge={`${p.category} CASE STUDY`}
        title={p.title} 
        text={p.summary} 
        crumbs={[['Our Work', '/our-work'], [p.title]]} 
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
                  <span className="text-slate-400 block font-medium">Election Tier</span>
                  <span className="font-bold text-navy text-sm mt-0.5 block">{p.category}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Campaign Year</span>
                  <span className="font-bold text-navy text-sm mt-0.5 block">{p.year || '2024'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Status</span>
                  <span className="font-bold text-emerald-600 text-sm mt-0.5 block flex items-center justify-center gap-1">
                    <CheckCircle2 size={13} /> Mandate Won
                  </span>
                </div>
              </div>
            </div>

            {/* Comprehensive Case Study Narrative */}
            <div className="card border-slate-200/90 p-8 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-orange">FULL CAMPAIGN DISCLOSURE</span>
              <h3 className="mt-1 text-2xl font-extrabold text-navy">Strategy, Execution & Electoral Impact</h3>
              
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
                <span className="text-xs font-bold uppercase tracking-wider text-orange">ON-GROUND EVIDENCE</span>
                <h3 className="mt-1 text-xl font-bold text-navy">Campaign Photographic Records</h3>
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

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              
              {/* War Room Consultation Card */}
              <div className="overflow-hidden rounded-3xl bg-gradient-to-b from-[#040e1f] via-[#071936] to-[#0c234a] p-6 text-white shadow-xl border border-white/10">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange">
                  <Sparkles size={14} />
                  <span>CAMPAIGN CONSULTATION</span>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold !text-white leading-tight">
                  Replicate This Success
                </h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  Learn how Janmat360's war room methodology can be customized for your constituency's specific caste equations and opposition challenges.
                </p>

                <div className="mt-5 space-y-2 border-y border-white/10 py-4 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>Free 30-min seat feasibility audit</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>Strict bilateral non-disclosure</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>Bespoke campaign blueprint</span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Link 
                    to="/book-consultation" 
                    className="btn btn-primary w-full shadow-lg shadow-orange/30 py-3.5 text-sm font-bold"
                  >
                    Schedule War Room Briefing
                  </Link>
                  <a 
                    href={`tel:${site?.phone || '+91 98765 43210'}`} 
                    className="btn btn-outline w-full py-3 text-xs flex items-center justify-center gap-2"
                  >
                    <PhoneCall size={14} /> Direct Desk: {site?.phone || '+91 98765 43210'}
                  </a>
                </div>
              </div>

              {/* Quick Meta Card */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-sm font-bold text-navy flex items-center gap-2">
                  <ShieldCheck size={16} className="text-orange" />
                  <span>Campaign Specifications</span>
                </h4>
                <dl className="mt-4 space-y-3 text-xs divide-y divide-slate-100">
                  <div className="pt-2 flex justify-between">
                    <dt className="text-muted">Category:</dt>
                    <dd className="font-bold text-navy">{p.category}</dd>
                  </div>
                  {p.client && (
                    <div className="pt-2 flex justify-between">
                      <dt className="text-muted">Client:</dt>
                      <dd className="font-bold text-navy">{p.client}</dd>
                    </div>
                  )}
                  {p.year && (
                    <div className="pt-2 flex justify-between">
                      <dt className="text-muted">Election Year:</dt>
                      <dd className="font-bold text-navy">{p.year}</dd>
                    </div>
                  )}
                  <div className="pt-2 flex justify-between">
                    <dt className="text-muted">ECI Compliance:</dt>
                    <dd className="font-bold text-emerald-600">100% Verified</dd>
                  </div>
                </dl>
              </div>

            </div>
          </aside>

        </div>
      </Section>

      {/* Other Case Studies */}
      {otherProjects.length > 0 && (
        <Section title="More Battleground Case Studies" sub="Explore additional campaigns managed by Janmat360 across diverse states." className="bg-white">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((item) => (
              <Reveal key={item._id || item.slug}>
                <Link
                  to={`/our-work/${item.slug}`}
                  className="card group flex h-full flex-col justify-between overflow-hidden !p-0 border-slate-200/90 transition hover:-translate-y-1 hover:border-orange hover:shadow-lg"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                    <img 
                      src={item.cover ? assetUrl(item.cover) : 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=80'} 
                      alt={item.title} 
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="rounded-full bg-navy/90 px-2.5 py-0.5 text-[10px] font-bold text-orange uppercase">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-1 flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-navy group-hover:text-orange transition text-base">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-xs text-muted line-clamp-2">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange">
                      <span>Read Case Study</span>
                      <ArrowRight size={13} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
