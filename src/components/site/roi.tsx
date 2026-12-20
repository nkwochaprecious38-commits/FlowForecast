'use client';
import { useState } from 'react';
import clsx from 'clsx';
import { roi, money, type Confidence } from '@/lib/ar';
import { Btn } from './ui';

function Slider({ label, value, set, min, max, step, fmt }: { label: string; value: number; set: (n: number) => void; min: number; max: number; step: number; fmt: (n: number) => string }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between text-sm"><label className="font-medium text-muted">{label}</label><span className="font-semibold">{fmt(value)}</span></div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} aria-label={label} />
    </div>
  );
}

export function RoiCalculator({ compact = false }: { compact?: boolean }) {
  const [rev, setRev] = useState(100); const [dso, setDso] = useState(60); const [fte, setFte] = useState(5); const [cost, setCost] = useState(85);
  const [lvl, setLvl] = useState<Confidence>('average');
  const r = roi(rev * 1e6, dso, fte, cost * 1000, lvl);
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="space-y-8">
        <Slider label="Annual revenue" value={rev} set={setRev} min={5} max={1000} step={5} fmt={(n) => `$${n}M`} />
        <Slider label="Current DSO" value={dso} set={setDso} min={20} max={120} step={1} fmt={(n) => `${n} days`} />
        <Slider label="Collections headcount" value={fte} set={setFte} min={1} max={50} step={1} fmt={(n) => `${n} FTEs`} />
        <Slider label="Annual cost per employee" value={cost} set={setCost} min={40} max={200} step={5} fmt={(n) => `$${n}K`} />
        {!compact && <div className="flex flex-wrap gap-3 pt-2"><Btn href="/signup">Get Started</Btn><Btn href="/login" variant="dark">Sign in</Btn></div>}
      </div>
      <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,.25)] sm:p-8">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Confidence level</p>
        <div className="mb-6 grid grid-cols-3 gap-1 rounded-xl bg-mist p-1" role="tablist">
          {([['conservative', 'Conservative'], ['average', 'Average'], ['best', 'Best in Class']] as const).map(([k, l]) => (
            <button key={k} role="tab" aria-selected={lvl === k} onClick={() => setLvl(k)} className={clsx('rounded-lg px-2 py-2.5 text-[13px] font-medium transition', lvl === k ? 'bg-brand text-white shadow' : 'text-muted hover:text-ink')}>{l}</button>
          ))}
        </div>
        <div className="rounded-xl bg-ice p-5"><p className="text-[11px] font-semibold uppercase tracking-wider text-muted">1 year total savings</p><p className="mt-1 text-4xl font-bold text-brand-600">{money(r.total, true)}</p></div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {[['Working capital', money(r.workingCapital, true)], ['Productivity savings', money(r.productivity, true)], ['Monthly cost of delay', money(r.costOfDelay, true)], ['Estimated DSO', `${r.newDso} days`]].map(([l, v]) => (
            <div key={l} className="rounded-xl bg-mist p-4"><p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{l}</p><p className="mt-1 text-2xl font-bold">{v}</p></div>
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted">Illustrative estimates only. Assumes a {lvl === 'conservative' ? '10%' : lvl === 'average' ? '20%' : '30%'} DSO reduction, the same share of collections labour saved, and an 8% cost of capital. Actual results depend on invoice volume, terms and customer mix.</p>
      </div>
    </div>
  );
}
