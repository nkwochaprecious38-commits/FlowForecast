import Link from 'next/link';
import { Mail, Banknote, ShieldCheck, Workflow, MessageSquare, Layers, X, Check, Upload, Users, Sparkles, FileText, TrendingUp, Eye, Lock, KeyRound, ScrollText, UserCheck, Gauge, ArrowRight } from 'lucide-react';
import { Reveal, SectionHead, Btn, Arrow, Accordion } from './ui';
import { ForecastArt, MatchArt, InboxArt } from './art';
import { RoiCalculator } from './roi';
import { FAQ, INTEGRATIONS, POSTS } from '@/lib/content';

export function Marquee() {
  const words = ['Aging & DSO', 'Risk-ranked worklists', 'Promise-to-pay tracking', 'AI-drafted follow-ups', 'Remittance reading', 'Cash application', '13-week forecast', 'Automated dunning', 'CSV import & export', 'AI assistant'];
  return (
    <section className="border-b border-ink/5 bg-white py-14">
      <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.16em] text-muted">Everything finance teams do after the deal closes</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-14 whitespace-nowrap">
          {[...words, ...words].map((w, i) => <span key={i} className="font-display text-2xl font-semibold text-navy/70">{w}<span className="ml-14 text-brand">•</span></span>)}
        </div>
      </div>
    </section>
  );
}

export function Problem() {
  const items = [
    { k: 'Spreadsheets', icon: FileText, d: 'Aging reports rebuilt by hand every week, with formulas only one person trusts.' },
    { k: 'Inbox', icon: Mail, d: 'Promises, disputes and remittances scattered across threads and personal folders.' },
    { k: 'Guesswork', icon: Gauge, d: 'Inflow forecasts that assume every customer pays on the due date.' },
  ];
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1000px] px-5 text-center sm:px-8">
        <Reveal><h2 className="text-[2.4rem] font-bold leading-[1.08] tracking-tight sm:text-6xl">The problem no one <span className="text-brand">talks about</span></h2></Reveal>
        <Reveal delay={80}><p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-muted">You know exactly when every payment is going out: rent, cloud bills, payroll. But when customers will pay you is a guess. They know when they intend to pay, and so do you, yet the two sides never share that information.</p></Reveal>
        <Reveal delay={140}><p className="mx-auto mt-5 max-w-2xl text-base text-muted/80">Cash flow is not only a finance problem. It is a data and follow-through problem, and it is solvable.</p></Reveal>
        <div className="mt-16 grid gap-10 text-left sm:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.k} delay={i * 100}>
              <it.icon className="h-7 w-7 text-brand" />
              <p className="mt-5 font-display text-4xl font-bold">{it.k}</p>
              <p className="mt-3 leading-relaxed text-muted">{it.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OldVsNew() {
  const rows: [string, string][] = [
    ['Copy-paste email templates', 'AI-personalised follow-ups'],
    ['Promises tracked in spreadsheets', 'Promise dates extracted from replies'],
    ['Line-by-line cash matching', 'Instant, explainable match suggestions'],
    ['Gut-feel forecasting', 'Behaviour-based 13-week forecast'],
    ['Team buried in busywork', 'Team focused on strategy'],
  ];
  return (
    <section className="bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <Reveal><SectionHead eyebrow="The difference" title="The old way vs." accent="the FlowForecast way" /></Reveal>
        <Reveal delay={100} className="mt-14 overflow-hidden rounded-2xl shadow-[0_30px_80px_-40px_rgba(0,0,0,.35)] md:grid md:grid-cols-2">
          <div className="bg-navy p-6 sm:p-8">
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8fa1ad]">Without FlowForecast</p>
            {rows.map(([a]) => <div key={a} className="flex items-center gap-4 border-t border-white/10 py-5 text-white/90 first:border-0"><X className="h-4 w-4 shrink-0 text-red-400" />{a}</div>)}
          </div>
          <div className="bg-white p-6 sm:p-8">
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">With FlowForecast</p>
            {rows.map(([, b]) => <div key={b} className="flex items-center gap-4 border-t border-ink/10 py-5 first:border-0"><Check className="h-4 w-4 shrink-0 text-brand" />{b}</div>)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function DayInLife() {
  const steps = [
    { t: 'Morning', d: 'Open the dashboard: aging, DSO and the riskiest invoices are already ranked.' },
    { t: 'Midday', d: 'Clear the top of the worklist with AI-drafted follow-ups you review and send.' },
    { t: 'Afternoon', d: 'A payment lands. Upload the remittance; accept the proposed match.' },
    { t: 'End of day', d: 'Check next week\'s expected cash and the promises coming due.' },
  ];
  return (
    <section className="bg-night py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Reveal><SectionHead dark eyebrow="See it in action" title="A day in" accent="FlowForecast" sub="No implementation project. Here is what a normal working day looks like." /></Reveal>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 80}><div className="h-full rounded-2xl border border-white/10 bg-card-dark/70 p-6"><span className="font-display text-5xl font-bold text-brand/70">0{i + 1}</span><h3 className="mt-5 font-sans text-xl font-semibold">{s.t}</h3><p className="mt-2 leading-relaxed text-[#8fa1ad]">{s.d}</p></div></Reveal>
          ))}
        </div>
        <Reveal className="mt-24"><h3 className="text-center text-2xl font-bold text-white/90 sm:text-3xl">How we build it</h3></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[{ icon: UserCheck, t: 'Humans stay in control', d: 'AI drafts, reads and suggests. People review and approve every email, promise and match before anything changes.' },
            { icon: ShieldCheck, t: 'Numbers are never guessed', d: 'Aging, matching and the forecast are computed by deterministic code so every figure can be traced back to an invoice.' }].map((c) => (
            <Reveal key={c.t}><div className="h-full rounded-2xl border border-white/10 bg-card-dark/70 p-8"><c.icon className="h-7 w-7 text-brand" /><p className="mt-6 font-display text-2xl font-semibold leading-snug sm:text-[1.7rem]">{c.t}</p><p className="mt-3 leading-relaxed text-[#8fa1ad]">{c.d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Agents() {
  const items = [
    { n: '01', t: 'Collections Agent', d: 'Drafts personalised follow-ups, extracts payment promises from replies and keeps your dunning pipeline moving. Your team focuses on strategy while the agent handles the operational follow-ups.', href: '/product/collections', Art: InboxArt },
    { n: '02', t: 'Cash Application Agent', d: 'Reads remittances and matches incoming payments to open invoices with reasons and confidence. Partial payments and exceptions are flagged for review automatically.', href: '/product/cash-application', Art: MatchArt },
    { n: '03', t: 'Forecast Agent', d: 'Predicts when each open invoice will actually be paid, using customer behaviour and promises, and surfaces the weeks that need attention.', href: '/product/forecasting', Art: ForecastArt },
  ];
  return (
    <section className="bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal><p className="eyebrow">Don&apos;t automate. Obliterate.</p><h2 className="mt-4 max-w-2xl text-[2.4rem] font-bold leading-[1.08] tracking-tight sm:text-6xl">AI agents that <span className="text-brand">obliterate</span> the work</h2></Reveal>
        <div className="mt-20 space-y-24">
          {items.map((it, i) => (
            <Reveal key={it.n}>
              <div className={`grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div>
                  <div className="mb-8 flex items-center gap-3"><span className="text-sm text-muted">{it.n} / 03</span><span className="h-px flex-1 bg-ink/10" /></div>
                  <h3 className="text-3xl font-bold sm:text-4xl">{it.t}</h3>
                  <p className="mt-5 text-lg leading-relaxed text-muted">{it.d}</p>
                  <Link href={it.href} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand transition-all hover:gap-3">Learn more <ArrowRight className="h-4 w-4" /></Link>
                </div>
                <div className="rounded-3xl border border-ink/5 bg-white p-6 text-navy shadow-[0_30px_80px_-40px_rgba(0,0,0,.3)] sm:p-10"><it.Art className="w-full" /></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConnectedSystem() {
  const flow = [
    { icon: Upload, t: 'Import invoices', d: 'CSV from your ERP or billing tool.', c: 'bg-sky-50 border-sky-200 text-sky-700', foot: 'Data in minutes' },
    { icon: Layers, t: 'Prioritise', d: 'Risk-ranked worklists by invoice.', c: 'bg-violet-50 border-violet-200 text-violet-700', foot: 'Works the right accounts' },
    { icon: Mail, t: 'Follow up', d: 'AI-drafted, human-approved outreach.', c: 'bg-pink-50 border-pink-200 text-pink-700', foot: 'Resolves roadblocks faster' },
    { icon: Banknote, t: 'Collect payment', d: 'Record or upload what arrived.', c: 'bg-amber-50 border-amber-200 text-amber-700', foot: 'Frictionless receipts' },
    { icon: Check, t: 'Apply cash', d: 'Scored, explainable matching.', c: 'bg-emerald-50 border-emerald-200 text-emerald-700', foot: 'Applies cash, faster' },
    { icon: TrendingUp, t: 'Forecast cash', d: '13 weeks of expected inflows.', c: 'bg-yellow-50 border-yellow-200 text-yellow-700', foot: 'Surfaces risk early' },
  ];
  const sys = [
    { icon: Layers, t: 'AR Automation', h: 'The foundation for good AR.', d: 'Aggregated AR data, dashboards your team trusts and automated dunning across your book.', href: '/product/ar-automation' },
    { icon: Workflow, t: 'Automated Dunning', h: 'Escalation across the book.', d: 'Four staged escalation levels with bulk drafting and sensible exclusions.', href: '/product/collections-campaigns' },
    { icon: MessageSquare, t: 'AI Assistant', h: 'Live AR context, anywhere.', d: 'Ask anything about your live data in plain English.', href: '/product/ai-assistant' },
    { icon: ShieldCheck, t: 'Controls & Security', h: 'Trust by design.', d: 'Row Level Security, private storage, server-side secrets and approvals.', href: '/security' },
  ];
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal><SectionHead eyebrow="Agentic financial operations" title="Turn revenue into cash," accent="faster." sub="From invoice to collected cash: one connected system for everything that happens after the deal closes. Agents handle the busywork; humans handle judgement." /></Reveal>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {flow.map((f, i) => (
            <Reveal key={f.t} delay={i * 60}><div className={`flex h-full flex-col rounded-2xl border p-5 ${f.c}`}>
              <f.icon className="h-6 w-6" /><h3 className="mt-4 font-sans text-[17px] font-semibold text-ink">{f.t}</h3><p className="mt-1.5 text-sm leading-relaxed text-ink/60">{f.d}</p>
              <span className="mt-auto pt-5 text-[12px] font-semibold">{f.foot}</span>
            </div></Reveal>
          ))}
        </div>
        <Reveal className="mt-24"><p className="eyebrow text-center">One connected system</p></Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sys.map((s, i) => (
            <Reveal key={s.t} delay={i * 70}><Link href={s.href} className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-white"><s.icon className="h-5 w-5" /></span>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-brand">{s.t}</p>
              <h3 className="mt-1 font-sans text-xl font-semibold">{s.h}</h3><p className="mt-2 leading-relaxed text-muted">{s.d}</p>
            </Link></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrackRecord() {
  const cards = [['In the box', '13 weeks', 'of forecast visibility', 'Rolling, weekly buckets.'], ['Matching', '4 strategies', 'for payment matching', 'Reference, exact, combination, partial.'], ['Access', 'Minutes', 'from sign-up to insight', 'No implementation project.'], ['Pricing', 'From $47', 'per month, plus a free tier', 'Three plans, no sales call.']];
  return (
    <section className="bg-mist py-24 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal><p className="eyebrow">At a glance</p><h2 className="mt-4 max-w-3xl text-[2.2rem] font-bold leading-[1.08] tracking-tight sm:text-5xl">Built to help companies reinvest in growth, <em className="font-normal text-muted">starting day one.</em></h2></Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(([k, v, s, d], i) => (
            <Reveal key={k} delay={i * 70}><div className="h-full rounded-2xl border border-ink/5 bg-white p-6 shadow-sm"><p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{k}</p><p className="mt-6 font-display text-4xl font-bold">{v}</p><p className="mt-1 text-sm font-medium">{s}</p><p className="mt-4 text-[13px] text-muted">{d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Outcomes() {
  const o = [['Prioritised', 'Every open invoice gets a transparent 0–100 risk score, so effort goes where it moves cash.', '/solutions/reduce-dso'], ['Predictable', 'Weekly expected inflows from customer behaviour and promises, not due-date optimism.', '/solutions/improve-cash-flow'], ['Reconciled', 'Payments matched with arithmetic that ties to the cent, and reasons you can audit.', '/solutions/scale-ar-operations']];
  return (
    <section className="bg-black py-24 text-white sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal><SectionHead dark eyebrow="What you get" title="Outcomes your team" accent="can verify" /></Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {o.map(([t, d, h], i) => (
            <Reveal key={t} delay={i * 80}><div className="h-full rounded-2xl border border-white/10 bg-card-dark/70 p-8"><p className="font-display text-5xl font-bold">{t}</p><p className="mt-4 leading-relaxed text-[#8fa1ad]">{d}</p><Link href={h} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">Read more <ArrowRight className="h-4 w-4" /></Link></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Spotlight() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Reveal><p className="eyebrow mb-10 text-center">Workflow spotlight</p></Reveal>
        <Reveal className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div className="rounded-2xl bg-navy p-8 text-white">
            <p className="font-display text-3xl font-bold">From reply to forecast</p>
            {[['1', 'Customer replies to your follow-up'], ['2', 'Agent extracts the promised date'], ['3', 'You accept it with one click']].map(([n, t]) => <div key={n} className="flex gap-4 border-t border-white/15 py-5 first:mt-6"><span className="font-display text-2xl text-brand">{n}</span><span className="text-white/90">{t}</span></div>)}
            <Link href="/product/collections" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">Explore Collections Agent <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-display text-7xl leading-none text-brand">“</span>
            <p className="font-display text-3xl font-semibold leading-snug sm:text-[2.4rem]">The promise the customer made in an email becomes a dated commitment on the invoice, and the forecast moves with it.</p>
            <div className="mt-8 flex items-center gap-4"><span className="h-0.5 w-10 bg-brand" /><p className="text-sm text-muted"><strong className="text-ink">FlowForecast</strong> · product principle</p></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function SecurityBadges() {
  const b = [[Lock, 'Row-Level Security', 'Isolation'], [KeyRound, 'Server-side secrets', 'Keys'], [Eye, 'Private storage', 'Uploads'], [ScrollText, 'Activity trail', 'Audit'], [UserCheck, 'Human approval', 'Control'], [Gauge, 'Usage limits', 'Governance'], [ShieldCheck, 'Verified payments', 'Billing']] as const;
  return (
    <section className="bg-mist py-24 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 text-center sm:px-8">
        <Reveal><SectionHead eyebrow="Security & controls" title="Safe by design," accent="not by promise" /></Reveal>
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {b.map(([Icon, t, s], i) => (
            <Reveal key={t} delay={i * 50}>
              <div className="relative mx-auto flex h-[168px] w-full max-w-[140px] flex-col items-center justify-center bg-white px-3 text-center shadow-md [clip-path:polygon(0_0,100%_0,100%_78%,50%_100%,0_78%)]">
                <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand to-cyan-400" />
                <Icon className="h-7 w-7 text-brand" /><p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-muted">{s}</p><p className="mt-1 font-display text-[15px] font-bold leading-tight">{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-sm text-muted">Read how data is isolated, where files live and how AI is used on our <Link href="/security" className="font-semibold text-brand">security</Link> and <Link href="/ai-info" className="font-semibold text-brand">AI</Link> pages.</p>
      </div>
    </section>
  );
}

export function GetStarted() {
  const steps = [
    { n: '01', t: 'Import your data', d: 'Export open invoices from your ERP or billing tool as CSV and drop them in. Customers, terms and balances are created automatically.', chips: ['CSV import', 'Auto-created customers', 'Duplicate-safe'], icon: Upload },
    { n: '02', t: 'Set up your workspace', d: 'Add your company, review the risk-ranked worklist and choose the plan that fits your invoice volume. Free to start.', chips: ['Profile', 'Plans', 'Billing'], icon: Users },
    { n: '03', t: 'Collect faster', d: 'Draft follow-ups, apply cash and watch the 13-week forecast firm up. Your team focuses on strategy, not spreadsheets.', chips: ['Drafts', 'Matching', 'Forecast'], icon: Sparkles },
  ];
  return (
    <section className="bg-ice py-24 sm:py-32">
      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
        <Reveal><SectionHead eyebrow="Get started" title="Up and running fast" sub="No lengthy implementation cycles. Bring your invoices, get insight, start collecting." /></Reveal>
        <div className="mt-14 space-y-5">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}><div className="grid gap-6 rounded-2xl bg-white p-6 shadow-[0_20px_60px_-35px_rgba(0,0,0,.35)] sm:grid-cols-[1.3fr_0.9fr] sm:p-8">
              <div><p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Step {s.n}</p><h3 className="mt-2 font-display text-3xl font-bold">{s.t}</h3><p className="mt-3 leading-relaxed text-muted">{s.d}</p></div>
              <div className="grid grid-cols-2 gap-2.5 self-center">{s.chips.map((c) => <span key={c} className="flex items-center gap-2 rounded-xl bg-mist px-3 py-3 text-[13px] font-medium text-navy"><s.icon className="h-4 w-4 text-brand" />{c}</span>)}</div>
            </div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RoiSection() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Reveal><SectionHead eyebrow="ROI calculator" title="Calculate your savings" sub="See how much working capital you could unlock and how quickly a plan pays for itself." /></Reveal>
        <Reveal className="mt-16"><RoiCalculator /></Reveal>
      </div>
    </section>
  );
}

export function IntegrationsSection() {
  return (
    <section className="bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {INTEGRATIONS.map((i) => (
            <div key={i.name} className="flex aspect-square flex-col items-center justify-center rounded-2xl bg-white p-2 text-center shadow-sm">
              <span className="grid h-10 w-10 place-items-center rounded-xl text-[15px] font-bold text-white" style={{ background: i.color }}>{i.name[0]}</span>
              <p className="mt-2 text-[12px] font-semibold leading-tight">{i.name}</p>
              <p className={`mt-0.5 text-[10px] font-semibold uppercase tracking-wide ${i.status === 'Live' ? 'text-emerald-600' : 'text-muted'}`}>{i.status}</p>
            </div>
          ))}
        </Reveal>
        <Reveal>
          <p className="eyebrow">Integrations</p>
          <h2 className="mt-4 text-[2.4rem] font-bold leading-[1.08] tracking-tight sm:text-5xl">Connects to your finance stack</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">CSV import and export, Gemini AI, Stripe billing and Supabase are live today. ERP, CRM and email connectors are on the roadmap, and clearly labelled as such.</p>
          <Link href="/integrations" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand">View all integrations <Arrow /></Link>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="bg-ice py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.4fr]">
        <Reveal><p className="eyebrow">FAQ</p><h2 className="mt-4 text-[2.4rem] font-bold leading-[1.08] tracking-tight sm:text-5xl">Questions we hear on every call</h2><p className="mt-4 text-lg text-muted">Here&apos;s what we tell them.</p></Reveal>
        <Reveal><Accordion items={FAQ} tagged /></Reveal>
      </div>
    </section>
  );
}

export function ResourcesSection() {
  const featured = [POSTS[0], POSTS[3], POSTS[2]];
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Resources</p><h2 className="mt-4 text-[2.4rem] font-bold tracking-tight sm:text-5xl">Learn from the best</h2></div><Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-brand">All resources <Arrow /></Link></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}><Link href={`/blog/${p.slug}`} className="group block h-full overflow-hidden rounded-2xl border border-ink/10 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-44 place-items-center bg-gradient-to-br from-navy to-card-dark text-white/80"><ForecastArt className="h-28 opacity-70" /></div>
              <div className="p-6"><span className="text-[11px] font-semibold uppercase tracking-wider text-brand">{p.type}</span><h3 className="mt-2 font-sans text-xl font-semibold leading-snug">{p.title}</h3><p className="mt-2 text-sm text-muted">{p.excerpt}</p><span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></div>
            </Link></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ title = 'Ready to turn revenue into cash faster?', sub = 'See how finance teams, from controllers to CFOs, can use FlowForecast to reduce DSO, automate collections and unlock working capital.' }: { title?: string; sub?: string }) {
  return (
    <section className="grid-bg relative overflow-hidden bg-night py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_100%,rgba(48,162,233,0.22),transparent)]" />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="text-[2.4rem] font-bold leading-[1.08] tracking-tight sm:text-6xl">{title}</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#8fa1ad]"><span>13-week cash forecast</span><span className="text-white/20">|</span><span>Free workspace included</span><span className="text-white/20">|</span><span>Paid plans from $47</span></div>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[#8fa1ad]">{sub}</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"><Btn href="/signup" size="lg">Get Started</Btn><Btn href="/login" variant="ghost" size="lg">Sign in <Arrow /></Btn></div>
        </Reveal>
      </div>
    </section>
  );
}
