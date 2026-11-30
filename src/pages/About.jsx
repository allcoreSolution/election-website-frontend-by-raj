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
import { PageHero, PageStatsStrip, Section, Seo, Reveal } from '../components/common/ui';
import { useSettings } from '../context/SettingsContext';
import { useLang } from '../utils/i18n';
import useFetch from '../hooks/useFetch';
import { assetUrl } from '../services/api';

const fallbackLeaders = [
  {
    _id: 'l-1',
    name: 'Strategic Advisory Board',
    role: 'Psephology & Ground Command',
    bio: 'Former senior campaign directors with 20+ years of experience steering over 80 Parliamentary and Assembly campaigns across Hindi heartland and Western India.'
  },
  {
    _id: 'l-2',
    name: 'Data Science & Geospatial Lab',
    role: 'Caste Matrix & GIS Analytics',
    bio: 'PhD and IIT-trained data architects specializing in booth-level demographic regression, swing modeling, and voter churn algorithms.'
  },
  {
    _id: 'l-3',
    name: 'Digital War Room Directors',
    role: 'Narrative & Perception Warfare',
    bio: 'Pioneers in hyper-localized vernacular content, meme-based micro-narratives, and real-time social crisis management for state leadership.'
  }
];

const divisions = [
  {
    num: '01',
    title: 'Psephology & Ground Intelligence',
    desc: 'Constituency-wide baseline surveys, booth-level caste equations, swing voter tracking, and daily sentiment pulse polling.',
    icon: BarChart3
  },
  {
    num: '02',
    title: 'Ground Cadre & Panna Pramukh Network',
    desc: 'Deploying battle-hardened field managers to train, verify, and mobilize booth-level worker networks with GPS check-ins.',
    icon: Users
  },
  {
    num: '03',
    title: 'Digital War Room & Narrative Warfare',
    desc: 'Regional short-form video production, targeted WhatsApp communities, influencer networks, and anti-incumbency counter-narratives.',
    icon: Zap
  },
  {
    num: '04',
    title: 'Candidate Branding & Oratory',
    desc: 'Public persona crafting, constituency-specific speechwriting, townhall debate preparation, and high-impact media relations.',
    icon: Sparkles
  },
  {
    num: '05',
    title: 'Polling Day GOTV War Room',
    desc: 'Hour-by-hour turnout synchronization, voter slip delivery tracking, and emergency booth defense until the final ballot is cast.',
    icon: Compass
  }
];

export default function About() {
  const { about, site } = useSettings();
  const { t } = useLang();
  const team = useFetch('/team?limit=50');
  const leaders = team.data?.items?.filter((m) => m.leadership) || [];
  const displayLeaders = leaders.length > 0 ? leaders : fallbackLeaders;

  const rawValues = (about.values || '').split('\n').map((l) => l.split('|')).filter((x) => x[0]);
  const values = rawValues.length > 0 ? rawValues : [
    ['Integrity & Compliance', 'We operate strictly within the law, Election Commission of India (ECI) guidelines, and the Model Code of Conduct.'],
    ['Empirical Truth', 'We base every strategy on rigorous ground data, statistical evidence, and voter telemetry—never guesswork or flattery.'],
    ['Absolute Confidentiality', 'All candidate data, survey matrices, and war room communication are protected by strict bilateral NDAs and encryption.'],
    ['Accountability for Results', 'One centralized team takes end-to-end responsibility from initial survey to counting-day outcome.']
  ];

  return (
    <>
      <Seo page="about" title="About Janmat360 | India's Premier Campaign Management Consultancy" />

      {/* Page Hero */}
      <PageHero 
        badge="ABOUT JANMAT360"
        title="Engineering Electoral Victory with Precision Science" 
        text={about.intro || "Janmat360 is India's leading full-service election campaign management firm. We combine deep sociological research, demographic big data, and relentless ground mobilization into one unified political engine."} 
        crumbs={[['About Us']]} 
      />

      {/* Quick Credentials Strip */}
      <PageStatsStrip stats={[
        { value: '180+', label: 'Campaigns Steered' },
        { value: '45M+', label: 'Voters Surveyed' },
        { value: '94.8%', label: 'Seat Accuracy' },
        { value: '14+', label: 'States Active' },
      ]} />

      {/* Our Mission & The Science Section */}
      <Section className="bg-white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          
          <div className="lg:col-span-7">
            <Reveal>
              <span className="rounded-full bg-orange/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange">
                OUR CORE PHILOSOPHY
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy md:text-4xl">
                Moving Indian Politics from Guesswork to Algorithmic Precision
              </h2>
              <p className="mt-4 text-muted text-base leading-relaxed">
                For decades, election campaigns in India were driven by anecdotal feedback, inflated claims by middlemen, and chaotic last-minute spending. Janmat360 was founded to replace this uncertainty with disciplined, data-driven political science.
              </p>
              <p className="mt-3 text-muted text-base leading-relaxed">
                We believe that every election is won or lost at the micro-booth level. By combining scientific demographic mapping, ethnographic sentiment tracking, and high-energy cadre management, we give candidates the power to control their narrative and win decisive mandates.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-navy font-bold text-sm">
                    <ShieldCheck size={18} className="text-orange" />
                    <span>Non-Partisan Rigor</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">We deliver unfiltered ground reality to leadership, never pleasant falsehoods.</p>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-navy font-bold text-sm">
                    <Lock size={18} className="text-orange" />
                    <span>Vault-Grade Privacy</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">Proprietary survey algorithms and encrypted war room channels protected by NDA.</p>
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
                  <span>The Janmat360 Standard</span>
                </h3>
                <p className="mt-2 text-xs text-slate-300">
                  Four uncompromising rules that govern every war room we operate:
                </p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3 border-b border-white/10 pb-3">
                    <span className="font-heading text-sm font-extrabold text-orange">01</span>
                    <div>
                      <div className="text-sm font-bold text-white">Truth at the Booth</div>
                      <div className="text-xs text-slate-300">Every report is backed by geo-tagged data, audio audits, and verified voter samples.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-white/10 pb-3">
                    <span className="font-heading text-sm font-extrabold text-orange">02</span>
                    <div>
                      <div className="text-sm font-bold text-white">Speed of Counter-Attack</div>
                      <div className="text-xs text-slate-300">Opposition narratives and malicious disinformation are countered in under 45 minutes.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-white/10 pb-3">
                    <span className="font-heading text-sm font-extrabold text-orange">03</span>
                    <div>
                      <div className="text-sm font-bold text-white">Last-Mile Mobilization</div>
                      <div className="text-xs text-slate-300">A strategy is only as good as the voter turnout it generates between 7 AM and 5 PM.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="font-heading text-sm font-extrabold text-orange">04</span>
                    <div>
                      <div className="text-sm font-bold text-white">Full Legal Compliance</div>
                      <div className="text-xs text-slate-300">100% adherence to Election Commission rules, spending norms, and silence periods.</div>
                    </div>
                  </div>
                </div>

              </div>
            </Reveal>
          </div>

        </div>
      </Section>

      {/* Vision, Mission & Operating Approach */}
      <Section className="bg-slate-50" title="Our Guiding Pillars" sub="The strategic foundation that shapes every campaign blueprint we engineer.">
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal delay={0}>
            <div className="card h-full flex flex-col justify-between border-slate-200/90 shadow-sm transition hover:-translate-y-1 hover:border-orange hover:shadow-lg">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
                  <Eye size={24} />
                </span>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">STRATEGIC GOAL</span>
                <h3 className="mt-1 text-xl font-bold text-navy">Our Vision</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {about.vision || "To be India's most trusted and formidable political advisory, transforming electoral democracy into a transparent, evidence-based, and people-centric exercise."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-orange flex items-center gap-1">
                <span>Democratic Excellence</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card h-full flex flex-col justify-between border-slate-200/90 shadow-sm transition hover:-translate-y-1 hover:border-orange hover:shadow-lg">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
                  <Target size={24} />
                </span>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">PURPOSE</span>
                <h3 className="mt-1 text-xl font-bold text-navy">Our Mission</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {about.mission || "To empower visionary political leaders with elite research, battle-tested ground operations, and high-frequency communication so their public mandate is realized."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-orange flex items-center gap-1">
                <span>Decisive Outcomes</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="card h-full flex flex-col justify-between border-slate-200/90 shadow-sm transition hover:-translate-y-1 hover:border-orange hover:shadow-lg">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
                  <Handshake size={24} />
                </span>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">METHODOLOGY</span>
                <h3 className="mt-1 text-xl font-bold text-navy">Our Approach</h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {about.approach || "We listen first, quantify every variable through ground surveys, architect an authentic candidate narrative, and execute with synchronized military-grade discipline."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-orange flex items-center gap-1">
                <span>360° Execution</span>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 5 Specialized War Room Divisions */}
      <Section title="Our 5 War Room Divisions" sub="A multi-disciplinary task force working in seamless coordination under one roof." className="bg-white">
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
                  <CheckCircle2 size={14} /> Full Operational Readiness
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Core Values Section */}
      <Section title="Our Non-Negotiable Core Values" sub="The ethical bedrock that defines our reputation across Indian politics." className="bg-slate-50">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([h, p], i) => (
            <Reveal key={h} delay={i * 0.06}>
              <div className="card h-full flex flex-col justify-between border-slate-200/90 shadow-sm transition hover:border-orange">
                <div>
                  <span className="mb-3 block font-heading text-xs font-extrabold text-orange uppercase tracking-wider">
                    PRINCIPLE 0{i + 1}
                  </span>
                  <h3 className="text-lg font-bold text-navy">{h}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{p}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-slate-400">
                  VERIFIED PROTOCOL
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Leadership Section */}
      <Section title="Strategic Leadership & Advisory" sub="Steered by accomplished campaign veterans, psephologists, and technology strategists." className="bg-white">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayLeaders.map((m) => (
            <div key={m._id} className="card flex flex-col justify-between border-slate-200/90 shadow-sm transition hover:border-orange hover:shadow-md">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  {m.photo ? (
                    <img src={assetUrl(m.photo)} alt={m.name} loading="lazy" className="h-16 w-16 rounded-2xl object-cover shadow-sm" />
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
                <span>Field Verified Veteran</span>
                <span className="text-emerald-600 font-bold">Active Command</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Call to Action */}
      <Section className="py-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#040e1f] via-navy to-[#0f2d5c] p-8 md:p-12 text-white shadow-xl">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-orange/20 blur-3xl pointer-events-none" />
          
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="rounded-full bg-orange/20 px-3 py-1 text-xs font-semibold text-orange border border-orange/30">
                CONFIDENTIAL STRATEGY AUDIT
              </span>
              <h2 className="mt-3 text-3xl font-extrabold !text-white md:text-4xl">
                Ready to Assess Your Constituency?
              </h2>
              <p className="mt-2 text-slate-300 text-sm md:text-base leading-relaxed">
                Connect directly with our senior partners for an initial, non-disclosure-protected consultation. We will analyze your seat's voting history and provide actionable strategic paths.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/book-consultation" className="btn btn-primary shadow-lg shadow-orange/30 px-6 py-3.5">
                Book Closed-Door Briefing
              </Link>
              <a href={`tel:${site.phone}`} className="btn btn-outline px-5 py-3.5 flex items-center gap-2">
                <PhoneCall size={16} /> Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
