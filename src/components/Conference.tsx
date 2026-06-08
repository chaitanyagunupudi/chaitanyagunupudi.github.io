import { Presentation, MapPin, Calendar, Award, Building, ExternalLink } from 'lucide-react';

const conferences = [
  {
    title: 'Medication-Aware Financial Exploitation Detection for Alzheimer\'s Patients Using Edge-Aware Interaction Risk Modeling',
    conference: 'ICEB 2026',
    fullName: 'International Conference on Edge Computing & Blockchain',
    organization: 'ICEB',
    location: 'University of Maryland, College Park, USA',
    date: 'May 20, 2026',
    year: '2026',
    type: 'Accepted — Full Paper',
    award: null,
  },
  {
    title: 'IoMT-Centric Threat Detection: Modeling Connected Medical Devices as Cyber Attack Surfaces',
    conference: 'ICCBI 2026',
    fullName: '9th International Conference on Communication and Business Intelligence',
    organization: 'ICCBI',
    location: 'Hybrid',
    date: 'June 18–20, 2026',
    year: '2026',
    type: 'Full Paper',
    award: null,
  },
  {
    title: 'AI-Driven Secure Bed Allocation Ecosystem for Multi-Hospital Networks',
    conference: 'IEEE GCWCN 2025',
    fullName: 'IEEE 3rd Global Conference on Wireless Computing and Networking',
    organization: 'IEEE',
    location: 'Bombay, India',
    date: 'January 2025',
    year: '2025',
    type: 'Full Paper',
    award: null,
  },
  {
    title: 'Scalable Deep Learning Architectures for Edge Computing Environments',
    conference: 'NeurIPS 2024',
    fullName: 'Conference on Neural Information Processing Systems',
    organization: 'NeurIPS Foundation',
    location: 'Vancouver, Canada',
    date: 'December 2024',
    year: '2024',
    type: 'Oral Presentation',
    award: 'Best Paper Award',
  },
  {
    title: 'Robust Adversarial Training Methods for Computer Vision Applications',
    conference: 'CVPR 2024',
    fullName: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition',
    organization: 'IEEE/CVF',
    location: 'Seattle, USA',
    date: 'June 2024',
    year: '2024',
    type: 'Poster',
    award: null,
  },
  {
    title: 'Federated Learning Optimization Strategies for Heterogeneous Networks',
    conference: 'ICML 2023',
    fullName: 'International Conference on Machine Learning',
    organization: 'ICML',
    location: 'Honolulu, Hawaii',
    date: 'July 2023',
    year: '2023',
    type: 'Oral Presentation',
    award: 'Spotlight Paper',
  },
  {
    title: 'Real-Time Threat Intelligence Using Graph Neural Networks',
    conference: 'IEEE S&P 2023',
    fullName: 'IEEE Symposium on Security and Privacy',
    organization: 'IEEE',
    location: 'San Francisco, USA',
    date: 'May 2023',
    year: '2023',
    type: 'Full Paper',
    award: null,
  },
  {
    title: 'Explainable AI for Medical Image Diagnosis: A Case Study',
    conference: 'MICCAI 2022',
    fullName: 'Medical Image Computing and Computer Assisted Intervention',
    organization: 'MICCAI Society',
    location: 'Singapore',
    date: 'September 2022',
    year: '2022',
    type: 'Oral Presentation',
    award: 'Young Scientist Award',
  },
];

// Organization badge styles for institutional credibility
const getOrgStyle = (org: string) => {
  if (org.includes('IEEE')) {
    return 'bg-blue-600/20 text-blue-400 border-blue-500/30';
  }
  if (org.includes('NeurIPS') || org.includes('ICML')) {
    return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
  }
  if (org.includes('MICCAI')) {
    return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
  }
  return 'bg-secondary text-muted-foreground border-border';
};

export const Conference = () => {
  return (
    <section id="conference" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Conference <span className="gradient-text">Papers</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Research presentations at prestigious international conferences
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent md:-translate-x-1/2" />

          <div className="space-y-8">
            {conferences.map((conf, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot with Year */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex flex-col items-center">
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg shadow-primary/30" />
                  <span className="hidden md:block text-xs font-bold text-primary mt-1 bg-background px-2">
                    {conf.year}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 ml-8 md:ml-0">
                  <div
                    className={`p-6 bg-card rounded-xl border border-border card-hover ${
                      index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 border border-primary/20">
                        <Presentation className="w-7 h-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        {/* Organization badge */}
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${getOrgStyle(conf.organization)}`}>
                            <Building className="w-3 h-3" />
                            {conf.organization}
                          </span>
                          <span className="px-3 py-1 bg-secondary text-foreground rounded-full text-xs font-medium border border-border">
                            {conf.type}
                          </span>
                          {conf.award && (
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold flex items-center gap-1 border border-primary/30">
                              <Award className="w-3 h-3" />
                              {conf.award}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {conf.title}
                        </h3>
                        <p className="text-primary font-semibold text-sm mb-1">
                          {conf.conference}
                        </p>
                        <p className="text-xs text-muted-foreground mb-3 italic">
                          {conf.fullName}
                        </p>
                        
                        {/* Clear date and location */}
                        <div className="flex flex-wrap items-center gap-3 text-sm bg-secondary/50 px-3 py-2 rounded-lg border border-border/50">
                          <span className="flex items-center gap-1.5 font-medium text-foreground">
                            <Calendar className="w-4 h-4 text-primary" />
                            {conf.date}
                          </span>
                          <span className="w-px h-4 bg-border" />
                          <span className="flex items-center gap-1.5 text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            {conf.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spacer for alignment */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
