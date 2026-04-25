import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Experience } from '@/components/Experience';
import { Publications } from '@/components/Publications';
import { Books } from '@/components/Books';
import { Patents } from '@/components/Patents';
import { OpenSource } from '@/components/OpenSource';
import { Speaking } from '@/components/Speaking';
import { Certifications } from '@/components/Certifications';
import { Memberships } from '@/components/Memberships';
import { News } from '@/components/News';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Speaking />
        <Publications />
        <Books />
        <Patents />
        <OpenSource />
        <Certifications />
        <Memberships />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
