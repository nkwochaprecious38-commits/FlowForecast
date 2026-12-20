export type PlanId = 'free' | 'starter' | 'growth' | 'scale';

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  tagline: string;
  link: string;
  aiCredits: number; // per calendar month
  invoiceLimit: number; // Infinity = unlimited
  features: string[];
  highlight?: boolean;
}

// Payment links come from env so they are never hard-coded. They are public checkout URLs.
export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: 'free', name: 'Free', price: 0, tagline: 'Try the workspace with a small book.', link: '',
    aiCredits: 5, invoiceLimit: 25,
    features: ['Up to 25 invoices', '5 AI credits per month', 'AR forecast & aging', 'CSV import'],
  },
  starter: {
    id: 'starter', name: 'Starter', price: 47, tagline: 'For lean finance teams getting off spreadsheets.',
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER ?? '',
    aiCredits: 100, invoiceLimit: 300,
    features: ['Up to 300 open invoices', '100 AI credits per month', '13-week AR forecast', 'Collections worklist & promise tracking', 'Cash application matching', 'CSV import & export'],
  },
  growth: {
    id: 'growth', name: 'Growth', price: 57, tagline: 'For teams running collections every day.',
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH ?? '',
    aiCredits: 400, invoiceLimit: 2000, highlight: true,
    features: ['Up to 2,000 open invoices', '400 AI credits per month', 'Everything in Starter', 'AI remittance reading (PDF & images)', 'AI chat over your live AR data', 'Priority email support'],
  },
  scale: {
    id: 'scale', name: 'Scale', price: 97, tagline: 'For high-volume order-to-cash operations.',
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE ?? '',
    aiCredits: 1500, invoiceLimit: Infinity,
    features: ['Unlimited invoices', '1,500 AI credits per month', 'Everything in Growth', 'Highest usage limits', 'Onboarding call', 'Priority support'],
  },
};

export const PAID_PLANS: PlanId[] = ['starter', 'growth', 'scale'];

/** Map a Stripe amount (in cents) to a plan. Amounts are the three list prices. */
export function planFromAmount(cents: number | null | undefined): PlanId | null {
  if (cents == null) return null;
  const hit = PAID_PLANS.find((p) => PLANS[p].price * 100 === cents);
  return hit ?? null;
}

/** Append the user id so the webhook can attach the payment to the right account. */
export function checkoutUrl(plan: PlanId, userId?: string, email?: string) {
  const base = PLANS[plan].link;
  if (!base) return '';
  const u = new URL(base);
  if (userId) u.searchParams.set('client_reference_id', userId);
  if (email) u.searchParams.set('prefilled_email', email);
  return u.toString();
}
