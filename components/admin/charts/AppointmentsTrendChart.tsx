"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AppointmentsTrendChart({
  data,
}: {
  data: { date: string; count: number }[];
}) {
  const formatted = data.map((d) => ({
    ...d,
    label: new Date(d.date + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={formatted} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="appointmentsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#1B4332" stopOpacity={0.35} />
            <stop offset="95%" stopColor="#1B4332" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-admin-border dark:text-admin-border-dark" opacity={0.5} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: "currentColor" }}
          className="text-admin-muted dark:text-admin-muted-dark"
          interval={4}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          allowDecimals={false}
          tick={{ fontSize: 11, fill: "currentColor" }}
          className="text-admin-muted dark:text-admin-muted-dark"
          tickLine={false}
          axisLine={false}
          width={30}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 12,
            border: "1px solid #E4E7EC",
            fontSize: 13,
          }}
          labelFormatter={(label) => `${label}`}
          formatter={(value) => [String(value), "Requests"]}
        />
        <Area
          type="monotone"
          dataKey="count"
          stroke="#1B4332"
          strokeWidth={2}
          fill="url(#appointmentsFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
