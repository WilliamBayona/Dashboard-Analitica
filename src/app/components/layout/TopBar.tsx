import { CalendarDays, ChevronDown, Download, RefreshCw, SlidersHorizontal } from "lucide-react";
import { Badge } from "../ui/badge";

const dateRanges = ["Hoy", "7 días", "14 días", "30 días", "Personalizado"];

interface TopBarProps {
  selectedRange: string;
  onRangeChange: (r: string) => void;
}

export function TopBar({ selectedRange, onRangeChange }: TopBarProps) {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200 shrink-0">
      {/* Left */}
      <div className="flex items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-slate-900" style={{ fontSize: "1rem", fontWeight: 600, lineHeight: 1.4 }}>
              Analítica de Campaña
            </h1>
            <Badge className="bg-emerald-100 text-emerald-700 border-0 text-xs px-2 py-0.5">
              En vivo
            </Badge>
          </div>
          <p className="text-xs text-slate-400" style={{ lineHeight: 1.4 }}>
            Mercado Libre x Tu Dia · 1 al 25 de marzo de 2026
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Date range pills */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {dateRanges.map((r) => (
            <button
              key={r}
              onClick={() => onRangeChange(r)}
              className={`px-3 py-1 rounded-md text-xs transition-all ${
                selectedRange === r
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
              style={{ fontWeight: selectedRange === r ? 500 : 400 }}
            >
              {r}
            </button>
          ))}
        </div>

        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors text-xs" style={{ fontWeight: 500 }}>
          <CalendarDays className="w-3.5 h-3.5" />
          Mar 1 – Mar 25
          <ChevronDown className="w-3 h-3 text-slate-400" />
        </button>

        <button className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors">
          <SlidersHorizontal className="w-4 h-4" />
        </button>

        <button className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors">
          <RefreshCw className="w-4 h-4" />
        </button>

        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors text-xs" style={{ fontWeight: 500 }}>
          <Download className="w-3.5 h-3.5" />
          Exportar
        </button>
      </div>
    </header>
  );
}
