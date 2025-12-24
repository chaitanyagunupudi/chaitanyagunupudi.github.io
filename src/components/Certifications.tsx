import { Award, Calendar, ShieldCheck, Building2 } from 'lucide-react';

const certifications = [
  {
    title: 'Oracle Data Platform 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    date: 'Sep 2025',
    description: 'Certified in Oracle Data Platform fundamentals, demonstrating expertise in data management and platform services.',
    certificateId: '102586841OCI25DCFA',
  },
  {
    title: 'ISO/IEC 27001:2022 Lead Auditor',
    issuer: 'Mastermind Assurance',
    date: 'Sep 2025',
    description: 'Certified Lead Auditor for Information Security Management Systems with 16 credit hours of training.',
    certificateId: 'fbhkbotjko',
    expiration: 'Sep 2028',
  },
  {
    title: 'Oracle Fusion AI Agent Studio Certified Foundations Associate',
    issuer: 'Oracle',
    date: 'Sep 2025',
    description: 'Certified in Oracle Fusion AI Agent Studio fundamentals for building intelligent automation solutions.',
    certificateId: '102586841OFAASOFA',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    date: 'Sep 2025',
    description: 'Certified in Oracle Cloud Infrastructure fundamentals, covering core cloud services and architecture.',
    certificateId: '102586841OCI25FNDCFA',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    date: 'Sep 2025',
    description: 'Certified in Oracle AI fundamentals, demonstrating knowledge in machine learning and AI services.',
    certificateId: '102586841OCI25AICFA',
    expiration: 'Sep 2027',
  },
  {
    title: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services',
    date: 'Feb 2017',
    description: 'Professional certification for designing distributed systems and architectures on AWS cloud infrastructure.',
    certificateId: 'AWS-ASA-30296',
  },
  {
    title: 'Certificate of Service - 5 Years',
    issuer: 'University of Maryland, College Park',
    date: 'Jul 2024',
    description: 'Recognition of 5 years of faithful service to the University of Maryland.',
    isService: true,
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

        <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <article
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex flex-col gap-4 h-full">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    {'isService' in cert && cert.isService ? (
                      <Building2 className="w-6 h-6 text-primary" />
                    ) : (
                      <ShieldCheck className="w-6 h-6 text-primary" />
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {cert.date}
                    </span>
                    {cert.issuer === 'Oracle' && (
                      <span className="text-xs bg-red-500/10 text-red-500 px-2 py-0.5 rounded-full font-medium">
                        Oracle
                      </span>
                    )}
                    {cert.issuer === 'Amazon Web Services' && (
                      <span className="text-xs bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded-full font-medium">
                        AWS
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors mb-1 leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-primary/80 font-medium mb-2">{cert.issuer}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cert.description}
                  </p>
                </div>
                {'expiration' in cert && cert.expiration && (
                  <p className="text-xs text-muted-foreground mt-auto">
                    Valid until: {cert.expiration}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
