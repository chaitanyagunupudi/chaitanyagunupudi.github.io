import { ExternalLink, Calendar, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const publications = [
  {
    title: 'Enhancing Highway Traffic Safety Using Wireless Communication',
    type: 'Research Paper',
    description: 'A comprehensive study on leveraging wireless communication technologies to improve traffic safety systems on highways, focusing on real-time data transmission and vehicle-to-infrastructure communication.',
    year: '2023',
  },
  {
    title: 'System Design Using RF',
    type: 'Technical Paper',
    description: 'Detailed analysis and implementation strategies for radio frequency-based system design, covering signal processing, antenna design, and communication protocols.',
    year: '2022',
  },
];

export const Publications = () => {
  return (
    <section id="publications" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            <span className="gradient-text">Publications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Research articles and technical papers contributing to the fields of wireless communication and system design
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {publications.map((pub, index) => (
            <article
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                      {pub.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                    {pub.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                    {pub.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {pub.year}
                  </div>
                </div>
                <Button variant="outline" size="sm" className="shrink-0">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Paper
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
