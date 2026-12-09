import { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowDownUp, CalendarDays, PenLine } from 'lucide-react';
import { SubpageHeader } from '@/components/SubpageHeader';
import { Footer } from '@/components/Footer';
import { blogPosts, formatPostDate, isUpcoming, postsInOrder, readingMinutes } from '@/data/blog';

const Blog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTag = searchParams.get('tag');
  const oldestFirst = searchParams.get('sort') === 'oldest';

  const tagCounts = useMemo(() => {
    const counts = new Map<string, number>();
    blogPosts.forEach((post) => post.tags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, []);

  const posts = useMemo(() => {
    const filtered = activeTag ? postsInOrder.filter((post) => post.tags.includes(activeTag)) : postsInOrder;
    return oldestFirst ? filtered : [...filtered].reverse();
  }, [activeTag, oldestFirst]);

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };

  const chipClass = (active: boolean) =>
    `px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-200 ${
      active
        ? 'bg-primary text-primary-foreground border-primary'
        : 'bg-card text-muted-foreground border-border hover:text-primary hover:border-primary/40'
    }`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet>
        <title>Blog | Chaitanya Gunupudi</title>
        <meta
          name="description"
          content="Writing by Chaitanya Gunupudi on AI, cloud engineering, research, and the community events he hosts."
        />
        <link rel="canonical" href="https://chaitanyagunupudi.github.io/blog" />
        <meta property="og:title" content="Blog | Chaitanya Gunupudi" />
        <meta property="og:description" content="Writing on AI, cloud engineering, research, and community events." />
        <meta property="og:url" content="https://chaitanyagunupudi.github.io/blog" />
      </Helmet>

      <SubpageHeader />

      <main className="container mx-auto px-4 py-10 max-w-3xl flex-1">
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 rounded-full mb-3">
            <PenLine className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">Blog</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">Notes &amp; Writing</h1>
          <p className="text-muted-foreground font-body max-w-xl">
            AI, cloud engineering, research, and the community events I host. Pick a tag to narrow it down.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-4" role="group" aria-label="Filter posts by tag">
          <button type="button" className={chipClass(!activeTag)} onClick={() => updateParam('tag', null)}>
            All ({blogPosts.length})
          </button>
          {tagCounts.map(([tag, count]) => (
            <button
              key={tag}
              type="button"
              className={chipClass(activeTag === tag)}
              aria-pressed={activeTag === tag}
              onClick={() => updateParam('tag', activeTag === tag ? null : tag)}
            >
              {tag} ({count})
            </button>
          ))}
        </div>

        <div className="flex justify-end mb-2">
          <button
            type="button"
            onClick={() => updateParam('sort', oldestFirst ? null : 'oldest')}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowDownUp className="w-3.5 h-3.5" />
            {oldestFirst ? 'Oldest first' : 'Newest first'}
          </button>
        </div>

        {posts.length === 0 ? (
          <p className="text-muted-foreground text-sm py-10 text-center">No posts with this tag yet.</p>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {posts.map((post) => (
              <li key={post.slug} className="py-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground mb-1.5">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden>·</span>
                  <span>{readingMinutes(post)} min read</span>
                  {post.badge && (
                    <span className="inline-flex items-center gap-2 pl-2.5 pr-3 py-1 rounded-full bg-white border border-border text-foreground font-semibold uppercase tracking-wider text-[10px]">
                      <img src={post.badge.logo} alt={post.badge.logoAlt} width={post.badge.logoWidth} height={post.badge.logoHeight} className="h-5 w-auto" />
                      {post.badge.label}
                    </span>
                  )}
                  {post.event && isUpcoming(post.event) && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/15 text-accent font-medium">
                      <CalendarDays className="w-3 h-3" /> Upcoming {post.event.kind ?? 'event'}
                    </span>
                  )}
                </div>
                <h2 className="font-display text-xl font-semibold mb-2">
                  <Link to={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-muted-foreground font-body mb-3">{post.excerpt}</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => updateParam('tag', tag)}
                      className="text-xs text-primary/80 hover:text-primary hover:underline"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
