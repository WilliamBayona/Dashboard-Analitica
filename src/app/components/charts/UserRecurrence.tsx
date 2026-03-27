import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useId } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";

const data = [
  { date: "Mar 1",  returning: 820,  new: 3200  },
  { date: "Mar 3",  returning: 1200, new: 4100  },
  { date: "Mar 5",  returning: 1450, new: 3800  },
  { date: "Mar 7",  returning: 1800, new: 5200  },
  { date: "Mar 9",  returning: 2100, new: 6100  },
  { date: "Mar 11", returning: 2400, new: 5800  },
  { date: "Mar 13", returning: 2800, new: 7200  },
  { date: "Mar 15", returning: 3200, new: 8500  },
  { date: "Mar 17", returning: 3600, new: 7900  },
  { date: "Mar 19", returning: 4100, new: 9200  },
  { date: "Mar 21", returning: 4600, new: 10500 },
  { date: "Mar 23", returning: 5200, new: 9800  },
  { date: "Mar 25", returning: 5800, new: 11200 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    // payload[0] = returning (bottom), payload[1] = new (top)
    const returning = payload.find((p: any) => p.dataKey === "returning");
    const newUsers  = payload.find((p: any) => p.dataKey === "new");
    const total = (returning?.value ?? 0) + (newUsers?.value ?? 0);
    const retPct = total > 0 ? ((returning?.value ?? 0) / total * 100).toFixed(0) : 0;
    const newPct = total > 0 ? ((newUsers?.value  ?? 0) / total * 100).toFixed(0) : 0;
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-md text-xs min-w-[160px]">
        <p className="text-slate-700 mb-2" style={{ fontWeight: 600 }}>{label}</p>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#7c3aed" }} />
          <span className="text-slate-500 flex-1">Recurrentes</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>{returning?.value?.toLocaleString()}</span>
          <span className="text-slate-400 w-8 text-right">{retPct}%</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#3b82f6" }} />
          <span className="text-slate-500 flex-1">Usuarios nuevos</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>{newUsers?.value?.toLocaleString()}</span>
          <span className="text-slate-400 w-8 text-right">{newPct}%</span>
        </div>
        <div className="border-t border-slate-100 pt-1.5 flex justify-between">
          <span className="text-slate-400">Total</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>{total.toLocaleString()}</span>
        </div>
      </div>
    );
  }
  return null;
};

export function UserRecurrence() {
  const uid = useId().replace(/:/g, "");
  const gradRet = `gradRet-${uid}`;
  const gradNew = `gradNew-${uid}`;

  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
              Mezcla de usuarios - Nuevos vs. Recurrentes
            </CardTitle>
            <CardDescription className="text-xs text-slate-400 mt-0.5">
              Volumen apilado · línea de tiempo de campaña
            </CardDescription>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: "#7c3aed" }} />
              <span className="text-xs text-slate-500">Recurrentes</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: "#3b82f6" }} />
              <span className="text-xs text-slate-500">Usuarios nuevos</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart
            id={`user-recurrence-${uid}`}
            data={data}
            margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
          >
            <defs>
              {/* Returning — bottom layer, violet */}
              <linearGradient id={gradRet} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#7c3aed" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.25} />
              </linearGradient>
              {/* New — top layer, blue */}
              <linearGradient id={gradNew} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#3b82f6" stopOpacity={0.65} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.20} />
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
            <YAxis
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* returning goes first → renders at the bottom */}
            <Area
              type="monotone"
              dataKey="returning"
              name="returning"
              stackId="stack"
              stroke="#7c3aed"
              strokeWidth={1.5}
              fill={`url(#${gradRet})`}
            />
            {/* new goes on top */}
            <Area
              type="monotone"
              dataKey="new"
              name="new"
              stackId="stack"
              stroke="#3b82f6"
              strokeWidth={1.5}
              fill={`url(#${gradNew})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
