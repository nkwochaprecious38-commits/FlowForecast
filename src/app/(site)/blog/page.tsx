import Link from 'next/link';
import type { Metadata } from 'next';
import { POSTS } from '@/lib/content';
import { PageHero } from '@/components/site/page-parts';
import { Reveal } from '@/components/site/ui';
import { ForecastArt } from '@/components/site/art';
import { FinalCta } from '@/components/site/home-sections';

export const metadata: Metadata = { title: 'Blog & Guides' };

export default function Blog() {
  return (
    <>
      <PageHero badge="Resources" title="Practical writing on" accent="AR and cash flow." sub="Guides, reports and updates for finance teams." ctas={false} />
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 70}><Link href={`/blog/${p.slug}`} className="group block h-full overflow-hidden rounded-2xl border border-ink/10 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-44 place-items-center bg-gradient-to-br from-navy to-card-dark text-white/80"><ForecastArt className="h-28 opacity-70" /></div>
              <div className="p-6"><div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider"><span className="text-brand">{p.type}</span><span className="text-muted">{p.read} read</span></div><h2 className="mt-2 font-sans text-xl font-semibold leading-snug">{p.title}</h2><p className="mt-2 text-sm text-muted">{p.excerpt}</p></div>
            </Link></Reveal>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
