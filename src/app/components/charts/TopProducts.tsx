import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { ShoppingCart, Smartphone, Shirt, Sofa, Footprints, Dumbbell } from "lucide-react";

const data = [
  { name: "Nike Air Max 270", redirects: 4821, ctr: "6.2%", icon: Footprints, color: "#3b82f6" },
  { name: "Samsung Galaxy S25", redirects: 3952, ctr: "5.8%", icon: Smartphone, color: "#6366f1" },
  { name: "Sillón Oslo", redirects: 3284, ctr: "4.9%", icon: Sofa, color: "#8b5cf6" },
  { name: "Remera Oversize", redirects: 2816, ctr: "4.2%", icon: Shirt, color: "#a78bfa" },
  { name: "Kit Gym Premium", redirects: 2103, ctr: "3.7%", icon: Dumbbell, color: "#c4b5fd" },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-md text-xs">
        <p className="text-slate-800 mb-1" style={{ fontWeight: 600 }}>{d.name}</p>
        <div className="flex justify-between gap-4">
          <span className="text-slate-400">Redirecciones</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>{d.redirects.toLocaleString()}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-slate-400">CTR</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>{d.ctr}</span>
        </div>
      </div>
    );
  }
  return null;
};

export function TopProducts() {
  const max = data[0].redirects;
  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
          Top 5 productos - redirecciones
        </CardTitle>
        <CardDescription className="text-xs text-slate-400 mt-0.5">
          Redirecciones a e-commerce por producto · período de campaña
        </CardDescription>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <div className="space-y-3 mt-1">
          {data.map((d, i) => {
            const pct = (d.redirects / max) * 100;
            const Icon = d.icon;
            return (
              <div key={d.name} className="flex items-center gap-3">
                <span className="text-xs text-slate-400 w-4 text-right shrink-0" style={{ fontWeight: 500 }}>
                  #{i + 1}
                </span>
                <div
                  className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
                  style={{ backgroundColor: d.color + "18" }}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: d.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-700 truncate" style={{ fontWeight: 500 }}>
                      {d.name}
                    </span>
                    <span className="text-xs text-slate-800 ml-2 shrink-0" style={{ fontWeight: 600 }}>
                      {d.redirects.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: d.color }}
                    />
                  </div>
                </div>
                <span className="text-xs text-slate-400 w-10 text-right shrink-0">{d.ctr}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-400">Total de redirecciones</span>
          <span className="text-xs text-slate-800" style={{ fontWeight: 600 }}>
            {data.reduce((s, d) => s + d.redirects, 0).toLocaleString()}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
