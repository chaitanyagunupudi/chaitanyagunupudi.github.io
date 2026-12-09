import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, ExternalLink, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SubpageHeader } from '@/components/SubpageHeader';
import { Footer } from '@/components/Footer';
import { AUTHOR, type BlogBadge, formatPostDate, isUpcoming, postsInOrder, readingMinutes } from '@/data/blog';
import NotFound from './NotFound';

const RoleBadge = ({ badge, className = '' }: { badge: BlogBadge; className?: string }) => (
  <div className={`flex items-center justify-between gap-4 rounded-xl bg-white border border-border px-5 py-4 ${className}`}>
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 min-w-0">
      <img src={badge.logo} alt={badge.logoAlt} width={badge.logoWidth} height={badge.logoHeight} className="h-10 w-auto min-w-0 object-contain object-left" />
      {badge.partners?.map((partner) => (
        <span key={partner.logo} className="flex items-center gap-x-4">
          <span aria-hidden className="text-muted-foreground">×</span>
          <span className="flex items-center gap-2">
            <img src={partner.logo} alt={partner.logoAlt} width={partner.logoWidth} height={partner.logoHeight} className="h-10 w-auto object-contain rounded-lg" />
            {partner.name && <span className="font-semibold text-sm text-neutral-900 whitespace-nowrap">{partner.name}</span>}
          </span>
        </span>
      ))}
    </div>
    <span className="px-3 py-1 rounded-full bg-foreground text-background text-xs font-semibold uppercase tracking-[0.2em] text-center">
      {badge.label}
    </span>
  </div>
);

const BlogPost = () => {
  const { slug } = useParams();
  const index = postsInOrder.findIndex((p) => p.slug === slug);
  const post = postsInOrder[index];

  if (!post) return <NotFound />;

  const prev = postsInOrder[index - 1];
  const next = postsInOrder[index + 1];

  const url = `https://chaitanyagunupudi.github.io/blog/${post.slug}`;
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
              <span>By {AUTHOR}</span>
              <span aria-hidden>·</span>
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

          {!post.event && !post.publication && post.badge && (
            <aside className="card-organic p-5 mb-8" aria-label="Role">
              <RoleBadge badge={post.badge} />
              {post.badge.details?.map((line, i) => (
                <p key={line} className={i === 0 ? 'text-sm font-medium mt-4' : 'text-sm text-muted-foreground mt-2'}>
                  {line}
                </p>
              ))}
            </aside>
          )}

          {post.publication && (
            <aside className="card-organic p-5 mb-8" aria-label="Publication details">
              {post.badge && <RoleBadge badge={post.badge} className="mb-5" />}
              <p className="text-xs font-medium uppercase tracking-wide text-accent mb-3">Published paper</p>
              <p className="text-sm font-medium mb-2">{post.publication.venue}</p>
              <ul className="space-y-1 text-sm text-muted-foreground mb-4">
                {post.publication.authors.map((author) => (
                  <li key={author}>{author}</li>
                ))}
              </ul>
              <Button asChild className="gap-2">
                <a href={post.publication.url} target="_blank" rel="noopener noreferrer">
                  {post.publication.urlLabel ?? 'Read the paper'} <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </aside>
          )}

          {post.event && (
            <aside className="card-organic p-5 mb-8" aria-label="Event details">
              {post.badge && <RoleBadge badge={post.badge} className="mb-5" />}
              <p className="text-xs font-medium uppercase tracking-wide text-accent mb-3">
                {upcoming ? 'Upcoming' : 'Past'} {post.event.kind ?? 'event'}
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
                  <span>{post.event.organizer}</span>
                </li>
              </ul>
              {upcoming && post.event.rsvpUrl && (
                <>
                  <Button asChild className="gap-2">
                    <a href={post.event.rsvpUrl} target="_blank" rel="noopener noreferrer">
                      {post.event.rsvpLabel ?? 'Register'} <ExternalLink className="w-4 h-4" />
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
              if (block.type === 'img') {
                const img = (
                  <img
                    src={block.src}
                    alt={block.alt}
                    width={block.width}
                    height={block.height}
                    loading="lazy"
                    className="w-full h-auto rounded-lg border border-border"
                  />
                );
                return (
                  <figure key={i} className="pt-2">
                    {block.href ? (
                      <a href={block.href} target="_blank" rel="noopener noreferrer">
                        {img}
                      </a>
                    ) : (
                      img
                    )}
                    {block.caption && (
                      <figcaption className="text-xs text-muted-foreground mt-2 text-center">{block.caption}</figcaption>
                    )}
                  </figure>
                );
              }
              return <p key={i}>{block.text}</p>;
            })}
          </div>
        </article>

        {(prev || next) && (
          <nav aria-label="More posts" className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-14 pt-8 border-t border-border">
            {prev ? (
              <Link to={`/blog/${prev.slug}`} className="group block">
                <span className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                  <ArrowLeft className="w-3 h-3" /> Previous
                </span>
                <span className="font-display font-semibold group-hover:text-primary transition-colors">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={`/blog/${next.slug}`} className="group block sm:text-right">
                <span className="flex items-center sm:justify-end gap-1 text-xs text-muted-foreground mb-1">
                  Next <ArrowRight className="w-3 h-3" />
                </span>
                <span className="font-display font-semibold group-hover:text-primary transition-colors">{next.title}</span>
              </Link>
            )}
          </nav>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
