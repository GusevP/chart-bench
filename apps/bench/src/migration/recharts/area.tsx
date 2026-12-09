import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { date: '2026-01-05', sessions: 1240 },
  { date: '2026-01-12', sessions: 1385 },
  { date: '2026-01-19', sessions: 1302 },
  { date: '2026-01-26', sessions: 1518 },
  { date: '2026-02-02', sessions: 1647 },
  { date: '2026-02-09', sessions: 1590 },
  { date: '2026-02-16', sessions: 1723 },
  { date: '2026-02-23', sessions: 1866 },
];

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

export default function Chart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" tickFormatter={formatDate} />
        <YAxis />
        <Tooltip labelFormatter={label => formatDate(String(label))} />
        <Area type="monotone" dataKey="sessions" name="Sessions" stroke="#2563eb" fill="#93c5fd" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
