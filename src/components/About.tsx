import { GraduationCap, Award, Briefcase, Cloud, Sparkles, BookText, Mic, FileCheck, Users } from 'lucide-react';

const stats = [
  { icon: GraduationCap, value: '3', label: "Master's Degrees" },
  { icon: Award, value: '5+', label: 'Certifications' },
  { icon: Briefcase, value: '7+', label: 'Years Experience' },
  { icon: Cloud, value: '3', label: 'Cloud Platforms' },
  { icon: BookText, value: '9+', label: 'Peer-Reviewed Publications' },
  { icon: Mic, value: '5+', label: 'Invited Talks & Sessions' },
  { icon: FileCheck, value: '4', label: 'Books & Patents' },
  { icon: Users, value: '7', label: 'Professional Memberships' },
];

const certifications = [
  'Oracle Certified Java Programmer',
  'ISO/IEC 27001 Lead Auditor',
  'Docker Quick Start',
  'APPFest2013',
  'Ignite-a-thon 2025',
];

export const About = () => {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-card/50" />
      <div className="absolute top-20 left-10 w-40 h-40 bg-accent/10 organic-shape blur-2xl" />
      <div className="absolute bottom-20 right-10 w-56 h-56 bg-primary/10 organic-shape-alt blur-2xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Get to know me</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* About Content */}
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              The U.S. faces growing challenges in securing cloud-based healthcare systems, scaling AI-enabled research platforms, and ensuring trustworthy digital infrastructure across education and public services.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My work focuses on designing and implementing AI-enabled, secure, and scalable cloud architectures that support healthcare data interoperability, cybersecurity resilience, and research-driven innovation.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Through a combination of advanced cloud engineering, applied AI research, peer-reviewed publications, and leadership in international research initiatives, I am well-positioned to advance these efforts at a national scale.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Founder of{' '}
              <a
                href="https://sparkintelligencelab.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline"
              >
                SPARK Intelligence Laboratory
              </a>
              {' '}— Smart Processing and Research advancing AI, Edge Computing, and Blockchain Systems. View the{' '}
              <a
                href="https://sparkintelligencelab.org/people"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline"
              >
              team
              </a>.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Currently a Research Group Member in the{' '}
              <a
                href="https://www.caidp.org/global-academic-network/ai-policy-clinic/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline"
              >
                CAIDP Fall 2026 AI Policy Clinic
              </a>
              {' '}— working at the intersection of AI governance, digital policy, and responsible innovation with the Center for AI and Digital Policy.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="card-organic p-2.5 text-center group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-7 h-7 bg-gradient-to-br from-primary/20 to-accent/10 rounded-lg flex items-center justify-center mx-auto mb-1.5 transition-transform duration-300 group-hover:scale-110">
                  <stat.icon className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="text-base font-display font-bold gradient-text leading-none mb-1">
                  {stat.value}
                </div>
                <div className="text-[10px] text-muted-foreground font-medium leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="mt-24">
          <h3 className="text-2xl md:text-3xl font-display font-semibold text-center mb-10">
            Top Skills & Expertise
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              'AI-Driven Cloud Security',
              'Scalable Research Infrastructure',
              'Zero-Trust Architectures',
              'Multi-Cloud Platform Engineering',
              'ML/AI Pipeline Orchestration',
              'Infrastructure as Code',
              'DevSecOps & Automation',
              'Real-Time Threat Monitoring',
              'Hybrid Cloud Strategy',
              'Cross-Institutional Data Integration',
            ].map((skill, index) => (
              <span
                key={index}
                className="px-5 py-2.5 bg-card text-foreground rounded-xl text-sm font-medium border border-border hover:border-primary hover:bg-primary/5 hover:shadow-warm transition-all duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-20">
          <h3 className="text-2xl md:text-3xl font-display font-semibold text-center mb-10">
            Certifications
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((cert, index) => (
              <span
                key={index}
                className="tag-organic text-sm"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-20">
          <h3 className="text-2xl md:text-3xl font-display font-semibold text-center mb-10">
            Education
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
            {[
              { degree: "Master's in Cybersecurity", school: 'University of Maryland Global Campus', year: '2021 - 2023' },
              { degree: "Master's in Information Systems", school: 'Wilmington University', year: '2015 - 2016' },
              { degree: "Master's in Computer Science", school: 'Shippensburg University', year: '2015 - 2016' },
              { degree: "Bachelor's in EE & Communications", school: 'Paavai Institutions', year: '2010 - 2014' },
            ].map((edu, index) => (
              <div key={index} className="card-organic p-6 text-center group">
                <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110">
                  <GraduationCap className="w-7 h-7 text-accent" />
                </div>
                <h4 className="font-display font-semibold text-foreground mb-2 text-sm">{edu.degree}</h4>
                <p className="text-xs text-muted-foreground mb-2">{edu.school}</p>
                <p className="text-xs text-primary font-medium">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
