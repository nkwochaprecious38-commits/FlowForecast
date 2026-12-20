'use server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { loadWorkspace, getPlan, creditsUsed, type InvoiceRow, type CustomerRow } from '@/lib/data';
import { AiError, assertCredits, recordUsage, draftFollowUp, extractPromise, readRemittance, askAssistant } from '@/lib/ai';
import { agingBuckets, dso, daysPastDue, forecast13, isOpen, money, riskScore, suggestMatch, today, type Suggestion } from '@/lib/ar';

type R<T = object> = ({ ok: true } & T) | { ok: false; error: string };
const fail = (error: string): { ok: false; error: string } => ({ ok: false, error });

async function auth() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) throw new Error('Not signed in');
  return { sb, user };
}
const msg = (e: unknown) => (e instanceof AiError ? e.message : e instanceof z.ZodError ? e.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') : e instanceof Error ? e.message : 'Something went wrong');
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Dates must be YYYY-MM-DD');

// ───────────────── invoices & customers ─────────────────
const RowZ = z.object({
  invoice_number: z.string().trim().min(1).max(60), customer: z.string().trim().min(1).max(120),
  amount: z.coerce.number().positive(), issue_date: date, due_date: date,
  customer_email: z.string().trim().email().optional().or(z.literal('')).transform((v) => v || undefined),
  payment_terms: z.coerce.number().int().min(0).max(365).optional(),
  status: z.enum(['open', 'partial', 'paid', 'disputed']).optional(), paid_date: date.optional().or(z.literal('')).transform((v) => v || undefined),
  balance: z.coerce.number().min(0).optional(),
});
export type ImportRow = z.input<typeof RowZ>;

async function ensureCustomers(sb: Awaited<ReturnType<typeof createClient>>, userId: string, rows: { customer: string; customer_email?: string; payment_terms?: number }[]) {
  const names = [...new Map(rows.map((r) => [r.customer.toLowerCase(), r])).values()];
  const { error } = await sb.from('ff_customers').upsert(names.map((r) => ({ user_id: userId, name: r.customer, email: r.customer_email ?? null, payment_terms: r.payment_terms ?? 30 })), { onConflict: 'user_id,name', ignoreDuplicates: true });
  if (error) throw new Error(error.message);
  const { data } = await sb.from('ff_customers').select('id,name');
  return new Map((data ?? []).map((c) => [c.name.toLowerCase(), c.id as string]));
}

export async function importInvoices(rows: ImportRow[]): Promise<R<{ imported: number; skipped: { row: number; reason: string }[] }>> {
  try {
    const { sb, user } = await auth();
    if (!Array.isArray(rows) || rows.length === 0) return fail('The file has no rows.');
    if (rows.length > 5000) return fail('Please import at most 5,000 rows at a time.');
    const good: z.output<typeof RowZ>[] = []; const skipped: { row: number; reason: string }[] = [];
    rows.forEach((r, i) => { const p = RowZ.safeParse(r); if (p.success) good.push(p.data); else skipped.push({ row: i + 2, reason: p.error.issues.map((x) => `${x.path.join('.')} ${x.message}`).join('; ') }); });
    if (!good.length) return { ok: false, error: `No valid rows. First problem (row ${skipped[0]?.row}): ${skipped[0]?.reason}` };

    const { plan } = await getPlan(sb, user.id);
    const { count } = await sb.from('ff_invoices').select('id', { count: 'exact', head: true }).neq('status', 'paid');
    const { data: existing } = await sb.from('ff_invoices').select('number').in('number', good.map((g) => g.invoice_number));
    const existingSet = new Set((existing ?? []).map((e) => e.number));
    const newOpen = good.filter((g) => !existingSet.has(g.invoice_number) && g.status !== 'paid').length;
    if ((count ?? 0) + newOpen > plan.invoiceLimit) return fail(`This import would exceed the ${plan.invoiceLimit.toLocaleString()} open-invoice limit on the ${plan.name} plan. Upgrade on the Billing page.`);

    const cmap = await ensureCustomers(sb, user.id, good);
    const payload = good.map((g) => {
      const status = g.status ?? 'open';
      const balance = status === 'paid' ? 0 : g.balance ?? g.amount;
      return { user_id: user.id, customer_id: cmap.get(g.customer.toLowerCase())!, number: g.invoice_number, amount: g.amount, balance: Math.min(balance, g.amount), issue_date: g.issue_date, due_date: g.due_date, status: status === 'open' && balance < g.amount && balance > 0 ? 'partial' : status, paid_date: status === 'paid' ? g.paid_date ?? g.due_date : null };
    });
    for (let i = 0; i < payload.length; i += 500) {
      const { error } = await sb.from('ff_invoices').upsert(payload.slice(i, i + 500), { onConflict: 'user_id,number' });
      if (error) return fail(error.message);
    }
    revalidatePath('/app', 'layout');
    return { ok: true, imported: payload.length, skipped };
  } catch (e) { return fail(msg(e)); }
}

export async function createInvoice(_: unknown, fd: FormData): Promise<R> {
  try {
    const raw = Object.fromEntries(fd) as Record<string, string>;
    const r = RowZ.parse({ invoice_number: raw.invoice_number, customer: raw.customer, amount: raw.amount, issue_date: raw.issue_date, due_date: raw.due_date, customer_email: raw.customer_email, payment_terms: raw.payment_terms || undefined });
    return await importInvoices([r]).then((x) => (x.ok ? { ok: true } : x));
  } catch (e) { return fail(msg(e)); }
}

export async function setInvoiceStatus(id: string, status: 'open' | 'disputed' | 'paid'): Promise<R> {
  try {
    const { sb } = await auth();
    const patch = status === 'paid' ? { status, balance: 0, paid_date: today() } : { status, paid_date: null };
    if (status !== 'paid') { const { data } = await sb.from('ff_invoices').select('amount,balance').eq('id', id).single(); if (data && Number(data.balance) === 0) Object.assign(patch, { balance: data.amount }); }
    const { error } = await sb.from('ff_invoices').update(patch).eq('id', id);
    if (error) return fail(error.message);
    await sb.from('ff_collection_activities').insert({ invoice_id: id, kind: status === 'disputed' ? 'dispute' : 'note', body: `Status set to ${status}` });
    revalidatePath('/app', 'layout'); return { ok: true };
  } catch (e) { return fail(msg(e)); }
}
export async function deleteInvoice(id: string): Promise<R> {
  try { const { sb } = await auth(); const { error } = await sb.from('ff_invoices').delete().eq('id', id); if (error) return fail(error.message); revalidatePath('/app', 'layout'); return { ok: true }; } catch (e) { return fail(msg(e)); }
}
export async function saveCustomer(_: unknown, fd: FormData): Promise<R> {
  try {
    const { sb, user } = await auth();
    const v = z.object({ id: z.string().uuid().optional().or(z.literal('')), name: z.string().trim().min(1).max(120), email: z.string().trim().email().optional().or(z.literal('')), payment_terms: z.coerce.number().int().min(0).max(365), notes: z.string().max(1000).optional() }).parse(Object.fromEntries(fd));
    const row = { name: v.name, email: v.email || null, payment_terms: v.payment_terms, notes: v.notes || null };
    const { error } = v.id ? await sb.from('ff_customers').update(row).eq('id', v.id) : await sb.from('ff_customers').insert({ ...row, user_id: user.id });
    if (error) return fail(error.code === '23505' ? 'A customer with that name already exists.' : error.message);
    revalidatePath('/app', 'layout'); return { ok: true };
  } catch (e) { return fail(msg(e)); }
}
export async function deleteCustomer(id: string): Promise<R> {
  try { const { sb } = await auth(); const { error } = await sb.from('ff_customers').delete().eq('id', id); if (error) return fail(error.message); revalidatePath('/app', 'layout'); return { ok: true }; } catch (e) { return fail(msg(e)); }
}

// ───────────────── collections (AI) ─────────────────
async function invoiceContext(sb: Awaited<ReturnType<typeof createClient>>, id: string) {
  const { data: inv, error } = await sb.from('ff_invoices').select('*, ff_customers(name,email)').eq('id', id).single();
  if (error || !inv) throw new Error('Invoice not found');
  const { count } = await sb.from('ff_collection_activities').select('id', { count: 'exact', head: true }).eq('invoice_id', id).eq('kind', 'email_sent');
  return { inv: inv as InvoiceRow & { ff_customers: { name: string; email: string | null } }, touches: count ?? 0 };
}

export async function generateDraft(invoiceId: string, tone: 'friendly' | 'firm' | 'final'): Promise<R<{ subject: string; body: string; to: string | null }>> {
  try {
    const { sb, user } = await auth();
    z.string().uuid().parse(invoiceId); z.enum(['friendly', 'firm', 'final']).parse(tone);
    await assertCredits(sb, user.id);
    const { inv, touches } = await invoiceContext(sb, invoiceId);
    const { data: prof } = await sb.from('ff_profiles').select('company').eq('id', user.id).maybeSingle();
    const d = await draftFollowUp({ tone, company: prof?.company || 'our company', customer: inv.ff_customers.name, number: inv.number, amount: Number(inv.amount), balance: Number(inv.balance), dueDate: inv.due_date, daysPastDue: daysPastDue(inv as never), priorTouches: touches, promiseDate: inv.promise_date });
    await recordUsage(sb, user.id, 'draft_email', { invoice_id: invoiceId, tone });
    await sb.from('ff_collection_activities').insert({ invoice_id: invoiceId, customer_id: inv.customer_id, kind: 'email_draft', subject: d.subject, body: d.body, meta: { tone } });
    revalidatePath('/app', 'layout');
    return { ok: true, ...d, to: inv.ff_customers.email };
  } catch (e) { return fail(msg(e)); }
}

export async function markEmailSent(invoiceId: string, subject: string, body: string): Promise<R> {
  try { const { sb } = await auth(); const { data: inv } = await sb.from('ff_invoices').select('customer_id').eq('id', invoiceId).single(); await sb.from('ff_collection_activities').insert({ invoice_id: invoiceId, customer_id: inv?.customer_id, kind: 'email_sent', subject: subject.slice(0, 200), body: body.slice(0, 4000) }); revalidatePath('/app', 'layout'); return { ok: true }; } catch (e) { return fail(msg(e)); }
}

export async function bulkDraft(ids: string[], tone: 'friendly' | 'firm' | 'final'): Promise<R<{ drafted: number; failed: number; note?: string }>> {
  try {
    const { sb } = await auth(); const list = z.array(z.string().uuid()).max(10).parse(ids);
    let drafted = 0, failed = 0, note: string | undefined;
    for (const id of list) { const r = await generateDraft(id, tone); if (r.ok) drafted++; else { failed++; note = r.error; if (/credits|configured/.test(r.error)) break; } }
    void sb; return { ok: true, drafted, failed, note };
  } catch (e) { return fail(msg(e)); }
}

export async function analyseReply(invoiceId: string, reply: string): Promise<R<{ intent: string; promise_date: string | null; confidence: number; summary: string; evidence: string }>> {
  try {
    const { sb, user } = await auth();
    z.string().uuid().parse(invoiceId); const text = z.string().trim().min(5, 'Paste the customer\'s reply first.').max(6000).parse(reply);
    await assertCredits(sb, user.id);
    const r = await extractPromise(text, today());
    await recordUsage(sb, user.id, 'extract_promise', { invoice_id: invoiceId });
    return { ok: true, ...r };
  } catch (e) { return fail(msg(e)); }
}

export async function acceptOutcome(invoiceId: string, outcome: { intent: string; promise_date: string | null; summary: string; confidence: number }): Promise<R> {
  try {
    const { sb } = await auth(); z.string().uuid().parse(invoiceId);
    const { data: inv } = await sb.from('ff_invoices').select('customer_id').eq('id', invoiceId).single();
    if (outcome.intent === 'promise' && outcome.promise_date) {
      const d = date.parse(outcome.promise_date);
      const { error } = await sb.from('ff_invoices').update({ promise_date: d, promise_note: outcome.summary.slice(0, 400) }).eq('id', invoiceId); if (error) return fail(error.message);
      await sb.from('ff_collection_activities').insert({ invoice_id: invoiceId, customer_id: inv?.customer_id, kind: 'promise', subject: `Promise to pay ${d}`, body: outcome.summary, meta: { confidence: outcome.confidence } });
    } else if (outcome.intent === 'dispute') {
      await sb.from('ff_invoices').update({ status: 'disputed' }).eq('id', invoiceId);
      await sb.from('ff_collection_activities').insert({ invoice_id: invoiceId, customer_id: inv?.customer_id, kind: 'dispute', subject: 'Dispute flagged', body: outcome.summary });
    } else {
      await sb.from('ff_collection_activities').insert({ invoice_id: invoiceId, customer_id: inv?.customer_id, kind: 'note', subject: `Reply: ${outcome.intent}`, body: outcome.summary });
    }
    revalidatePath('/app', 'layout'); return { ok: true };
  } catch (e) { return fail(msg(e)); }
}

export async function addNote(invoiceId: string, note: string): Promise<R> {
  try { const { sb } = await auth(); const t = z.string().trim().min(1).max(1000).parse(note); const { data: inv } = await sb.from('ff_invoices').select('customer_id').eq('id', invoiceId).single(); await sb.from('ff_collection_activities').insert({ invoice_id: invoiceId, customer_id: inv?.customer_id, kind: 'note', body: t }); revalidatePath('/app', 'layout'); return { ok: true }; } catch (e) { return fail(msg(e)); }
}

export async function loadActivities(invoiceId: string) {
  const { sb } = await auth();
  const { data } = await sb.from('ff_collection_activities').select('id,kind,subject,body,created_at').eq('invoice_id', invoiceId).order('created_at', { ascending: false }).limit(30);
  return data ?? [];
}

// ───────────────── cash application ─────────────────
const ALLOWED = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp', 'text/plain', 'text/csv'];
export async function uploadRemittance(fd: FormData): Promise<R<{ path: string; extracted: { payer_name: string | null; amount: number | null; payment_date: string | null; reference: string | null; invoice_numbers: string[] } | null; aiNote?: string }>> {
  try {
    const { sb, user } = await auth();
    const file = fd.get('file'); if (!(file instanceof File) || file.size === 0) return fail('Choose a file to upload.');
    if (file.size > 6 * 1024 * 1024) return fail('Files must be 6 MB or smaller.');
    if (!ALLOWED.includes(file.type)) return fail('Upload a PDF, PNG, JPG, WebP or text file.');
    const safe = file.name.replace(/[^\w.\-]+/g, '_').slice(-80);
    const path = `${user.id}/${Date.now()}-${safe}`;
    const buf = Buffer.from(await file.arrayBuffer());
    const up = await sb.storage.from('ff-remittances').upload(path, buf, { contentType: file.type, upsert: false });
    if (up.error) return fail(`Upload failed: ${up.error.message}`);
    let extracted = null as null | Awaited<ReturnType<typeof readRemittance>>; let aiNote: string | undefined;
    const plan = await getPlan(sb, user.id);
    if (!(plan.id === 'growth' || plan.id === 'scale')) aiNote = 'File stored. AI remittance reading is included on the Growth and Scale plans; enter the details manually.';
    else try { await assertCredits(sb, user.id); extracted = await readRemittance({ mimeType: file.type, base64: buf.toString('base64') }); await recordUsage(sb, user.id, 'read_remittance', { path }); } catch (e) { aiNote = msg(e) + ' File stored; enter the details manually.'; }
    return { ok: true, path, extracted, aiNote };
  } catch (e) { return fail(msg(e)); }
}

const PayZ = z.object({ payer_name: z.string().trim().max(120).optional(), customer_id: z.string().uuid().optional().or(z.literal('')), amount: z.coerce.number().positive(), received_date: date, reference: z.string().trim().max(200).optional(), method: z.enum(['wire', 'ach', 'check', 'card', 'other']).default('wire'), remittance_path: z.string().optional() });
export async function recordPayment(_: unknown, fd: FormData): Promise<R<{ id: string }>> {
  try {
    const { sb, user } = await auth();
    const v = PayZ.parse(Object.fromEntries(fd));
    if (v.remittance_path && !v.remittance_path.startsWith(`${user.id}/`)) return fail('Invalid file reference.');
    const { data, error } = await sb.from('ff_payments').insert({ user_id: user.id, payer_name: v.payer_name || null, customer_id: v.customer_id || null, amount: v.amount, received_date: v.received_date, reference: v.reference || null, method: v.method, remittance_path: v.remittance_path || null }).select('id').single();
    if (error) return fail(error.message);
    revalidatePath('/app', 'layout'); return { ok: true, id: data.id };
  } catch (e) { return fail(msg(e)); }
}

export async function suggestForPayment(paymentId: string): Promise<R<{ suggestion: Suggestion | null; invoices: Record<string, { number: string; balance: number; customer: string }>; remaining: number }>> {
  try {
    const { sb } = await auth(); z.string().uuid().parse(paymentId);
    const { data: p } = await sb.from('ff_payments').select('*').eq('id', paymentId).single(); if (!p) return fail('Payment not found');
    const { data: apps } = await sb.from('ff_payment_applications').select('amount').eq('payment_id', paymentId);
    const applied = (apps ?? []).reduce((s, a) => s + Number(a.amount), 0); const remaining = Math.round((Number(p.amount) - applied) * 100) / 100;
    const ws = await loadWorkspace(sb);
    const nums = ((p.reference as string | null) ?? '').match(/[A-Za-z]{1,6}[-_ ]?\d{2,}/g) ?? [];
    let customerId = p.customer_id as string | null;
    if (!customerId && p.payer_name) customerId = ws.customers.find((c) => c.name.toLowerCase() === String(p.payer_name).toLowerCase())?.id ?? null;
    const suggestion = suggestMatch({ amount: remaining, reference: p.reference, customer_id: customerId, invoice_numbers: nums }, ws.invoices);
    const cmap = new Map(ws.customers.map((c) => [c.id, c.name]));
    const invoices = Object.fromEntries(ws.invoices.map((i) => [i.id, { number: i.number, balance: i.balance, customer: cmap.get(i.customer_id) ?? '' }]));
    return { ok: true, suggestion, invoices, remaining };
  } catch (e) { return fail(msg(e)); }
}

export async function applyPayment(paymentId: string, allocations: { invoice_id: string; amount: number }[]): Promise<R<{ status: string }>> {
  try {
    const { sb, user } = await auth();
    z.string().uuid().parse(paymentId);
    const allocs = z.array(z.object({ invoice_id: z.string().uuid(), amount: z.number().positive() })).min(1).max(100).parse(allocations);
    const { data: p } = await sb.from('ff_payments').select('amount').eq('id', paymentId).single(); if (!p) return fail('Payment not found');
    const { data: prior } = await sb.from('ff_payment_applications').select('amount').eq('payment_id', paymentId);
    const already = (prior ?? []).reduce((s, a) => s + Math.round(Number(a.amount) * 100), 0);
    const total = allocs.reduce((s, a) => s + Math.round(a.amount * 100), 0);
    if (already + total > Math.round(Number(p.amount) * 100)) return fail('Allocations exceed the payment amount.');
    const { data: invs } = await sb.from('ff_invoices').select('id,balance,amount').in('id', allocs.map((a) => a.invoice_id));
    const bal = new Map((invs ?? []).map((i) => [i.id as string, Math.round(Number(i.balance) * 100)]));
    for (const a of allocs) { const b = bal.get(a.invoice_id); if (b == null) return fail('An invoice was not found.'); if (Math.round(a.amount * 100) > b) return fail('An allocation exceeds an invoice balance.'); }
    const ins = await sb.from('ff_payment_applications').insert(allocs.map((a) => ({ user_id: user.id, payment_id: paymentId, invoice_id: a.invoice_id, amount: a.amount })));
    if (ins.error) return fail(ins.error.message);
    for (const a of allocs) {
      const nb = (bal.get(a.invoice_id)! - Math.round(a.amount * 100)) / 100;
      await sb.from('ff_invoices').update(nb <= 0 ? { balance: 0, status: 'paid', paid_date: today() } : { balance: nb, status: 'partial' }).eq('id', a.invoice_id);
    }
    const status = already + total >= Math.round(Number(p.amount) * 100) ? 'applied' : 'partial';
    await sb.from('ff_payments').update({ status }).eq('id', paymentId);
    revalidatePath('/app', 'layout'); return { ok: true, status };
  } catch (e) { return fail(msg(e)); }
}
export async function deletePayment(id: string): Promise<R> {
  try { const { sb } = await auth(); const { data: apps } = await sb.from('ff_payment_applications').select('id').eq('payment_id', id).limit(1); if (apps?.length) return fail('This payment has been applied to invoices and cannot be deleted.'); const { error } = await sb.from('ff_payments').delete().eq('id', id); if (error) return fail(error.message); revalidatePath('/app', 'layout'); return { ok: true }; } catch (e) { return fail(msg(e)); }
}

// ───────────────── assistant ─────────────────
export async function chat(question: string, history: { role: 'user' | 'assistant'; text: string }[]): Promise<R<{ answer: string }>> {
  try {
    const { sb, user } = await auth();
    const q = z.string().trim().min(2).max(1000).parse(question);
    await assertCredits(sb, user.id);
    const ws = await loadWorkspace(sb); const t = today();
    const open = ws.invoices.filter(isOpen); const cname = new Map(ws.customers.map((c) => [c.id, c.name]));
    const byCust = new Map<string, number>(); for (const i of open) byCust.set(i.customer_id, (byCust.get(i.customer_id) ?? 0) + i.balance);
    const f = forecast13(ws.invoices, t);
    const ctx = [
      `Today: ${t}`, `Open invoices: ${open.length}; open AR: ${money(open.reduce((s, i) => s + i.balance, 0))}; DSO (90d count-back): ${dso(ws.invoices)} days`,
      `Aging: ${agingBuckets(ws.invoices, t).map((b) => `${b.label}: ${money(b.amount)} (${b.count})`).join('; ')}`,
      `Top customers by open balance: ${[...byCust.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([id, v]) => `${cname.get(id)} ${money(v)}`).join('; ') || 'none'}`,
      `Top risky invoices: ${open.map((i) => ({ i, s: riskScore(i, t) })).sort((a, b) => b.s - a.s).slice(0, 10).map(({ i, s }) => `${i.number} (${cname.get(i.customer_id)}) ${money(i.balance)}, ${daysPastDue(i, t)}d past due, risk ${s}${i.promise_date ? `, promise ${i.promise_date}` : ''}${i.status === 'disputed' ? ', DISPUTED' : ''}`).join(' | ') || 'none'}`,
      `13-week forecast by week starting: ${f.weeks.map((w) => `${w.week}: ${money(w.forecast)}`).join('; ')}; beyond horizon: ${money(f.beyond)}`,
      `Unapplied payments: ${ws.payments.filter((p) => p.status !== 'applied').length}`,
    ].join('\n');
    const answer = await askAssistant(q, ctx, history);
    await recordUsage(sb, user.id, 'assistant_question');
    revalidatePath('/app/billing');
    return { ok: true, answer };
  } catch (e) { return fail(msg(e)); }
}

// ───────────────── settings ─────────────────
export async function saveProfile(_: unknown, fd: FormData): Promise<R> {
  try {
    const { sb, user } = await auth();
    const v = z.object({ full_name: z.string().trim().max(120), company: z.string().trim().max(120) }).parse(Object.fromEntries(fd));
    const { error } = await sb.from('ff_profiles').upsert({ id: user.id, ...v }); if (error) return fail(error.message);
    revalidatePath('/app', 'layout'); return { ok: true };
  } catch (e) { return fail(msg(e)); }
}
export async function changePassword(_: unknown, fd: FormData): Promise<R> {
  try {
    const { sb } = await auth(); const pw = z.string().min(8, 'Use at least 8 characters').parse(fd.get('password'));
    const { error } = await sb.auth.updateUser({ password: pw }); if (error) return fail(error.message); return { ok: true };
  } catch (e) { return fail(msg(e)); }
}
export async function usageSummary() { const { sb, user } = await auth(); const [p, used] = await Promise.all([getPlan(sb, user.id), creditsUsed(sb, user.id)]); return { plan: p.plan, used }; }
export type { CustomerRow };
