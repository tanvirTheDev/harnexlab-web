import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumb } from '@/components/ds';
import { CtaBand } from '@/components/lab/parts';
import { insightsCopy as c, PAGE_SIZE, posts, topicName, topics } from '@/content/insights';
import { labCopy } from '@/content/lab';
import { Author, coverOf, PostCard } from './parts';

/** /insights (IN1–IN5). Topic and page live in the URL, so filtering works with JavaScript off. */
export function InsightsIndex({ topic, page }: { topic?: string; page: number }) {
  const active = topics.find((t) => t.slug === topic)?.slug;
  const featured = !active ? posts[0] : undefined;
  const pool = active ? posts.filter((p) => p.topic === active) : posts.slice(1);
  const shown = pool.slice(0, page * PAGE_SIZE);
  const href = (t?: string, n?: number) => {
    const q = new URLSearchParams();
    if (t) q.set('topic', t);
    if (n && n > 1) q.set('page', String(n));
    return `/insights${q.size ? `?${q}` : ''}`;
  };
  const chip = (slug: string | undefined, label: string, count: number) => (
    <Link key={label} className="chip" href={href(slug)} scroll={false} prefetch={false} aria-current={active === slug ? 'true' : undefined}>
      {label} <span className="chip__count">{count}</span>
    </Link>
  );

  return (
    <>
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Insights' }]} />
      </div>

      <section className="in-head" aria-labelledby="in-title">
        <div className="container">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 id="in-title" data-words>
            {c.title}
          </h1>
          <p className="in-head__sub">{c.sub}</p>
          <div className="chip-row in-chips" role="group" aria-label="Filter by topic">
            {chip(undefined, 'All', posts.length)}
            {topics.map((t) => chip(t.slug, t.name, posts.filter((p) => p.topic === t.slug).length))}
          </div>
        </div>
      </section>

      <div className="in-featured-slot">
        {featured && (
          <section key={featured.slug} className="in-feature" aria-label="Latest">
            <div className="container in-feature__grid">
              <div className="in-feature__media">
                <Image src={coverOf(featured).src} alt="" width={coverOf(featured).width} height={coverOf(featured).height} sizes="(max-width: 899px) 100vw, 720px" priority />
              </div>
              <div className="in-feature__body">
                <p className="in-tag">Latest · {topicName(featured.topic)}</p>
                <h2>
                  <Link href={`/insights/${featured.slug}`} prefetch={false}>
                    {featured.title}
                  </Link>
                </h2>
                <p className="in-feature__sum">{featured.summary}</p>
                <div className="in-meta">
                  <Author post={featured} size={44} />
                  <span>
                    {featured.date} · {featured.minutes}
                  </span>
                </div>
                <Link className="btn btn--glass in-feature__btn" href={`/insights/${featured.slug}`} prefetch={false} aria-label={`Read: ${featured.title}`}>
                  Read it →
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>

      <section className="in-list-sec" aria-labelledby="in-list-title">
        <div className="container">
          <h2 id="in-list-title" className="in-list-title" aria-live="polite">
            {active ? `${topicName(active)} · ${pool.length}` : 'More to read and watch'}
          </h2>
          <ul className="in-list" role="list">
            {shown.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </ul>
          {shown.length < pool.length && (
            <p className="in-more">
              <Link className="btn btn--glass" href={href(active, page + 1)} scroll={false} prefetch={false}>
                Load more
              </Link>
            </p>
          )}
        </div>
      </section>

      <CtaBand id="in-cta" title={labCopy.cta.before} keyword={labCopy.cta.keyword} />
    </>
  );
}
