import { Users, Camera, MousePointerClick, Percent, ShoppingBag, Clock3, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { ResponsiveContainer, AreaChart, Area, Tooltip } from "recharts";
import { useId } from "react";

const spark24h = [42, 55, 48, 70, 65, 80, 88, 76, 90, 84, 95, 78, 88, 92, 86, 100, 94, 110, 105, 98, 112, 120, 115, 128];
const sparkCamera = [30, 42, 38, 55, 50, 62, 70, 58, 72, 68, 80, 65, 75, 82, 78, 90, 85, 95, 92, 88, 100, 108, 103, 112];
const sparkInteractions = [80, 95, 88, 110, 102, 125, 118, 105, 130, 122, 140, 115, 132, 145, 138, 155, 148, 162, 158, 145, 168, 175, 170, 182];
const sparkCTR = [3.2, 3.8, 3.5, 4.2, 3.9, 4.5, 4.3, 4.0, 4.7, 4.4, 4.9, 4.6, 4.8, 5.1, 4.9, 5.3, 5.0, 5.2, 5.1, 4.8, 5.4, 5.6, 5.3, 5.7];
const sparkRedirect = [12, 18, 15, 24, 20, 28, 25, 22, 30, 26, 34, 28, 32, 36, 33, 40, 37, 42, 39, 36, 44, 48, 45, 50];
const sparkTimeInApp = [5.2, 5.4, 5.1, 5.6, 5.5, 5.8, 5.7, 5.9, 6.0, 5.8, 6.1, 6.0, 6.2, 6.1, 6.3, 6.2, 6.4, 6.5, 6.3, 6.4, 6.6, 6.5, 6.7, 6.8];

function toSparkData(values: number[]) {
  return values.map((v, i) => ({ h: i, v }));
}

interface SparklineProps {
  data: number[];
  color: string;
}

function Sparkline({ data, color }: SparklineProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `grad-${uid}`;
  const d = toSparkData(data);
  return (
    <ResponsiveContainer width="100%" height={40}>
      <AreaChart id={`sparkline-${uid}`} data={d} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.15} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={1.5}
          fill={`url(#${gradId})`}
          dot={false}
          isAnimationActive={false}
        />
        <Tooltip
          contentStyle={{ display: "none" }}
          cursor={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

const kpis = [
  {
    label: "Usuarios activos",
    value: "124,853",
    change: "+12.4%",
    positive: true,
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    sparkColor: "#3b82f6",
    sparkData: spark24h,
    sub: "vs. período anterior",
  },
  {
    label: "Aperturas de AI Camera",
    value: "89,231",
    change: "+8.1%",
    positive: true,
    icon: Camera,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    sparkColor: "#7c3aed",
    sparkData: sparkCamera,
    sub: "vs. período anterior",
  },
  {
    label: "Interacciones totales",
    value: "342,104",
    change: "+23.7%",
    positive: true,
    icon: MousePointerClick,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    sparkColor: "#10b981",
    sparkData: sparkInteractions,
    sub: "vs. período anterior",
  },
  {
    label: "Tasa de clics (CTR)",
    value: "5.7%",
    change: "+0.8pp",
    positive: true,
    icon: Percent,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    sparkColor: "#f59e0b",
    sparkData: sparkCTR,
    sub: "promedio industria: 3.2%",
  },
  {
    label: "Redirecciones a e-commerce",
    value: "18,492",
    change: "+31.5%",
    positive: true,
    icon: ShoppingBag,
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
    sparkColor: "#f43f5e",
    sparkData: sparkRedirect,
    sub: "vs. período anterior",
  },
  {
    label: "Tiempo promedio en aplicación",
    value: "06:42",
    change: "+9.2%",
    positive: true,
    icon: Clock3,
    iconBg: "bg-cyan-50",
    iconColor: "text-cyan-600",
    sparkColor: "#0891b2",
    sparkData: sparkTimeInApp,
    sub: "vs. período anterior",
  },
];

export function KPICards() {
  return (
    <div className="grid grid-cols-6 gap-4">
      {kpis.map((kpi) => (
        <Card key={kpi.label} className="border border-slate-200 shadow-none rounded-xl overflow-hidden">
          <CardContent className="p-4 pb-0">
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg ${kpi.iconBg}`}>
                <kpi.icon className={`w-4 h-4 ${kpi.iconColor}`} />
              </div>
              <Badge
                className={`text-xs border-0 flex items-center gap-1 px-2 py-0.5 ${
                  kpi.positive
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {kpi.positive ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {kpi.change}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1" style={{ fontWeight: 500 }}>{kpi.label}</p>
              <p className="text-slate-900" style={{ fontSize: "1.625rem", fontWeight: 700, lineHeight: 1.1 }}>
                {kpi.value}
              </p>
              <p className="text-xs text-slate-400 mt-1">{kpi.sub}</p>
            </div>
          </CardContent>
          <div className="mt-2">
            <Sparkline data={kpi.sparkData} color={kpi.sparkColor} />
          </div>
        </Card>
      ))}
    </div>
  );
}