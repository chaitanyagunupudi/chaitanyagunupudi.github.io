export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] };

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
    .flatMap((block) => (block.type === 'ul' ? block.items : [block.text]))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};

export const isUpcoming = (event: BlogEvent) => new Date(event.start).getTime() > Date.now();
