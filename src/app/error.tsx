'use client';
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (<div className="grid min-h-[60vh] place-items-center px-6 text-center"><div><h1 className="text-3xl font-bold">Something went wrong</h1><p className="mt-3 text-muted">An unexpected error occurred. Please try again.</p><button onClick={reset} className="mt-6 rounded-full bg-brand px-6 py-3 font-semibold text-white">Try again</button></div></div>);
}
