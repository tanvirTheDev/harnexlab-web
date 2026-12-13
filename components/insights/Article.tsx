import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumb } from '@/components/ds';
import { CtaBand, Film } from '@/components/lab/parts';
import { authorOf, insightsCopy, relatedTo, topicName, type Post } from '@/content/insights';
import { isReal, labCopy } from '@/content/lab';
import { labMedia, TEAM_PHOTOS, teamPhotos } from '@/content/media';
import { Author, coverOf, PostCard } from './parts';

/** /insights/[slug] (A1–A7). Article JSON-LD is only emitted once the title is real, never for placeholders. */
export function Article({ post }: { post: Post }) {
  const author = authorOf(post);
  const img = TEAM_PHOTOS === 'stock' ? teamPhotos[author.slug] : undefined;
  const cover = coverOf(post);
  const film = labMedia.dayFilm;
  const toc = (
    <ol>
      {post.sections.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`}>{s.heading}</a>
        </li>
      ))}
    </ol>
  );
  const ld = isReal(post.title) && {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.summary,
    author: { '@type': 'Person', name: author.name, url: `/lab/${author.slug}` },
  };

  return (
    <article className="in-article">
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <div className="in-progress" aria-hidden="true">
        <i />
      </div>
      <div className="container cs-crumbs">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Insights', href: '/insights' }, { label: post.title }]} />
      </div>

      <header className="in-art-head">
        <div className="container">
          <p className="in-tag">
            <Link href={`/insights?topic=${post.topic}`} prefetch={false}>
              {topicName(post.topic)}
            </Link>
            {post.type === 'video' && ' · Video'}
          </p>
          <h1 data-words>{post.title}</h1>
          <div className="in-meta">
            <Author post={post} size={44} />
            <span>
              {post.date} · {post.minutes}
            </span>
          </div>
          {post.type === 'video' ? (
            <div className="in-video">
              <Film id={post.slug} poster={film.poster.src} posterAlt={film.poster.alt} title={post.title} label="Placeholder video · 25 s · no sound" transcript={insightsCopy.videoTranscript} src={film.sources[0]!.src} playLabel="Play video" />
            </div>
          ) : (
            <figure className="in-cover">
              <Image src={cover.src} alt="" width={cover.width} height={cover.height} sizes="(max-width: 1279px) 100vw, 1200px" priority />
            </figure>
          )}
        </div>
      </header>

      <div className="container in-layout">
        <aside className="in-toc">
          <nav aria-label="Table of contents">
            <p>On this page</p>
            <div className="in-toc__list">
              <span className="in-toc__mark" aria-hidden="true" />
              {toc}
            </div>
          </nav>
        </aside>

        <div className="in-body">
          <div className="in-summary">
            <p className="in-summary__k">In short</p>
            <p>{post.summary}</p>
          </div>
          <details className="in-toc-m">
            <summary>On this page</summary>
            {toc}
          </details>

          {post.sections.map((s) => (
            <section key={s.id} id={s.id} className="in-sec" aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>{s.heading}</h2>
              {s.paragraphs.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
              {s.list && (
                <ul>
                  {s.list.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              {s.table && (
                <div className="in-table" role="region" aria-label={s.heading} tabIndex={0}>
                  <table>
                    <thead>
                      <tr>
                        {s.table.head.map((h) => (
                          <th key={h} scope="col">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={r[0]}>
                          {r.map((cell, i) => (
                            <td key={i}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          <div className="in-bio">
            {img && <Image src={img.src} alt="" width={88} height={88} />}
            <div>
              <p className="in-summary__k">Written by</p>
              <p className="in-bio__name">
                <Link href={`/lab/${author.slug}`} prefetch={false}>
                  {img ? author.name : '[Author name]'}
                </Link>
              </p>
              <p>
                {img ? author.role : '[Role]'} · {author.years} years of experience
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="in-list-sec in-related" aria-labelledby="in-rel-title">
        <div className="container">
          <h2 id="in-rel-title" className="in-list-title">
            Read next
          </h2>
          <ul className="in-list" role="list">
            {relatedTo(post).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </ul>
        </div>
      </section>

      <CtaBand id="in-art-cta" title={labCopy.cta.before} keyword={labCopy.cta.keyword} />
    </article>
  );
}
