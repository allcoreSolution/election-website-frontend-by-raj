import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Award, 
  TrendingUp, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  PhoneCall, 
  SlidersHorizontal,
  ChevronRight 
} from 'lucide-react';
import { PageHero, PageStatsStrip, Section, Seo, Skeleton, Reveal } from '../components/common/ui';
import useFetch from '../hooks/useFetch';
import { assetUrl } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { useLang } from '../utils/i18n';

export default function OurWork() {
  const { site } = useSettings();
  const { lang } = useLang();
  const isHi = lang === 'hi';
  const { data, loading } = useFetch('/projects?limit=50');
  const [cat, setCat] = useState('All');

  // Use API items
  const items = data?.items || [];
  
  // Extract categories
  const rawCategories = ['All', ...new Set(items.map((p) => p.category).filter(Boolean))];
  const shown = items.filter((p) => cat === 'All' || p.category === cat);

  const getCategoryLabel = (c) => {
    if (!isHi) return c;
    if (c === 'All') return 'सभी';
    if (c === 'Assembly') return 'विधानसभा';
    if (c === 'Parliamentary') return 'संसदीय / लोकसभा';
    if (c === 'Municipal' || c === 'Civic') return 'नगर निकाय';
    if (c === 'Research') return 'शोध व सर्वेक्षण';
    return c;
  };

  return (
    <>
      <Seo 
        page="work" 
        title={isHi ? "हमारा कार्य व चुनावी केस स्टडी | MatShakti" : "Our Work & Campaign Case Studies | MatShakti"} 
        description={isHi ? "MatShakti द्वारा पूरे भारत में संचालित चुनावी विजय, केस स्टडी और जनमत बदलाव की रणनीतियां देखें।" : "Explore battleground election victories, case studies, and electoral turnaround strategies executed by MatShakti across India."} 
      />

      {/* Page Hero */}
      <PageHero 
        badge={isHi ? "प्रमाणित ट्रैक रिकॉर्ड" : "PROVEN TRACK RECORD"}
        title={isHi ? "चुनावी विजय व रणनीतिक केस स्टडी" : "Battleground Victories & Campaign Case Studies"} 
        text={isHi ? "जनसांख्यिकीय विश्लेषण, अनुशासित ज़मीनी कैडर और 24/7 वॉर रूम समन्वय से हासिल की गई निर्णायक चुनावी जीत का संग्रह।" : "A portfolio of decisive electoral turnarounds engineered through demographic intelligence, disciplined ground operations, and relentless war room coordination."} 
        crumbs={[[isHi ? 'हमारा कार्य' : 'Our Work']]} 
      />

      {/* Credentials Banner */}
      <PageStatsStrip stats={[
        { value: '180+', label: isHi ? 'संचालित चुनावी अभियान' : 'Campaigns Steered' },
        { value: '45M+', label: isHi ? 'पहुंचे हुए कुल मतदाता' : 'Voters Reached' },
        { value: '94.8%', label: isHi ? 'सीट विजय सटीकता' : 'Seat Accuracy' },
        { value: '14+', label: isHi ? 'सक्रिय राज्य' : 'States Active' },
      ]} />

      {/* Case Studies Section */}
      <Section className="bg-slate-50 !py-14">
        {loading && items.length === 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-96" />
            <Skeleton className="h-96" />
            <Skeleton className="h-96" />
          </div>
        ) : (
          <>
            {/* Category Filter Pill Bar */}
            <div className="max-w-2xl mx-auto text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-navy">
                {isHi ? "प्रमुख चुनावी केस स्टडी" : "Featured Campaign Studies"}
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                {isHi ? "विशिष्ट कार्यप्रणाली और मतदाता परिणामों को देखने के लिए श्रेणी चुनें।" : "Select an election tier to inspect specific methodologies and voter outcomes."}
              </p>

              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {rawCategories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition shadow-sm ${
                      cat === c
                        ? 'bg-orange text-white ring-2 ring-orange/30'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-orange hover:bg-orange/5'
                    }`}
                  >
                    {getCategoryLabel(c)} {c === 'All' ? `(${items.length})` : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Case Studies Grid */}
            {shown.length > 0 ? (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((p) => {
                  const coverImg = p.cover ? assetUrl(p.cover) : 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80';

                  return (
                    <Reveal key={p._id || p.slug}>
                      <Link
                        to={`/our-work/${p.slug}`}
                        className="card group flex h-full flex-col justify-between overflow-hidden !p-0 border-slate-200/90 bg-white transition duration-300 hover:-translate-y-1.5 hover:border-orange hover:shadow-xl hover:shadow-orange/10"
                      >
                        {/* Real Image Header */}
                        <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                          <img
                            src={coverImg}
                            alt={p.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                          
                          {/* Top Badges */}
                          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                            <span className="rounded-full bg-navy/90 px-3 py-1 text-[11px] font-bold text-orange uppercase tracking-wider backdrop-blur-md border border-white/10 shadow-sm">
                              {getCategoryLabel(p.category)}
                            </span>
                            {p.year && (
                              <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                                {p.year}
                              </span>
                            )}
                          </div>

                          {/* Metric Badge */}
                          {p.metric && (
                            <div className="absolute bottom-3.5 right-3.5">
                              <span className="rounded-xl bg-emerald-500 px-3 py-1 text-xs font-extrabold text-white shadow-lg flex items-center gap-1">
                                <TrendingUp size={13} /> {p.metric}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Content Body */}
                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            {p.client && (
                              <div className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                                <MapPin size={12} className="text-orange" />
                                <span className="truncate">{p.client}</span>
                              </div>
                            )}

                            <h3 className="text-xl font-bold text-navy group-hover:text-orange transition-colors leading-snug">
                              {p.title}
                            </h3>

                            <p className="mt-3 text-xs text-muted leading-relaxed line-clamp-3">
                              {p.summary}
                            </p>
                          </div>

                          {/* Bottom Link Action */}
                          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange">
                            <span>{isHi ? "रणनीति व परिणाम देखें" : "Inspect Strategy & Results"}</span>
                            <span className="grid h-7 w-7 place-items-center rounded-full bg-orange/10 transition group-hover:bg-orange group-hover:text-white">
                              <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <div className="max-w-md mx-auto text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 p-8">
                <p className="text-sm font-medium text-slate-500">
                  {isHi ? "इस श्रेणी में कोई केस स्टडी उपलब्ध नहीं है।" : "No case studies found in this category."}
                </p>
              </div>
            )}
          </>
        )}
      </Section>

      {/* Confidentiality & Ethics Pledge */}
      <Section 
        className="bg-white" 
        title={isHi ? "गोपनीयता हमारे लिए सर्वोच्च क्यों है" : "Why Discretion Is Sacred to Us"} 
        sub={isHi ? "हम उच्च-दांव वाले चुनावों का प्रबंधन करते हैं जहां गोपनीयता और डेटा सुरक्षा सर्वोपरि है।" : "We manage high-stakes campaigns where discretion and data sovereignty are paramount."}
      >
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
              <ShieldCheck size={24} />
            </span>
            <h3 className="text-lg font-bold text-navy">
              {isHi ? "सख्त द्विपक्षीय एनडीए (NDA)" : "Strict Non-Disclosure (NDA)"}
            </h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              {isHi 
                ? "प्रत्येक कार्य द्विपक्षीय गैर-प्रकटीकरण समझौते से शुरू होता है। निर्वाचन क्षेत्र डेटा, आंतरिक पोलिंग और रणनीति कभी किसी अन्य से साझा नहीं की जाती।" 
                : "Every client engagement begins with a comprehensive bilateral NDA. Constituency data, internal polling, and candidate messaging are never shared or repurposed."}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
              <CheckCircle2 size={24} />
            </span>
            <h3 className="text-lg font-bold text-navy">
              {isHi ? "एकतरफा विशिष्टता गारंटी" : "Non-Competing Guarantee"}
            </h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              {isHi 
                ? "किसी भी एक चुनावी क्षेत्र में, MatShakti केवल एक प्रत्याशी या दल का प्रतिनिधित्व करता है। हम एक ही चुनाव में प्रतिद्वंद्वी प्रत्याशियों का काम कभी नहीं लेते।" 
                : "Within any single electoral constituency, MatShakti exclusively represents only one candidate or party. We never take opposing mandates in the same race."}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
              <Award size={24} />
            </span>
            <h3 className="text-lg font-bold text-navy">
              {isHi ? "सत्यापित सार्वजनिक खुलासे" : "Verified Public Disclosures"}
            </h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              {isHi 
                ? "इस पेज पर प्रदर्शित केस स्टडी प्रत्याशी की पहचान को सुरक्षित रखने के लिए अधिकृत सामान्यीकृत विवरणों के साथ प्रकाशित किए गए हैं।" 
                : "Case studies featured on this page are authorized disclosures published with generalized identifiers to safeguard client confidentiality."}
            </p>
          </div>
        </div>
      </Section>

      {/* Closing Call to Action */}
      <Section className="py-10 bg-slate-50">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#040e1f] via-navy to-[#113264] p-8 md:p-14 text-white shadow-xl">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-orange/20 blur-3xl pointer-events-none" />
          
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="rounded-full bg-orange/20 px-3.5 py-1 text-xs font-semibold text-orange border border-orange/30">
                {isHi ? "आपकी सीट के लिए प्रमाणित परिणाम" : "PROVEN RESULTS FOR YOUR SEAT"}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold !text-white md:text-4xl">
                {isHi ? "क्या आप अपने क्षेत्र में भी ऐसे ही परिणाम चाहते हैं?" : "Want Similar Results in Your Constituency?"}
              </h2>
              <p className="mt-2 text-slate-300 text-sm md:text-base leading-relaxed">
                {isHi 
                  ? "यह जानने के लिए सीधे हमारे रणनीति निदेशकों से संपर्क करें कि ये केस स्टडी आपके क्षेत्र के सामाजिक समीकरणों और प्राथमिकताओं से कैसे मेल खाती हैं।" 
                  : "Connect directly with our strategy directors to review how these case studies map to your constituency's voter demographics and local priorities."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/book-consultation" className="btn btn-primary shadow-lg shadow-orange/30 px-6 py-3.5">
                {isHi ? "गोपनीय रणनीति कॉल बुक करें" : "Book Confidential Strategy Call"}
              </Link>
              <a href={`tel:${site?.phone || '+91 98765 43210'}`} className="btn btn-outline px-5 py-3.5 flex items-center gap-2">
                <PhoneCall size={16} /> {isHi ? "हेल्पलाइन" : "Hotline"}: {site?.phone || '+91 98765 43210'}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
