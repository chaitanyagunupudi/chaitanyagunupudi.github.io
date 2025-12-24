import { Award, Calendar, ShieldCheck } from 'lucide-react';

const certifications = [
  {
    title: 'ISO/IEC 27001 Lead Auditor',
    issuer: 'PECB',
    date: '2023',
    description: 'Certified Lead Auditor for Information Security Management Systems, demonstrating expertise in auditing and implementing ISO 27001 standards.',
  },
  {
    title: 'Certified Information Systems Security Professional (CISSP)',
    issuer: 'ISC²',
    date: '2022',
    description: 'Advanced certification covering security and risk management, asset security, security architecture, and more.',
  },
  {
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2021',
    description: 'Professional certification for designing distributed systems on AWS cloud infrastructure.',
  },
  {
    title: 'CompTIA Security+',
    issuer: 'CompTIA',
    date: '2020',
    description: 'Foundational cybersecurity certification covering network security, compliance, and operational security.',
  },
];

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional certifications and credentials
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <article
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                  </div>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {cert.date}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-primary/80 font-medium mb-2">{cert.issuer}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
