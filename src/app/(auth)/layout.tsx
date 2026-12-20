import Link from 'next/link';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <aside className="grid-bg relative hidden flex-col justify-between overflow-hidden bg-night p-12 text-white lg:flex">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_30%_0%,rgba(48,162,233,0.22),transparent)]" />
        <Link href="/" className="relative">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo-dark.png" alt="FlowForecast" className="h-14 w-auto" /></Link>
        <div className="relative">
          <h2 className="max-w-md text-4xl font-bold leading-tight">Turn revenue into <span className="text-brand">cash</span>. Reinvest in growth faster.</h2>
          <p className="mt-5 max-w-md text-lg text-[#8fa1ad]">Collections, cash application and a 13-week forecast in one workspace.</p>
        </div>
        <p className="relative text-sm text-[#6f808c]">© {new Date().getFullYear()} FlowForecast</p>
      </aside>
      <main className="flex items-center justify-center bg-white px-5 py-12 sm:px-10">
        <div className="w-full max-w-[420px]">
          <Link href="/" className="mb-10 block lg:hidden">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo.png" alt="FlowForecast" className="h-14 w-auto" /></Link>
          {children}
        </div>
      </main>
    </div>
  );
}
