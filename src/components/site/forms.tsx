'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

async function submitLead(row: { kind: 'contact' | 'newsletter'; email: string; name?: string; company?: string; message?: string }) {
  const { error } = await createClient().from('ff_leads').insert(row);
  return error;
}

export function NewsletterForm() {
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle');
  const [msg, setMsg] = useState('');
  return (
    <form
      className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto"
      onSubmit={async (e) => {
        e.preventDefault(); const f = new FormData(e.currentTarget);
        setState('busy'); const err = await submitLead({ kind: 'newsletter', email: String(f.get('email')), name: String(f.get('name') || '') });
        if (err) { setState('err'); setMsg(err.message.includes('relation') || err.code === '42P01' ? 'Database not set up yet.' : 'Could not subscribe. Please try again.'); } else { setState('ok'); (e.target as HTMLFormElement).reset(); }
      }}
    >
      <input name="name" placeholder="First name" className="h-12 rounded-full border border-white/15 bg-transparent px-5 text-sm text-white placeholder:text-[#6f808c] focus:border-brand focus:outline-none" />
      <input name="email" type="email" required placeholder="Email address" className="h-12 rounded-full border border-white/15 bg-transparent px-5 text-sm text-white placeholder:text-[#6f808c] focus:border-brand focus:outline-none" />
      <button disabled={state === 'busy'} className="h-12 rounded-full bg-brand px-7 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60">{state === 'busy' ? 'Subscribing…' : 'Subscribe'}</button>
      {state === 'ok' && <p role="status" className="self-center text-sm text-emerald-400">You&apos;re subscribed.</p>}
      {state === 'err' && <p role="alert" className="self-center text-sm text-red-400">{msg}</p>}
    </form>
  );
}

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle');
  const [msg, setMsg] = useState('');
  const field = 'h-12 w-full rounded-xl border border-ink/15 bg-white px-4 text-[15px] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';
  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault(); const f = new FormData(e.currentTarget);
        setState('busy');
        const err = await submitLead({ kind: 'contact', name: String(f.get('name')), email: String(f.get('email')), company: String(f.get('company') || ''), message: String(f.get('message')) });
        if (err) { setState('err'); setMsg('We could not send your message. Please try again.'); } else { setState('ok'); (e.target as HTMLFormElement).reset(); }
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2"><input name="name" required placeholder="Full name" className={field} /><input name="email" type="email" required placeholder="Work email" className={field} /></div>
      <input name="company" placeholder="Company" className={field} />
      <textarea name="message" required rows={5} maxLength={4000} placeholder="How can we help?" className={field + ' h-auto py-3'} />
      <button disabled={state === 'busy'} className="h-12 rounded-full bg-brand px-8 font-semibold text-white glow-btn hover:bg-brand-600 disabled:opacity-60">{state === 'busy' ? 'Sending…' : 'Send message'}</button>
      {state === 'ok' && <p role="status" className="text-emerald-600">Thanks, we&apos;ve received your message.</p>}
      {state === 'err' && <p role="alert" className="text-red-600">{msg}</p>}
    </form>
  );
}
