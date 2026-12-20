import { Check } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { creditsUsed, getPlan } from '@/lib/data';
import { PAID_PLANS, PLANS, checkoutUrl, type PlanId } from '@/lib/plans';
import { Badge, Card, PageTitle } from '@/components/app/ui';

export const metadata = { title: 'Billing' };

export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string; status?: string }> }) {
  const sb = await createClient(); const { data: { user } } = await sb.auth.getUser(); const sp = await searchParams;
  const [{ plan, id, sub }, used] = await Promise.all([getPlan(sb, user!.id), creditsUsed(sb, user!.id)]);
  const { count } = await sb.from('ff_invoices').select('id', { count: 'exact', head: true }).neq('status', 'paid');
  const pct = Math.min(100, Math.round((used / plan.aiCredits) * 100));
  const invPct = plan.invoiceLimit === Infinity ? 0 : Math.min(100, Math.round(((count ?? 0) / plan.invoiceLimit) * 100));
  const wanted = PAID_PLANS.includes(sp.plan as PlanId) ? (sp.plan as PlanId) : null;
  return (
    <>
      <PageTitle title="Billing" sub="Your plan, usage and upgrade options." />
      {sp.status === 'returned' && <div role="status" className="mb-6 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900">Thanks! Your plan updates as soon as Stripe confirms the payment to our server. Refresh in a few moments. Access is never granted from the redirect alone.</div>}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Current plan" action={<Badge tone={id === 'free' ? 'gray' : 'green'}>{id === 'free' ? 'Free' : 'Active'}</Badge>}>
          <p className="font-display text-4xl font-bold">{plan.name}</p><p className="mt-1 text-muted">{plan.price ? `$${plan.price}/month` : 'No charge'}</p>
          {sub?.current_period_end && id !== 'free' && <p className="mt-2 text-sm text-muted">Current period ends {new Date(sub.current_period_end).toLocaleDateString()}</p>}
        </Card>
        <Card title="Usage this month">
          <div className="space-y-5">
            <div><div className="flex justify-between text-sm"><span>AI credits</span><span className="font-semibold">{used} / {plan.aiCredits.toLocaleString()}</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-mist"><div className={`h-full rounded-full ${pct > 90 ? 'bg-amber-500' : 'bg-brand'}`} style={{ width: `${pct}%` }} /></div></div>
            <div><div className="flex justify-between text-sm"><span>Open invoices</span><span className="font-semibold">{count ?? 0} / {plan.invoiceLimit === Infinity ? 'Unlimited' : plan.invoiceLimit.toLocaleString()}</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-mist"><div className="h-full rounded-full bg-brand" style={{ width: `${invPct}%` }} /></div></div>
          </div>
          <p className="mt-4 text-xs text-muted">AI credits reset on the first day of each month (UTC).</p>
        </Card>
      </div>
      <h2 className="mb-4 mt-12 font-sans text-xl font-semibold">Plans</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {PAID_PLANS.map((p) => { const P = PLANS[p]; const cur = id === p; const url = checkoutUrl(p, user!.id, user!.email ?? undefined); return (
          <div key={p} className={`flex flex-col rounded-2xl border bg-white p-6 ${P.highlight ? 'border-brand ring-2 ring-brand/30' : 'border-ink/10'} ${wanted === p ? 'ring-2 ring-brand' : ''}`}>
            <div className="flex items-center justify-between"><h3 className="font-sans text-lg font-semibold">{P.name}</h3>{cur && <Badge tone="green">Current</Badge>}</div>
            <p className="mt-3"><span className="font-display text-4xl font-bold">${P.price}</span><span className="text-muted">/month</span></p>
            <ul className="my-5 flex-1 space-y-2 text-[14px]">{P.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{f}</li>)}</ul>
            {cur ? <span className="h-11 rounded-lg bg-mist text-center text-sm font-semibold leading-[44px] text-muted">Your current plan</span> : url ? <a href={url} className="inline-flex h-11 items-center justify-center rounded-lg bg-brand font-semibold text-white transition hover:bg-brand-600">{id === 'free' ? 'Upgrade' : 'Switch'} to {P.name}</a> : <span className="text-sm text-muted">Payment link not configured.</span>}
          </div>); })}
      </div>
      <p className="mt-6 text-sm text-muted">Checkout is hosted by Stripe. Your account id is attached to the checkout so the payment can be matched to this workspace. The plan activates after Stripe&apos;s signed webhook confirms payment.</p>
    </>
  );
}
