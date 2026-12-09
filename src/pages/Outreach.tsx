import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, Leaf, Mail, Contact2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ContactEntry {
  email: string;
  label?: string;
}

const swampHacksContacts: ContactEntry[] = [
  { email: 'cgunupud@umd.edu', label: 'University of Maryland' },
  { email: 'ramsamoojm@ufl.edu', label: 'University of Florida' },
  { email: 'Kashif.saleem@subscriptionflow.com', label: 'SubscriptionFlow' },
  { email: 'kkmurthyt21@gmail.com' },
  { email: 'ather.techie@gmail.com' },
  { email: 'vanama.siva@gmail.com' },
  { email: 'anuragbihani@gmail.com' },
  { email: 'KBitra@outlook.com' },
  { email: 'srirangan9224@gmail.com' },
  { email: 'ccclarissa126@gmail.com' },
  { email: 'necrospre@gmail.com' },
];

const Outreach = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Outreach Contacts | Chaitanya Gunupudi</title>
        <meta name="description" content="Professional outreach contacts and network directory for Chaitanya Gunupudi." />
        <link rel="canonical" href="https://chaitanyagunupudi.github.io/outreach" />
        <meta property="og:title" content="Outreach Contacts | Chaitanya Gunupudi" />
        <meta property="og:description" content="Professional outreach contacts and network directory." />
        <meta property="og:url" content="https://chaitanyagunupudi.github.io/outreach" />
        <meta name="twitter:title" content="Outreach Contacts | Chaitanya Gunupudi" />
        <meta name="twitter:description" content="Professional outreach contacts and network directory." />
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

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 rounded-full mb-3">
            <Contact2 className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">Outreach</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold mb-2">
            SwampHacks XII Mentor Applications
          </h1>
          <p className="text-muted-foreground font-body text-sm max-w-xl mx-auto">
            Contact list for mentor applications and coordination.
          </p>
        </div>

        {/* Contacts */}
        <div className="card-organic p-4">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {swampHacksContacts.map((contact) => (
              <li key={contact.email}>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center gap-2.5 hover:bg-primary/5 rounded-lg p-2 -mx-2 transition-colors duration-200"
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-primary/20 to-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <Mail className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-foreground text-sm font-medium truncate">{contact.email}</p>
                    {contact.label && (
                      <p className="text-xs text-muted-foreground">{contact.label}</p>
                    )}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
};

export default Outreach;
