import { Github, Code, Cloud, Shield, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    name: 'Cloud Infrastructure Automation',
    description: 'Terraform and CloudFormation templates for deploying scalable, secure cloud infrastructure on AWS and Azure.',
    icon: Cloud,
    tags: ['Terraform', 'AWS', 'Azure', 'IaC'],
  },
  {
    name: 'Kubernetes Deployment Toolkit',
    description: 'Helm charts and automation scripts for deploying containerized applications with best practices for high availability.',
    icon: Code,
    tags: ['Kubernetes', 'Docker', 'Helm', 'DevOps'],
  },
  {
    name: 'ML Security Framework',
    description: 'Machine learning-based security monitoring tools for real-time threat detection in network environments.',
    icon: Shield,
    tags: ['Python', 'ML', 'Security', 'Monitoring'],
  },
  {
    name: 'AI Pipeline Accelerator',
    description: 'Reusable components for building CI/CD pipelines optimized for AI/ML model training and deployment.',
    icon: Cpu,
    tags: ['Jenkins', 'MLOps', 'Python', 'AWS'],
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

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <project.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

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
