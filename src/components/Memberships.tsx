import { useState } from 'react';
import { Users, Building, Calendar, ExternalLink, Scale, BookOpen, Presentation, Trophy, Code2 } from 'lucide-react';

const memberships = [
  {
    organization: 'IEEE',
    fullName: 'Institute of Electrical and Electronics Engineers',
    role: 'Senior Member',
    description: 'Elevated to IEEE Senior Member grade on 30 May 2026 by 2026 IEEE President & CEO Mary Ellen Randall — a distinction held by only ~10% of IEEE\'s nearly half a million members, recognizing extensive experience, professional maturity, and documented achievements of significance.',
    memberSince: '2023',
    website: 'https://www.ieee.org',
  },
  {
    organization: 'ACM',
    fullName: 'Association for Computing Machinery',
    role: 'Member',
    description: 'The world\'s largest educational and scientific computing society, uniting computing educators, researchers, and professionals.',
    memberSince: '2023',
    website: 'https://www.acm.org',
  },
  {
    organization: 'IET',
    fullName: 'Institution of Engineering and Technology',
    role: 'Member',
    description: 'One of the world\'s largest engineering institutions, inspiring, informing and influencing the global engineering community.',
    memberSince: '2024',
    website: 'https://www.theiet.org',
  },
  {
    organization: 'Fremont ACM Chapter',
    fullName: 'ACM Professional Chapter - Fremont',
    role: 'Chapter Member',
    description: 'Local ACM professional chapter fostering computing innovation and community engagement in the Fremont area.',
    memberSince: '2024',
    website: 'https://www.acm.org',
  },
  {
    organization: 'EDUCAUSE',
    fullName: 'EDUCAUSE',
    role: 'Member',
    description: 'A nonprofit association helping higher education elevate the impact of IT through resources, community, and professional development.',
    memberSince: '2025',
    website: 'https://www.educause.edu',
  },
  {
    organization: 'The AI Collective',
    fullName: 'The AI Collective — Silver Spring, MD Chapter',
    role: 'Chapter Co-Lead',
    description: 'Co-leading the Silver Spring, MD chapter — organizing local meetups, talks, and collaborative gatherings for AI builders, researchers, and practitioners across the Maryland / DMV region.',
    memberSince: '2026',
    website: 'https://www.aicollective.com/chapters/silverspring-md',
  },
  {
    organization: 'CAIDP',
    fullName: 'Center for AI and Digital Policy',
    role: 'Research Group Member & AI Policy Certificate Graduate — Fall 2026',
    description: 'Research Group Member in the Fall 2026 AI Policy Clinic, graduating with the CAIDP AI Policy Certificate on 30 November 2026. Part of a global network of more than 2,000 policy advocates across 130 countries. The program focuses on AI governance, the EU AI Act, democratic values, data protection, fairness, and human-rights-centered technology policy.',
    memberSince: '2026',
    website: 'https://www.caidp.org',
  },
];

type ActivityCategory = 'review' | 'hackathon';

const judgingActivities: Array<{
  type: string;
  organization: string;
  description: string;
  icon: typeof BookOpen;
  category: ActivityCategory;
  website?: string;
}> = [
  {
    type: 'Journal Reviewer',
    organization: 'IEEE Access',
    description: 'Peer reviewer for IEEE Access, evaluating manuscripts on AI, cybersecurity, and emerging technologies.',
    icon: BookOpen,
    category: 'review',
  },
  {
    type: 'Conference Reviewer',
    organization: 'IEEE GCWCN',
    description: 'Technical program committee member reviewing submissions for IEEE Global Conference on Wireless Computing and Networking.',
    icon: Presentation,
    category: 'review',
  },
  {
    type: 'Technical Program Committee Reviewer',
    organization: 'IEEE ISEC 2026',
    description: 'Program Committee Member & Technical Program Committee Reviewer for the 16th IEEE Integrated STEM Education Conference (ISEC 2026), Princeton University, McDonnell Hall, NJ, USA — March 14, 2026. Listed on the official ISEC 2026 committee roster.',
    icon: Presentation,
    category: 'review',
    website: 'https://ewh.ieee.org/conf/stem/committee.html',
  },
  {
    type: 'Technical Program Committee Member',
    organization: 'IEEE Cluster 2026',
    description: 'Applications, Algorithms, and Libraries Papers Committee Member for the IEEE International Conference on Cluster Computing 2026. Reviewing submissions on parallel and distributed computing, scalable algorithms, and HPC applications.',
    icon: Presentation,
    category: 'review',
    website: 'https://clustercomp.org/2026/',
  },
  {
    type: 'Poster Committee Member',
    organization: 'IEEE Cluster 2026',
    description: 'Invited by Arnab K. Paul to serve on the Poster Review Committee for the IEEE International Conference on Cluster Computing 2026, reviewing poster submissions and helping curate the poster track for the conference program.',
    icon: Users,
    category: 'review',
    website: 'https://clustercomp.org/2026/posters/',
  },
  {
    type: 'Organizer & Program Committee Member',
    organization: 'ICEB 2026',
    description: 'Organizer and Technical Program Committee Member for the International Conference on Edge Computing & Blockchain (ICEB 2026). Listed on the official organizing committee roster.',
    icon: Users,
    category: 'review',
    website: 'https://icebumd-conf.com/committee',
  },
  {
    type: 'Poster Chair',
    organization: 'IEEE Baltimore Technical Colloquium 2026',
    description: 'Poster Chair and Organizing Committee Member for the 2026 IEEE Baltimore Section Technical Colloquium, coordinating the poster track, reviewing submissions, and supporting on-site presentation logistics. Listed on the official colloquium committee page.',
    icon: Users,
    category: 'review',
    website: 'https://site.ieee.org/baltimore/technical-colloquium-landing-page/colloquium-committee/',
  },
  {
    type: 'Ambassador',
    organization: 'IEEE YESIST12 2026',
    description: 'Selected Ambassador promoting IEEE YESIST12 at regional and global levels, creating awareness among students and institutions, and encouraging project submissions.',
    icon: Users,
    category: 'review',
    website: 'https://ieeeyesist12.org/index.html',
  },
  {
    type: 'STEM Mentor',
    organization: 'Harding Elementary — Gifted & Talented Program',
    description: 'Volunteer mentor for the Gifted and Talented enrichment program at Warren G. Harding Elementary School (Kenilworth Public Schools, NJ), providing subject-matter guidance and project-based mentorship to 5th-grade students through the Engineering Tomorrow / TryEngineering Together platform — fostering critical thinking and advanced STEM skills beyond the standard curriculum.',
    icon: Users,
    category: 'review',
    website: 'https://app.tryengineeringtogether.com/',
  },
  {
    type: 'Industry Mentor',
    organization: 'IEEE CS USF × FWCS Mentorship 2026',
    description: 'Invited industry mentor for the 2026 Spring IEEE Computer Society USF × FWCS Mentorship Program, pairing IEEE industry experts with high-performing students in Computer Science, AI, and Cybersecurity to support academic growth, technical development, and industry readiness.',
    icon: Users,
    category: 'review',
    website: 'https://ieeecsusf.com/mentorship/',
  },
  {
    type: 'Reviewer & Judge — 2026 Annual Awards Cycle',
    organization: 'IEEE Computer Society — Awards & Recognitions Committee',
    description: 'Invited by Andrew Seely (Vice President, Membership and Geographic Activities) to serve as a reviewer and judge for the IEEE Computer Society 2026 Annual Awards Cycle. Selected from a pool of over 150 members and assigned to the Richard E. Merwin Student Scholarship program (Orange Team) as an expert judge to review and score nominations from around the world, evaluating student leadership, academic achievement, and IEEE-CS chapter contributions.',
    icon: Trophy,
    category: 'review',
    website: 'https://ieee.secure-platform.com/a/page/society_awards/computersocietyawards',
  },
  {
    type: 'Conference Reviewer',
    organization: 'IEEE ICASSP 2026',
    description: 'Invited reviewer for the IEEE International Conference on Acoustics, Speech, and Signal Processing (ICASSP 2026), serving on Technical Committee 2: Machine Learning for Signal Processing [ML]. Evaluating submissions across deep learning models, trustworthy and federated machine learning, and applications of ML to signal processing.',
    icon: Presentation,
    category: 'review',
    website: 'https://2026.ieeeicassp.org/',
  },
  {
    type: 'TPC Reviewer & Organizing Committee Member',
    organization: 'RSAA 2026 (Equersa)',
    description: 'Technical Program Committee Reviewer and Organizing Committee Member for the Equersa family of research software conferences — Research Software Asia Australia (RSAA), Research Software Africa (RSA), and Research Software Latinoamérica (RSLA) — supporting paper review via Microsoft CMT and contributing to cross-conference organizing across research software engineering, computational science, and open research infrastructure.',
    icon: Users,
    category: 'review',
    website: 'https://rseaa.org',
  },
  {
    type: 'TPC Reviewer',
    organization: 'IEEE GAISS 2026',
    description: 'Technical Program Committee Reviewer for the IEEE Conference on Generative AI for Secure Systems (GAISS 2026), evaluating double-blind submissions across adversarial robustness, secure generative models, DevSecOps, agentic AI security, and trustworthy AI for critical infrastructure.',
    icon: Presentation,
    category: 'review',
    website: 'https://gaiss.info/',
  },
  {
    type: 'Technical Committee Reviewer',
    organization: 'RSAfrica 2026',
    description: 'Technical Committee Reviewer for the Research Software Africa Conference (RSAfrica 2026), evaluating submissions on research software engineering, computational science, and open research infrastructure across the African research community.',
    icon: BookOpen,
    category: 'review',
    website: 'https://www.research-software-africa.org/',
  },
  {
    type: 'Technical Committee Reviewer',
    organization: 'IEEE RCSM 2025',
    description: 'Technical Committee Reviewer for the IEEE International Conference on Recent Computational Science and Mathematics (RCSM 2025).',
    icon: Presentation,
    category: 'review',
    website: 'https://www.rcsm2025.com/',
  },
  {
    type: 'Technical Committee Reviewer',
    organization: 'ICDAM 2025',
    description: 'Technical Committee Reviewer for the International Conference on Data Analytics and Management (ICDAM 2025), reviewing submissions across data science, analytics, and applied machine learning.',
    icon: Presentation,
    category: 'review',
    website: 'https://www.icdam-conf.com/',
  },
  {
    type: 'Technical Committee Reviewer',
    organization: 'ICCIDSDT 2026',
    description: 'Technical Committee Reviewer for the International Conference on Computational Intelligence, Data Science, and Digital Transformation (ICCIDSDT 2026), hosted by Maulana Azad National Urdu University (MANUU).',
    icon: Presentation,
    category: 'review',
    website: 'https://manuu.edu.in/ICCIDSDT2026/',
  },
  {
    type: 'Technical Committee Reviewer',
    organization: 'ICCISD 2026',
    description: 'Technical Committee Reviewer for the International Conference on Computational Intelligence and Sustainable Development (ICCISD 2026), evaluating submissions on AI, sustainability, and emerging digital technologies.',
    icon: Presentation,
    category: 'review',
    website: 'https://iccisd.com/',
  },
  {
    type: 'Awards Judge',
    organization: '2025 Stratus Award for Cloud Computing',
    description: 'Judge for the 2025 Stratus Awards for Cloud Computing, presented by Business Intelligence Group, recognizing companies, products, and people leading innovation in cloud computing.',
    icon: Trophy,
    category: 'review',
    website: 'https://www.bintelligence.com/awards/stratus-award-for-cloud-computing',
  },
  {
    type: 'Proposal Reviewer',
    organization: 'EDUCAUSE Annual Conference 2026',
    description: 'Proposal reviewer for the 2026 EDUCAUSE Annual Conference, evaluating session submissions on higher education IT, digital transformation, and emerging technologies.',
    icon: BookOpen,
    category: 'review',
    website: 'https://events.educause.edu/annual-conference',
  },
  {
    type: 'Cybersecurity Volunteer',
    organization: 'HackSpaceCon 2026',
    description: 'Cybersecurity volunteer at HackSpaceCon 2026, the premier space cybersecurity conference at Kennedy Space Center Visitor Complex. Supporting CTF operations, workshop logistics, and on-site coordination for the space-focused offensive and defensive security community.',
    icon: Users,
    category: 'hackathon',
    website: 'https://www.hackspacecon.com/',
  },
  {
    type: 'Hackathon Mentor',
    organization: 'Bitcamp 2026',
    description: 'Mentor at Bitcamp 2026, the University of Maryland\'s flagship 36-hour hackathon hosted by Technica & Bitcamp at Reckord Armory, College Park (April 10–12, 2026). Guiding student teams on technical implementation, architecture, and project execution.',
    icon: Users,
    category: 'hackathon',
    website: 'https://innovate.umd.edu/resources/bitcamp',
  },
  {
    type: 'Expert Judge',
    organization: 'Israeli-Indian Healthcare Hackathon 2025',
    description: 'Served as Expert Judge for the international healthcare technology hackathon co-hosted by Thapar Institute, Tel Aviv University, and University of Haifa.',
    icon: Trophy,
    category: 'hackathon',
    website: 'https://www.israeli-indian-hackathon.org/#judges',
  },
  {
    type: 'Hackathon Judge',
    organization: 'HackDavis 2026',
    description: 'Judge at HackDavis 2026, UC Davis\'s premier collegiate hackathon focused on social good. Evaluating student projects on innovation, technical execution, and real-world impact.',
    icon: Trophy,
    category: 'hackathon',
    website: 'https://hackdavis.io/',
  },
  {
    type: 'VIP Judge',
    organization: 'Mouse Emoti-Con 2026',
    description: 'Invited VIP Judge for Mouse\'s flagship Emoti-Con youth innovation competition, evaluating final-round pitches from middle and high school students in the AI League program on social impact, technical skill, and innovation. Hosted at Amazon HQ, 12 W 39th St, New York, NY — May 20, 2026 (9:30 AM – 1:00 PM).',
    icon: Trophy,
    category: 'hackathon',
    website: 'https://mouse.org/',
  },
  {
    type: 'Invited Participant',
    organization: '2nd SmallAI Hackathon 2026',
    description: 'Invited to the 2nd SmallAI Hackathon 2026 — an international online hackathon organized by the Bluffdale ACM Chapter (Salt Lake County, Silicon Slopes, Utah, USA) on April 18–19, 2026 — focused on building solutions across AI, ML, and cybersecurity.',
    icon: Code2,
    category: 'hackathon',
    website: 'https://smallai2026.thescrs.org/',
  },
  {
    type: 'Hackathon Judge',
    organization: 'HackBI 2026',
    description: 'Invited Judge for HackBI, a student-organized hackathon hosted by BASIS Independent Silicon Valley, evaluating high school student projects on technical execution, creativity, and impact.',
    icon: Trophy,
    category: 'hackathon',
    website: 'https://hackbi.org/',
  },
  {
    type: 'Hackathon Judge',
    organization: 'Tech Competitions',
    description: 'Judge for hackathons and coding competitions, evaluating innovation, technical implementation, and presentation.',
    icon: Trophy,
    category: 'hackathon',
  },
];

const getOrgStyle = (org: string) => {
  if (org === 'IEEE' || org.includes('IEEE')) {
    return 'bg-blue-600/20 text-blue-400 border-blue-500/30';
  }
  if (org.includes('ACM')) {
    return 'bg-primary/20 text-primary border-primary/30';
  }
  if (org === 'IET') {
    return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
  }
  if (org === 'EDUCAUSE') {
    return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
  }
  if (org.includes('AI Collective')) {
    return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
  }
  return 'bg-secondary text-muted-foreground border-border';
};

type ActivityFilter = 'all' | 'review' | 'hackathon';

const renderActivityCard = (activity: typeof judgingActivities[number], index: number) => {
  const IconComponent = activity.icon;
  return (
    <article
      key={index}
      className="p-6 bg-card rounded-xl border border-border card-hover group"
    >
      <div className="flex flex-col items-center text-center gap-4">
        <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
          <IconComponent className="w-7 h-7 text-primary" />
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold border border-primary/30">
            {activity.type}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getOrgStyle(activity.organization)}`}>
            {activity.organization}
          </span>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {activity.description}
        </p>

        {activity.website && (
          <a
            href={activity.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline mt-2"
          >
            <ExternalLink className="w-4 h-4" />
            View Official Page
          </a>
        )}
      </div>
    </article>
  );
};

export const Memberships = () => {
  const [hackathonFilter, setHackathonFilter] = useState<'all' | 'mentor' | 'judge'>('all');

  const reviewActivities = judgingActivities.filter((a) => a.category === 'review');
  const hackathonActivities = judgingActivities.filter((a) => a.category === 'hackathon');
  const filteredHackathons = hackathonActivities.filter((a) => {
    if (hackathonFilter === 'all') return true;
    if (hackathonFilter === 'mentor') return /mentor/i.test(a.type);
    return /judge/i.test(a.type);
  });

  const filterChips: Array<{ id: typeof hackathonFilter; label: string }> = [
    { id: 'all', label: `All (${hackathonActivities.length})` },
    { id: 'mentor', label: 'Mentoring' },
    { id: 'judge', label: 'Judging' },
  ];

  return (
    <section id="memberships" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Memberships & <span className="gradient-text">Judging</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional affiliations and peer review contributions
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </div>

        {/* Memberships */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Professional Memberships
            <span className="ml-2 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/30">
              {memberships.length}
            </span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {memberships.map((membership, index) => (
              <article
                key={index}
                className="p-6 bg-card rounded-xl border border-border card-hover group text-center"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
                    <Users className="w-7 h-7 text-primary" />
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${getOrgStyle(membership.organization)}`}>
                      <Building className="w-3 h-3" />
                      {membership.organization}
                    </span>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/20">
                      {membership.role}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                      {membership.fullName}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {membership.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 px-3 py-2 rounded-lg border border-border/50">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="font-medium">Member since {membership.memberSince}</span>
                  </div>

                  <a
                    href={membership.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline mt-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Organization
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Peer Review */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Scale className="w-5 h-5 text-primary" />
            Peer Review & Judging
            <span className="ml-2 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/30">
              {reviewActivities.length}
            </span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {reviewActivities.map((activity, index) => renderActivityCard(activity, index))}
          </div>
        </div>

        {/* Hackathons */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
              <Code2 className="w-5 h-5 text-primary" />
              Hackathons
              <span className="ml-2 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/30">
                {hackathonActivities.length}
              </span>
            </h3>
            <div
              role="tablist"
              aria-label="Filter hackathon roles"
              className="inline-flex items-center gap-1 p-1 bg-secondary/50 border border-border rounded-full self-start sm:self-auto"
            >
              {filterChips.map((chip) => {
                const active = hackathonFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setHackathonFilter(chip.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredHackathons.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-8">
              No hackathon roles match this filter.
            </p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {filteredHackathons.map((activity, index) => renderActivityCard(activity, index))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
