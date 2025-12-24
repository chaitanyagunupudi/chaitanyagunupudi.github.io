import { Heart } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-display text-xl font-bold">
            <span className="gradient-text">Chaitanya Gunupudi</span>
          </div>
          
          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} Chaitanya Gunupudi. All rights reserved.
          </p>

          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-primary" /> for innovation
          </p>
        </div>
      </div>
    </footer>
  );
};
