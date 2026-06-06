import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer,
  } from "recharts";
  
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div className="bg-[color:var(--surface)] border border-[color:var(--border)] rounded-xl shadow-[var(--shadow-sm)] px-3 py-2 text-xs">
          <p className="text-[color:var(--text-faint)] mb-1">{label}</p>
          <p className="font-bold text-[color:var(--accent)]">৳ {payload[0].value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };
  
  export default function RevenueChart({ data = [] }) {
    return (
      <div className="bg-[color:var(--surface)] rounded-2xl p-5 shadow-[var(--shadow-xs)] border border-[color:var(--border)]">
          <h3 className="font-semibold text-[color:var(--text)] mb-4 text-sm">Revenue — Last 7 Days</h3>
        {data.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-[color:var(--text-faint)] text-sm">No data yet</div>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.35)" />
              <XAxis dataKey="_id" tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} width={50}
                tickFormatter={(v) => `৳${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#f97316"
                strokeWidth={2} fill="url(#revenueGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    );
  }
  