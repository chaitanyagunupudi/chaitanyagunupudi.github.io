import { Github, DollarSign, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    name: 'DollarDollar',
    icon: DollarSign,
    tags: ['Finance', 'Budgeting', 'React', 'Open Source'],
    url: 'https://github.com/harung1993/dollardollar',
    details: {
      problem: 'Many individuals struggle with personal finance management due to lack of accessible, intuitive budgeting tools.',
      contribution: 'Developed an open-source personal finance application with expense tracking, budget management, and smart insights.',
      outcome: 'Empowers users to achieve financial goals through intuitive visualizations and data-driven recommendations.',
      relevance: 'Addresses financial literacy gaps and promotes responsible money management across diverse user demographics.',
    },
  },
  {
    name: 'PantryPal',
    icon: Github,
    tags: ['Food Management', 'Inventory', 'Open Source'],
    url: 'https://github.com/palStack-io/pantrypal-core',
    liveUrl: 'https://pantrypal.palstack.io',
    details: {
      problem: 'Households often waste food due to poor pantry organization and lack of visibility into expiration dates.',
      contribution: 'Core backend infrastructure for an intelligent pantry management system with inventory tracking and expiration alerts.',
      outcome: 'Helps users reduce food waste through smart organization and timely notifications about expiring items.',
      relevance: 'Powers pantrypal.palstack.io — a live application promoting mindful consumption and reducing household food waste.',
    },
  },
  {
    name: 'AIforAll Infrastructure',
    icon: Github,
    tags: ['AI Education', 'Infrastructure', 'Open Source'],
    url: 'https://github.com/chaitanyagunupudi/aiforall-infra',
    liveUrl: 'https://aiforallglobal.org/courses/',
    details: {
      problem: 'AI education lacks accessible, scalable infrastructure to reach underserved communities globally.',
      contribution: 'Infrastructure development for AIforAll Global, enabling scalable delivery of AI education courses.',
      outcome: 'Supports the mission of democratizing AI education through robust, maintainable platform infrastructure.',
      relevance: 'Powers aiforallglobal.org/courses — expanding AI literacy and empowering learners worldwide.',
    },
  },
];

export const OpenSource = () => {
  return (
    <section id="opensource" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Open <span className="gradient-text">Source</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Contributing to the developer community through infrastructure and security tools
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="max-w-2xl mx-auto">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-8 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <project.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.name}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {[project.details.problem, project.details.contribution, project.details.outcome, project.details.relevance].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-secondary text-muted-foreground rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com/chaitanyagunupudi?tab=repositories" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              View GitHub Profile
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
