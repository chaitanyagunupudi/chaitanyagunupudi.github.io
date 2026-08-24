import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Leaf } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Publications', href: '#publications' },
  { name: 'Books', href: '#books' },
  { name: 'Patents', href: '#patents' },
  { name: 'Open Source', href: '#opensource' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'News/Talks', href: '#news' },
  { name: 'Calendar', href: '/calendar' },
  { name: 'Outreach', href: '/outreach' },
  { name: 'Contact', href: '#contact' },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-warm'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 icon-organic rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-2xl font-bold">
              <span className="gradient-text">CG</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isRoute = link.href.startsWith('/');
              const className = "px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary relative transition-colors duration-300 group";
              const underline = <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-3/4" />;
              return isRoute ? (
                <Link key={link.name} to={link.href} className={className}>
                  {link.name}
                  {underline}
                </Link>
              ) : (
                <a key={link.name} href={link.href} className={className}>
                  {link.name}
                  {underline}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden py-6 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map((link, index) => {
                const isRoute = link.href.startsWith('/');
                const className = "px-4 py-3 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-xl transition-all duration-300";
                const props = { onClick: () => setIsMobileMenuOpen(false), style: { animationDelay: `${index * 0.05}s` } };
                return isRoute ? (
                  <Link key={link.name} to={link.href} className={className} {...props}>
                    {link.name}
                  </Link>
                ) : (
                  <a key={link.name} href={link.href} className={className} {...props}>
                    {link.name}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
