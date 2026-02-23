import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Clock, CalendarDays, Circle } from 'lucide-react';
type Status = 'completed' | 'ongoing' | 'upcoming';
type RoadmapEntry = {
  program: string;
  description: string;
  status: Status;
  month: string;
};
type YearMilestone = {
  year: string;
  entries: RoadmapEntry[];
};
type ProgramRoadmap = {
  id: string;
  name: string;
  accent: string;
  milestones: YearMilestone[];
};
const roadmaps: ProgramRoadmap[] = [
{
  id: 'digital',
  name: 'Digital Skills & Empowerment',
  accent: '#F0A500',
  milestones: [
  {
    year: '2024',
    entries: [
    {
      program: 'Pilot Tech Bootcamp',
      description:
      'First cohort of 30 youth trained in Web Development and UI/UX Design over 8 weeks in Lagos.',
      status: 'completed',
      month: 'Mar 2024'
    },
    {
      program: 'Digital Marketing Workshop',
      description:
      'One-day intensive workshop on social media marketing and content creation for 50 participants.',
      status: 'completed',
      month: 'Jul 2024'
    },
    {
      program: 'AI Literacy Awareness Drive',
      description:
      'Community sensitization on AI tools and their applications for youth employment.',
      status: 'completed',
      month: 'Nov 2024'
    }]

  },
  {
    year: '2025',
    entries: [
    {
      program: 'Data Analytics Cohort',
      description:
      'Structured 10-week program training 50 youth in data analysis using Excel, SQL, and Power BI.',
      status: 'ongoing',
      month: 'Feb 2025'
    },
    {
      program: 'Freelancing & Career Launchpad',
      description:
      'Mentorship and portfolio-building program connecting graduates to freelance opportunities.',
      status: 'ongoing',
      month: 'May 2025'
    },
    {
      program: 'Youth Tech Enterprise Incubator',
      description:
      'Supporting 10 youth-led tech startups with seed mentorship and business development resources.',
      status: 'upcoming',
      month: 'Sep 2025'
    }]

  },
  {
    year: '2026',
    entries: [
    {
      program: 'Regional Digital Skills Summit',
      description:
      'Multi-state summit bringing together graduates, employers, and policymakers to celebrate impact.',
      status: 'upcoming',
      month: 'Q1 2026'
    },
    {
      program: 'Advanced AI & Emerging Tech Program',
      description:
      'Advanced cohort covering machine learning, prompt engineering, and AI product development.',
      status: 'upcoming',
      month: 'Q3 2026'
    }]

  }]

},
{
  id: 'health',
  name: 'Health & Menstrual Dignity',
  accent: '#2E7D32',
  milestones: [
  {
    year: '2024',
    entries: [
    {
      program: 'School Outreach Campaign',
      description:
      'Visited 5 secondary schools in Lagos, reaching 200+ girls with menstrual hygiene education.',
      status: 'completed',
      month: 'Apr 2024'
    },
    {
      program: 'Sanitary Pad Distribution Drive',
      description:
      'Distributed sustainable sanitary kits to 150 girls in underserved communities.',
      status: 'completed',
      month: 'Aug 2024'
    },
    {
      program: 'PCOS & Reproductive Health Seminar',
      description:
      'Awareness seminar for girls and women on managing PCOS and understanding reproductive health.',
      status: 'completed',
      month: 'Oct 2024'
    }]

  },
  {
    year: '2025',
    entries: [
    {
      program: 'Menstrual Health Clubs Launch',
      description:
      'Establishing peer-led Menstrual Health Clubs in 8 schools to sustain health education.',
      status: 'ongoing',
      month: 'Jan 2025'
    },
    {
      program: 'WASH Facility Partnership',
      description:
      'Partnering with 3 schools to install proper water, sanitation, and hygiene facilities.',
      status: 'ongoing',
      month: 'Apr 2025'
    },
    {
      program: 'Fistula Awareness & Referral Program',
      description:
      'Community sensitization on Obstetric Fistula and connecting survivors to care pathways.',
      status: 'upcoming',
      month: 'Aug 2025'
    }]

  },
  {
    year: '2026',
    entries: [
    {
      program: 'Youth Menstrual Health Enterprise',
      description:
      'Training and funding youth-led businesses producing and distributing affordable sanitary products.',
      status: 'upcoming',
      month: 'Q2 2026'
    },
    {
      program: 'State-Level Health Policy Advocacy',
      description:
      'Engaging state ministries of health to integrate MHM into school curricula.',
      status: 'upcoming',
      month: 'Q4 2026'
    }]

  }]

},
{
  id: 'gbv',
  name: 'GBV & Advocacy',
  accent: '#C41E3A',
  milestones: [
  {
    year: '2024',
    entries: [
    {
      program: 'Community Sensitization Campaign',
      description:
      'Reached 500+ community members across 3 LGAs with GBV awareness campaigns in schools and markets.',
      status: 'completed',
      month: 'May 2024'
    },
    {
      program: 'Safe Space Pilot — Lagos',
      description:
      'Opened the first confidential safe space for GBV survivors with trained counselors.',
      status: 'completed',
      month: 'Sep 2024'
    }]

  },
  {
    year: '2025',
    entries: [
    {
      program: 'Survivor Support & Referral Network',
      description:
      'Establishing formal referral pathways connecting survivors to legal aid, medical, and psychosocial support.',
      status: 'ongoing',
      month: 'Feb 2025'
    },
    {
      program: 'Faith & Community Leaders Dialogue',
      description:
      'Engaging religious and traditional leaders to champion GBV prevention in their communities.',
      status: 'ongoing',
      month: 'Jun 2025'
    },
    {
      program: 'Youth Advocacy Training',
      description:
      'Training 50 young advocates to lead GBV sensitization in their own communities.',
      status: 'upcoming',
      month: 'Oct 2025'
    }]

  },
  {
    year: '2026',
    entries: [
    {
      program: 'Policy Brief & Legislative Engagement',
      description:
      'Presenting evidence-based policy recommendations to state and national legislators.',
      status: 'upcoming',
      month: 'Q1 2026'
    },
    {
      program: 'National GBV Awareness Summit',
      description:
      'Hosting a national summit bringing together NGOs, government, and survivors to drive systemic change.',
      status: 'upcoming',
      month: 'Q3 2026'
    }]

  }]

}];

const statusConfig: Record<
  Status,
  {
    label: string;
    icon: React.ElementType;
    color: string;
    bg: string;
  }> =
{
  completed: {
    label: 'Completed',
    icon: CheckCircle2,
    color: '#2E7D32',
    bg: '#2E7D3215'
  },
  ongoing: {
    label: 'Ongoing',
    icon: Clock,
    color: '#F0A500',
    bg: '#F0A50015'
  },
  upcoming: {
    label: 'Upcoming',
    icon: Circle,
    color: '#9CA3AF',
    bg: '#F3F4F6'
  }
};
export function ProgramJourney() {
  const [activeTab, setActiveTab] = useState(roadmaps[0].id);
  const activeProgram = roadmaps.find((p) => p.id === activeTab) || roadmaps[0];
  return (
    <section className="py-20 lg:py-28 bg-[#faf9f7] overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-[#F0A500] font-semibold tracking-wider uppercase text-sm">
            Program Roadmap
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#8B1A1A] mt-3 mb-6 font-playfair">
            Our Journey of Change
          </h2>
          <p className="text-lg text-gray-600">
            A chronological view of the programs we've conducted, what's
            currently running, and what's on the horizon.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          {(
          Object.entries(statusConfig) as [
            Status,
            (typeof statusConfig)[Status]][]).

          map(([key, cfg]) =>
          <div
            key={key}
            className="flex items-center gap-2 text-sm text-gray-600">

              <cfg.icon
              className="w-4 h-4"
              style={{
                color: cfg.color
              }} />

              <span>{cfg.label}</span>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {roadmaps.map((program) =>
          <button
            key={program.id}
            onClick={() => setActiveTab(program.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border-2`}
            style={{
              backgroundColor:
              activeTab === program.id ? program.accent : 'transparent',
              borderColor:
              activeTab === program.id ? program.accent : '#E5E7EB',
              color: activeTab === program.id ? '#fff' : '#6B7280',
              transform:
              activeTab === program.id ? 'scale(1.05)' : 'scale(1)',
              boxShadow:
              activeTab === program.id ?
              `0 4px 14px ${program.accent}40` :
              'none'
            }}>

              {program.name}
            </button>
          )}
        </div>

        {/* Roadmap Timeline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProgram.id}
            initial={{
              opacity: 0,
              y: 16
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -16
            }}
            transition={{
              duration: 0.35
            }}
            className="relative">

            {/* Vertical spine line */}
            <div className="absolute left-[88px] sm:left-[100px] top-0 bottom-0 w-0.5 bg-gray-200 hidden sm:block" />

            <div className="space-y-12">
              {activeProgram.milestones.map((milestone, mIdx) =>
              <motion.div
                key={milestone.year}
                initial={{
                  opacity: 0,
                  x: -10
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                transition={{
                  delay: mIdx * 0.1 + 0.1
                }}
                className="relative">

                  {/* Year Badge */}
                  <div className="flex items-start gap-4 sm:gap-6 mb-6">
                    <div
                    className="flex-shrink-0 w-16 sm:w-20 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold z-10 relative shadow-md"
                    style={{
                      backgroundColor: activeProgram.accent
                    }}>

                      {milestone.year}
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <CalendarDays className="w-4 h-4 text-gray-400" />
                      <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">
                        {
                      milestone.entries.filter(
                        (e) => e.status === 'completed'
                      ).length
                      }{' '}
                        completed
                        {milestone.entries.filter((e) => e.status === 'ongoing').
                      length > 0 &&
                      ` · ${milestone.entries.filter((e) => e.status === 'ongoing').length} ongoing`}
                        {milestone.entries.filter(
                        (e) => e.status === 'upcoming'
                      ).length > 0 &&
                      ` · ${milestone.entries.filter((e) => e.status === 'upcoming').length} upcoming`}
                      </span>
                    </div>
                  </div>

                  {/* Entries */}
                  <div className="sm:pl-28 space-y-4">
                    {milestone.entries.map((entry, eIdx) => {
                    const cfg = statusConfig[entry.status];
                    const StatusIcon = cfg.icon;
                    return (
                      <motion.div
                        key={eIdx}
                        initial={{
                          opacity: 0,
                          y: 8
                        }}
                        animate={{
                          opacity: 1,
                          y: 0
                        }}
                        transition={{
                          delay: mIdx * 0.1 + eIdx * 0.08 + 0.2
                        }}
                        className={`relative bg-white rounded-xl p-5 border shadow-sm flex gap-4 items-start ${entry.status === 'upcoming' ? 'opacity-70' : ''}`}
                        style={{
                          borderLeftWidth: '3px',
                          borderLeftColor: activeProgram.accent
                        }}>

                          {/* Dot on spine (desktop) */}
                          <div
                          className="absolute -left-[2.05rem] top-5 w-3 h-3 rounded-full border-2 bg-white hidden sm:block"
                          style={{
                            borderColor: activeProgram.accent
                          }} />


                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <h3 className="text-base font-bold text-[#8B1A1A] font-playfair">
                                {entry.program}
                              </h3>
                              <span
                              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full"
                              style={{
                                color: cfg.color,
                                backgroundColor: cfg.bg
                              }}>

                                <StatusIcon className="w-3 h-3" />
                                {cfg.label}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              {entry.description}
                            </p>
                          </div>

                          <div className="flex-shrink-0 text-xs text-gray-400 font-medium whitespace-nowrap pt-0.5">
                            {entry.month}
                          </div>
                        </motion.div>);

                  })}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>);

}