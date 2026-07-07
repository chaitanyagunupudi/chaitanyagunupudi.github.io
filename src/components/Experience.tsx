import { Briefcase, MapPin, Calendar, Heart, ExternalLink } from 'lucide-react';

const experiences = [
  {
    title: 'IT Platform Senior Cloud Engineer AI',
    company: 'University of Maryland Research Center',
    location: 'College Park, Maryland, United States',
    period: 'August 2018 - Present',
    duration: '7+ years',
    context: 'Research institutions face challenges in maintaining secure, scalable, and AI-ready cloud infrastructure to support cutting-edge academic research.',
    responsibilities: [
      'Managed and optimized hybrid cloud infrastructure spanning AWS, Azure, and on-premises environments, ensuring reliable connectivity, performance, and security across all platforms',
      'Led cross-functional platform engineering efforts, partnering with developers, data scientists, and operations teams to deliver scalable, reliable AI and infrastructure solutions end to end',
      'Implement cybersecurity-aware infrastructure and real-time threat dashboards across connected systems, improving monitoring and protection for cross-institutional data and AI services',
      'Designed and managed AI-ready AWS cloud infrastructure, including ML services and serverless components (SageMaker-style ML stacks, containerized apps, and Lambda-style functions) to support scalable AI and analytics workloads',
      'Built and maintained end-to-end CI/CD pipelines with Jenkins, Azure DevOps/GitLab CI, and Puppet to automate build, test, and deployment workflows across environments',
      'Contribute to UMD initiatives such as Terp AI and AIM seed-funded projects on multi-platform AI connectors for student success, supported by major federal, state, and philanthropic investments in AI and education research',
    ],
  },
  {
    title: 'Full Stack Software Engineer',
    company: 'Inovalon',
    location: 'Bowie, Maryland, United States',
    period: 'January 2017 - August 2018',
    duration: '1 year 8 months',
    context: 'Engineered parts of the Inovalon ONE cloud platform used by major U.S. payers, providers, labs, and pharmacies to run large-scale clinical and claims analytics.',
    responsibilities: [
      'Designed and built an enterprise portal framework and REST APIs (Java, Spring Boot, AWS) to securely integrate EHR, claims, and pharmacy data into a common analytics platform',
      'Implemented SAML/OAuth2 single sign-on and HIPAA-aligned access controls, and developed SPA front ends (Angular/React) and microservices (Spring Boot, Docker, Kubernetes) for high-availability healthcare workflows',
      'Helped scale analytics and NLP services (NLPaaS, real-time dashboards) on AWS, improving performance and reliability for population health, quality, and value-based care programs',
      'Contributed to standardized, interoperable data pipelines (FHIR/HL7, Spark/Kafka, MongoDB/PostgreSQL) that support nationwide use by health plans, providers, and research initiatives',
    ],
  },
];

const volunteerExperiences = [
  {
    title: 'Volunteer',
    company: 'Gen AI Global',
    location: 'United States',
    period: '2025 - Present',
    duration: 'Current',
    link: 'https://genglobal.ai/',
    responsibilities: [
      'Designed and deployed production-quality web pages, content layouts, and automation workflows that expanded Gen AI Global\'s digital reach and improved access to AI education resources for an international audience',
      'Helped plan and deliver technically focused workshops and learning tracks on generative AI and emerging technologies, supporting the organization\'s mission to democratize AI knowledge across industries',
      'Collaborated with cross-functional volunteer teams (engineers, educators, and program managers) to build scalable, technology-driven learning experiences and community programs that aligned with U.S. priorities in AI innovation, workforce upskilling, and global digital inclusion',
    ],
  },
  {
    title: 'Volunteer',
    company: 'Ayuda',
    location: 'Washington, DC',
    period: 'October 2025 - Present',
    duration: '3 months',
    link: 'https://ayuda.com/',
    responsibilities: [
      'Actively participate in community events and outreach initiatives, contributing technical and strategic insights within the Washington, DC region',
      'Build and sustain relationships with key stakeholders, including community leaders, nonprofit executives, and policy-influencing partners, to advance collaborative, high-impact initiatives',
      'Support advocacy and public-awareness efforts, helping amplify Ayuda\'s mission through professional networks, technology communities, and civic channels directly contributing to stronger community engagement and service accessibility',
      'Engage with community leaders, program directors, and partner organizations to assess emerging needs, identify systemic challenges, and propose technology-enabled solutions that improve service delivery, efficiency, and outreach capacity',
    ],
  },
  {
    title: 'Founder',
    company: 'SPARK Intelligence Laboratory',
    location: 'United States',
    period: '2025 - Present',
    duration: 'Current',
    link: 'https://sparkintelligencelab.org/',
    responsibilities: [
      'Founded SPARK Intelligence Laboratory — Smart Processing and Research advancing AI, Edge Computing, and Blockchain Systems',
      'Lead security risk assessments and compliance reviews across the lab\'s research initiatives, ensuring trustworthy AI and secure edge/blockchain experimentation',
      'Coordinate a multidisciplinary team of researchers and engineers; see the team at https://sparkintelligencelab.org/people',
    ],
  },
  {
    title: 'Security Risk & Compliance Analyst',
    company: 'Cyber Trust Clinic',
    location: 'United States',
    period: '2025 - Present',
    duration: 'Current',
    link: 'https://cybertrustclinic.com/about',
    responsibilities: [
      'Contribute to cybersecurity assessments, risk and vulnerability management, and compliance initiatives for small and medium-sized businesses facing evolving cyber threats',
      'Support incident response planning and security hardening efforts, helping organizations strengthen their digital defenses and operational resilience',
      'Collaborate with a multidisciplinary team of cybersecurity professionals, engineers, and faculty advisors to deliver expert-guided security solutions and cyber-awareness training',
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        {/* Professional Experience */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Building enterprise solutions and cloud infrastructure across leading organizations
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Briefcase className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-xl font-display font-semibold text-foreground">
                      {exp.title}
                    </h3>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-lg text-primary font-medium mb-2">{exp.company}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                  </div>
                  {'context' in exp && (
                    <p className="text-sm text-muted-foreground/80 italic mb-4">
                      {exp.context}
                    </p>
                  )}
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Volunteer Experience */}
        <div className="text-center mb-16 mt-24">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Volunteer <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Giving back to the community through service and advocacy
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {volunteerExperiences.map((exp, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="w-16 h-16 bg-accent/20 rounded-xl flex items-center justify-center shrink-0">
                  <Heart className="w-8 h-8 text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-xl font-display font-semibold text-foreground">
                      {exp.title}
                    </h3>
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                      {exp.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-lg text-primary font-medium">{exp.company}</p>
                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-accent transition-colors"
                        aria-label={`Visit ${exp.company} website (opens in new tab)`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};