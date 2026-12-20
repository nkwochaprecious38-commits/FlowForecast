import { createClient } from '@/lib/supabase/server';
import { loadWorkspace } from '@/lib/data';
import { paymentBehaviour, isOpen } from '@/lib/ar';
import { PageTitle } from '@/components/app/ui';
import { CustomersClient, type CRow } from '@/components/app/customers-client';

export const metadata = { title: 'Customers' };

export default async function Customers() {
  const ws = await loadWorkspace(await createClient());
  const b = paymentBehaviour(ws.invoices);
  const rows: CRow[] = ws.customers.map((c) => ({ ...c, open: ws.invoices.filter((i) => i.customer_id === c.id && isOpen(i)).reduce((s, i) => s + i.balance, 0), invoices: ws.invoices.filter((i) => i.customer_id === c.id).length, avgLate: b.byCustomer(c.id) }));
  return (<><PageTitle title="Customers" sub="Terms, contacts and payment behaviour." /><CustomersClient rows={rows} /></>);
}
