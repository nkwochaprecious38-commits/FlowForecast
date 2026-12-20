import { createClient } from '@/lib/supabase/server';
import { loadWorkspace } from '@/lib/data';
import { PageTitle } from '@/components/app/ui';
import { InvoicesClient, type Row } from '@/components/app/invoices-client';

export const metadata = { title: 'Invoices' };

export default async function Invoices({ searchParams }: { searchParams: Promise<{ add?: string }> }) {
  const sb = await createClient(); const ws = await loadWorkspace(sb); const sp = await searchParams;
  const cname = new Map(ws.customers.map((c) => [c.id, c.name]));
  const rows: Row[] = ws.invoices.map((i) => ({ id: i.id, number: i.number, customer: cname.get(i.customer_id) ?? '—', amount: i.amount, balance: i.balance, issue_date: i.issue_date, due_date: i.due_date, status: i.status, promise_date: i.promise_date }));
  return (<><PageTitle title="Invoices" sub="Import, review and manage your receivables." /><InvoicesClient rows={rows} showAdd={sp.add === '1'} /></>);
}
