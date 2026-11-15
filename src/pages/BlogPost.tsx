import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { CalendarDays, ExternalLink, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SubpageHeader } from '@/components/SubpageHeader';
import { Footer } from '@/components/Footer';
import { blogPosts, formatPostDate, isUpcoming, readingMinutes } from '@/data/blog';
import NotFound from './NotFound';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return <NotFound />;

  const url = `https://chaitanyagunupudi.xyz/blog/${post.slug}`;
  const upcoming = post.event ? isUpcoming(post.event) : false;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet>
        <title>{`${post.title} | Chaitanya Gunupudi`}</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:url" content={url} />
      </Helmet>

      <SubpageHeader backTo="/blog" backLabel="All posts" />

      <main className="container mx-auto px-4 py-10 max-w-2xl flex-1">
        <article>
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground mb-3">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{readingMinutes(post)} min read</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold leading-tight mb-4">{post.title}</h1>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/blog?tag=${encodeURIComponent(tag)}`}
                  className="text-xs text-primary/80 hover:text-primary hover:underline"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </header>

          {post.event && (
            <aside className="card-organic p-5 mb-8" aria-label="Event details">
              <p className="text-xs font-medium uppercase tracking-wide text-accent mb-3">
                {upcoming ? 'Upcoming event' : 'Past event'}
              </p>
              <ul className="space-y-2 text-sm mb-4">
                <li className="flex gap-2.5">
                  <CalendarDays className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>{post.event.when}</span>
                </li>
                <li className="flex gap-2.5">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>{post.event.where}</span>
                </li>
                <li className="flex gap-2.5">
                  <Users className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Hosted by {post.event.host}</span>
                </li>
              </ul>
              {upcoming && (
                <>
                  <Button asChild className="gap-2">
                    <a href={post.event.rsvpUrl} target="_blank" rel="noopener noreferrer">
                      Request to join on Luma <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                  {post.event.rsvpNote && (
                    <p className="text-xs text-muted-foreground mt-2">{post.event.rsvpNote}</p>
                  )}
                </>
              )}
            </aside>
          )}

          <div className="font-body text-foreground/90 leading-relaxed space-y-5">
            {post.content.map((block, i) => {
              if (block.type === 'h2')
                return (
                  <h2 key={i} className="font-display text-2xl font-semibold pt-4">
                    {block.text}
                  </h2>
                );
              if (block.type === 'ul')
                return (
                  <ul key={i} className="list-disc pl-6 space-y-1.5">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              return <p key={i}>{block.text}</p>;
            })}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
