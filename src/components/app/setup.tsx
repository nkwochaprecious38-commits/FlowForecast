export function SetupNeeded({ email }: { email: string }) {
  return (
    <div className="grid min-h-screen place-items-center bg-[#f6f8fa] p-6">
      <div className="max-w-xl rounded-2xl border border-ink/10 bg-white p-8">
        <h1 className="text-2xl font-bold">One-time database setup needed</h1>
        <p className="mt-3 text-muted">You&apos;re signed in as {email}, but the FlowForecast tables have not been created in this Supabase project yet.</p>
        <ol className="mt-5 list-decimal space-y-2 pl-5 text-[15px]">
          <li>Open your Supabase project → <strong>SQL Editor</strong>.</li>
          <li>Paste the contents of <code className="rounded bg-mist px-1.5">supabase/migrations/0001_init.sql</code> from the repository and click <strong>Run</strong>.</li>
          <li>Reload this page.</li>
        </ol>
        <form action="/auth/signout" method="post" className="mt-6"><button className="rounded-lg border border-ink/15 px-4 py-2 text-sm font-semibold">Sign out</button></form>
      </div>
    </div>
  );
}
