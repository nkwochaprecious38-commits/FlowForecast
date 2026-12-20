import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createAdminClient } from '@/lib/supabase/admin';
import { planFromAmount } from '@/lib/plans';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Plans are activated ONLY here, after Stripe's signature is verified.
 * Returning from the payment link to the site never grants access by itself.
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.SUPABASE_SERVICE_ROLE_KEY) return NextResponse.json({ error: 'Webhook is not configured' }, { status: 503 });

  const sig = req.headers.get('stripe-signature');
  if (!sig) return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  const raw = await req.text();

  let event: Stripe.Event;
  try {
    event = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_not_used_for_verification').webhooks.constructEvent(raw, sig, secret);
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const db = createAdminClient();
  try {
    if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
      const s = event.data.object as Stripe.Checkout.Session;
      if (s.payment_status !== 'paid' && s.payment_status !== 'no_payment_required') return NextResponse.json({ received: true, ignored: 'unpaid' });
      const plan = planFromAmount(s.amount_total);
      const uid = s.client_reference_id;
      if (!plan || !uid || !UUID.test(uid)) return NextResponse.json({ received: true, ignored: 'unmatched' });
      const periodEnd = s.mode === 'payment' ? new Date(Date.now() + 31 * 86_400_000).toISOString() : null;
      const { error } = await db.from('ff_subscriptions').upsert({
        user_id: uid, plan, status: 'active', stripe_customer_id: typeof s.customer === 'string' ? s.customer : s.customer?.id ?? null,
        stripe_subscription_id: typeof s.subscription === 'string' ? s.subscription : s.subscription?.id ?? null,
        last_session_id: s.id, amount_cents: s.amount_total, current_period_end: periodEnd, updated_at: new Date().toISOString(),
      });
      if (error) throw error;
    } else if (event.type === 'customer.subscription.updated' || event.type === 'customer.subscription.deleted') {
      const sub = event.data.object as Stripe.Subscription & { current_period_end?: number };
      const cust = typeof sub.customer === 'string' ? sub.customer : sub.customer.id;
      const end = sub.items?.data?.[0] && 'current_period_end' in sub.items.data[0] ? (sub.items.data[0] as unknown as { current_period_end: number }).current_period_end : sub.current_period_end;
      const active = event.type !== 'customer.subscription.deleted' && ['active', 'trialing'].includes(sub.status);
      const { error } = await db.from('ff_subscriptions').update({ status: active ? 'active' : 'canceled', current_period_end: end ? new Date(end * 1000).toISOString() : null, updated_at: new Date().toISOString() }).eq('stripe_customer_id', cust);
      if (error) throw error;
    }
  } catch (e) {
    console.error('stripe webhook failed', e instanceof Error ? e.message : e);
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 }); // Stripe will retry
  }
  return NextResponse.json({ received: true });
}
