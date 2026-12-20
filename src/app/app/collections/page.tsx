import { createClient } from '@/lib/supabase/server';
import { loadWorkspace } from '@/lib/data';
import { aiConfigured } from '@/lib/ai';
import { daysPastDue, isOpen, riskScore, today } from '@/lib/ar';
import { PageTitle } from '@/components/app/ui';
import { CollectionsClient, type WItem } from '@/components/app/collections-client';

export const metadata = { title: 'Collections' };

export default async function Collections() {
  const ws = await loadWorkspace(await createClient()); const t = today();
  const cmap = new Map(ws.customers.map((c) => [c.id, c]));
  const items: WItem[] = ws.invoices.filter(isOpen).map((i) => ({ id: i.id, number: i.number, customer: cmap.get(i.customer_id)?.name ?? '—', email: cmap.get(i.customer_id)?.email ?? null, balance: i.balance, due: i.due_date, late: daysPastDue(i, t), risk: riskScore(i, t), status: i.status, promise: i.promise_date })).sort((a, b) => b.risk - a.risk);
  return (<><PageTitle title="Collections" sub="Prioritise by risk, draft follow-ups, read replies and track promises." /><CollectionsClient items={items} today={t} aiReady={aiConfigured()} /></>);
}
