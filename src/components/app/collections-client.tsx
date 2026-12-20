'use client';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Copy, Send, Mail, MessageSquareQuote, Check } from 'lucide-react';
import { generateDraft, analyseReply, acceptOutcome, markEmailSent, addNote, loadActivities, bulkDraft } from '@/app/app/actions';
import { Badge, Card, Msg, btnCls, btn2Cls, inputCls } from './ui';
import { money } from '@/lib/ar';

export interface WItem { id: string; number: string; customer: string; email: string | null; balance: number; due: string; late: number; risk: number; status: string; promise: string | null }
type Tone = 'friendly' | 'firm' | 'final';
const STAGES: { id: string; label: string; min: number; max: number; tone: Tone; hint: string }[] = [
  { id: 'reminder', label: 'Reminder', min: 1, max: 14, tone: 'friendly', hint: '1–14 days past due' },
  { id: 'followup', label: 'Follow-up', min: 15, max: 29, tone: 'friendly', hint: '15–29 days' },
  { id: 'firm', label: 'Firm notice', min: 30, max: 59, tone: 'firm', hint: '30–59 days' },
  { id: 'final', label: 'Final notice', min: 60, max: 9999, tone: 'final', hint: '60+ days' },
];
const riskTone = (s: number) => (s >= 65 ? 'red' : s >= 35 ? 'amber' : 'green') as 'red' | 'amber' | 'green';

export function CollectionsClient({ items, today, aiReady }: { items: WItem[]; today: string; aiReady: boolean }) {
  const router = useRouter();
  const [tab, setTab] = useState<'worklist' | 'dunning'>('worklist');
  const [sel, setSel] = useState<string | null>(items[0]?.id ?? null);
  const [tone, setTone] = useState<Tone>('friendly');
  const [draft, setDraft] = useState<{ subject: string; body: string; to: string | null } | null>(null);
  const [reply, setReply] = useState(''); const [found, setFound] = useState<null | { intent: string; promise_date: string | null; confidence: number; summary: string; evidence: string }>(null);
  const [note, setNote] = useState(''); const [acts, setActs] = useState<{ id: string; kind: string; subject: string | null; body: string | null; created_at: string }[]>([]);
  const [msg, setMsg] = useState<{ error?: string; ok?: string }>({}); const [pending, start] = useTransition();
  const cur = items.find((i) => i.id === sel) ?? null;

  useEffect(() => { setDraft(null); setFound(null); setReply(''); setMsg({}); if (sel) loadActivities(sel).then(setActs).catch(() => setActs([])); else setActs([]); }, [sel]);

  const staged = useMemo(() => STAGES.map((s) => ({ ...s, list: items.filter((i) => i.late >= s.min && i.late <= s.max && i.status !== 'disputed' && !(i.promise && i.promise >= today)) })), [items, today]);
  const held = items.filter((i) => i.late > 0 && (i.status === 'disputed' || (i.promise && i.promise >= today))).length;

  const ai = <T extends object>(fn: () => Promise<({ ok: true } & T) | { ok: false; error: string }>, then: (r: T) => void, okMsg?: string) => { setMsg({}); start(async () => { const r = await fn(); if (!r.ok) setMsg({ error: r.error }); else { then(r as T); if (okMsg) setMsg({ ok: okMsg }); router.refresh(); loadActivities(sel!).then(setActs); } }); };

  return (
    <>
      {!aiReady && <div className="mb-4"><Msg error="AI is not configured on this server (GEMINI_API_KEY missing). The worklist and dunning board work; drafting and reply analysis are disabled until it is set." /></div>}
      <div className="mb-5 inline-flex rounded-lg bg-white p-1 ring-1 ring-ink/10">{(['worklist', 'dunning'] as const).map((t) => <button key={t} onClick={() => setTab(t)} className={`rounded-md px-4 py-2 text-sm font-semibold capitalize transition ${tab === t ? 'bg-brand text-white' : 'text-muted hover:text-ink'}`}>{t === 'worklist' ? 'Risk-ranked worklist' : 'Automated dunning'}</button>)}</div>

      {tab === 'dunning' ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {staged.map((s) => (
              <Card key={s.id} title={s.label} action={<Badge tone={s.id === 'final' ? 'red' : s.id === 'firm' ? 'amber' : 'blue'}>{s.list.length}</Badge>}>
                <p className="text-xs text-muted">{s.hint} · {s.tone} tone · {money(s.list.reduce((a, i) => a + i.balance, 0), true)}</p>
                <ul className="mt-3 max-h-56 space-y-2 overflow-auto text-[13px]">{s.list.slice(0, 30).map((i) => <li key={i.id} className="flex justify-between gap-2"><button className="text-left font-medium hover:text-brand" onClick={() => { setSel(i.id); setTone(s.tone); setTab('worklist'); }}>{i.number} · {i.customer}</button><span className="shrink-0 text-muted">{money(i.balance, true)}</span></li>)}{!s.list.length && <li className="text-muted">Nothing in this stage.</li>}</ul>
                <button disabled={pending || !s.list.length || !aiReady} className={btn2Cls + ' mt-4 w-full'} onClick={() => { setMsg({}); start(async () => { const r = await bulkDraft(s.list.slice(0, 10).map((i) => i.id), s.tone); if (!r.ok) setMsg({ error: r.error }); else setMsg(r.failed ? { error: `Drafted ${r.drafted}; ${r.failed} failed. ${r.note ?? ''}` } : { ok: `Drafted ${r.drafted} email${r.drafted === 1 ? '' : 's'} (max 10 per run). Open each invoice to review and send.` }); router.refresh(); }); }}><Sparkles className="h-4 w-4" />Draft next {Math.min(10, s.list.length)}</button>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">{held} overdue invoice{held === 1 ? ' is' : 's are'} held out of escalation because of a dispute or a promise-to-pay. Each draft uses one AI credit and requires your review before sending.</p>
          <div className="mt-3"><Msg error={msg.error} ok={msg.ok} /></div>
        </>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,420px)_1fr]">
          <Card title={`Worklist (${items.length})`} className="max-h-[78vh] overflow-hidden [&>div:last-child]:max-h-[68vh] [&>div:last-child]:overflow-auto">
            <ul className="-m-2 divide-y divide-ink/5">{items.map((i) => (
              <li key={i.id}><button onClick={() => setSel(i.id)} className={`flex w-full items-center justify-between gap-3 rounded-lg p-3 text-left transition ${sel === i.id ? 'bg-sky-50' : 'hover:bg-mist'}`}>
                <span className="min-w-0"><span className="block truncate font-medium">{i.number} · {i.customer}</span><span className="block text-xs text-muted">{money(i.balance)} · {i.late > 0 ? `${i.late}d past due` : `due ${i.due}`}{i.promise ? ` · promise ${i.promise}` : ''}</span></span>
                <Badge tone={i.status === 'disputed' ? 'red' : riskTone(i.risk)}>{i.status === 'disputed' ? 'dispute' : i.risk}</Badge>
              </button></li>))}
              {!items.length && <li className="p-6 text-center text-muted">No open invoices. Import some on the Invoices page.</li>}</ul>
          </Card>

          {cur ? (
            <div className="space-y-6">
              <Card title={`${cur.number} · ${cur.customer}`} action={<Badge tone={cur.status === 'disputed' ? 'red' : riskTone(cur.risk)}>risk {cur.risk}</Badge>}>
                <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4"><div><dt className="text-muted">Balance</dt><dd className="font-semibold">{money(cur.balance)}</dd></div><div><dt className="text-muted">Due</dt><dd className="font-semibold">{cur.due}</dd></div><div><dt className="text-muted">Days past due</dt><dd className="font-semibold">{cur.late}</dd></div><div><dt className="text-muted">Promise</dt><dd className="font-semibold">{cur.promise ?? '—'}</dd></div></dl>
              </Card>
              <Card title="1. Draft a follow-up" action={<Mail className="h-4 w-4 text-muted" />}>
                <div className="flex flex-wrap items-center gap-3">
                  <select value={tone} onChange={(e) => setTone(e.target.value as Tone)} className={inputCls + ' w-auto'} aria-label="Tone"><option value="friendly">Friendly reminder</option><option value="firm">Firm follow-up</option><option value="final">Final notice</option></select>
                  <button disabled={pending || !aiReady} className={btnCls} onClick={() => ai(() => generateDraft(cur.id, tone), (r) => setDraft({ subject: r.subject, body: r.body, to: r.to }))}><Sparkles className="h-4 w-4" />{pending ? 'Drafting…' : 'Generate draft'}</button><span className="text-xs text-muted">1 AI credit</span>
                </div>
                {draft && (<div className="mt-4 space-y-3">
                  <input value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} className={inputCls} aria-label="Subject" />
                  <textarea value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} rows={9} className={inputCls + ' h-auto py-3 leading-relaxed'} aria-label="Body" />
                  <div className="flex flex-wrap gap-2">
                    <button className={btn2Cls} onClick={() => { navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`); setMsg({ ok: 'Copied to clipboard.' }); }}><Copy className="h-4 w-4" />Copy</button>
                    <a className={btn2Cls} href={`mailto:${draft.to ?? cur.email ?? ''}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}><Send className="h-4 w-4" />Open in mail app</a>
                    <button className={btnCls} disabled={pending} onClick={() => ai(() => markEmailSent(cur.id, draft.subject, draft.body), () => setDraft(null), 'Logged as sent.')}><Check className="h-4 w-4" />Mark as sent</button>
                  </div>
                  <p className="text-xs text-muted">FlowForecast never sends email for you. Review, then send from your own mail client and mark it sent to keep the trail.</p>
                </div>)}
              </Card>
              <Card title="2. Read a customer reply" action={<MessageSquareQuote className="h-4 w-4 text-muted" />}>
                <textarea value={reply} onChange={(e) => setReply(e.target.value)} rows={4} placeholder="Paste the customer's reply here…" className={inputCls + ' h-auto py-3'} aria-label="Customer reply" />
                <div className="mt-3 flex items-center gap-3"><button disabled={pending || !aiReady || reply.trim().length < 5} className={btnCls} onClick={() => ai(() => analyseReply(cur.id, reply), (r) => setFound(r))}><Sparkles className="h-4 w-4" />Extract promise</button><span className="text-xs text-muted">1 AI credit</span></div>
                {found && (<div className="mt-4 rounded-xl border border-ink/10 bg-mist p-4 text-sm">
                  <div className="flex flex-wrap items-center gap-2"><Badge tone={found.intent === 'promise' ? 'green' : found.intent === 'dispute' ? 'red' : 'blue'}>{found.intent}</Badge>{found.promise_date && <strong>{found.promise_date}</strong>}<span className="text-muted">confidence {Math.round(found.confidence * 100)}%</span></div>
                  <p className="mt-2">{found.summary}</p><p className="mt-1 italic text-muted">“{found.evidence}”</p>
                  <div className="mt-3 flex gap-2"><button className={btnCls} disabled={pending} onClick={() => ai(() => acceptOutcome(cur.id, found), () => { setFound(null); setReply(''); }, 'Saved to the invoice.')}>Accept</button><button className={btn2Cls} onClick={() => setFound(null)}>Reject</button></div>
                </div>)}
              </Card>
              <Card title="Activity">
                <form className="mb-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (note.trim()) ai(() => addNote(cur.id, note), () => setNote('')); }}><input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note (e.g. called AP, waiting on PO)" className={inputCls} aria-label="Note" /><button className={btn2Cls} disabled={pending}>Add</button></form>
                <Msg error={msg.error} ok={msg.ok} />
                <ul className="mt-3 space-y-3 text-sm">{acts.map((a) => <li key={a.id} className="border-l-2 border-brand/40 pl-3"><div className="flex items-center gap-2"><Badge tone={a.kind === 'promise' ? 'green' : a.kind === 'dispute' ? 'red' : 'blue'}>{a.kind.replace('_', ' ')}</Badge><time className="text-xs text-muted">{new Date(a.created_at).toLocaleString()}</time></div>{a.subject && <p className="mt-1 font-medium">{a.subject}</p>}{a.body && <p className="line-clamp-3 text-muted">{a.body}</p>}</li>)}{!acts.length && <li className="text-muted">No activity yet.</li>}</ul>
              </Card>
            </div>
          ) : <Card><p className="text-muted">Select an invoice to start.</p></Card>}
        </div>
      )}
    </>
  );
}
