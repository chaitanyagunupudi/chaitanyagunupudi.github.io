import { GraduationCap, Award, Briefcase, Cloud } from 'lucide-react';

const stats = [
  { icon: GraduationCap, value: '3', label: "Master's Degrees" },
  { icon: Award, value: '5+', label: 'Certifications' },
  { icon: Briefcase, value: '7+', label: 'Years Experience' },
  { icon: Cloud, value: '3', label: 'Cloud Platforms' },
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
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-semibold">
              Cloud Infrastructure & AI Solutions Expert
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              At University of Maryland, my role as an IT Platform Senior Cloud Engineer is centered 
              around maintaining and optimizing cloud and dedicated instances to ensure consistent up-time. 
              With a strong foundation in technical design documentation and integration plans, I am 
              committed to implementing and managing enterprise solutions that serve as sustainable 
              frameworks for future technological needs.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My expertise in Amazon Web Services, paired with experience in consulting and educating 
              various departments on public cloud infrastructures, positions me to effectively bridge 
              the gap between complex cloud services and user-friendly solutions. Our team consistently 
              delivers technical solutions that not only meet immediate requirements but also anticipate 
              and facilitate long-term strategic goals.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I specialize in designing AI-ready infrastructure, developing CI/CD pipelines, and 
              managing Kubernetes clusters for containerized application deployment. My work spans 
              AWS, Azure, and on-premises systems—ensuring high availability, performance tuning, 
              and disaster recovery for mission-critical platforms.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 bg-card rounded-xl border border-border card-hover text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="text-3xl font-display font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="mt-16">
          <h3 className="text-2xl font-display font-semibold text-center mb-8">
            Top Skills & Expertise
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'AWS Lambda',
              'Microsoft Azure',
              'Artificial Intelligence (AI)',
              'Kubernetes',
              'Docker',
              'CI/CD Pipelines',
              'Cybersecurity',
              'Java & Spring Boot',
              'Python',
              'Terraform',
              'Machine Learning',
              'Cloud Architecture',
            ].map((skill, index) => (
              <span
                key={index}
                className="px-5 py-2 bg-secondary text-foreground rounded-full text-sm font-medium border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <h3 className="text-2xl font-display font-semibold text-center mb-8">
            Certifications
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((cert, index) => (
              <span
                key={index}
                className="px-5 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20 hover:bg-primary/20 transition-all duration-300 cursor-default"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16">
          <h3 className="text-2xl font-display font-semibold text-center mb-8">
            Education
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { degree: "Master's in Cybersecurity", school: 'University of Maryland Global Campus', year: '2021 - 2023' },
              { degree: "Master's in Information Systems", school: 'Wilmington University', year: '2015 - 2016' },
              { degree: "Master's in Computer Science", school: 'Shippensburg University', year: '2015 - 2016' },
              { degree: "Bachelor's in EE & Communications", school: 'Paavai Institutions', year: '2010 - 2014' },
            ].map((edu, index) => (
              <div key={index} className="p-6 bg-card rounded-xl border border-border text-center card-hover">
                <GraduationCap className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold text-foreground mb-1">{edu.degree}</h4>
                <p className="text-sm text-muted-foreground mb-1">{edu.school}</p>
                <p className="text-xs text-primary">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
