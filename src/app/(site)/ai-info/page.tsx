import type { Metadata } from 'next';
import { LegalPage } from '@/components/site/prose';
export const metadata: Metadata = { title: 'AI Information' };
export default function Page() {
  return <LegalPage badge="AI Info" title="How FlowForecast uses AI" sections={[
    ['What AI does here', 'AI is used for language tasks only: drafting collection emails, classifying and extracting promises from customer replies, reading remittance documents (PDF or image), and answering questions about your workspace.'],
    ['What AI never does', 'AI does not calculate aging, DSO, payment allocations or the forecast. Those use deterministic code. AI never sends an email, applies cash or changes an invoice without your explicit action.'],
    ['Provider and data flow', 'Requests are sent server-side to the Google Gemini API using a key held on the server. Only the data needed for the task is included, such as the invoice fields for a draft or a summary of aggregates for a chat question.'],
    ['Validation and limits', 'Structured outputs are validated before use. AI usage is metered in monthly credits per plan and enforced on the server.'],
    ['Your control', 'Every AI output is shown to you for review. You can edit, reject or ignore it.'],
  ]} />;
}
