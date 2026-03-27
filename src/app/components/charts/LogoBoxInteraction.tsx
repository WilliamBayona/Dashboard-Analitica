import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useId } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";

const data = [
  { day: "Mar 1", logo: 1820, box: 980 },
  { day: "Mar 4", logo: 2340, box: 1250 },
  { day: "Mar 7", logo: 2100, box: 1420 },
  { day: "Mar 10", logo: 2780, box: 1680 },
  { day: "Mar 13", logo: 3200, box: 1920 },
  { day: "Mar 16", logo: 2950, box: 2100 },
  { day: "Mar 19", logo: 3620, box: 2350 },
  { day: "Mar 22", logo: 4180, box: 2580 },
  { day: "Mar 25", logo: 3950, box: 2820 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-md text-xs">
        <p className="text-slate-700 mb-1.5" style={{ fontWeight: 600 }}>{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-slate-500">{p.name === "logo" ? "Logo" : "Caja de producto"}</span>
            <span className="ml-auto text-slate-800" style={{ fontWeight: 600 }}>{p.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function LogoBoxInteraction() {
  const uid = useId().replace(/:/g, "");
  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
              Interacción logo vs. caja
            </CardTitle>
            <CardDescription className="text-xs text-slate-400 mt-0.5">
              Clics diarios en elementos físicos de pantalla
            </CardDescription>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-sm bg-blue-500" />
              <span className="text-xs text-slate-500">Logo</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-sm bg-violet-400" />
              <span className="text-xs text-slate-500">Caja de producto</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart id={`logo-box-chart-${uid}`} data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barGap={3}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              interval={1}
            />
            <YAxis
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8fafc" }} />
            <Bar dataKey="logo" name="logo" fill="#3b82f6" radius={[3, 3, 0, 0]} maxBarSize={28} />
            <Bar dataKey="box" name="box" fill="#a78bfa" radius={[3, 3, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}