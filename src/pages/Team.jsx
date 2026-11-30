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

export default function Team() {
  const { site } = useSettings();
  const { data, loading } = useFetch('/team?limit=100');
  const [filter, setFilter] = useState('all');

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
        title="Our Team & Political Strategists | Janmat360" 
        description="Meet the psephologists, data architects, campaign managers, and ground cadre directors who lead Janmat360's election war rooms across India."
      />

      {/* Modern Page Hero */}
      <PageHero 
        badge="THE ELECTION STRATEGY DESK"
        title="The Minds Behind India's Decisive Electoral Mandates" 
        text="A multidisciplinary task force of accomplished psephologists, big-data cartographers, campaign directors, and ground organizers working as one unified war room." 
        crumbs={[['Team']]} 
      />

      {/* Experience & Trust Strip */}
      <PageStatsStrip stats={[
        { value: '22+', label: 'Years Combined Experience' },
        { value: '180+', label: 'Campaigns Steered' },
        { value: '65,000+', label: 'Cadre & Agents Trained' },
        { value: '100%', label: 'ECI Regulatory Compliance' },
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
              <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-navy">Leadership & Strategic Command</h2>
              <p className="text-xs sm:text-sm text-muted mt-1">Directly accessible to candidates and party high commands throughout the election cycle.</p>

              <div className="flex flex-wrap justify-center gap-2 mt-4">
                <button
                  onClick={() => setFilter('all')}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition shadow-sm ${
                    filter === 'all'
                      ? 'bg-orange text-white ring-2 ring-orange/30'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-orange'
                  }`}
                >
                  All Strategists ({items.length})
                </button>
                <button
                  onClick={() => setFilter('leadership')}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition shadow-sm ${
                    filter === 'leadership'
                      ? 'bg-orange text-white ring-2 ring-orange/30'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-orange'
                  }`}
                >
                  Strategic Advisory Board ({leadership.length})
                </button>
                <button
                  onClick={() => setFilter('verticals')}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition shadow-sm ${
                    filter === 'verticals'
                      ? 'bg-orange text-white ring-2 ring-orange/30'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-orange'
                  }`}
                >
                  Vertical & Field Directors ({verticalDirectors.length})
                </button>
              </div>
            </div>

            {/* Team Grid */}
            {displayedItems.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {displayedItems.map((m) => {
                  const photoUrl = m.photo ? assetUrl(m.photo) : null;

                  return (
                    <Reveal key={m._id || m.name}>
                      <div className="card group flex h-full flex-col justify-between overflow-hidden !p-0 border-slate-200/90 bg-white transition duration-300 hover:-translate-y-1.5 hover:border-orange hover:shadow-xl hover:shadow-orange/10">
                        
                        {/* Portrait Image Header */}
                        <div className="relative h-64 w-full overflow-hidden bg-slate-100">
                          {photoUrl ? (
                            <img
                              src={photoUrl}
                              alt={m.name}
                              loading="lazy"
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
                                ADVISORY BOARD
                              </span>
                            ) : (
                              <span className="rounded-full bg-navy/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange border border-white/10 backdrop-blur-md">
                                VERTICAL COMMAND
                              </span>
                            )}
                          </div>

                          {/* Name & Role on Photo for sleek look */}
                          <div className="absolute bottom-3 left-4 right-4 text-white">
                            <h3 className="font-heading text-lg font-extrabold !text-white leading-tight">
                              {m.name}
                            </h3>
                            <p className="text-xs font-semibold text-orange mt-0.5">
                              {m.role}
                            </p>
                          </div>
                        </div>

                        {/* Content Details */}
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <p className="text-xs text-muted leading-relaxed line-clamp-4">
                            {m.bio}
                          </p>

                          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400">
                            <span className="flex items-center gap-1 text-emerald-600">
                              <CheckCircle2 size={13} /> Active In-Seat
                            </span>
                            <span className="text-slate-400">Janmat360</span>
                          </div>
                        </div>

                      </div>
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <div className="max-w-md mx-auto text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 p-8">
                <p className="text-sm font-medium text-slate-500">No team members found in this category.</p>
              </div>
            )}
          </>
        )}
      </Section>

      {/* Multidisciplinary Synergy Section */}
      <Section className="bg-white" title="Why Our Team Structure Wins Elections" sub="We combine academic psephology with battle-tested ground organizers.">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
              <Award size={24} />
            </span>
            <h3 className="text-lg font-bold text-navy">No Intermediaries or Silos</h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              In traditional politics, the speechwriter doesn't talk to the surveyor, and ground workers have no idea what the digital team is posting. At Janmat360, all 5 verticals report directly to one central command table every single evening.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
              <ShieldCheck size={24} />
            </span>
            <h3 className="text-lg font-bold text-navy">Zero Ghost Cadre Policy</h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              Our ground operations directors verify every booth captain with GPS-stamped visits and voter roll checks. You never pay for paper promises or fake attendance lists.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/10 text-orange mb-4">
              <Sparkles size={24} />
            </span>
            <h3 className="text-lg font-bold text-navy">Direct High Command Access</h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              During active elections, our Managing Director and Psephology Lead hold confidential daily 15-minute telemetry briefings with the candidate and their campaign chief.
            </p>
          </div>
        </div>
      </Section>

      {/* Careers Banner */}
      <Section className="!py-8 bg-slate-50">
        <div className="rounded-3xl border border-orange/20 bg-orange/5 p-8 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange uppercase tracking-wider">
              <Briefcase size={14} /> WE ARE RECRUITING CAMPAIGNERS
            </span>
            <h3 className="mt-1 text-2xl font-bold text-navy">
              Want to Join India's Most Dynamic Political War Room?
            </h3>
            <p className="mt-1 text-xs text-muted leading-relaxed">
              We are hiring field researchers, political data analysts, video editors, and zonal campaign coordinators for upcoming State and Parliamentary elections.
            </p>
          </div>
          <Link to="/careers" className="btn btn-navy shadow-md px-6 py-3 text-xs font-bold">
            Explore Open Campaign Roles <ArrowRight size={14} />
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
                MEET WITH OUR STRATEGISTS
              </span>
              <h2 className="mt-3 text-3xl font-extrabold !text-white md:text-4xl">
                Ready to Deploy Our Strategy Board for Your Seat?
              </h2>
              <p className="mt-2 text-slate-300 text-sm md:text-base leading-relaxed">
                Connect with Rajeshwar Pratap Singh and Dr. Ananya Mukherjee for a confidential, non-disclosure-protected seat strategy assessment.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/book-consultation" className="btn btn-primary shadow-lg shadow-orange/30 px-6 py-3.5">
                Schedule Leadership Meeting
              </Link>
              <a href={`tel:${site?.phone || '+91 98765 43210'}`} className="btn btn-outline px-5 py-3.5 flex items-center gap-2">
                <PhoneCall size={16} /> Strategy Desk: {site?.phone || '+91 98765 43210'}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
