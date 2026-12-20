'use client';
import { useEffect, useState } from 'react';
import { Mail, Banknote, LineChart, MessageSquare, Check } from 'lucide-react';
import clsx from 'clsx';
import { Btn, Arrow } from './ui';
import { ForecastArt, MatchArt, InboxArt } from './art';

const TABS = [
  { id: 'Collections', dot: '#30a2e9', icon: Mail, title: 'Collections Agent', body: 'A risk-ranked worklist, AI-drafted follow-ups and promise-to-pay extraction from customer replies.', points: ['Drafts in friendly, firm or final tone', 'Promises feed the forecast', 'Every touch logged to the invoice'], Art: InboxArt },
  { id: 'Cash Application', dot: '#fbbf24', icon: Banknote, title: 'Cash Application Agent', body: 'Upload a remittance or record a payment and get a scored, explainable match to open invoices.', points: ['Reference, exact-amount and combination matching', 'AI reads PDFs and images; code does the maths', 'Partial payments handled'], Art: MatchArt },
  { id: 'Forecasting', dot: '#fb923c', icon: LineChart, title: 'AR Forecast', body: 'A 13-week view of expected collections built from each customer\'s actual payment behaviour.', points: ['Per-customer days-late learned from history', 'Promise dates override predictions', 'Every prediction shows its basis'], Art: ForecastArt },
  { id: 'AI Assistant', dot: '#a78bfa', icon: MessageSquare, title: 'AI Assistant', body: 'Ask plain-English questions about your live receivables and get answers grounded in your own numbers.', points: ['Context computed from your workspace', 'Says so when the data cannot answer', 'Read-only by design'], Art: ForecastArt },
];

export function Hero() {
  const [i, setI] = useState(1);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused) return; const t = setInterval(() => setI((v) => (v + 1) % TABS.length), 5000); return () => clearInterval(t); }, [paused]);
  const tab = TABS[i];
  return (
    <section className="grid-bg relative overflow-hidden bg-night pb-24 pt-36 text-white sm:pt-44">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(48,162,233,0.18),transparent)]" />
      <div className="relative mx-auto max-w-[1200px] px-5 text-center sm:px-8">
        <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm text-[#b4c2cc]">AI-powered receivables &amp; cash forecasting</span>
        <h1 className="mx-auto mt-9 max-w-5xl text-[2.9rem] font-bold leading-[1.04] tracking-tight sm:text-7xl">
          Turn Revenue Into <span className="text-brand">Cash</span>.<br className="hidden sm:block" /> Reinvest in Growth Faster.
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-[#8fa1ad] sm:text-xl">
          One workspace that handles collections, cash application and your 13-week forecast. Your team focuses on strategy, not spreadsheets.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Btn href="/signup" size="lg">Get Started</Btn>
          <Btn href="/login" variant="ghost" size="lg">Sign in <Arrow /></Btn>
        </div>
        <p className="mt-6 text-sm text-[#6f808c]">Free workspace included · Paid plans from $47</p>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-1 sm:gap-3" role="tablist" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {TABS.map((t, k) => (
            <button key={t.id} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={clsx('flex items-center gap-2 rounded-full px-4 py-2 text-[13px] transition', k === i ? 'bg-white/10 text-white' : 'text-[#6f808c] hover:text-white')}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: t.dot }} />{t.id}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-6 max-w-[900px] overflow-hidden rounded-[22px] border border-white/10 bg-[#111a20] text-left shadow-[0_40px_120px_-30px_rgba(48,162,233,0.35)]">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="mx-auto hidden w-[260px] rounded-md bg-white/5 px-3 py-1.5 text-center text-[11px] text-[#6f808c] sm:block">flowforecast / {tab.id.toLowerCase().replace(' ', '-')}</span>
          </div>
          <div key={tab.id} className="grid gap-8 bg-white p-6 text-ink sm:grid-cols-[1fr_1.15fr] sm:p-10 animate-[fadeIn_.5s_ease]">
            <div>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand"><tab.icon className="h-5 w-5" /></span>
              <h3 className="mt-5 text-2xl font-bold">{tab.title}</h3>
              <p className="mt-3 text-muted leading-relaxed">{tab.body}</p>
              <ul className="mt-5 space-y-2.5">{tab.points.map((p) => <li key={p} className="flex gap-2.5 text-[15px]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{p}</li>)}</ul>
            </div>
            <div className="grid place-items-center rounded-2xl bg-mist p-4 text-navy"><tab.Art className="w-full max-w-[440px]" /></div>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
