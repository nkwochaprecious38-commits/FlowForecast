'use client';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { money } from '@/lib/ar';

const tip = { contentStyle: { borderRadius: 10, border: '1px solid #e3e3e3', fontSize: 13 } };
const compact = (v: number) => money(v, true);

export function AgingChart({ data }: { data: { label: string; amount: number }[] }) {
  const colors = ['#30a2e9', '#7cc4f2', '#fbbf24', '#fb923c', '#ef4444'];
  return (
    <div className="h-64" role="img" aria-label="Aging buckets chart">
      <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ left: -10, top: 8 }}><CartesianGrid vertical={false} stroke="#eee" /><XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} /><YAxis tickFormatter={compact} tickLine={false} axisLine={false} fontSize={12} width={64} /><Tooltip {...tip} formatter={(v) => money(Number(v))} cursor={{ fill: '#f5f5f5' }} /><Bar dataKey="amount" radius={[6, 6, 0, 0]}>{data.map((_, i) => <Cell key={i} fill={colors[i]} />)}</Bar></BarChart></ResponsiveContainer>
    </div>
  );
}
export function ForecastChart({ data, height = 288 }: { data: { label: string; forecast: number }[]; height?: number }) {
  return (
    <div style={{ height }} role="img" aria-label="13-week forecast chart">
      <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ left: -10, top: 8 }}><CartesianGrid vertical={false} stroke="#eee" /><XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={11} interval={0} angle={-30} textAnchor="end" height={46} /><YAxis tickFormatter={compact} tickLine={false} axisLine={false} fontSize={12} width={64} /><Tooltip {...tip} formatter={(v) => [money(Number(v)), 'Expected']} cursor={{ fill: '#f5f5f5' }} /><Bar dataKey="forecast" fill="#30a2e9" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
    </div>
  );
}
