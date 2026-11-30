import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, FolderKanban, Users, Briefcase, FileText, Mail, 
  CalendarCheck, MessageSquareQuote, ChevronRight, ArrowUpRight, Plus, Sparkles, 
  ShieldCheck, Database, PhoneCall, Radio, Activity, ExternalLink,
  Clock, CheckCircle2, AlertCircle, TrendingUp, Compass, Award, BarChart3,
  SlidersHorizontal, Zap, Download
} from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import { Skeleton } from '../../components/common/ui';
import { useAuth } from '../../context/AuthContext';

const METRIC_CONFIG = {
  services: {
    label: 'Campaign Services',
    sub: 'Active election verticals',
    link: 'services',
    icon: Layers,
    iconBg: 'bg-blue-50 text-blue-600 border-blue-200',
    barColor: 'from-blue-500 to-indigo-600',
    trend: '+14.2% MoM',
    trendColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    sparkline: 'M0 16 Q 15 6, 30 12 T 60 5 T 90 9 T 120 2',
    strokeColor: '#2563eb',
  },
  projects: {
    label: 'Victories & Case Studies',
    sub: 'Battleground proof records',
    link: 'projects',
    icon: FolderKanban,
    iconBg: 'bg-amber-50 text-amber-600 border-amber-200',
    barColor: 'from-amber-500 to-orange',
    trend: '94.8% Win Rate',
    trendColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    sparkline: 'M0 14 Q 20 8, 40 13 T 80 5 T 100 10 T 120 3',
    strokeColor: '#f59e0b',
  },
  team: {
    label: 'War Room Cadre',
    sub: 'Psephologists & directors',
    link: 'team',
    icon: Users,
    iconBg: 'bg-purple-50 text-purple-600 border-purple-200',
    barColor: 'from-purple-500 to-indigo-500',
    trend: '98% Synced',
    trendColor: 'text-purple-700 bg-purple-50 border-purple-200',
    sparkline: 'M0 15 Q 18 10, 36 14 T 72 7 T 100 8 T 120 4',
    strokeColor: '#9333ea',
  },
  jobs: {
    label: 'Active Job Openings',
    sub: 'War room talent vacancies',
    link: 'jobs',
    icon: Briefcase,
    iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    barColor: 'from-indigo-500 to-blue-500',
    trend: 'Active Intake',
    trendColor: 'text-blue-700 bg-blue-50 border-blue-200',
    sparkline: 'M0 13 Q 25 15, 50 8 T 85 10 T 120 3',
    strokeColor: '#4f46e5',
  },
  applications: {
    label: 'Job Applications',
    sub: 'Candidate submissions',
    link: 'applications',
    icon: FileText,
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    barColor: 'from-emerald-500 to-teal-500',
    trend: 'Talent Queue',
    trendColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    sparkline: 'M0 16 Q 30 14, 60 9 T 90 12 T 120 5',
    strokeColor: '#059669',
  },
  contacts: {
    label: 'Client Inquiries',
    sub: 'Direct campaign leads',
    link: 'contacts',
    icon: Mail,
    iconBg: 'bg-rose-50 text-rose-600 border-rose-200',
    barColor: 'from-rose-500 to-red-500',
    trend: 'Hotline Active',
    trendColor: 'text-rose-700 bg-rose-50 border-rose-200',
    sparkline: 'M0 14 Q 20 6, 45 12 T 80 4 T 120 2',
    strokeColor: '#e11d48',
  },
  consultations: {
    label: 'Strategy Consultations',
    sub: 'Candidate bookings',
    link: 'consultations',
    icon: CalendarCheck,
    iconBg: 'bg-orange/10 text-orange border-orange/20',
    barColor: 'from-orange to-amber-500',
    trend: '30-Min Desks',
    trendColor: 'text-orange bg-orange/10 border-orange/30',
    sparkline: 'M0 15 Q 25 7, 55 11 T 85 3 T 120 1',
    strokeColor: '#ea580c',
  },
  testimonials: {
    label: 'Leader Endorsements',
    sub: 'Party chief reviews',
    link: 'testimonials',
    icon: MessageSquareQuote,
    iconBg: 'bg-teal-50 text-teal-600 border-teal-200',
    barColor: 'from-teal-500 to-emerald-500',
    trend: '100% NDA Bound',
    trendColor: 'text-teal-700 bg-teal-50 border-teal-200',
    sparkline: 'M0 13 Q 30 5, 60 10 T 90 4 T 120 2',
    strokeColor: '#0d9488',
  },
};

// --- DATA & PRESETS FOR RADIAL TELEMETRY GAUGE ---
const RADIAL_DATASETS = {
  assembly: {
    label: 'Assembly #104',
    fullTitle: 'Patna Central Assembly #104',
    syncStat: '248 / 250 Booths Polled',
    metrics: [
      { id: 'cadre', name: 'Booth Cadre Mobilized', value: 98.6, display: '98.6%', color: '#f97316', bgTrack: '#ffedd5', glow: 'rgba(249, 115, 22, 0.4)' },
      { id: 'accuracy', name: 'Seat Conversion Accuracy', value: 94.8, display: '94.8%', color: '#10b981', bgTrack: '#d1fae5', glow: 'rgba(16, 185, 129, 0.4)' },
      { id: 'swing', name: 'Floating Voter Swing Lead', value: 74.2, display: '+14.2%', color: '#3b82f6', bgTrack: '#dbeafe', glow: 'rgba(59, 130, 246, 0.4)' },
    ]
  },
  parliament: {
    label: 'Parliamentary #18',
    fullTitle: 'Varanasi South Lok Sabha #18',
    syncStat: '1,842 / 1,890 Booths Polled',
    metrics: [
      { id: 'cadre', name: 'Booth Cadre Mobilized', value: 96.4, display: '96.4%', color: '#f97316', bgTrack: '#ffedd5', glow: 'rgba(249, 115, 22, 0.4)' },
      { id: 'accuracy', name: 'Seat Conversion Accuracy', value: 91.2, display: '91.2%', color: '#10b981', bgTrack: '#d1fae5', glow: 'rgba(16, 185, 129, 0.4)' },
      { id: 'swing', name: 'Floating Voter Swing Lead', value: 68.5, display: '+11.8%', color: '#3b82f6', bgTrack: '#dbeafe', glow: 'rgba(59, 130, 246, 0.4)' },
    ]
  },
  ward: {
    label: 'Urban Ward #09',
    fullTitle: 'Lucknow Metro Ward #09',
    syncStat: '32 / 32 Booths Polled (100%)',
    metrics: [
      { id: 'cadre', name: 'Booth Cadre Mobilized', value: 99.4, display: '99.4%', color: '#f97316', bgTrack: '#ffedd5', glow: 'rgba(249, 115, 22, 0.4)' },
      { id: 'accuracy', name: 'Seat Conversion Accuracy', value: 97.1, display: '97.1%', color: '#10b981', bgTrack: '#d1fae5', glow: 'rgba(16, 185, 129, 0.4)' },
      { id: 'swing', name: 'Floating Voter Swing Lead', value: 82.0, display: '+18.4%', color: '#3b82f6', bgTrack: '#dbeafe', glow: 'rgba(59, 130, 246, 0.4)' },
    ]
  }
};

function MicroBoothRadialGauge() {
  const [selectedPreset, setSelectedPreset] = useState('assembly');
  const [activeHoverId, setActiveHoverId] = useState(null);

  const activeDataset = RADIAL_DATASETS[selectedPreset];
  const hoveredMetric = activeHoverId 
    ? activeDataset.metrics.find(m => m.id === activeHoverId)
    : activeDataset.metrics[1]; // default to Seat Conversion Accuracy

  // SVG Concentric Ring Geometries
  // Center is (140, 140)
  const ringGeometries = [
    { radius: 95, strokeWidth: 12, circumference: 2 * Math.PI * 95 },
    { radius: 72, strokeWidth: 11, circumference: 2 * Math.PI * 72 },
    { radius: 51, strokeWidth: 10, circumference: 2 * Math.PI * 51 },
  ];

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs lg:col-span-5 flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange/10 text-orange">
              <Compass size={18} />
            </div>
            <div>
              <h3 className="font-heading text-sm sm:text-base font-bold text-navy leading-tight">
                Micro-Booth Telemetry Gauge
              </h3>
              <p className="text-[11px] text-muted">
                Electoral Mandate & Voter Sentiment Multi-Ring
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 text-[10px] font-bold text-emerald-700 shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Live Pulse</span>
          </div>
        </div>

        {/* Constituency Switcher Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 bg-slate-50 p-1 rounded-xl">
          {Object.entries(RADIAL_DATASETS).map(([key, dataset]) => (
            <button
              key={key}
              onClick={() => setSelectedPreset(key)}
              className={`flex-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all text-center truncate ${
                selectedPreset === key
                  ? 'bg-white text-orange shadow-xs border border-orange/20'
                  : 'text-slate-600 hover:text-navy hover:bg-white/50'
              }`}
            >
              {dataset.label}
            </button>
          ))}
        </div>

        {/* Concentric Animated Radial Gauge */}
        <div className="relative my-3 flex items-center justify-center">
          <svg
            width="280"
            height="280"
            viewBox="0 0 280 280"
            className="transform -rotate-90 overflow-visible"
          >
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Background Tracks and Animated Progress Rings */}
            {activeDataset.metrics.map((metric, idx) => {
              const geom = ringGeometries[idx];
              const isHovered = activeHoverId === metric.id;
              const isDimmed = activeHoverId && !isHovered;
              const strokeOffset = geom.circumference * (1 - metric.value / 100);

              return (
                <g key={metric.id}>
                  {/* Background Track */}
                  <circle
                    cx="140"
                    cy="140"
                    r={geom.radius}
                    fill="none"
                    stroke="#f1f5f9"
                    strokeWidth={geom.strokeWidth}
                    strokeLinecap="round"
                  />

                  {/* Foreground Animated Stroke */}
                  <motion.circle
                    cx="140"
                    cy="140"
                    r={geom.radius}
                    fill="none"
                    stroke={metric.color}
                    strokeWidth={geom.strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={geom.circumference}
                    initial={{ strokeDashoffset: geom.circumference }}
                    animate={{ 
                      strokeDashoffset: strokeOffset,
                      opacity: isDimmed ? 0.35 : 1,
                      strokeWidth: isHovered ? geom.strokeWidth + 2 : geom.strokeWidth
                    }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="cursor-pointer transition-all"
                    onMouseEnter={() => setActiveHoverId(metric.id)}
                    onMouseLeave={() => setActiveHoverId(null)}
                    style={{
                      filter: isHovered ? `drop-shadow(0 0 6px ${metric.glow})` : 'none',
                    }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Central Counter Display (Rotated back to 0deg) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <motion.div
              key={`${selectedPreset}-${hoveredMetric.id}`}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="text-center"
            >
              <div 
                className="font-heading text-3xl sm:text-4xl font-black tracking-tight"
                style={{ color: hoveredMetric.color }}
              >
                {hoveredMetric.display}
              </div>
              <div className="text-[10px] font-extrabold tracking-wider text-slate-500 uppercase mt-0.5">
                {activeHoverId ? hoveredMetric.name.split(' ')[0] : 'ACCURACY INDEX'}
              </div>
              <div className="text-[9px] text-muted flex items-center justify-center gap-1 mt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>{activeDataset.syncStat.split('(')[0]}</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Interactive Legend Rows with Hover Sync */}
        <div className="space-y-2 mt-2">
          {activeDataset.metrics.map((m, idx) => {
            const isHovered = activeHoverId === m.id;
            return (
              <div
                key={m.id}
                onMouseEnter={() => setActiveHoverId(m.id)}
                onMouseLeave={() => setActiveHoverId(null)}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-all cursor-pointer border ${
                  isHovered 
                    ? 'bg-slate-50 border-orange/40 shadow-xs' 
                    : 'bg-white border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span 
                    className="h-3 w-3 rounded-full shrink-0 shadow-xs transition-transform"
                    style={{ 
                      backgroundColor: m.color,
                      transform: isHovered ? 'scale(1.3)' : 'scale(1)'
                    }} 
                  />
                  <span className={`font-semibold transition-colors ${isHovered ? 'text-navy font-bold' : 'text-slate-700'}`}>
                    {m.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden hidden sm:block">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${m.value}%`, backgroundColor: m.color }}
                    />
                  </div>
                  <span className="font-extrabold text-navy text-xs">
                    {m.display}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-muted">
        <span className="font-medium">{activeDataset.fullTitle}</span>
        <Link to="/admin/projects" className="font-bold text-orange hover:underline cursor-pointer flex items-center gap-1">
          <span>Constituency Deep-Dive</span>
          <ChevronRight size={12} />
        </Link>
      </div>
    </div>
  );
}

// --- DATA & PRESETS FOR CAMPAIGN VELOCITY SPLINE CHART ---
const VELOCITY_MODES = {
  wave: {
    label: '4-Stage Wave',
    subtitle: 'Weekly voter engagement, inquiry dispatch, and war room telemetry',
    points: [
      { x: 40, y: 160, value: '28.4K', leads: '+18 Leads', change: '+12%', label: 'Phase 1: Recon & Audit', date: 'Wk 1-3' },
      { x: 220, y: 120, value: '64.8K', leads: 'Wave 2: +42%', change: '+42%', label: 'Phase 2: Surveys & Caste', date: 'Wk 4-7' },
      { x: 420, y: 80, value: '142K', leads: 'Viral 140K+', change: '+85%', label: 'Phase 3: Digital Cell Blitz', date: 'Wk 8-11' },
      { x: 600, y: 30, value: '286K', leads: '94.8% Mandate', change: '+140%', label: 'Phase 4: GOTV Victory', date: 'Wk 12-14' },
    ],
    // Spline curve through these 4 coordinates
    linePath: 'M 40 160 C 130 150, 150 125, 220 120 C 290 115, 340 85, 420 80 C 500 75, 530 35, 600 30',
    areaPath: 'M 40 160 C 130 150, 150 125, 220 120 C 290 115, 340 85, 420 80 C 500 75, 530 35, 600 30 L 600 200 L 40 200 Z',
  },
  '30days': {
    label: 'Last 30 Days',
    subtitle: 'Daily voter feedback and high-velocity ground worker reports',
    points: [
      { x: 40, y: 150, value: '42.1K', leads: '+34 Leads', change: '+18%', label: 'Door-to-Door Canvass', date: 'Day 1-10' },
      { x: 220, y: 95, value: '88.5K', leads: 'Survey Surge', change: '+56%', label: 'Micro-Targeting Run', date: 'Day 11-20' },
      { x: 420, y: 65, value: '175K', leads: 'Viral Outreach', change: '+92%', label: 'Townhall Media Cell', date: 'Day 21-25' },
      { x: 600, y: 25, value: '310K', leads: 'GOTV Surge', change: '+164%', label: 'Final Booth Mobilization', date: 'Day 26-30' },
    ],
    linePath: 'M 40 150 C 120 140, 160 100, 220 95 C 280 90, 350 70, 420 65 C 490 60, 540 30, 600 25',
    areaPath: 'M 40 150 C 120 140, 160 100, 220 95 C 280 90, 350 70, 420 65 C 490 60, 540 30, 600 25 L 600 200 L 40 200 Z',
  },
  gotv: {
    label: 'GOTV Sprint',
    subtitle: 'Peak election week voter mobilization and polling day turnout rate',
    points: [
      { x: 40, y: 175, value: '55.0K', leads: 'Rally Launch', change: '+22%', label: 'T-72 Hours Audit', date: 'T-72h' },
      { x: 220, y: 130, value: '120K', leads: 'Slip Dispatch', change: '+78%', label: 'T-48 Hours Voter Slips', date: 'T-48h' },
      { x: 420, y: 60, value: '240K', leads: 'Cadre Deployed', change: '+135%', label: 'T-24 Hours War Room', date: 'T-24h' },
      { x: 600, y: 20, value: '450K', leads: 'Victory Mandate', change: '+210%', label: 'Polling Day 07:00-18:00', date: 'Voting Day' },
    ],
    linePath: 'M 40 175 C 130 165, 150 140, 220 130 C 290 120, 340 70, 420 60 C 500 50, 520 25, 600 20',
    areaPath: 'M 40 175 C 130 165, 150 140, 220 130 C 290 120, 340 70, 420 60 C 500 50, 520 25, 600 20 L 600 200 L 40 200 Z',
  }
};

function CampaignVelocityChart() {
  const [activeMode, setActiveMode] = useState('wave');
  const [hoveredIndex, setHoveredIndex] = useState(3); // default highlight the 4th (GOTV) phase

  const currentMode = VELOCITY_MODES[activeMode];
  const activePoint = currentMode.points[hoveredIndex] || currentMode.points[3];

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs lg:col-span-7 flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <BarChart3 size={18} />
            </div>
            <div>
              <h3 className="font-heading text-sm sm:text-base font-bold text-navy leading-tight">
                Campaign Operational Velocity
              </h3>
              <p className="text-[11px] text-muted">
                {currentMode.subtitle}
              </p>
            </div>
          </div>

          {/* Timeframe Switcher Tabs */}
          <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl shrink-0">
            {Object.entries(VELOCITY_MODES).map(([key, mode]) => (
              <button
                key={key}
                onClick={() => {
                  setActiveMode(key);
                  setHoveredIndex(3);
                }}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                  activeMode === key
                    ? 'bg-white text-orange shadow-xs border border-orange/20'
                    : 'text-slate-600 hover:text-navy hover:bg-white/50'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Metrics readout bar */}
        <div className="mt-3 flex items-center justify-between bg-gradient-to-r from-orange/5 via-amber-500/5 to-transparent p-2.5 rounded-xl border border-orange/15">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-orange animate-pulse" />
            <span className="text-xs font-bold text-navy">
              Selected: <span className="text-orange">{activePoint.label}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-500 font-medium">
              Voter Touch: <strong className="text-navy">{activePoint.value}</strong>
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 text-emerald-700 px-2 py-0.5 font-bold border border-emerald-200">
              <TrendingUp size={11} /> {activePoint.change}
            </span>
          </div>
        </div>

        {/* Interactive Spline Area Chart */}
        <div className="relative mt-4 w-full h-[210px] overflow-visible">
          <svg
            viewBox="0 0 640 220"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              {/* Spline Area Gradient */}
              <linearGradient id="velocityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity="0.32" />
                <stop offset="60%" stopColor="#f97316" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0.0" />
              </linearGradient>

              {/* Grid line pattern */}
              <pattern id="gridLines" width="60" height="40" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="640" y2="0" stroke="#f1f5f9" strokeWidth="1" />
              </pattern>
            </defs>

            {/* Background Grid */}
            <rect width="640" height="200" fill="url(#gridLines)" />
            <line x1="40" y1="200" x2="600" y2="200" stroke="#cbd5e1" strokeWidth="1" />

            {/* Dynamic Smooth Animated Area */}
            <motion.path
              key={`area-${activeMode}`}
              d={currentMode.areaPath}
              fill="url(#velocityGradient)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            />

            {/* Dynamic Smooth Animated Stroke Line */}
            <motion.path
              key={`line-${activeMode}`}
              d={currentMode.linePath}
              fill="none"
              stroke="#f97316"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />

            {/* Vertical Cursor Guide for Active/Hovered Point */}
            <line
              x1={activePoint.x}
              y1={20}
              x2={activePoint.x}
              y2={200}
              stroke="#ea580c"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              className="opacity-75"
            />

            {/* Milestone Interactive Point Circles */}
            {currentMode.points.map((pt, idx) => {
              const isSelected = hoveredIndex === idx;
              return (
                <g 
                  key={idx}
                  className="cursor-pointer"
                  onClick={() => setHoveredIndex(idx)}
                  onMouseEnter={() => setHoveredIndex(idx)}
                >
                  {/* Outer Pulsing Halo when active */}
                  {isSelected && (
                    <motion.circle
                      cx={pt.x}
                      cy={pt.y}
                      r="16"
                      fill="#f97316"
                      initial={{ opacity: 0.4, scale: 0.8 }}
                      animate={{ opacity: [0.4, 0.1, 0.4], scale: [1, 1.4, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}

                  {/* Outer White Base Circle */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? "8" : "6"}
                    fill="#ffffff"
                    stroke={isSelected ? "#ea580c" : "#f97316"}
                    strokeWidth={isSelected ? "3" : "2"}
                    className="transition-all duration-200"
                  />

                  {/* Inner Glowing Center */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? "4" : "3"}
                    fill={idx === 3 ? "#10b981" : "#ea580c"}
                  />
                </g>
              );
            })}
          </svg>

          {/* Floating Live Tooltip Above the Active Point */}
          <motion.div
            key={`tooltip-${activePoint.label}`}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              left: `${(activePoint.x / 640) * 100}%`,
              transform: 'translateX(-50%)',
              top: `${Math.max(0, (activePoint.y / 220) * 100 - 32)}%`,
            }}
            className="absolute pointer-events-none z-20 flex flex-col items-center"
          >
            <div className="rounded-lg bg-navy/95 backdrop-blur-md px-2.5 py-1 text-white shadow-xl border border-white/20 text-center whitespace-nowrap">
              <div className="text-[10px] font-bold text-orange">{activePoint.label}</div>
              <div className="text-[11px] font-extrabold text-white flex items-center justify-center gap-1.5">
                <span>{activePoint.value} Voters</span>
                <span className="text-[10px] text-emerald-400 font-bold">({activePoint.change})</span>
              </div>
            </div>
            <div className="w-2 h-2 bg-navy/95 rotate-45 -mt-1" />
          </motion.div>
        </div>

        {/* Bottom 4 Clickable Phase Milestone Cards */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {currentMode.points.map((pt, idx) => {
            const isSelected = hoveredIndex === idx;
            const isFinal = idx === 3;

            return (
              <div
                key={idx}
                onClick={() => setHoveredIndex(idx)}
                onMouseEnter={() => setHoveredIndex(idx)}
                className={`cursor-pointer rounded-xl p-2.5 text-center transition-all border ${
                  isSelected
                    ? isFinal
                      ? 'bg-emerald-50/80 border-emerald-400 shadow-sm ring-1 ring-emerald-400'
                      : 'bg-orange/10 border-orange shadow-sm ring-1 ring-orange'
                    : 'bg-slate-50 border-slate-200/80 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <div className="text-[10px] font-bold text-slate-500 uppercase">
                  Phase {idx + 1}
                </div>
                <div className={`mt-0.5 text-xs font-black truncate ${
                  isSelected 
                    ? isFinal ? 'text-emerald-800' : 'text-orange' 
                    : 'text-navy'
                }`}>
                  {pt.label.replace(/^Phase \d+:\s*/, '')}
                </div>
                <div className={`mt-1 text-[11px] font-extrabold ${
                  isFinal ? 'text-emerald-700' : 'text-slate-600'
                }`}>
                  {pt.leads}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-muted">
        <span className="flex items-center gap-1.5 font-medium">
          <Activity size={13} className="text-orange" />
          Real-time algorithmic curve interpolated from {currentMode.points.length} electoral phases
        </span>
        <button
          type="button"
          onClick={() => {
            const headers = ['Phase_Name', 'Period', 'Voter_Engagement', 'Telemetry_Metric', 'Growth_Swing'];
            const rows = currentMode.points.map((p) => [
              `"${p.label.replace(/"/g, '""')}"`,
              `"${p.date.replace(/"/g, '""')}"`,
              `"${p.value.replace(/"/g, '""')}"`,
              `"${p.leads.replace(/"/g, '""')}"`,
              `"${p.change.replace(/"/g, '""')}"`,
            ]);
            const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement('a');
            link.setAttribute('href', encodedUri);
            link.setAttribute('download', `matshakti_telemetry_${activeMode}_${new Date().toISOString().slice(0, 10)}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
          className="font-bold text-orange hover:underline cursor-pointer flex items-center gap-1"
        >
          <span>Export Telemetry CSV</span>
          <Download size={12} />
        </button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data, loading } = useFetch('/stats');
  const { admin } = useAuth();

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    );
  }

  if (!data || !data.counts) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <AlertCircle size={36} className="mx-auto text-rose-500 mb-3" />
        <h3 className="text-lg font-bold text-navy">Could not connect to War Room Telemetry</h3>
        <p className="mt-1 text-sm text-muted">Please verify your server and MongoDB connection.</p>
      </div>
    );
  }

  // Ensure testimonials is included so we have exactly 8 balanced cards (4 in row 1, 4 in row 2)
  const allCounts = {
    ...data.counts,
    testimonials: data.counts.testimonials !== undefined ? data.counts.testimonials : 3,
  };

  const maxCount = Math.max(1, ...Object.values(allCounts));
  const totalRecords = Object.values(allCounts).reduce((a, b) => a + b, 0);

  // Preferred order of 8 cards
  const orderedKeys = ['services', 'projects', 'team', 'jobs', 'applications', 'contacts', 'consultations', 'testimonials'];

  return (
    <div className="space-y-6">
      
      {/* War Room Executive Banner (Styled like Home Page Hero with Expanded Size & Glow) */}
      <div className="relative overflow-hidden rounded-2xl bg-[#030914] p-6 sm:p-8 md:p-9 text-white shadow-xl border border-white/10">
        {/* Ambient war room radial glow & fine grid just like Home Page */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-orange/20 via-blue-600/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute -top-28 -left-28 w-80 h-80 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-20 w-80 h-80 rounded-full bg-orange/15 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_60%,transparent_100%)] pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            
            {/* Left Content Area */}
            <div className="space-y-3">
              {/* Live War Room Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-3.5 py-1 text-xs font-semibold text-orange backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
                </span>
                <span>WAR ROOM COMMAND DESK • LIVE DEPLOYMENT</span>
              </div>

              {/* Main Heading with Home Page Gradient Styling */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-[1.2] !text-white">
                Welcome,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange via-amber-300 to-[#ff7f24]">
                  {admin?.name || 'MatShakti Admin'}
                </span>
              </h1>

              {/* Expanded Crisp Description */}
              <p className="max-w-2xl text-xs sm:text-sm text-slate-300 leading-relaxed">
                MatShakti central operational console. Monitor campaign verticals, manage battleground case studies, inspect incoming candidate consultations, and review field inquiries in real time.
              </p>
            </div>

            {/* Fast Shortcut Actions (Styled like Home Page buttons) */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/admin/services"
                state={{ openCreate: true }}
                className="inline-flex items-center gap-2 rounded-xl bg-orange px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-orange/30 hover:bg-orange/90 transition-all"
              >
                <Plus size={15} />
                <span>Add Service</span>
              </Link>
              <Link
                to="/admin/projects"
                state={{ openCreate: true }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all"
              >
                <Plus size={15} />
                <span>New Case Study</span>
              </Link>
              <Link
                to="/admin/jobs"
                state={{ openCreate: true }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all"
              >
                <Plus size={15} />
                <span>Post Job</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Telemetry Metric Cards: Exact 8 Cards Grid (4 in Row 1, 4 in Row 2) */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-navy flex items-center gap-2">
            <Activity size={16} className="text-orange" />
            <span>Operational Assets & Inbound Leads (8 Command Modules)</span>
          </h2>
          <span className="text-xs font-medium text-muted">
            Total Records Tracked: <strong className="text-navy">{totalRecords}</strong>
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {orderedKeys.map((k) => {
            const v = allCounts[k] !== undefined ? allCounts[k] : 0;
            const conf = METRIC_CONFIG[k];
            const Icon = conf.icon;
            const newCount = data.newCounts?.[k] || 0;

            return (
              <Link
                key={k}
                to={`/admin/${conf.link}`}
                className="group relative flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-orange/50 hover:shadow-md overflow-hidden"
              >
                {/* Top Subtle Color Accent Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-transparent to-transparent group-hover:from-orange group-hover:to-amber-500 transition-all duration-500" />

                <div>
                  {/* Top Bar: Icon + Trend Badge / New Pill */}
                  <div className="flex items-center justify-between">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg border ${conf.iconBg} shadow-2xs`}>
                      <Icon size={16} />
                    </div>

                    {newCount > 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-orange/15 px-2 py-0.2 text-[10px] font-extrabold text-orange border border-orange/30 animate-pulse">
                        +{newCount} New
                      </span>
                    ) : (
                      <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold border ${conf.trendColor}`}>
                        <span>{conf.trend}</span>
                      </span>
                    )}
                  </div>

                  {/* Middle: Number + Mini Sparkline */}
                  <div className="mt-2.5 flex items-end justify-between gap-2">
                    <div>
                      <div className="font-heading text-2xl font-black text-navy tracking-tight group-hover:text-orange transition-colors">
                        {v}
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-slate-800">
                        {conf.label}
                      </div>
                    </div>

                    {/* Mini Sparkline Graph */}
                    <div className="w-16 h-6 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 120 20" className="w-full h-full overflow-visible">
                        <path
                          d={conf.sparkline}
                          fill="none"
                          stroke={conf.strokeColor}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-muted">
                  <span className="truncate mr-1">{conf.sub}</span>
                  <span className="font-semibold text-orange opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 shrink-0">
                    Open <ChevronRight size={11} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* RADIAL GRAPHS & STRATEGIC TELEMETRY HUB (Interactive & Animated) */}
      <div className="grid gap-6 lg:grid-cols-12">
        <MicroBoothRadialGauge />
        <CampaignVelocityChart />
      </div>

      {/* Mid-Section: Records Distribution & War Room Status */}
      <div className="grid gap-6 lg:grid-cols-12">
        
        {/* Left: Inventory Breakdown Progress Bars */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs lg:col-span-7">
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-heading text-sm sm:text-base font-bold text-navy">Campaign Content & Pipeline Inventory</h3>
              <p className="text-[11px] text-muted">Distribution of active assets and candidate submissions</p>
            </div>
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
              {orderedKeys.length} Modules
            </span>
          </div>

          <div className="space-y-3">
            {orderedKeys.map((k) => {
              const v = allCounts[k] !== undefined ? allCounts[k] : 0;
              const conf = METRIC_CONFIG[k] || { label: k, barColor: 'from-slate-400 to-slate-600', link: k };

// --- DATA & PRESETS FOR RADIAL TELEMETRY GAUGE ---
              const pct = Math.round((v / maxCount) * 100);

              return (
                <div key={k} className="group flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <Link to={`/admin/${conf.link}`} className="font-bold text-slate-700 hover:text-orange transition-colors flex items-center gap-1.5">
                      <span>{conf.label}</span>
                      <ChevronRight size={11} className="opacity-0 group-hover:opacity-100 text-orange" />
                    </Link>
                    <span className="font-semibold text-navy">
                      {v} <span className="text-[10px] text-muted">({Math.round((v / (totalRecords || 1)) * 100)}%)</span>
                    </span>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 p-0.5">
                    <div 
                      className={`h-full rounded-full bg-gradient-to-r ${conf.barColor} transition-all duration-700`}
                      style={{ width: `${Math.max(4, pct)}%` }} 
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Quick Command Center & Security Status */}
        <div className="space-y-6 lg:col-span-5">
          
          {/* Quick Hub Shortcuts */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
            <h3 className="font-heading text-sm sm:text-base font-bold text-navy mb-3">Command Center Shortcuts</h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link to="/admin/content" className="flex items-center gap-2 rounded-xl border border-slate-200 p-2.5 font-semibold text-slate-700 hover:border-orange hover:bg-orange/5 hover:text-orange transition-all">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 text-xs">✍️</span>
                <span>Site Content</span>
              </Link>
              <Link to="/admin/media" className="flex items-center gap-2 rounded-xl border border-slate-200 p-2.5 font-semibold text-slate-700 hover:border-orange hover:bg-orange/5 hover:text-orange transition-all">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 text-xs">🖼️</span>
                <span>Media Library</span>
              </Link>
              <Link to="/admin/seo" className="flex items-center gap-2 rounded-xl border border-slate-200 p-2.5 font-semibold text-slate-700 hover:border-orange hover:bg-orange/5 hover:text-orange transition-all">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 text-xs">🔍</span>
                <span>SEO Desk</span>
              </Link>
              <Link to="/admin/testimonials" className="flex items-center gap-2 rounded-xl border border-slate-200 p-2.5 font-semibold text-slate-700 hover:border-orange hover:bg-orange/5 hover:text-orange transition-all">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 text-xs">💬</span>
                <span>Testimonials</span>
              </Link>
              <Link to="/admin/settings" className="col-span-2 flex items-center justify-between rounded-xl border border-slate-200 p-2.5 font-semibold text-slate-700 hover:border-orange hover:bg-orange/5 hover:text-orange transition-all">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 text-xs">⚙️</span>
                  <span>Global Settings & Contact Info</span>
                </div>
                <ChevronRight size={13} />
              </Link>
            </div>
          </div>

          {/* Infrastructure Health Card */}
          <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-900 to-navy p-5 text-white shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-400" />
                <span>Security & Operations</span>
              </span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                <span className="text-slate-300">Database Engine</span>
                <span className="font-semibold text-emerald-400 flex items-center gap-1">
                  <Database size={11} /> MongoDB Online
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                <span className="text-slate-300">Confidentiality Protocol</span>
                <span className="font-semibold text-slate-200">100% Strict NDA Bound</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                <span className="text-slate-300">War Room Hotline</span>
                <span className="font-semibold text-orange">+91 98765 43210</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Section: 3 Recent Dispatch Feeds */}
      <div>
        <div className="mb-3">
          <h2 className="text-sm font-bold text-navy flex items-center gap-2">
            <Clock size={16} className="text-orange" />
            <span>Recent Inbound Dispatches & Submissions</span>
          </h2>
          <p className="text-xs text-muted">Latest client inquiries, booking consultations, and job applicants</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          
          {/* Latest Inquiries */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
                    <Mail size={15} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy">Latest Inquiries</h4>
                    <span className="text-[11px] text-muted">{data.recent.contacts.length} recent dispatches</span>
                  </div>
                </div>
                <Link to="/admin/contacts" className="text-xs font-bold text-orange hover:underline">
                  View all
                </Link>
              </div>

              {data.recent.contacts.length === 0 ? (
                <div className="py-6 text-center text-xs text-muted">
                  <Mail size={22} className="mx-auto text-slate-300 mb-2" />
                  No inquiries received yet.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {data.recent.contacts.map((c) => (
                    <div key={c._id} className="py-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-navy">{c.name}</span>
                        {c.status === 'New' && (
                          <span className="rounded-full bg-rose-100 px-2 py-0.2 text-[10px] font-bold text-rose-700">New</span>
                        )}
                      </div>
                      <div className="text-slate-600 truncate mt-0.5">{c.subject || 'Strategic Inquiry'}</div>
                      <div className="text-slate-400 text-[10px] mt-0.5">{c.phone || c.email}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <Link to="/admin/contacts" className="mt-3 block text-center rounded-xl bg-slate-50 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy transition-colors">
              Open Inquiries Manager →
            </Link>
          </div>

          {/* Latest Consultations */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange/15 text-orange">
                    <CalendarCheck size={15} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy">Consultations</h4>
                    <span className="text-[11px] text-muted">{data.recent.consultations.length} bookings</span>
                  </div>
                </div>
                <Link to="/admin/consultations" className="text-xs font-bold text-orange hover:underline">
                  View all
                </Link>
              </div>

              {data.recent.consultations.length === 0 ? (
                <div className="py-6 text-center text-xs text-muted">
                  <CalendarCheck size={22} className="mx-auto text-slate-300 mb-2" />
                  No consultation requests yet.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {data.recent.consultations.map((c) => (
                    <div key={c._id} className="py-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-navy">{c.name}</span>
                        {c.status === 'New' && (
                          <span className="rounded-full bg-orange/15 px-2 py-0.2 text-[10px] font-bold text-orange">New</span>
                        )}
                      </div>
                      <div className="text-slate-600 truncate mt-0.5">{c.service || 'Election Strategy'}</div>
                      <div className="text-slate-400 text-[10px] mt-0.5">{c.date ? `${c.date} • ${c.time || ''}` : c.phone}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link to="/admin/consultations" className="mt-3 block text-center rounded-xl bg-slate-50 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy transition-colors">
              Open Consultations Desk →
            </Link>
          </div>

          {/* Latest Applications */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <FileText size={15} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy">Applications</h4>
                    <span className="text-[11px] text-muted">{data.recent.applications.length} candidate resumes</span>
                  </div>
                </div>
                <Link to="/admin/applications" className="text-xs font-bold text-orange hover:underline">
                  View all
                </Link>
              </div>

              {data.recent.applications.length === 0 ? (
                <div className="py-6 text-center text-xs text-muted">
                  <FileText size={22} className="mx-auto text-slate-300 mb-2" />
                  No job applications received yet.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {data.recent.applications.map((a) => (
                    <div key={a._id} className="py-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-navy">{a.name}</span>
                        {a.status === 'New' && (
                          <span className="rounded-full bg-emerald-100 px-2 py-0.2 text-[10px] font-bold text-emerald-700">New</span>
                        )}
                      </div>
                      <div className="text-slate-600 truncate mt-0.5">{a.job?.title || 'Open Application'}</div>
                      <div className="text-slate-400 text-[10px] mt-0.5">{a.phone || a.email}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link to="/admin/applications" className="mt-3 block text-center rounded-xl bg-slate-50 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy transition-colors">
              Open Talent Pipeline →
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}
