import { Users, Building, Calendar, ExternalLink } from 'lucide-react';

const memberships = [
  {
    organization: 'IEEE',
    fullName: 'Institute of Electrical and Electronics Engineers',
    role: 'Member',
    description: 'The world\'s largest technical professional organization dedicated to advancing technology for the benefit of humanity.',
    memberSince: '2023',
    website: 'https://www.ieee.org',
  },
  {
    organization: 'ACM',
    fullName: 'Association for Computing Machinery',
    role: 'Member',
    description: 'The world\'s largest educational and scientific computing society, uniting computing educators, researchers, and professionals.',
    memberSince: '2023',
    website: 'https://www.acm.org',
  },
  {
    organization: 'Fremont ACM Chapter',
    fullName: 'ACM Professional Chapter - Fremont',
    role: 'Chapter Member',
    description: 'Local ACM professional chapter fostering computing innovation and community engagement in the Fremont area.',
    memberSince: '2024',
    website: 'https://www.acm.org',
  },
];

const getOrgStyle = (org: string) => {
  if (org === 'IEEE') {
    return 'bg-blue-600/20 text-blue-400 border-blue-500/30';
  }
  if (org.includes('ACM')) {
    return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
  }
  return 'bg-secondary text-muted-foreground border-border';
};

export const Memberships = () => {
  return (
    <section id="memberships" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Professional <span className="gradient-text">Memberships</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Active memberships in leading technical and scientific organizations
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {memberships.map((membership, index) => (
            <article
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group text-center"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
                  <Users className="w-8 h-8 text-primary" />
                </div>

                <div className="flex flex-col items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${getOrgStyle(membership.organization)}`}>
                    <Building className="w-3 h-3" />
                    {membership.organization}
                  </span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/20">
                    {membership.role}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                    {membership.fullName}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {membership.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 px-3 py-2 rounded-lg border border-border/50">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="font-medium">Member since {membership.memberSince}</span>
                </div>

                <a
                  href={membership.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline mt-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Organization
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
