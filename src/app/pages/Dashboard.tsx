import { useState } from "react";
import { TopBar } from "../components/layout/TopBar";
import { KPICards } from "../components/kpi/KPICards";
import { ActivityHeatmap } from "../components/charts/ActivityHeatmap";
import { UserRecurrence } from "../components/charts/UserRecurrence";
import { TopProducts } from "../components/charts/TopProducts";
import { BubbleChart } from "../components/charts/BubbleChart";
import { InteractionTreemap } from "../components/charts/InteractionTreemap";
import { LogoBoxInteraction } from "../components/charts/LogoBoxInteraction";
import { ChatFunnel } from "../components/charts/ChatFunnel";
import { ConversionPath } from "../components/charts/ConversionPath";
import { ChileMap } from "../components/charts/ChileMap";
import { DemographicsCharts } from "../components/charts/DemographicsCharts";
import { LollipopChart } from "../components/charts/LollipopChart";
import { ParticipationInteractionRate } from "../components/charts/ParticipationInteractionRate";
import { ParticipationCTR } from "../components/charts/ParticipationCTR";

function SectionLabel({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span
        className="text-xs text-slate-500 tracking-widest"
        style={{ fontWeight: 600, letterSpacing: "0.08em" }}
      >
        {label}
      </span>
      <div className="flex-1 h-px bg-slate-100" />
    </div>
  );
}

export function Dashboard() {
  const [selectedRange, setSelectedRange] = useState("30 días");

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top bar */}
        <TopBar
          selectedRange={selectedRange}
          onRangeChange={setSelectedRange}
        />

        {/* Dashboard body */}
        <main className="flex-1 overflow-y-auto p-6 space-y-8">

          {/* ─── Section 1: KPI Cards ─────────────────────────── */}
          <div>
            <SectionLabel label="RESUMEN EJECUTIVO" />
            <KPICards />
          </div>

          {/* ─── Section 2: Activity & Retention ─────────────── */}
          <div>
            <SectionLabel label="ACTIVIDAD Y RETENCIÓN" />
            <div className="grid grid-cols-2 gap-4">
              <ActivityHeatmap />
              <UserRecurrence />
            </div>
          </div>

          {/* ─── Section 2b: Interaction Efficiency & Conversion ─ */}
          <div>
            <SectionLabel label="EFICIENCIA DE INTERACCIÓN Y TENDENCIAS DE CONVERSIÓN" />
            <div className="grid grid-cols-2 gap-4">
              <ParticipationInteractionRate />
              <ParticipationCTR />
            </div>
          </div>

          {/* ─── Section 3: Commerce & Product Performance ────── */}
          <div>
            <SectionLabel label="COMERCIO Y RENDIMIENTO DE PRODUCTOS" />
            <div className="grid grid-cols-2 gap-4">
              <TopProducts />
              <BubbleChart />
            </div>
          </div>

          {/* ─── Section 4: Interaction Details ──────────────── */}
          <div>
            <SectionLabel label="DETALLE DE INTERACCIONES" />
            <div className="grid grid-cols-3 gap-4 mb-4">
              <InteractionTreemap />
              <LogoBoxInteraction />
              <ChatFunnel />
            </div>
            {/* Conversion Path Sankey — full width */}
            <ConversionPath />
          </div>

          {/* ─── Section 5: Audiences & Geography ───────────── */}
          <div>
            <SectionLabel label="AUDIENCIAS Y GEOGRAFÍA" />
            <div className="grid grid-cols-3 gap-4">
              <ChileMap />
              <DemographicsCharts />
              <LollipopChart />
            </div>
          </div>

          {/* Footer */}
          <div className="pb-4 flex items-center justify-between">
            <p className="text-xs text-slate-400">
              Última actualización: 25 de marzo de 2026 a las 23:48 CLT · Los datos se actualizan cada 5 minutos
            </p>
            <p className="text-xs text-slate-400">
              SecondScreen Analytics v2.4 · Impulsado por AI Camera SDK
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
