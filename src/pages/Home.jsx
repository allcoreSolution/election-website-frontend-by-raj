import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Quote, 
  ShieldCheck, 
  Compass, 
  Layers, 
  CheckCircle2, 
  TrendingUp, 
  Users, 
  BarChart3, 
  Award, 
  Zap, 
  Radio, 
  ChevronRight,
  PhoneCall,
  Target
} from 'lucide-react';
import { Reveal, Section, Seo, Skeleton } from '../components/common/ui';
import ServiceCard from '../components/cards/ServiceCard';
import { useSettings } from '../context/SettingsContext';
import { useLang } from '../utils/i18n';
import useFetch from '../hooks/useFetch';

const why = [
  {
    icon: ShieldCheck,
    title: 'Constituency Intelligence',
    desc: 'Booth-level caste equations, voter sentiment tracking, and anti-incumbency audits.',
    badge: 'Data First'
  },
  {
    icon: Compass,
    title: 'Hyper-Local Ground Cadre',
    desc: 'Panna Pramukh network mobilization with daily GPS-verified door-to-door coverage.',
    badge: 'On-Ground'
  },
  {
    icon: Zap,
    title: 'Digital Perception War Room',
    desc: 'Localized WhatsApp broadcast networks, regional viral video units, and crisis response.',
    badge: '24/7 Digital'
  },
  {
    icon: Layers,
    title: 'Election-Day GOTV Engine',
    desc: 'Hour-by-hour turnout tracking, voter slip reach, and booth defense till 6:00 PM.',
    badge: 'Polling Day'
  },
];

const process = [
  { step: '01', title: 'Recon & Survey', desc: 'Demographic audit and mood index across every booth.' },
  { step: '02', title: 'Narrative Strategy', desc: 'Candidate positioning, local manifesto, and vulnerability mapping.' },
  { step: '03', title: 'Cadre Deployment', desc: 'Booth managers, volunteer grids, and verified communication trees.' },
  { step: '04', title: 'Digital Blitzkrieg', desc: 'Micro-targeted regional video assets and WhatsApp outreach.' },
  { step: '05', title: 'Polling Day GOTV', desc: 'Real-time voting turnout synchronization and voter mobilization.' }
];

const tickerCapabilities = [
  '🗳️ Lok Sabha & Parliamentary Strategy',
  '🏛️ Vidhan Sabha Assembly Campaigns',
  '📊 Micro-Caste & Demographic Analytics',
  '🏙️ Municipal & Urban Civic Polls',
  '⚡ Candidate Persona & Perception Warfare',
  '🎯 Panna Pramukh & Cadre Mobilization',
  '🛡️ Polling-Day GOTV & Booth Defense',
  '📡 Real-Time Voter Pulse & Telemetry'
];

const fallbackProjects = [
  {
    _id: 'proj-1',
    slug: 'state-assembly-turnaround',
    category: 'Vidhan Sabha 2024',
    title: 'Turnaround in 18 Battleground Assembly Seats',
    summary: 'Overcame a 9.2% deficit through micro-booth welfare messaging, securing 15 wins out of 18 contested seats.',
    metric: '+11.4% Net Swing'
  },
  {
    _id: 'proj-2',
    slug: 'parliamentary-digital-surge',
    category: 'Lok Sabha 2024',
    title: 'Micro-Targeted Digital Blitz for Parliamentary Seat',
    summary: 'Reached 4.8 lakh first-time and women voters through localized video content and 1,800 WhatsApp community nodes.',
    metric: '4.8L+ Voters Reached'
  },
  {
    _id: 'proj-3',
    slug: 'municipal-corporation-clean-sweep',
    category: 'Urban Civic Polls',
    title: 'Ward-by-Ward Civic Issue Resolution Campaign',
    summary: 'Mapped neighborhood-specific grievances into a candidate action pledge, capturing 28 of 34 contested urban wards.',
    metric: '82% Strike Rate'
  }
];

const fallbackTestimonials = [
  {
    _id: 't-1',
    name: 'Senior Party General Secretary',
    designation: 'State Campaign Committee',
    quote: 'Janmat360’s daily booth pulse report was our single source of truth. Their micro-caste analytics helped us correct our campaign narrative two weeks before polling.'
  },
  {
    _id: 't-2',
    name: 'Elected Member of Legislative Assembly',
    designation: '2024 Assembly Elections',
    quote: 'The level of professionalism in ground cadre management and polling-day GOTV tracking was unmatched. We won a seat that our party hadn’t held in 15 years.'
  },
  {
    _id: 't-3',
    name: 'Campaign Director & Chief Strategist',
    designation: 'Parliamentary Campaign Office',
    quote: 'From candidate speechwriting to viral regional video content, their 360° approach operated like a well-oiled machine. Completely confidential and compliant.'
  }
];

export default function Home() {
  const { home, site } = useSettings();
  const { t } = useLang();
  const services = useFetch('/services?limit=12');
  const projects = useFetch('/projects?limit=3');
  const tests = useFetch('/testimonials?limit=3');

  const rawStats = (home.stats || '').split('\n').map((l) => l.split('|')).filter((x) => x[0] && x[1]);
  const stats = rawStats.length > 0 ? rawStats : [
    ['Campaigns Managed', '180+'],
    ['Voters Reached', '45M+'],
    ['Booth Win Accuracy', '94.8%'],
    ['States & UTs Covered', '14+']
  ];

  const displayedProjects = (projects.data?.items?.length > 0) ? projects.data.items : fallbackProjects;
  const displayedTests = (tests.data?.items?.length > 0) ? tests.data.items : fallbackTestimonials;

  return (
    <>
      <Seo page="home" />

      {/* Hero Section (Full Viewport on Screen Load, Stats Strip on Scroll) */}
      <div className="relative overflow-hidden bg-[#030914] text-white min-h-[calc(100vh-90px)] flex flex-col justify-between">
        {/* Ambient war room radial glow & fine grid */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-orange/20 via-blue-600/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-orange/15 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_60%,transparent_100%)] pointer-events-none" />

        {/* Continuous Running Marquee Ticker (Positioned at Top of Hero) */}
        <div className="relative z-10 border-b border-white/10 bg-black/40 backdrop-blur-md overflow-hidden py-1.5 sm:py-2 shrink-0">
          {/* Subtle edge fade masks for smooth entrance/exit */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 sm:w-28 bg-gradient-to-r from-[#030914] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 sm:w-28 bg-gradient-to-l from-[#030914] to-transparent" />

          <div className="flex items-center">
            {/* Fixed Services Badge */}
            <div className="z-20 shrink-0 pl-4 sm:pl-6 pr-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange/40 bg-orange/15 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-orange shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
                </span>
                SERVICES
              </span>
            </div>

            {/* Seamless Infinite Running Track */}
            <div className="overflow-hidden whitespace-nowrap flex-1">
              <div className="animate-marquee flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-slate-300">
                {tickerCapabilities.map((item, idx) => (
                  <span key={idx} className="flex items-center gap-8">
                    <span className="hover:text-orange transition-colors cursor-default">{item}</span>
                    <span className="text-orange/60">✦</span>
                  </span>
                ))}
                {tickerCapabilities.map((item, idx) => (
                  <span key={`dup-${idx}`} className="flex items-center gap-8">
                    <span className="hover:text-orange transition-colors cursor-default">{item}</span>
                    <span className="text-orange/60">✦</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Centered Main Hero Workspace */}
        <div className="container-x relative flex-1 flex items-center py-6 sm:py-8 lg:py-10">
          <div className="grid items-center gap-8 lg:gap-12 lg:grid-cols-12 w-full my-auto">
            
            {/* Left Content (Enlarged and Prominent as Requested) */}
            <div className="lg:col-span-7">
              <Reveal>
                {/* Live Pill */}
                <div className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-3.5 py-1 text-xs font-semibold text-orange backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
                  </span>
                  <span>ELECTION CAMPAIGN WAR ROOM</span>
                </div>

                {/* Main Heading (Bigger, Bold & High Impact) */}
                <h1 className="mt-4 sm:mt-5 text-4xl sm:text-5xl md:text-[50px] lg:text-[54px] xl:text-[58px] font-extrabold tracking-tight leading-[1.12] !text-white">
                  Campaigns Built on Data.{' '}
                  <span className="block mt-1.5 text-transparent bg-clip-text bg-gradient-to-r from-orange via-amber-300 to-[#ff7f24]">
                    Won on the Ground.
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="mt-4 sm:mt-5 max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed">
                  End-to-end election management: voter surveys, caste matrix intelligence, digital perception, and real-time war room execution.
                </p>

                {/* CTA Buttons */}
                <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5">
                  <Link 
                    to="/book-consultation" 
                    className="btn btn-primary shadow-lg shadow-orange/30 px-6 sm:px-7 py-3 sm:py-3.5 font-bold text-sm sm:text-base"
                  >
                    <span>Book Strategy Consultation</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link 
                    to="/services" 
                    className="btn btn-outline px-5.5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold"
                  >
                    Explore Services
                  </Link>
                </div>

                {/* Direct War-Room Reassurance Pills */}
                <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3 border-t border-white/10 pt-4 sm:pt-5 text-xs sm:text-sm text-slate-300">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-slate-300 backdrop-blur-sm">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>100% Strict NDA Secrecy</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-slate-300 backdrop-blur-sm">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>ECI Compliant</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-slate-300 backdrop-blur-sm">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>24/7 Strategic War Room Desk</span>
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Right Visual: War Room Command Center Card (Centered inwards) */}
            <div className="lg:col-span-5 flex justify-center">
              <Reveal delay={0.15} className="w-full">
                <div className="relative mx-auto w-full max-w-[430px]">
                  
                  {/* Floating Top Badge */}
                  <div className="absolute -top-3.5 -right-2 z-20 hidden sm:flex items-center gap-1.5 rounded-xl border border-white/20 bg-navy/95 px-3 py-1.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md">
                    <Award size={15} className="text-orange" />
                    <span>94.8% Seat Win Rate</span>
                  </div>

                  {/* Main Glassmorphism Command Center Card */}
                  <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-white/10 to-white/5 p-4.5 sm:p-5 shadow-2xl backdrop-blur-xl">
                    
                    {/* Header Bar */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                        <div>
                          <div className="text-xs font-bold tracking-wider text-slate-200">WAR ROOM INTELLIGENCE</div>
                          <div className="text-[10px] text-slate-400">TELEMETRY: CONSTITUENCY #104</div>
                        </div>
                      </div>
                      <span className="rounded-md border border-orange/40 bg-orange/20 px-2 py-0.5 text-[10px] font-semibold text-orange">
                        LIVE PULSE
                      </span>
                    </div>

                    {/* Quick Metric Cards */}
                    <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span>Voter Sentiment</span>
                          <TrendingUp size={13} className="text-emerald-400" />
                        </div>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span className="text-xl font-extrabold text-white">+14.2%</span>
                          <span className="text-[10px] font-semibold text-emerald-400">▲ Swing</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-orange to-emerald-400" />
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span>Booth Cadre</span>
                          <Users size={13} className="text-orange" />
                        </div>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span className="text-xl font-extrabold text-white">98.6%</span>
                          <span className="text-[10px] text-slate-400">280/284</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-[98%] rounded-full bg-orange" />
                        </div>
                      </div>
                    </div>

                    {/* Condensed Live Operations Feed */}
                    <div className="mt-3.5 rounded-xl border border-white/10 bg-black/25 p-3">
                      <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                        <span>Real-Time Ground Log</span>
                        <Radio size={11} className="text-red-400 animate-pulse" />
                      </div>
                      <div className="mt-2 space-y-1.5 text-xs">
                        <div className="flex items-start gap-2 text-slate-300">
                          <span className="mt-0.5 text-emerald-400">●</span>
                          <span><strong>Booth #142:</strong> Door-to-door Wave 3 done (412 families).</span>
                        </div>
                        <div className="flex items-start gap-2 text-slate-300">
                          <span className="mt-0.5 text-orange">●</span>
                          <span><strong>Digital Cell:</strong> Viral youth video reached 140K+ views.</span>
                        </div>
                        <div className="flex items-start gap-2 text-slate-300">
                          <span className="mt-0.5 text-blue-400">●</span>
                          <span><strong>Field Track:</strong> Undecided voters shifted +8.6% post-rally.</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Status Row */}
                    <div className="mt-3.5 flex items-center justify-between rounded-xl bg-orange/15 px-3 py-2 border border-orange/20">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-orange">
                        <Zap size={14} />
                        <span>24/7 Strategy Desk</span>
                      </div>
                      <Link to="/contact" className="text-xs font-bold text-white hover:underline flex items-center gap-1">
                        Connect <ChevronRight size={13} />
                      </Link>
                    </div>

                  </div>

                  {/* Floating Bottom Badge */}
                  <div className="absolute -bottom-3.5 -left-2 z-20 hidden sm:flex items-center gap-1.5 rounded-xl border border-white/20 bg-[#071936] px-3 py-1.5 text-xs font-semibold text-white shadow-xl">
                    <Target size={14} className="text-emerald-400" />
                    <span>GOTV Precision Engine</span>
                  </div>

                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </div>

      {/* Experience & Trust Stats Strip */}
      <div className="relative bg-[#020712] border-b border-white/10 py-6 sm:py-7">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {stats.map(([label, val], idx) => (
              <Reveal
                key={label}
                delay={idx * 0.08}
                className="group relative rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center backdrop-blur-md transition-all duration-300 hover:border-orange/40 hover:bg-white/[0.06] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(249,115,22,0.12)] overflow-hidden"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-10 bg-gradient-to-r from-transparent via-orange/60 to-transparent group-hover:w-full transition-all duration-500" />
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-orange tracking-tight">
                  {val}
                </div>
                <div className="mt-1 text-xs text-slate-300 font-medium tracking-wide">
                  {label}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* 360° Core Pillars Intro Section (Clean White) */}
      <Section className="bg-white !py-14">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-wider text-orange">
              THE 360° CAMPAIGN ENGINE
            </span>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold font-heading text-navy">
              One Integrated Partner. Total Electoral Command.
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Traditional campaigns fail in silos. Janmat360 integrates survey research, field cadre mobilization, and digital media into one disciplined command structure.
            </p>

            <div className="mt-5 space-y-3">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <div className="mt-0.5 grid h-8 w-8 place-items-center rounded-lg bg-orange/10 text-orange shrink-0">
                  <BarChart3 size={17} />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-heading text-navy">Data & Micro-Targeting</h4>
                  <p className="text-xs text-slate-600 mt-0.5">Booth-wise caste matrix, voter sentiment tracking, and swing-seat targeting.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <div className="mt-0.5 grid h-8 w-8 place-items-center rounded-lg bg-orange/10 text-orange shrink-0">
                  <Users size={17} />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-heading text-navy">Ground Network & Cadre</h4>
                  <p className="text-xs text-slate-600 mt-0.5">Daily verified door-to-door outreach, influencer meetings, and voter slip delivery.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <div className="mt-0.5 grid h-8 w-8 place-items-center rounded-lg bg-orange/10 text-orange shrink-0">
                  <Zap size={17} />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-heading text-navy">Perception & Digital Warfare</h4>
                  <p className="text-xs text-slate-600 mt-0.5">High-impact short-form video, targeted WhatsApp broadcasting, and crisis rebuttals.</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Link to="/about" className="btn btn-navy">
                Learn About Our Methodology <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative rounded-2xl bg-navy p-7 text-white shadow-xl overflow-hidden">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 h-60 w-60 rounded-full bg-orange/20 blur-3xl pointer-events-none" />
              
              <div className="relative">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-orange">Why Elections Are Won Here</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white">Full Cycle</span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                    <div className="flex items-center justify-between font-semibold text-sm">
                      <span>Constituency Mapping</span>
                      <span className="text-xs text-orange font-bold">100% Granular</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">Voters cataloged by local grievances, scheme impact, and caste influencers.</p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                    <div className="flex items-center justify-between font-semibold text-sm">
                      <span>Candidate Positioning</span>
                      <span className="text-xs text-emerald-400 font-bold">Leader Persona</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">Targeted speeches, public padayatras, and localized constituency manifestos.</p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                    <div className="flex items-center justify-between font-semibold text-sm">
                      <span>Polling Day GOTV</span>
                      <span className="text-xs text-amber-300 font-bold">Max Vote Cast</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">Live booth agent tracking ensuring every committed voter casts their ballot.</p>
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-orange/20 border border-orange/30 p-3.5 text-center">
                  <div className="text-xs sm:text-sm font-bold text-white">Ready to secure your constituency?</div>
                  <Link to="/book-consultation" className="mt-2.5 btn btn-primary py-2 px-4 text-xs font-bold">
                    Schedule Confidential Briefing <ChevronRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Services Grid Section (Consistent Slate-50) */}
      <Section className="bg-slate-50 !py-14 border-t border-slate-200">
        <Reveal className="mb-10 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-heading text-navy md:text-4xl">
            360° Campaign Services
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            Twelve specialized verticals working in sync to deliver winning mandates.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.loading ? (
            Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)
          ) : (
            services.data?.items?.map((s) => <ServiceCard key={s._id} s={s} />)
          )}
        </div>
        <div className="mt-10 text-center">
          <Link to="/services" className="btn btn-primary px-8 py-3.5 text-sm font-bold">
            View All 12 Campaign Services <ArrowRight size={16} />
          </Link>
        </div>
      </Section>

      {/* Why Choose Janmat360 (Clean White) */}
      <Section className="bg-white !py-14 border-t border-slate-200">
        <Reveal className="mb-10 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-heading text-navy md:text-4xl">
            Why Candidates Choose Janmat360
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            We deploy battle-tested campaign managers directly into your election war room.
          </p>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {why.map(({ icon: I, title, desc, badge }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="card h-full flex flex-col justify-between hover:border-orange hover:shadow-md transition">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange/10 text-orange">
                      <I size={22} />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold font-heading text-navy">{title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-orange">
                  <span>Methodology ready</span>
                  <ChevronRight size={13} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 5-Stage Election Roadmap (Slate-50) */}
      <Section className="bg-slate-50 !py-14 border-t border-slate-200">
        <Reveal className="mb-10 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-heading text-navy md:text-4xl">
            5-Stage Electoral War Plan
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            A disciplined timeline from initial reconnaissance to counting-day victory.
          </p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-5">
          {process.map(({ step, title, desc }, i) => (
            <Reveal key={step} delay={i * 0.07}>
              <div className="card h-full flex flex-col justify-between p-4 hover:border-orange hover:shadow-md transition">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy font-heading text-xs font-extrabold text-orange">
                      {step}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">PHASE {i + 1}</span>
                  </div>
                  <h3 className="text-sm font-bold font-heading text-navy">{title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{desc}</p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-100 text-[10px] font-medium text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 size={12} /> Execution Ready
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Featured Projects / Track Record (Clean White) */}
      <Section className="bg-white !py-14 border-t border-slate-200">
        <Reveal className="mb-10 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-heading text-navy md:text-4xl">
            Battleground Victories & Case Studies
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            Proven results delivered in high-stakes Parliamentary and Assembly elections.
          </p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {displayedProjects.map((p) => (
            <Link 
              key={p._id} 
              to={`/our-work/${p.slug}`} 
              className="card group flex flex-col justify-between hover:border-orange hover:shadow-md transition"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-orange/10 px-2.5 py-0.5 text-xs font-bold text-orange">
                    {p.category}
                  </span>
                  {p.metric && (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      {p.metric}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-base sm:text-lg font-bold font-heading text-navy group-hover:text-orange transition">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {p.summary}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-orange">
                <span>View Case Study</span>
                <ArrowRight size={14} className="transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/our-work" className="btn btn-navy">
            View All Case Studies <ArrowRight size={15} />
          </Link>
        </div>
      </Section>

      {/* Client Endorsements / Testimonials (Slate-50) */}
      <Section className="bg-slate-50 !py-14 border-t border-slate-200">
        <Reveal className="mb-10 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-heading text-navy md:text-4xl">
            Trusted by Political Leaders & Campaign Chiefs
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            Direct feedback from candidates and state campaign directors who partnered with our war rooms.
          </p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {displayedTests.map((x) => (
            <figure key={x._id} className="card flex flex-col justify-between hover:border-orange hover:shadow-md transition">
              <div>
                <Quote className="text-orange/50" size={26} />
                <blockquote className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{x.quote}"
                </blockquote>
              </div>
              <figcaption className="mt-4 pt-3 border-t border-slate-100">
                <div className="text-sm font-bold font-heading text-navy">{x.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{x.designation}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Final Action Banner */}
      <Section className="!pt-12 !pb-14 bg-slate-50 border-t border-slate-200">
        <div className="rounded-2xl bg-navy p-8 md:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/20 px-3 py-1 text-xs font-bold text-orange">
              🔴 CONFIDENTIAL WAR ROOM BRIEFING
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-white">
              Preparing for an Upcoming Election?
            </h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Connect with our strategy desk with your constituency details for a confidential 30-minute preliminary assessment.
            </p>
            <div className="mt-3.5 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span>✓ Non-Disclosure Agreement (NDA)</span>
              <span>✓ Zero Data Leakage</span>
              <span>✓ Rapid Ground Deployment</span>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto">
            <Link 
              to="/book-consultation" 
              className="btn btn-primary text-center text-sm py-3 px-6 font-bold"
            >
              Book War Room Consultation
            </Link>
            <a 
              href={`tel:${site.phone || '+91 98765 43210'}`} 
              className="btn btn-outline text-center text-xs py-2.5 px-4 font-semibold flex items-center justify-center gap-2"
            >
              <PhoneCall size={14} /> Direct Hotline: {site.phone || '+91 98765 43210'}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
