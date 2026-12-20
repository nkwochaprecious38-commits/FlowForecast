import type { Metadata } from 'next';
import { LegalPage } from '@/components/site/prose';
export const metadata: Metadata = { title: 'Privacy Policy' };
export default function Page() {
  return <LegalPage badge="Legal" title="Privacy Policy" updated="December 2026" note="This is a starting-point template written for the product as built. Have it reviewed by qualified counsel and complete the company details before launch." sections={[
    ['Information we collect', 'Account details (name, email, company), the receivables data you upload or enter (customers, invoices, payments, activity), uploaded remittance files, usage events such as AI credit consumption, and basic technical data needed to operate the service.'],
    ['How we use it', 'To provide and secure the service, to generate AI drafts and extractions you request, to calculate your dashboards and forecasts, to process subscriptions, and to respond to support requests.'],
    ['Service providers', 'We use Supabase (authentication, database, storage), Stripe (payments) and Google Gemini (AI processing). They process data on our behalf under their own terms.'],
    ['Data isolation', 'Your workspace data is protected by Row Level Security and is not visible to other users.'],
    ['Retention and deletion', 'You can delete invoices, customers and files from your workspace. Contact us to delete your account and associated data.'],
    ['Your rights', 'Depending on where you live you may have rights to access, correct, export or delete your data. Contact us to exercise them.'],
    ['Contact', 'Use the contact form on this site for privacy requests.'],
  ]} />;
}
