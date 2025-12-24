import { GraduationCap, Award, Users, Lightbulb } from 'lucide-react';

const stats = [
  { icon: GraduationCap, value: '50+', label: 'Publications' },
  { icon: Award, value: '15+', label: 'Patents' },
  { icon: Users, value: '1000+', label: 'Citations' },
  { icon: Lightbulb, value: '20+', label: 'Projects' },
];

export const About = () => {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-semibold">
              Pushing the Boundaries of AI Research
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I am a dedicated researcher and educator with over a decade of experience in 
              artificial intelligence, machine learning, and cybersecurity. My work focuses 
              on developing innovative solutions that bridge the gap between theoretical 
              research and practical applications.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Throughout my career, I have contributed to numerous high-impact publications 
              in top-tier journals and conferences, secured multiple patents for groundbreaking 
              technologies, and actively contributed to the open-source community. I am 
              passionate about mentoring the next generation of researchers and fostering 
              collaborative research environments.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My current research interests include deep learning architectures, adversarial 
              machine learning, autonomous systems, and the ethical implications of AI 
              technologies.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 bg-card rounded-xl border border-border card-hover text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="text-3xl font-display font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Research Interests */}
        <div className="mt-16">
          <h3 className="text-2xl font-display font-semibold text-center mb-8">
            Research Interests
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Deep Learning',
              'Machine Learning',
              'Cybersecurity',
              'Natural Language Processing',
              'Computer Vision',
              'Autonomous Systems',
              'Reinforcement Learning',
              'AI Ethics',
            ].map((interest, index) => (
              <span
                key={index}
                className="px-5 py-2 bg-secondary text-foreground rounded-full text-sm font-medium border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 cursor-default"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
