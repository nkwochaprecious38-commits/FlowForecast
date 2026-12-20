'use client';
import { useState } from 'react';
import { money } from '@/lib/ar';

const num = 'h-12 w-full rounded-xl border border-ink/15 bg-white px-4 text-[15px] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';
function N({ label, v, set, step = 1 }: { label: string; v: number; set: (n: number) => void; step?: number }) {
  return <label className="block text-sm font-medium text-muted">{label}<input type="number" min={0} step={step} value={v} onChange={(e) => set(Math.max(0, Number(e.target.value)))} className={num + ' mt-2 text-ink'} /></label>;
}
const Out = ({ l, v, big }: { l: string; v: string; big?: boolean }) => <div className={`rounded-xl p-5 ${big ? 'bg-ice' : 'bg-mist'}`}><p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{l}</p><p className={`mt-1 font-bold ${big ? 'text-4xl text-brand-600' : 'text-2xl'}`}>{v}</p></div>;

export function DsoTool() {
  const [ar, setAr] = useState(1_200_000); const [sales, setSales] = useState(3_600_000); const [days, setDays] = useState(90); const [current, setCurrent] = useState(900_000);
  const simple = sales ? (ar / sales) * days : 0; const best = sales ? (current / sales) * days : 0;
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="grid gap-5 sm:grid-cols-2"><N label="Accounts receivable ($)" v={ar} set={setAr} step={1000} /><N label="Credit sales in period ($)" v={sales} set={setSales} step={1000} /><N label="Days in period" v={days} set={setDays} /><N label="Current (not past due) AR ($)" v={current} set={setCurrent} step={1000} /></div>
      <div className="grid gap-4"><Out big l="DSO" v={`${simple.toFixed(1)} days`} /><div className="grid gap-4 sm:grid-cols-2"><Out l="Best possible DSO" v={`${best.toFixed(1)} days`} /><Out l="Delinquent days" v={`${Math.max(0, simple - best).toFixed(1)} days`} /></div><p className="text-sm text-muted">DSO = AR ÷ credit sales × days. Best possible DSO uses only current receivables; the gap is the DSO you lose to lateness.</p></div>
    </div>
  );
}

export function TeamSizingTool() {
  const [inv, setInv] = useState(4000); const [touch, setTouch] = useState(35); const [mins, setMins] = useState(12); const [hours, setHours] = useState(120); const [cash, setCash] = useState(20);
  const touchHrs = (inv * (touch / 100) * mins) / 60; const total = touchHrs / (1 - cash / 100 || 1); const fte = hours ? total / hours : 0;
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="grid gap-5 sm:grid-cols-2"><N label="Invoices per month" v={inv} set={setInv} step={100} /><N label="% needing a manual touch" v={touch} set={setTouch} /><N label="Minutes per touch" v={mins} set={setMins} /><N label="Productive hours / collector / month" v={hours} set={setHours} /><N label="% of time on cash application" v={cash} set={setCash} /></div>
      <div className="grid gap-4"><Out big l="Collectors needed" v={fte.toFixed(1)} /><div className="grid gap-4 sm:grid-cols-2"><Out l="Follow-up hours / month" v={Math.round(touchHrs).toLocaleString()} /><Out l="Total hours / month" v={Math.round(total).toLocaleString()} /></div><p className="text-sm text-muted">A planning estimate. Reducing minutes-per-touch (drafting, prioritisation) is the fastest lever. Example cost at $85K/FTE: {money(fte * 85000, true)} per year.</p></div>
    </div>
  );
}
