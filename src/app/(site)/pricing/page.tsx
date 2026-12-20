import Link from 'next/link';
import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { PLANS, PAID_PLANS } from '@/lib/plans';
import { PageHero } from '@/components/site/page-parts';
import { Reveal, SectionHead, Accordion } from '@/components/site/ui';
import { FinalCta } from '@/components/site/home-sections';

export const metadata: Metadata = { title: 'Pricing', description: 'Simple monthly plans from $47. Start free.' };

const rows: [string, ...(string | boolean)[]][] = [
  ['Open invoices', '25', '300', '2,000', 'Unlimited'],
  ['AI credits / month', '5', '100', '400', '1,500'],
  ['Aging, DSO & risk scoring', true, true, true, true],
  ['13-week AR forecast', true, true, true, true],
  ['CSV import & export', true, true, true, true],
  ['AI follow-up drafts & promise extraction', true, true, true, true],
  ['Cash application matching', true, true, true, true],
  ['AI remittance reading (PDF/image)', false, false, true, true],
  ['AI assistant over live AR data', false, false, true, true],
  ['Priority support', false, false, true, true],
  ['Onboarding call', false, false, false, true],
];
const FAQS = [
  { q: 'Is there a free plan?', a: 'Yes. The free workspace includes 25 invoices and 5 AI credits per month so you can try the product with a small book.' },
  { q: 'How do I pay?', a: 'Checkout is handled securely by Stripe. Your plan is activated after Stripe confirms payment to our server, not simply when you return to the site.' },
  { q: 'What counts as an AI credit?', a: 'One credit per AI draft, promise extraction, remittance reading or assistant question. Credits reset each calendar month (UTC).' },
  { q: 'Can I change plans?', a: 'Yes. Choose a different plan from the Billing page at any time.' },
  { q: 'What happens if I hit a limit?', a: 'You will see a clear message and an option to upgrade. Existing data is never deleted.' },
];

export default function Pricing() {
  return (
    <>
      <PageHero badge="Pricing" title="Simple plans that" accent="scale with your book." sub="Start free. Upgrade when your invoice volume and AI usage grow. No sales call required." ctas={false} />
      <section className="-mt-4 bg-white pb-24 pt-16 sm:pb-28">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
          {(['free', ...PAID_PLANS] as const).map((id, i) => { const p = PLANS[id]; return (
            <Reveal key={id} delay={i * 70} className="h-full">
              <div className={`relative flex h-full flex-col rounded-2xl p-7 ${p.highlight ? 'bg-navy text-white shadow-[0_30px_80px_-30px_rgba(48,162,233,.5)] ring-2 ring-brand' : 'border border-ink/10 bg-white'}`}>
                {p.highlight && <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">Most popular</span>}
                <h3 className="font-sans text-xl font-semibold">{p.name}</h3>
                <p className={`mt-1 text-sm ${p.highlight ? 'text-[#a0b0bc]' : 'text-muted'}`}>{p.tagline}</p>
                <p className="mt-6 flex items-baseline gap-1"><span className="font-display text-5xl font-bold">${p.price}</span><span className={p.highlight ? 'text-[#a0b0bc]' : 'text-muted'}>{p.price ? '/month' : ''}</span></p>
                <Link href={`/signup${p.price ? `?plan=${id}` : ''}`} className={`mt-6 inline-flex h-12 items-center justify-center rounded-full font-semibold transition ${p.highlight ? 'bg-brand text-white glow-btn hover:bg-brand-600' : 'bg-ink text-white hover:bg-navy'}`}>{p.price ? `Get ${p.name}` : 'Get Started free'}</Link>
                <ul className="mt-7 space-y-3 text-[15px]">{p.features.map((f) => <li key={f} className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{f}</li>)}</ul>
              </div>
            </Reveal>
          ); })}
        </div>
        <p className="mx-auto mt-8 max-w-2xl px-5 text-center text-sm text-muted">Prices in USD, billed monthly through Stripe. Create an account first so your payment is attached to your workspace.</p>
      </section>
      <section className="bg-mist py-24 sm:py-28">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <Reveal><SectionHead eyebrow="Compare" title="Everything in each plan" /></Reveal>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <thead><tr className="border-b border-ink/10 text-[12px] uppercase tracking-wider text-muted"><th className="p-4 font-semibold">Feature</th>{(['free', ...PAID_PLANS] as const).map((id) => <th key={id} className="p-4 text-center font-semibold">{PLANS[id].name}</th>)}</tr></thead>
              <tbody>{rows.map(([label, ...vals]) => (<tr key={label} className="border-b border-ink/5 last:border-0"><td className="p-4 font-medium">{label}</td>{vals.map((v, i) => <td key={i} className="p-4 text-center">{v === true ? <Check className="mx-auto h-4 w-4 text-brand" /> : v === false ? <span className="text-ink/25">—</span> : v}</td>)}</tr>))}</tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="bg-white py-24 sm:py-28"><div className="mx-auto max-w-[900px] px-5 sm:px-8"><Reveal><SectionHead eyebrow="FAQ" title="Pricing questions" /></Reveal><Reveal className="mt-12"><Accordion items={FAQS} /></Reveal></div></section>
      <FinalCta />
    </>
  );
}
