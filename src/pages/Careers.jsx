import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { 
  Briefcase, MapPin, X, CheckCircle2, Award, Zap, 
  BarChart3, Users, Flame, Send, ArrowRight, ShieldCheck, FileText, Sparkles 
} from 'lucide-react';
import { PageHero, PageStatsStrip, Section, Seo, Skeleton, Field } from '../components/common/ui';
import Honeypot from '../components/forms/Honeypot';
import { rules } from '../components/forms/rules';
import { useToast } from '../context/ToastContext';
import { useLang } from '../utils/i18n';
import useFetch from '../hooks/useFetch';
import api, { errMsg } from '../services/api';

const ALLOWED_MIME = [
  'application/pdf', 
  'application/msword', 
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];

const jobTranslations = {
  'Political Communications & Speechwriter Intern': {
    title: 'राजनीतिक जनसंचार एवं भाषण लेखक प्रशिक्षु (Intern)',
    department: 'राजनीतिक संचार',
    type: 'इंटर्नशिप',
    location: 'नई दिल्ली (केंद्रीय रणनीति डेस्क)'
  },
  'Panna Pramukh Zonal Coordinator': {
    title: 'पन्ना प्रमुख जोनल समन्वयक',
    department: 'ज़मीनी कैडर संचालन',
    type: 'अनुबंध (Contract)',
    location: 'पश्चिमी / उत्तरी भारत चुनावी क्षेत्र'
  },
  'Digital Narrative & Viral Video Producer': {
    title: 'डिजिटल नैरेटिव व वायरल वीडियो निर्माता',
    department: 'डिजिटल मीडिया',
    type: 'पूर्णकालिक (Full-time)',
    location: 'नई दिल्ली / हाइब्रिड'
  },
  'Ground Research & Survey Associate': {
    title: 'ज़मीनी शोध व जनमत सर्वेक्षण सहयोगी',
    department: 'शोध एवं सर्वेक्षण',
    type: 'अनुबंध (Contract)',
    location: 'विभिन्न राज्य (फ़ील्ड तैनाती)'
  },
  'Political Data Analyst & Psephologist': {
    title: 'राजनीतिक डेटा विश्लेषक व चुनाव विश्लेषक',
    department: 'डेटा साइंस व पोलिंग',
    type: 'पूर्णकालिक (Full-time)',
    location: 'नई दिल्ली (केंद्रीय रणनीति डेस्क)'
  },
  'Campaign Manager / War Room Lead': {
    title: 'अभियान प्रबंधक / वॉर रूम प्रमुख',
    department: 'वॉर रूम प्रबंधन',
    type: 'पूर्णकालिक (Full-time)',
    location: 'राज्य चुनावी वॉर रूम / क्षेत्रीय'
  }
};

function ApplyModal({ job, onClose }) {
  const toast = useToast();
  const { lang } = useLang();
  const isHi = lang === 'hi';
  const [submittedName, setSubmittedName] = useState('');
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const resumeFile = watch('resume');

  const jobInfo = isHi && jobTranslations[job.title] ? jobTranslations[job.title] : {};
  const jobTitle = jobInfo.title || job.title;
  const jobDept = jobInfo.department || job.department || (isHi ? 'वॉर रूम भर्ती' : 'War Room Opening');
  const jobType = jobInfo.type || job.type;
  const jobLoc = jobInfo.location || job.location;

  const submit = async (d) => {
    const fd = new FormData();
    ['name', 'email', 'phone', 'coverNote', 'website'].forEach((k) => fd.append(k, d[k] || ''));
    if (job._id) fd.append('job', job._id);
    if (d.resume?.[0]) fd.append('resume', d.resume[0]);

    try { 
      await api.post('/applications', fd); 
      setSubmittedName(d.name || '');
      toast.success(
        isHi ? 'आपका आवेदन वॉर रूम में दर्ज हो गया है! हमारी भर्ती टीम जल्द आपसे संपर्क करेगी।' : 'Your application has been submitted to the war room! Our recruitment lead will connect soon.',
        { title: isHi ? 'आवेदन सफलतापूर्वक जमा!' : 'Application Submitted' }
      ); 
    }
    catch (e) { 
      toast.error(errMsg(e)); 
    }
  };

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`Apply for ${jobTitle}`}>
      <div className="relative w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-ink shadow-2xl animate-fade-in my-8">
        <button 
          type="button" 
          onClick={onClose} 
          className="absolute right-5 top-5 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy transition-colors" 
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-3 py-1 text-xs font-semibold text-orange">
            <Zap size={12} /> {jobDept}
          </span>
          <h2 className="mt-2 text-2xl font-bold font-heading text-navy">
            {isHi ? "पद के लिए आवेदन करें" : "Apply for Position"}
          </h2>
          <p className="text-sm font-semibold text-slate-700 mt-1">{jobTitle}</p>
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Briefcase size={12} className="text-orange" />{jobType}</span>
            <span className="flex items-center gap-1"><MapPin size={12} className="text-orange" />{jobLoc}</span>
          </div>
        </div>

        {submittedName ? (
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50/40 p-6 sm:p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/25">
              <CheckCircle2 size={30} />
            </div>
            <h3 className="mt-4 text-xl font-bold font-heading text-navy">
              {isHi ? 'आपका आवेदन सफलतापूर्वक जमा हो गया!' : 'Application Submitted Successfully!'}
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {isHi
                ? `धन्यवाद ${submittedName}, "${jobTitle}" पद के लिए आपका आवेदन और रिज्यूमे वॉर रूम भर्ती डेस्क पर प्राप्त हो गया है।`
                : `Thank you ${submittedName}. Your application and resume for "${jobTitle}" have been saved with our war room recruitment desk.`}
            </p>
            <div className="mt-6">
              <button type="button" onClick={onClose} className="btn btn-primary px-8">
                {isHi ? 'ठीक है, बंद करें' : 'Done'}
              </button>
            </div>
          </div>
        ) : (
        <form onSubmit={handleSubmit(submit)} noValidate className="space-y-4">
          <Honeypot register={register} />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label={isHi ? "पूरा नाम *" : "Full Name *"} error={errors.name?.message}>
              <input 
                placeholder={isHi ? "उदा. राहुल शर्मा" : "e.g. Rahul Sharma"} 
                className="input" 
                {...register('name', rules.name)} 
              />
            </Field>

            <Field label={isHi ? "फ़ोन नंबर *" : "Phone Number *"} error={errors.phone?.message}>
              <input 
                placeholder="+91 98765 43210" 
                className="input" 
                {...register('phone', rules.phone)} 
              />
            </Field>
          </div>

          <Field label={isHi ? "ईमेल पता *" : "Email Address *"} error={errors.email?.message}>
            <input 
              type="email" 
              placeholder="rahul@example.com" 
              className="input" 
              {...register('email', rules.email)} 
            />
          </Field>

          <Field label={isHi ? "पोर्टफोलियो / लिंक्डइन / गिटहब लिंक (वैकल्पिक)" : "Portfolio / LinkedIn / GitHub Profile (Optional)"}>
            <input 
              type="url" 
              placeholder="https://linkedin.com/in/username" 
              className="input" 
              {...register('website')} 
            />
          </Field>

          <Field label={isHi ? "MatShakti क्यों? संक्षिप्त परिचय व चुनावी अनुभव" : "Why MatShakti? Brief Cover Note"}>
            <textarea 
              rows={3} 
              placeholder={isHi ? "चुनावी अभियान, जनमत शोध या ज़मीनी संगठन में अपने अनुभव के बारे में बताएं..." : "Tell us about your experience in election campaigns, policy research, or grassroots organizing..."} 
              className="input resize-none" 
              {...register('coverNote')} 
            />
          </Field>

          <Field label={isHi ? "रिज्यूमे / सीवी संलग्न करें (PDF या Word, अधिकतम 5 MB) *" : "Attach Resume (PDF or Word, max 5 MB) *"} error={errors.resume?.message}>
            <div className="relative rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 text-center hover:border-orange transition-colors">
              <input 
                type="file" 
                accept=".pdf,.doc,.docx" 
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" 
                {...register('resume', { 
                  validate: (f) => !f?.[0] ? (isHi ? 'कृपया अपना रिज्यूमे संलग्न करें' : 'Attach your resume') : !ALLOWED_MIME.includes(f[0].type) ? (isHi ? 'केवल PDF या Word फाइल (.pdf, .doc, .docx) स्वीकार्य है' : 'Only PDF or Word files (.pdf, .doc, .docx)') : f[0].size > 5242880 ? (isHi ? 'फ़ाइल का आकार 5 MB से कम होना चाहिए' : 'File size must be under 5 MB') : true 
                })} 
              />
              <div className="flex flex-col items-center justify-center gap-1.5 pointer-events-none">
                <FileText className="text-orange" size={24} />
                {resumeFile?.[0]?.name ? (
                  <span className="text-xs font-semibold text-emerald-600 truncate max-w-xs">
                    {isHi ? "चयनित:" : "Selected:"} {resumeFile[0].name}
                  </span>
                ) : (
                  <>
                    <p className="text-xs font-medium text-slate-700">
                      {isHi ? "रिज्यूमे फ़ाइल यहाँ क्लिक करें या ड्रैग करें" : "Click or drag resume file here"}
                    </p>
                    <span className="text-[11px] text-slate-400">PDF, DOC, DOCX up to 5MB</span>
                  </>
                )}
              </div>
            </div>
          </Field>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button 
              type="button" 
              onClick={onClose} 
              className="btn btn-ghost"
            >
              {isHi ? "रद्द करें" : "Cancel"}
            </button>
            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={isSubmitting}
            >
              <Send size={15} />
              {isSubmitting ? (isHi ? 'आवेदन भेजा जा रहा है…' : 'Submitting…') : (isHi ? 'आवेदन जमा करें' : 'Submit Application')}
            </button>
          </div>
        </form>
        )}
      </div>
    </div>
  );
}

export default function Careers() {
  const { lang } = useLang();
  const isHi = lang === 'hi';
  const { data, loading } = useFetch('/jobs?limit=50');
  const [selectedJob, setSelectedJob] = useState(null);
  const [activeDept, setActiveDept] = useState('All');
  const [activeType, setActiveType] = useState('All');

  // Real API jobs only
  const jobsList = useMemo(() => {
    return data?.items || [];
  }, [data]);

  const departments = useMemo(() => {
    const set = new Set(jobsList.map(j => j.department).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [jobsList]);

  const jobTypes = useMemo(() => {
    const set = new Set(jobsList.map(j => j.type).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [jobsList]);

  const filteredJobs = useMemo(() => {
    return jobsList.filter(job => {
      const matchDept = activeDept === 'All' || job.department === activeDept;
      const matchType = activeType === 'All' || job.type === activeType;
      return matchDept && matchType;
    });
  }, [jobsList, activeDept, activeType]);

  const culturePillars = [
    {
      icon: Flame,
      title: isHi ? 'उच्च-प्रभाव का क्षेत्र' : 'High-Stakes Arena',
      desc: isHi 
        ? 'राज्य और राष्ट्रीय राजनीति के इतिहास को आकार दें। सीधे सक्रिय चुनावों पर काम करें जहां आपकी रणनीति लाखों मतदाताओं को प्रभावित करती है।'
        : 'Shape state and national political history. Work directly on live elections where your strategy moves millions of voters.'
    },
    {
      icon: BarChart3,
      title: isHi ? 'ज़मीन और बिग डेटा का संगम' : 'Ground Meets Big Data',
      desc: isHi 
        ? 'हम बूथ-स्तरीय ज़मीनी सर्वेक्षण अभियानों को जीआईएस मतदाता विश्लेषण और सटीक जनमत मॉडल के साथ जोड़ते हैं।'
        : 'We combine booth-level field survey operations with GIS voter analytics and predictive machine learning models.'
    },
    {
      icon: Users,
      title: isHi ? 'मेरिट-आधारित वॉर रूम' : 'Meritocratic War Rooms',
      desc: isHi 
        ? 'कोई लालफीताशाही नहीं। श्रेष्ठ विचारों की जीत होती है। अनुभवी चुनाव विश्लेषकों, पूर्व अधिकारियों और युवा तकनीकी विशेषज्ञों के साथ काम करें।'
        : 'No bureaucracy. Fresh ideas win. Work alongside former civil servants, seasoned psephologists, and young technologists.'
    },
    {
      icon: Award,
      title: isHi ? 'अभियान-चक्र पुरस्कार व प्रोत्साहन' : 'Campaign-Cycle Bonuses',
      desc: isHi 
        ? 'प्रतिस्पर्धी वेतन, पूर्ण फील्ड यात्रा व्यवस्था, शीर्ष नेतृत्व से सीधा संपर्क और जीत से जुड़े प्रदर्शन प्रोत्साहन।'
        : 'Competitive compensation, complete field travel logistics, leadership exposure, and victory-linked performance rewards.'
    }
  ];

  return (
    <>
      <Seo 
        page="careers" 
        title={isHi ? "करियर व वॉर रूम भर्ती | MatShakti" : "Careers & War Room Openings | MatShakti"}
        description={isHi ? "भारत की प्रमुख चुनावी रणनीति सलाहकार फर्म से जुड़ें। चुनाव प्रबंधन, चुनाव विश्लेषण, फील्ड रिसर्च और डिजिटल नैरेटिव में उपलब्ध पद देखें।" : "Join India's premier political consulting firm. Explore open roles in election campaign management, psephology, field research, and digital narrative creation."}
      />

      {/* Page Hero */}
      <PageHero 
        badge={isHi ? "वॉर रूम में शामिल हों" : "JOIN THE WAR ROOM"}
        title={isHi ? "भारतीय राजनीति के भविष्य को आकार दें" : "Careers & Campaign Openings at MatShakti"} 
        text={isHi ? "भारतीय लोकतंत्र की अग्रिम पंक्ति में काम करें। हम जीतने वाले चुनावी अभियानों के संचालन के लिए डेटा वैज्ञानिकों, अभियान प्रबंधकों, फील्ड शोधकर्ताओं और रणनीतिकारों को नियुक्त कर रहे हैं।" : "Be at the frontline of Indian democracy. We are hiring data scientists, campaign managers, field researchers, and creative strategists to run winning election campaigns."} 
        crumbs={[[isHi ? 'करियर' : 'Careers']]} 
      />

      {/* Experience & Trust Strip */}
      <PageStatsStrip stats={[
        { value: '6+', label: isHi ? 'सक्रिय वॉर रूम पद' : 'Active War Room Roles' },
        { value: '14+', label: isHi ? 'सक्रिय अभियान राज्य' : 'Active Campaign States' },
        { value: '100%', label: isHi ? 'योग्यता-आधारित संस्कृति' : 'Meritocratic Culture' },
        { value: 'शीर्ष-स्तरीय', label: isHi ? 'पारिश्रमिक व लाभ' : 'Compensation & Perks' },
      ]} />

      {/* Culture Section */}
      <Section className="bg-white">
        <div className="container-x">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-orange">
              {isHi ? "MATSHAKTI कार्य संस्कृति" : "THE MATSHAKTI CULTURE"}
            </span>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold font-heading text-navy">
              {isHi ? "जहां राजनीतिक समझ और डेटा विज्ञान का संगम होता है" : "Where Political Instincts Meet Data Science"}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {isHi 
                ? "चुनाव में दूसरा मौका नहीं मिलता। MatShakti में, प्रत्येक रणनीतिकार को ज़मीन पर परिकल्पनाओं का परीक्षण करने, मतदाता भावना मॉडल बनाने और हमारे राजनीतिक भागीदारों के लिए उच्च-प्रभाव परिणाम देने की स्वतंत्रता है।"
                : "In an election, there are no second chances. At MatShakti, every strategist is empowered to test hypotheses on the ground, build voter sentiment algorithms, and deliver high-impact results for our political partners."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {culturePillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={i} 
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-orange hover:shadow-md transition duration-300"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange font-bold mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-navy mb-2">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Open Positions Section */}
      <Section className="bg-slate-50 !py-14 border-t border-slate-200">
        <div className="container-x">
          {/* Header & Filter Controls */}
          <div className="max-w-2xl mx-auto text-center pb-6">
            <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-navy">
              {isHi ? `उपलब्ध वॉर रूम पद (${filteredJobs.length})` : `Open War Room Seats (${filteredJobs.length})`}
            </h2>
            <p className="text-xs text-muted mt-1">
              {isHi ? "अभियान विभाग या रोजगार प्रकार के आधार पर फ़िल्टर करें।" : "Filter by campaign division or employment contract type."}
            </p>

            {/* Job Type Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              <span className="text-xs font-medium text-slate-500 mr-1">
                {isHi ? "प्रकार:" : "Type:"}
              </span>
              {jobTypes.map(type => (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition shadow-sm ${
                    activeType === type
                      ? 'bg-orange text-white ring-2 ring-orange/30'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-orange hover:bg-orange/5'
                  }`}
                >
                  {isHi && type === 'All' ? 'सभी' : isHi && type === 'Full time' ? 'पूर्णकालिक' : isHi && type === 'Contract' ? 'अनुबंध' : isHi && type === 'Internship' ? 'इंटर्नशिप' : type}
                </button>
              ))}
            </div>
          </div>

          {/* Department Filter Pills */}
          <div className="mb-8 flex flex-wrap justify-center gap-2 pb-2">
            {departments.map(dept => (
              <button
                key={dept}
                onClick={() => setActiveDept(dept)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition shadow-sm ${
                  activeDept === dept
                    ? 'bg-navy text-white ring-2 ring-navy/30'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-navy hover:bg-slate-50'
                }`}
              >
                {isHi && dept === 'All' ? 'सभी विभाग' : dept} {dept === 'All' ? `(${jobsList.length})` : ''}
              </button>
            ))}
          </div>

          {/* Job List */}
          <div className="space-y-6">
            {loading ? (
              <div className="space-y-4">
                <Skeleton className="h-44 w-full rounded-2xl" />
                <Skeleton className="h-44 w-full rounded-2xl" />
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="card text-center py-12">
                <Briefcase className="mx-auto text-slate-400 mb-3" size={40} />
                <h3 className="text-lg font-bold text-navy">
                  {isHi ? "आपके फ़िल्टर से मेल खाता कोई पद नहीं मिला" : "No positions match your filter"}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {isHi ? "कृपया अन्य विभाग या रोजगार प्रकार चुनकर देखें।" : "Try selecting another department or employment type."}
                </p>
                <button 
                  onClick={() => { setActiveDept('All'); setActiveType('All'); }}
                  className="mt-4 btn btn-ghost"
                >
                  {isHi ? "फ़िल्टर रीसेट करें" : "Reset Filters"}
                </button>
              </div>
            ) : (
              filteredJobs.map((j) => {
                const jobInfo = isHi && jobTranslations[j.title] ? jobTranslations[j.title] : {};
                const displayTitle = jobInfo.title || j.title;
                const displayDept = jobInfo.department || j.department || (isHi ? 'वॉर रूम संचालन' : 'War Room Operations');
                const displayType = jobInfo.type || j.type;
                const displayLoc = jobInfo.location || j.location;

                return (
                  <article 
                    key={j._id} 
                    className="card hover:border-orange hover:shadow-md transition duration-300 p-6 sm:p-8"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                      <div className="space-y-3 flex-1">
                        {/* Meta badges */}
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded-md bg-orange/10 px-2.5 py-1 text-xs font-bold text-orange">
                            {displayDept}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                            <Briefcase size={12} className="text-orange" /> {displayType}
                          </span>
                          {displayLoc && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                              <MapPin size={12} className="text-orange" /> {displayLoc}
                            </span>
                          )}
                          {j.experience && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2.5 py-1 text-xs text-slate-500 border border-slate-200">
                              {isHi ? "अनुभव:" : "Exp:"} {j.experience}
                            </span>
                          )}
                        </div>

                        {/* Job Title */}
                        <h3 className="text-xl sm:text-2xl font-bold font-heading text-navy">
                          {displayTitle}
                        </h3>

                        {/* Description */}
                        <p className="text-sm leading-relaxed text-slate-600">
                          {j.description}
                        </p>

                        {/* Key Requirements */}
                        {j.requirements?.length > 0 && (
                          <div className="pt-2">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                              {isHi ? "मुख्य मानदंड व जिम्मेदारियां:" : "Key Criteria & Expectations:"}
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {j.requirements.map((r, idx) => (
                                <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                                  <CheckCircle2 size={14} className="text-orange mt-0.5 shrink-0" />
                                  <span>{r}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Perks */}
                        {j.perks?.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 pt-2">
                            <span className="text-xs font-semibold text-slate-500">
                              {isHi ? "लाभ:" : "Benefits:"}
                            </span>
                            {j.perks.map((p, idx) => (
                              <span key={idx} className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                                ✓ {p}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Action button */}
                      <div className="lg:self-center shrink-0 pt-2 lg:pt-0">
                        <button 
                          onClick={() => setSelectedJob(j)}
                          className="btn btn-primary w-full lg:w-auto"
                        >
                          {isHi ? "आवेदन करें" : "Apply for Role"} <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {/* Spontaneous Application Banner */}
          <div className="mt-14 rounded-2xl bg-navy p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/20 px-3 py-1 text-xs font-bold text-orange">
                <ShieldCheck size={14} /> {isHi ? "MATSHAKTI प्रतिभा रोस्टर" : "MATSHAKTI TALENT ROSTER"}
              </span>
              <h3 className="mt-3 text-2xl font-bold font-heading text-white sm:text-3xl">
                {isHi ? "क्या आपकी विशेषज्ञता के अनुसार कोई पद नहीं दिख रहा?" : "Don't see your specific expertise listed?"}
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {isHi 
                  ? "सक्रिय विधानसभा और लोकसभा चुनाव चक्रों के दौरान हमारे वॉर रूम तेजी से विस्तार करते हैं। हमारे स्टैंडबाय विशेषज्ञ रोस्टर में शामिल होने के लिए अपना सीवी और फील्ड पोर्टफोलियो भेजें।"
                  : "During high-intensity assembly and parliamentary election cycles, our war rooms scale rapidly across India. Send us your CV and field portfolio to join our standby specialist roster."}
              </p>
            </div>

            <div className="shrink-0 w-full md:w-auto">
              <a 
                href="mailto:careers@matshakti.in?subject=Spontaneous%20Application%20-%20MatShakti%20War%20Room"
                className="btn btn-primary w-full sm:w-auto text-center"
              >
                {isHi ? "सीवी भेजें: careers@matshakti.in" : "Email CV: careers@matshakti.in"}
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Modal for Application */}
      {selectedJob && <ApplyModal job={selectedJob} onClose={() => setSelectedJob(null)} />}
    </>
  );
}
