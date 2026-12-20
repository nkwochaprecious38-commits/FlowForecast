'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Pencil, Trash2 } from 'lucide-react';
import { saveCustomer, deleteCustomer } from '@/app/app/actions';
import { ActionForm, Card, Msg, inputCls } from './ui';
import { money } from '@/lib/ar';

export interface CRow { id: string; name: string; email: string | null; payment_terms: number; notes: string | null; open: number; invoices: number; avgLate: number | null }

export function CustomersClient({ rows }: { rows: CRow[] }) {
  const router = useRouter(); const [edit, setEdit] = useState<CRow | null>(null); const [err, setErr] = useState(''); const [pending, start] = useTransition();
  return (
    <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
      <Card className="!p-0"><div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left text-[14px]">
        <thead className="border-b border-ink/10 text-[11px] uppercase tracking-wider text-muted"><tr><th className="p-3">Customer</th><th className="p-3">Terms</th><th className="p-3 text-right">Open AR</th><th className="p-3 text-right">Invoices</th><th className="p-3 text-right">Avg days late</th><th className="p-3" /></tr></thead>
        <tbody>{rows.map((r) => (<tr key={r.id} className="border-t border-ink/5"><td className="p-3"><span className="font-medium">{r.name}</span><span className="block text-xs text-muted">{r.email ?? 'No email'}</span></td><td className="p-3">Net {r.payment_terms}</td><td className="p-3 text-right font-medium">{money(r.open)}</td><td className="p-3 text-right">{r.invoices}</td><td className="p-3 text-right">{r.avgLate == null ? '—' : `${r.avgLate}d`}</td>
          <td className="p-3"><div className="flex justify-end gap-1.5"><button aria-label={`Edit ${r.name}`} onClick={() => setEdit(r)} className="rounded-md border border-ink/10 p-1.5 hover:bg-mist"><Pencil className="h-4 w-4" /></button><button aria-label={`Delete ${r.name}`} disabled={pending} onClick={() => confirm(`Delete ${r.name} and all of their invoices?`) && start(async () => { const x = await deleteCustomer(r.id); if (!x.ok) setErr(x.error); else router.refresh(); })} className="rounded-md border border-ink/10 p-1.5 hover:bg-red-50"><Trash2 className="h-4 w-4 text-red-600" /></button></div></td></tr>))}
          {!rows.length && <tr><td colSpan={6} className="p-10 text-center text-muted">No customers yet. They are created automatically when you import invoices, or add one here.</td></tr>}</tbody></table></div>{err && <div className="p-3"><Msg error={err} /></div>}</Card>
      <Card title={edit ? `Edit ${edit.name}` : 'Add customer'} action={edit && <button className="text-sm text-brand" onClick={() => setEdit(null)}>Cancel</button>}>
        <ActionForm key={edit?.id ?? 'new'} action={async (p, fd) => { const r = await saveCustomer(p, fd); if (r.ok) router.refresh(); return r; }} success="Customer saved." resetOnSuccess={!edit} className="space-y-3">
          <input type="hidden" name="id" defaultValue={edit?.id ?? ''} />
          <label className="block text-xs font-medium text-muted">Name<input name="name" required defaultValue={edit?.name} className={inputCls + ' mt-1'} /></label>
          <label className="block text-xs font-medium text-muted">Billing email<input name="email" type="email" defaultValue={edit?.email ?? ''} className={inputCls + ' mt-1'} /></label>
          <label className="block text-xs font-medium text-muted">Payment terms (days)<input name="payment_terms" type="number" min={0} max={365} required defaultValue={edit?.payment_terms ?? 30} className={inputCls + ' mt-1'} /></label>
          <label className="block text-xs font-medium text-muted">Notes<textarea name="notes" rows={3} defaultValue={edit?.notes ?? ''} className={inputCls + ' mt-1 h-auto py-2'} /></label>
        </ActionForm>
      </Card>
    </div>
  );
}
