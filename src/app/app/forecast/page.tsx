import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { loadWorkspace } from '@/lib/data';
import { forecast13, isOpen, money, paymentBehaviour, predictPayDate, today } from '@/lib/ar';
import { Badge, Card, Empty, Kpi, PageTitle, btnCls } from '@/components/app/ui';
import { ForecastChart } from '@/components/app/charts';
import { ExportButton } from '@/components/app/export-button';

export const metadata = { title: 'Forecast' };

export default async function Forecast() {
  const ws = await loadWorkspace(await createClient()); const t = today();
  const open = ws.invoices.filter(isOpen);
  if (!open.length) return (<><PageTitle title="AR Forecast" sub="13 weeks of expected collections." /><Empty title="Nothing to forecast yet" body="Import open invoices (and ideally some paid history) to see expected cash by week."><Link href="/app/invoices" className={btnCls}>Import invoices</Link></Empty></>);
  const f = forecast13(ws.invoices, t); const b = paymentBehaviour(ws.invoices);
  const cname = new Map(ws.customers.map((c) => [c.id, c.name]));
  const detail = open.map((i) => { const p = predictPayDate(i, b, t); return { invoice: i.number, customer: cname.get(i.customer_id) ?? '', balance: i.balance, due: i.due_date, predicted: p.date, basis: p.basis }; }).sort((a, c) => a.predicted.localeCompare(c.predicted));
  const promised = open.filter((i) => i.promise_date && i.promise_date >= t).reduce((s, i) => s + i.balance, 0);
  return (
    <>
      <PageTitle title="AR Forecast" sub="Predicted from each customer's payment history and promises-to-pay. Computed deterministically, with no AI."><ExportButton rows={f.weeks.map((w) => ({ week_starting: w.week, expected: w.forecast, invoices: w.invoices }))} name="forecast-13-weeks.csv" /></PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label="Next 13 weeks" value={money(f.total, true)} sub={`${f.weeks.reduce((s, w) => s + w.invoices, 0)} invoices`} /><Kpi label="Beyond horizon" value={money(f.beyond, true)} /><Kpi label="Promise-backed" value={money(promised, true)} tone="good" /><Kpi label="Portfolio avg days late" value={b.samples ? `${b.global}d` : 'n/a'} sub={b.samples ? `from ${b.samples} paid invoices` : 'No paid history yet; using due dates'} />
      </div>
      <Card title="Expected collections by week" className="mt-6"><ForecastChart data={f.weeks} /></Card>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        <Card title="Weekly table" className="!p-0"><table className="w-full text-left text-[14px]"><thead className="border-b border-ink/10 text-[11px] uppercase tracking-wider text-muted"><tr><th className="p-3">Week of</th><th className="p-3 text-right">Invoices</th><th className="p-3 text-right">Expected</th></tr></thead><tbody>{f.weeks.map((w) => <tr key={w.week} className="border-t border-ink/5"><td className="p-3">{w.label}</td><td className="p-3 text-right">{w.invoices}</td><td className="p-3 text-right font-medium">{money(w.forecast)}</td></tr>)}</tbody></table></Card>
        <Card title="Why each invoice is predicted when it is" className="!p-0"><div className="max-h-[560px] overflow-auto"><table className="w-full min-w-[520px] text-left text-[14px]"><thead className="sticky top-0 border-b border-ink/10 bg-white text-[11px] uppercase tracking-wider text-muted"><tr><th className="p-3">Invoice</th><th className="p-3 text-right">Balance</th><th className="p-3">Predicted</th><th className="p-3">Basis</th></tr></thead><tbody>{detail.map((d) => <tr key={d.invoice} className="border-t border-ink/5"><td className="p-3"><span className="font-medium">{d.invoice}</span><span className="block text-xs text-muted">{d.customer}</span></td><td className="p-3 text-right">{money(d.balance)}</td><td className="p-3">{d.predicted}</td><td className="p-3"><Badge tone={d.basis === 'promise' ? 'green' : d.basis === 'due date' ? 'gray' : 'blue'}>{d.basis}</Badge></td></tr>)}</tbody></table></div></Card>
      </div>
    </>
  );
}
