'use client';
import { useMemo, useRef, useState, useTransition } from 'react';
import Papa from 'papaparse';
import { useRouter } from 'next/navigation';
import { Upload, Download, Plus, Trash2, Check, AlertTriangle, Search } from 'lucide-react';
import { importInvoices, createInvoice, setInvoiceStatus, deleteInvoice, type ImportRow } from '@/app/app/actions';
import { Badge, Card, Msg, ActionForm, btnCls, btn2Cls, inputCls } from './ui';
import { daysPastDue, money, today } from '@/lib/ar';

export interface Row { id: string; number: string; customer: string; amount: number; balance: number; issue_date: string; due_date: string; status: string; promise_date: string | null }
const TEMPLATE = 'invoice_number,customer,customer_email,amount,issue_date,due_date,payment_terms,status,paid_date\nINV-1001,Example Co,ap@example.com,12500.00,2026-11-01,2026-12-01,30,open,\n';

const download = (name: string, text: string) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' })); a.download = name; a.click(); URL.revokeObjectURL(a.href); };
const tone = (s: string) => (s === 'paid' ? 'green' : s === 'disputed' ? 'red' : s === 'partial' ? 'amber' : 'blue') as 'green' | 'red' | 'amber' | 'blue';

export function InvoicesClient({ rows, showAdd }: { rows: Row[]; showAdd: boolean }) {
  const router = useRouter(); const fileRef = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState(''); const [status, setStatus] = useState('all'); const [adding, setAdding] = useState(showAdd);
  const [msg, setMsg] = useState<{ error?: string; ok?: string; skipped?: { row: number; reason: string }[] }>({});
  const [pending, start] = useTransition(); const t = today();

  const shown = useMemo(() => rows.filter((r) => (status === 'all' || r.status === status) && (!q || `${r.number} ${r.customer}`.toLowerCase().includes(q.toLowerCase()))), [rows, q, status]);

  function onFile(f: File | undefined) {
    if (!f) return; setMsg({});
    Papa.parse<Record<string, string>>(f, { header: true, skipEmptyLines: true, transformHeader: (h) => h.trim().toLowerCase().replace(/\s+/g, '_'), complete: (res) => {
      if (!res.data.length) { setMsg({ error: 'The file has no data rows.' }); return; }
      const need = ['invoice_number', 'customer', 'amount', 'issue_date', 'due_date']; const missing = need.filter((n) => !res.meta.fields?.includes(n));
      if (missing.length) { setMsg({ error: `Missing required column(s): ${missing.join(', ')}. Download the template for the expected format.` }); return; }
      start(async () => { const r = await importInvoices(res.data as unknown as ImportRow[]); if (r.ok) { setMsg({ ok: `Imported ${r.imported} invoice${r.imported === 1 ? '' : 's'}${r.skipped.length ? `; ${r.skipped.length} row(s) skipped` : ''}.`, skipped: r.skipped }); router.refresh(); } else setMsg({ error: r.error }); });
    }, error: () => setMsg({ error: 'Could not read that file.' }) });
    if (fileRef.current) fileRef.current.value = '';
  }
  const run = (fn: () => Promise<{ ok: boolean; error?: string }>) => start(async () => { const r = await fn(); if (!r.ok) setMsg({ error: r.error }); else router.refresh(); });

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[200px] flex-1 sm:max-w-xs"><Search className="absolute left-3 top-3 h-4 w-4 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search invoice or customer" className={inputCls + ' pl-9'} aria-label="Search invoices" /></div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={inputCls + ' w-auto'} aria-label="Filter status">{['all', 'open', 'partial', 'disputed', 'paid'].map((s) => <option key={s} value={s}>{s === 'all' ? 'All statuses' : s[0].toUpperCase() + s.slice(1)}</option>)}</select>
        <div className="ml-auto flex flex-wrap gap-2">
          <button className={btn2Cls} onClick={() => download('flowforecast-template.csv', TEMPLATE)}><Download className="h-4 w-4" />Template</button>
          <button className={btn2Cls} onClick={() => download('invoices.csv', Papa.unparse(rows.map(({ id: _id, ...r }) => r)))} disabled={!rows.length}><Download className="h-4 w-4" />Export</button>
          <button className={btn2Cls} onClick={() => setAdding((v) => !v)}><Plus className="h-4 w-4" />Add invoice</button>
          <button className={btnCls} onClick={() => fileRef.current?.click()} disabled={pending}><Upload className="h-4 w-4" />{pending ? 'Working…' : 'Import CSV'}</button>
          <input ref={fileRef} type="file" accept=".csv,text/csv" hidden onChange={(e) => onFile(e.target.files?.[0])} />
        </div>
      </div>
      <Msg error={msg.error} ok={msg.ok} />
      {msg.skipped && msg.skipped.length > 0 && <details className="mt-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-900"><summary className="flex cursor-pointer items-center gap-2"><AlertTriangle className="h-4 w-4" />{msg.skipped.length} rows skipped</summary><ul className="mt-2 list-disc pl-6">{msg.skipped.slice(0, 20).map((s) => <li key={s.row}>Row {s.row}: {s.reason}</li>)}</ul></details>}
      {adding && (
        <Card title="Add an invoice" className="mb-4"><ActionForm action={async (p, fd) => { const r = await createInvoice(p, fd); if (r.ok) router.refresh(); return r; }} success="Invoice added." className="grid gap-3 sm:grid-cols-3">
          <input name="invoice_number" required placeholder="Invoice number" className={inputCls} /><input name="customer" required placeholder="Customer name" className={inputCls} /><input name="customer_email" type="email" placeholder="Customer email (optional)" className={inputCls} />
          <input name="amount" type="number" step="0.01" min="0.01" required placeholder="Amount" className={inputCls} /><label className="text-xs text-muted">Issue date<input name="issue_date" type="date" required defaultValue={t} className={inputCls} /></label><label className="text-xs text-muted">Due date<input name="due_date" type="date" required className={inputCls} /></label>
        </ActionForm></Card>
      )}
      <Card className="!p-0">
        <div className="overflow-x-auto"><table className="w-full min-w-[820px] text-left text-[14px]">
          <thead className="border-b border-ink/10 text-[11px] uppercase tracking-wider text-muted"><tr><th className="p-3">Invoice</th><th className="p-3">Customer</th><th className="p-3 text-right">Amount</th><th className="p-3 text-right">Balance</th><th className="p-3">Due</th><th className="p-3">Status</th><th className="p-3 text-right">Actions</th></tr></thead>
          <tbody>
            {shown.map((r) => { const late = r.status !== 'paid' ? daysPastDue({ due_date: r.due_date } as never, t) : 0; return (
              <tr key={r.id} className="border-t border-ink/5 hover:bg-mist/60">
                <td className="p-3 font-medium">{r.number}</td><td className="p-3">{r.customer}</td><td className="p-3 text-right">{money(r.amount)}</td><td className="p-3 text-right font-medium">{money(r.balance)}</td>
                <td className="p-3">{r.due_date}{late > 0 && <span className="ml-2 text-xs text-red-600">{late}d late</span>}</td>
                <td className="p-3"><Badge tone={tone(r.status)}>{r.status}</Badge>{r.promise_date && r.status !== 'paid' && <span className="ml-2 text-xs text-muted">promise {r.promise_date}</span>}</td>
                <td className="p-3"><div className="flex justify-end gap-1.5">
                  {r.status !== 'paid' && <button title="Mark paid" aria-label={`Mark ${r.number} paid`} disabled={pending} onClick={() => run(() => setInvoiceStatus(r.id, 'paid'))} className="rounded-md border border-ink/10 p-1.5 hover:bg-emerald-50"><Check className="h-4 w-4 text-emerald-600" /></button>}
                  {r.status !== 'disputed' && r.status !== 'paid' && <button title="Flag dispute" aria-label={`Flag ${r.number} disputed`} disabled={pending} onClick={() => run(() => setInvoiceStatus(r.id, 'disputed'))} className="rounded-md border border-ink/10 p-1.5 hover:bg-amber-50"><AlertTriangle className="h-4 w-4 text-amber-600" /></button>}
                  {(r.status === 'disputed' || r.status === 'paid') && <button className="rounded-md border border-ink/10 px-2 py-1 text-xs hover:bg-mist" disabled={pending} onClick={() => run(() => setInvoiceStatus(r.id, 'open'))}>Reopen</button>}
                  <button title="Delete" aria-label={`Delete ${r.number}`} disabled={pending} onClick={() => confirm(`Delete invoice ${r.number}?`) && run(() => deleteInvoice(r.id))} className="rounded-md border border-ink/10 p-1.5 hover:bg-red-50"><Trash2 className="h-4 w-4 text-red-600" /></button>
                </div></td>
              </tr>); })}
            {!shown.length && <tr><td colSpan={7} className="p-10 text-center text-muted">{rows.length ? 'No invoices match your filters.' : 'No invoices yet. Import a CSV or add one manually.'}</td></tr>}
          </tbody></table></div>
      </Card>
      <p className="mt-3 text-sm text-muted">{shown.length} of {rows.length} invoices. CSV columns: invoice_number, customer, amount, issue_date, due_date (required); customer_email, payment_terms, status, paid_date (optional).</p>
    </>
  );
}
