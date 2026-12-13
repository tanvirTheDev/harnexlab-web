import Image from 'next/image';
import Link from 'next/link';
import { authorOf, topicName, type Post } from '@/content/insights';
import { media, TEAM_PHOTOS, teamPhotos } from '@/content/media';

/** Covers can be a still or a video asset; lists only ever show the still. */
export function coverOf(p: Post): { src: string; width: number; height: number } {
  const m = media[p.cover];
  return m.kind === 'video' ? m.poster : m;
}

/** Author name + photo, linked to the Lab profile (PRD: every article shows who wrote it). */
export function Author({ post, size = 36 }: { post: Post; size?: number }) {
  const a = authorOf(post);
  const img = TEAM_PHOTOS === 'stock' ? teamPhotos[a.slug] : undefined;
  return (
    <Link className="in-author" href={`/lab/${a.slug}`} prefetch={false}>
      {img ? <Image src={img.src} alt="" width={size} height={size} /> : <span className="in-author__mono" aria-hidden="true" />}
      <span>{img ? a.name : '[Author name]'}</span>
    </Link>
  );
}

export function PostCard({ post }: { post: Post }) {
  const c = coverOf(post);
  return (
    <li className="in-card">
      <div className="in-card__media">
        <Image src={c.src} alt="" width={c.width} height={c.height} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px" />
        {post.type === 'video' && (
          <span className="in-play" aria-hidden="true">
            ▶
          </span>
        )}
      </div>
      <div className="in-card__body">
        <p className="in-tag">
          {topicName(post.topic)}
          {post.type === 'video' && ' · Video'}
        </p>
        <h3>
          <Link className="in-card__link" href={`/insights/${post.slug}`} prefetch={false}>
            {post.title}
          </Link>
        </h3>
        <p className="in-card__sum">{post.summary}</p>
        <div className="in-meta">
          <Author post={post} />
          <span>
            {post.date} · {post.minutes}
          </span>
        </div>
      </div>
    </li>
  );
}
