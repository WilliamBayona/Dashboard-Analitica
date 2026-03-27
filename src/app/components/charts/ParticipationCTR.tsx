import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useId } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";

const data = [
  { date: "Mar 1",  users: 4020,  ctr: 4.2 },
  { date: "Mar 3",  users: 5300,  ctr: 4.5 },
  { date: "Mar 5",  users: 5250,  ctr: 4.3 },
  { date: "Mar 7",  users: 7000,  ctr: 4.8 },
  { date: "Mar 9",  users: 8200,  ctr: 5.0 },
  { date: "Mar 11", users: 8200,  ctr: 4.9 },
  { date: "Mar 13", users: 10000, ctr: 5.2 },
  { date: "Mar 15", users: 11700, ctr: 5.5 },
  { date: "Mar 17", users: 11500, ctr: 5.4 },
  { date: "Mar 19", users: 13300, ctr: 5.6 },
  { date: "Mar 21", users: 15100, ctr: 5.9 },
  { date: "Mar 23", users: 15000, ctr: 5.7 },
  { date: "Mar 25", users: 17000, ctr: 6.1 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const users = payload.find((p: any) => p.dataKey === "users");
    const ctr   = payload.find((p: any) => p.dataKey === "ctr");
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-md text-xs min-w-[180px]">
        <p className="text-slate-700 mb-2" style={{ fontWeight: 600 }}>{label}</p>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#6366f1" }} />
          <span className="text-slate-500 flex-1">Usuarios activos</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>
            {users?.value?.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#10b981" }} />
          <span className="text-slate-500 flex-1">CTR</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>
            {ctr?.value?.toFixed(1)}%
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export function ParticipationCTR() {
  const uid = useId().replace(/:/g, "");
  const gradId = `gradUsers-ctr-${uid}`;

  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
              Participación vs. tasa de clics (CTR)
            </CardTitle>
            <CardDescription className="text-xs text-slate-400 mt-0.5">
              Volumen de usuarios activos · CTR % · diario
            </CardDescription>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: "#6366f1" }} />
              <span className="text-xs text-slate-500">Usuarios activos</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 rounded-full" style={{ backgroundColor: "#10b981" }} />
              <span className="text-xs text-slate-500">CTR %</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <ResponsiveContainer width="100%" height={200}>
          <ComposedChart
            id={`participation-ctr-${uid}`}
            data={data}
            margin={{ top: 4, right: 28, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#6366f1" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />

            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              interval={2}
            />
            {/* Left axis — Active Users */}
            <YAxis
              yAxisId="left"
              orientation="left"
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            {/* Right axis — CTR % */}
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[3, 7]}
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v.toFixed(1)}%`}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Area — users volume */}
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="users"
              stroke="#6366f1"
              strokeWidth={2}
              fill={`url(#${gradId})`}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
            {/* Line — CTR */}
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="ctr"
              stroke="#10b981"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0, fill: "#10b981" }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
