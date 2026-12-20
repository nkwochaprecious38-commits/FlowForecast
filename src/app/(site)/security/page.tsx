import type { Metadata } from 'next';
import { PageHero, CardGrid } from '@/components/site/page-parts';
import { SecurityBadges, FinalCta } from '@/components/site/home-sections';
export const metadata: Metadata = { title: 'Security' };
export default function Security() {
  return (
    <>
      <PageHero badge="Security" title="Safe by design," accent="not by promise." sub="Specific, verifiable controls rather than badges we have not earned." ctas={false} />
      <CardGrid eyebrow="Controls" title="What protects your data" items={[
        { title: 'Row Level Security', body: 'Every table carries a policy that restricts rows to the authenticated owner, enforced by PostgreSQL itself.' },
        { title: 'Private file storage', body: 'Uploaded remittances live in a private bucket where each user can only access their own folder.' },
        { title: 'Server-side secrets', body: 'AI keys, the service role and webhook secrets never reach the browser or the repository.' },
        { title: 'Verified payments', body: 'Plans activate only when a signed Stripe webhook is verified, never on a redirect alone.' },
        { title: 'Human approval', body: 'AI drafts and suggestions never change data or send messages without your click.' },
        { title: 'Usage governance', body: 'Plan limits and AI credit metering are enforced on the server.' },
      ]} />
      <section className="bg-white py-16"><div className="mx-auto max-w-[760px] px-5 text-muted sm:px-8"><h2 className="text-2xl font-bold text-ink">What we have not claimed</h2><p className="mt-3 leading-relaxed">FlowForecast has not yet completed independent audits such as SOC 2 or ISO 27001, and we do not display those badges. If you need a security questionnaire answered, <a className="font-semibold text-brand" href="/contact">contact us</a>.</p></div></section>
      <SecurityBadges /><FinalCta />
    </>
  );
}
