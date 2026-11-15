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
  host: string;
  rsvpUrl: string;
  rsvpNote?: string;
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
      host: 'The AI Collective',
      rsvpUrl: 'https://luma.com/aic-si-11-19',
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
];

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
