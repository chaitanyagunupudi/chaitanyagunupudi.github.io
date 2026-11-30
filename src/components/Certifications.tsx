import { Award, Calendar, ShieldCheck, Building2, ExternalLink } from 'lucide-react';

const certifications = [
  {
    title: 'AI Policy Certificate — Artificial Intelligence Policy',
    issuer: 'Center for AI and Digital Policy (CAIDP)',
    issuerType: 'workshop',
    date: 'November 2026',
    description: 'Completed the Fall 2026 CAIDP AI Policy Clinic, an intensive, interdisciplinary, semester-long course teaching policy analysis, research, evaluation, and teamwork. Topics covered AI History, AI Issues and Institutions, AI Regulation and Policy Frameworks, and Research Methods. As a Research Group Member, contributed to updates to the Artificial Intelligence and Democratic Values (AIDV) index.',
    certificateId: '0200ffd5-42ea-4055-92bc-c1a967ec120e',
    verifyUrl: '/certificates/caidp-ai-policy-certificate-fall-2026.pdf',
    verifyLabel: 'View certificate',
  },
  {
    title: 'Proposal Reviewer 2026',
    issuer: 'EDUCAUSE',
    issuerType: 'workshop',
    date: 'June 2026',
    description: 'Credly badge issued by EDUCAUSE for completing a minimum of ten conference session proposal reviews supporting EDUCAUSE professional learning programs in 2026.',
    certificateId: '666bd5ff-7c31-4a38-812b-4fcc69591746',
    verifyUrl: 'https://www.credly.com/badges/666bd5ff-7c31-4a38-812b-4fcc69591746/public_url',
  },
  {
    title: 'Familiarisation Workshop on Quantum Computing',
    issuer: 'Foundation for QC Innovation (FQCI), Indian Institute of Science, Bengaluru',
    issuerType: 'workshop',
    date: 'February 2026',
    description: 'Five-day online familiarisation workshop on quantum computing fundamentals, conducted by the Foundation for QC Innovation (FQCI) at the Indian Institute of Science, Bengaluru (Feb 9–13, 2026).',
  },
  {
    title: 'Information Security & Ethical Hacking Essentials with Generative AI: A Hands-On Approach',
    issuer: 'ABV-IIITM Gwalior × Ditto Security Innovations Mumbai',
    issuerType: 'workshop',
    date: 'November 2025',
    description: 'Five-day hybrid workshop on offensive security fundamentals, ethical hacking techniques, and integrating Generative AI into security workflows. Organized by the Department of Information Technology, ABV-IIITM Gwalior in collaboration with Ditto Security Innovations Mumbai (Nov 6–10, 2025).',
  },
  {
    title: 'Oracle Data Platform 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    issuerType: 'oracle',
    date: 'September 2025',
    description: 'Certified in Oracle Data Platform fundamentals, demonstrating expertise in data management and platform services.',
    certificateId: '102586841OCI25DCFA',
  },
  {
    title: 'ISO/IEC 27001:2022 Lead Auditor',
    issuer: 'Mastermind Assurance',
    issuerType: 'iso',
    date: 'September 2025',
    description: 'Certified Lead Auditor for Information Security Management Systems with 16 credit hours of training.',
    certificateId: 'fbhkbotjko',
    expiration: 'September 2028',
  },
  {
    title: 'Oracle Fusion AI Agent Studio Certified Foundations Associate',
    issuer: 'Oracle',
    issuerType: 'oracle',
    date: 'September 2025',
    description: 'Certified in Oracle Fusion AI Agent Studio fundamentals for building intelligent automation solutions.',
    certificateId: '102586841OFAASOFA',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    issuerType: 'oracle',
    date: 'September 2025',
    description: 'Certified in Oracle Cloud Infrastructure fundamentals, covering core cloud services and architecture.',
    certificateId: '102586841OCI25FNDCFA',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    issuerType: 'oracle',
    date: 'September 2025',
    description: 'Certified in Oracle AI fundamentals, demonstrating knowledge in machine learning and AI services.',
    certificateId: '102586841OCI25AICFA',
    expiration: 'September 2027',
  },
  {
    title: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services',
    issuerType: 'aws',
    date: 'February 2017',
    description: 'Professional certification for designing distributed systems and architectures on AWS cloud infrastructure.',
    certificateId: 'AWS-ASA-30296',
  },
  {
    title: 'Certificate of Service - 5 Years',
    issuer: 'University of Maryland, College Park',
    issuerType: 'university',
    date: 'July 2024',
    description: 'Recognition of 5 years of faithful service to the University of Maryland.',
    isService: true,
  },
];

// Issuer badge styles for institutional credibility
const getIssuerStyle = (issuerType: string) => {
  switch (issuerType) {
    case 'oracle':
      return 'bg-red-500/15 text-red-400 border-red-500/30';
    case 'aws':
      return 'bg-orange-500/15 text-orange-400 border-orange-500/30';
    case 'iso':
      return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
    case 'university':
      return 'bg-primary/15 text-primary border-primary/30';
    case 'workshop':
      return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
    default:
      return 'bg-secondary text-muted-foreground border-border';
  }
};

const getIssuerLabel = (issuerType: string) => {
  switch (issuerType) {
    case 'oracle':
      return 'Oracle';
    case 'aws':
      return 'AWS';
    case 'iso':
      return 'ISO Standard';
    case 'university':
      return 'Academic';
    case 'workshop':
      return 'Workshop';
    default:
      return 'Certified';
  }
};

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional certifications and credentials from leading technology providers
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </div>

        <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <article
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex flex-col gap-4 h-full">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 border border-primary/20">
                    {'isService' in cert && cert.isService ? (
                      <Building2 className="w-7 h-7 text-primary" />
                    ) : (
                      <ShieldCheck className="w-7 h-7 text-primary" />
                    )}
                  </div>
                  {/* Issuer badge */}
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getIssuerStyle(cert.issuerType)}`}>
                    {getIssuerLabel(cert.issuerType)}
                  </span>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors mb-2 leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-primary/80 font-medium mb-2">{cert.issuer}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {cert.description}
                  </p>
                  
                  {/* Clear date display */}
                  <div className="flex items-center gap-2 text-sm bg-secondary/50 px-3 py-2 rounded-lg border border-border/50">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="font-medium text-foreground">{cert.date}</span>
                  </div>
                </div>
                
                {/* Expiration and Certificate ID */}
                <div className="mt-auto pt-2 border-t border-border/50 space-y-1">
                  {'expiration' in cert && cert.expiration && (
                    <p className="text-xs text-muted-foreground">
                      Valid until: <span className="font-medium">{cert.expiration}</span>
                    </p>
                  )}
                  {cert.certificateId && (
                    <p className="text-xs text-muted-foreground font-mono truncate" title={cert.certificateId}>
                      ID: {cert.certificateId}
                    </p>
                  )}
                  {'verifyUrl' in cert && cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-primary hover:underline font-medium"
                    >
                      {('verifyLabel' in cert && cert.verifyLabel) || 'Verify badge'} <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
