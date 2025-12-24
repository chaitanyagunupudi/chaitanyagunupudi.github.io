import { Button } from '@/components/ui/button';
import { Mail, Linkedin, BookOpen, MapPin, Download } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start order-1 lg:order-2">
            <div className="relative">
              <div className="w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden gradient-border animate-pulse-glow">
                <div className="w-full h-full bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
                  <span className="text-8xl font-display gradient-text">YU</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-lg animate-float">
                <BookOpen className="w-10 h-10 text-primary-foreground" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-secondary rounded-full text-sm text-muted-foreground animate-fade-in">
                Researcher • Inventor • Author
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
                Dr. <span className="gradient-text">Your Name</span>
              </h1>
              
              <p className="text-xl text-muted-foreground animate-fade-in" style={{ animationDelay: '0.2s' }}>
                Ph.D. in Computer Science
              </p>
              
              <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <MapPin className="w-4 h-4 text-primary" />
                <span>University Name, City, Country</span>
              </div>

              <p className="text-lg text-foreground/80 max-w-xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
                Leading researcher in Artificial Intelligence and Machine Learning with expertise in 
                cybersecurity, deep learning, and autonomous systems. Published author with multiple 
                patents and significant contributions to open-source communities.
              </p>

              {/* Social Links */}
              <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                <a
                  href="mailto:email@university.edu"
                  className="p-3 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-300 hover:scale-110"
                >
                  <BookOpen className="w-5 h-5" />
                </a>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-6 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                <Button variant="hero" size="lg">
                  <Download className="w-4 h-4 mr-2" />
                  Download CV
                </Button>
                <Button variant="outline" size="lg">
                  View Publications
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
