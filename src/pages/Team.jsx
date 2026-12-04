import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, 
  ShieldCheck, 
  MapPin, 
  PhoneCall, 
  Users, 
  ArrowRight, 
  Briefcase, 
  Sparkles,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { PageHero, PageStatsStrip, Section, Seo, Skeleton, Reveal } from '../components/common/ui';
import useFetch from '../hooks/useFetch';
import { assetUrl } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { useLang } from '../utils/i18n';

const roleTranslations = {
  'Founder & Chief Campaign Strategist': 'संस्थापक एवं मुख्य अभियान रणनीतिकार',
  'Head of Psephology & Data Science': 'प्रमुख, चुनाव विश्लेषण एवं डेटा विज्ञान',
  'Director of Field Mobilization & Cadre War Room': 'निदेशक, फील्ड मोबिलाइज़ेशन व कैडर वॉर रूम',
  'Chief Digital Officer & Creative Director': 'मुख्य डिजिटल अधिकारी व क्रिएटिव डायरेक्टर',
  'Lead Speechwriter & Public Persona Coach': 'प्रमुख भाषण लेखक व प्रत्याशी छवि सलाहकार',
  'Zonal Ground Operations Lead': 'क्षेत्रीय ज़मीनी संचालन प्रमुख',
  'Chief Legal Counsel & ECI Liaison': 'मुख्य विधिक सलाहकार व ECI संपर्क प्रमुख',
  'Lead Geospatial & Demographic Cartographer': 'प्रमुख भू-स्थानिक व जनसांख्यिकी विश्लेषक'
};

const bioTranslations = {
  'Rajeshwar Pratap Singh': '15 से अधिक वर्षों का संसदीय और विधानसभा चुनावी अनुभव। 45 से अधिक सफल अभियानों का नेतृत्व कर चुके हैं और भारत के प्रमुख राजनीतिक रणनीतिकारों में गिने जाते हैं।',
  'Dr. Ananya Mukherjee': 'सांख्यिकी और जनसांख्यिकी में पीएच.डी.। 10+ वर्षों से मतदान व्यवहार, फ्लोटिंग वोटर्स और सूक्ष्म-बूथ स्तर के सांख्यिकीय मॉडल्स के निर्माण में विशेषज्ञ।',
  'Vikramjit Sen': 'ज़मीनी चुनावी संगठन के दिग्गज। 50,000+ पन्ना प्रमुखों और बूथ एजेंटों के नेटवर्क का निर्माण व दैनिक जीपीएस-आधारित निगरानी करने में दक्ष।',
  'Rohit Verma': 'डिजिटल विमर्श और वायरल सामग्री निर्माता। राजनीतिक विज्ञापनों, क्षेत्रीय भाषा अभियानों और संकट प्रबंधन में 8+ वर्षों का अनुभव।',
  'Meenakshi Iyer': 'राजनीतिक भाषण लेखन और टीवी मीडिया प्रशिक्षण में सिद्धहस्त। प्रत्याशियों के स्थानीय घोषणापत्रों और मुख्य संवाद बिंदुओं को गढ़ने की विशेषज्ञ।',
  'Amitabh Choudhary': 'उत्तर और पश्चिमी भारत के कठिन चुनावी क्षेत्रों में घर-घर जनसंपर्क और पदयात्रा का सफल समन्वय।',
  'Adv. Siddharth Kulkarni': 'आदर्श आचार संहिता (MCC), चुनावी खर्च नियमों और भारत निर्वाचन आयोग (ECI) की विधिक प्रक्रियाओं के विशेषज्ञ।',
  'Pooja Deshmukh': 'जीआईएस मैपिंग और बूथ-वार मतदाता जनसांख्यिकी डेटा विज़ुअलाइज़ेशन की विशेषज्ञ।'
};

export default function Team() {
  const { site } = useSettings();
  const { lang } = useLang();
  const isHi = lang === 'hi';
  const { data, loading } = useFetch('/team?limit=100');
  const [filter, setFilter] = useState('all');
  const [brokenPhotos, setBrokenPhotos] = useState({});

  const items = data?.items || [];

  // Split into leadership and vertical directors
  const leadership = items.filter((m) => m.leadership);
  const verticalDirectors = items.filter((m) => !m.leadership);

  const displayedItems = filter === 'leadership' 
    ? leadership 
    : filter === 'verticals' 
      ? verticalDirectors 
      : items;

  return (
    <>
      <Seo 
        page="team" 
        title={isHi ? "हमारी टीम व राजनीतिक रणनीतिकार | MatShakti" : "Our Team & Political Strategists | MatShakti"} 
        description={isHi ? "MatShakti के अनुभवी चुनाव विश्लेषकों, डेटा आर्किटेक्ट्स, अभियान प्रबंधकों और ज़मीनी कैडर निदेशकों से मिलें।" : "Meet the psephologists, data architects, campaign managers, and ground cadre directors who lead MatShakti's election war rooms across India."} 
      />

      {/* Modern Page Hero */}
      <PageHero 
        badge={isHi ? "चुनावी रणनीति डेस्क" : "THE ELECTION STRATEGY DESK"}
        title={isHi ? "निर्णायक चुनावी जनादेशों के पीछे के रणनीतिकार" : "The Minds Behind India's Decisive Electoral Mandates"} 
        text={isHi ? "अनुभवी चुनाव विश्लेषकों, डेटा मैपर्स, अभियान प्रबंधकों और ज़मीनी संगठनकर्ताओं का एक संयुक्त वॉर रूम कार्यबल।" : "A multidisciplinary task force of accomplished psephologists, big-data cartographers, campaign directors, and ground organizers working as one unified war room."} 
        crumbs={[[isHi ? 'टीम' : 'Team']]} 
      />

      {/* Experience & Trust Strip */}
      <PageStatsStrip stats={[
        { value: '22+', label: isHi ? 'वर्षों का संयुक्त अनुभव' : 'Years Combined Experience' },
        { value: '180+', label: isHi ? 'संचालित चुनावी अभियान' : 'Campaigns Steered' },
        { value: '65,000+', label: isHi ? 'प्रशिक्षित कार्यकर्ता व एजेंट' : 'Cadre & Agents Trained' },
        { value: '100%', label: isHi ? 'चुनाव आयोग विधिक अनुपालन' : 'ECI Regulatory Compliance' },
      ]} />

      {/* Team Showcase */}
      <Section className="bg-slate-50 !py-14">
        {loading && items.length === 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Skeleton className="h-80" />
            <Skeleton className="h-80" />
            <Skeleton className="h-80" />
            <Skeleton className="h-80" />
          </div>
        ) : (
          <>
            {/* Filter Toggle */}
            <div className="max-w-2xl mx-auto text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-navy">
                {isHi ? "रणनीतिक कमान व नेतृत्व" : "Leadership & Strategic Command"}
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                {isHi ? "संपूर्ण चुनाव चक्र के दौरान प्रत्याशियों और पार्टी शीर्ष नेतृत्व के लिए सीधे उपलब्ध।" : "Directly accessible to candidates and party high commands throughout the election cycle."}
              </p>

              <div className="flex flex-wrap justify-center gap-2 mt-4">
                <button
                  onClick={() => setFilter('all')}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition shadow-sm ${
                    filter === 'all'
                      ? 'bg-orange text-white ring-2 ring-orange/30'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-orange'
                  }`}
                >
                  {isHi ? `सभी रणनीतिकार (${items.length})` : `All Strategists (${items.length})`}
                </button>
                <button
                  onClick={() => setFilter('leadership')}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition shadow-sm ${
                    filter === 'leadership'
                      ? 'bg-orange text-white ring-2 ring-orange/30'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-orange'
                  }`}
                >
                  {isHi ? `रणनीतिक सलाहकार बोर्ड (${leadership.length})` : `Strategic Advisory Board (${leadership.length})`}
                </button>
                <button
                  onClick={() => setFilter('verticals')}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition shadow-sm ${
                    filter === 'verticals'
                      ? 'bg-orange text-white ring-2 ring-orange/30'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-orange'
                  }`}
                >
                  {isHi ? `अभियान विभाग प्रमुख (${verticalDirectors.length})` : `Vertical & Field Directors (${verticalDirectors.length})`}
                </button>
              </div>
            </div>

            {/* Team Grid */}
            {displayedItems.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {displayedItems.map((m) => {
                  const photoUrl = m.photo ? assetUrl(m.photo) : null;
                  const roleText = (isHi && roleTranslations[m.role]) ? roleTranslations[m.role] : m.role;
                  const bioText = (isHi && bioTranslations[m.name]) ? bioTranslations[m.name] : m.bio;

                  return (
                    <Reveal key={m._id || m.name}>
                      <div className="card group flex h-full flex-col justify-between overflow-hidden !p-0 border-slate-200/90 bg-white transition duration-300 hover:-translate-y-1.5 hover:border-orange hover:shadow-xl hover:shadow-orange/10">
                        
                        {/* Portrait Image Header */}
                        <div className="relative h-64 w-full overflow-hidden bg-slate-100">
                          {photoUrl && !brokenPhotos[m._id || m.name] ? (
                            <img
                              src={photoUrl}
                              alt={m.name}
                              loading="lazy"
                              onError={() => setBrokenPhotos((prev) => ({ ...prev, [m._id || m.name]: true }))}
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          ) : (
                            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-navy to-[#18396d] font-heading text-4xl font-extrabold text-white">
                              {m.name[0]}
                            </div>
                          )}
                          
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                          
                          {/* Top Badge */}
                          <div className="absolute top-3 left-3">
                            {m.leadership ? (
                              <span className="rounded-full bg-orange px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md">
                                {isHi ? "सलाहकार बोर्ड" : "ADVISORY BOARD"}
                              </span>
                            ) : (
                              <span className="rounded-full bg-navy/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange border border-white/10 backdrop-blur-md">
                                {isHi ? "विभाग कमान" : "VERTICAL COMMAND"}
                              </span>
                            )}
                          </div>

                          {/* Name & Role on Photo */}
                          <div className="absolute bottom-3 left-4 right-4 text-white">
                            <h3 className="font-heading text-lg font-extrabold !text-white leading-tight">
                              {m.name}
                            </h3>
                            <p className="text-xs font-semibold text-orange mt-0.5">
                              {roleText}
                            </p>
                          </div>
                        </div>

                        {/* Content Details */}
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <p className="text-xs text-muted leading-relaxed line-clamp-4">
                            {bioText}
                          </p>

                          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400">
                            <span className="flex items-center gap-1 text-emerald-600">
                              <CheckCircle2 size={13} /> {isHi ? "सक्रिय कमान" : "Active In-Seat"}
                            </span>
                            <span className="text-slate-400">{site?.name || 'MatShakti'}</span>
                          </div>
                        </div>

                      </div>
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <div className="max-w-md mx-auto text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 p-8">
                <p className="text-sm font-medium text-slate-500">
                  {isHi ? "इस श्रेणी में कोई रणनीतिकार उपलब्ध नहीं है।" : "No team members found in this category."}
                </p>
              </div>
            )}
          </>
        )}
      </Section>

      {/* Multidisciplinary Synergy Section */}
      <Section 
        className="bg-white" 
        title={isHi ? "हमारा वॉर रूम ढांचा चुनाव कैसे जीतता है" : "Why Our Team Structure Wins Elections"} 
        sub={isHi ? "हम अकादमिक चुनाव विश्लेषण को ज़मीनी संगठनकर्ताओं के सैन्य अनुशासन के साथ जोड़ते हैं।" : "We combine academic psephology with battle-tested ground organizers."}
      >
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
              <Award size={24} />
            </span>
            <h3 className="text-lg font-bold text-navy">
              {isHi ? "कोई बिचौलिया या बिखराव नहीं" : "No Intermediaries or Silos"}
            </h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              {isHi 
                ? "पारंपरिक राजनीति में भाषण लेखक का सर्वेक्षक से कोई संपर्क नहीं होता और ज़मीनी कार्यकर्ता को डिजिटल संदेश का पता नहीं होता। MatShakti में सभी 5 विभाग हर शाम एक केंद्रीय वॉर रूम टेबल पर रिपोर्ट करते हैं।" 
                : "In traditional politics, the speechwriter doesn't talk to the surveyor, and ground workers have no idea what the digital team is posting. At MatShakti, all 5 verticals report directly to one central command table every single evening."}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
              <ShieldCheck size={24} />
            </span>
            <h3 className="text-lg font-bold text-navy">
              {isHi ? "शून्य फर्जी कैडर नीति" : "Zero Ghost Cadre Policy"}
            </h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              {isHi 
                ? "हमारे फील्ड ऑपरेशंस निदेशक जीपीएस-स्टैम्प्ड दौरों और मतदाता सूची जांच के साथ हर बूथ अध्यक्ष का सत्यापन करते हैं। आपको कागजी दावों या फर्जी उपस्थिति के लिए भुगतान नहीं करना पड़ता।" 
                : "Our ground operations directors verify every booth captain with GPS-stamped visits and voter roll checks. You never pay for paper promises or fake attendance lists."}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
              <Sparkles size={24} />
            </span>
            <h3 className="text-lg font-bold text-navy">
              {isHi ? "शीर्ष नेतृत्व तक सीधी पहुंच" : "Direct High Command Access"}
            </h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              {isHi 
                ? "सक्रिय चुनाव के दौरान हमारे प्रबंध निदेशक और चुनाव विश्लेषक प्रतिदिन प्रत्याशी और उनके अभियान प्रमुख के साथ 15 मिनट की गोपनीय ब्रीफिंग करते हैं।" 
                : "During active elections, our Managing Director and Psephology Lead hold confidential daily 15-minute telemetry briefings with the candidate and their campaign chief."}
            </p>
          </div>
        </div>
      </Section>

      {/* Careers Banner */}
      <Section className="!py-8 bg-slate-50">
        <div className="rounded-3xl border border-orange/20 bg-orange/5 p-8 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange uppercase tracking-wider">
              <Briefcase size={14} /> {isHi ? "हम रणनीतिकारों की भर्ती कर रहे हैं" : "WE ARE RECRUITING CAMPAIGNERS"}
            </span>
            <h3 className="mt-1 text-2xl font-bold text-navy">
              {isHi ? "क्या आप भारत के सबसे सक्रिय चुनावी वॉर रूम में शामिल होना चाहते हैं?" : "Want to Join India's Most Dynamic Political War Room?"}
            </h3>
            <p className="mt-1 text-xs text-muted leading-relaxed">
              {isHi 
                ? "हम आगामी राज्य और संसदीय चुनावों के लिए फील्ड शोधकर्ताओं, राजनीतिक डेटा विश्लेषकों, वीडियो संपादकों और जोनल समन्वयकों की नियुक्ति कर रहे हैं।" 
                : "We are hiring field researchers, political data analysts, video editors, and zonal campaign coordinators for upcoming State and Parliamentary elections."}
            </p>
          </div>
          <Link to="/careers" className="btn btn-navy shadow-md px-6 py-3 text-xs font-bold">
            {isHi ? "उपलब्ध पद देखें" : "Explore Open Campaign Roles"} <ArrowRight size={14} />
          </Link>
        </div>
      </Section>

      {/* Closing Call to Action */}
      <Section className="py-10 bg-white">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#040e1f] via-navy to-[#113264] p-8 md:p-14 text-white shadow-xl">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-orange/20 blur-3xl pointer-events-none" />
          
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="rounded-full bg-orange/20 px-3.5 py-1 text-xs font-semibold text-orange border border-orange/30">
                {isHi ? "हमारे रणनीतिकारों से मिलें" : "MEET WITH OUR STRATEGISTS"}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold !text-white md:text-4xl">
                {isHi ? "क्या आप अपनी सीट के लिए हमारे रणनीति बोर्ड को तैनात करना चाहते हैं?" : "Ready to Deploy Our Strategy Board for Your Seat?"}
              </h2>
              <p className="mt-2 text-slate-300 text-sm md:text-base leading-relaxed">
                {isHi 
                  ? "गोपनीय, गैर-प्रकटीकरण सुरक्षित सीट रणनीति मूल्यांकन के लिए हमारे वरिष्ठ रणनीतिकारों से संपर्क करें।" 
                  : "Connect with our managing directors for a confidential, non-disclosure-protected seat strategy assessment."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/book-consultation" className="btn btn-primary shadow-lg shadow-orange/30 px-6 py-3.5">
                {isHi ? "रणनीतिक बैठक शेड्यूल करें" : "Schedule Leadership Meeting"}
              </Link>
              <a href={`tel:${site?.phone || '+91 98765 43210'}`} className="btn btn-outline px-5 py-3.5 flex items-center gap-2">
                <PhoneCall size={16} /> {isHi ? "रणनीति डेस्क" : "Strategy Desk"}: {site?.phone || '+91 98765 43210'}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
