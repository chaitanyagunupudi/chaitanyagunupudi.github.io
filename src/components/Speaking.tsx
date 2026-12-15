import { Mic, Calendar, ExternalLink, Building, Video } from 'lucide-react';

const talks = [
  {
    title: 'Confidence-Aware AI in Higher Ed: Practical Design for Trustworthy Campus Systems',
    event: 'URI Tech Day 2026',
    organization: 'University of Rhode Island',
    role: 'Speaker',
    date: 'August 27, 2026 · 10:30–10:55 AM EDT',
    format: 'Virtual / Hybrid · URI Tech Day Platform',
    description:
      'Selected presenter at URI Tech Day 2026. Session covers confidence-aware design patterns for AI systems deployed in higher education — including uncertainty quantification, human-in-the-loop guardrails, and failure-mode mitigation strategies to keep student-facing and administrative AI systems safe when models are wrong. Final speaker setup includes the Tech Day app (access code TECHDAY2026), Zoom session hosting, moderator support, and recording release coordination.',
    url: 'https://its.uri.edu/tls/tech-day/',
    upcoming: true,
  },
  {
    title: 'From Manual Chaos to Autonomous Identity: AI-Driven Certificate Lifecycle Management at Scale and the Post-Quantum Deadline Every IAM Team Is Already Behind On',
    event: 'Identity Week America 2026',
    organization: 'Terrapinn',
    role: 'Speaker',
    date: 'September 3, 2026 · 3:00–3:20 PM',
    format: 'In-Person · Walter E. Washington Convention Center, Hall D, Washington, D.C.',
    description:
      'A practitioner\'s account of deploying AI-driven certificate lifecycle automation across 8,707 TLS certificates, 153 domains, and 39 departments serving 40,000+ users — achieving a 64% reduction in helpdesk tickets and zero certificate-related outages since deployment. The session also addresses the post-quantum cryptography mandate under Executive Order 14412 and the NIST FIPS 203/204/205 transition, covering crypto-agile architecture and why AI-driven certificate management is the only operationally realistic path to post-quantum migration at scale.',
    url: 'https://www.terrapinn.com/exhibition/identity-week-america/speaker-chaitanya-GUNUPUDI.stm',
    upcoming: true,
  },
  {
    title: "Securing Artificial Intelligence Infrastructure in the Era of Autonomous Systems",
    event: 'EDUCAUSE Annual Conference 2026',
    organization: 'EDUCAUSE',
    role: 'Breakout Session Presenter',
    date: 'September 30, 2026 · 10:45–11:30 AM MT',
    format: 'In-Person · Colorado Convention Center, Denver, CO',
    description:
      'Accepted breakout session at the EDUCAUSE Annual Conference 2026 in Denver. The session examines how higher education institutions can secure AI infrastructure as autonomous systems become embedded across campus operations — covering threat modeling, governance, identity and access controls for AI workloads, and risk-aware deployment patterns for autonomous agents in academic environments.',
    url: 'https://events.educause.edu/annual-conference/attend/in-person-conference-registration',
    upcoming: true,
  },
{
    title: "The Engineer's Paradox: Why Building AI Systems Made Me Argue Harder for the Liberal Arts",
    event: 'AI and the Liberal Arts Symposium',
    organization: 'Connecticut College',
    role: 'Speaker',
    date: 'October 17, 2026 · 10:20–11:20 AM EDT',
    format: 'In-Person · Blaustein 208, Connecticut College, New London, CT',
    description:
      'Seven years of designing enterprise cloud and AI platforms for higher education and healthcare has produced an unexpected conviction: the more capable these systems become, the more indispensable the liberal arts skills they cannot replicate. This session names the paradox directly — the tools that automate writing also raise the bar on judgment about what should be written, and the models that summarize at scale make source criticism a survival skill, not a humanities luxury. Drawing on three production case studies — advising, hiring, and public communication — the talk traces where AI fails, why it fails in those specific places, and how that maps onto the disciplinary strengths of a liberal arts curriculum. Participants leave with a shared vocabulary for talking to students and employers about the work AI cannot do and the work it makes more valuable.',
    url: 'https://aiandtheliberalarts.sched.com/list/simple',
    upcoming: true,
  },
  {
    title: 'From Manual to Automated: Security and Identity Workflows in Higher Ed',
    event: 'Internet2 Community Exchange 2026 (CommEX26)',
    organization: 'Internet2',
    role: 'Presenter',
    date: 'April 13–16, 2026',
    format: 'In-Person · Chicago, IL',
    description:
      'Presented UMD\'s AI-powered InCommon federation management platform (certai.dev.umd.edu) at the Internet2 Community Exchange 2026. Covered zero-trust mediation, automated certificate lifecycle across 8,707 certs / 153 domains / 39 departments, 64% ServiceNow ticket reduction, and the Sectigo→CertiNext migration roadmap for InCommon\'s 1,000+ member institutions.',
    url: 'https://internet2.edu/community-exchange/',
    upcoming: false,
  },
  {
    title: 'AI-Driven Identity and Access Management: A Systematic Review and Secure Authentication Framework',
    event: 'Designing the Future of Digital Systems — Tech Talk Series',
    organization: 'Fremont ACM Chapter',
    role: 'Invited Speaker',
    date: 'January 24, 2026',
    format: 'In-Person · Fremont, CA',
    description:
      'Invited speaker at the Fremont ACM Chapter\'s Tech Talk series, delivering a session on AI-driven Identity and Access Management — covering a systematic review of IAM literature and a proposed secure authentication framework spanning AI, quantum, blockchain, and cloud-native systems.',
    url: 'https://fremont.acm.org/',
    upcoming: false,
  },
  {
    title: 'AI-Powered Secure Cloud Platforms for Higher Education and Public Sector Modernization',
    event: '2026 IEEE Region 1 & Region 2 Student Activities Conference (SAC)',
    organization: 'IEEE Region 1 & Region 2',
    role: 'Presenter',
    date: 'March 20–21, 2026',
    format: 'In-Person · Rowan University, NJ',
    description:
      'Presented research on AI-powered secure cloud platforms applied to higher education and public sector modernization at the 2026 IEEE Region 1 & Region 2 Student Activities Conference, hosted at Rowan University. Recognized with an award certificate from the SAC 2026 Planning Committee.',
    url: 'https://r1.ieee.org/',
    upcoming: false,
  },
  {
    title: 'When AI Gets It Wrong: Confidence-Aware Design for Safer Campus Systems',
    event: 'EDUCAUSE Symposium — Risk Management: Identifying, Understanding, and Mitigating Cybersecurity and Privacy Risks (Day 2)',
    organization: 'EDUCAUSE',
    role: 'Invited Speaker',
    date: 'June 24, 2026 · 1:50–2:10 PM ET',
    format: 'Virtual',
    description:
      'Invited speaker at the EDUCAUSE Symposium on Risk Management in higher education. Session focuses on confidence-aware design patterns for AI systems deployed on campus — covering uncertainty quantification, human-in-the-loop guardrails, and failure-mode mitigation strategies to keep student-facing and administrative AI systems safe when models are wrong.',
    url: 'https://events.educause.edu/',
    upcoming: true,
  },
  {
    title: 'Building Secure DevSecOps Architectures for AI and LLM Workloads',
    event: 'GDG Hudson HVTech — Virtual Show & Tell',
    organization: 'Google Developer Group (GDG) Hudson',
    role: 'Invited Speaker',
    date: 'April 23, 2026 · 6:00–7:30 PM',
    format: 'Virtual',
    description:
      'Invited talk on practical patterns for securing AI/LLM pipelines: supply-chain integrity for models and prompts, runtime guardrails, secrets and identity for agentic systems, and CI/CD controls that scale across multi-tenant inference platforms.',
    url: 'https://gdg.community.dev/events/details/google-gdg-hudson-presents-hvtech-virtual-building-secure-devsecops-architectures-for-ai-and-llm-workloads/cohost-gdg-hudson/',
    upcoming: true,
  },
  {
    title: 'From Overwhelmed to Optimized: AI & Digital Tools for Everyday Higher Ed Work',
    event: 'USM Professional Development Week 2026 — Fall into Success: Learning, Leading, and Thriving Together',
    organization: 'University System of Maryland (USM)',
    role: 'Presenter',
    date: 'September 15, 2026 · 11:00–11:30 AM ET',
    format: 'Virtual · Zoom',
    description:
      'Tentatively scheduled session for the USM Professional Development Week 2026 Workplace Effectiveness and Innovation track. Covers practical AI and digital tools that reduce cognitive load and streamline daily workflows for higher education staff and faculty — from intelligent scheduling and automated documentation to AI-assisted communication and decision support, with emphasis on broadly applicable strategies across the USM system.',
    url: 'https://usmpdweek2026.vfairs.com/',
    upcoming: true,
  },
  {
    title: 'AI-Assisted Certificate and Identity Operations: A Production Case Study',
    event: 'BrainStorm Poconos 2026',
    organization: 'BrainStorm K-20',
    role: 'Presenter',
    date: 'November 16, 2026 · 1:15–2:15 PM',
    format: 'In-Person · Kalahari Resort & Convention Center, Pocono Manor, PA',
    description:
      'Selected session at BrainStorm Poconos 2026, taking place November 15–17, 2026 at the Kalahari Resort & Convention Center in Pocono Manor, Pennsylvania. A production case study on AI-assisted certificate and identity operations, sharing real-world implementation patterns for automated certificate lifecycle management and identity federation at scale within higher education.',
    url: 'https://brainstormk20.com/poconos',
    upcoming: true,
  },
  {
    title: 'AI That Supports Research, Not Just Administration',
    event: 'Internet2 Technology Exchange 2026 (TechEX26)',
    organization: 'Internet2',
    role: 'Presenter',
    date: 'October 26–30, 2026',
    format: 'In-Person · Minneapolis, MN',
    description:
      'Session on applying AI to directly support the research mission in higher education — beyond administrative automation — covering research data workflows, secure compute, identity for researchers, and AI tooling that augments scholarly productivity rather than just operational efficiency.',
    url: 'https://events.internet2.edu/website/93141/program/',
    upcoming: true,
  },
  {
    title: 'Poster Social — Internet2 Technology Exchange 2026',
    event: '2026 Internet2 Technology Exchange (TechEX26)',
    organization: 'Internet2',
    role: 'Poster Presenter',
    date: 'October 28, 2026 · 5:00–6:00 PM',
    format: 'In-Person · Minneapolis, MN',
    description:
      'Poster accepted for the 2026 Internet2 Technology Exchange in Minneapolis. Featured during the Poster Social event, showcasing research and practice at the intersection of AI, security, and higher education infrastructure.',
    url: 'https://events.internet2.edu/website/93141/program/',
    upcoming: true,
  },
  {
    title: 'Guardrails and Archivist Oversight for AI-Assisted Access to Digital Archives',
    event: '11th Computational Archival Science (CAS) Workshop · IEEE Big Data 2026',
    organization: 'IEEE / AI Collaboratory',
    role: 'Presenter',
    date: 'December 15, 2026 · 9:20–9:40 AM MST',
    format: 'In-Person & Remote · Phoenix, AZ · Session 1: Access and Visualization',
    description:
      'Paper presentation with Rajesh Kumar Gnanasekaran (University of Maryland). The paper proposes guardrails that support archivists when researchers use generative AI assistants to explore digital archives. Building on the access tags institutions already keep (open, limited, restricted), the design enforces each person’s role and each item’s tags inside the retrieval query so restricted material never reaches the model, treats record text as untrusted, filters personal and rights-restricted information and bypass attempts, tracks cumulative disclosure across a conversation, and checks each claim against a cited record. Archivists set rules ahead of time and review only flagged cases, with a provenance record of what the AI showed, to whom and why. Closes with a pilot evaluation plan.',
    url: 'https://ai-collaboratory.net/cas/cas-workshops/ieee-big-data-2026-cas-11/',
    upcoming: true,
  },
  {
    title: '11th Workshop on Computational Archival Science (CAS)',
    event: 'IEEE Big Data 2026',
    organization: 'IEEE / AI Collaboratory',
    role: 'Program Committee',
    date: 'December 15, 2026',
    format: 'In-Person · Phoenix, AZ',
    description:
      'Serving on the Program Committee for the 11th Workshop on Computational Archival Science at IEEE Big Data 2026. The workshop addresses computational methods applied to archival science, including AI, machine learning, and data science in digital preservation, records management, and archival informatics.',
    url: 'https://ai-collaboratory.net/cas/cas-workshops/ieee-big-data-2026-cas-11/',
    upcoming: true,
  },
  {
    title: 'Featured Speaker — The Official Cybersecurity Summit: Portland',
    event: 'The Official Cybersecurity Summit: Portland',
    organization: 'CyberRisk Alliance',
    role: 'Featured Speaker',
    date: 'August 19, 2026',
    format: 'In-Person · Portland, OR',
    description:
      'Featured speaker at The Official Cybersecurity Summit: Portland, a CyberRisk Alliance event connecting C-suite and senior cybersecurity leaders. Joining a lineup of industry and government speakers to discuss critical infrastructure protection, cyber risk, and security leadership.',
    url: 'https://cyberriskalliance.swoogo.com/portland-august-2026',
    upcoming: true,
  },
  {
    title: 'State of Vulnerability Management Virtual Summit',
    event: 'Vulnerability 2026',
    organization: 'CyberRisk Alliance',
    role: 'Speaker',
    date: 'July 29, 2026 · 11:00 AM – 4:00 PM EST',
    format: 'Virtual Summit',
    description:
      'Invited speaker at the State of Vulnerability Management Virtual Summit, the official CyberRisk Alliance cybersecurity summit. Joining industry leaders to discuss vulnerability management strategies, risk reduction, and practical approaches for CISOs and security leaders.',
    url: 'https://cyberriskalliance.swoogo.com/vulnerability-2026',
    upcoming: true,
  },
  {
    title: 'Next Gen Environmental Regulatory Coordination Systems',
    event: 'Smallest AI 2025',
    organization: 'Society for Cyber-Physical & Robotic Systems (SCRS)',
    role: 'Speaker',
    date: '2025',
    format: 'Virtual',
    description:
      'Talk on next-generation environmental regulatory coordination systems — leveraging AI, data interoperability, and cloud-native architectures to streamline cross-agency environmental compliance, monitoring, and reporting.',
    url: 'https://smallestai.thescrs.org/smallest-ai-2025-program-schedule/',
    upcoming: false,
  },
  {
    title: 'Responsible Adoption of AI Within Academic Institutions',
    event: 'TerrapinSTRONG Symposium — University of Maryland',
    organization: 'University of Maryland',
    role: 'Speaker',
    date: '2026',
    format: 'In-Person · College Park, MD',
    description:
      'Talk on the responsible adoption of artificial intelligence within academic institutions, with particular emphasis on the intersection of automation, institutional culture, and human connection — examining how universities can deploy AI in ways that strengthen rather than erode community, trust, and the human experience of higher education.',
    url: 'https://terrapinstrong.umd.edu/overview/ts-symposium',
    upcoming: false,
  },
];

export const Speaking = () => {
  return (
    <section id="speaking" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Sessions &amp; <span className="gradient-text">Speaking</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Invited sessions and community talks on cloud security, DevSecOps, and AI systems engineering.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </div>

        {/* Upcoming 2026 quick list */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="p-6 md:p-8 bg-card rounded-xl border border-accent/40">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-accent" />
              <h3 className="text-lg font-semibold text-foreground">Upcoming 2026 Sessions</h3>
              <span className="px-2 py-0.5 bg-accent text-accent-foreground rounded-full text-xs font-semibold">
                {talks.filter((t) => t.upcoming).length}
              </span>
            </div>
            <ul className="space-y-3">
              {talks
                .filter((t) => t.upcoming)
                .map((talk) => (
                  <li key={talk.title} className="flex items-start gap-3 text-sm">
                    <Mic className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <a
                        href={`#session-${talks.indexOf(talk)}`}
                        className="font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {talk.title}
                      </a>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {talk.event} · {talk.date} · {talk.format}
                      </div>
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {talks.map((talk, i) => (
            <article
              id={`session-${i}`}
              key={i}
              className="p-6 md:p-8 bg-card rounded-xl border border-border card-hover scroll-mt-24"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 border border-primary/20">
                  <Mic className="w-7 h-7 text-primary" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold border bg-primary/10 text-primary border-primary/30 flex items-center gap-1.5">
                      <Building className="w-3 h-3" />
                      {talk.organization}
                    </span>
                    <span className="px-3 py-1 bg-secondary text-foreground rounded-full text-xs font-medium border border-border">
                      {talk.role}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium border bg-secondary text-muted-foreground border-border flex items-center gap-1.5">
                      <Video className="w-3 h-3" />
                      {talk.format}
                    </span>
                    {talk.upcoming && (
                      <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-semibold border border-accent/40">
                        Upcoming
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {talk.title}
                  </h3>
                  <p className="text-primary font-semibold text-sm mb-3">
                    {talk.event}
                  </p>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {talk.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-sm bg-secondary/50 px-3 py-2 rounded-lg border border-border/50 mb-4">
                    <span className="flex items-center gap-1.5 font-medium text-foreground">
                      <Calendar className="w-4 h-4 text-primary" />
                      {talk.date}
                    </span>
                  </div>

                  <a
                    href={talk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    View event details
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
