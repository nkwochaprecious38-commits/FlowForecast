'use client';
import clsx from 'clsx';
import { useActionState } from 'react';

export const inputCls = 'h-10 w-full rounded-lg border border-ink/15 bg-white px-3 text-[14px] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';
export const btnCls = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-[14px] font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50';
export const btn2Cls = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-ink/15 bg-white px-4 text-[14px] font-semibold text-ink transition hover:bg-mist disabled:opacity-50';

export function PageTitle({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (<div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="font-sans text-3xl font-bold tracking-tight">{title}</h1>{sub && <p className="mt-1 text-muted">{sub}</p>}</div>{children}</div>);
}
export function Card({ title, action, children, className }: { title?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (<section className={clsx('rounded-2xl border border-ink/10 bg-white', className)}>{title && <div className="flex items-center justify-between border-b border-ink/5 px-5 py-4"><h2 className="font-sans text-[15px] font-semibold">{title}</h2>{action}</div>}<div className="p-5">{children}</div></section>);
}
export function Kpi({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: 'warn' | 'good' }) {
  return (<div className="rounded-2xl border border-ink/10 bg-white p-5"><p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{label}</p><p className={clsx('mt-2 font-sans text-3xl font-bold', tone === 'warn' && 'text-amber-600', tone === 'good' && 'text-emerald-600')}>{value}</p>{sub && <p className="mt-1 text-[13px] text-muted">{sub}</p>}</div>);
}
export function Badge({ children, tone = 'gray' }: { children: React.ReactNode; tone?: 'gray' | 'red' | 'amber' | 'green' | 'blue' }) {
  const t = { gray: 'bg-mist text-muted', red: 'bg-red-50 text-red-700', amber: 'bg-amber-50 text-amber-700', green: 'bg-emerald-50 text-emerald-700', blue: 'bg-sky-50 text-sky-700' }[tone];
  return <span className={clsx('inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide', t)}>{children}</span>;
}
export function Empty({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (<div className="rounded-2xl border border-dashed border-ink/15 bg-white p-10 text-center"><h3 className="font-sans text-lg font-semibold">{title}</h3><p className="mx-auto mt-2 max-w-md text-muted">{body}</p><div className="mt-5 flex justify-center gap-3">{children}</div></div>);
}
export function Msg({ error, ok }: { error?: string; ok?: string }) {
  if (error) return <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>;
  if (ok) return <p role="status" className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{ok}</p>;
  return null;
}

type Res = { ok: true; n: number } | { ok: false; error: string } | null;
export function ActionForm({ action, children, success = 'Saved.', className, resetOnSuccess = true }: { action: (prev: unknown, fd: FormData) => Promise<{ ok: boolean; error?: string }>; children: React.ReactNode; success?: string; className?: string; resetOnSuccess?: boolean }) {
  const [state, run, pending] = useActionState(async (prev: Res, fd: FormData): Promise<Res> => { const r = await action(prev, fd); return r.ok ? { ok: true, n: Date.now() } : { ok: false, error: r.error ?? 'Failed' }; }, null);
  return (
    <form action={run} className={className} key={state?.ok && resetOnSuccess ? state.n : 'form'}>
      {children}
      <div className="mt-3 flex items-center gap-3"><button disabled={pending} className={btnCls}>{pending ? 'Working…' : 'Save'}</button>{state?.ok === false && <Msg error={state.error} />}{state?.ok && <Msg ok={success} />}</div>
    </form>
  );
}
