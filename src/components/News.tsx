import { Newspaper, Calendar, ArrowRight, Award, Briefcase, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const newsItems = [
  {
    title: 'Ignite-a-thon 2025 Participation',
    date: '2025',
    category: 'Achievement',
    excerpt: 'Participated in Ignite-a-thon 2025 - Turn Your Ideas Into Reality, an innovation challenge focused on transforming concepts into actionable solutions.',
    icon: Award,
  },
  {
    title: 'Machine Learning Security Patent Granted',
    date: '2024',
    category: 'Intellectual Property',
    excerpt: 'Received patent for the Machine Learning Based Wireless Network Security Device, an innovative solution for real-time network threat detection.',
    icon: Award,
  },
  {
    title: 'Continuing AI Infrastructure Innovation',
    date: '2024',
    category: 'Work',
    excerpt: 'Leading AI-ready infrastructure initiatives at University of Maryland, enabling scalable ML model training and deployment pipelines.',
    icon: Briefcase,
  },
  {
    title: 'Cybersecurity Masters Completed',
    date: '2023',
    category: 'Education',
    excerpt: "Completed Master's degree in Cybersecurity from University of Maryland Global Campus, enhancing expertise in security architecture and threat management.",
    icon: GraduationCap,
  },
  {
    title: 'ISO/IEC 27001 Lead Auditor Certified',
    date: '2023',
    category: 'Certification',
    excerpt: 'Achieved ISO/IEC 27001 Lead Auditor certification, demonstrating expertise in information security management systems auditing.',
    icon: Award,
  },
];

const categoryColors: Record<string, string> = {
  'Achievement': 'bg-purple-500/10 text-purple-400',
  'Work': 'bg-blue-500/10 text-blue-400',
  'Education': 'bg-green-500/10 text-green-400',
  'Certification': 'bg-orange-500/10 text-orange-400',
  'Intellectual Property': 'bg-pink-500/10 text-pink-400',
};

export const News = () => {
  return (
    <section id="news" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Latest <span className="gradient-text">News</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Updates on achievements, certifications, and professional milestones
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {newsItems.map((news, index) => (
            <article
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <news.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[news.category]}`}>
                      {news.category}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {news.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                    {news.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {news.excerpt}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
