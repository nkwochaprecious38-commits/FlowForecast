import type { Metadata } from 'next';
import { LegalPage } from '@/components/site/prose';
export const metadata: Metadata = { title: 'Terms of Service' };
export default function Page() {
  return <LegalPage badge="Legal" title="Terms of Service" updated="December 2026" note="Template terms for the product as built. Have them reviewed by qualified counsel before launch." sections={[
    ['The service', 'FlowForecast provides receivables management, AI-assisted drafting and extraction, cash application suggestions and forecasting tools.'],
    ['Accounts', 'You are responsible for activity under your account and for keeping your credentials secure.'],
    ['Plans and billing', 'Paid plans are billed through Stripe. Plan features and limits are as described on the pricing page. A plan is activated once payment is confirmed.'],
    ['Acceptable use', 'Do not misuse the service, attempt to access other users\' data, or upload unlawful content.'],
    ['AI output', 'AI outputs may contain errors. You are responsible for reviewing drafts, extractions and suggestions before acting on them.'],
    ['Estimates', 'Forecasts, risk scores and ROI figures are estimates, not guarantees.'],
    ['Liability', 'The service is provided "as is" to the extent permitted by law.'],
  ]} />;
}
