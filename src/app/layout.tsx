import type { Metadata, Viewport } from 'next';
import './globals.css';

const site = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: 'FlowForecast | AI Receivables & Cash Forecasting', template: '%s | FlowForecast' },
  description:
    'FlowForecast turns open invoices into forecastable cash. AI-assisted collections, cash application and a 13-week AR forecast in one workspace.',
  icons: { icon: '/favicon-64.png', apple: '/favicon-64.png' },
  openGraph: { title: 'FlowForecast', description: 'Turn revenue into cash, faster.', images: ['/logo.png'], type: 'website' },
};
export const viewport: Viewport = { themeColor: '#0a0a0a', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
