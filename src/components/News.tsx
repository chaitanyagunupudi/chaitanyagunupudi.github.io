import { Newspaper, Calendar, ExternalLink, Mic, Award, Youtube, GraduationCap, Users } from 'lucide-react';

const newsArticles = [
  // USA
  {
    title: 'Responsible AI Adoption in Academic Institutions',
    source: 'Terrapin STRONG - University of Maryland',
    country: 'USA',
    date: 'Dec 2025',
    description: 'Presented on intersection of automation, institutional culture, and human connection. Examined AI-enabled tools while preserving community values and trust.',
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
      return <Youtube className="w-7 h-7 text-primary" />;
    case 'talk':
      return <Mic className="w-7 h-7 text-primary" />;
    case 'award':
      return <Award className="w-7 h-7 text-primary" />;
    case 'lecture':
      return <GraduationCap className="w-7 h-7 text-primary" />;
    case 'mentor':
      return <Users className="w-7 h-7 text-primary" />;
    default:
      return <Newspaper className="w-7 h-7 text-primary" />;
  }
};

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
                  {getIcon(article.type)}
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
                  <p className="text-sm text-primary/80 font-medium mb-2">{article.source} <span className="text-muted-foreground">• {article.country}</span></p>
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
