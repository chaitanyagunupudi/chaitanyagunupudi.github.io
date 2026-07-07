import { Button } from '@/components/ui/button';
import { Mail, Linkedin, BookOpen, MapPin, Download, GraduationCap, Leaf, Eye, MessageCircle } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.jpg';

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Warm Organic Background */}
      <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} />
      
      {/* Organic floating shapes */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 organic-shape blur-2xl animate-float-soft" />
      <div className="absolute bottom-32 left-10 w-48 h-48 bg-accent/15 organic-shape-alt blur-2xl animate-float-soft" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-primary/5 rounded-full blur-xl animate-float-soft" style={{ animationDelay: '1.5s' }} />
      
      {/* Subtle decorative lines */}
      <div className="absolute top-40 left-20 w-px h-32 bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden lg:block" />
      <div className="absolute bottom-40 right-32 w-24 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent hidden lg:block" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              {/* Organic shape background behind image */}
              <div className="absolute -inset-8 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 organic-shape blur-sm" />
              
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-[2.5rem] overflow-hidden organic-border shadow-elevated animate-pulse-organic">
                <img 
                  src={profilePhoto} 
                  alt="Chaitanya Gunupudi" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              
              {/* Floating accent element */}
              <div className="absolute -bottom-6 -left-6 w-20 h-20 icon-accent rounded-2xl flex items-center justify-center shadow-warm animate-float-soft">
                <Leaf className="w-8 h-8 text-accent-foreground" />
              </div>
              
              {/* Secondary floating element */}
              <div className="absolute -top-4 -right-4 w-16 h-16 icon-organic rounded-xl flex items-center justify-center shadow-warm animate-float-soft" style={{ animationDelay: '2s' }}>
                <BookOpen className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="space-y-8">
              {/* Stats badges */}
              <div className="flex items-center justify-center lg:justify-start gap-3 animate-fade-in">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-border shadow-warm">
                  <Eye className="w-3.5 h-3.5 text-primary" />
                  <span className="text-sm font-medium text-foreground">500+ Profile Views</span>
                </div>
              </div>

              {/* Role tag */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-card/80 backdrop-blur-sm rounded-full border border-border shadow-warm animate-fade-in" style={{ animationDelay: '0.05s' }}>
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span className="text-sm font-medium text-foreground">Researcher • Cloud Engineer • AI Specialist</span>
              </div>
              
              {/* Name */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <span className="text-foreground">Chaitanya</span>
                <br />
                <span className="gradient-text">Gunupudi</span>
                <span className="sr-only"> — Senior Cloud Platform Engineer & AI Research Practitioner</span>
              </h1>
              
              {/* Title & Tagline */}
              <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <p className="text-xl md:text-2xl text-muted-foreground font-display italic">
                  Senior Cloud Platform Engineer & AI Research Practitioner
                </p>
                <p className="text-xs md:text-sm text-muted-foreground max-w-lg">
                  Contributions spanning AI-driven cybersecurity, Education Sector, healthcare cloud systems, and applied research with national and global relevance
                </p>
              </div>
              
              {/* Location */}
              <div className="flex items-center justify-center lg:justify-start gap-3 text-muted-foreground animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm">University of Maryland Research Center, College Park, MD</span>
              </div>

              {/* Description */}
              <p className="text-lg text-foreground/80 max-w-xl leading-relaxed animate-fade-in" style={{ animationDelay: '0.4s' }}>
                Expert in Cloud Infrastructure, AI Solutions, and Cybersecurity. Specializing in AWS, Azure, 
                and hybrid cloud environments with a focus on AI/ML deployment pipelines and enterprise-grade solutions.
              </p>

              {/* Social Links */}
              <div className="flex items-center justify-center lg:justify-start gap-3 pt-2 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                {[
                  { icon: Mail, href: 'mailto:chaitanya.gunupudi970@gmail.com', label: 'Email' },
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/chaitanyagunupudi', label: 'LinkedIn' },
                  { icon: GraduationCap, href: 'https://orcid.org/0009-0008-7931-9896', label: 'ORCID' },
                  { icon: BookOpen, href: 'https://topmate.io/chaitanya_gunupudi/', label: 'Topmate' },
                ].map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto') ? undefined : '_blank'}
                    rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                    className="p-3.5 bg-card hover:bg-primary hover:text-primary-foreground rounded-xl border border-border shadow-warm transition-all duration-300 hover:scale-110 hover:shadow-elevated hover:-translate-y-1"
                    aria-label={social.label}
                    style={{ animationDelay: `${0.5 + index * 0.05}s` }}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>

              {/* ORCID Badge */}
              <div className="flex items-center justify-center lg:justify-start gap-2 animate-fade-in" style={{ animationDelay: '0.55s' }}>
                <span className="tag-accent">
                  ORCID: 0009-0008-7931-9896
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                <Button variant="hero" size="lg" className="shadow-glow" asChild>
                  <a href="/cv.pdf" download="Chaitanya_Gunupudi_CV.pdf">
                    <Download className="w-4 h-4 mr-2" />
                    Download CV
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="#publications">View Publications</a>
                </Button>
                <Button variant="accent" size="lg" asChild>
                  <a href="https://topmate.io/chaitanya_gunupudi" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Book an Appointment
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
