import Link from 'next/link';
import { Breadcrumb, Button, FaqAccordion, ProjectCard } from '@/components/ds';
import { cx } from '@/components/ds/cx';
import { media } from '@/content/media';
import { categories, industries, visibleCategories } from '@/content/taxonomy';
import { filterProjects, PAGE_SIZE, taxonomyCopy, workCopy, type Project, type Scope } from '@/content/work';
import { FilterForm } from './FilterForm';
import { LoadMore } from './LoadMore';

export type RawSearch = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export function parseSearch(sp: RawSearch) {
  const industry = one(sp.industry);
  return {
    industry: industries.some((i) => i.slug === industry) ? industry : undefined,
    q: one(sp.q)?.slice(0, 80) || undefined,
    page: Math.max(1, parseInt(one(sp.page) ?? '1', 10) || 1),
  };
}

const basePathOf = (s: Scope) => (s.category ? `/work/${s.category}${s.sub ? `/${s.sub}` : ''}` : '/work');
const withQuery = (path: string, p: { industry?: string; q?: string; page?: number }) => {
  const sp = new URLSearchParams();
  if (p.industry) sp.set('industry', p.industry);
  if (p.q) sp.set('q', p.q);
  if (p.page && p.page > 1) sp.set('page', String(p.page));
  return `${path}${sp.size ? `?${sp}` : ''}`;
};

export function cardFor(p: Project) {
  const m = media[p.media];
  const industry = industries.find((i) => i.slug === p.industry)?.name;
  const category = categories.find((c) => c.slug === p.category)?.name ?? '';
  const mediaEl =
    p.video && !p.confidential ? (
      <video className="card-loop" muted loop playsInline preload="none" poster={m.poster.src} data-video-slot tabIndex={-1} aria-hidden="true">
        {m.sources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} />
        ))}
      </video>
    ) : (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="card-loop" src={m.poster.src} alt="" width={m.poster.width} height={m.poster.height} loading="lazy" decoding="async" />
    );
  return (
    <ProjectCard
      key={p.slug}
      className="wcard"
      project={{
        slug: p.slug,
        title: p.title,
        category,
        industry: p.confidential ? `a ${p.country} ${industry?.toLowerCase()} company` : industry,
        result: p.result,
        confidential: p.confidential,
        label: p.confidential ? 'Confidential — shown with client permission' : undefined,
        media: mediaEl,
      }}
    />
  );
}

/** /work, /work/[category], /work/[category]/[subcategory]. Server-rendered; every filter lives in the URL. */
export function WorkListing({ scope, search }: { scope: Scope; search: ReturnType<typeof parseSearch> }) {
  const cat = categories.find((c) => c.slug === scope.category);
  const sub = cat?.subs.find((s) => s.slug === scope.sub);
  const basePath = basePathOf(scope);
  const { total, pages, page, items } = filterProjects({ ...scope, ...search });
  const filtered = Boolean(search.industry || search.q);
  const h1 = sub?.name ?? cat?.name ?? workCopy.title;

  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Work', href: cat ? '/work' : undefined }];
  if (cat) crumbs.push({ label: cat.name, href: sub ? `/work/${cat.slug}` : undefined });
  if (sub) crumbs.push({ label: sub.name, href: undefined });
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, ...(c.href ? { item: c.href } : {}) })),
  };

  const catChip = (slug: string | undefined, label: string) => {
    const active = (scope.category ?? undefined) === slug && !scope.sub;
    const inCat = (scope.category ?? undefined) === slug;
    return (
      <Link
        key={slug ?? 'all'}
        className={cx('chip', inCat && 'is-active neon-hover')}
        href={withQuery(slug ? `/work/${slug}` : '/work', search)}
        aria-current={inCat ? 'true' : undefined}
        prefetch={false}
        scroll={false}
        data-active-exact={active || undefined}
      >
        {label}
      </Link>
    );
  };

  return (
    <main id="main" className="work-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container work-crumb">
        <Breadcrumb items={crumbs} />
      </div>

      <section id="w1-head" aria-labelledby="w1-title" className="work-head">
        <div className="container">
          <h1 id="w1-title">{h1}</h1>
          {cat ? (
            <>
              <p className="sub">{taxonomyCopy.directAnswer.replace('{name}', (sub?.name ?? cat.name).toLowerCase())}</p>
              <p className="sub">{taxonomyCopy.description}</p>
            </>
          ) : (
            <p className="sub">{workCopy.sub}</p>
          )}
          <p className="work-count">
            <strong aria-live="polite" role="status">
              {total} {total === 1 ? 'project' : 'projects'}
            </strong>
          </p>
        </div>
      </section>

      <div className="filterbar" id="w2-filterbar">
        <div className="container filterbar__inner">
          <div className="chips" role="group" aria-label="Category" tabIndex={0}>
            {catChip(undefined, 'All')}
            {visibleCategories.map((c) => catChip(c.slug, c.name))}
          </div>
          {cat && (
            <div className="subchips" role="group" aria-label={`${cat.name} sub-categories`}>
              {cat.subs.map((s) => (
                <Link
                  key={s.slug}
                  className={cx('chip', scope.sub === s.slug && 'is-active neon-hover')}
                  href={withQuery(`/work/${cat.slug}/${s.slug}`, search)}
                  aria-current={scope.sub === s.slug ? 'true' : undefined}
                  prefetch={false}
                  scroll={false}
                >
                  {s.name}
                </Link>
              ))}
            </div>
          )}
          <div className="filterbar__row">
            <FilterForm key={`${basePath}|${search.industry ?? ''}|${search.q ?? ''}`} basePath={basePath} industry={search.industry} q={search.q} />
            {filtered && (
              <Link className="clear-link" href={basePath} prefetch={false} scroll={false}>
                Clear filters
              </Link>
            )}
          </div>
        </div>
      </div>

      <section id="w3-grid" aria-label="Projects" className="work-grid-sec">
        <div className="container">
          {total === 0 ? (
            <div className="work-empty" role="status">
              <h2>No projects match{filtered ? ' these filters' : ' yet'}</h2>
              <p>Try fewer filters, or tell us what you need and we will show you the closest work.</p>
              <p className="actions">
                {filtered && (
                  <Link className="btn btn--glass" href={basePath} prefetch={false}>
                    Clear filters
                  </Link>
                )}
                <Button href="/contact">Contact us</Button>
              </p>
            </div>
          ) : (
            <>
              <p className="eyebrow">
                Projects · {items.length} of {total}
              </p>
              <div className="workgrid" id="w3-list">
                {items.map(cardFor)}
              </div>
              <nav className="pager" id="w4-pager" aria-label="Pagination">
                {page > 1 && (
                  <Link rel="prev" href={withQuery(basePath, { ...search, page: page - 1 })} prefetch={false}>
                    ← Previous page
                  </Link>
                )}
                {page < pages && (
                  <Link rel="next" href={withQuery(basePath, { ...search, page: page + 1 })} prefetch={false}>
                    Next page →
                  </Link>
                )}
              </nav>
              <LoadMore
                key={`${basePath}|${search.industry ?? ''}|${search.q ?? ''}|${page}`}
                nextHref={page < pages ? withQuery(basePath, { ...search, page: page + 1 }) : ''}
                total={total}
                shown={items.length}
                pageSize={PAGE_SIZE}
              />
              {page >= pages && (
                <p className="end-cta">
                  Like what you see? <Link href={workCopy.cta.href}>{workCopy.cta.label}</Link>
                </p>
              )}
            </>
          )}
        </div>
      </section>

      {cat && (
        <section id="w5-faq" aria-labelledby="w5-title" className="work-faq">
          <div className="container">
            <h2 id="w5-title">Questions about {(sub?.name ?? cat.name).toLowerCase()}</h2>
            <FaqAccordion items={taxonomyCopy.faqs.map((f) => ({ q: f.q, a: f.a }))} />
          </div>
        </section>
      )}

      <section id="w6-cta" aria-labelledby="w6-title" className="work-cta">
        <div className="container">
          <h2 id="w6-title">{workCopy.cta.title}</h2>
          <Button href={workCopy.cta.href} className="neon-hover">
            {workCopy.cta.label}
          </Button>
        </div>
      </section>
    </main>
  );
}
