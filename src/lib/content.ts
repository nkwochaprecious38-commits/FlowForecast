export interface Feature { title: string; body: string }
export interface Product {
  slug: string; name: string; short: string; badge: string; headline: string; accent: string; sub: string;
  stats: { v: string; l: string }[];
  features: Feature[]; useCases: Feature[]; steps: Feature[]; faq: { q: string; a: string }[]; related: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: 'ar-automation', name: 'AR Automation', short: 'The foundation for good AR.', badge: 'Platform',
    headline: 'One workspace for every', accent: 'open invoice.', sub:
      'Import your receivables, see aging and DSO the moment data lands, and give every collector a worklist ranked by risk instead of by whoever shouted last.',
    stats: [{ v: '5', l: 'aging buckets, always current' }, { v: '90-day', l: 'count-back DSO' }],
    features: [
      { title: 'Aging and DSO without a spreadsheet', body: 'Upload a CSV or add invoices by hand. FlowForecast computes aging buckets, past-due balances and count-back DSO instantly and keeps them current as payments are applied.' },
      { title: 'Risk-ranked worklists', body: 'Every open invoice receives a transparent risk score built from lateness, balance size, dispute status and promise-to-pay dates. No black box: you can see exactly why an account is ranked where it is.' },
      { title: 'Customer-level terms and history', body: 'Customers carry their own payment terms and contacts. Paid invoices feed a behaviour profile that sharpens the forecast over time.' },
      { title: 'Your data, isolated', body: 'Row Level Security guarantees that your workspace is only visible to you. Exports are a click away, so your data is never locked in.' },
    ],
    useCases: [
      { title: 'Monthly close', body: 'Pull a clean aging report and DSO figure without reconciling three exports.' },
      { title: 'Collector handoffs', body: 'New teammate? The worklist and the activity log carry full context.' },
      { title: 'Board reporting', body: 'Show receivables risk and expected cash in one view.' },
    ],
    steps: [
      { title: 'Import invoices', body: 'Drop in a CSV export from your ERP or billing tool. Customers are created automatically.' },
      { title: 'Review the book', body: 'Aging, DSO and the riskiest invoices appear on your dashboard immediately.' },
      { title: 'Work the list', body: 'Open the collections workspace and start from the top.' },
    ],
    faq: [
      { q: 'What file format do you import?', a: 'CSV with columns for invoice number, customer, amount, issue date and due date. A template is provided in the app.' },
      { q: 'Can I connect my ERP directly?', a: 'Direct ERP connectors are on the roadmap. Today the fastest path is a CSV export, which takes minutes.' },
      { q: 'Is my data shared between customers?', a: 'Never. Every table is protected with Row Level Security tied to your user id.' },
    ],
    related: ['collections', 'forecasting', 'cash-application'],
  },
  {
    slug: 'collections', name: 'Collections Agent', short: 'Drafts follow-ups and reads replies.', badge: 'AI Collections',
    headline: 'Turn overdue invoices into cash,', accent: 'without adding headcount.', sub:
      'The Collections Agent drafts personalised follow-ups, reads customer replies, extracts payment promises and flags disputes, while your team reviews and sends.',
    stats: [{ v: '4', l: 'draft tones, one click' }, { v: '100%', l: 'human-approved sends' }],
    features: [
      { title: 'AI-drafted follow-ups', body: 'Select an invoice and choose a tone: friendly, firm or final notice. The agent drafts a ready-to-send email grounded in the real invoice number, amount, due date and your prior activity.' },
      { title: 'Promise-to-pay extraction', body: 'Paste a customer reply and the agent extracts the promised date, intent (promise, dispute, question or already paid) and a confidence score, returned as validated structured data.' },
      { title: 'Promises that move the forecast', body: 'Accepted promises are stored on the invoice, lower its risk score and feed directly into the 13-week forecast.' },
      { title: 'A full activity trail', body: 'Every draft, promise and note is logged against the invoice so the whole team sees the same story.' },
    ],
    useCases: [
      { title: 'Daily outreach', body: 'Clear the top of the worklist in minutes instead of hours.' },
      { title: 'Dispute triage', body: 'Spot disputes early and keep them out of the aggressive dunning path.' },
      { title: 'Promise follow-through', body: 'See which promises are due this week and which slipped.' },
    ],
    steps: [
      { title: 'Pick an invoice', body: 'Start from the risk-ranked collections worklist.' },
      { title: 'Generate a draft', body: 'Choose a tone; review and edit the draft.' },
      { title: 'Log the outcome', body: 'Paste the reply, accept the extracted promise and move on.' },
    ],
    faq: [
      { q: 'Does the agent send emails on its own?', a: 'No. Drafts are created for you to review and copy or open in your mail client. Nothing leaves without a human decision.' },
      { q: 'How accurate is promise extraction?', a: 'Each extraction returns a confidence score and the exact source sentence. You accept or reject every promise.' },
      { q: 'What does it cost in AI credits?', a: 'One credit per draft or extraction. Plans include monthly credits that reset each calendar month.' },
    ],
    related: ['collections-campaigns', 'forecasting', 'ai-assistant'],
  },
  {
    slug: 'collections-campaigns', name: 'Automated Dunning', short: 'Escalating reminders, on schedule.', badge: 'Dunning',
    headline: 'Dunning that runs', accent: 'across your whole book.', sub:
      'Stage every overdue invoice automatically (reminder, follow-up, firm notice, final notice) and generate the right message for each stage in bulk.',
    stats: [{ v: '4', l: 'escalation stages' }, { v: '1-click', l: 'batch drafts' }],
    features: [
      { title: 'Stage-based escalation', body: 'Invoices are placed into dunning stages by days past due, so reminders feel proportionate: gentle at day 1, firm at day 30, final at day 60+.' },
      { title: 'Bulk drafting', body: 'Draft every invoice in a stage in one pass, then review each message before sending.' },
      { title: 'Skips what should be skipped', body: 'Invoices with an active promise-to-pay or a dispute are held out of escalation automatically.' },
      { title: 'Consistent tone', body: 'Your team stops reinventing the same email 40 times a week.' },
    ],
    useCases: [
      { title: 'Month-end push', body: 'Escalate every invoice beyond 30 days in one session.' },
      { title: 'New-collector onboarding', body: 'A clear policy encoded in the tool, not in someone\'s head.' },
      { title: 'Quiet accounts', body: 'Make sure small balances still get a reminder.' },
    ],
    steps: [
      { title: 'See the stages', body: 'The dunning board groups overdue invoices by stage.' },
      { title: 'Draft in bulk', body: 'Generate drafts for a stage with one action.' },
      { title: 'Review and send', body: 'Approve each message and log it to the invoice.' },
    ],
    faq: [
      { q: 'Can I change the stage thresholds?', a: 'Stage thresholds follow the default 1 / 15 / 30 / 60-day policy. Custom thresholds are planned.' },
      { q: 'Are messages sent automatically?', a: 'No, FlowForecast prepares and tracks the messages; a person approves each one.' },
      { q: 'What about disputed invoices?', a: 'They are excluded from dunning until the dispute is cleared.' },
    ],
    related: ['collections', 'ar-automation', 'forecasting'],
  },
  {
    slug: 'cash-application', name: 'Cash Application Agent', short: 'Matches payments to invoices.', badge: 'Cash Application',
    headline: 'Apply cash in seconds,', accent: 'not at month-end.', sub:
      'Record or upload a remittance, and FlowForecast proposes which invoices the payment settles, with a confidence score and the reasons behind it.',
    stats: [{ v: '4', l: 'matching strategies' }, { v: 'PDF + image', l: 'remittance reading' }],
    features: [
      { title: 'Deterministic matching engine', body: 'Matches are computed with exact arithmetic, never by a language model: remittance references, exact amounts, combinations of invoices that sum to the payment, and oldest-first partials.' },
      { title: 'Remittance reading with AI', body: 'Upload a PDF or image of a remittance advice. The agent extracts payer, amount, date, reference and invoice numbers, then the matching engine does the maths.' },
      { title: 'Confidence and reasons', body: 'Each suggestion explains itself: "Invoice number found in remittance", "Exact amount match", "Short by $x". Low-confidence matches are flagged for review.' },
      { title: 'Partial payments handled', body: 'Short-pays apply oldest-first and leave a clear remaining balance instead of a mystery.' },
    ],
    useCases: [
      { title: 'Lockbox and wire matching', body: 'Turn a bank line into applied cash in one review.' },
      { title: 'Consolidated payments', body: 'One wire covering many invoices is resolved automatically.' },
      { title: 'Short-pay investigation', body: 'See exactly how much is missing and on which invoice.' },
    ],
    steps: [
      { title: 'Record or upload', body: 'Enter the payment or upload the remittance document.' },
      { title: 'Review the match', body: 'Check the proposed allocation and its reasons.' },
      { title: 'Apply', body: 'One click updates invoice balances and payment status.' },
    ],
    faq: [
      { q: 'Does AI decide the allocation?', a: 'No. AI only reads documents. Allocation is deterministic code so cents always reconcile.' },
      { q: 'Where are uploaded remittances stored?', a: 'In a private Supabase Storage bucket scoped to your user id.' },
      { q: 'Can I override a suggestion?', a: 'Yes. Review before applying; nothing is applied without your click.' },
    ],
    related: ['ar-automation', 'forecasting', 'ai-assistant'],
  },
  {
    slug: 'forecasting', name: 'AR Forecast', short: 'See cash 13 weeks out.', badge: 'Forecasting',
    headline: 'Know when cash will land,', accent: 'before it does.', sub:
      'A 13-week receivables forecast built from each customer\'s actual payment behaviour and every promise-to-pay on file.',
    stats: [{ v: '13', l: 'weeks of visibility' }, { v: 'Weekly', l: 'cash buckets' }],
    features: [
      { title: 'Behaviour-based predictions', body: 'For each open invoice, FlowForecast predicts a pay date from the customer\'s own history of paying early or late, falling back to your portfolio average and then to due date.' },
      { title: 'Promises override predictions', body: 'When a customer commits to a date, that date wins and the invoice is marked as promise-backed.' },
      { title: 'Explainable by invoice', body: 'Every prediction shows its basis (promise, customer history, portfolio average or due date) so finance can trust and challenge the number.' },
      { title: 'Beyond-horizon exposure', body: 'Cash expected after week 13 is shown separately so nothing quietly disappears.' },
    ],
    useCases: [
      { title: 'Weekly treasury review', body: 'Feed expected inflows into your cash plan.' },
      { title: 'Targeting outreach', body: 'Pull forward the invoices that drive a weak week.' },
      { title: 'Scenario conversations', body: 'Explain a forecast gap invoice by invoice.' },
    ],
    steps: [
      { title: 'Load invoices', body: 'Open and paid invoices both improve accuracy.' },
      { title: 'Read the chart', body: 'Weekly expected collections for the next 13 weeks.' },
      { title: 'Act on gaps', body: 'Jump to the invoices behind any week.' },
    ],
    faq: [
      { q: 'How is the forecast calculated?', a: 'Deterministically, from due dates, per-customer average days-late and active promises. No AI is involved in the numbers.' },
      { q: 'What if I have no payment history?', a: 'It falls back to due dates and says so on each invoice.' },
      { q: 'Can I export the forecast?', a: 'Yes. Export the weekly table as CSV from the Forecast page.' },
    ],
    related: ['collections', 'ar-automation', 'cash-application'],
  },
  {
    slug: 'ai-assistant', name: 'AI Assistant', short: 'Ask your AR anything.', badge: 'AI Chat',
    headline: 'Ask anything about your', accent: 'live receivables.', sub:
      'A chat assistant grounded in your real aging, customers, promises and forecast. Ask in plain English and get answers built from your own data.',
    stats: [{ v: 'Live', l: 'workspace context' }, { v: '1 credit', l: 'per question' }],
    features: [
      { title: 'Grounded in your numbers', body: 'Totals, aging, top risks and forecast figures are computed by FlowForecast and supplied to the assistant, so it explains real data rather than guessing.' },
      { title: 'Plain-English questions', body: '"Which customers are most overdue?" "What cash should we expect in March?" "Who promised to pay this week?"' },
      { title: 'Honest about limits', body: 'If the data does not answer a question, the assistant says so instead of inventing a figure.' },
      { title: 'Usage you can see', body: 'Every question consumes one AI credit and shows up in your usage meter.' },
    ],
    useCases: [
      { title: 'CFO check-ins', body: 'Get a status in seconds before a meeting.' },
      { title: 'Collector prioritisation', body: 'Ask where to spend the next hour.' },
      { title: 'Variance explanations', body: 'Understand why a week looks light.' },
    ],
    steps: [
      { title: 'Open the assistant', body: 'Find it in the app sidebar.' },
      { title: 'Ask a question', body: 'Type in plain language.' },
      { title: 'Follow up', body: 'Drill into customers and invoices from the answer.' },
    ],
    faq: [
      { q: 'Which model powers it?', a: 'Google Gemini, configured server-side. Keys never reach your browser.' },
      { q: 'Is my data used to train models?', a: 'Requests use the provider API; see our AI information page for handling details.' },
      { q: 'Can it change my data?', a: 'No. The assistant is read-only.' },
    ],
    related: ['collections', 'forecasting', 'ar-automation'],
  },
];
export const productBySlug = (s: string) => PRODUCTS.find((p) => p.slug === s);

export interface Solution {
  slug: string; group: 'Outcomes' | 'Roles' | 'Industries'; nav: string; badge: string; title: string; accent: string; sub: string;
  challenges: Feature[]; helps: { challenge: string; product: string; slug: string; body: string }[];
  steps: Feature[]; results: { v: string; l: string }[]; before: string[]; after: string[];
}

const stdSteps: Feature[] = [
  { title: 'Import your invoices', body: 'Upload a CSV from your ERP or billing system. Customers and terms are created for you.' },
  { title: 'FlowForecast learns the book', body: 'Aging, DSO, risk scores and payment behaviour are calculated as soon as data lands.' },
  { title: 'Work from the top', body: 'AI-assisted follow-ups, cash application and a rolling forecast keep the book moving.' },
];

export const SOLUTIONS: Solution[] = [
  { slug: 'reduce-dso', group: 'Outcomes', nav: 'Reduce DSO', badge: 'DSO Reduction', title: 'Bring DSO down without', accent: 'adding headcount.',
    sub: 'Stop invoices from aging out. Prioritise by risk, follow up at the right moment and see where balances stall, before they become overdue problems.',
    challenges: [
      { title: 'DSO creeps up as revenue grows', body: 'More invoices, same team. Overdue balances pile up quietly until the quarter closes.' },
      { title: 'Follow-ups are generic', body: 'The same reminder goes to every customer, so response rates stay low.' },
      { title: 'No view of what pays late next', body: 'You know what is overdue today, not what will be overdue next week.' },
    ],
    helps: [
      { challenge: 'DSO creeps up with revenue', product: 'Collections Agent', slug: 'collections', body: 'A risk-ranked worklist and AI-drafted follow-ups let one collector cover far more accounts.' },
      { challenge: 'Generic follow-ups', product: 'Automated Dunning', slug: 'collections-campaigns', body: 'Stage-based escalation matches the message to how late the invoice really is.' },
      { challenge: 'No payment prediction', product: 'AR Forecast', slug: 'forecasting', body: 'Behaviour-based predictions highlight invoices likely to slip before they do.' },
    ],
    steps: stdSteps, results: [{ v: '5', l: 'aging buckets tracked live' }, { v: '90-day', l: 'count-back DSO' }, { v: '13 wks', l: 'forward cash view' }],
    before: ['DSO only checked at month-end', 'Collectors chase accounts by memory', 'One template for everyone', 'Late payers discovered after the fact', 'Working capital trapped in receivables'],
    after: ['DSO visible every day', 'Worklist ranked by transparent risk', 'Tone matched to lateness', 'Predicted slippage flagged early', 'Cash released sooner'] },
  { slug: 'automate-collections', group: 'Outcomes', nav: 'Automate Collections', badge: 'Collections Automation', title: 'Automate the follow-ups,', accent: 'keep the relationships.',
    sub: 'Let AI handle first drafts, reply triage and promise tracking. Your collectors spend their time on conversations that need a human.',
    challenges: [
      { title: 'Collectors drown in email', body: 'Replies, promises and disputes live across inboxes and spreadsheets.' },
      { title: 'Promises get lost', body: 'A customer says "next Friday" and nobody records it.' },
      { title: 'Escalation is inconsistent', body: 'Policy depends on who is working the account.' },
    ],
    helps: [
      { challenge: 'Email overload', product: 'Collections Agent', slug: 'collections', body: 'Draft, review and log in one place.' },
      { challenge: 'Lost promises', product: 'Collections Agent', slug: 'collections', body: 'Extract promise dates from replies and track them against the invoice.' },
      { challenge: 'Inconsistent escalation', product: 'Automated Dunning', slug: 'collections-campaigns', body: 'One escalation policy applied to every invoice.' },
    ],
    steps: stdSteps, results: [{ v: '1 click', l: 'to draft a follow-up' }, { v: '4', l: 'dunning stages' }, { v: '100%', l: 'human-approved' }],
    before: ['Emails written from scratch', 'Promises tracked in spreadsheets', 'Disputes found late', 'Escalation by gut feel', 'Collectors buried in busywork'],
    after: ['AI-drafted, human-approved emails', 'Promises extracted and tracked', 'Disputes flagged on reply', 'Consistent staged escalation', 'Collectors focus on exceptions'] },
  { slug: 'improve-cash-flow', group: 'Outcomes', nav: 'Improve Cash Flow', badge: 'Cash Flow', title: 'Make cash inflows', accent: 'predictable.',
    sub: 'Combine collections activity, promises and customer behaviour into one forward view of receipts, then act on the weeks that look thin.',
    challenges: [
      { title: 'Outflows are known, inflows are guessed', body: 'Payroll and rent are certain. Customer payments are optimistic.' },
      { title: 'Forecasts live in stale spreadsheets', body: 'By the time the model is updated, reality has moved.' },
      { title: 'Surprises force reactive decisions', body: 'Short weeks are discovered when it is too late to act.' },
    ],
    helps: [
      { challenge: 'Guessed inflows', product: 'AR Forecast', slug: 'forecasting', body: 'Predictions come from each customer\'s real payment history.' },
      { challenge: 'Stale models', product: 'AR Automation', slug: 'ar-automation', body: 'The forecast updates as soon as invoices or payments change.' },
      { challenge: 'Late surprises', product: 'Collections Agent', slug: 'collections', body: 'Target outreach at the invoices behind a weak week.' },
    ],
    steps: stdSteps, results: [{ v: '13 wks', l: 'rolling forecast' }, { v: 'Weekly', l: 'inflow buckets' }, { v: 'Live', l: 'always current' }],
    before: ['Inflows estimated by hand', 'Model rebuilt every Friday', 'No link between collections and forecast', 'Short weeks discovered late', 'Treasury plans on hope'],
    after: ['Inflows predicted from behaviour', 'Forecast updates automatically', 'Promises feed the forecast', 'Gaps visible weeks ahead', 'Treasury plans on evidence'] },
  { slug: 'scale-ar-operations', group: 'Outcomes', nav: 'Scale AR Operations', badge: 'Scale', title: 'Handle more invoices with', accent: 'the same team.',
    sub: 'Replace manual matching and chasing with workflows that scale with volume, so growth does not require a proportional hiring plan.',
    challenges: [
      { title: 'Volume outpaces headcount', body: 'Each new customer adds invoices, queries and payments.' },
      { title: 'Cash application backs up', body: 'Unapplied cash piles up and distorts aging.' },
      { title: 'Knowledge sits in people', body: 'Process lives in individual heads and personal spreadsheets.' },
    ],
    helps: [
      { challenge: 'Volume vs headcount', product: 'Collections Agent', slug: 'collections', body: 'AI first drafts remove the repetitive writing.' },
      { challenge: 'Cash application backlog', product: 'Cash Application Agent', slug: 'cash-application', body: 'Matching suggestions turn minutes of hunting into seconds of review.' },
      { challenge: 'Tribal knowledge', product: 'AR Automation', slug: 'ar-automation', body: 'Activity logs and worklists carry context between teammates.' },
    ],
    steps: stdSteps, results: [{ v: '4', l: 'matching strategies' }, { v: '300 → ∞', l: 'invoice capacity by plan' }, { v: '1', l: 'shared workspace' }],
    before: ['Hiring tracks invoice growth', 'Unapplied cash backlog', 'Process lives in spreadsheets', 'Onboarding takes weeks', 'Month-end crunch'],
    after: ['Automation absorbs growth', 'Cash applied as it arrives', 'Process lives in the platform', 'New collectors productive fast', 'Continuous close'] },
  { slug: 'reduce-bad-debt', group: 'Outcomes', nav: 'Reduce Bad Debt', badge: 'Bad Debt', title: 'Catch at-risk balances', accent: 'before they go bad.',
    sub: 'Surface the invoices drifting toward write-off with transparent risk scoring, early dispute flags and consistent escalation.',
    challenges: [
      { title: 'Old balances hide in the tail', body: 'The 90+ bucket grows while attention goes to new invoices.' },
      { title: 'Disputes stall silently', body: 'A disputed invoice with no owner never gets paid.' },
      { title: 'Escalation starts too late', body: 'By the time a final notice goes out, the customer has moved on.' },
    ],
    helps: [
      { challenge: 'The aging tail', product: 'AR Automation', slug: 'ar-automation', body: 'Aging buckets and risk scores keep old balances visible.' },
      { challenge: 'Silent disputes', product: 'Collections Agent', slug: 'collections', body: 'Replies are classified so disputes are flagged and owned.' },
      { challenge: 'Late escalation', product: 'Automated Dunning', slug: 'collections-campaigns', body: 'Staged escalation begins on day 1, not day 60.' },
    ],
    steps: stdSteps, results: [{ v: '90+', l: 'bucket always visible' }, { v: '0–100', l: 'transparent risk score' }, { v: 'Day 1', l: 'escalation starts' }],
    before: ['Aging tail ignored', 'Disputes lost in email', 'Final notices sent too late', 'Write-offs surprise finance', 'No risk ranking'],
    after: ['Tail reviewed weekly', 'Disputes tracked to resolution', 'Escalation starts early', 'Risk visible ahead of time', 'Risk-ranked worklists'] },
  { slug: 'gain-cash-visibility', group: 'Outcomes', nav: 'Gain Cash Visibility', badge: 'Visibility', title: 'See every dollar owed,', accent: 'and when it arrives.',
    sub: 'A single, current view of receivables, payments and expected cash for finance leaders who are tired of reconciling exports.',
    challenges: [
      { title: 'Data is scattered', body: 'Invoices in the ERP, promises in email, payments in the bank portal.' },
      { title: 'Reports are always stale', body: 'Every number needs a manual refresh and a caveat.' },
      { title: 'No shared source of truth', body: 'Finance, sales and leadership argue about which spreadsheet is right.' },
    ],
    helps: [
      { challenge: 'Scattered data', product: 'AR Automation', slug: 'ar-automation', body: 'One workspace for invoices, customers and activity.' },
      { challenge: 'Stale reports', product: 'AR Forecast', slug: 'forecasting', body: 'Always-current aging and forecast, no refresh ritual.' },
      { challenge: 'No source of truth', product: 'AI Assistant', slug: 'ai-assistant', body: 'Ask a question and get an answer grounded in the same data everyone sees.' },
    ],
    steps: stdSteps, results: [{ v: '1', l: 'source of truth' }, { v: 'Live', l: 'aging and DSO' }, { v: 'Plain English', l: 'questions answered' }],
    before: ['Five exports to reconcile', 'Numbers stale by the meeting', 'Competing spreadsheets', 'Questions take a day to answer', 'Leaders flying blind'],
    after: ['One live workspace', 'Always-current dashboards', 'Shared view for all teams', 'Answers in seconds', 'Leaders see the real picture'] },
  { slug: 'cfo', group: 'Roles', nav: 'For CFOs', badge: 'For CFOs', title: 'Working capital you can', accent: 'actually forecast.',
    sub: 'Give the finance org a defensible view of receivables risk and expected cash, with numbers you can trace back to individual invoices.',
    challenges: [
      { title: 'Cash timing is a black box', body: 'Board questions about next quarter\'s collections get a shrug and a spreadsheet.' },
      { title: 'DSO is a lagging number', body: 'By the time it moves, the damage is done.' },
      { title: 'Headcount pressure', body: 'Growth plans assume AR costs scale linearly.' },
    ],
    helps: [
      { challenge: 'Black-box cash timing', product: 'AR Forecast', slug: 'forecasting', body: '13 weeks of explainable, invoice-level predictions.' },
      { challenge: 'Lagging DSO', product: 'AR Automation', slug: 'ar-automation', body: 'Daily DSO and aging, not quarterly.' },
      { challenge: 'Headcount pressure', product: 'Collections Agent', slug: 'collections', body: 'AI-assisted workflows increase collector capacity.' },
    ],
    steps: stdSteps, results: [{ v: '13 wks', l: 'forecast horizon' }, { v: 'Daily', l: 'DSO' }, { v: 'Plain English', l: 'board answers' }],
    before: ['Forecast assembled by hand', 'DSO reviewed quarterly', 'AR cost grows with volume', 'Risk known after the fact', 'Static board slides'],
    after: ['Forecast always current', 'DSO tracked daily', 'Capacity grows with automation', 'Risk ranked in advance', 'Live answers on demand'] },
  { slug: 'controller', group: 'Roles', nav: 'For Controllers', badge: 'For Controllers', title: 'A cleaner close,', accent: 'with cash applied on time.',
    sub: 'Reduce unapplied cash, reconcile faster and keep aging accurate so the close does not hinge on a spreadsheet marathon.',
    challenges: [
      { title: 'Unapplied cash distorts aging', body: 'Payments sit unmatched while invoices look overdue.' },
      { title: 'Manual reconciliations', body: 'Matching is eyeball-and-spreadsheet work.' },
      { title: 'Audit trail gaps', body: 'It is hard to show who did what and when.' },
    ],
    helps: [
      { challenge: 'Unapplied cash', product: 'Cash Application Agent', slug: 'cash-application', body: 'Matching suggestions with reasons make application fast and reviewable.' },
      { challenge: 'Manual reconciliation', product: 'Cash Application Agent', slug: 'cash-application', body: 'Exact-cent arithmetic keeps balances tied out.' },
      { challenge: 'Audit gaps', product: 'AR Automation', slug: 'ar-automation', body: 'Activity logs record drafts, promises and notes against each invoice.' },
    ],
    steps: stdSteps, results: [{ v: '4', l: 'matching strategies' }, { v: 'Cents', l: 'exact reconciliation' }, { v: 'Full', l: 'activity trail' }],
    before: ['Cash applied in batches', 'Aging distorted by unapplied cash', 'Matches checked by eye', 'Thin audit trail', 'Close takes days'],
    after: ['Cash applied as it lands', 'Aging reflects reality', 'Matches scored with reasons', 'Every action logged', 'Faster, calmer close'] },
  { slug: 'ar-manager', group: 'Roles', nav: 'For AR Managers', badge: 'For AR Managers', title: 'A team that works the', accent: 'right invoices first.',
    sub: 'Give collectors a prioritised worklist, drafted follow-ups and a clear view of promises, so effort goes where it moves cash.',
    challenges: [
      { title: 'No clear priority', body: 'Everyone works their own list in their own order.' },
      { title: 'Repetitive writing', body: 'Hours disappear into near-identical emails.' },
      { title: 'Limited visibility into team activity', body: 'You can\'t see which accounts were touched this week.' },
    ],
    helps: [
      { challenge: 'No priority', product: 'AR Automation', slug: 'ar-automation', body: 'A single risk-ranked worklist for the team.' },
      { challenge: 'Repetitive writing', product: 'Collections Agent', slug: 'collections', body: 'AI-drafted follow-ups in one click.' },
      { challenge: 'Activity visibility', product: 'Automated Dunning', slug: 'collections-campaigns', body: 'Staged dunning shows what has been done and what is next.' },
    ],
    steps: stdSteps, results: [{ v: '1', l: 'shared worklist' }, { v: '1 click', l: 'to draft' }, { v: 'Every', l: 'touch logged' }],
    before: ['Personal spreadsheets', 'Emails from scratch', 'No view of touches', 'Promises forgotten', 'Reactive firefighting'],
    after: ['One ranked worklist', 'AI first drafts', 'Activity at a glance', 'Promises tracked', 'Proactive outreach'] },
  { slug: 'revenue-operations', group: 'Roles', nav: 'For Revenue Ops', badge: 'For Revenue Operations', title: 'Close the loop between', accent: 'bookings and cash.',
    sub: 'Give RevOps a live view of how invoiced revenue converts to collected cash, by customer, so forecasts and renewals reflect reality.',
    challenges: [
      { title: 'Bookings don\'t equal cash', body: 'A closed-won deal is not collected revenue.' },
      { title: 'Billing and collections are disconnected', body: 'Sales never sees which customers pay slowly.' },
      { title: 'Renewal risk hides in AR', body: 'Late payers are often the churn risks.' },
    ],
    helps: [
      { challenge: 'Bookings vs cash', product: 'AR Forecast', slug: 'forecasting', body: 'See when invoiced revenue will turn into cash.' },
      { challenge: 'Disconnected teams', product: 'AR Automation', slug: 'ar-automation', body: 'Customer payment behaviour in one place.' },
      { challenge: 'Hidden renewal risk', product: 'AI Assistant', slug: 'ai-assistant', body: 'Ask which customers are slowest to pay.' },
    ],
    steps: stdSteps, results: [{ v: 'By customer', l: 'payment behaviour' }, { v: '13 wks', l: 'cash view' }, { v: 'Live', l: 'always current' }],
    before: ['Bookings reported as success', 'Sales blind to payment behaviour', 'Slow payers surprise renewals', 'Manual billing reports', 'Siloed data'],
    after: ['Collected cash visible', 'Behaviour shared across teams', 'Renewal risk spotted early', 'Reports on demand', 'One shared view'] },
  { slug: 'saas', group: 'Industries', nav: 'For SaaS', badge: 'SaaS', title: 'Collections built for', accent: 'recurring revenue.',
    sub: 'Subscription businesses generate high invoice volume with small, regular balances. FlowForecast keeps that cadence visible and collectable.',
    challenges: [
      { title: 'High invoice counts', body: 'Monthly and annual invoices multiply quickly.' },
      { title: 'Involuntary churn', body: 'Late payments often signal expiring cards or lost champions.' },
      { title: 'Usage and true-up billing', body: 'Variable invoices make forecasting harder.' },
    ],
    helps: [
      { challenge: 'High volume', product: 'Automated Dunning', slug: 'collections-campaigns', body: 'Stage and draft in bulk.' },
      { challenge: 'Involuntary churn', product: 'Collections Agent', slug: 'collections', body: 'Early outreach keeps accounts from slipping away.' },
      { challenge: 'Variable billing', product: 'AR Forecast', slug: 'forecasting', body: 'Behaviour-based predictions adapt to real payment patterns.' },
    ],
    steps: stdSteps, results: [{ v: 'Bulk', l: 'drafting' }, { v: 'Early', l: 'outreach' }, { v: '13 wks', l: 'forecast' }],
    before: ['Hundreds of small invoices untracked', 'Churn from silent late payments', 'Forecast assumes due dates', 'Manual reminders', 'Limited segmentation'],
    after: ['Every invoice staged', 'Late payers caught early', 'Forecast from behaviour', 'Bulk AI drafts', 'Risk-ranked segments'] },
  { slug: 'manufacturing', group: 'Industries', nav: 'For Manufacturing', badge: 'Manufacturing', title: 'Large invoices, long terms,', accent: 'fewer surprises.',
    sub: 'Manufacturers carry big balances on long terms, where a single late payment moves the cash plan. FlowForecast keeps those exposures in sight.',
    challenges: [
      { title: 'Large concentrated balances', body: 'A few invoices make or break the month.' },
      { title: 'Long and varied terms', body: 'Net 60 and Net 90 hide lateness until it is expensive.' },
      { title: 'Partial and consolidated payments', body: 'Distributors pay in lumps that rarely match invoices.' },
    ],
    helps: [
      { challenge: 'Concentrated balances', product: 'AR Automation', slug: 'ar-automation', body: 'Balance size is part of the risk score, so big invoices surface first.' },
      { challenge: 'Long terms', product: 'AR Forecast', slug: 'forecasting', body: 'Per-customer behaviour accounts for how each distributor actually pays.' },
      { challenge: 'Lump-sum payments', product: 'Cash Application Agent', slug: 'cash-application', body: 'Combination matching resolves consolidated wires.' },
    ],
    steps: stdSteps, results: [{ v: 'Size-aware', l: 'risk scoring' }, { v: 'Any terms', l: '0 – 365 days' }, { v: 'Combined', l: 'payment matching' }],
    before: ['Big invoices lost in the list', 'Terms hide lateness', 'Lump payments matched by hand', 'Forecast ignores behaviour', 'Reactive to large late payments'],
    after: ['Big exposures ranked first', 'Lateness visible against terms', 'Combinations matched automatically', 'Forecast from behaviour', 'Proactive on large balances'] },
];
export const solutionBySlug = (s: string) => SOLUTIONS.find((x) => x.slug === s);
export const solutionHref = (s: Solution) => (s.group === 'Roles' ? `/for/${s.slug}` : `/solutions/${s.slug}`);

export const FAQ = [
  { tag: 'Setup', q: 'How long does it take to get started?', a: 'Minutes. Create an account, import a CSV of open invoices and your dashboard, worklist and forecast are populated immediately. There is no implementation project.' },
  { tag: 'Integrations', q: 'Does it work with our ERP?', a: 'Any ERP or billing system that can export invoices to CSV works today. Direct connectors for NetSuite, QuickBooks, Sage Intacct and others are on our roadmap, and we label them as planned rather than pretending they are live.' },
  { tag: 'AI', q: 'How accurate are the AI features?', a: 'AI is used for language tasks (drafting emails, reading replies and remittance documents) and every output is validated and shown to you for approval. Numbers such as matching, aging and the forecast are computed by deterministic code.' },
  { tag: 'Team', q: 'Will this replace our AR team?', a: 'No. FlowForecast removes repetitive drafting, matching and list-building so your team can spend its time on the conversations and exceptions that need judgement.' },
  { tag: 'Security', q: 'What about data security?', a: 'Your workspace is protected by Row Level Security in PostgreSQL, uploads are stored in a private bucket, secrets stay server-side and sessions are managed by Supabase Auth.' },
  { tag: 'Product', q: 'How is this different from our ERP\'s built-in collections?', a: 'ERPs record receivables; they rarely prioritise them. FlowForecast adds risk-ranked worklists, AI drafting, promise tracking, cash-application matching and a behaviour-based forecast on top of the data you already have.' },
  { tag: 'Pricing', q: 'How does pricing work?', a: 'Three paid plans at $47, $57 and $97, plus a free workspace for small books. Plans differ by invoice capacity and monthly AI credits. See the pricing page for details.' },
];

export const INTEGRATIONS: { name: string; status: 'Live' | 'Roadmap'; note: string; color: string }[] = [
  { name: 'CSV Import', status: 'Live', note: 'Invoices, customers', color: '#30a2e9' },
  { name: 'CSV Export', status: 'Live', note: 'Invoices, forecast', color: '#1b8bd3' },
  { name: 'Gemini', status: 'Live', note: 'AI drafting & reading', color: '#6c5ce7' },
  { name: 'Stripe', status: 'Live', note: 'Subscription billing', color: '#635bff' },
  { name: 'Supabase', status: 'Live', note: 'Auth, database, storage', color: '#1fa971' },
  { name: 'NetSuite', status: 'Roadmap', note: 'ERP connector', color: '#2c3e4a' },
  { name: 'QuickBooks', status: 'Roadmap', note: 'Accounting connector', color: '#2ca01c' },
  { name: 'Sage Intacct', status: 'Roadmap', note: 'ERP connector', color: '#00a870' },
  { name: 'Salesforce', status: 'Roadmap', note: 'CRM sync', color: '#00a1e0' },
  { name: 'Gmail', status: 'Roadmap', note: 'Reply ingestion', color: '#d93025' },
  { name: 'Outlook', status: 'Roadmap', note: 'Reply ingestion', color: '#0078d4' },
  { name: 'Slack', status: 'Roadmap', note: 'Alerts', color: '#611f69' },
];

export const POSTS = [
  { slug: 'how-to-calculate-dso', type: 'Guide', title: 'How to calculate DSO (and which version to trust)', date: '2026-11-04', read: '6 min',
    excerpt: 'Count-back, simple and best-possible DSO answer different questions. Here is how each is calculated and when to use it.',
    body: [
      'Days Sales Outstanding tells you how long, on average, it takes to turn an invoice into cash. It is the most quoted receivables metric and also the most frequently miscalculated.',
      '## The simple formula\nDivide accounts receivable by credit sales for the period and multiply by the number of days in the period. If you have $1.2M outstanding, $3.6M of credit sales in a 90-day window, DSO is 1.2 / 3.6 × 90 = 30 days.',
      '## Why count-back is better for growing companies\nThe simple formula blends old and new sales. Count-back DSO instead works backwards from the most recent period, consuming sales invoice by invoice until it has "explained" the receivables balance. It reacts faster to changes and is less distorted by seasonality.',
      '## Best Possible DSO and the gap\nBest Possible DSO uses only current (not past due) receivables. The difference between DSO and Best Possible DSO is your delinquent DSO: the days you lose purely to lateness. That is the number collections can actually move.',
      '## What FlowForecast reports\nThe dashboard shows a 90-day count-back style DSO (open AR divided by trailing 90-day invoiced sales, scaled to days). It updates as soon as invoices or payments change.',
    ] },
  { slug: 'ar-follow-up-cadence', type: 'Guide', title: 'A follow-up cadence that gets invoices paid', date: '2026-10-21', read: '5 min',
    excerpt: 'Why the first reminder should go before the due date, and how to escalate without damaging the relationship.',
    body: [
      'Most late invoices are not disputes. They are invoices that fell between two other priorities in someone else\'s week. A good cadence makes paying you the easy next action.',
      '## Before the due date\nA short heads-up with the invoice, amount, due date and payment instructions removes the most common excuse: "I never received it."',
      '## Day 1 to 14\nA friendly reminder. Assume good faith, ask whether anything is blocking payment and offer to resend documents.',
      '## Day 15 to 30\nA firmer message that references earlier contact, asks for a committed payment date and names a specific person who can help.',
      '## Day 30 and beyond\nFinal-notice language, a call, and an internal escalation to the account owner. Record every promise date; a promise that is tracked is a promise that gets kept.',
      '## Automating without losing the human\nDrafts can be generated per stage, but a person should approve what is sent, especially for large or sensitive accounts.',
    ] },
  { slug: 'cash-application-matching', type: 'Guide', title: 'Cash application: the four ways a payment matches an invoice', date: '2026-10-07', read: '5 min',
    excerpt: 'Reference numbers, exact amounts, combinations and partials. A tour of how payments find their invoices.',
    body: [
      'Applying cash is the quiet bottleneck of the close. A payment lands in the bank, and someone has to work out what it paid for.',
      '## 1. Reference match\nThe remittance names invoice numbers. When those invoices sum to the payment, confidence is very high.',
      '## 2. Exact amount\nA payment equal to exactly one open invoice for that customer is almost always that invoice.',
      '## 3. Combination match\nConsolidated payments cover several invoices. Searching combinations of open invoices that sum exactly to the payment resolves most of these.',
      '## 4. Partial and short pays\nWhen nothing ties out, apply oldest-first and flag the remaining balance for investigation, rather than guessing.',
      '## Why we keep AI out of the arithmetic\nLanguage models are excellent at reading a messy remittance PDF and poor at guaranteeing that cents add up. FlowForecast uses AI to read and deterministic code to allocate.',
    ] },
  { slug: 'building-a-13-week-ar-forecast', type: 'Report', title: 'Building a 13-week AR forecast from payment behaviour', date: '2026-09-18', read: '7 min',
    excerpt: 'Why due dates are a poor predictor of cash, and how customer history and promises make a better one.',
    body: [
      'A receivables forecast that assumes everyone pays on the due date is a hopeful forecast. Customers have habits.',
      '## Start with behaviour\nFor each customer, compute the average number of days they pay after the due date, using paid invoices. That is the baseline shift for their open invoices.',
      '## Layer in promises\nA committed payment date beats a statistical guess. Promise-backed invoices should override the baseline.',
      '## Handle the tail\nOverdue invoices with no signal need an assumption. We assume they land within a week, and show the basis, so finance can challenge it.',
      '## Present it weekly\nThirteen weekly buckets match how treasury plans, and show exposure beyond the horizon separately.',
    ] },
  { slug: 'ar-team-sizing-guide', type: 'Guide', title: 'How big should your AR team be?', date: '2026-09-02', read: '4 min',
    excerpt: 'A practical way to estimate collector capacity from invoice volume and account complexity.',
    body: [
      'There is no universal collector-to-invoice ratio, but there is a sensible way to estimate one.',
      '## Capacity drivers\nMonthly invoice count, share of accounts that need manual touch, average handling time per touch and the proportion of effort spent on cash application versus follow-up.',
      '## A simple model\nMultiply invoices by the touch rate and handling time to get monthly hours, then divide by productive hours per collector. Our AR Team Sizing tool does exactly this.',
      '## What automation changes\nDrafting, matching and prioritisation are the repeatable parts. Reducing handling time per touch is the fastest way to raise capacity.',
    ] },
  { slug: 'working-capital-and-dso', type: 'News', title: 'What a day of DSO is worth', date: '2026-08-12', read: '3 min',
    excerpt: 'A quick way to size the cash locked up by every day of receivables, with our ROI calculator as a companion.',
    body: [
      'Every day of DSO represents one day of revenue sitting in someone else\'s bank account.',
      '## The arithmetic\nAnnual revenue divided by 365 is your daily revenue. For a $50M business that is about $137K per day. Reducing DSO by five days releases roughly $685K.',
      '## Cost of delay\nTrapped cash carries a cost: interest on borrowing or the return on the investments you could have made.',
      '## Estimate yours\nUse the ROI calculator on our site to model conservative, average and best-in-class improvements. Results are estimates, not promises.',
    ] },
];
export const postBySlug = (s: string) => POSTS.find((p) => p.slug === s);

export const HELP = [
  { id: 'getting-started', title: 'Getting started', body: ['Create an account, then open **Invoices** and import a CSV. Required columns: `invoice_number`, `customer`, `amount`, `issue_date`, `due_date`. Optional: `customer_email`, `payment_terms`, `status`, `paid_date`.', 'After import, your **Overview** shows aging buckets, DSO and the riskiest invoices.'] },
  { id: 'importing', title: 'Importing invoices', body: ['Download the template from the Invoices page. Dates must be `YYYY-MM-DD`. Customers are created automatically from the `customer` column and reused on later imports.', 'Duplicate invoice numbers are updated rather than duplicated.'] },
  { id: 'collections', title: 'Working collections', body: ['Open **Collections** to see invoices ranked by risk. Select one, choose a tone and generate a draft. Paste a customer reply to extract a promise-to-pay.', 'Each draft or extraction uses one AI credit.'] },
  { id: 'cash-application', title: 'Applying cash', body: ['In **Cash Application**, record a payment or upload a remittance document (PDF, PNG or JPG). Review the suggested allocation, its confidence and reasons, then click Apply.', 'Applying updates invoice balances and status immediately.'] },
  { id: 'forecast', title: 'Reading the forecast', body: ['The forecast predicts a pay date per invoice: promise date first, then the customer\'s average days-late, then the portfolio average, then due date. Overdue invoices with no signal are assumed to pay within seven days.'] },
  { id: 'billing', title: 'Plans and billing', body: ['Upgrade from **Billing**. Checkout is handled by Stripe. Your plan is activated when Stripe confirms payment to our webhook, not when you return to the site, so it can take a few moments.'] },
  { id: 'credits', title: 'AI credits', body: ['Plans include monthly AI credits that reset on the first of each month (UTC). Usage is shown on the Billing page.'] },
];
