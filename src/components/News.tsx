import { Newspaper, Calendar, ExternalLink, Mic, Award, Youtube, GraduationCap, Users, Megaphone } from 'lucide-react';

const newsArticles = [
  // USA
  {
    title: 'AI-Driven Identity and Access Management: Systematic Review & Secure Authentication Framework',
    source: 'ACM Fremont Chapter - Designing Future of Digital Systems Tech Talk',
    country: 'USA',
    date: 'Jan 2026',
    description: 'Invited speaker presentation on AI-driven identity management, covering artificial intelligence, quantum computing, blockchain, and cloud-native systems for next-generation security architectures.',
    link: 'https://fremont.acm.org/',
    type: 'talk',
  },
  {
    title: 'Responsible AI Adoption in Academic Institutions',
    source: 'Terrapin STRONG - University of Maryland',
    country: 'USA',
    date: 'Dec 2025',
    description: 'Presented on intersection of automation, institutional culture, and human connection. Examined AI-enabled tools while preserving community values and trust.',
    link: 'https://terrapinstrong.umd.edu/overview/ts-symposium',
    type: 'lecture',
  },
  {
    title: 'STEM Mentor for Gifted & Talented Students',
    source: 'Warren G. Harding Elementary School, Kenilworth',
    country: 'USA',
    date: '2025',
    description: 'Mentorship program supporting gifted 5th-grade students with project-based learning, critical thinking, and advanced skill development.',
    type: 'mentor',
  },
  // Israel / India
  {
    title: 'Expert Judge - Israeli-Indian Healthcare Hackathon 2025',
    source: 'Israeli-Indian Hackathon',
    country: 'Israel / India',
    date: '2025',
    description: 'Served as Expert Judge for international healthcare technology hackathon with Thapar Institute, Tel Aviv University, and University of Haifa.',
    link: 'https://www.israeli-indian-hackathon.org/#judges',
    type: 'award',
  },
  // India
  {
    title: 'Driving Global Innovation in AI, Cybersecurity, and Cloud Infrastructure',
    source: 'Tech Times News',
    country: 'India',
    date: 'Sep 2025',
    description: 'Featured article highlighting pioneering work in AI data governance, secure cloud architectures, and cybersecurity infrastructure.',
    link: 'https://techtimesnews.org/news/chaitanya-gunupudi-driving-global-innovation-in-ai-cybersecurity-and-cloud-infrastructure',
    type: 'news',
  },
  {
    title: 'AI and Data Science in Autonomous Systems: Campus Shuttle Optimization',
    source: 'AIC 2025 Conference',
    country: 'India',
    date: '2025',
    description: 'Presented research on multi-agent deep reinforcement learning framework achieving 34% reduction in passenger wait times.',
    link: 'https://scrs.in/conference/AIC2025/speaker/talk/1385',
    type: 'talk',
  },
  {
    title: 'Cloud Engineering being the core of AI',
    source: 'Thapar Summer School 2025',
    country: 'India',
    date: 'Jul 2025',
    description: 'Expert podcast discussing balancing engineering with research, identity management in AI applications, and trustworthy LLMs.',
    link: 'https://www.youtube.com/watch?v=QGyQfLeZ16Y&t=1s',
    type: 'podcast',
  },
  {
    title: 'AI in Higher Education: Expert Talk at Thapar Summer School',
    source: 'Thapar Institute of Engineering & Technology',
    country: 'India',
    date: 'Jul 2025',
    description: 'Delivered in-depth lecture on AI-driven personalized learning, intelligent academic analytics, and ethical AI adoption in educational institutions.',
    type: 'lecture',
  },
  {
    title: 'Introduction to AI and Leveraging AI Models Across Campus Departments',
    source: 'Andhra Engineering College',
    country: 'India',
    date: 'Feb 2025',
    description: 'Comprehensive lecture on ML algorithms and AI implementation in education. 85% attendance with 30+ students expressing interest in AI careers.',
    type: 'lecture',
  },
  {
    title: 'Introduction to AI and Practical AI Models for Campus Impact',
    source: 'CSTS Government Kalasala',
    country: 'India',
    date: '2025',
    description: 'Session introducing ChatGPT, Google Gemini, and Claude. Demonstrated how AI tools enhance productivity and learning across disciplines.',
    type: 'lecture',
  },
  {
    title: 'Introducing AI in Higher Education: Practical Models for Campus-Wide Integration',
    source: 'Ramachandra College of Engineering',
    country: 'India',
    date: 'Jun 2024',
    description: 'Guest lecture on Gen AI tools for student empowerment, administrative optimization, and faculty support through intelligent chatbots and adaptive learning systems.',
    type: 'lecture',
  },
  {
    title: 'Foundations of Cloud Computing and Core Cybersecurity Principles',
    source: 'Saanv Info',
    country: 'India',
    date: 'Dec 2022',
    description: 'Guest lecture to 100+ students on cloud architectures, security-by-design, and responsible technology use in enterprise environments.',
    type: 'lecture',
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'podcast':
      return <Youtube className="w-6 h-6 text-primary-foreground" />;
    case 'talk':
      return <Mic className="w-6 h-6 text-primary-foreground" />;
    case 'award':
      return <Award className="w-6 h-6 text-primary-foreground" />;
    case 'lecture':
      return <GraduationCap className="w-6 h-6 text-primary-foreground" />;
    case 'mentor':
      return <Users className="w-6 h-6 text-primary-foreground" />;
    default:
      return <Newspaper className="w-6 h-6 text-primary-foreground" />;
  }
};

const getTypeLabel = (type: string) => {
  switch (type) {
    case 'podcast': return 'Podcast';
    case 'talk': return 'Talk';
    case 'award': return 'Award';
    case 'lecture': return 'Lecture';
    case 'mentor': return 'Mentorship';
    default: return 'News';
  }
};

export const News = () => {
  return (
    <section id="news" className="py-28 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-40 left-10 w-48 h-48 bg-accent/10 organic-shape blur-2xl" />
      <div className="absolute bottom-40 right-10 w-56 h-56 bg-primary/10 organic-shape-alt blur-2xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Megaphone className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Recent highlights</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            <span className="gradient-text">News & Talks</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Media coverage, announcements, and speaking engagements
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-primary mx-auto rounded-full mt-6" />
        </div>

        <div className="max-w-4xl mx-auto space-y-5">
          {newsArticles.map((article, index) => (
            <article
              key={index}
              className="card-organic p-6 group"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-5">
                {/* Icon */}
                <div className="w-14 h-14 icon-organic rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  {getIcon(article.type)}
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Tags row */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="tag-organic">{getTypeLabel(article.type)}</span>
                    <span className="tag-accent">{article.country}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground ml-auto">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-lg font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-2 leading-snug">
                    {article.title}
                  </h3>
                  
                  {/* Source */}
                  <p className="text-sm text-primary/80 font-medium mb-3">
                    {article.source}
                  </p>
                  
                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {article.description}
                  </p>
                </div>
                
                {/* Link button */}
                {article.link && (
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-warm transition-all duration-300 hover:-translate-y-1"
                    aria-label={`Open article: ${article.title ?? 'external link'} (opens in new tab)`}
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
