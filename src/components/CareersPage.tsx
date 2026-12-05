import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CAREER_BENEFITS,
  CAREER_OPENINGS,
  type CareerCategory,
  type CareerOpening,
} from '../data/careerData';
import { SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { BotanicalSprig, EditorialPhoto, SunArcAccent } from './EditorialMedia';
import { OfferLetterVerification } from './OfferLetterVerification';

interface CareersPageProps {
  onBackHome: () => void;
  focusSection?: 'careers' | 'verify-offer';
}

const CAREER_FILTERS: ReadonlyArray<'All' | CareerCategory> = [
  'All',
  'Teaching',
  'Student Support',
  'Operations & Care',
];

export function CareersPage({ onBackHome, focusSection = 'careers' }: CareersPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CareerCategory>('All');
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(CAREER_OPENINGS[0]?.id ?? null);
  const [applyingRole, setApplyingRole] = useState<CareerOpening | null>(null);

  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantExperience, setApplicantExperience] = useState('');
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  const filteredOpenings =
    selectedCategory === 'All'
      ? CAREER_OPENINGS
      : CAREER_OPENINGS.filter((role) => role.category === selectedCategory);

  useEffect(() => {
    if (focusSection === 'verify-offer') {
      const timer = setTimeout(() => {
        const el = document.getElementById('verify-offer');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return undefined;
  }, [focusSection]);

  useEffect(() => {
    if (!applyingRole) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setApplyingRole(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [applyingRole]);

  const openApplicationModal = (role: CareerOpening) => {
    setApplicationSubmitted(false);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantExperience('');
    setApplyingRole(role);
  };

  const handleApplicationSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantEmail.trim()) return;
    setApplicationSubmitted(true);
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="careers" className="bg-[#F4F7FB]">
      {/* Section 1: Careers Editorial Hero */}
      <section className="relative overflow-hidden bg-[#F4F7FB] pt-8 pb-16 lg:pt-12 lg:pb-22">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#113E6B]/80 hover:text-[#113E6B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              <span>Back to School Home</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 relative z-10">
              <p className="text-[13px] font-medium text-[#475569] tracking-wide mb-4 flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#113E6B]">Careers &amp; Talent</span>
                <span aria-hidden="true">·</span>
                <span>{SCHOOL_INFO.division}</span>
                <span aria-hidden="true">·</span>
                <span>Rosewood, Saskatoon</span>
              </p>

              <h1 className="font-display text-[clamp(2.45rem,4.5vw,3.95rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#113E6B] mb-6">
                Build a career rooted in{' '}
                <span className="relative inline-block">
                  <span className="relative z-10">purpose</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-1.5 h-3.5 bg-[#F5A623]/75 -z-0 rounded-sm"
                  />
                </span>{' '}
                &amp; belonging.
              </h1>

              <p className="text-[17px] leading-[1.7] text-[#1E293B]/85 max-w-[52ch] mb-8">
                Join dedicated educators, educational assistants, and child-care leaders serving
                Kindergarten to Grade 8 families at Colette Bourgonje School — or verify an official
                employment offer record instantly below.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToElement('open-positions')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#113E6B] text-[#F4F7FB] font-semibold text-[15px] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#0A2544] cursor-pointer"
                >
                  <span>Browse Open Positions</span>
                  <ArrowRight className="w-4 h-4 text-[#F5A623]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToElement('verify-offer')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[#113E6B]/28 text-[#113E6B] bg-[#FFFFFF] font-semibold text-[15px] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#113E6B] hover:bg-[#E2EAF2]/60 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                  <span>Verify Offer Letter</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-10 pt-8 border-t border-[#113E6B]/12">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#113E6B] tabular-nums">
                    {CAREER_OPENINGS.length}
                  </p>
                  <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-snug">
                    Active Rosewood openings
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#113E6B] tabular-nums">
                    K–8
                  </p>
                  <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-snug">
                    Collaborative school teams
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0284C7]">
                    Treaty 6
                  </p>
                  <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-snug">
                    Inclusive community values
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative pt-4 pb-8 lg:pl-8">
                <SunArcAccent className="hidden sm:block absolute -top-5 right-2 w-24 h-24 z-0 opacity-95" />
                <div
                  aria-hidden="true"
                  className="absolute top-12 right-0 sm:right-6 w-3/4 h-[82%] rounded-[2rem] bg-[#6BA4D9]/35 -z-0 translate-x-3 translate-y-3"
                />
                <div className="relative z-10 rounded-[1.75rem] overflow-hidden shadow-[0_24px_60px_-24px_rgba(35,75,60,0.28)] border border-[#113E6B]/10 aspect-[4/3]">
                  <EditorialPhoto
                    src={SCHOOL_IMAGES.envClassroom}
                    alt="Educator collaborating closely with elementary students around a sunlit classroom table"
                    priority
                    className="w-full h-full"
                    fallbackTitle="Teaching & Support Careers"
                  />
                </div>

                <div className="hidden sm:flex items-center gap-3 absolute bottom-2 left-0 lg:left-2 z-20 bg-[#FFFFFF]/95 backdrop-blur-sm px-5 py-3.5 rounded-2xl border border-[#113E6B]/12 shadow-[0_12px_32px_-12px_rgba(35,75,60,0.2)]">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-xl bg-[#F5A623] flex items-center justify-center text-[#113E6B]"
                  >
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-[#113E6B] leading-tight">
                      Join the Trailblazers Team
                    </p>
                    <p className="text-xs text-[#475569]">169 Olson Lane West · Saskatoon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Offer Letter Verification & Document Lookup */}
      <OfferLetterVerification />

      {/* Section 3: Why Work With Us (Editorial Band matching CommunityCouncilSection) */}
      <section className="py-18 lg:py-24 bg-[#F4F7FB]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="rounded-[2.25rem] bg-[#113E6B] text-[#F4F7FB] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <BotanicalSprig
              className="hidden md:block absolute -bottom-6 right-10 w-36 h-36 opacity-35 pointer-events-none"
              color="#F5A623"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start relative z-10">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F5A623]">
                  Life at Colette Bourgonje
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F4F7FB]">
                  A supportive staff culture where educators thrive.
                </h2>
                <p className="text-[16px] leading-[1.7] text-[#F4F7FB]/82">
                  Whether you are stepping into your first classroom, mentoring middle-years
                  leaders, or welcoming children before the morning bell, you are supported by
                  colleagues who care deeply about students and one another.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 pt-2">
                {CAREER_BENEFITS.map((item) => (
                  <div
                    key={item.title}
                    className="pt-5 border-t border-[#F4F7FB]/18 space-y-2"
                  >
                    <p className="font-display text-xs font-bold text-[#0284C7] tabular-nums">
                      {item.number}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#F4F7FB]">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#F4F7FB]/78">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Current Open Positions Directory */}
      <section
        id="open-positions"
        className="py-18 lg:py-26 bg-[#FFFFFF] border-t border-[#113E6B]/10"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#113E6B]/14">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#113E6B]/70 mb-3">
                Current Opportunities
              </p>
              <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#113E6B]">
                Open roles on our Rosewood campus.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter career openings by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E2EAF2] self-start md:self-auto"
            >
              {CAREER_FILTERS.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#113E6B] text-[#F4F7FB] shadow-xs'
                        : 'text-[#1E293B]/80 hover:text-[#113E6B]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#113E6B]/14 border-b border-[#113E6B]/14">
            {filteredOpenings.map((role) => {
              const isExpanded = expandedRoleId === role.id;
              return (
                <article key={role.id} className="py-7 sm:py-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                    <div className="lg:col-span-1">
                      <span className="font-display text-sm font-bold text-[#0284C7] tabular-nums">
                        {role.number}.
                      </span>
                    </div>

                    <div className="lg:col-span-7 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                        <span className="px-2.5 py-1 rounded-full bg-[#DCE8F5] text-[#113E6B]">
                          {role.category}
                        </span>
                        <span className="text-[#475569]">{role.employmentType}</span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-[#113E6B] leading-snug">
                        {role.title}
                      </h3>

                      <p className="text-[15.5px] leading-[1.7] text-[#1E293B]/82">
                        {role.summary}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#475569] pt-1">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                          {role.location}
                        </span>
                        <span>· {role.closingNote}</span>
                      </div>
                    </div>

                    <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setExpandedRoleId(isExpanded ? null : role.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#113E6B]/20 text-[#113E6B] bg-[#F4F7FB] text-sm font-semibold hover:bg-[#E2EAF2] transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'Role Details'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => openApplicationModal(role)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#113E6B] text-[#F4F7FB] text-sm font-semibold hover:bg-[#0A2544] transition-colors cursor-pointer"
                      >
                        <span>Apply Now</span>
                        <ArrowUpRight className="w-4 h-4 text-[#F5A623]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-6 lg:ml-[8.333333%] rounded-2xl bg-[#F4F7FB] border border-[#113E6B]/12 p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#113E6B]/75">
                          Key Responsibilities
                        </p>
                        <ul className="space-y-2.5">
                          {role.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1E293B]/85"
                            >
                              <Check
                                className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#113E6B]/75">
                          Qualifications &amp; Fit
                        </p>
                        <ul className="space-y-2.5">
                          {role.qualifications.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1E293B]/85"
                            >
                              <Check
                                className="w-4 h-4 text-[#113E6B] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Modal matching InteractiveModals design */}
      {applyingRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A2544]/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-apply-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setApplyingRole(null);
          }}
        >
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-[1.75rem] bg-[#FFFFFF] border border-[#113E6B]/15 shadow-2xl p-6 sm:p-9">
            <button
              type="button"
              onClick={() => setApplyingRole(null)}
              aria-label="Close application dialog"
              className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-[#F4F7FB] border border-[#113E6B]/12 flex items-center justify-center text-[#113E6B] hover:bg-[#E2EAF2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {applicationSubmitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#DCE8F5] text-[#113E6B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3
                  id="career-apply-title"
                  className="font-display text-2xl font-bold text-[#113E6B]"
                >
                  Application Received
                </h3>
                <p className="text-sm leading-relaxed text-[#475569] max-w-md mx-auto">
                  Thank you, <strong className="text-[#113E6B]">{applicantName}</strong>. Your
                  interest in <strong className="text-[#113E6B]">{applyingRole.title}</strong> has
                  been prepared for our Rosewood staffing team.
                </p>
                <button
                  type="button"
                  onClick={() => setApplyingRole(null)}
                  className="mt-2 inline-flex items-center px-6 py-2.5 rounded-xl bg-[#113E6B] text-[#F4F7FB] text-sm font-semibold hover:bg-[#0A2544] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplicationSubmit} className="space-y-5 pr-2">
                <div className="space-y-1.5 pb-3 border-b border-[#113E6B]/10">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                    {applyingRole.category}
                  </p>
                  <h3
                    id="career-apply-title"
                    className="font-display text-2xl font-bold text-[#113E6B] pr-8"
                  >
                    Apply for {applyingRole.title}
                  </h3>
                  <p className="text-xs text-[#475569]">{applyingRole.employmentType}</p>
                </div>

                <div>
                  <label
                    htmlFor="career-applicant-name"
                    className="block text-xs font-semibold text-[#113E6B] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="career-applicant-name"
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Alex Taylor"
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F7FB] border border-[#113E6B]/18 text-sm text-[#1E293B] placeholder:text-[#475569]/60 focus:border-[#113E6B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="career-applicant-email"
                      className="block text-xs font-semibold text-[#113E6B] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="career-applicant-email"
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="educator@example.ca"
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F7FB] border border-[#113E6B]/18 text-sm text-[#1E293B] placeholder:text-[#475569]/60 focus:border-[#113E6B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="career-applicant-phone"
                      className="block text-xs font-semibold text-[#113E6B] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="career-applicant-phone"
                      type="tel"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="306-555-0140"
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F7FB] border border-[#113E6B]/18 text-sm text-[#1E293B] placeholder:text-[#475569]/60 focus:border-[#113E6B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-applicant-notes"
                    className="block text-xs font-semibold text-[#113E6B] mb-1.5"
                  >
                    Teaching / Support Background &amp; Availability
                  </label>
                  <textarea
                    id="career-applicant-notes"
                    rows={4}
                    required
                    value={applicantExperience}
                    onChange={(e) => setApplicantExperience(e.target.value)}
                    placeholder="Share your certifications, grade-level experience, and availability..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F7FB] border border-[#113E6B]/18 text-sm text-[#1E293B] placeholder:text-[#475569]/60 focus:border-[#113E6B] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#113E6B] text-[#F4F7FB] text-sm font-semibold hover:bg-[#0A2544] transition-colors cursor-pointer"
                >
                  <span>Submit Application Inquiry</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F5A623]" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
