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
  /** Role badge with the event's official logo (color version, for light backgrounds). */
  badge?: { label: string; logo: string; logoAlt: string };
}

export interface BlogPost {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  tags: string[];
  excerpt: string;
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
      rsvpLabel: 'View conference agenda',
      badge: { label: 'Speaker', logo: '/logos/brainstorm-color.png', logoAlt: 'BrainStorm' },
    },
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
