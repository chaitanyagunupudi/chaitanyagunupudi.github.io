import { ExternalLink, Calendar, FileText, BookOpen, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const publications = [
  {
    title: 'AI-Driven Secure Bed Allocation Ecosystem for Multi-Hospital Networks',
    journal: 'IEEE 3rd Global Conference on Wireless Computing and Networking (GCWCN)',
    type: 'Conference',
    description: 'Presented at IEEE GCWCN 2025 in Bombay, this paper proposes an AI-driven secure ecosystem for optimizing hospital bed allocation across multi-hospital networks, enhancing healthcare resource management and patient care coordination.',
    year: '2025',
    authors: 'Chaitanya Gunupudi',
    keywords: ['AI', 'Healthcare', 'Hospital Networks', 'Bed Allocation', 'Wireless Computing'],
    ieeeMember: true,
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'The Double-Edged Sword of Connectivity: A Comprehensive Review of IoT\'s Promise, Peril, and the Unseen Vulnerabilities Fueling a Global Security Crisis',
    journal: 'IEEE Access',
    type: 'Peer Review',
    description: 'Comprehensive review examining how IoT innovations improve convenience, healthcare, and sustainability while creating major security risks. Analyzes vulnerabilities in connectivity and data collection, discussing security measures including strong passwords, multi-factor authentication, secure designs, and global standards. Explores emerging technologies like quantum-resistant encryption, blockchain, and AI-driven threat detection.',
    year: '2025',
    authors: 'Yusuf Usman, Chaitanya Gunupudi, Taskin Kocak, Robert Akl, Robin Chataut',
    keywords: ['Internet of Things', 'Cybersecurity', 'Smart Devices', 'Security Vulnerabilities', 'AI Threat Detection'],
    ieeeMember: true,
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'Cybersecurity Challenges in the Offshore Oil and Gas Industry',
    journal: 'IEEE Access',
    type: 'Peer Review',
    description: 'Comprehensive review examining the interplay between conventional control systems (SCADA, DCS, PLCs) and emerging technologies (AI, ML, LLM) in fortifying oil and gas security. Analyzes evolving threat landscape including nation-state actors and ransomware attacks like Colonial Pipeline, while exploring AI/ML-powered threat detection, blockchain for data integrity, and quantum computing implications.',
    year: '2025',
    authors: 'Yusuf Usman, Chaitanya Gunupudi, Robert Akl, Robin Chataut',
    keywords: ['Cybersecurity', 'Oil and Gas Industry', 'SCADA Systems', 'Critical Infrastructure', 'AI/ML Security'],
    ieeeMember: true,
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'Artificial Intelligence in Identity and Access Management: A Systematic Review and Framework for Fraud-Proof Authentication',
    journal: 'IEEE Access',
    type: 'Peer Review',
    description: 'Comprehensive systematic review of AI/ML integration in IAM systems. Demonstrates fraud reductions exceeding 70% and 95%+ authentication accuracy through behavioral biometrics, anomaly detection, and contextual risk scoring. Covers Zero Trust Architecture, passwordless authentication, and quantum-resistant cryptography.',
    year: '2025',
    authors: 'Yusuf Usman, Santosh Kumar, Chaitanya Gunupudi, Jayasree Rangu, Stephen Nonye Offor, Robert Akl, Robin Chataut',
    keywords: ['Identity and Access Management', 'Artificial Intelligence', 'Fraud Detection', 'Behavioral Biometrics', 'Zero Trust Architecture'],
    ieeeMember: true,
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'AI-Powered Fraud Analytics For Cybersecurity Enhancement',
    journal: 'United International Journal of Multidisciplinary Research (UIJMR)',
    type: 'Research Paper',
    description: 'Investigates machine learning algorithms in fraud analytics, focusing on multi-modal behavioral pattern recognition for proactive fraud prevention. Achieved 98.5-99.2% classification accuracy with 1-2% false positive rates.',
    year: '2025',
    volume: 'Vol-2, Issue 2',
    pages: 'pp. 301-308',
    doi: '10.37854/UIJMR.2025.2.2.308',
    authors: 'Chaitanya Gunupudi, Prem Suhas Tamanna',
    issn: '3048-6726',
    impactFactor: '5.446 (SJIF)',
    keywords: ['Fraud Analytics', 'AI', 'Machine Learning', 'Cybersecurity', 'Behavioral Analytics'],
    url: 'https://www.uijmr.in',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'A Hybrid Zero-Trust–Driven Cloud Architecture for Securing Distributed Electronic Health Records in AI-Enabled Healthcare Ecosystems',
    journal: 'International Journal of Advanced Research in Engineering and Technology (IJARET)',
    type: 'Research Paper',
    description: 'Proposes a hybrid cloud architecture guided by Zero-Trust Security principles to safeguard EHRs in AI-enabled healthcare ecosystems. Combines federated data access, continuous authentication, and micro-segmentation.',
    year: '2018',
    volume: 'Volume 9, Issue 2',
    pages: 'pp. 116-131',
    doi: '10.34218/IJARET_09_02_015',
    authors: 'Kalyana Krishna Kondapalli, Chaitanya Gunupudi',
    issn: 'Print: 0976-6480, Online: 0976-6499',
    keywords: ['Zero-Trust Security', 'EHR', 'Cloud', 'AI', 'HIPAA'],
    url: 'https://iaeme.com/Home/issue/IJARET?Volume=9&Issue=2',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'Enhancing Highway Traffic Safety Using Wireless Communication',
    journal: 'Research Publication',
    type: 'Research Paper',
    description: 'A comprehensive study on leveraging wireless communication technologies to improve traffic safety systems on highways, focusing on real-time data transmission and vehicle-to-infrastructure communication.',
    year: '2023',
    authors: 'Chaitanya Gunupudi',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'System Design Using RF',
    journal: 'Technical Publication',
    type: 'Technical Paper',
    description: 'Detailed analysis and implementation strategies for radio frequency-based system design, covering signal processing, antenna design, and communication protocols.',
    year: '2022',
    authors: 'Chaitanya Gunupudi',
    orcid: '0009-0008-7931-9896',
  },
];

export const Publications = () => {
  return (
    <section id="publications" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            <span className="gradient-text">Publications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Peer-reviewed research articles in AI, cybersecurity, cloud architecture, and wireless communication
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full mt-4" />
          
          <a 
            href="https://orcid.org/0009-0008-7931-9896"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 px-4 py-2 bg-green-500/10 text-green-400 rounded-full text-sm font-medium hover:bg-green-500/20 transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            View Full ORCID Profile
          </a>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {publications.map((pub, index) => (
            <article
              key={index}
              className="p-6 bg-card rounded-xl border border-border card-hover group"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                        {pub.type}
                      </span>
                      {pub.ieeeMember && (
                        <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-xs font-medium">
                          IEEE
                        </span>
                      )}
                      {pub.doi && (
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium">
                          DOI
                        </span>
                      )}
                      {pub.impactFactor && (
                        <span className="px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full text-xs font-medium">
                          IF: {pub.impactFactor}
                        </span>
                      )}
                      <span className="px-2 py-0.5 bg-green-500/10 text-green-400 rounded text-xs">
                        ORCID
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 mb-2 leading-tight">
                      {pub.title}
                    </h3>
                    <p className="text-primary font-medium text-sm mb-2">{pub.journal}</p>
                    <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                      {pub.description}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {pub.year}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {pub.authors}
                      </span>
                    </div>

                    {pub.volume && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                          {pub.volume}
                        </span>
                        {pub.pages && (
                          <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                            {pub.pages}
                          </span>
                        )}
                        {pub.issn && (
                          <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                            ISSN: {pub.issn}
                          </span>
                        )}
                      </div>
                    )}

                    {pub.keywords && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {pub.keywords.map((keyword, idx) => (
                          <span key={idx} className="text-xs text-muted-foreground border border-border px-2 py-1 rounded">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    )}

                    {pub.doi && (
                      <div className="text-xs text-muted-foreground font-mono mb-3">
                        DOI: <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{pub.doi}</a>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pl-16">
                  {pub.url && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={pub.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Paper
                      </a>
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" asChild>
                    <a href={`https://orcid.org/${pub.orcid}`} target="_blank" rel="noopener noreferrer">
                      <BookOpen className="w-4 h-4 mr-2" />
                      ORCID
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
