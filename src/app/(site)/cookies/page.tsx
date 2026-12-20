import type { Metadata } from 'next';
import { LegalPage } from '@/components/site/prose';
export const metadata: Metadata = { title: 'Cookie Policy' };
export default function Page() {
  return <LegalPage badge="Legal" title="Cookie Policy" updated="December 2026" sections={[
    ['What we use', 'Only strictly necessary cookies: the Supabase Auth session cookies that keep you signed in and protect your session.'],
    ['What we do not use', 'We do not currently use advertising or third-party analytics cookies.'],
    ['Managing cookies', 'You can clear cookies in your browser at any time; doing so signs you out.'],
  ]} />;
}
