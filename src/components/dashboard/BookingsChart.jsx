import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[color:var(--surface)] border border-[color:var(--border)] rounded-xl shadow-[var(--shadow-sm)] px-3 py-2 text-xs">
        <p className="text-[color:var(--text-faint)] mb-1">{label}</p>
        <p className="font-bold text-sky-500">{payload[0].value} bookings</p>
      </div>
    );
  }
  return null;
};

export default function BookingsChart({ data = [] }) {
  return (
      <div className="bg-[color:var(--surface)] rounded-2xl p-5 shadow-[var(--shadow-xs)] border border-[color:var(--border)]">
      <h3 className="font-semibold text-[color:var(--text)] mb-4 text-sm">Bookings — Last 7 Days</h3>
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-[color:var(--text-faint)] text-sm">No data yet</div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.35)" />
            <XAxis dataKey="_id" tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} width={30} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="count" fill="#38bdf8" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
