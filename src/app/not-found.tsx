import Link from 'next/link';
export default function NotFound() {
  return (<div className="grid min-h-screen place-items-center bg-night px-6 text-center text-white"><div><p className="eyebrow">404</p><h1 className="mt-4 text-5xl font-bold">Page not found</h1><p className="mt-4 text-[#8fa1ad]">The page you were looking for doesn&apos;t exist.</p><Link href="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-brand px-8 font-semibold">Back home</Link></div></div>);
}
