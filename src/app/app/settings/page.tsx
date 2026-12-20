import { createClient } from '@/lib/supabase/server';
import { saveProfile, changePassword } from '../actions';
import { ActionForm, Card, PageTitle, inputCls } from '@/components/app/ui';

export const metadata = { title: 'Settings' };

export default async function Settings() {
  const sb = await createClient(); const { data: { user } } = await sb.auth.getUser();
  const { data: p } = await sb.from('ff_profiles').select('full_name,company').eq('id', user!.id).maybeSingle();
  return (
    <>
      <PageTitle title="Settings" sub="Your profile and account security." />
      <div className="grid max-w-4xl gap-6 md:grid-cols-2">
        <Card title="Profile"><ActionForm action={saveProfile} success="Profile saved." resetOnSuccess={false} className="space-y-3">
          <label className="block text-xs font-medium text-muted">Email<input value={user!.email ?? ''} disabled className={inputCls + ' mt-1 bg-mist'} /></label>
          <label className="block text-xs font-medium text-muted">Full name<input name="full_name" defaultValue={p?.full_name ?? ''} className={inputCls + ' mt-1'} /></label>
          <label className="block text-xs font-medium text-muted">Company (used to sign AI-drafted emails)<input name="company" defaultValue={p?.company ?? ''} className={inputCls + ' mt-1'} /></label>
        </ActionForm></Card>
        <Card title="Change password"><ActionForm action={changePassword} success="Password updated." className="space-y-3">
          <label className="block text-xs font-medium text-muted">New password<input name="password" type="password" minLength={8} required autoComplete="new-password" className={inputCls + ' mt-1'} /></label>
        </ActionForm></Card>
        <Card title="Session" className="md:col-span-2"><form action="/auth/signout" method="post"><button className="rounded-lg border border-ink/15 px-4 py-2.5 text-sm font-semibold hover:bg-mist">Sign out of this device</button></form></Card>
      </div>
    </>
  );
}
