import { createClient } from '@/lib/supabase/server';
import { getPlan, loadWorkspace } from '@/lib/data';
import { today } from '@/lib/ar';
import { PageTitle } from '@/components/app/ui';
import { PaymentsClient } from '@/components/app/payments-client';

export const metadata = { title: 'Cash Application' };

export default async function Payments() {
  const sb = await createClient(); const { data: { user } } = await sb.auth.getUser();
  const [ws, plan] = await Promise.all([loadWorkspace(sb), getPlan(sb, user!.id)]);
  const rows = ws.payments.map((p) => ({ id: p.id, payer: p.payer_name, amount: p.amount, date: p.received_date, reference: p.reference, method: p.method, status: p.status, hasFile: !!p.remittance_path }));
  return (<><PageTitle title="Cash Application" sub="Match incoming payments to open invoices. AI reads documents; deterministic code does the arithmetic." /><PaymentsClient rows={rows} customers={ws.customers.map((c) => ({ id: c.id, name: c.name }))} canAi={plan.id === 'growth' || plan.id === 'scale'} today={today()} /></>);
}
