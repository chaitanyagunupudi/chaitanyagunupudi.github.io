import { Link } from 'react-router-dom';
import { Leaf, Heart } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border bg-card/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-primary/5 organic-shape blur-2xl" />
      <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-accent/5 organic-shape-alt blur-xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 icon-organic rounded-xl flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold">
              <span className="gradient-text">Chaitanya Gunupudi</span>
            </span>
          </div>
          
          {/* Quick links */}
          <nav aria-label="Footer" className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
            <Link to="/calendar" className="hover:text-primary transition-colors">Calendar</Link>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
            <Link to="/outreach" className="hover:text-primary transition-colors">Outreach</Link>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} Chaitanya Gunupudi. All rights reserved.
          </p>

          {/* Made with love */}
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-primary animate-pulse" /> for innovation
          </p>
        </div>
      </div>
    </footer>
  );
};
