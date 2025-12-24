import { FileCheck, Calendar, Building } from 'lucide-react';

const patents = [
  {
    title: 'System and Method for Real-Time Anomaly Detection in Network Traffic Using Deep Learning',
    number: 'US 11,XXX,XXX',
    year: '2024',
    status: 'Granted',
    assignee: 'University Research Foundation',
  },
  {
    title: 'Autonomous Navigation System with Multi-Sensor Fusion and Predictive Path Planning',
    number: 'US 11,XXX,XXX',
    year: '2023',
    status: 'Granted',
    assignee: 'Technology Innovation Labs',
  },
  {
    title: 'Privacy-Preserving Machine Learning Framework for Healthcare Applications',
    number: 'PCT/US2023/XXXXX',
    year: '2023',
    status: 'Pending',
    assignee: 'Medical AI Research Institute',
  },
  {
    title: 'Adversarial Attack Detection System for Neural Network Security',
    number: 'US 10,XXX,XXX',
    year: '2022',
    status: 'Granted',
    assignee: 'Cybersecurity Research Center',
  },
];

export const Patents = () => {
  return (
    <section id="patents" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            <span className="gradient-text">Patents</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Innovative technologies and inventions protected by intellectual property rights
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {patents.map((patent, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <FileCheck className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2 leading-tight">
                    {patent.title}
                  </h3>
                  <p className="text-primary font-mono text-sm mb-3">{patent.number}</p>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {patent.year}
                    </span>
                    <span className="flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      {patent.assignee}
                    </span>
                  </div>
                  <span
                    className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium ${
                      patent.status === 'Granted'
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-yellow-500/10 text-yellow-400'
                    }`}
                  >
                    {patent.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
