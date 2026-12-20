// Deterministic receivables logic (no AI): aging, DSO, matching, forecasting.
export interface Inv {
  id: string; customer_id: string; number: string; amount: number; balance: number;
  issue_date: string; due_date: string; paid_date: string | null;
  status: 'open' | 'partial' | 'paid' | 'disputed'; promise_date: string | null;
}

const DAY = 86_400_000;
export const toDate = (s: string) => new Date(s + 'T00:00:00Z');
export const iso = (d: Date) => d.toISOString().slice(0, 10);
export const today = () => iso(new Date());
export const daysBetween = (a: string, b: string) => Math.round((toDate(b).getTime() - toDate(a).getTime()) / DAY);
export const addDays = (s: string, n: number) => iso(new Date(toDate(s).getTime() + n * DAY));
const USD = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
/** Deterministic across Node and browsers (Intl compact notation differs between ICU builds). */
export const money = (n: number, compact = false) => {
  if (!compact) return USD.format(n);
  const a = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  const fmt = (v: number, unit: string) => sign + '$' + String(Math.round(v * 10) / 10) + unit;
  if (a >= 1e9) return fmt(a / 1e9, 'B');
  if (a >= 1e6) return fmt(a / 1e6, 'M');
  if (a >= 1e3) return fmt(a / 1e3, 'K');
  return sign + '$' + String(Math.round(a));
};

export const isOpen = (i: Inv) => i.status !== 'paid' && i.balance > 0;
export const daysPastDue = (i: Inv, asOf = today()) => Math.max(0, daysBetween(i.due_date, asOf));

export const BUCKETS = ['Current', '1–30', '31–60', '61–90', '90+'] as const;
export function agingBuckets(invs: Inv[], asOf = today()) {
  const out = BUCKETS.map((label) => ({ label, amount: 0, count: 0 }));
  for (const i of invs.filter(isOpen)) {
    const d = daysBetween(i.due_date, asOf);
    const k = d <= 0 ? 0 : d <= 30 ? 1 : d <= 60 ? 2 : d <= 90 ? 3 : 4;
    out[k].amount += i.balance; out[k].count += 1;
  }
  return out;
}

/** Count-back DSO over a window: (open AR / credit sales in window) * window days. */
export function dso(invs: Inv[], windowDays = 90, asOf = today()) {
  const start = addDays(asOf, -windowDays);
  const sales = invs.filter((i) => i.issue_date >= start && i.issue_date <= asOf).reduce((s, i) => s + i.amount, 0);
  const ar = invs.filter(isOpen).reduce((s, i) => s + i.balance, 0);
  return sales > 0 ? Math.round((ar / sales) * windowDays) : 0;
}

/** Collections risk 0–100 from lateness, size and promise status. */
export function riskScore(i: Inv, asOf = today()) {
  const late = daysPastDue(i, asOf);
  let s = Math.min(60, late * 1.2);
  s += Math.min(25, Math.log10(Math.max(1, i.balance)) * 5);
  if (i.status === 'disputed') s += 15;
  if (i.promise_date && i.promise_date >= asOf) s -= 25;
  return Math.max(0, Math.min(100, Math.round(s)));
}
export const riskLabel = (s: number) => (s >= 65 ? 'RISK' : s >= 35 ? 'WATCH' : 'GOOD');

// ───────── Cash application matching ─────────
export interface PaymentIn { amount: number; reference?: string | null; customer_id?: string | null; invoice_numbers?: string[] }
export interface Suggestion { invoiceIds: string[]; allocations: { invoice_id: string; amount: number }[]; confidence: number; reasons: string[]; short: number }
const cents = (n: number) => Math.round(n * 100);

export function suggestMatch(p: PaymentIn, invoices: Inv[]): Suggestion | null {
  const pool = invoices.filter((i) => isOpen(i) && i.status !== 'disputed');
  const ref = (p.reference ?? '').toLowerCase();
  const named = new Set((p.invoice_numbers ?? []).map((n) => n.toLowerCase()));
  const refHits = pool.filter((i) => named.has(i.number.toLowerCase()) || (ref && ref.includes(i.number.toLowerCase())));
  const scoped = p.customer_id ? pool.filter((i) => i.customer_id === p.customer_id) : pool;
  const total = cents(p.amount);

  const build = (set: Inv[], reasons: string[], confidence: number): Suggestion => {
    let left = total; const allocations: { invoice_id: string; amount: number }[] = [];
    for (const i of [...set].sort((a, b) => a.due_date.localeCompare(b.due_date))) {
      if (left <= 0) break;
      const take = Math.min(left, cents(i.balance)); allocations.push({ invoice_id: i.id, amount: take / 100 }); left -= take;
    }
    return { invoiceIds: allocations.map((a) => a.invoice_id), allocations, confidence, reasons, short: Math.max(0, set.reduce((s, i) => s + cents(i.balance), 0) - total) / 100 };
  };

  // 1) remittance references name invoices and the total ties out
  if (refHits.length) {
    const sum = refHits.reduce((s, i) => s + cents(i.balance), 0);
    return build(refHits, ['Invoice number found in remittance', ...(sum === total ? ['Amount ties to referenced invoices'] : [])], sum === total ? 0.98 : 0.8);
  }
  // 2) exact single-invoice amount match
  const exact = scoped.filter((i) => cents(i.balance) === total);
  if (exact.length === 1) return build(exact, ['Exact amount match', ...(p.customer_id ? ['Customer match'] : [])], p.customer_id ? 0.95 : 0.85);
  if (exact.length > 1) { const o = [...exact].sort((a, b) => a.due_date.localeCompare(b.due_date))[0]; return build([o], ['Amount matches several invoices; oldest selected'], 0.6); }
  // 3) subset-sum (≤ 8 candidates, oldest first) for combined payments
  const cand = [...scoped].sort((a, b) => a.due_date.localeCompare(b.due_date)).slice(0, 12);
  let found: Inv[] | null = null;
  const dfs = (idx: number, sum: number, pick: Inv[]) => {
    if (found || pick.length > 8) return;
    if (sum === total && pick.length) { found = [...pick]; return; }
    if (sum > total) return;
    for (let k = idx; k < cand.length; k++) { pick.push(cand[k]); dfs(k + 1, sum + cents(cand[k].balance), pick); pick.pop(); if (found) return; }
  };
  dfs(0, 0, []);
  if (found) return build(found, ['Combination of open invoices sums to the payment', ...(p.customer_id ? ['Customer match'] : [])], p.customer_id ? 0.9 : 0.7);
  // 4) partial: customer known, apply oldest-first
  if (p.customer_id && scoped.length) return build(scoped, ['Customer match; applied oldest-first', 'Amount does not tie exactly: review'], 0.45);
  return null;
}

// ───────── 13-week forecast ─────────
export interface Customer { id: string; name: string; payment_terms: number }
export interface ForecastWeek { week: string; label: string; forecast: number; invoices: number }

/** Average days-late per customer, learned from paid invoices; global average as fallback. */
export function paymentBehaviour(invs: Inv[]) {
  const per = new Map<string, number[]>(); const all: number[] = [];
  for (const i of invs) if (i.status === 'paid' && i.paid_date) { const late = daysBetween(i.due_date, i.paid_date); all.push(late); (per.get(i.customer_id) ?? per.set(i.customer_id, []).get(i.customer_id)!).push(late); }
  const avg = (a: number[]) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0);
  return { global: Math.round(avg(all)), byCustomer: (id: string) => (per.get(id)?.length ? Math.round(avg(per.get(id)!)) : null), samples: all.length };
}

export function predictPayDate(i: Inv, behaviour: ReturnType<typeof paymentBehaviour>, asOf = today()) {
  if (i.promise_date && i.promise_date >= asOf) return { date: i.promise_date, basis: 'promise' as const };
  const late = behaviour.byCustomer(i.customer_id) ?? behaviour.global;
  let d = addDays(i.due_date, Math.max(0, late));
  if (d < asOf) d = addDays(asOf, 7); // overdue and no signal: assume within a week
  return { date: d, basis: behaviour.byCustomer(i.customer_id) != null ? ('customer history' as const) : behaviour.samples ? ('portfolio average' as const) : ('due date' as const) };
}

export function forecast13(invs: Inv[], asOf = today(), weeks = 13): { weeks: ForecastWeek[]; beyond: number; total: number } {
  const b = paymentBehaviour(invs);
  const start = toDate(asOf); const dow = (start.getUTCDay() + 6) % 7; // Monday start
  const monday = iso(new Date(start.getTime() - dow * DAY));
  const out: ForecastWeek[] = Array.from({ length: weeks }, (_, k) => { const w = addDays(monday, k * 7); return { week: w, label: toDate(w).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }), forecast: 0, invoices: 0 }; });
  let beyond = 0;
  for (const i of invs.filter(isOpen)) {
    const { date } = predictPayDate(i, b, asOf); const k = Math.floor(daysBetween(monday, date) / 7);
    if (k >= 0 && k < weeks) { out[k].forecast += i.balance; out[k].invoices += 1; } else beyond += i.balance;
  }
  return { weeks: out, beyond, total: out.reduce((s, w) => s + w.forecast, 0) };
}

// ───────── ROI calculator (shared by marketing site) ─────────
export type Confidence = 'conservative' | 'average' | 'best';
const REDUCTION: Record<Confidence, number> = { conservative: 0.1, average: 0.2, best: 0.3 };
export function roi(revenue: number, currentDso: number, fte: number, costPerFte: number, level: Confidence) {
  const cut = REDUCTION[level];
  const newDso = Math.round(currentDso * (1 - cut));
  const daysSaved = currentDso - newDso;
  const workingCapital = (revenue / 365) * daysSaved;
  const productivity = fte * costPerFte * (level === 'conservative' ? 0.1 : level === 'average' ? 0.2 : 0.3);
  const costOfDelay = (revenue / 365) * currentDso * 0.08 / 12; // 8% cost of capital, per month
  return { newDso, workingCapital, productivity, total: workingCapital + productivity, costOfDelay };
}
