'use client';
import { useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, Wand2, Trash2, Check } from 'lucide-react';
import { recordPayment, uploadRemittance, suggestForPayment, applyPayment, deletePayment } from '@/app/app/actions';
import type { Suggestion } from '@/lib/ar';
import { Badge, Card, Msg, btnCls, btn2Cls, inputCls } from './ui';
import { money } from '@/lib/ar';

export interface PRow { id: string; payer: string | null; amount: number; date: string; reference: string | null; method: string; status: string; hasFile: boolean }
type Cust = { id: string; name: string };
type Match = { suggestion: Suggestion | null; invoices: Record<string, { number: string; balance: number; customer: string }>; remaining: number };

export function PaymentsClient({ rows, customers, canAi, today }: { rows: PRow[]; customers: Cust[]; canAi: boolean; today: string }) {
  const router = useRouter(); const fileRef = useRef<HTMLInputElement>(null); const formRef = useRef<HTMLFormElement>(null);
  const [pending, start] = useTransition(); const [msg, setMsg] = useState<{ error?: string; ok?: string }>({});
  const [path, setPath] = useState(''); const [prefill, setPrefill] = useState<Record<string, string>>({});
  const [match, setMatch] = useState<{ id: string } & Match | null>(null);

  const upload = (f?: File) => { if (!f) return; const fd = new FormData(); fd.set('file', f); setMsg({}); start(async () => {
    const r = await uploadRemittance(fd); if (!r.ok) { setMsg({ error: r.error }); return; }
    setPath(r.path); const x = r.extracted;
    if (x) { const c = customers.find((c) => x.payer_name && c.name.toLowerCase() === x.payer_name.toLowerCase()); setPrefill({ payer_name: x.payer_name ?? '', amount: x.amount != null ? String(x.amount) : '', received_date: x.payment_date ?? today, reference: [x.reference, ...x.invoice_numbers].filter(Boolean).join(' ').trim(), customer_id: c?.id ?? '' }); }
    setMsg({ ok: x ? 'Remittance read. Check the details below and record the payment.' : `File stored. ${r.aiNote ?? ''}` });
  }); if (fileRef.current) fileRef.current.value = ''; };

  const submit = (fd: FormData) => { setMsg({}); if (path) fd.set('remittance_path', path); start(async () => {
    const r = await recordPayment(null, fd); if (!r.ok) { setMsg({ error: r.error }); return; }
    setPath(''); setPrefill({}); formRef.current?.reset(); setMsg({ ok: 'Payment recorded. Click “Match” to see suggested invoices.' }); router.refresh();
  }); };

  const doMatch = (id: string) => start(async () => { setMsg({}); const r = await suggestForPayment(id); if (!r.ok) setMsg({ error: r.error }); else setMatch({ id, suggestion: r.suggestion, invoices: r.invoices, remaining: r.remaining }); });
  const apply = () => match?.suggestion && start(async () => { const r = await applyPayment(match.id, match.suggestion!.allocations); if (!r.ok) setMsg({ error: r.error }); else { setMsg({ ok: `Applied. Payment is now ${r.status}.` }); setMatch(null); router.refresh(); } });

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,380px)_1fr]">
      <Card title="Record a payment">
        <button type="button" onClick={() => fileRef.current?.click()} disabled={pending} className="mb-4 flex w-full flex-col items-center gap-1 rounded-xl border-2 border-dashed border-ink/15 p-5 text-sm transition hover:border-brand hover:bg-sky-50"><Upload className="h-5 w-5 text-brand" /><span className="font-semibold">Upload remittance advice</span><span className="text-xs text-muted">PDF, PNG, JPG · max 6 MB · {canAi ? 'AI will read it' : 'AI reading needs Growth or Scale'}</span></button>
        <input ref={fileRef} type="file" hidden accept="application/pdf,image/png,image/jpeg,image/webp,text/plain,text/csv" onChange={(e) => upload(e.target.files?.[0])} />
        {path && <p className="mb-3 truncate text-xs text-emerald-700">Attached: {path.split('/').pop()}</p>}
        <form ref={formRef} action={submit} key={JSON.stringify(prefill)} className="space-y-3">
          <label className="block text-xs font-medium text-muted">Payer<input name="payer_name" defaultValue={prefill.payer_name} placeholder="Name on the payment" className={inputCls + ' mt-1'} /></label>
          <label className="block text-xs font-medium text-muted">Customer<select name="customer_id" defaultValue={prefill.customer_id ?? ''} className={inputCls + ' mt-1'}><option value="">Not sure / match by invoices</option>{customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          <div className="grid grid-cols-2 gap-3"><label className="block text-xs font-medium text-muted">Amount<input name="amount" type="number" step="0.01" min="0.01" required defaultValue={prefill.amount} className={inputCls + ' mt-1'} /></label><label className="block text-xs font-medium text-muted">Received<input name="received_date" type="date" required defaultValue={prefill.received_date ?? today} className={inputCls + ' mt-1'} /></label></div>
          <label className="block text-xs font-medium text-muted">Reference / remittance note<input name="reference" defaultValue={prefill.reference} placeholder="e.g. INV-1001 INV-1002" className={inputCls + ' mt-1'} /></label>
          <label className="block text-xs font-medium text-muted">Method<select name="method" className={inputCls + ' mt-1'}>{['wire', 'ach', 'check', 'card', 'other'].map((m) => <option key={m}>{m}</option>)}</select></label>
          <button disabled={pending} className={btnCls + ' w-full'}>{pending ? 'Working…' : 'Record payment'}</button>
        </form>
        <div className="mt-3"><Msg error={msg.error} ok={msg.ok} /></div>
      </Card>

      <div className="space-y-6">
        {match && (
          <Card title="Suggested match" action={<button className="text-sm text-muted" onClick={() => setMatch(null)}>Close</button>}>
            {match.suggestion ? (<>
              <div className="flex flex-wrap items-center gap-3"><Badge tone={match.suggestion.confidence >= 0.85 ? 'green' : match.suggestion.confidence >= 0.6 ? 'amber' : 'red'}>{Math.round(match.suggestion.confidence * 100)}% confidence</Badge>{match.suggestion.reasons.map((r) => <span key={r} className="text-sm text-muted">• {r}</span>)}</div>
              <table className="mt-4 w-full text-left text-[14px]"><thead className="text-[11px] uppercase tracking-wider text-muted"><tr><th className="pb-2">Invoice</th><th className="pb-2">Customer</th><th className="pb-2 text-right">Balance</th><th className="pb-2 text-right">Apply</th></tr></thead>
                <tbody>{match.suggestion.allocations.map((a) => { const i = match.invoices[a.invoice_id]; return <tr key={a.invoice_id} className="border-t border-ink/5"><td className="py-2 font-medium">{i?.number}</td><td>{i?.customer}</td><td className="text-right">{money(i?.balance ?? 0)}</td><td className="text-right font-semibold">{money(a.amount)}</td></tr>; })}</tbody></table>
              <p className="mt-3 text-sm text-muted">Payment remaining before applying: {money(match.remaining)}.{match.suggestion.short > 0 && ` Short by ${money(match.suggestion.short)} against these invoices.`}</p>
              <div className="mt-4 flex gap-2"><button className={btnCls} disabled={pending} onClick={apply}><Check className="h-4 w-4" />Apply to invoices</button><button className={btn2Cls} onClick={() => setMatch(null)}>Reject</button></div>
            </>) : <p className="text-muted">No confident match found. Select the customer on the payment or apply manually from the invoices list.</p>}
          </Card>
        )}
        <Card title={`Payments (${rows.length})`} className="!p-0">
          <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left text-[14px]">
            <thead className="border-b border-ink/10 text-[11px] uppercase tracking-wider text-muted"><tr><th className="p-3">Received</th><th className="p-3">Payer</th><th className="p-3">Reference</th><th className="p-3 text-right">Amount</th><th className="p-3">Status</th><th className="p-3" /></tr></thead>
            <tbody>{rows.map((r) => (<tr key={r.id} className="border-t border-ink/5"><td className="p-3">{r.date}</td><td className="p-3">{r.payer ?? '—'}{r.hasFile && <span className="ml-2 text-xs text-muted">📎</span>}</td><td className="max-w-[200px] truncate p-3 text-muted">{r.reference ?? '—'}</td><td className="p-3 text-right font-medium">{money(r.amount)}</td><td className="p-3"><Badge tone={r.status === 'applied' ? 'green' : r.status === 'partial' ? 'amber' : 'blue'}>{r.status}</Badge></td>
              <td className="p-3"><div className="flex justify-end gap-1.5">{r.status !== 'applied' && <button className={btn2Cls + ' !h-8 !px-3 text-xs'} disabled={pending} onClick={() => doMatch(r.id)}><Wand2 className="h-3.5 w-3.5" />Match</button>}{r.status === 'unapplied' && <button aria-label="Delete payment" className="rounded-md border border-ink/10 p-1.5 hover:bg-red-50" disabled={pending} onClick={() => confirm('Delete this payment?') && start(async () => { const x = await deletePayment(r.id); if (!x.ok) setMsg({ error: x.error }); else router.refresh(); })}><Trash2 className="h-4 w-4 text-red-600" /></button>}</div></td></tr>))}
              {!rows.length && <tr><td colSpan={6} className="p-10 text-center text-muted">No payments yet. Record one or upload a remittance.</td></tr>}</tbody></table></div>
        </Card>
      </div>
    </div>
  );
}
