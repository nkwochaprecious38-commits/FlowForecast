import Link from 'next/link';
import { type Solution } from '@/lib/content';
import { PageHero, Crumbs, StatStrip, CardGrid, Steps, BeforeAfter } from './page-parts';
import { Reveal, SectionHead } from './ui';
import { FinalCta } from './home-sections';

export function SolutionPage({ s }: { s: Solution }) {
  return (
    <>
      <PageHero badge={s.badge} title={s.title} accent={s.accent} sub={s.sub} />
      <Crumbs items={[['Home', '/'], ['Solutions'], [s.nav]]} />
      <CardGrid eyebrow="The challenge" title="Sound familiar?" items={s.challenges} />
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <Reveal><SectionHead eyebrow="How FlowForecast helps" title="A solution for every challenge" /></Reveal>
          <div className="mt-14 space-y-5">
            {s.helps.map((h) => (
              <Reveal key={h.challenge}><div className="grid gap-4 rounded-2xl border border-ink/10 p-7 md:grid-cols-[1fr_1.4fr] md:gap-10">
                <div><p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Challenge</p><p className="mt-1 font-display text-2xl font-bold">{h.challenge}</p></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-wider text-brand">{h.product}</p><p className="mt-1 leading-relaxed text-muted">{h.body}</p><Link href={`/product/${h.slug}`} className="mt-3 inline-block font-semibold text-brand">Learn about {h.product} →</Link></div>
              </div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <Steps items={s.steps} />
      <section className="bg-night py-20 text-white"><div className="mx-auto max-w-[1000px] px-5 sm:px-8"><Reveal><SectionHead dark eyebrow="The platform" title="Built-in capabilities that matter" /></Reveal><StatStrip stats={s.results} /></div></section>
      <BeforeAfter before={s.before} after={s.after} />
      <FinalCta />
    </>
  );
}
