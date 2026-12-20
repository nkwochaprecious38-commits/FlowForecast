'use client';
import { useRef, useState, useTransition, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { chat } from '@/app/app/actions';
import { Msg, btnCls, inputCls } from './ui';

type M = { role: 'user' | 'assistant'; text: string };
const SUGGEST = ['Which customers owe us the most?', 'What cash should we expect over the next 4 weeks?', 'Which invoices are most at risk and why?', 'How is our aging distributed?'];

export function AssistantClient({ ready }: { ready: boolean }) {
  const router = useRouter(); const [msgs, setMsgs] = useState<M[]>([]); const [q, setQ] = useState(''); const [err, setErr] = useState(''); const [pending, start] = useTransition(); const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, pending]);
  const send = (text: string) => { const t = text.trim(); if (!t || pending) return; setErr(''); const history = msgs; setMsgs([...msgs, { role: 'user', text: t }]); setQ(''); start(async () => { const r = await chat(t, history); if (!r.ok) setErr(r.error); else { setMsgs((m) => [...m, { role: 'assistant', text: r.answer }]); router.refresh(); } }); };
  return (
    <div className="flex h-[calc(100vh-14rem)] min-h-[460px] flex-col rounded-2xl border border-ink/10 bg-white">
      <div className="flex-1 space-y-4 overflow-auto p-5">
        {!msgs.length && (<div className="mx-auto max-w-md py-10 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand"><Sparkles className="h-6 w-6" /></span><h2 className="mt-4 font-sans text-xl font-semibold">Ask about your receivables</h2><p className="mt-1 text-muted">Answers are grounded in your live workspace. 1 AI credit per question.</p><div className="mt-5 flex flex-wrap justify-center gap-2">{SUGGEST.map((s) => <button key={s} disabled={!ready} onClick={() => send(s)} className="rounded-full border border-ink/15 px-3.5 py-2 text-sm hover:border-brand hover:text-brand disabled:opacity-50">{s}</button>)}</div></div>)}
        {msgs.map((m, i) => <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : ''}`}><div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${m.role === 'user' ? 'bg-brand text-white' : 'bg-mist'}`}>{m.text}</div></div>)}
        {pending && <div className="flex"><div className="rounded-2xl bg-mist px-4 py-3 text-muted">Thinking…</div></div>}
        <div ref={end} />
      </div>
      <div className="border-t border-ink/10 p-4">
        {!ready && <div className="mb-3"><Msg error="AI is not configured on this server (GEMINI_API_KEY missing)." /></div>}
        {err && <div className="mb-3"><Msg error={err} /></div>}
        <form onSubmit={(e) => { e.preventDefault(); send(q); }} className="flex gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} maxLength={1000} placeholder="Ask a question about your AR…" className={inputCls + ' h-11'} aria-label="Question" /><button disabled={pending || !ready || !q.trim()} className={btnCls + ' h-11'}><Send className="h-4 w-4" />Ask</button></form>
      </div>
    </div>
  );
}
