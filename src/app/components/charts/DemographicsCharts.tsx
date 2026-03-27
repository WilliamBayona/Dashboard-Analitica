import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";

const genderData = [
  { name: "Mujeres", value: 54.2, color: "#6366f1" },
  { name: "Hombres", value: 43.8, color: "#3b82f6" },
  { name: "Otro", value: 2.0, color: "#94a3b8" },
];

const ageData = [
  { name: "13-17", value: 8.2, color: "#c4b5fd" },
  { name: "18-24", value: 24.6, color: "#8b5cf6" },
  { name: "25-34", value: 31.4, color: "#6366f1" },
  { name: "35-44", value: 22.8, color: "#3b82f6" },
  { name: "45-54", value: 9.6, color: "#60a5fa" },
  { name: "55+", value: 3.4, color: "#bfdbfe" },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-2.5 shadow-md text-xs">
        <p className="text-slate-800" style={{ fontWeight: 600 }}>{payload[0].name}</p>
        <p className="text-slate-500">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

interface DonutChartProps {
  data: { name: string; value: number; color: string }[];
  title: string;
}

function DonutChart({ data, title }: DonutChartProps) {
  return (
    <div>
      <p className="text-xs text-slate-600 mb-2 text-center" style={{ fontWeight: 600 }}>{title}</p>
      <div className="flex items-center gap-3">
        <div style={{ width: 100, height: 100, flexShrink: 0 }}>
          <PieChart width={100} height={100}>
            <Pie
              data={data}
              innerRadius={28}
              outerRadius={44}
              paddingAngle={2}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </div>
        <div className="flex-1 space-y-1.5">
          {data.map((d) => (
            <div key={d.name} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
              <span className="text-xs text-slate-500 flex-1">{d.name}</span>
              <span className="text-xs text-slate-700" style={{ fontWeight: 600 }}>{d.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DemographicsCharts() {
  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
          Demografía de audiencia
        </CardTitle>
        <CardDescription className="text-xs text-slate-400 mt-0.5">
          Desglose por género y grupo etario
        </CardDescription>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <div className="space-y-5">
          <DonutChart data={genderData} title="Género" />
          <div className="border-t border-slate-100" />
          <DonutChart data={ageData} title="Grupos etarios" />
        </div>
      </CardContent>
    </Card>
  );
}