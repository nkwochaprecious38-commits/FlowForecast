// Decorative, data-free illustrations (SVG). No fabricated numbers.
export function ForecastArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 260" className={className} fill="none" aria-hidden>
      <defs>
        <linearGradient id="fa" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#30a2e9" stopOpacity=".35" /><stop offset="1" stopColor="#30a2e9" stopOpacity="0" /></linearGradient>
        <linearGradient id="fb" x1="0" x2="1"><stop offset="0" stopColor="#2563eb" /><stop offset="1" stopColor="#22d3ee" /></linearGradient>
      </defs>
      {[40, 90, 140, 190].map((y) => <line key={y} x1="20" x2="500" y1={y} y2={y} stroke="currentColor" strokeOpacity=".08" />)}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => <rect key={i} x={30 + i * 36} y={230 - [34, 52, 40, 66, 58, 80, 72, 96, 88, 110, 102, 124, 118][i]} width="18" rx="4" height={[34, 52, 40, 66, 58, 80, 72, 96, 88, 110, 102, 124, 118][i]} fill="currentColor" fillOpacity=".09" />)}
      <path d="M20 200 C70 190 100 170 140 160 S210 150 250 120 S330 100 370 80 S450 50 500 30 V240 H20Z" fill="url(#fa)" />
      <path d="M20 200 C70 190 100 170 140 160 S210 150 250 120 S330 100 370 80 S450 50 500 30" stroke="url(#fb)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="500" cy="30" r="7" fill="#22d3ee" /><circle cx="500" cy="30" r="14" fill="#22d3ee" fillOpacity=".2" />
    </svg>
  );
}
export function MatchArt({ className = '' }: { className?: string }) {
  const rows = [30, 80, 130, 180];
  return (
    <svg viewBox="0 0 520 240" className={className} fill="none" aria-hidden>
      {rows.map((y, i) => (<g key={y}>
        <rect x="20" y={y} width="170" height="36" rx="10" fill="currentColor" fillOpacity=".07" /><rect x="34" y={y + 14} width={[90, 70, 100, 60][i]} height="8" rx="4" fill="currentColor" fillOpacity=".25" />
        <rect x="330" y={y} width="170" height="36" rx="10" fill="currentColor" fillOpacity=".07" /><rect x="344" y={y + 14} width={[80, 110, 60, 90][i]} height="8" rx="4" fill="currentColor" fillOpacity=".25" />
        <path d={`M190 ${y + 18} C260 ${y + 18} 260 ${rows[(i + 1) % 4] + 18} 330 ${rows[(i + 1) % 4] + 18}`} stroke="#30a2e9" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={i === 3 ? '4 6' : '0'} />
        <circle cx="190" cy={y + 18} r="5" fill="#30a2e9" /><circle cx="330" cy={rows[(i + 1) % 4] + 18} r="5" fill="#22d3ee" />
      </g>))}
    </svg>
  );
}
export function InboxArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 240" className={className} fill="none" aria-hidden>
      <rect x="40" y="20" width="440" height="200" rx="18" fill="currentColor" fillOpacity=".06" />
      <rect x="64" y="44" width="150" height="10" rx="5" fill="currentColor" fillOpacity=".3" />
      <rect x="64" y="70" width="392" height="8" rx="4" fill="currentColor" fillOpacity=".15" /><rect x="64" y="90" width="340" height="8" rx="4" fill="currentColor" fillOpacity=".15" /><rect x="64" y="110" width="372" height="8" rx="4" fill="currentColor" fillOpacity=".15" />
      <rect x="64" y="150" width="220" height="48" rx="12" fill="#30a2e9" fillOpacity=".15" stroke="#30a2e9" strokeOpacity=".5" />
      <path d="M82 174l8 8 16-18" stroke="#30a2e9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><rect x="120" y="166" width="140" height="8" rx="4" fill="#30a2e9" fillOpacity=".6" /><rect x="120" y="182" width="90" height="6" rx="3" fill="#30a2e9" fillOpacity=".35" />
      <rect x="330" y="160" width="126" height="30" rx="15" fill="#30a2e9" /><rect x="350" y="171" width="86" height="8" rx="4" fill="#fff" fillOpacity=".9" />
    </svg>
  );
}

// Illustrated (not photographic) portraits of finance-team members. Decorative only: no names, quotes or claims attached.
function Person({ skin, hair, shirt, bg, long = false, glasses = false }: { skin: string; hair: string; shirt: string; bg: string; long?: boolean; glasses?: boolean }) {
  return (
    <svg viewBox="0 0 240 280" role="img" aria-label="Illustration of a finance team member" className="h-full w-full">
      <rect width="240" height="280" fill={bg} />
      {long && <path d="M62 120c0-52 28-78 58-78s58 26 58 78v70H62z" fill={hair} />}
      <path d="M30 280c0-52 38-82 90-82s90 30 90 82z" fill={shirt} />
      <path d="M104 190h32v28c-10 8-22 8-32 0z" fill={skin} />
      <ellipse cx="120" cy="124" rx="43" ry="50" fill={skin} />
      {!long && <path d="M76 116c-4-44 22-64 48-64 28 0 46 22 42 64-10-22-24-30-46-30s-34 8-44 30z" fill={hair} />}
      {long && <path d="M77 112c8-30 26-42 46-42s36 12 42 42c-14-14-28-20-44-20s-30 6-44 20z" fill={hair} />}
      <circle cx="104" cy="128" r="3.6" fill="#1b2630" /><circle cx="136" cy="128" r="3.6" fill="#1b2630" />
      {glasses && <g fill="none" stroke="#1b2630" strokeWidth="2.5"><rect x="88" y="117" width="31" height="22" rx="8" /><rect x="121" y="117" width="31" height="22" rx="8" /><path d="M119 128h2" /></g>}
      <path d="M106 152c8 7 20 7 28 0" fill="none" stroke="#1b2630" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function TeamPortraits({ className = '' }: { className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-4 ${className}`}>
      <div className="aspect-[6/7] overflow-hidden rounded-2xl"><Person skin="#c98f6b" hair="#1d1612" shirt="#30a2e9" bg="#d7eefe" long /></div>
      <div className="mt-8 aspect-[6/7] overflow-hidden rounded-2xl"><Person skin="#8d5a3b" hair="#0f0d0c" shirt="#2c3e4a" bg="#eef3f6" glasses /></div>
    </div>
  );
}
