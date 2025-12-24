import { FileCheck, Shield, Cpu } from 'lucide-react';

const patents = [
  {
    title: 'Machine Learning Based Wireless Network Security Device',
    description: 'An innovative security device leveraging machine learning algorithms to detect and prevent threats in wireless network environments, providing real-time protection against cyber attacks and unauthorized access.',
    status: 'Granted',
    icon: Shield,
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

        <div className="max-w-3xl mx-auto">
          {patents.map((patent, index) => (
            <div
              key={index}
              className="p-8 bg-card rounded-2xl border border-border card-hover"
            >
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-amber-400 rounded-2xl flex items-center justify-center shrink-0">
                  <patent.icon className="w-10 h-10 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="px-4 py-1 bg-green-500/10 text-green-400 rounded-full text-sm font-medium">
                      {patent.status}
                    </span>
                    <span className="px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium flex items-center gap-1">
                      <Cpu className="w-3 h-3" />
                      Machine Learning
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                    {patent.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {patent.description}
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <FileCheck className="w-5 h-5 text-primary" />
                      <span className="text-sm text-muted-foreground">Patent Protected</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
