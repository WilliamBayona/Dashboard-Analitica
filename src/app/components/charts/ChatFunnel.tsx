import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { MessageSquare, HelpCircle, MousePointerClick, ChevronDown } from "lucide-react";

const steps = [
  {
    label: "Chat abierto",
    value: 21840,
    pct: 100,
    color: "#3b82f6",
    bg: "#eff6ff",
    icon: MessageSquare,
    drop: null,
  },
  {
    label: "Pregunta seleccionada",
    value: 14220,
    pct: 65.1,
    color: "#6366f1",
    bg: "#eef2ff",
    icon: HelpCircle,
    drop: "34.9%",
  },
  {
    label: "Clic en acción",
    value: 9480,
    pct: 43.4,
    color: "#8b5cf6",
    bg: "#f5f3ff",
    icon: MousePointerClick,
    drop: "33.3%",
  },
];

export function ChatFunnel() {
  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
          Flujo de interacción del chat
        </CardTitle>
        <CardDescription className="text-xs text-slate-400 mt-0.5">
          Embudo: Apertura - Pregunta - Acción
        </CardDescription>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <div className="space-y-1 mt-2">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.label}>
                {/* Drop indicator */}
                {step.drop && (
                  <div className="flex items-center gap-2 py-1 px-2">
                    <ChevronDown className="w-3 h-3 text-slate-300" />
                    <span className="text-xs text-red-400" style={{ fontWeight: 500 }}>
                      -{step.drop} abandono
                    </span>
                  </div>
                )}
                {/* Funnel step */}
                <div
                  className="rounded-xl p-3 flex items-center gap-3"
                  style={{
                    backgroundColor: step.bg,
                    width: `${Math.max(step.pct, 40)}%`,
                    minWidth: "100%",
                  }}
                >
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
                    style={{ backgroundColor: step.color + "22" }}
                  >
                    <Icon className="w-4 h-4" style={{ color: step.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-slate-700" style={{ fontWeight: 500 }}>
                        {step.label}
                      </span>
                      <span className="text-xs" style={{ color: step.color, fontWeight: 700 }}>
                        {step.value.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/70 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${step.pct}%`,
                          backgroundColor: step.color,
                        }}
                      />
                    </div>
                  </div>
                  <span className="text-xs text-slate-500 w-12 text-right shrink-0" style={{ fontWeight: 600 }}>
                    {step.pct}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Conversion summary */}
        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-3 gap-3">
          <div className="text-center">
            <p className="text-slate-800" style={{ fontSize: "1.1rem", fontWeight: 700 }}>43.4%</p>
            <p className="text-xs text-slate-400 mt-0.5">Conversión final</p>
          </div>
          <div className="text-center border-x border-slate-100">
            <p className="text-slate-800" style={{ fontSize: "1.1rem", fontWeight: 700 }}>65.1%</p>
            <p className="text-xs text-slate-400 mt-0.5">Tasa paso 2</p>
          </div>
          <div className="text-center">
            <p className="text-slate-800" style={{ fontSize: "1.1rem", fontWeight: 700 }}>66.7%</p>
            <p className="text-xs text-slate-400 mt-0.5">Tasa paso 3</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
