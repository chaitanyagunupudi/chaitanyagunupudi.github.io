import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Publications } from '@/components/Publications';
import { Patents } from '@/components/Patents';
import { Conference } from '@/components/Conference';
import { OpenSource } from '@/components/OpenSource';
import { Books } from '@/components/Books';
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
        <Publications />
        <Patents />
        <Conference />
        <OpenSource />
        <Books />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
