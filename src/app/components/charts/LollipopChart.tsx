import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Footprints, Home, Shirt, Smartphone, Dumbbell, Baby, Sparkles, Coffee, BookOpen, Gamepad2 } from "lucide-react";

const interests = [
  { label: "Calzado y sneakers", value: 82, icon: Footprints, color: "#3b82f6" },
  { label: "Hogar y deco", value: 74, icon: Home, color: "#6366f1" },
  { label: "Moda e indumentaria", value: 71, icon: Shirt, color: "#8b5cf6" },
  { label: "Electrónica", value: 68, icon: Smartphone, color: "#06b6d4" },
  { label: "Deportes y fitness", value: 62, icon: Dumbbell, color: "#10b981" },
  { label: "Belleza y cuidado", value: 58, icon: Sparkles, color: "#ec4899" },
  { label: "Gaming", value: 45, icon: Gamepad2, color: "#f59e0b" },
  { label: "Niños y bebé", value: 38, icon: Baby, color: "#84cc16" },
  { label: "Libros y educación", value: 31, icon: BookOpen, color: "#94a3b8" },
  { label: "Comida y bebidas", value: 28, icon: Coffee, color: "#d97706" },
];

export function LollipopChart() {
  const max = interests[0].value;

  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
          Intereses y afinidad de usuarios
        </CardTitle>
        <CardDescription className="text-xs text-slate-400 mt-0.5">
          Índice de afinidad por categoría de producto · ranking
        </CardDescription>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <div className="space-y-2.5 mt-1">
          {interests.map((item, i) => {
            const Icon = item.icon;
            const pct = (item.value / max) * 100;
            return (
              <div key={item.label} className="flex items-center gap-3">
                {/* Rank */}
                <span className="text-xs text-slate-400 w-5 text-right shrink-0" style={{ fontWeight: 500 }}>
                  {i + 1}
                </span>
                {/* Icon */}
                <div
                  className="flex items-center justify-center w-6 h-6 rounded-md shrink-0"
                  style={{ backgroundColor: item.color + "18" }}
                >
                  <Icon className="w-3 h-3" style={{ color: item.color }} />
                </div>
                {/* Label */}
                <span className="text-xs text-slate-600 w-36 shrink-0" style={{ fontWeight: 500 }}>
                  {item.label}
                </span>
                {/* Lollipop track */}
                <div className="flex-1 flex items-center gap-2">
                  <div className="flex-1 h-px bg-slate-200 relative">
                    {/* Line */}
                    <div
                      className="absolute left-0 top-0 h-px"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: item.color,
                      }}
                    />
                    {/* Dot */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white shadow-sm"
                      style={{
                        left: `calc(${pct}% - 6px)`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                  {/* Value */}
                  <span className="text-xs shrink-0 w-8 text-right" style={{ color: item.color, fontWeight: 700 }}>
                    {item.value}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-slate-400 mt-4">
          * Índice de afinidad: 100 = proporcional a la población general
        </p>
      </CardContent>
    </Card>
  );
}
