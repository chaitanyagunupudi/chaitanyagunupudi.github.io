import { ExternalLink, Calendar, FileText, BookOpen, Users, Download, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';

const publications = [
  {
    title: 'Guardrails and Archivist Oversight for AI-Assisted Access to Digital Archives',
    journal: '11th Workshop on Computational Archival Science (CAS), 2026 IEEE International Conference on Big Data (IEEE BigData 2026)',
    publisher: 'IEEE',
    type: 'Conference',
    description: 'Proposes guardrails that support archivists when researchers use generative AI assistants with digital archives. Builds on existing institutional access tags (open, limited, restricted) and enforces role and item tags inside the retrieval query so restricted material never reaches the model. Treats record text as untrusted data, filters personal information, rights-restricted material and bypass attempts, tracks what a conversation has already disclosed, and verifies each claim against a cited record. Archivists set rules ahead of time and review only flagged cases; a provenance record captures what the AI showed, to whom and why. A design proposal with a pilot evaluation plan; no implementation or measured results are reported.',
    year: '2026',
    month: 'December',
    authors: 'Rajesh Kumar Gnanasekaran, Chaitanya Gunupudi',
    keywords: ['Digital Archives', 'Generative AI', 'Guardrails', 'Access Control', 'Retrieval-Augmented Generation', 'Prompt Injection', 'Human Oversight', 'Provenance'],
    ieeeMember: true,
    url: 'https://ai-collaboratory.net/cas/cas-workshops/ieee-big-data-2026-cas-11/',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'AI-Driven Student Services Chatbot with Adaptive Learning',
    journal: 'Journal of Current Research in Engineering and Science (JCRES), Volume 9, Issue 1, January 2026, Paper Number 21',
    publisher: 'JCRES',
    type: 'Research Paper',
    description: 'Presents an intelligent student services chatbot that combines rule-based precision with a BERT model fine-tuned for educational queries, unifying information retrieval, a professor directory, student–faculty communication, and feedback collection behind FERPA-aligned security (OAuth 2.0, encryption, attribute-based access control, audit logging). A six-month pilot across three departments with 1,500 students and 200 faculty reached a 92% query resolution rate, 95% intent classification accuracy, and 88% user satisfaction, and cut administrative email volume by 67%.',
    year: '2026',
    month: 'January',
    volume: 'Volume 9, Issue 1',
    pages: 'Paper No. 21',
    authors: 'Chaitanya Gunupudi, Prem Suhas Tamanna',
    issn: '2581-611X',
    keywords: ['Chatbot Systems', 'AI', 'Machine Learning', 'Educational Technology'],
    url: 'https://www.psvpec.in/jcres/2026_1/A21.pdf',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'Real-Time Explainable Multimodal ML for Clinical Decision Intelligence: A Hybrid Supervised–Unsupervised CDSS Framework',
    journal: 'International Journal of Drug Delivery Technology (IJDDT), Vol. 16, Issue 16s, 2026',
    publisher: 'IJDDT',
    type: 'Research Paper',
    description: 'Presents a multimodal ML framework for real-time clinical decision support that integrates structured EHR data, lab results, and imaging-derived features. Combines supervised models (Random Forest, Gradient Boosting, SVM, Logistic Regression) with unsupervised techniques (k-means, PCA), and uses SHAP for global and patient-level explanations to support diagnosis, risk prediction, and personalized treatment planning.',
    year: '2026',
    month: 'January',
    volume: 'Volume 16, Issue 16s',
    pages: 'pp. 803-813',
    doi: '10.25258/ijddt.16.16s.87',
    authors: 'Kalyana Krishna Kondapalli, Chaitanya Gunupudi',
    keywords: ['Machine Learning', 'Clinical Decision Support', 'Supervised Learning', 'Unsupervised Learning', 'SHAP', 'Explainable AI', 'Healthcare'],
    url: 'https://impactfactor.org/PDF/IJDDT/16/IJDDT,Vol16,Issue16s,Article87.pdf',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'Adaptive AI-Driven Threat Intelligence Framework for Proactive Cyber Defense in Dynamic Network Environments',
    journal: 'International Conference on AI-Driven Smart Systems and Ubiquitous Computing (ICAUC-2026)',
    publisher: 'IEEE',
    type: 'Conference',
    description: 'Proposes an Adaptive AI-Driven Threat Intelligence Framework (AID-TIF) integrating machine learning, deep learning, and reinforcement learning for proactive cyber defense. Achieves 95% detection accuracy for known attacks and 85% for unseen threats with a 3% false positive rate, enabling rapid threat detection within 1.5 seconds and automated mitigation within 5 seconds.',
    year: '2026',
    month: 'March',
    doi: '10.1109/ICAUC68182.2026.11441080',
    authors: 'Mohit Garg, Phani Rohitha Kaza, Akash Kilaru, Syed Sadique Basha, Chaitanya Gunupudi, Kalyana Krishna Kondapalli',
    keywords: ['Adaptive AI', 'Threat Intelligence', 'Cyber Defense', 'Machine Learning', 'Deep Learning'],
    ieeeMember: true,
    url: 'https://ieeexplore.ieee.org/document/11441080',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'A Machine Learning–based Approach for Intelligent Clinical Decision Support',
    journal: 'International Conference on Machine Learning and Autonomous Systems (ICMLAS-2026)',
    publisher: 'IEEE',
    type: 'Conference',
    description: 'Presents an ML-based Clinical Decision Support System (CDSS) integrating supervised and unsupervised learning across heterogeneous clinical data sources (EHRs, medical imaging, lab results). Benchmarks Random Forest, Gradient Boosting Machines, and SVM, with Random Forest achieving 92% accuracy and 0.89 F1-score. Incorporates SHAP-based explainable AI to support transparent, real-time clinical decision-making.',
    year: '2026',
    month: 'May',
    isbn: '979-8-3315-7457-4',
    doi: '10.1109/ICMLAS67792.2026.11483841',
    authors: 'Tirumala Ashish Kumar Manne, Chaitanya Gunupudi, Kalyana Krishna Kondapalli, Bhasker Reddy Ande, Ranjith Singhu Ganapathy',
    keywords: ['Machine Learning', 'Clinical Decision Support', 'Explainable AI', 'Healthcare', 'Predictive Analytics'],
    ieeeMember: true,
    url: 'https://ieeexplore.ieee.org/document/11483841',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'AI-Driven Secure Bed Allocation Ecosystem for Multi-Hospital Networks',
    journal: 'IEEE 3rd Global Conference on Wireless Computing and Networking (GCWCN)',
    publisher: 'IEEE',
    type: 'Conference',
    description: 'Proposes an AI-autonomous, private bed reservation system combining AI, blockchain, NLP, cybersecurity, and cloud technology for optimized bed allocation across multi-hospital networks. Features predictive algorithms, RFID-based identity verification, facial recognition, and real-time diagnosis-driven alerts.',
    year: '2025',
    month: 'November',
    doi: '10.1109/GCWCN66157.2025.11448383',
    authors: 'Kalyana Krishna Kondapalli, Kiruthikaa Natarajan Srinivasan, Srinivasan Venkatasubramanian, Goutham Rayapati, Rishiraj Kohli, Chaitanya Gunupudi',
    keywords: ['AI-driven Healthcare', 'Blockchain', 'Bed Allocation', 'Patient Verification', 'Cybersecurity'],
    ieeeMember: true,
    url: 'https://ieeexplore.ieee.org/document/11448383',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'The Double-Edged Sword of Connectivity: A Comprehensive Review of IoT\'s Promise, Peril, and the Unseen Vulnerabilities Fueling a Global Security Crisis',
    journal: 'IEEE Access',
    publisher: 'IEEE',
    type: 'Peer Review',
    description: 'Comprehensive review examining how IoT innovations improve convenience, healthcare, and sustainability while creating major security risks. Analyzes vulnerabilities in connectivity and data collection, discussing security measures including strong passwords, multi-factor authentication, secure designs, and global standards. Explores emerging technologies like quantum-resistant encryption, blockchain, and AI-driven threat detection.',
    year: '2025',
    month: 'February',
    authors: 'Yusuf Usman, Chaitanya Gunupudi, Taskin Kocak, Robert Akl, Robin Chataut',
    keywords: ['Internet of Things', 'Cybersecurity', 'Smart Devices', 'Security Vulnerabilities', 'AI Threat Detection'],
    ieeeMember: true,
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'AI-Powered Fraud Analytics For Cybersecurity Enhancement',
    journal: 'United International Journal of Multidisciplinary Research (UIJMR)',
    publisher: 'UIJMR',
    type: 'Research Paper',
    description: 'Investigates machine learning algorithms in fraud analytics, focusing on multi-modal behavioral pattern recognition for proactive fraud prevention. Achieved 98.5-99.2% classification accuracy with 1-2% false positive rates.',
    year: '2025',
    month: 'February',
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
    title: 'The Application of Artificial Intelligence (AI) in Sintering Technology',
    journal: 'IntechOpen',
    publisher: 'IntechOpen',
    type: 'Book Chapter',
    description: 'Investigates the integration of artificial intelligence methodologies into sintering technology processes for advanced materials engineering. Covers AI-driven optimization of sintering parameters, predictive modeling of material properties, and intelligent quality control systems in materials design and processing.',
    year: '2025',
    month: 'January',
    doi: '10.5772/intechopen.1015341',
    authors: 'Chaitanya Gunupudi',
    keywords: ['Artificial Intelligence', 'Sintering Technology', 'Materials Engineering', 'Predictive Modeling', 'Smart Manufacturing'],
    url: 'https://www.intechopen.com/online-first/1237939',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'A Hybrid Zero-Trust–Driven Cloud Architecture for Securing Distributed Electronic Health Records in AI-Enabled Healthcare Ecosystems',
    journal: 'International Journal of Advanced Research in Engineering and Technology (IJARET)',
    publisher: 'IAEME',
    type: 'Research Paper',
    description: 'Proposes a hybrid cloud architecture guided by Zero-Trust Security principles to safeguard EHRs in AI-enabled healthcare ecosystems. Combines federated data access, continuous authentication, and micro-segmentation.',
    year: '2018',
    month: 'March',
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
    publisher: 'Academic',
    type: 'Research Paper',
    description: 'A comprehensive study on leveraging wireless communication technologies to improve traffic safety systems on highways, focusing on real-time data transmission and vehicle-to-infrastructure communication.',
    year: '2023',
    month: 'June',
    authors: 'Chaitanya Gunupudi',
    orcid: '0009-0008-7931-9896',
  },
  {
    title: 'System Design Using RF',
    journal: 'Technical Publication',
    publisher: 'Academic',
    type: 'Technical Paper',
    description: 'Detailed analysis and implementation strategies for radio frequency-based system design, covering signal processing, antenna design, and communication protocols.',
    year: '2022',
    month: 'September',
    authors: 'Chaitanya Gunupudi',
    orcid: '0009-0008-7931-9896',
  },
];

// Publisher badge colors for institutional credibility
const getPublisherStyle = (publisher: string) => {
  switch (publisher) {
    case 'IEEE':
      return 'bg-blue-600/20 text-blue-400 border-blue-500/30';
    case 'IntechOpen':
      return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    case 'UIJMR':
      return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    case 'IAEME':
      return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    case 'IJDDT':
      return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    default:
      return 'bg-secondary text-muted-foreground border-border';
  }
};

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
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
          
          <a 
            href="https://orcid.org/0009-0008-7931-9896"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 px-4 py-2 bg-green-500/10 text-green-400 rounded-full text-sm font-medium hover:bg-green-500/20 transition-colors border border-green-500/30"
          >
            <BookOpen className="w-4 h-4" />
            ORCID: 0009-0008-7931-9896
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
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 border border-primary/20">
                    <FileText className="w-7 h-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    {/* Header badges row */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      {/* Publisher/Institution badge */}
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${getPublisherStyle(pub.publisher)}`}>
                        <Building className="w-3 h-3" />
                        {pub.publisher}
                      </span>
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/20">
                        {pub.type}
                      </span>
                      {pub.doi && (
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium border border-blue-500/30">
                          DOI Verified
                        </span>
                      )}
                      {pub.impactFactor && (
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/30">
                          IF: {pub.impactFactor}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 mb-2 leading-tight">
                      {pub.title}
                    </h3>
                    <p className="text-primary font-medium text-sm mb-2">{pub.journal}</p>
                    <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                      {pub.description}
                    </p>
                    
                    {/* Date and Authors - Clearer timeline format */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3 bg-secondary/50 px-3 py-2 rounded-lg border border-border/50">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Calendar className="w-4 h-4 text-primary" />
                        {pub.month} {pub.year}
                      </span>
                      <span className="w-px h-4 bg-border" />
                      <span className="flex items-center gap-1.5">
                        <Users className="w-4 h-4" />
                        {pub.authors}
                      </span>
                    </div>

                    {pub.volume && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded border border-border/50">
                          {pub.volume}
                        </span>
                        {pub.pages && (
                          <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded border border-border/50">
                            {pub.pages}
                          </span>
                        )}
                        {pub.issn && (
                          <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded border border-border/50">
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
                      <div className="text-xs text-muted-foreground font-mono mb-3 bg-secondary/30 px-3 py-2 rounded border border-border/50">
                        DOI: <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{pub.doi}</a>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pl-[4.5rem]">
                  {pub.url && (
                    <Button variant="outline" size="sm" asChild className="border-primary/30 hover:bg-primary/10">
                      <a href={pub.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Paper
                      </a>
                    </Button>
                  )}
                  {pub.doi && (
                    <Button variant="outline" size="sm" asChild className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10">
                      <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">
                        <Download className="w-4 h-4 mr-2" />
                        Access PDF
                      </a>
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" asChild className="text-green-400 hover:bg-green-500/10">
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
