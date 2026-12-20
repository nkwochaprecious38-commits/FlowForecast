import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { loadWorkspace } from '@/lib/data';
import { agingBuckets, daysPastDue, dso, forecast13, isOpen, money, riskLabel, riskScore, today } from '@/lib/ar';
import { Badge, Card, Empty, Kpi, PageTitle, btnCls, btn2Cls } from '@/components/app/ui';
import { AgingChart, ForecastChart } from '@/components/app/charts';

export const metadata = { title: 'Overview' };

export default async function Overview() {
  const sb = await createClient();
  const ws = await loadWorkspace(sb);
  const t = today();
  const open = ws.invoices.filter(isOpen);
  if (!open.length && !ws.invoices.length) {
    return (<><PageTitle title="Overview" sub="Your receivables at a glance." /><Empty title="Import your first invoices" body="Upload a CSV export from your ERP or billing tool and your aging, DSO, risk ranking and 13-week forecast appear instantly."><Link href="/app/invoices" className={btnCls}>Import invoices</Link><Link href="/app/invoices?add=1" className={btn2Cls}>Add one manually</Link></Empty></>);
  }
  const totalAr = open.reduce((s, i) => s + i.balance, 0);
  const pastDue = open.filter((i) => daysPastDue(i, t) > 0).reduce((s, i) => s + i.balance, 0);
  const f = forecast13(ws.invoices, t);
  const next4 = f.weeks.slice(0, 4).reduce((s, w) => s + w.forecast, 0);
  const cname = new Map(ws.customers.map((c) => [c.id, c.name]));
  const risky = open.map((i) => ({ i, s: riskScore(i, t) })).sort((a, b) => b.s - a.s).slice(0, 8);
  const { data: acts } = await sb.from('ff_collection_activities').select('id,kind,subject,created_at,ff_invoices(number)').order('created_at', { ascending: false }).limit(6);
  const unapplied = ws.payments.filter((p) => p.status !== 'applied').length;
  return (
    <>
      <PageTitle title="Overview" sub="Your receivables at a glance."><Link href="/app/collections" className={btnCls}>Work collections</Link></PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label="Open AR" value={money(totalAr, true)} sub={`${open.length} open invoices`} />
        <Kpi label="Past due" value={money(pastDue, true)} sub={totalAr ? `${Math.round((pastDue / totalAr) * 100)}% of open AR` : '—'} tone={pastDue > 0 ? 'warn' : 'good'} />
        <Kpi label="DSO (90-day)" value={`${dso(ws.invoices)} days`} sub="Count-back style" />
        <Kpi label="Expected, next 4 weeks" value={money(next4, true)} sub={unapplied ? `${unapplied} payment${unapplied > 1 ? 's' : ''} to apply` : 'All payments applied'} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Aging"><AgingChart data={agingBuckets(ws.invoices, t)} /></Card>
        <Card title="13-week forecast" action={<Link href="/app/forecast" className="text-sm font-semibold text-brand">Details →</Link>}><ForecastChart data={f.weeks} height={256} /></Card>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card title="Highest-risk invoices" action={<Link href="/app/collections" className="text-sm font-semibold text-brand">Open worklist →</Link>}>
          <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-left text-[14px]"><thead className="text-[11px] uppercase tracking-wider text-muted"><tr><th className="pb-2">Invoice</th><th className="pb-2">Customer</th><th className="pb-2 text-right">Balance</th><th className="pb-2 text-right">Days late</th><th className="pb-2 text-right">Risk</th></tr></thead>
            <tbody>{risky.map(({ i, s }) => (<tr key={i.id} className="border-t border-ink/5"><td className="py-2.5 font-medium">{i.number}</td><td>{cname.get(i.customer_id)}</td><td className="text-right">{money(i.balance)}</td><td className="text-right">{daysPastDue(i, t)}d</td><td className="text-right"><Badge tone={s >= 65 ? 'red' : s >= 35 ? 'amber' : 'green'}>{riskLabel(s)}</Badge></td></tr>))}</tbody></table></div>
        </Card>
        <Card title="Recent activity">
          {acts?.length ? <ul className="space-y-3 text-[14px]">{acts.map((a) => (<li key={a.id} className="flex items-start justify-between gap-3"><span><Badge tone={a.kind === 'promise' ? 'green' : a.kind === 'dispute' ? 'red' : 'blue'}>{a.kind.replace('_', ' ')}</Badge><span className="mt-1 block text-muted">{a.subject ?? (a.ff_invoices as unknown as { number: string } | null)?.number}</span></span><time className="shrink-0 text-xs text-muted">{new Date(a.created_at).toLocaleDateString()}</time></li>))}</ul> : <p className="text-muted">No activity yet. Draft a follow-up from the Collections page.</p>}
        </Card>
      </div>
    </>
  );
}
