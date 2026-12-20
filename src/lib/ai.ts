import 'server-only';
import { z } from 'zod';
import type { SupabaseClient } from '@supabase/supabase-js';
import { getPlan, creditsUsed } from './data';

export class AiError extends Error { constructor(msg: string, public code: 'not_configured' | 'limit' | 'provider' | 'invalid') { super(msg); } }

export const aiConfigured = () => !!process.env.GEMINI_API_KEY;

/** Check the monthly credit allowance BEFORE calling the provider. */
export async function assertCredits(sb: SupabaseClient, userId: string, needed = 1) {
  if (!aiConfigured()) throw new AiError('AI is not configured on this server yet. Add GEMINI_API_KEY to enable it.', 'not_configured');
  const [{ plan }, used] = await Promise.all([getPlan(sb, userId), creditsUsed(sb, userId)]);
  if (used + needed > plan.aiCredits) throw new AiError(`You have used ${used} of ${plan.aiCredits} AI credits this month on the ${plan.name} plan. Upgrade on the Billing page for more.`, 'limit');
}
export async function recordUsage(sb: SupabaseClient, userId: string, kind: string, meta: Record<string, unknown> = {}) {
  await sb.from('ff_usage_events').insert({ user_id: userId, kind, credits: 1, meta });
}

type Part = { text: string } | { inlineData: { mimeType: string; data: string } };

async function gemini(opts: { system: string; parts: Part[]; schema?: object; temperature?: number }) {
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const base = process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com';
  const res = await fetch(`${base}/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY! },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: opts.system }] },
      contents: [{ role: 'user', parts: opts.parts }],
      generationConfig: { temperature: opts.temperature ?? 0.4, ...(opts.schema ? { responseMimeType: 'application/json', responseSchema: opts.schema } : {}) },
    }),
    signal: AbortSignal.timeout(45_000),
  });
  if (!res.ok) throw new AiError(`The AI provider returned an error (${res.status}). Please try again.`, 'provider');
  const json = await res.json();
  const text: string | undefined = json?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('');
  if (!text) throw new AiError('The AI provider returned an empty response.', 'provider');
  return text;
}

async function structured<T extends z.ZodTypeAny>(schemaZ: T, o: Parameters<typeof gemini>[0] & { schema: object }): Promise<z.infer<T>> {
  const raw = await gemini(o);
  try { return schemaZ.parse(JSON.parse(raw)); } catch { throw new AiError('The AI response could not be validated. Please try again.', 'invalid'); }
}

// ─── 1. Email drafting ───
export const DraftZ = z.object({ subject: z.string().min(3).max(200), body: z.string().min(20).max(4000) });
export async function draftFollowUp(i: { tone: 'friendly' | 'firm' | 'final'; company: string; customer: string; number: string; amount: number; balance: number; dueDate: string; daysPastDue: number; priorTouches: number; promiseDate?: string | null }) {
  return structured(DraftZ, {
    system: 'You write concise, professional accounts-receivable follow-up emails for a finance team. Use ONLY the facts supplied; never invent amounts, dates, links or payment details. Keep it under 150 words. Sign off with the sender company name as a placeholder-free signature line "Accounts Receivable, {company}". Plain text, no markdown.',
    parts: [{ text: `Tone: ${i.tone}\nSender company: ${i.company}\nCustomer: ${i.customer}\nInvoice: ${i.number}\nOriginal amount: ${i.amount.toFixed(2)} USD\nOutstanding balance: ${i.balance.toFixed(2)} USD\nDue date: ${i.dueDate}\nDays past due: ${i.daysPastDue}\nPrior follow-ups logged: ${i.priorTouches}\n${i.promiseDate ? `Customer previously promised payment by ${i.promiseDate}.` : ''}\nDraft the email.` }],
    schema: { type: 'OBJECT', properties: { subject: { type: 'STRING' }, body: { type: 'STRING' } }, required: ['subject', 'body'] },
  });
}

// ─── 2. Promise-to-pay extraction ───
export const PromiseZ = z.object({
  intent: z.enum(['promise', 'dispute', 'question', 'paid', 'other']),
  promise_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
  confidence: z.number().min(0).max(1),
  summary: z.string().max(400),
  evidence: z.string().max(400),
});
export async function extractPromise(reply: string, today: string) {
  return structured(PromiseZ, {
    system: `You classify a customer's reply to an invoice follow-up. Today is ${today}. Resolve relative dates ("next Friday", "end of month") to an absolute YYYY-MM-DD date based on today. If no payment date is committed, promise_date must be null. Quote the exact supporting sentence in "evidence". Never guess a date that the text does not support.`,
    parts: [{ text: `Customer reply:\n"""\n${reply.slice(0, 6000)}\n"""` }],
    temperature: 0,
    schema: { type: 'OBJECT', properties: { intent: { type: 'STRING', enum: ['promise', 'dispute', 'question', 'paid', 'other'] }, promise_date: { type: 'STRING', nullable: true }, confidence: { type: 'NUMBER' }, summary: { type: 'STRING' }, evidence: { type: 'STRING' } }, required: ['intent', 'promise_date', 'confidence', 'summary', 'evidence'] },
  });
}

// ─── 3. Remittance reading ───
export const RemitZ = z.object({
  payer_name: z.string().nullable(), amount: z.number().nullable(), payment_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
  reference: z.string().nullable(), invoice_numbers: z.array(z.string()).max(50),
});
export async function readRemittance(file: { mimeType: string; base64: string }) {
  return structured(RemitZ, {
    system: 'You extract payment details from a remittance advice or bank notice. Return null for anything not present in the document. Amounts are plain numbers without currency symbols. List every invoice number referenced, exactly as written.',
    parts: [{ inlineData: { mimeType: file.mimeType, data: file.base64 } }, { text: 'Extract the payment details.' }],
    temperature: 0,
    schema: { type: 'OBJECT', properties: { payer_name: { type: 'STRING', nullable: true }, amount: { type: 'NUMBER', nullable: true }, payment_date: { type: 'STRING', nullable: true }, reference: { type: 'STRING', nullable: true }, invoice_numbers: { type: 'ARRAY', items: { type: 'STRING' } } }, required: ['payer_name', 'amount', 'payment_date', 'reference', 'invoice_numbers'] },
  });
}

// ─── 4. Assistant ───
export async function askAssistant(question: string, context: string, history: { role: 'user' | 'assistant'; text: string }[]) {
  const convo = history.slice(-6).map((h) => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.text}`).join('\n');
  return gemini({
    system: 'You are the FlowForecast assistant for a finance team. Answer ONLY from the workspace data provided. All figures were computed by the application; quote them exactly and never do your own arithmetic on large sets. If the data does not contain the answer, say so plainly. Be concise (under 180 words), use short bullet lists where helpful, no markdown headings.',
    parts: [{ text: `WORKSPACE DATA (as of today)\n${context}\n\n${convo ? `CONVERSATION SO FAR\n${convo}\n\n` : ''}QUESTION\n${question.slice(0, 1000)}` }],
    temperature: 0.2,
  });
}
