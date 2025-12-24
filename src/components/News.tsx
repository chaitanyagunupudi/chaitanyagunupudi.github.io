import { Newspaper, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const newsItems = [
  {
    title: 'Research Featured in MIT Technology Review',
    date: 'December 2024',
    category: 'Media Coverage',
    excerpt: 'Our groundbreaking work on adversarial machine learning was highlighted as one of the top 10 AI research breakthroughs of 2024.',
    link: '#',
  },
  {
    title: 'Keynote Speaker at AI World Summit 2024',
    date: 'November 2024',
    category: 'Speaking',
    excerpt: 'Delivered keynote address on "The Future of Trustworthy AI" at the annual AI World Summit in San Francisco.',
    link: '#',
  },
  {
    title: '$2.5M NSF Grant Awarded for Federated Learning Research',
    date: 'October 2024',
    category: 'Funding',
    excerpt: 'Received major grant to advance privacy-preserving machine learning techniques for healthcare applications.',
    link: '#',
  },
  {
    title: 'New Book Release: Deep Learning for Cybersecurity',
    date: 'September 2024',
    category: 'Publication',
    excerpt: 'Published comprehensive guide on applying deep learning to modern cybersecurity challenges with O\'Reilly Media.',
    link: '#',
  },
  {
    title: 'Patent Granted for Novel Anomaly Detection System',
    date: 'August 2024',
    category: 'Intellectual Property',
    excerpt: 'USPTO granted patent for innovative real-time network anomaly detection using transformer architectures.',
    link: '#',
  },
];

const categoryColors: Record<string, string> = {
  'Media Coverage': 'bg-blue-500/10 text-blue-400',
  'Speaking': 'bg-purple-500/10 text-purple-400',
  'Funding': 'bg-green-500/10 text-green-400',
  'Publication': 'bg-orange-500/10 text-orange-400',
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
            Updates on research activities, achievements, and media coverage
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {newsItems.map((news, index) => (
            <article
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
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
                <Button variant="ghost" size="sm" className="shrink-0 group-hover:text-primary" asChild>
                  <a href={news.link}>
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" size="lg">
            <Newspaper className="w-4 h-4 mr-2" />
            View All News
          </Button>
        </div>
      </div>
    </section>
  );
};
