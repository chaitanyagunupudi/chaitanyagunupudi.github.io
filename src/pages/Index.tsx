import { Helmet } from 'react-helmet-async';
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
      <Helmet>
        <title>Chaitanya Gunupudi | Senior Cloud Platform Engineer & AI Researcher</title>
        <meta name="description" content="Portfolio of Chaitanya Gunupudi — Senior Cloud Platform Engineer & AI Research Practitioner at the University of Maryland. AWS, Azure, Kubernetes, AI/ML, and cybersecurity." />
        <link rel="canonical" href="https://chaitanyagunupudi.github.io/" />
        <meta property="og:title" content="Chaitanya Gunupudi | Senior Cloud Platform Engineer & AI Researcher" />
        <meta property="og:description" content="Cloud infrastructure, AI/ML, and cybersecurity work — publications, patents, open source, and speaking." />
        <meta property="og:url" content="https://chaitanyagunupudi.github.io/" />
        <meta name="twitter:title" content="Chaitanya Gunupudi | Senior Cloud Platform Engineer & AI Researcher" />
        <meta name="twitter:description" content="Cloud infrastructure, AI/ML, and cybersecurity work — publications, patents, open source, and speaking." />
      </Helmet>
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
