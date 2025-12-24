import { Newspaper, Calendar, ExternalLink } from 'lucide-react';

const newsArticles = [
  {
    title: 'Sample News Article Title',
    source: 'Publication Name',
    date: 'Dec 2024',
    description: 'Brief description of the news article or media coverage.',
    link: '#',
  },
  {
    title: 'Another News Feature',
    source: 'Industry Magazine',
    date: 'Nov 2024',
    description: 'Description of the feature or interview highlighting achievements.',
    link: '#',
  },
  {
    title: 'Research Breakthrough Coverage',
    source: 'Tech News',
    date: 'Oct 2024',
    description: 'Coverage of research work or project achievements.',
    link: '#',
  },
];

export const News = () => {
  return (
    <section id="news" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            <span className="gradient-text">News / Talks</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Media coverage, announcements, and speaking engagements
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="max-w-4xl mx-auto grid gap-6">
          {newsArticles.map((article, index) => (
            <article
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Newspaper className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground shrink-0">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </span>
                  </div>
                  <p className="text-sm text-primary/80 font-medium mb-2">{article.source}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {article.description}
                  </p>
                </div>
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
