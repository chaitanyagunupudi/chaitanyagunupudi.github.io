export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'img'; src: string; alt: string; width: number; height: number; caption?: string; href?: string };

export interface BlogEvent {
  /** ISO start time, used to decide whether the event is upcoming. */
  start: string;
  /** Human-readable date and time shown on the event card. */
  when: string;
  where: string;
  /** Shown verbatim, e.g. "Hosted by The AI Collective". */
  organizer: string;
  /** Label for the event card, e.g. "Upcoming event" or "Upcoming talk". */
  kind?: 'event' | 'talk';
  rsvpUrl?: string;
  rsvpLabel?: string;
  rsvpNote?: string;
}

/** Role badge with an organization's official logo (color version, for light backgrounds). */
export interface BlogBadge {
  label: string;
  logo: string;
  logoAlt: string;
  /** Intrinsic logo size, used for width/height attributes. */
  logoWidth: number;
  logoHeight: number;
  /** Optional context lines shown under the badge on the post page (non-event posts only). */
  details?: string[];
  /** Extra organization logos shown after the main logo, e.g. event co-hosts. */
  partners?: { logo: string; logoAlt: string; logoWidth: number; logoHeight: number; name?: string }[];
}

/** Citation card for posts about a published paper. */
export interface BlogPublication {
  /** Journal or venue, e.g. "Journal name · Vol. 9, Issue 1, January 2026 · Paper No. 21". */
  venue: string;
  /** One line per author, with affiliation. */
  authors: string[];
  url: string;
  urlLabel?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  tags: string[];
  excerpt: string;
  badge?: BlogBadge;
  event?: BlogEvent;
  publication?: BlogPublication;
  content: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'ai-and-the-future-of-work-community-mixer',
    title: 'Hosting "AI and the Future of Work": A Community Mixer in Silver Spring',
    date: '2026-11-15',
    tags: ['events', 'AI', 'community'],
    excerpt:
      'On November 19, I\'m co-hosting an evening with The AI Collective in Silver Spring, MD. No presentations, no pitches, just conversations about AI and the future of work.',
    event: {
      start: '2026-11-19T18:00:00-05:00',
      when: 'Thursday, November 19, 2026 · 6:00 – 8:30 PM ET',
      where: 'Silver Spring, MD (address shared with registered guests)',
      organizer: 'Hosted by The AI Collective',
      rsvpUrl: 'https://luma.com/aic-si-11-19',
      rsvpLabel: 'Request to join on Luma',
      rsvpNote: 'Registration requires host approval. Space is limited.',
    },
    content: [
      {
        type: 'p',
        text: 'On Thursday, November 19, I\'m co-hosting "AI and the Future of Work: A Community Mixer" with The AI Collective in Silver Spring, Maryland, alongside my co-host Meheret Egzerab.',
      },
      {
        type: 'p',
        text: 'The format is deliberately simple: no presentations and no pitches. It\'s an evening set aside for good conversations with people in the local AI community.',
      },
      { type: 'h2', text: 'Who it\'s for' },
      {
        type: 'p',
        text: 'Developers, founders, creatives, students, and anyone who is curious about AI. You don\'t need to work in AI to come; you just need to be interested in where it\'s taking our work and careers.',
      },
      { type: 'h2', text: 'What to expect' },
      {
        type: 'ul',
        items: [
          'Casual networking with the local AI community',
          'Conversations about AI, careers, and the future of work',
          'Meeting builders, professionals, and curious people',
          'Exchanging ideas in a welcoming space',
        ],
      },
      { type: 'h2', text: 'How to join' },
      {
        type: 'p',
        text: 'Registration is on Luma and requires host approval. Space is limited, so please request a spot early. The exact address in Silver Spring is shared with registered guests.',
      },
      {
        type: 'p',
        text: 'The AI Collective is a global nonprofit community of people building with and thinking about AI. If you\'re in the DC–Maryland area, I\'d love to meet you there.',
      },
    ],
  },
  {
    slug: 'ai-assisted-certificate-and-identity-operations',
    title: 'The Tickets Nobody Wants: AI-Assisted Certificate and Identity Operations',
    date: '2026-11-15',
    tags: ['talks', 'AI', 'identity & access'],
    excerpt:
      'At BrainStorm Poconos 2026, I\'m presenting a production AI assistant for certificate and identity operations: why it matters for security and CA independence, the guardrails, the governance, and what broke along the way.',
    event: {
      start: '2026-11-16T13:15:00-05:00',
      when: 'Monday, November 16, 2026 · 1:15 – 2:15 PM ET',
      where: 'Suite 3, Kalahari Resort & Convention Center, Pocono Manor, PA',
      organizer: 'BrainStorm Poconos 2026 · Educational Technology Conference',
      kind: 'talk',
      rsvpUrl: 'https://web.cvent.com/event/fdf8b126-c699-40aa-bc28-01d590ea5fa8/websitePage:645d57e4-75eb-4769-b2c0-f201a0bfc6ce',
      rsvpLabel: 'View session agenda',
    },
    badge: { label: 'Speaker', logo: '/logos/brainstorm-color.png', logoAlt: 'BrainStorm', logoWidth: 160, logoHeight: 41 },
    content: [
      {
        type: 'p',
        text: 'Every IT team running enterprise SSL ends up with the same queue. When does this certificate expire? Who owns this domain? Why did this service provider stop releasing attributes? Can you add this person as a local admin? None of these questions is hard. That\'s exactly the problem: they\'re repetitive, they\'re auditable, and they never stop arriving.',
      },
      {
        type: 'p',
        text: 'On Monday, November 16, at BrainStorm Poconos 2026, I\'m presenting what happened when we stopped treating that queue as a fact of life. The session is a production case study of a working AI assistant built on top of our institution\'s InCommon certificate management system, measured across two production departments.',
      },
      {
        type: 'p',
        text: 'The interesting question was never whether a model can tell you when a certificate expires. Of course it can. The question is whether you can let it, with the right guardrails, without giving up anything on compliance. Our answer starts with the architecture. Access is gated by SSO. The design is zero-trust. Every action is written to a full audit log. And the model never touches the admin console directly; it only works through the tools we give it.',
      },
      {
        type: 'p',
        text: 'Those tools are the second half of the story. A model that is helpful everywhere is a liability in an identity system, so much of the work went into prompt and tool design that keeps the assistant inside its scope and stops it from drifting into things it was never meant to do. The talk walks through how that design is put together.',
      },
      {
        type: 'p',
        text: 'It would be easy to file all of this under "saves time." I think that undersells it. Most certificate and identity incidents don\'t begin with a clever attack. They begin with something nobody was watching: a certificate that expired over a weekend, a domain whose owner left years ago, an admin right granted for one project and never taken back. An assistant that can answer those questions instantly, for anyone allowed to ask, and log every answer, turns those blind spots into things you can see and act on. That is vulnerability mitigation in its least glamorous and most practical form.',
      },
      {
        type: 'p',
        text: 'It also changes your relationship with the certificate authority. Certificate lifetimes are shrinking: under the CA/Browser Forum\'s schedule, the maximum validity of a public TLS certificate dropped to 200 days in March 2026, falls to 100 days in March 2027, and reaches 47 days in 2029. CAs themselves can lose trust, too; when Chrome stopped trusting new Entrust certificates in late 2024, every affected organization had to move quickly. If the only real picture of what you own, who owns it, and when it expires lives in one CA\'s portal, you depend on that CA in ways you only discover in a crisis. The more of that knowledge lives in your own tooling, behind your own access controls and audit trail, the less any single CA can become a single point of failure, and the more renewals at shorter lifetimes, or even a change of CA, become routine work instead of an emergency.',
      },
      {
        type: 'p',
        text: 'Then there\'s the part that doesn\'t fit in an architecture diagram. Before the assistant went live, there were real governance conversations with security, compliance, and leadership, and we\'ll be candid about them, along with the failure modes we hit on the way to production.',
      },
      {
        type: 'p',
        text: 'Nothing here depends on a particular vendor. The patterns are meant to carry over to whatever IAM, ITSM, or LLM stack you run. And because a case study is more convincing when you can watch it work, there\'s a live demo of the system itself.',
      },
      {
        type: 'p',
        text: 'If your week has a long tail of certificate and identity tickets that all look the same, come find us in Suite 3. I\'d like to hear how other teams are drawing the line between what an assistant can safely own and what still needs a person.',
      },
    ],
  },
  {
    slug: 'caidp-ai-policy-clinic',
    title: 'Twelve Weeks, One Country, and a Lot of Wednesday Nights: My CAIDP AI Policy Clinic Story',
    date: '2026-11-21',
    tags: ['AI policy', 'learning', 'personal'],
    excerpt:
      'A cloud engineer\'s personal account of the Fall 2026 CAIDP AI Policy Clinic: Subgroup 02, the Brazil country report, and what changed along the way.',
    badge: {
      label: 'Research Group Member',
      logo: '/logos/caidp-color.png',
      logoAlt: 'Center for AI and Digital Policy',
      logoWidth: 560,
      logoHeight: 161,
      details: [
        'Center for AI and Digital Policy · AI Policy Clinic · Aug 2026 – Present',
        'The CAIDP AI Policy Clinic is an intensive, interdisciplinary, semester-long course established to teach future leaders AI policy analysis, research, and evaluation.',
      ],
    },
    content: [
      {
        type: 'p',
        text: 'It\'s Saturday night. The final exam window closes tomorrow at noon, and my Statement of Professional Ethics for AI Policy is already signed and uploaded. Before the semester officially ends, I want to write down how it actually went.',
      },
      { type: 'h2', text: '"We are happy to inform you…"' },
      {
        type: 'p',
        text: 'The acceptance email came in late on a Saturday in July. I\'m an IT platform engineer. My normal week is cloud infrastructure, Kubernetes, security controls and keeping research systems running. I applied to the CAIDP AI Policy Clinic because I kept seeing AI rules come up in my work and realized I didn\'t actually understand where they came from.',
      },
      {
        type: 'p',
        text: 'I saved the email as a PDF the next day. It\'s still in my Drive, which tells you how much it meant to me.',
      },
      { type: 'h2', text: 'Subgroup 02' },
      {
        type: 'p',
        text: 'On September 1 the onboarding pack arrived: a Welcome Pack, a 12-week syllabus, and one line that would shape my whole semester: "You have been assigned to Subgroup #02."',
      },
      {
        type: 'p',
        text: 'That Saturday, September 5, we had our subgroup onboarding call. Two days later, on Monday, September 7 at 10 a.m., the first lecture started.',
      },
      {
        type: 'p',
        text: 'My first assignment was to read and sign CAIDP\'s LLM Best Practices. Starting a policy course by agreeing to rules about how I\'d use AI tools felt fitting.',
      },
      { type: 'h2', text: 'The Wednesday-night rule' },
      {
        type: 'p',
        text: 'Two live sessions a week (Monday lectures and Friday breakouts) were manageable. Everything else had to fit around a full-time job.',
      },
      {
        type: 'p',
        text: 'So I made myself a rule and put it on my calendar: "CAIDP – Assignment [Mandatory]," every Wednesday, 9:30 to 11 p.m. It repeated all semester, from September through November. Some weeks that slot covered most of the work. Other weeks it was where I started something I finished on Thursday morning before the noon deadline.',
      },
      {
        type: 'p',
        text: 'If I had one piece of advice for anyone working full-time and taking the clinic, it would be this: schedule your study time in advance, and treat it like an on-call shift.',
      },
      { type: 'h2', text: 'Learning who makes policy' },
      {
        type: 'p',
        text: 'Around week six, our assignment was about AI policymakers, both individuals and institutions. This was the point where policy stopped feeling abstract to me.',
      },
      {
        type: 'p',
        text: 'As engineers we usually picture "regulation" as a single requirements document. In reality it\'s courts, ministries, data protection authorities, legislators and international bodies, each with its own mandate and each moving at its own speed. Once I could name who did what, the readings started to connect.',
      },
      { type: 'h2', text: 'Team Brazil' },
      {
        type: 'p',
        text: 'The second half of the semester was all about the country report, our team\'s update to Brazil\'s entry in the CAIDP AI Index. I worked on it with Laura, Jill and Chebet.',
      },
      {
        type: 'p',
        text: 'Our job was to find the five most significant AI policy developments in Brazil between March and November 2026 and work out what they meant for Brazil\'s twelve Index metrics. The deadlines came quickly:',
      },
      {
        type: 'ul',
        items: [
          'Oct 29: Draft 1, the five key points',
          'Nov 5: In-line edits',
          'Nov 14: Final country report signed off and uploaded',
        ],
      },
      { type: 'p', text: 'I took on three of the five key points:' },
      {
        type: 'ul',
        items: [
          'Law 15.487 (August 6). Brazil extended child sexual abuse offences to AI-generated material, including images of fictional children. It\'s a clear example of a law closing a gap that only exists because of generative AI.',
          'The Electoral Court\'s deepfake clarification (September 1). This one taught me the most about policy analysis. It\'s easy to treat it as a new ban, but it\'s really an interpretation of an existing rule. Our first key point (Laura\'s) covered Resolution 23.755, the actual prohibition on new AI-generated candidate content around elections. Mine clarified how far that rule reaches. I had to be precise about what had changed and what hadn\'t, and engineers know how much that matters.',
          'REDATA (September 15). This is the closest to my own work: a tax-incentive regime for datacentre services, including AI training and inference, with conditions on renewable or low-emission power and water efficiency. I\'ve spent years building and running infrastructure, and seeing a government turn datacentre sustainability into policy made the connection between my job and AI governance very concrete.',
        ],
      },
      {
        type: 'p',
        text: 'Then came the scoring. As a team, we argued that Brazil\'s national AI strategy (EBIA) clearly commits to the rule of law, fairness, accountability, transparency and human rights, so Q8 should move from "P" to "Y". That would bring Brazil to 9 out of 12 and move it from Tier III to Tier II. We kept the other scores where they were. Brazil has made real progress, but enforceable safeguards, a general right to algorithmic transparency and a national AI regulatory framework are all still missing.',
      },
      {
        type: 'p',
        text: 'That restraint was the most important lesson for me. It would have been easy to reward every new law with a higher score. Being disciplined about it, and only upgrading where the evidence actually supported it, is what makes an index credible.',
      },
      { type: 'h2', text: 'What I\'m taking back to my day job' },
      {
        type: 'ul',
        items: [
          '"Partial" is an honest answer. Some of our Brazil scores stayed at P for good reasons. I want to use the same honesty when we assess our own systems\' security or compliance.',
          'Definitions matter. "Deepfake," "electoral propaganda," "independent oversight." Changing one word can change the scope of a rule. It\'s the same as a badly scoped IAM policy.',
          'Infrastructure is policy. REDATA showed me that the datacentres and compute people like me run are now governed directly.',
          'Engineers belong in these conversations. Not to take them over, but to explain how things actually work before rules get written around assumptions.',
        ],
      },
      { type: 'h2', text: 'Where things stand' },
      {
        type: 'p',
        text: 'On November 19 I received the email confirming I\'d met the coursework requirements to sit the final certification exam. The exam window runs until tomorrow at noon. The last session is next Friday, and graduation is Monday, November 30.',
      },
      {
        type: 'p',
        text: 'Whatever the result, I\'ve done the work: Subgroup 02, three key points on Brazil, a signed-off country report, a signed ethics statement, and a lot of Wednesday nights.',
      },
      {
        type: 'p',
        text: 'Thank you to the CAIDP Teaching Fellows, our Team Leaders, everyone in Subgroup 02, and Team Brazil: Laura, Jill and Chebet. It was a privilege to work with you.',
      },
      { type: 'p', text: '— Chaitanya' },
      {
        type: 'p',
        text: 'Update, November 30: I passed, and graduated today. The follow-up post is "Graduation Day: CAIDP AI Policy Certificate, Fall 2026."',
      },
    ],
  },
  {
    slug: 'caidp-graduation-day',
    title: 'Graduation Day: CAIDP AI Policy Certificate, Fall 2026',
    date: '2026-11-30',
    tags: ['AI policy', 'learning', 'personal'],
    excerpt:
      'The Fall 2026 CAIDP AI Policy Clinic ended with a graduation ceremony on November 30. I received the AI Policy Certificate as one of 28 graduates from Subgroups 01 and 02.',
    badge: {
      label: 'Graduate',
      logo: '/logos/caidp-color.png',
      logoAlt: 'Center for AI and Digital Policy',
      logoWidth: 560,
      logoHeight: 161,
      details: [
        'Center for AI and Digital Policy · AI Policy Certificate · Fall 2026',
        'The CAIDP AI Policy clinics are intensive, interdisciplinary, semester-long courses that teach future leaders in the AI policy field skills in policy analysis, research, evaluation, and teamwork.',
      ],
    },
    content: [
      {
        type: 'p',
        text: 'Nine days ago I wrote about my semester in the CAIDP AI Policy Clinic, a week before the final exam window closed. Today was graduation.',
      },
      { type: 'h2', text: 'The ceremony' },
      {
        type: 'p',
        text: 'The Fall 2026 cohort graduated on a call this morning. When the slide for Subgroups 01 and 02 came up, there were 28 names on it: 13 from Subgroup 01 and 15 from Subgroup 02. Mine was number six in Subgroup 02.',
      },
      {
        type: 'img',
        src: '/blog/caidp-graduation-subgroups.jpg',
        alt: 'Graduation slide titled "CAIDP AI Policy Certificate, Fall 2026, Subgroups 01–02, 28 graduates", listing the graduates of Subgroup 01 and Subgroup 02, with Chaitanya Gunupudi circled in Subgroup 02.',
        width: 1600,
        height: 920,
        caption: 'The graduation slide for Subgroups 01 and 02.',
      },
      { type: 'h2', text: 'The certificate' },
      {
        type: 'p',
        text: 'The certificate says I "successfully completed a comprehensive program, including research, writing, and policy analysis, in Artificial Intelligence Policy." It is signed by Marc Rotenberg, Executive Director and Founder; Merve Hickok, President and Policy Director; and Dr. Grace S. Thomson, AI Policy Clinic Director.',
      },
      {
        type: 'img',
        src: '/blog/caidp-certificate-fall-2026.jpg',
        alt: 'CAIDP certificate awarded to Chaitanya Gunupudi for completing a comprehensive program in Artificial Intelligence Policy, dated 2026-11-30.',
        width: 1600,
        height: 1131,
        caption: 'CAIDP AI Policy Certificate, dated November 30, 2026. Select the image to open the PDF.',
        href: '/certificates/caidp-ai-policy-certificate-fall-2026.pdf',
      },
      { type: 'h2', text: 'What the semester covered' },
      {
        type: 'ul',
        items: [
          'AI History, AI Issues and Institutions, AI Regulation and Policy Frameworks, and Research Methods.',
          'Research Group work on the Artificial Intelligence and Democratic Values (AIDV) index. For our team, that was the update to Brazil\'s country report.',
          'A final certification exam and a signed Statement of Professional Ethics for AI Policy.',
        ],
      },
      {
        type: 'p',
        text: 'Thank you again to the CAIDP Teaching Fellows, our Team Leaders, Subgroup 02, and Team Brazil: Laura, Jill and Chebet. Congratulations to everyone graduating this fall.',
      },
      { type: 'p', text: '— Chaitanya' },
    ],
  },
  {
    slug: 'ai-driven-student-services-chatbot-jcres',
    title: 'New Paper: An AI-Driven Student Services Chatbot with Adaptive Learning',
    date: '2026-11-29',
    tags: ['research', 'AI', 'higher education'],
    excerpt:
      'Our paper in JCRES (Vol. 9, Issue 1) describes a student services chatbot piloted across three departments with 1,500 students and 200 faculty over six months, and what changed as it learned from use.',
    badge: {
      label: 'Author',
      logo: '/logos/jcres-banner.png',
      logoAlt: 'Journal of Current Research in Engineering and Science (JCRES)',
      logoWidth: 1128,
      logoHeight: 153,
    },
    publication: {
      venue: 'Journal of Current Research in Engineering and Science (JCRES) · ISSN 2581-611X · Volume 9, Issue 1, January 2026 · Paper Number 21',
      authors: [
        'Chaitanya Gunupudi · University of Maryland, College Park, USA',
        'Prem Suhas Tamanna · Brukes America, Chicago, USA',
      ],
      url: 'https://www.psvpec.in/jcres/2026_1/A21.pdf',
      urlLabel: 'Read the paper (PDF)',
    },
    content: [
      {
        type: 'p',
        text: 'My paper with Prem Suhas Tamanna, "AI-Driven Student Services Chatbot with Adaptive Learning," is published in JCRES, Volume 9, Issue 1 (January 2026), as Paper Number 21.',
      },
      {
        type: 'p',
        text: 'The starting point is a problem anyone who has worked at a university will recognize. Students expect instant answers, the way they get them from commercial apps. But the answers they need sit in student information systems, learning management systems, faculty directories and people\'s inboxes, and most of it is only reachable during office hours. The same questions arrive again and again, and staff spend their days answering them by email.',
      },
      { type: 'h2', text: 'What we built' },
      {
        type: 'p',
        text: 'Rather than another FAQ bot, we wanted one assistant that handles the four things students most often need help with:',
      },
      {
        type: 'ul',
        items: [
          'Information retrieval: records, academic progress, course schedules and enrollment.',
          'A professor directory: profiles, office hours, research interests and contact details.',
          'Student–faculty communication: routing routine messages and handing complex issues to a person.',
          'Feedback collection: gathering and automatically categorizing feedback so it can drive improvements.',
        ],
      },
      {
        type: 'p',
        text: 'Under the hood it\'s a hybrid design: rule-based handling where precision matters and a BERT model fine-tuned for educational queries for understanding intent and context across a multi-turn conversation. The stack is a Flask REST backend, Hugging Face Transformers, PostgreSQL and Redis, Kafka for message processing and a React front end, running on auto-scaling AWS EC2. It connects to university systems through SIS and LMS APIs, email and single sign-on.',
      },
      { type: 'h2', text: 'Security first' },
      {
        type: 'p',
        text: 'A chatbot that can read student records is only useful if it is safe. The system uses a three-tier security architecture designed around FERPA and institutional policy: OAuth 2.0, end-to-end encryption, attribute-based access control for sensitive data, sessions that time out automatically, and an audit trail of every access for compliance review.',
      },
      { type: 'h2', text: 'The pilot' },
      {
        type: 'p',
        text: 'We piloted the assistant in three departments, Computer Science, Business Administration and Engineering, with 1,500 students and 200 faculty over six months. The rollout was staged: a four-week beta with 50 students and 10 faculty, a department-wide rollout in weeks 5–12, then all three departments in weeks 13–24.',
      },
      {
        type: 'p',
        text: 'The "adaptive learning" in the title is what happened over those six months. As the system learned from real interactions and we refined the model, the numbers kept improving:',
      },
      {
        type: 'ul',
        items: [
          'Query resolution rate rose from a 45% manual baseline to 92%.',
          'Intent classification accuracy rose from 72% to 95%.',
          'Average response time fell from 3.2 to 1.8 seconds.',
          'User satisfaction rose from 65% to 88%.',
          'Daily query volume grew from 200 to 800.',
          'Administrative email volume dropped by 67%.',
        ],
      },
      {
        type: 'p',
        text: 'Faculty participation in the pilot departments reached 73%. The professor directory (96% resolution) and feedback submission (97%) performed best. Communication facilitation was lowest at 88%, which makes sense: interpersonal requests are where context matters most, and where the right answer is often to escalate to a human.',
      },
      { type: 'h2', text: 'What it can\'t do yet' },
      {
        type: 'p',
        text: 'About 8% of queries still go unresolved. They are usually exceptional cases or situations the system never saw in training, the kind of question that needs human judgment or interpretation of policy. Keeping data in sync with legacy university systems in real time is still hard, too. The more than 3,000 pieces of feedback we collected point to what\'s next: multilingual support, a voice interface for accessibility, a mobile app, and proactive reminders tied to the academic calendar, so the assistant can step in before a student has to ask.',
      },
      {
        type: 'p',
        text: 'Thank you to the University of Maryland Division of IT Research Center for computational resources and research support, and to the students, faculty and staff whose feedback during the pilot shaped this work. The full paper is linked above.',
      },
    ],
  },
  {
    slug: 'ai-wrap-up-demos-and-networking',
    title: 'Hosting The AI Wrap-Up: Two Nonprofits, One Room, and the Best AI Work of 2026',
    date: '2026-12-09',
    tags: ['events', 'AI', 'community', 'nonprofit'],
    badge: {
      label: 'Host',
      logo: '/logos/spark-color.png',
      logoAlt: 'SPARK Intelligence Lab',
      logoWidth: 400,
      logoHeight: 70,
      partners: [
        { logo: '/logos/aic-icon.png', logoAlt: '', logoWidth: 160, logoHeight: 160, name: 'The AI Collective' },
      ],
    },
    excerpt:
      'This Saturday I\'m hosting The AI Wrap-Up at McKeldin Library in College Park, our final meetup of 2026. It brings together AI Collective Maryland and SPARK Intelligence Lab, two nonprofits with the same belief: AI is better understood together.',
    event: {
      start: '2026-12-12T10:00:00-05:00',
      when: 'Saturday, December 12, 2026 · 10:00 AM ET',
      where: 'McKeldin Library, University of Maryland, College Park',
      organizer: 'Hosted by Chaitanya Gunupudi with AI Collective Maryland and SPARK Intelligence Lab',
      rsvpUrl: 'https://luma.com/aic-si-12-12',
      rsvpLabel: 'Request to join on Luma',
      rsvpNote: 'This is a private event. Registration requires host approval.',
    },
    content: [
      {
        type: 'p',
        text: 'This Saturday, December 12, I\'m hosting "The AI Wrap-Up: Demos & Networking" at McKeldin Library in College Park. It\'s our final meetup of 2026, and it means a lot to me, because it brings together two communities I care about in one room: AI Collective Maryland and SPARK Intelligence Lab.',
      },
      {
        type: 'p',
        text: 'Both are nonprofits, and both are run by people who give their time because they believe AI should be something everyone gets to understand, not just the people building it. Putting them on a single platform felt like the right way to end the year.',
      },
      { type: 'h2', text: 'How this came together' },
      {
        type: 'p',
        text: 'This year I\'ve been working with the members of The AI Collective\'s Maryland community as a chapter co-lead, organizing meetups like November\'s "AI and the Future of Work" mixer in Silver Spring. Every event left me with the same impression: there are a lot of bright people around here building interesting things with AI, and not enough chances for them to show that work to each other.',
      },
      {
        type: 'p',
        text: 'At the same time, I\'ve been building SPARK Intelligence Lab, the volunteer-run nonprofit I founded and serve as a director of. SPARK\'s mission is to help the people and small organizations affected by AI understand it, adapt and use it well, through free education, practical guidance and open research.',
      },
      {
        type: 'p',
        text: 'The two fit naturally. The AI Collective brings a community of builders, researchers and curious people. SPARK brings a focus on making AI practical and accessible for workers, students, teachers and small nonprofits. Working with the chapter\'s members and my co-host Meheret Egzerab, we decided to close out 2026 with one event that brings both together.',
      },
      { type: 'h2', text: 'Why McKeldin Library' },
      {
        type: 'p',
        text: 'McKeldin is the main library at the University of Maryland, and a library felt like the right home for this. It\'s a place built for sharing knowledge openly, which is exactly what we want the morning to be about. Hosting it as a private, invitation-based event keeps the room focused: a group of people who came to show their work, ask good questions and really talk.',
      },
      { type: 'h2', text: 'What happens on Saturday' },
      {
        type: 'p',
        text: 'The heart of the morning is the demos. Four are already lined up, and I\'m hoping for a few more. Around them, there\'s time to meet people and talk through what everyone built and learned this year.',
      },
      {
        type: 'ul',
        items: [
          'Live AI demos from people in the community, with four already confirmed.',
          'Project showcases: side projects, tools built at work, research and experiments.',
          'Conversations about what worked, what didn\'t and what people are planning for 2027.',
          'Networking with builders, researchers, students and professionals from across Maryland and the DMV.',
        ],
      },
      { type: 'h2', text: 'Bring something you built' },
      {
        type: 'p',
        text: 'If you built something with AI this year, I\'d love for you to show it. It doesn\'t need to be polished or finished. A weekend project, an internal tool, a research prototype or a lesson you learned the hard way are all worth sharing, and they are often the most useful demos in the room.',
      },
      {
        type: 'p',
        text: 'You don\'t need a demo to come, though, and you don\'t need a technical background. Some of the best questions at our meetups come from people who are new to AI and just curious. Everyone is welcome to watch, learn and connect.',
      },
      { type: 'h2', text: 'Looking back on 2026' },
      {
        type: 'p',
        text: 'This has been a full year for me: co-leading the chapter, hosting meetups, speaking, publishing research, and completing the CAIDP AI Policy Clinic. Across all of it, the moments that stayed with me were the ones where people shared what they were working on and someone else in the room picked it up and ran with it. The AI Wrap-Up is my attempt to create as many of those moments as possible in one morning.',
      },
      { type: 'h2', text: 'How to join' },
      {
        type: 'p',
        text: 'Registration is on Luma and requires host approval, so please request a spot early. If you\'d like to demo, mention it when you request to join. If you\'re in the DC–Maryland area, I\'d love to see you there and hear what you built this year.',
      },
      {
        type: 'p',
        text: 'Thank you to the members of AI Collective Maryland, to Meheret, and to the SPARK Intelligence Lab volunteers for making this happen. See you Saturday.',
      },
      { type: 'p', text: '— Chaitanya' },
      {
        type: 'p',
        text: 'Update, December 15: The AI Wrap-Up happened on Saturday. The recap post is "That\'s a Wrap: Demos, Coffee and What\'s Next After The AI Wrap-Up."',
      },
    ],
  },
  {
    slug: 'guardrails-archivist-oversight-ieee-bigdata-cas',
    title: 'Guardrails and Archivist Oversight for AI-Assisted Access to Digital Archives',
    date: '2026-12-15',
    tags: ['talks', 'research', 'AI'],
    excerpt:
      'Today at the 11th Computational Archival Science (CAS) Workshop at IEEE Big Data 2026, Rajesh Kumar Gnanasekaran and I are presenting a design for keeping generative AI assistants inside an archive\'s access rules, with archivists in charge of those rules.',
    event: {
      start: '2026-12-15T09:20:00-07:00',
      when: 'Tuesday, December 15, 2026 · 9:20 – 9:40 AM MST',
      where: 'Phoenix, AZ · Session 1: Access and Visualization (in person and remote)',
      organizer: '11th Computational Archival Science (CAS) Workshop · IEEE Big Data 2026',
      kind: 'talk',
      rsvpUrl: 'https://ai-collaboratory.net/cas/cas-workshops/ieee-big-data-2026-cas-11/',
      rsvpLabel: 'View workshop program',
    },
    badge: {
      label: 'Presenter',
      logo: '/logos/ai-collaboratory-color.png',
      logoAlt: 'Advanced Information Collaboratory (AI-Collaboratory)',
      logoWidth: 250,
      logoHeight: 137,
    },
    publication: {
      venue: '11th Workshop on Computational Archival Science (CAS) · 2026 IEEE International Conference on Big Data (IEEE BigData 2026) · Phoenix, AZ',
      authors: [
        'Rajesh Kumar Gnanasekaran · College of Information, University of Maryland, College Park, USA',
        'Chaitanya Gunupudi · University of Maryland, College Park, USA',
      ],
      url: 'https://ai-collaboratory.net/cas/cas-workshops/ieee-big-data-2026-cas-11/',
      urlLabel: 'Workshop page',
    },
    content: [
      {
        type: 'p',
        text: 'This morning in Phoenix, Rajesh Kumar Gnanasekaran and I are presenting our paper, "Guardrails and Archivist Oversight for AI-Assisted Access to Digital Archives," at the 11th Computational Archival Science (CAS) Workshop, part of IEEE Big Data 2026. We are the second talk in Session 1, "Access and Visualization."',
      },
      {
        type: 'p',
        text: 'Generative AI assistants are quickly becoming part of how people find, read and make sense of digital archives. That is useful for researchers, but it puts archivists in a difficult position. Their collections were never all open: some records are open, some are limited and some are restricted, often for good reasons involving privacy, rights or donor agreements. An assistant that answers questions over the whole collection can undo those decisions without anyone noticing.',
      },
      {
        type: 'p',
        text: 'Our paper asks a practical question: what guardrails would let an institution offer an AI assistant to researchers while archivists stay in charge of what it can reveal?',
      },
      { type: 'h2', text: 'Start from what archives already have' },
      {
        type: 'p',
        text: 'Most institutions already label their material with access tags such as open, limited or restricted. The design builds on those tags instead of replacing them, and adds lightweight digital tags only where the existing ones aren\'t enough. That keeps the archivist\'s existing judgment at the center of the system.',
      },
      { type: 'h2', text: 'The guardrails' },
      {
        type: 'ul',
        items: [
          'Access is enforced inside the retrieval query. Each person\'s role and each item\'s tags are applied when records are retrieved, so material a person may not see never reaches the AI model at all. We don\'t rely on asking the model to keep a secret.',
          'Record text is treated as untrusted data. Archival documents can contain anything, including text that reads like instructions, so the model handles their content as material to work with, not commands to follow.',
          'Filters catch personal information, rights-restricted material and attempts to get around the rules.',
          'The system tracks what a conversation has already disclosed, so a string of individually harmless answers can\'t add up to something that shouldn\'t be revealed.',
          'Each claim in an answer is checked against a cited record, so researchers can see where a statement comes from and unsupported claims are caught.',
        ],
      },
      { type: 'h2', text: 'Archivists set the rules, not the review queue' },
      {
        type: 'p',
        text: 'Human oversight only works if it is sustainable. In this design, archivists set the rules ahead of time and review only the cases the system flags, rather than approving every answer. Alongside that, the system keeps a provenance record of what the AI showed, to whom and why, so that any disclosure can be traced and explained later.',
      },
      { type: 'h2', text: 'What the paper is, and isn\'t' },
      {
        type: 'p',
        text: 'This is a design paper. We lay out a threat model, the guardrails and how they fit together, and close with a pilot evaluation plan with concrete measures. We don\'t report an implementation or measured results yet; that is the next step, and the evaluation plan is there to make it testable.',
      },
      {
        type: 'p',
        text: 'Keywords: digital archives, generative AI, guardrails, access control, retrieval-augmented generation, prompt injection, human oversight, provenance.',
      },
      {
        type: 'p',
        text: 'Thank you to the workshop chairs, Mark Hedges, Victoria Lemieux and Richard Marciano, and to the CAS program committee. If you work with archives and are thinking about AI assistants, I\'d like to hear how your institution is drawing the line between what an assistant can show and what still needs an archivist.',
      },
      { type: 'p', text: '— Chaitanya' },
    ],
  },
  {
    slug: 'cas-11-program-committee-ieee-bigdata-2026',
    title: 'Joining the Program Committee for the 11th Computational Archival Science Workshop',
    date: '2026-12-15',
    tags: ['research', 'AI', 'community'],
    excerpt:
      'In September 2026, Professor Richard Marciano invited me to join the Program Committee for CAS #11 at IEEE Big Data 2026. Here is why this workshop, and this committee, matter to me.',
    badge: {
      label: 'Program Committee',
      logo: '/logos/ai-collaboratory-color.png',
      logoAlt: 'Advanced Information Collaboratory (AI-Collaboratory)',
      logoWidth: 250,
      logoHeight: 137,
    },
    content: [
      {
        type: 'p',
        text: 'In September 2026, Professor Richard Marciano added me as a member of the Program Committee for the 11th Computational Archival Science (CAS) Workshop at IEEE Big Data 2026. The workshop runs today, December 15, in Phoenix, Arizona, and I\'m writing this on the same morning I present a paper there.',
      },
      {
        type: 'p',
        text: 'This one means a great deal to me. I\'m a cloud engineer by trade. My days are spent on infrastructure, security controls and keeping research systems running. Being asked to sit on the committee of an academic workshop with a decade of history, alongside archivists, information scientists and professors from five countries, is not something I take lightly.',
      },
      { type: 'h2', text: 'What CAS is' },
      {
        type: 'p',
        text: 'Computational Archival Science sits where big data methods meet archival practice. The workshop asks how tools like AI, machine learning, text and data mining and network analysis can help process, describe, appraise and open up archival collections, and what that means for provenance, data quality, privacy and the legal and ethical duties archives carry. Its topics run from personal-information identification and e-discovery to web and social media archives, digital curation and preservation, crowdsourcing and linked data.',
      },
      {
        type: 'p',
        text: 'This is the 11th CAS workshop at the IEEE Big Data conference. It follows a workshop every year from 2016 through 2025, and builds on three earlier "Big Humanities Data" workshops the same chairs organized at the 2013–2015 conferences, and on a 2016 symposium at the University of Maryland. Accepted papers are published in the conference proceedings by the IEEE Computer Society Press.',
      },
      {
        type: 'p',
        text: 'The workshop is chaired by Mark Hedges (King\'s College London), Victoria Lemieux (University of British Columbia) and Richard Marciano (University of Maryland). This year\'s program has 22 papers from 63 authors in 10 countries.',
      },
      { type: 'h2', text: 'The committee' },
      {
        type: 'p',
        text: 'Looking down the list of my fellow committee members is humbling. It brings together 12 people from Brazil, Canada, Croatia, Switzerland and the United States:',
      },
      {
        type: 'ul',
        items: [
          'Dr. Thiago Henrique Bragato Barros, Federal University of Rio Grande do Sul, Brazil',
          'Dr. Linde Brocato, University of Arkansas Libraries, USA',
          'Dr. Sarah Buchanan, School of Information Science, University of Missouri, USA',
          'Mark Conrad, Digital Archivist (former NARA), AI-Collaboratory, University of Maryland, USA',
          'Dr. Rajesh Gnanasekaran, Assistant Director of AI Solutions, Division of IT, University of Maryland, USA',
          'Dr. Cláudio Gottschalg-Duque, University of Brasília, Brazil',
          'Dr. Jane Greenberg, Metadata Research Center, Drexel University, USA',
          'Chaitanya Gunupudi, Division of Information Technology, University of Maryland, USA',
          'Prof. Basma Makhlouf Shabou, Geneva School of Business Administration, HES-SO, Switzerland',
          'Dr. Nathaniel Payne, Advanced Information Collaboratory (AIC), Contivos, Canada',
          'Prof. Hrvoje Stančić, Archival & Documentation Sciences, University of Zagreb, Croatia',
          'Dr. Bill Underwood, Research Scientist (former Georgia Tech), AI-Collaboratory, University of Maryland, USA',
        ],
      },
      {
        type: 'p',
        text: 'It\'s a mix I value: professors of information science, a metadata librarian, archivists who spent careers at the National Archives, research scientists, and practitioners building AI systems inside universities. Several of them are also presenting today or hosting sessions, which says a lot about how closely the people shaping this field are involved in its day-to-day work.',
      },
      { type: 'h2', text: 'Why it matters' },
      {
        type: 'p',
        text: 'Generative AI is arriving in archives quickly. Researchers want to ask questions of collections in plain language, and institutions want to help them. But archives hold records about real people, with access restrictions, rights and privacy obligations that exist for good reasons. Getting this right takes both sides: people who understand archival principles and people who understand how these systems are built, secured and operated.',
      },
      {
        type: 'p',
        text: 'That is where I hope I can be useful. I bring an engineer\'s view of what is realistic in production: how access control actually gets enforced, where data leaks in practice, and what it takes to keep an AI system auditable. In return, this community has taught me to think about provenance, appraisal and the long life of records in ways my day job rarely asks me to.',
      },
      {
        type: 'p',
        text: 'It also connects directly to my own research. Today Rajesh Kumar Gnanasekaran and I are presenting "Guardrails and Archivist Oversight for AI-Assisted Access to Digital Archives" in Session 1. I wrote about that paper in a separate post.',
      },
      { type: 'h2', text: 'Thank you' },
      {
        type: 'p',
        text: 'Thank you to Professor Richard Marciano for the invitation and for the trust it represents, to the workshop chairs Mark Hedges and Victoria Lemieux, and to my fellow committee members. I\'m grateful to be part of this community and look forward to contributing to the workshops ahead.',
      },
      { type: 'p', text: '— Chaitanya' },
    ],
  },
  {
    slug: 'ai-wrap-up-recap-2026',
    title: 'That\'s a Wrap: Demos, Coffee and What\'s Next After The AI Wrap-Up',
    date: '2026-12-15',
    tags: ['events', 'AI', 'community', 'nonprofit'],
    badge: {
      label: 'Host',
      logo: '/logos/spark-color.png',
      logoAlt: 'SPARK Intelligence Lab',
      logoWidth: 400,
      logoHeight: 70,
      partners: [
        { logo: '/logos/aic-icon.png', logoAlt: '', logoWidth: 160, logoHeight: 160, name: 'The AI Collective' },
      ],
    },
    excerpt:
      'On Saturday, AI Collective Maryland and SPARK Intelligence Lab closed out 2026 with a morning of coffee, live demos and good conversations in College Park. Here\'s what was shown, and what SPARK has planned next.',
    content: [
      {
        type: 'p',
        text: 'What a way to close out 2026. On Saturday, December 12, we held The AI Wrap-Up in College Park, Maryland, the final AI Collective Maryland chapter meetup of the year, organized together with SPARK Intelligence Lab. It was a morning of coffee, live demos, interesting ideas and great conversations with fellow builders.',
      },
      {
        type: 'p',
        text: 'Last week I wrote about why I wanted to bring these two nonprofits into one room. Seeing it actually happen was the best part of my year in community work.',
      },
      { type: 'h2', text: 'The demos' },
      {
        type: 'p',
        text: 'The heart of the morning was people showing what they built. The projects showcased included:',
      },
      {
        type: 'ul',
        items: [
          'Klew, by Laxmi Reddy (klew.dev).',
          'Fraud Triage, by Abraham Shibesh.',
          'SPARK Intelligence Lab, which I presented.',
        ],
      },
      {
        type: 'p',
        text: 'Congratulations to Laxmi and Abraham on great demos. Watching someone walk a room through something they built, and then field questions from people seeing it for the first time, is exactly the kind of moment I hoped this event would create.',
      },
      { type: 'h2', text: 'What\'s ahead for SPARK' },
      {
        type: 'p',
        text: 'I used my time to showcase SPARK Intelligence Lab and share what we\'re working on next:',
      },
      {
        type: 'ul',
        items: [
          'Upcoming open-source projects.',
          'Our Research Affiliate program.',
          'An IEEE conference.',
          'A hackathon.',
        ],
      },
      {
        type: 'p',
        text: 'If any of those interest you, whether you want to contribute code, do research with us or help organize, I\'d love to hear from you. Follow SPARK Intelligence Lab to learn more and get involved.',
      },
      { type: 'h2', text: 'AI Collective Maryland × SPARK' },
      {
        type: 'p',
        text: 'Working with AI Collective Maryland through the SPARK Intelligence Lab Maryland chapter has been a great collaboration, and Saturday is not the end of it. There\'s more to come as we launch new initiatives together in 2027.',
      },
      { type: 'h2', text: 'Thank you' },
      {
        type: 'p',
        text: 'Thank you to my co-host Meheret Egzerab, to everyone who demoed and shared what they\'re building, and to everyone who came out on a Saturday morning and made the meetup so engaging. Here\'s to building more together in 2027.',
      },
      { type: 'p', text: '— Chaitanya' },
    ],
  },
];

/** All posts, oldest first. Posts with the same date keep their order in the array. */
export const postsInOrder = [...blogPosts].sort(
  (a, b) => parsePostDateRaw(a.date) - parsePostDateRaw(b.date),
);

function parsePostDateRaw(date: string) {
  return new Date(`${date}T12:00:00`).getTime();
}

export const AUTHOR = 'Chaitanya Gunupudi';

export const parsePostDate = (date: string) => new Date(`${date}T12:00:00`);

export const formatPostDate = (date: string) =>
  parsePostDate(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export const readingMinutes = (post: BlogPost) => {
  const words = post.content
    .flatMap((block) => (block.type === 'ul' ? block.items : block.type === 'img' ? [] : [block.text]))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};

export const isUpcoming = (event: BlogEvent) => new Date(event.start).getTime() > Date.now();
