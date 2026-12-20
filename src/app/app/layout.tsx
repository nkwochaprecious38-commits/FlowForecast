import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { getPlan, creditsUsed, isMissingSchema } from '@/lib/data';
import { AppShell } from '@/components/app/shell';
import { SetupNeeded } from '@/components/app/setup';

export const metadata: Metadata = { title: { default: 'Workspace', template: '%s | FlowForecast' }, robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  const probe = await sb.from('ff_profiles').select('full_name').eq('id', user.id).maybeSingle();
  if (isMissingSchema(probe.error)) return <SetupNeeded email={user.email ?? ''} />;
  if (!probe.data) await sb.from('ff_profiles').upsert({ id: user.id, full_name: user.user_metadata?.full_name ?? null, company: user.user_metadata?.company ?? null });
  const [{ plan }, used] = await Promise.all([getPlan(sb, user.id), creditsUsed(sb, user.id)]);
  return (
    <AppShell email={user.email ?? ''} name={probe.data?.full_name ?? user.user_metadata?.full_name ?? ''} planName={plan.name} used={used} limit={plan.aiCredits}>{children}</AppShell>
  );
}
