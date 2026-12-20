import type { Metadata } from 'next';
import { HELP } from '@/lib/content';
import { PageHero } from '@/components/site/page-parts';
import { renderBlock } from '@/components/site/prose';
import { FinalCta } from '@/components/site/home-sections';
export const metadata: Metadata = { title: 'Help Center' };

export default function Help() {
  return (
    <>
      <PageHero badge="Help Center" title="Docs for every" accent="module." sub="Short, practical guides for getting the most from your workspace." ctas={false} />
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1100px] gap-12 px-5 sm:px-8 lg:grid-cols-[240px_1fr]">
          <nav className="lg:sticky lg:top-28 lg:self-start"><p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted">On this page</p><ul className="space-y-2">{HELP.map((h) => <li key={h.id}><a href={`#${h.id}`} className="text-[15px] text-ink/80 hover:text-brand">{h.title}</a></li>)}</ul></nav>
          <div>{HELP.map((h) => <section key={h.id} id={h.id} className="mb-14 scroll-mt-28"><h2 className="text-3xl font-bold">{h.title}</h2>{h.body.map(renderBlock)}</section>)}</div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
