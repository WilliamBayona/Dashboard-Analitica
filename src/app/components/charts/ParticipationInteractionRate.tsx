import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useId } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";

const data = [
  { date: "Mar 1",  users: 4020,  rate: 2.1 },
  { date: "Mar 3",  users: 5300,  rate: 2.3 },
  { date: "Mar 5",  users: 5250,  rate: 2.2 },
  { date: "Mar 7",  users: 7000,  rate: 2.5 },
  { date: "Mar 9",  users: 8200,  rate: 2.6 },
  { date: "Mar 11", users: 8200,  rate: 2.4 },
  { date: "Mar 13", users: 10000, rate: 2.7 },
  { date: "Mar 15", users: 11700, rate: 2.9 },
  { date: "Mar 17", users: 11500, rate: 2.8 },
  { date: "Mar 19", users: 13300, rate: 3.0 },
  { date: "Mar 21", users: 15100, rate: 3.2 },
  { date: "Mar 23", users: 15000, rate: 3.1 },
  { date: "Mar 25", users: 17000, rate: 3.4 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const users = payload.find((p: any) => p.dataKey === "users");
    const rate  = payload.find((p: any) => p.dataKey === "rate");
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-md text-xs min-w-[180px]">
        <p className="text-slate-700 mb-2" style={{ fontWeight: 600 }}>{label}</p>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#3b82f6" }} />
          <span className="text-slate-500 flex-1">Usuarios activos</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>
            {users?.value?.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#f59e0b" }} />
          <span className="text-slate-500 flex-1">Interacciones / usuario</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>
            {rate?.value?.toFixed(1)}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export function ParticipationInteractionRate() {
  const uid = useId().replace(/:/g, "");
  const gradId = `gradUsers-ir-${uid}`;

  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
              Participación vs. tasa de interacción
            </CardTitle>
            <CardDescription className="text-xs text-slate-400 mt-0.5">
              Volumen de usuarios activos · interacciones por usuario · diario
            </CardDescription>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: "#3b82f6" }} />
              <span className="text-xs text-slate-500">Usuarios activos</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 rounded-full" style={{ backgroundColor: "#f59e0b" }} />
              <span className="text-xs text-slate-500">Tasa de interacción</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <ResponsiveContainer width="100%" height={200}>
          <ComposedChart
            id={`participation-ir-${uid}`}
            data={data}
            margin={{ top: 4, right: 28, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#3b82f6" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />

            {/* Left axis — Active Users */}
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              interval={2}
            />
            <YAxis
              yAxisId="left"
              orientation="left"
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            {/* Right axis — Interaction Rate */}
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[1.5, 4]}
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v.toFixed(1)}`}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Area — users volume */}
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="users"
              stroke="#3b82f6"
              strokeWidth={2}
              fill={`url(#${gradId})`}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
            {/* Line — interaction rate */}
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="rate"
              stroke="#f59e0b"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0, fill: "#f59e0b" }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
