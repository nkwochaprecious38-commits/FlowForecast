import Link from 'next/link';
import { Check, X, ArrowRight } from 'lucide-react';
import { Reveal, SectionHead, Btn, Arrow } from './ui';

export function PageHero({ badge, title, accent, sub, children, ctas = true }: { badge: string; title: string; accent?: string; sub: string; children?: React.ReactNode; ctas?: boolean }) {
  return (
    <section className="grid-bg relative overflow-hidden bg-night pb-20 pt-36 text-white sm:pb-28 sm:pt-44">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(48,162,233,0.16),transparent)]" />
      <div className="relative mx-auto max-w-[1000px] px-5 text-center sm:px-8">
        <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm text-[#b4c2cc]">{badge}</span>
        <h1 className="mx-auto mt-8 max-w-4xl text-[2.5rem] font-bold leading-[1.06] tracking-tight sm:text-6xl">{title} {accent && <span className="text-brand">{accent}</span>}</h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-[#8fa1ad] sm:text-xl">{sub}</p>
        {ctas && <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"><Btn href="/signup" size="lg">Get Started</Btn><Btn href="/login" variant="ghost" size="lg">Sign in <Arrow /></Btn></div>}
        {children}
      </div>
    </section>
  );
}

export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <div className="border-b border-ink/5 bg-white">
      <nav aria-label="Breadcrumb" className="mx-auto flex max-w-[1200px] items-center gap-2 px-5 py-4 text-sm text-muted sm:px-8">
        {items.map(([l, h], i) => <span key={l} className="flex items-center gap-2">{h ? <Link href={h} className="hover:text-brand">{l}</Link> : <span className="text-ink">{l}</span>}{i < items.length - 1 && <span>/</span>}</span>)}
      </nav>
    </div>
  );
}

export function StatStrip({ stats }: { stats: { v: string; l: string }[] }) {
  return (
    <div className="mt-14 flex flex-wrap items-center justify-center gap-x-14 gap-y-6">
      {stats.map((s) => <div key={s.l} className="text-center"><p className="font-display text-4xl font-bold text-white">{s.v}</p><p className="mt-1 text-sm text-[#8fa1ad]">{s.l}</p></div>)}
    </div>
  );
}

export function NumberedFeatures({ eyebrow, title, items, tone = 'light' }: { eyebrow: string; title: string; items: { title: string; body: string }[]; tone?: 'light' | 'mist' }) {
  return (
    <section className={tone === 'mist' ? 'bg-mist py-24 sm:py-28' : 'bg-white py-24 sm:py-28'}>
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Reveal><SectionHead eyebrow={eyebrow} title={title} /></Reveal>
        <div className="mt-16 space-y-6">
          {items.map((f, i) => (
            <Reveal key={f.title}><div className="grid gap-5 rounded-2xl border border-ink/10 bg-white p-7 sm:grid-cols-[72px_1fr] sm:p-9">
              <span className="font-display text-5xl font-bold text-brand/80">{i + 1}</span>
              <div><h3 className="font-sans text-2xl font-semibold">{f.title}</h3><p className="mt-3 text-lg leading-relaxed text-muted">{f.body}</p></div>
            </div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CardGrid({ eyebrow, title, items, dark }: { eyebrow: string; title: string; items: { title: string; body: string }[]; dark?: boolean }) {
  return (
    <section className={dark ? 'bg-night py-24 text-white sm:py-28' : 'bg-mist py-24 sm:py-28'}>
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal><SectionHead dark={dark} eyebrow={eyebrow} title={title} /></Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((c, i) => (
            <Reveal key={c.title} delay={i * 70}><div className={`h-full rounded-2xl p-7 ${dark ? 'border border-white/10 bg-card-dark/70' : 'border border-ink/5 bg-white shadow-sm'}`}><h3 className="font-sans text-xl font-semibold">{c.title}</h3><p className={`mt-3 leading-relaxed ${dark ? 'text-[#8fa1ad]' : 'text-muted'}`}>{c.body}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <section className="bg-ice py-24 sm:py-28">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Reveal><SectionHead eyebrow="The process" title="How it works in practice" /></Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}><div className="h-full rounded-2xl bg-white p-7 shadow-[0_20px_50px_-30px_rgba(0,0,0,.3)]"><span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white font-semibold">{i + 1}</span><h3 className="mt-5 font-sans text-xl font-semibold">{s.title}</h3><p className="mt-2 leading-relaxed text-muted">{s.body}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BeforeAfter({ before, after }: { before: string[]; after: string[] }) {
  return (
    <section className="bg-mist py-24 sm:py-28">
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <Reveal><SectionHead eyebrow="The transformation" title="Before vs. after" accent="FlowForecast" /></Reveal>
        <Reveal className="mt-14 overflow-hidden rounded-2xl shadow-[0_30px_80px_-40px_rgba(0,0,0,.35)] md:grid md:grid-cols-2">
          <div className="bg-navy p-6 sm:p-8"><p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8fa1ad]">Before</p>{before.map((b) => <div key={b} className="flex gap-4 border-t border-white/10 py-4 text-white/90 first:border-0"><X className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />{b}</div>)}</div>
          <div className="bg-white p-6 sm:p-8"><p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">With FlowForecast</p>{after.map((b) => <div key={b} className="flex gap-4 border-t border-ink/10 py-4 first:border-0"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{b}</div>)}</div>
        </Reveal>
      </div>
    </section>
  );
}

export function RelatedProducts({ slugs, all }: { slugs: string[]; all: { slug: string; name: string; short: string }[] }) {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal><SectionHead eyebrow="Keep exploring" title="Works with the rest of the platform" /></Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {slugs.map((s) => { const p = all.find((x) => x.slug === s)!; return (
            <Reveal key={s}><Link href={`/product/${p.slug}`} className="group block h-full rounded-2xl border border-ink/10 p-7 transition hover:-translate-y-1 hover:shadow-xl"><h3 className="font-sans text-xl font-semibold">{p.name}</h3><p className="mt-2 text-muted">{p.short}</p><span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></Link></Reveal>
          ); })}
        </div>
      </div>
    </section>
  );
}
