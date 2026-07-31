import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, Leaf, Heart, Users, GraduationCap, Megaphone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const outreachAreas = [
  {
    icon: GraduationCap,
    title: 'STEM Mentorship',
    description: 'Long-term mentoring for K–12 and undergraduate students through structured programs and ad-hoc career guidance.',
    items: [
      { label: 'Harding Elementary STEM Mentor', detail: 'TryEngineering Together — supporting elementary STEM learners' },
      { label: 'IEEE CS USF × FWCS Mentorship Program 2026', detail: 'Mentoring computer science students through professional development' },
    ],
  },
  {
    icon: Users,
    title: 'Hackathons & BuildFests',
    description: 'Judging, mentoring, and volunteering at student and community hackathons to help teams turn ideas into working systems.',
    items: [
      { label: 'Bitcamp 2026 — Mentor', detail: 'University of Maryland' },
      { label: 'Social Impact BuildFest 2026 — Mentor', detail: 'Volunteering / technical mentorship' },
      { label: 'SwampHacks XII — Mentor', detail: 'University of Florida hackathon mentorship' },
      { label: 'HackDavis 2026 — Judge', detail: 'University of California, Davis' },
      { label: 'HackBI 2026 — Judge', detail: 'Student hackathon' },
      { label: 'Mouse Emoti-Con 2026 — Judge', detail: 'Youth tech and design challenge' },
    ],
  },
  {
    icon: Megaphone,
    title: 'Community & Chapter Leadership',
    description: 'Building local communities around AI, cloud, and security through chapter leadership and public learning events.',
    items: [
      { label: 'AI Collective Silver Spring — Chapter Co-Lead', detail: 'Organizing local meetups and gatherings for AI builders and researchers across the DMV region' },
      { label: 'IEEE YESIST12 Ambassador', detail: 'Promoting IEEE YESIST12 2026 at regional level' },
      { label: 'SPARK Intelligence Laboratory — Founder', detail: 'Founder of an independent research lab focused on AI, cloud, and security education' },
    ],
  },
  {
    icon: Calendar,
    title: 'Workshops & Guest Sessions',
    description: 'Hands-on workshops and invited sessions that translate complex topics into accessible learning experiences.',
    items: [
      { label: 'ACM Fremont Tech Talk — Digital Systems', detail: 'Invited speaker at ACM Fremont Chapter' },
      { label: 'GDG Hudson HVTech — Speaker', detail: 'Building Secure DevSecOps Architectures for AI and LLM Workloads' },
      { label: 'Information Security & Ethical Hacking Essentials with Generative AI', detail: 'ABV-IIITM Gwalior × Ditto Security Innovations workshop' },
      { label: 'Familiarisation Workshop on Quantum Computing', detail: 'IISc Bengaluru, February 2026' },
    ],
  },
];

const Outreach = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Outreach & Community | Chaitanya Gunupudi</title>
        <meta name="description" content="Outreach, mentorship, and community work by Chaitanya Gunupudi — STEM mentorship, hackathon judging, chapter leadership, and workshops." />
        <link rel="canonical" href="https://chaitanyagunupudi.xyz/outreach" />
        <meta property="og:title" content="Outreach & Community | Chaitanya Gunupudi" />
        <meta property="og:description" content="STEM mentorship, hackathon judging, community leadership, and educational workshops." />
        <meta property="og:url" content="https://chaitanyagunupudi.xyz/outreach" />
        <meta name="twitter:title" content="Outreach & Community | Chaitanya Gunupudi" />
        <meta name="twitter:description" content="STEM mentorship, hackathon judging, community leadership, and educational workshops." />
      </Helmet>

      {/* Header */}
      <header className="bg-background/95 backdrop-blur-md border-b border-border shadow-warm sticky top-0 z-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 icon-organic rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-2xl font-bold">
              <span className="gradient-text">CG</span>
            </span>
          </Link>
          <Link to="/">
            <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-primary">
              <ArrowLeft className="w-4 h-4" /> Back to Portfolio
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-5xl">
        {/* Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Giving back</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Outreach & <span className="gradient-text">Community</span>
          </h1>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Mentorship, STEM outreach, hackathon judging, and community building — translating experience into opportunity for others.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-primary mx-auto rounded-full mt-6" />
        </div>

        {/* Outreach Areas */}
        <div className="grid md:grid-cols-2 gap-6">
          {outreachAreas.map((area) => (
            <div key={area.title} className="card-organic p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/10 rounded-2xl flex items-center justify-center">
                  <area.icon className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-display text-xl font-bold text-foreground">{area.title}</h2>
              </div>
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{area.description}</p>
              <ul className="space-y-3">
                {area.items.map((item) => (
                  <li key={item.label} className="border-l-2 border-primary/30 pl-4">
                    <p className="text-foreground font-medium text-sm">{item.label}</p>
                    {item.detail && <p className="text-muted-foreground text-xs mt-0.5">{item.detail}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center card-organic p-8 md:p-10">
          <h2 className="font-display text-2xl font-bold mb-3">Want to collaborate on outreach?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            I am always open to mentoring, judging, speaking, or supporting STEM and cybersecurity initiatives.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/">
              <Button variant="hero" size="lg" className="shadow-glow">
                Get in Touch
              </Button>
            </Link>
            <Link to="/calendar">
              <Button variant="outline" size="lg">
                View My Calendar
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Outreach;
