import { Link } from 'react-router-dom';
import { ArrowLeft, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SubpageHeaderProps {
  backTo?: string;
  backLabel?: string;
}

export const SubpageHeader = ({ backTo = '/', backLabel = 'Back to Portfolio' }: SubpageHeaderProps) => (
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
      <Button asChild variant="ghost" className="gap-2 text-muted-foreground hover:text-primary">
        <Link to={backTo}>
          <ArrowLeft className="w-4 h-4" /> {backLabel}
        </Link>
      </Button>
    </div>
  </header>
);
