import { ExternalLink, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const publications = [
  {
    title: 'Deep Learning Approaches for Autonomous Vehicle Navigation Systems',
    journal: 'IEEE Transactions on Intelligent Transportation Systems',
    year: '2024',
    authors: 'Your Name, A. Researcher, B. Scientist',
    doi: '10.1109/TITS.2024.xxxxx',
    citations: 45,
  },
  {
    title: 'Adversarial Robustness in Neural Network Architectures: A Comprehensive Study',
    journal: 'Nature Machine Intelligence',
    year: '2023',
    authors: 'Your Name, C. Expert, D. Professor',
    doi: '10.1038/s42256-023-xxxxx',
    citations: 128,
  },
  {
    title: 'Federated Learning for Privacy-Preserving Medical Diagnosis',
    journal: 'Journal of Artificial Intelligence in Medicine',
    year: '2023',
    authors: 'Your Name, E. Doctor, F. Researcher',
    doi: '10.1016/j.artmed.2023.xxxxx',
    citations: 67,
  },
  {
    title: 'Transformer Models for Real-Time Cybersecurity Threat Detection',
    journal: 'ACM Computing Surveys',
    year: '2022',
    authors: 'Your Name, G. Analyst, H. Engineer',
    doi: '10.1145/3xxxxx',
    citations: 234,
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
            Peer-reviewed research articles published in top-tier journals and conferences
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
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                    {pub.title}
                  </h3>
                  <p className="text-primary font-medium text-sm mb-2">{pub.journal}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {pub.year}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {pub.authors}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                    {pub.citations} citations
                  </span>
                  <Button variant="outline" size="sm" asChild>
                    <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" size="lg">
            View All Publications
          </Button>
        </div>
      </div>
    </section>
  );
};
