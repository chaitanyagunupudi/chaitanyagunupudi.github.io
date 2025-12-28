import { Briefcase, MapPin, Calendar, Heart, ExternalLink } from 'lucide-react';

const experiences = [
  {
    title: 'IT Platform Senior Cloud Engineer AI',
    company: 'University of Maryland Research Center',
    location: 'College Park, Maryland, United States',
    period: 'August 2018 - Present',
    duration: '7+ years',
    details: {
      problem: 'Research institutions face challenges in maintaining secure, scalable, and AI-ready cloud infrastructure to support cutting-edge academic and healthcare research.',
      contribution: 'Led cross-functional platform engineering initiatives, architecting hybrid infrastructure across AWS, Azure, and on-premises systems with AI-ready capabilities.',
      outcome: 'Delivered modular, enterprise-grade solutions with reusable APIs, Kubernetes clusters, and CI/CD pipelines that improved deployment efficiency and research capabilities.',
      relevance: 'Supports national priorities in secure research infrastructure, AI innovation, and digital transformation in higher education.',
    },
  },
  {
    title: 'Full Stack Software Engineer',
    company: 'Inovalon',
    location: 'Bowie, Maryland, United States',
    period: 'January 2017 - August 2018',
    duration: '1 year 8 months',
    responsibilities: [
      'Designed, developed, and architected enterprise portal framework optimizing for scalability and performance',
      'Developed and integrated REST APIs using Java, Spring Boot, and AWS services (EC2, S3, ECS, SNS, IAM)',
      'Implemented secure authentication using SAML and OAuth 2.0 tokens',
      'Built responsive single-page applications with Angular and React',
      'Architected and developed microservices components with Spring Boot and Docker on AWS and Kubernetes',
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Tech Mahindra',
    location: 'India',
    period: 'March 2013 - April 2014',
    duration: '1 year 2 months',
    responsibilities: [
      'Participated in requirements and design meetings ensuring alignment of technical solutions with business objectives',
      'Configured and customized application settings based on client requirements',
      'Developed and supported critical components of AWS cloud infrastructure',
      'Provisioned and managed large-scale deployment of Ubuntu Linux instances using Chef, Ansible, and Terraform',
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
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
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
                  {'details' in exp ? (
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <p><span className="font-medium text-foreground">Problem:</span> {exp.details.problem}</p>
                      <p><span className="font-medium text-foreground">Contribution:</span> {exp.details.contribution}</p>
                      <p><span className="font-medium text-foreground">Outcome:</span> {exp.details.outcome}</p>
                      <p><span className="font-medium text-foreground">Relevance:</span> {exp.details.relevance}</p>
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                          {resp}
                        </li>
                      ))}
                    </ul>
                  )}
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
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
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