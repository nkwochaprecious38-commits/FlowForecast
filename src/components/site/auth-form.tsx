'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

const input = 'h-12 w-full rounded-xl border border-ink/15 bg-white px-4 text-[15px] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';
const btn = 'h-12 w-full rounded-full bg-brand font-semibold text-white glow-btn transition hover:bg-brand-600 disabled:opacity-60';

function safeNext(n: string | null) { return n && n.startsWith('/') && !n.startsWith('//') ? n : '/app'; }

export function LoginForm() {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  return (
    <>
      <h1 className="text-4xl font-bold">Sign in</h1>
      <p className="mt-2 text-muted">Welcome back. Pick up where you left off.</p>
      <form className="mt-8 space-y-4" onSubmit={async (e) => {
        e.preventDefault(); setErr(''); setBusy(true);
        const f = new FormData(e.currentTarget);
        const { error } = await createClient().auth.signInWithPassword({ email: String(f.get('email')), password: String(f.get('password')) });
        if (error) { setErr(error.message); setBusy(false); return; }
        router.replace(safeNext(sp.get('next'))); router.refresh();
      }}>
        <label className="block text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" className={input + ' mt-2'} /></label>
        <label className="block text-sm font-medium"><span className="flex justify-between">Password <Link href="/forgot-password" className="font-normal text-brand">Forgot password?</Link></span><input name="password" type="password" required autoComplete="current-password" className={input + ' mt-2'} /></label>
        {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        <button disabled={busy} className={btn}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <p className="mt-8 text-center text-sm text-muted">New to FlowForecast? <Link href="/signup" className="font-semibold text-brand">Get Started</Link></p>
    </>
  );
}

export function SignupForm() {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [info, setInfo] = useState('');
  const plan = sp.get('plan');
  return (
    <>
      <h1 className="text-4xl font-bold">Get Started</h1>
      <p className="mt-2 text-muted">Create your workspace. Free to start, no card required.</p>
      <form className="mt-8 space-y-4" onSubmit={async (e) => {
        e.preventDefault(); setErr(''); setInfo(''); setBusy(true);
        const f = new FormData(e.currentTarget);
        const password = String(f.get('password'));
        if (password.length < 8) { setErr('Password must be at least 8 characters.'); setBusy(false); return; }
        const { data, error } = await createClient().auth.signUp({ email: String(f.get('email')), password, options: { data: { full_name: String(f.get('name')), company: String(f.get('company')) }, emailRedirectTo: `${location.origin}/auth/callback` } });
        if (error) { setErr(error.message); setBusy(false); return; }
        if (data.session) { router.replace(plan ? `/app/billing?plan=${encodeURIComponent(plan)}` : '/app'); router.refresh(); }
        else { setInfo('Check your email to confirm your address, then sign in.'); setBusy(false); }
      }}>
        <label className="block text-sm font-medium">Full name<input name="name" required autoComplete="name" className={input + ' mt-2'} /></label>
        <label className="block text-sm font-medium">Company<input name="company" autoComplete="organization" className={input + ' mt-2'} /></label>
        <label className="block text-sm font-medium">Work email<input name="email" type="email" required autoComplete="email" className={input + ' mt-2'} /></label>
        <label className="block text-sm font-medium">Password<input name="password" type="password" required minLength={8} autoComplete="new-password" className={input + ' mt-2'} placeholder="At least 8 characters" /></label>
        {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        {info && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{info}</p>}
        <button disabled={busy} className={btn}>{busy ? 'Creating account…' : 'Create account'}</button>
        <p className="text-center text-xs text-muted">By continuing you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
      </form>
      <p className="mt-6 text-center text-sm text-muted">Already have an account? <Link href="/login" className="font-semibold text-brand">Sign in</Link></p>
    </>
  );
}

export function ForgotForm() {
  const [err, setErr] = useState(''); const [ok, setOk] = useState(false); const [busy, setBusy] = useState(false);
  return (
    <>
      <h1 className="text-4xl font-bold">Reset password</h1>
      <p className="mt-2 text-muted">We&apos;ll email you a link to choose a new password.</p>
      <form className="mt-8 space-y-4" onSubmit={async (e) => {
        e.preventDefault(); setErr(''); setBusy(true);
        const f = new FormData(e.currentTarget);
        const { error } = await createClient().auth.resetPasswordForEmail(String(f.get('email')), { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        setBusy(false); if (error) setErr(error.message); else setOk(true);
      }}>
        <label className="block text-sm font-medium">Email<input name="email" type="email" required className={input + ' mt-2'} /></label>
        {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        {ok && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">If that address has an account, a reset link is on its way.</p>}
        <button disabled={busy} className={btn}>{busy ? 'Sending…' : 'Send reset link'}</button>
      </form>
      <p className="mt-8 text-center text-sm text-muted"><Link href="/login" className="font-semibold text-brand">Back to sign in</Link></p>
    </>
  );
}

export function ResetForm() {
  const router = useRouter();
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  return (
    <>
      <h1 className="text-4xl font-bold">Choose a new password</h1>
      <form className="mt-8 space-y-4" onSubmit={async (e) => {
        e.preventDefault(); setErr(''); setBusy(true);
        const f = new FormData(e.currentTarget); const pw = String(f.get('password'));
        if (pw.length < 8) { setErr('Password must be at least 8 characters.'); setBusy(false); return; }
        const { error } = await createClient().auth.updateUser({ password: pw });
        if (error) { setErr(error.message); setBusy(false); return; }
        router.replace('/app'); router.refresh();
      }}>
        <label className="block text-sm font-medium">New password<input name="password" type="password" required minLength={8} className={input + ' mt-2'} /></label>
        {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        <button disabled={busy} className={btn}>{busy ? 'Saving…' : 'Update password'}</button>
      </form>
    </>
  );
}
