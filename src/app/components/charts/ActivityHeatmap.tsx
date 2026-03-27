import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";

const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const hours = Array.from({ length: 24 }, (_, i) => i);

// Higher density during primetime (20:00-22:00) and weekends
const raw: number[][] = [
  // Mon
  [2,1,0,0,0,1,3,5,6,7,8,7,8,9,8,7,9,12,18,28,35,30,22,10],
  // Tue
  [2,1,0,0,0,1,3,5,7,8,9,8,9,10,9,8,10,14,20,32,40,34,25,12],
  // Wed
  [2,1,0,0,0,1,2,4,6,7,8,7,8,9,8,7,10,13,19,30,38,32,23,11],
  // Thu
  [3,1,0,0,0,1,3,5,7,8,9,8,9,10,9,8,11,15,22,34,42,36,27,13],
  // Fri
  [3,2,1,0,0,1,3,5,7,8,9,8,9,10,9,9,12,16,24,36,45,40,32,18],
  // Sat
  [5,3,2,1,0,2,5,8,10,12,14,13,14,15,14,13,14,18,28,42,55,50,40,25],
  // Sun
  [4,3,2,1,0,2,5,8,10,12,14,13,14,15,14,13,14,18,26,40,52,48,38,22],
];

function getColor(value: number): string {
  if (value === 0) return "#f1f5f9";
  if (value < 5) return "#bfdbfe";
  if (value < 10) return "#93c5fd";
  if (value < 20) return "#60a5fa";
  if (value < 30) return "#3b82f6";
  if (value < 40) return "#2563eb";
  if (value < 50) return "#1d4ed8";
  return "#1e3a8a";
}

function getLabel(value: number): string {
  if (value === 0) return "Sin actividad";
  if (value < 5) return "Muy baja";
  if (value < 10) return "Baja";
  if (value < 20) return "Media";
  if (value < 30) return "Alta";
  return "Muy alta";
}

export function ActivityHeatmap() {
  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
              Niveles de actividad por hora
            </CardTitle>
            <CardDescription className="text-xs text-slate-400 mt-0.5">
              Escaneos de AI Camera · densidad por día y hora
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Bajo</span>
            <div className="flex gap-0.5">
              {["#bfdbfe","#93c5fd","#60a5fa","#3b82f6","#2563eb","#1d4ed8","#1e3a8a"].map((c) => (
                <div key={c} className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} />
              ))}
            </div>
            <span className="text-xs text-slate-400">Alto</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <div className="flex gap-3">
          {/* Day labels */}
          <div className="flex flex-col justify-around pt-5">
            {days.map((d) => (
              <span key={d} className="text-xs text-slate-400 text-right" style={{ height: "22px", lineHeight: "22px", fontWeight: 500 }}>
                {d}
              </span>
            ))}
          </div>
          {/* Grid */}
          <div className="flex-1">
            {/* Hour labels */}
            <div className="flex mb-1">
              {hours.map((h) => (
                <div key={h} className="flex-1 text-center" style={{ minWidth: 0 }}>
                  {h % 4 === 0 ? (
                    <span className="text-xs text-slate-400" style={{ fontSize: "10px" }}>
                      {h}h
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
            {/* Cells */}
            {raw.map((row, di) => (
              <div key={days[di]} className="flex gap-0.5 mb-0.5">
                {row.map((val, hi) => (
                  <div
                    key={hi}
                    className="flex-1 rounded-sm cursor-default transition-opacity hover:opacity-70"
                    style={{
                      backgroundColor: getColor(val),
                      height: "22px",
                      minWidth: 0,
                    }}
                    title={`${days[di]} ${hi}:00 - ${getLabel(val)} (${val * 100} escaneos)`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        {/* Primetime note */}
        <div className="mt-3 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
          <p className="text-xs text-slate-400">
            Ventana pico de escaneo: <span className="text-slate-600" style={{ fontWeight: 500 }}>20:00-22:00</span> · Horario de emisión 
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
