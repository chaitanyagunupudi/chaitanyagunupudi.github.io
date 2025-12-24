import { Github, Star, GitFork, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    name: 'DeepSecure',
    description: 'A comprehensive deep learning framework for real-time cybersecurity threat detection and response.',
    stars: 2340,
    forks: 456,
    language: 'Python',
    languageColor: '#3572A5',
    url: '#',
  },
  {
    name: 'AutoML-Vision',
    description: 'Automated machine learning pipeline for computer vision tasks with state-of-the-art model architectures.',
    stars: 1890,
    forks: 312,
    language: 'Python',
    languageColor: '#3572A5',
    url: '#',
  },
  {
    name: 'FedLearn',
    description: 'Privacy-preserving federated learning library supporting heterogeneous client environments.',
    stars: 1456,
    forks: 234,
    language: 'Python',
    languageColor: '#3572A5',
    url: '#',
  },
  {
    name: 'NeuralExplainer',
    description: 'Explainable AI toolkit for interpreting and visualizing neural network predictions.',
    stars: 987,
    forks: 156,
    language: 'TypeScript',
    languageColor: '#2b7489',
    url: '#',
  },
];

export const OpenSource = () => {
  return (
    <section id="opensource" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Open <span className="gradient-text">Source</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Contributing to the developer community through open-source projects
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                    <Github className="w-5 h-5 text-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              </div>

              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="w-4 h-4 text-primary" />
                    {project.stars.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <GitFork className="w-4 h-4" />
                    {project.forks}
                  </span>
                </div>
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: project.languageColor }}
                  />
                  {project.language}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              View GitHub Profile
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
