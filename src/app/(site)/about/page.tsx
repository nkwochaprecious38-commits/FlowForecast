import type { Metadata } from 'next';
import { PageHero } from '@/components/site/page-parts';
import { Reveal, SectionHead } from '@/components/site/ui';
import { TeamPortraits } from '@/components/site/art';
import { FinalCta, SecurityBadges } from '@/components/site/home-sections';

export const metadata: Metadata = { title: 'About' };

export default function About() {
  return (
    <>
      <PageHero badge="About FlowForecast" title="Cash-flow clarity," accent="built by engineers for finance teams." sub="FlowForecast is an AI-assisted receivables and cash forecasting platform that helps finance teams collect faster and plan with confidence." />
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[900px] px-5 text-center sm:px-8">
          <Reveal><p className="eyebrow">Our mission</p><h2 className="mt-4 text-[2.2rem] font-bold leading-[1.1] tracking-tight sm:text-5xl">Give every company the cash-flow clarity to control its own destiny</h2><p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted">Cash flow does not take care of itself. Finance teams lose hours to chasing invoices, matching payments and rebuilding forecasts in spreadsheets. We build agents that take on the repetitive work, and keep people in charge of the decisions.</p></Reveal>
        </div>
      </section>
      <section className="bg-mist py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1100px] gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal><p className="eyebrow">Our story</p><h2 className="mt-4 text-4xl font-bold leading-tight">From manual AR to AI-assisted financial operations</h2></Reveal>
          <Reveal><div className="space-y-5 text-lg leading-relaxed text-muted"><p>Receivables work is a chain of small, repeatable decisions: who to contact, what to say, which payment belongs to which invoice, and when cash will really arrive. Most teams run that chain on spreadsheets and inbox searches.</p><p>FlowForecast starts from a simple idea: let software do the reading, drafting, matching and arithmetic, then show a person exactly what it did and why. Language models handle language; deterministic code handles money.</p><p>We are an early-stage product and we say so. Where something is live we show it; where something is on the roadmap we label it. That honesty is part of how we want to earn trust.</p></div></Reveal>
        </div>
      </section>
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <Reveal><SectionHead eyebrow="Principles" title="What we hold ourselves to" /></Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-4">
            {[['Humans decide', 'AI suggests; people approve.'], ['Numbers tie out', 'Deterministic maths, reconciled to the cent.'], ['Explain everything', 'Every score, match and forecast shows its basis.'], ['Honest scope', 'Live features are live; roadmap items say so.']].map(([t, d], i) => (
              <Reveal key={t} delay={i * 70}><div className="h-full rounded-2xl border border-ink/10 p-6"><h3 className="font-sans text-xl font-semibold">{t}</h3><p className="mt-2 text-muted">{d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-20"><div className="mx-auto grid max-w-[1000px] items-center gap-10 px-5 sm:px-8 md:grid-cols-2"><Reveal><TeamPortraits className="mx-auto max-w-[420px]" /></Reveal><Reveal><p className="eyebrow">Built for people</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Software that gives finance teams their time back</h2><p className="mt-4 text-lg text-muted">Behind every overdue invoice is a person deciding what to send next. FlowForecast takes the repetitive work off their plate so they can focus on the conversations that matter.</p></Reveal></div></section>
      <SecurityBadges />
      <FinalCta title="Ready to turn revenue into cash faster?" />
    </>
  );
}
