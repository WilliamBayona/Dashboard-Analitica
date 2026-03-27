import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { useState } from "react";

const regions = [
  { id: "XV", name: "Arica y Parinacota", value: 420, pct: 2.3, path: "M 78 28 L 102 28 L 102 48 L 78 48 Z" },
  { id: "I", name: "Tarapacá", value: 680, pct: 3.7, path: "M 78 48 L 102 48 L 102 70 L 78 70 Z" },
  { id: "II", name: "Antofagasta", value: 1240, pct: 6.7, path: "M 72 70 L 108 70 L 108 105 L 72 105 Z" },
  { id: "III", name: "Atacama", value: 890, pct: 4.8, path: "M 68 105 L 108 105 L 108 135 L 68 135 Z" },
  { id: "IV", name: "Coquimbo", value: 1560, pct: 8.4, path: "M 65 135 L 108 135 L 108 165 L 65 165 Z" },
  { id: "V", name: "Valparaíso", value: 3820, pct: 20.7, path: "M 58 165 L 108 165 L 108 185 L 58 185 Z" },
  { id: "RM", name: "Región Metropolitana", value: 7240, pct: 39.2, path: "M 60 185 L 108 185 L 108 205 L 60 205 Z" },
  { id: "VI", name: "O'Higgins", value: 1820, pct: 9.8, path: "M 55 205 L 105 205 L 105 225 L 55 225 Z" },
  { id: "VII", name: "Maule", value: 980, pct: 5.3, path: "M 50 225 L 105 225 L 105 248 L 50 248 Z" },
  { id: "XVI", name: "Ñuble", value: 420, pct: 2.3, path: "M 48 248 L 100 248 L 100 263 L 48 263 Z" },
  { id: "VIII", name: "Biobío", value: 1320, pct: 7.1, path: "M 44 263 L 100 263 L 100 285 L 44 285 Z" },
  { id: "IX", name: "Araucanía", value: 780, pct: 4.2, path: "M 40 285 L 95 285 L 95 310 L 40 310 Z" },
  { id: "XIV", name: "Los Ríos", value: 460, pct: 2.5, path: "M 36 310 L 90 310 L 90 328 L 36 328 Z" },
  { id: "X", name: "Los Lagos", value: 520, pct: 2.8, path: "M 30 328 L 85 328 L 85 360 L 30 360 Z" },
  { id: "XI", name: "Aysén", value: 180, pct: 1.0, path: "M 22 360 L 75 360 L 75 400 L 22 400 Z" },
  { id: "XII", name: "Magallanes", value: 120, pct: 0.6, path: "M 15 400 L 70 400 L 70 440 L 15 440 Z" },
];

function getColor(value: number): string {
  if (value >= 7000) return "#1d4ed8";
  if (value >= 3000) return "#2563eb";
  if (value >= 2000) return "#3b82f6";
  if (value >= 1500) return "#60a5fa";
  if (value >= 1000) return "#93c5fd";
  if (value >= 600) return "#bfdbfe";
  if (value >= 300) return "#dbeafe";
  return "#eff6ff";
}

export function ChileMap() {
  const [hovered, setHovered] = useState<string | null>(null);
  const hoveredRegion = regions.find((r) => r.id === hovered);

  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
          Distribución geográfica
        </CardTitle>
        <CardDescription className="text-xs text-slate-400 mt-0.5">
          Usuarios activos por región de Chile
        </CardDescription>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <div className="flex gap-4">
          {/* Map SVG */}
          <div className="flex-shrink-0 relative" style={{ width: 140 }}>
            <svg
              viewBox="0 0 130 460"
              width="140"
              height="420"
              style={{ overflow: "visible" }}
            >
              {/* Chile silhouette background */}
              <path
                d="M 88 25 C 95 25 108 30 108 30 L 110 110 C 112 140 110 170 108 190 C 106 210 108 220 106 240 C 103 260 98 280 92 300 C 86 320 82 335 76 355 C 68 378 60 400 50 425 C 42 442 32 450 22 455 L 16 455 C 14 440 12 415 18 395 C 24 375 28 355 28 335 C 28 315 26 295 26 275 C 26 255 30 235 35 215 C 40 195 48 175 52 155 C 56 132 58 108 62 88 C 66 68 70 48 80 30 Z"
                fill="#f8fafc"
                stroke="#e2e8f0"
                strokeWidth={1.5}
              />
              {/* Regions */}
              {regions.map((r) => (
                <path
                  key={r.id}
                  d={r.path}
                  fill={getColor(r.value)}
                  stroke="white"
                  strokeWidth={1.5}
                  opacity={hovered === r.id ? 1 : 0.92}
                  style={{ cursor: "pointer", transition: "opacity 0.15s" }}
                  onMouseEnter={() => setHovered(r.id)}
                  onMouseLeave={() => setHovered(null)}
                />
              ))}

              {/* RM label */}
              <text x="84" y="196" fontSize="8" fill="white" textAnchor="middle" fontWeight="700">RM</text>
            </svg>

            {/* Hover tooltip */}
            {hoveredRegion && (
              <div className="absolute top-2 left-full ml-2 bg-slate-900 text-white rounded-lg p-2.5 text-xs w-36 z-10 shadow-lg">
                <p style={{ fontWeight: 600 }}>{hoveredRegion.name}</p>
                <p className="text-slate-300 mt-0.5">{hoveredRegion.value.toLocaleString()} usuarios</p>
                <p className="text-blue-300" style={{ fontWeight: 500 }}>{hoveredRegion.pct}% participación</p>
              </div>
            )}
          </div>

          {/* Legend & Top regions */}
          <div className="flex-1">
            {/* Color scale */}
            <div className="mb-4">
              <p className="text-xs text-slate-400 mb-1.5" style={{ fontWeight: 500 }}>Densidad de usuarios</p>
              <div className="flex gap-0.5">
                {["#eff6ff","#dbeafe","#bfdbfe","#93c5fd","#60a5fa","#3b82f6","#2563eb","#1d4ed8"].map((c) => (
                  <div key={c} className="flex-1 h-3 rounded-sm" style={{ backgroundColor: c }} />
                ))}
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-slate-400">Baja</span>
                <span className="text-xs text-slate-400">Alta</span>
              </div>
            </div>

            {/* Top 5 regions */}
            <p className="text-xs text-slate-400 mb-2" style={{ fontWeight: 500 }}>TOP REGIONES</p>
            <div className="space-y-2">
              {[...regions]
                .sort((a, b) => b.value - a.value)
                .slice(0, 5)
                .map((r, i) => (
                  <div key={r.id} className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 w-4" style={{ fontWeight: 500 }}>#{i + 1}</span>
                    <div className="flex-1">
                      <div className="flex justify-between mb-0.5">
                        <span className="text-xs text-slate-700" style={{ fontWeight: 500 }}>{r.name}</span>
                        <span className="text-xs text-slate-500">{r.pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${r.pct}%`,
                            backgroundColor: getColor(r.value),
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
