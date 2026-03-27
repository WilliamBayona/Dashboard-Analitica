import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Treemap, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  {
    name: "Componentes de interacción",
    children: [
      { name: "Botón comprar", size: 38420, color: "#3b82f6" },
      { name: "Logo", size: 28350, color: "#6366f1" },
      { name: "Chat", size: 21840, color: "#8b5cf6" },
      { name: "Caja de producto", size: 17290, color: "#a78bfa" },
      { name: "Overlay AR", size: 9840, color: "#c4b5fd" },
      { name: "Compartir", size: 5620, color: "#ddd6fe" },
    ],
  },
];

const COLORS = {
  "Botón comprar": "#3b82f6",
  "Logo": "#6366f1",
  "Chat": "#8b5cf6",
  "Caja de producto": "#a78bfa",
  "Overlay AR": "#c4b5fd",
  "Compartir": "#ddd6fe",
};

const total = 38420 + 28350 + 21840 + 17290 + 9840 + 5620;

const CustomContent = (props: any) => {
  const { x, y, width, height, name, value } = props;
  if (width < 30 || height < 20) return null;
  const color = COLORS[name as keyof typeof COLORS] || "#94a3b8";
  const pct = ((value / total) * 100).toFixed(1);

  return (
    <g>
      <rect
        x={x + 1}
        y={y + 1}
        width={width - 2}
        height={height - 2}
        rx={6}
        ry={6}
        fill={color}
        fillOpacity={0.85}
      />
      {width > 60 && height > 35 && (
        <>
          <text
            x={x + width / 2}
            y={y + height / 2 - 6}
            textAnchor="middle"
            fill="white"
            fontSize={width > 100 ? 11 : 9}
            fontWeight={600}
          >
            {name}
          </text>
          <text
            x={x + width / 2}
            y={y + height / 2 + 10}
            textAnchor="middle"
            fill="rgba(255,255,255,0.85)"
            fontSize={9}
          >
            {pct}%
          </text>
        </>
      )}
    </g>
  );
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-md text-xs">
        <p className="text-slate-800 mb-1" style={{ fontWeight: 600 }}>{d.name}</p>
        <div className="flex justify-between gap-4">
          <span className="text-slate-400">Interacciones</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>{(d.size || 0).toLocaleString()}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-slate-400">Participación</span>
          <span className="text-slate-800" style={{ fontWeight: 600 }}>
            {(((d.size || 0) / total) * 100).toFixed(1)}%
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export function InteractionTreemap() {
  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
          Interacción por componente
        </CardTitle>
        <CardDescription className="text-xs text-slate-400 mt-0.5">
          Proporción de clics en elementos AR/UI
        </CardDescription>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <ResponsiveContainer width="100%" height={220}>
          <Treemap
            data={data[0].children.map(c => ({ ...c, value: c.size }))}
            dataKey="value"
            content={<CustomContent />}
          >
            <Tooltip content={<CustomTooltip />} />
          </Treemap>
        </ResponsiveContainer>
        {/* Legend */}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
          {data[0].children.map((c) => (
            <div key={c.name} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: COLORS[c.name as keyof typeof COLORS] }} />
              <span className="text-xs text-slate-500">{c.name}</span>
              <span className="text-xs text-slate-400">({((c.size / total) * 100).toFixed(0)}%)</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
