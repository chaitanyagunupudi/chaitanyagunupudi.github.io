import { Presentation, MapPin, Calendar, Award } from 'lucide-react';

const conferences = [
  {
    title: 'Scalable Deep Learning Architectures for Edge Computing Environments',
    conference: 'NeurIPS 2024',
    location: 'Vancouver, Canada',
    year: '2024',
    type: 'Oral Presentation',
    award: 'Best Paper Award',
  },
  {
    title: 'Robust Adversarial Training Methods for Computer Vision Applications',
    conference: 'CVPR 2024',
    location: 'Seattle, USA',
    year: '2024',
    type: 'Poster',
    award: null,
  },
  {
    title: 'Federated Learning Optimization Strategies for Heterogeneous Networks',
    conference: 'ICML 2023',
    location: 'Honolulu, Hawaii',
    year: '2023',
    type: 'Oral Presentation',
    award: 'Spotlight Paper',
  },
  {
    title: 'Real-Time Threat Intelligence Using Graph Neural Networks',
    conference: 'IEEE S&P 2023',
    location: 'San Francisco, USA',
    year: '2023',
    type: 'Full Paper',
    award: null,
  },
  {
    title: 'Explainable AI for Medical Image Diagnosis: A Case Study',
    conference: 'MICCAI 2022',
    location: 'Singapore',
    year: '2022',
    type: 'Oral Presentation',
    award: 'Young Scientist Award',
  },
];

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
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          <div className="space-y-8">
            {conferences.map((conf, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background md:-translate-x-1/2 mt-6" />

                {/* Content */}
                <div className="flex-1 ml-8 md:ml-0">
                  <div
                    className={`p-6 bg-card rounded-xl border border-border card-hover ${
                      index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                        <Presentation className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {conf.title}
                        </h3>
                        <p className="text-primary font-medium text-sm mb-3">
                          {conf.conference}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {conf.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {conf.year}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 bg-secondary text-foreground rounded-full text-xs font-medium">
                            {conf.type}
                          </span>
                          {conf.award && (
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium flex items-center gap-1">
                              <Award className="w-3 h-3" />
                              {conf.award}
                            </span>
                          )}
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
