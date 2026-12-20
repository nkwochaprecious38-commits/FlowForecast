import Link from 'next/link';
export function Logo({ dark = true, className = 'h-12' }: { dark?: boolean; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <Link href="/" aria-label="FlowForecast home" className="inline-flex"><img src={dark ? '/logo-dark.png' : '/logo.png'} alt="FlowForecast" className={className} /></Link>;
}
