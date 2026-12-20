import type { SupabaseClient } from '@supabase/supabase-js';
import { PLANS, type PlanId } from './plans';
import type { Inv } from './ar';

export interface CustomerRow { id: string; name: string; email: string | null; payment_terms: number; notes: string | null }
export interface InvoiceRow extends Inv { user_id: string; promise_note: string | null; created_at: string }
export interface PaymentRow { id: string; customer_id: string | null; payer_name: string | null; amount: number; received_date: string; reference: string | null; method: string; status: 'unapplied' | 'partial' | 'applied'; remittance_path: string | null }
export interface ActivityRow { id: string; invoice_id: string | null; customer_id: string | null; kind: string; subject: string | null; body: string | null; meta: Record<string, unknown>; created_at: string }

/** True when the migration has not been run (PostgREST "table not found"). */
export const isMissingSchema = (e: { code?: string; message?: string } | null) =>
  !!e && (e.code === 'PGRST205' || e.code === '42P01' || /schema cache|does not exist/i.test(e.message ?? ''));

const num = <T extends Record<string, unknown>>(r: T, keys: string[]) => { for (const k of keys) if (k in r) (r as Record<string, unknown>)[k] = Number(r[k]); return r; };

export async function loadWorkspace(sb: SupabaseClient) {
  const [c, i, p] = await Promise.all([
    sb.from('ff_customers').select('*').order('name'),
    sb.from('ff_invoices').select('*').order('due_date'),
    sb.from('ff_payments').select('*').order('received_date', { ascending: false }),
  ]);
  const err = c.error ?? i.error ?? p.error;
  return {
    error: err,
    missing: isMissingSchema(err),
    customers: (c.data ?? []).map((r) => num(r, ['payment_terms'])) as CustomerRow[],
    invoices: (i.data ?? []).map((r) => num(r, ['amount', 'balance'])) as InvoiceRow[],
    payments: (p.data ?? []).map((r) => num(r, ['amount'])) as PaymentRow[],
  };
}

export async function getPlan(sb: SupabaseClient, userId: string) {
  const { data } = await sb.from('ff_subscriptions').select('*').eq('user_id', userId).maybeSingle();
  const notExpired = !data?.current_period_end || new Date(data.current_period_end).getTime() > Date.now();
  const active = data && ['active', 'trialing'].includes(data.status) && data.plan !== 'free' && notExpired;
  const id: PlanId = active ? (data!.plan as PlanId) : 'free';
  return { id, plan: PLANS[id], sub: data as null | { status: string; plan: string; current_period_end: string | null; updated_at: string } };
}

export async function creditsUsed(sb: SupabaseClient, userId: string) {
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { data } = await sb.from('ff_usage_events').select('credits').eq('user_id', userId).gte('created_at', start.toISOString());
  return (data ?? []).reduce((s, r) => s + (r.credits as number), 0);
}
