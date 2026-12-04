import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Eye, 
  Handshake, 
  ShieldCheck, 
  Award, 
  Users, 
  BarChart3, 
  Compass, 
  Zap, 
  CheckCircle2, 
  Lock, 
  MapPin, 
  ArrowRight,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { PageHero, PageStatsStrip, Section, Seo, Skeleton, Reveal } from '../components/common/ui';
import ServiceCard from '../components/cards/ServiceCard';
import { useSettings } from '../context/SettingsContext';
import { useLang } from '../utils/i18n';
import useFetch from '../hooks/useFetch';
import { assetUrl } from '../services/api';

export default function About() {
  const { about, site } = useSettings();
  const { t, lang } = useLang();
  const isHi = lang === 'hi';
  const [brokenPhotos, setBrokenPhotos] = useState({});
  const team = useFetch('/team?limit=50');
  const services = useFetch('/services?limit=20');
  const leaders = team.data?.items?.filter((m) => m.leadership) || [];
  const serviceList = services.data?.items || [];

  const divisions = [
    {
      num: '01',
      title: isHi ? 'सटीक चुनाव विश्लेषण व ज़मीनी खुफिया' : 'Psephology & Ground Intelligence',
      desc: isHi 
        ? 'निर्वाचन क्षेत्र स्तरीय सर्वेक्षण, बूथ-वार जनसांख्यिकी मैपिंग, फ्लोटिंग वोटर ट्रैकिंग और जनमत का दैनिक विश्लेषण।' 
        : 'Constituency-wide baseline surveys, booth-level demographic mapping, swing voter tracking, and daily public opinion polling.',
      icon: BarChart3
    },
    {
      num: '02',
      title: isHi ? 'ज़मीनी कैडर व पन्ना प्रमुख नेटवर्क' : 'Ground Cadre & Panna Pramukh Network',
      desc: isHi 
        ? 'बूथ कार्यकर्ताओं को संगठित, प्रशिक्षित और सक्रिय करने के लिए अनुभवी फील्ड कमांडरों की तैनाती।' 
        : 'Deploying battle-hardened field managers to train, verify, and mobilize booth-level worker networks with GPS check-ins.',
      icon: Users
    },
    {
      num: '03',
      title: isHi ? 'डिजिटल वॉर रूम व विमर्श प्रबंधन' : 'Digital War Room & Narrative Warfare',
      desc: isHi 
        ? 'स्थानीय लघु वीडियो निर्माण, लक्षित व्हाट्सएप कम्युनिटी, इनफ्लुएंसर नेटवर्क और त्वरित नैरेटिव निर्माण।' 
        : 'Regional short-form video production, targeted WhatsApp communities, influencer networks, and anti-incumbency counter-narratives.',
      icon: Zap
    },
    {
      num: '04',
      title: isHi ? 'प्रत्याशी छवि निर्माण व वक्तव्य कला' : 'Candidate Branding & Oratory',
      desc: isHi 
        ? 'जनप्रिय व्यक्तित्व निर्माण, स्थानीय घोषणापत्र, प्रभावी भाषण लेखन और मीडिया संबंध प्रबंधन।' 
        : 'Public persona crafting, constituency-specific speechwriting, townhall debate preparation, and high-impact media relations.',
      icon: Sparkles
    },
    {
      num: '05',
      title: isHi ? 'मतदान दिवस GOTV वॉर रूम' : 'Polling Day GOTV War Room',
      desc: isHi 
        ? 'घंटे-दर-घंटे मतदान प्रतिशत ट्रैकिंग, मतदाता पर्ची वितरण और अंतिम वोट पड़ने तक समर्पित बूथ सुरक्षा।' 
        : 'Hour-by-hour turnout synchronization, voter slip delivery tracking, and emergency booth defense until the final ballot is cast.',
      icon: Compass
    }
  ];

  const rawValues = (about?.values || '').split('\n').map((l) => l.split('|')).filter((x) => x[0]);
  const defaultValues = isHi ? [
    ['सत्यनिष्ठा व विधिक अनुपालन', 'हम पूर्णतः कानून, भारत निर्वाचन आयोग (ECI) के दिशा-निर्देशों और आदर्श आचार संहिता के तहत कार्य करते हैं।'],
    ['तथ्यपरक व वैज्ञानिक दृष्टिकोण', 'हमारी हर रणनीति ज़मीनी आंकड़ों, सांख्यिकीय प्रमाणों और मतदाता फीडबैक पर आधारित होती है—अनुमान पर कभी नहीं।'],
    ['पूर्ण गोपनीयता', 'सभी प्रत्याशी डेटा, सर्वेक्षण रिपोर्ट और वॉर रूम संवाद सख्त द्विपक्षीय NDA और एन्क्रिप्शन द्वारा सुरक्षित हैं।'],
    ['परिणामों की जवाबदेही', 'हमारी एक केंद्रीय टीम प्रारंभिक सर्वेक्षण से लेकर मतगणना दिवस तक अंत-से-अंत जिम्मेदारी लेती है।']
  ] : [
    ['Integrity & Compliance', 'We operate strictly within the law, Election Commission of India (ECI) guidelines, and the Model Code of Conduct.'],
    ['Empirical Truth', 'We base every strategy on rigorous ground data, statistical evidence, and voter telemetry—never guesswork or flattery.'],
    ['Absolute Confidentiality', 'All candidate data, survey matrices, and war room communication are protected by strict bilateral NDAs and encryption.'],
    ['Accountability for Results', 'One centralized team takes end-to-end responsibility from initial survey to counting-day outcome.']
  ];
  const values = rawValues.length > 0 ? rawValues : defaultValues;

  return (
    <>
      <Seo page="about" title={isHi ? "हमारे बारे में | MatShakti चुनावी रणनीति व वॉर रूम" : "About MatShakti | Campaign Management & Psephology Advisory"} />

      {/* Page Hero */}
      <PageHero 
        badge={isHi ? "MATSHAKTI के बारे में" : "ABOUT MATSHAKTI"}
        title={isHi ? "सटीक विज्ञान और ज़मीनी रणनीति से चुनावी विजय का निर्माण" : "Engineering Electoral Victory with Precision Science"} 
        text={about?.intro || (isHi ? "MatShakti एक पूर्ण-सेवा चुनावी अभियान प्रबंधन फर्म है। हम गहन सामाजिक शोध, जनसांख्यिकी विश्लेषण और अनुशासित ज़मीनी लामबंदी को एक एकीकृत राजनीतिक तंत्र में जोड़ते हैं।" : "MatShakti is a full-service election campaign management firm. We combine deep sociological research, demographic analysis, and relentless ground mobilization into one unified political engine.")} 
        crumbs={[[isHi ? 'हमारे बारे में' : 'About Us']]} 
      />

      {/* Quick Credentials Strip */}
      <PageStatsStrip stats={[
        { value: '180+', label: isHi ? 'संचालित चुनावी अभियान' : 'Campaigns Steered' },
        { value: '45M+', label: isHi ? 'सर्वेक्षित कुल मतदाता' : 'Voters Surveyed' },
        { value: '94.8%', label: isHi ? 'सीट विजय सटीकता' : 'Seat Accuracy' },
        { value: '14+', label: isHi ? 'सक्रिय राज्य' : 'States Active' },
      ]} />

      {/* Our Mission & The Science Section */}
      <Section className="bg-white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          
          <div className="lg:col-span-7">
            <Reveal>
              <span className="rounded-full bg-orange/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange">
                {isHi ? "हमारा मूल सिद्धांत" : "OUR CORE PHILOSOPHY"}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">
                {isHi ? "भारतीय राजनीति को अटकलों से सटीक वैज्ञानिक विश्लेषण की ओर ले जाना" : "Moving Indian Politics from Guesswork to Algorithmic Precision"}
              </h2>
              <p className="mt-4 text-muted text-base leading-relaxed">
                {isHi 
                  ? "दशकों से भारत में चुनावी अभियान सुनी-सुनाई बातों, बिचौलियों के बड़े दावों और अंतिम समय के बेतरतीब खर्चों पर चलते रहे हैं। MatShakti की स्थापना इस अनिश्चितता को दूर कर अनुशासित, डेटा-आधारित राजनीतिक रणनीति स्थापित करने के लिए हुई है।"
                  : "For decades, election campaigns in India were driven by anecdotal feedback, inflated claims by middlemen, and chaotic last-minute spending. MatShakti was founded to replace this uncertainty with disciplined, data-driven political science."}
              </p>
              <p className="mt-3 text-muted text-base leading-relaxed">
                {isHi 
                  ? "हमारा मानना है कि हर चुनाव सूक्ष्म बूथ स्तर पर जीता या हारा जाता है। वैज्ञानिक जनसांख्यिकी मैपिंग, जनमत विश्लेषण और ऊर्जावान कैडर प्रबंधन के संगम से हम प्रत्याशियों को अपना नैरेटिव स्थापित करने और निर्णायक जीत हासिल करने की शक्ति प्रदान करते हैं।"
                  : "We believe that every election is won or lost at the micro-booth level. By combining scientific demographic mapping, ethnographic sentiment tracking, and high-energy cadre management, we give candidates the power to control their narrative and win decisive mandates."}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-navy font-bold text-sm">
                    <ShieldCheck size={18} className="text-orange" />
                    <span>{isHi ? "निष्पक्ष एवं पारदर्शी सत्य" : "Non-Partisan Rigor"}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {isHi ? "हम नेतृत्व को ज़मीनी हकीकत का निष्पक्ष दर्पण दिखाते हैं, खोखली तारीफें कभी नहीं।" : "We deliver unfiltered ground reality to leadership, never pleasant falsehoods."}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-navy font-bold text-sm">
                    <Lock size={18} className="text-orange" />
                    <span>{isHi ? "सर्वोच्च स्तर की गोपनीयता" : "Vault-Grade Privacy"}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {isHi ? "स्वामित्व वाले सर्वेक्षण एल्गोरिदम और एन्क्रिप्टेड वॉर रूम चैनल एनडीए द्वारा पूरी तरह सुरक्षित।" : "Proprietary survey algorithms and encrypted war room channels protected by NDA."}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="rounded-3xl bg-gradient-to-br from-[#040e1f] via-[#071936] to-[#0c234a] p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-10 -mt-10 h-40 w-40 rounded-full bg-orange/20 blur-2xl pointer-events-none" />
                
                <h3 className="text-xl font-bold !text-white flex items-center gap-2">
                  <Award className="text-orange" size={22} />
                  <span>{isHi ? "MatShakti मानक" : "The MatShakti Standard"}</span>
                </h3>
                <p className="mt-2 text-xs text-slate-300">
                  {isHi ? "चार अटल नियम जो हमारे हर चुनावी वॉर रूम को संचालित करते हैं:" : "Four uncompromising rules that govern every war room we operate:"}
                </p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3 border-b border-white/10 pb-3">
                    <span className="font-heading text-sm font-extrabold text-orange">01</span>
                    <div>
                      <div className="text-sm font-bold text-white">{isHi ? "बूथ पर प्रत्यक्ष सत्य" : "Truth at the Booth"}</div>
                      <div className="text-xs text-slate-300">{isHi ? "हर रिपोर्ट जियो-टैग डेटा, ऑडियो ऑडिट और सत्यापित नमूनों से प्रमाणित होती है।" : "Every report is backed by geo-tagged data, audio audits, and verified voter samples."}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-white/10 pb-3">
                    <span className="font-heading text-sm font-extrabold text-orange">02</span>
                    <div>
                      <div className="text-sm font-bold text-white">{isHi ? "त्वरित प्रत्युत्तर गति" : "Speed of Counter-Attack"}</div>
                      <div className="text-xs text-slate-300">{isHi ? "विपक्षी भ्रामक प्रचार और दुष्प्रचार का जवाब 45 मिनट के भीतर तैयार और प्रसारित।" : "Opposition narratives and malicious disinformation are countered in under 45 minutes."}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-white/10 pb-3">
                    <span className="font-heading text-sm font-extrabold text-orange">03</span>
                    <div>
                      <div className="text-sm font-bold text-white">{isHi ? "अंतिम मील का मोबिलाइज़ेशन" : "Last-Mile Mobilization"}</div>
                      <div className="text-xs text-slate-300">{isHi ? "रणनीति केवल उतनी ही प्रभावी होती है जितना वह सुबह 7 से शाम 6 बजे तक वोट डलवा सके।" : "A strategy is only as good as the voter turnout it generates between 7 AM and 5 PM."}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="font-heading text-sm font-extrabold text-orange">04</span>
                    <div>
                      <div className="text-sm font-bold text-white">{isHi ? "पूर्ण विधिक अनुपालन" : "Full Legal Compliance"}</div>
                      <div className="text-xs text-slate-300">{isHi ? "चुनाव आयोग के नियमों, व्यय सीमाओं और प्रचार आचार संहिता का 100% अनुपालन।" : "100% adherence to Election Commission rules, spending norms, and silence periods."}</div>
                    </div>
                  </div>
                </div>

              </div>
            </Reveal>
          </div>

        </div>
      </Section>

      {/* Vision, Mission & Operating Approach */}
      <Section className="bg-slate-50" title={isHi ? "हमारे मार्गदर्शक स्तंभ" : "Our Guiding Pillars"} sub={isHi ? "रणनीतिक आधार जो हमारे हर चुनावी ब्लूप्रिंट को आकार देता है।" : "The strategic foundation that shapes every campaign blueprint we engineer."}>
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal delay={0}>
            <div className="card h-full flex flex-col justify-between border-slate-200/90 shadow-sm transition hover:-translate-y-1 hover:border-orange hover:shadow-lg">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
                  <Eye size={24} />
                </span>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{isHi ? "रणनीतिक लक्ष्य" : "STRATEGIC GOAL"}</span>
                <h3 className="mt-1 text-xl font-bold text-navy">{isHi ? "हमारा विजन (Vision)" : "Our Vision"}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {about?.vision || (isHi ? "भारत की सबसे विश्वसनीय और प्रभावशाली राजनीतिक सलाहकार संस्था बनना, जो चुनावी लोकतंत्र को पारदर्शी, तथ्य-आधारित और जन-केंद्रित बनाए।" : "To be India's most trusted and formidable political advisory, transforming electoral democracy into a transparent, evidence-based, and people-centric exercise.")}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-orange flex items-center gap-1">
                <span>{isHi ? "लोकतांत्रिक उत्कृष्टता" : "Democratic Excellence"}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card h-full flex flex-col justify-between border-slate-200/90 shadow-sm transition hover:-translate-y-1 hover:border-orange hover:shadow-lg">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
                  <Target size={24} />
                </span>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{isHi ? "उद्देश्य" : "PURPOSE"}</span>
                <h3 className="mt-1 text-xl font-bold text-navy">{isHi ? "हमारा मिशन (Mission)" : "Our Mission"}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {about?.mission || (isHi ? "दूरदर्शी राजनीतिक नेतृत्व को उत्कृष्ट शोध, ज़मीनी कैडर और प्रभावी जनसंवाद से सशक्त बनाना ताकि उनका जनसमर्थन जीत में बदल सके।" : "To empower visionary political leaders with elite research, battle-tested ground operations, and high-frequency communication so their public mandate is realized.")}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-orange flex items-center gap-1">
                <span>{isHi ? "निर्णायक परिणाम" : "Decisive Outcomes"}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="card h-full flex flex-col justify-between border-slate-200/90 shadow-sm transition hover:-translate-y-1 hover:border-orange hover:shadow-lg">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
                  <Handshake size={24} />
                </span>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{isHi ? "कार्यपद्धति" : "METHODOLOGY"}</span>
                <h3 className="mt-1 text-xl font-bold text-navy">{isHi ? "हमारी कार्यप्रणाली" : "Our Approach"}</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {about?.approach || (isHi ? "हम पहले सुनते हैं, ज़मीनी सर्वेक्षणों से हर पहलू का विश्लेषण करते हैं, प्रामाणिक विमर्श तैयार करते हैं और सैन्य अनुशासन के साथ क्रियान्वयन करते हैं।" : "We listen first, quantify every variable through ground surveys, architect an authentic candidate narrative, and execute with synchronized military-grade discipline.")}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-orange flex items-center gap-1">
                <span>{isHi ? "360° क्रियान्वयन" : "360° Execution"}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 5 Specialized War Room Divisions */}
      <Section title={isHi ? "हमारे 5 विशेष वॉर रूम विभाग" : "Our 5 War Room Divisions"} sub={isHi ? "एक ही छत के नीचे समन्वय से काम करने वाला बहु-विषयक विशेषज्ञ कार्यबल।" : "A multi-disciplinary task force working in seamless coordination under one roof."} className="bg-white">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {divisions.map(({ num, title, desc, icon: I }, idx) => (
            <Reveal key={num} delay={idx * 0.06}>
              <div className="rounded-2xl border border-slate-200 p-6 transition hover:border-orange hover:shadow-md bg-white h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-heading text-xl font-extrabold text-orange">{num}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-50 text-navy">
                      <I size={20} />
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-navy">{title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{desc}</p>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <CheckCircle2 size={14} /> {isHi ? "पूर्ण परिचालन तत्परता" : "Full Operational Readiness"}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Our Election Services Section */}
      <Section
        id="about-services"
        className="bg-slate-50"
        title={isHi ? "हमारी संपूर्ण चुनावी सेवाएं" : "Our Full-Spectrum Election Services"}
        sub={
          isHi
            ? "लोकसभा व विधानसभा से लेकर ग्राम पंचायत (सरपंच, प्रधान, बीडीसी व जिला पंचायत) चुनावों तक — शोध, डिजिटल व ज़मीनी जीत की पूरी तैयारी।"
            : "From Lok Sabha & Vidhan Sabha to Gram Panchayat, Sarpanch, BDC, and Village-level local body elections — end-to-end research, digital, and ground execution."
        }
      >
        {services.loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-72" />)}
          </div>
        ) : serviceList.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {serviceList.map((s) => (
                <Reveal key={s._id}>
                  <ServiceCard s={s} />
                </Reveal>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link to="/services" className="btn btn-primary px-7 py-3.5 shadow-lg shadow-orange/20">
                <span>{isHi ? "सभी सेवाएं विस्तार से देखें" : "Explore All Services in Detail"}</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-10">
            <Link to="/services" className="btn btn-primary">
              <span>{isHi ? "हमारी सेवाएं देखें" : "Explore Services"}</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </Section>

      {/* Core Values Section */}
      <Section title={isHi ? "हमारे अटल बुनियादी मूल्य" : "Our Non-Negotiable Core Values"} sub={isHi ? "नैतिक आधारशिला जो भारतीय राजनीति में हमारी प्रतिष्ठा को परिभाषित करती है।" : "The ethical bedrock that defines our reputation across Indian politics."} className="bg-white">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([h, p], i) => (
            <Reveal key={h} delay={i * 0.06}>
              <div className="card h-full flex flex-col justify-between border-slate-200/90 shadow-sm transition hover:border-orange">
                <div>
                  <span className="mb-3 block font-heading text-xs font-extrabold text-orange uppercase tracking-wider">
                    {isHi ? `सिद्धांत 0${i + 1}` : `PRINCIPLE 0${i + 1}`}
                  </span>
                  <h3 className="text-lg font-bold text-navy">{h}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{p}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-slate-400">
                  {isHi ? "सत्यापित प्रोटोकॉल" : "VERIFIED PROTOCOL"}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Leadership Section */}
      <Section title={isHi ? "रणनीतिक नेतृत्व व सलाहकार मंडल" : "Strategic Leadership & Advisory"} sub={isHi ? "अनुभवी अभियान विशेषज्ञों, चुनाव विश्लेषकों और रणनीतिज्ञों द्वारा संचालित।" : "Steered by accomplished campaign veterans, psephologists, and technology strategists."} className="bg-slate-50">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.loading ? (
            Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-64" />)
          ) : leaders.length > 0 ? (
            leaders.map((m) => (
              <div key={m._id} className="card flex flex-col justify-between border-slate-200/90 shadow-sm transition hover:border-orange hover:shadow-md">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    {m.photo && !brokenPhotos[m._id || m.name] ? (
                      <img
                        src={assetUrl(m.photo)}
                        alt={m.name}
                        loading="lazy"
                        onError={() => setBrokenPhotos((prev) => ({ ...prev, [m._id || m.name]: true }))}
                        className="h-16 w-16 rounded-2xl object-cover shadow-sm"
                      />
                    ) : (
                      <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy to-[#18396d] text-xl font-extrabold text-white shadow-sm">
                        {m.name[0]}
                      </div>
                    )}
                    <div>
                      <h3 className="text-base font-bold text-navy">{m.name}</h3>
                      <p className="text-xs font-bold text-orange">{m.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{m.bio}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{isHi ? "अनुभवी विशेषज्ञ" : "Field Verified Veteran"}</span>
                  <span className="text-emerald-600 font-bold">{isHi ? "सक्रिय कमान" : "Active Command"}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <p className="text-sm text-slate-500">{isHi ? "नेतृत्व प्रोफ़ाइल प्रकाशित होने पर यहां दिखाई देंगी।" : "Leadership profiles will appear here."}</p>
            </div>
          )}
        </div>
      </Section>

      {/* Call to Action */}
      <Section className="py-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#040e1f] via-navy to-[#0f2d5c] p-8 md:p-12 text-white shadow-xl">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-orange/20 blur-3xl pointer-events-none" />
          
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="rounded-full bg-orange/20 px-3 py-1 text-xs font-semibold text-orange border border-orange/30">
                {isHi ? "गोपनीय चुनावी रणनीति ऑडिट" : "CONFIDENTIAL STRATEGY AUDIT"}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold !text-white md:text-4xl">
                {isHi ? "क्या आप अपने निर्वाचन क्षेत्र का आकलन करने के लिए तैयार हैं?" : "Ready to Assess Your Constituency?"}
              </h2>
              <p className="mt-2 text-slate-300 text-sm md:text-base leading-relaxed">
                {isHi 
                  ? "गोपनीय परामर्श के लिए सीधे हमारे वरिष्ठ रणनीतिकारों से संपर्क करें। हम आपके क्षेत्र के चुनावी इतिहास का विश्लेषण कर व्यावहारिक रणनीतिक योजना प्रदान करेंगे।"
                  : "Connect directly with our senior partners for an initial, non-disclosure-protected consultation. We will analyze your seat's voting history and provide actionable strategic paths."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/book-consultation" className="btn btn-primary shadow-lg shadow-orange/30 px-6 py-3.5">
                {isHi ? "गोपनीय परामर्श बुक करें" : "Book Closed-Door Briefing"}
              </Link>
              <a href={`tel:${site?.phone || '+91 98765 43210'}`} className="btn btn-outline px-5 py-3.5 flex items-center gap-2">
                <PhoneCall size={16} /> {isHi ? "कॉल करें" : "Call"} {site?.phone || '+91 98765 43210'}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
