import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { quarter: 'Q1 2025', online: 420, retail: 310 },
  { quarter: 'Q2 2025', online: 465, retail: 298 },
  { quarter: 'Q3 2025', online: 512, retail: 284 },
  { quarter: 'Q4 2025', online: 630, retail: 352 },
  { quarter: 'Q1 2026', online: 548, retail: 266 },
  { quarter: 'Q2 2026', online: 587, retail: 259 },
  { quarter: 'Q3 2026', online: 641, retail: 247 },
  { quarter: 'Q4 2026', online: 772, retail: 305 },
];

export default function Chart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="quarter" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="online" name="Online" stackId="sales" fill="#2563eb" />
        <Bar dataKey="retail" name="Retail" stackId="sales" fill="#f97316" />
      </BarChart>
    </ResponsiveContainer>
  );
}
