'use client';
import { Download } from 'lucide-react';
import Papa from 'papaparse';
import { btn2Cls } from './ui';
export function ExportButton({ rows, name, label = 'Export CSV' }: { rows: object[]; name: string; label?: string }) {
  return <button className={btn2Cls} onClick={() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([Papa.unparse(rows)], { type: 'text/csv' })); a.download = name; a.click(); URL.revokeObjectURL(a.href); }}><Download className="h-4 w-4" />{label}</button>;
}
