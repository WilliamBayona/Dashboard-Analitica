import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";

// ─── SVG Layout ───────────────────────────────────────────────────────────────
const SVG_W = 960;
const SVG_H = 340;
const PAD_T = 42; // extra top for step labels
const PAD_B = 22;
const CHART_H = SVG_H - PAD_T - PAD_B; // 276
const NODE_W = 13;
const NODE_GAP = 7;

// 6 layers: Entrada | Onboarding | Logos | Chat | Caja | Comprar
const LAYER_X = [108, 260, 412, 564, 716, 868];

// Each layer's reference total (for scaling node heights within that layer)
const LAYER_TOTALS = [89231, 89231, 71384, 58200, 58200, 41200];

// Step headers above each column
const STEP_LABELS = [
  { n: "1", title: "Entrar" },
  { n: "2", title: "Inicio guiado" },
  { n: "3", title: "Logos (×5)" },
  { n: "3.5", title: "Chat" },
  { n: "4", title: "Caja" },
  { n: "5", title: "Comprar" },
];

// ─── Nodes ────────────────────────────────────────────────────────────────────
const RAW_NODES = [
  // L0
  { id: "entrada",   label: "Entrar a la App", sub: "89,231 usuarios",  value: 89231, layer: 0, color: "#64748b", main: true  },
  // L1
  { id: "onboard",   label: "Inicio guiado ✓", sub: "71,384 · 80.0%",   value: 71384, layer: 1, color: "#3b82f6", main: true  },
  { id: "drop_onb",  label: "Abandonó",         sub: "17,847 · 20.0%",   value: 17847, layer: 1, color: "#cbd5e1", main: false },
  // L2
  { id: "logos",     label: "Escanea Logos",    sub: "58,200 · 81.5%",   value: 58200, layer: 2, color: "#6366f1", main: true  },
  { id: "no_logs",   label: "Sin escaneo",      sub: "13,184 · 18.5%",   value: 13184, layer: 2, color: "#e2e8f0", main: false },
  // L3
  { id: "chat",      label: "Con Chat",          sub: "21,840 · 37.5%",   value: 21840, layer: 3, color: "#8b5cf6", main: true  },
  { id: "no_chat",   label: "Sin Chat",          sub: "36,360 · 62.5%",   value: 36360, layer: 3, color: "#a5b4fc", main: true  },
  // L4
  { id: "caja",      label: "Escanea Caja",      sub: "41,200 · 70.8%",   value: 41200, layer: 4, color: "#0ea5e9", main: true  },
  { id: "drop_caja", label: "No siguió",          sub: "17,000 · 29.2%",   value: 17000, layer: 4, color: "#e2e8f0", main: false },
  // L5
  { id: "comprar",   label: "Clic en Comprar",   sub: "32,660 · 79.3%",   value: 32660, layer: 5, color: "#10b981", main: true  },
  { id: "no_buy",    label: "No compró",          sub: "8,540 · 20.7%",    value: 8540,  layer: 5, color: "#fca5a5", main: false },
] as const;

// ─── Links ────────────────────────────────────────────────────────────────────
// Order matters: main targets first within each source (determines visual stacking)
const RAW_LINKS = [
  { source: "entrada",  target: "onboard",   value: 71384, color: "#3b82f6" },
  { source: "entrada",  target: "drop_onb",  value: 17847, color: "#cbd5e1" },
  { source: "onboard",  target: "logos",     value: 58200, color: "#6366f1" },
  { source: "onboard",  target: "no_logs",   value: 13184, color: "#e2e8f0" },
  { source: "logos",    target: "chat",      value: 21840, color: "#8b5cf6" },
  { source: "logos",    target: "no_chat",   value: 36360, color: "#a5b4fc" },
  { source: "chat",     target: "caja",      value: 17280, color: "#0ea5e9" },
  { source: "chat",     target: "drop_caja", value: 4560,  color: "#e2e8f0" },
  { source: "no_chat",  target: "caja",      value: 23920, color: "#0ea5e9" },
  { source: "no_chat",  target: "drop_caja", value: 12440, color: "#e2e8f0" },
  { source: "caja",     target: "comprar",   value: 32660, color: "#10b981" },
  { source: "caja",     target: "no_buy",    value: 8540,  color: "#fca5a5" },
];

// ─── 5-Logo breakdown ─────────────────────────────────────────────────────────
const LOGO_EVENTS = [
  { id: 1, time: "T+5min",  value: 58735, pct: 82.3, color: "#6366f1" },
  { id: 2, time: "T+15min", value: 48210, pct: 67.5, color: "#7c3aed" },
  { id: 3, time: "T+25min", value: 38940, pct: 54.6, color: "#8b5cf6" },
  { id: 4, time: "T+35min", value: 29180, pct: 40.9, color: "#a78bfa" },
  { id: 5, time: "T+45min", value: 20840, pct: 29.2, color: "#c4b5fd" },
];

// ─── Sankey layout engine ─────────────────────────────────────────────────────
function computeSankey() {
  type RawNode = typeof RAW_NODES[number];

  // 1. Build positioned nodes
  const nodeById: Record<string, RawNode & { x: number; y: number; h: number }> = {};

  const layerGroups = [0, 1, 2, 3, 4, 5].map((li) =>
    (RAW_NODES as readonly RawNode[]).filter((n) => n.layer === li)
  );

  layerGroups.forEach((nodes, li) => {
    const layerTotal = LAYER_TOTALS[li];
    const totalNodesH = CHART_H - (nodes.length - 1) * NODE_GAP;
    let y = PAD_T;
    nodes.forEach((n) => {
      const h = (n.value / layerTotal) * totalNodesH;
      nodeById[n.id] = { ...n, x: LAYER_X[li], y, h };
      y += h + NODE_GAP;
    });
  });

  // 2. Compute link paths, tracking running y-offsets per node side
  const srcOff: Record<string, number> = {};
  const tgtOff: Record<string, number> = {};
  (RAW_NODES as readonly RawNode[]).forEach((n) => {
    srcOff[n.id] = 0;
    tgtOff[n.id] = 0;
  });

  const computedLinks = RAW_LINKS.map((link) => {
    const src = nodeById[link.source];
    const tgt = nodeById[link.target];

    const srcW = (link.value / src.value) * src.h;
    const tgtW = (link.value / tgt.value) * tgt.h;

    const x0 = src.x + NODE_W;
    const x1 = tgt.x;
    const mx = (x0 + x1) / 2;

    const sY0 = src.y + srcOff[link.source];
    const sY1 = sY0 + srcW;
    const tY0 = tgt.y + tgtOff[link.target];
    const tY1 = tY0 + tgtW;

    srcOff[link.source] += srcW;
    tgtOff[link.target] += tgtW;

    const path = [
      `M${x0} ${sY0}`,
      `C${mx} ${sY0},${mx} ${tY0},${x1} ${tY0}`,
      `L${x1} ${tY1}`,
      `C${mx} ${tY1},${mx} ${sY1},${x0} ${sY1}`,
      "Z",
    ].join(" ");

    return { ...link, path, srcNode: src, tgtNode: tgt, sY0, sY1, tY0, tY1, srcW, tgtW };
  });

  return { nodeById, computedLinks, nodes: Object.values(nodeById) };
}

// ─── Tooltip ─────────────────────────────────────────────────────────────────
interface Tip {
  x: number; y: number;
  title: string;
  rows: { label: string; value: string; color?: string }[];
}

// ─── Component ───────────────────────────────────────────────────────────────
export function ConversionPath() {
  const { nodes, computedLinks } = useMemo(() => computeSankey(), []);
  const [hovId, setHovId] = useState<string | null>(null);
  const [tip, setTip]     = useState<Tip | null>(null);

  function showNodeTip(e: React.MouseEvent<SVGElement>, node: (typeof nodes)[0]) {
    const rect = (e.currentTarget.closest("svg") as SVGSVGElement).getBoundingClientRect();
    setHovId(node.id);
    setTip({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      title: node.label,
      rows: [
        { label: "Usuarios", value: node.value.toLocaleString("es-CL"), color: node.color },
        { label: "Del total", value: `${((node.value / 89231) * 100).toFixed(1)}%` },
      ],
    });
  }

  function showLinkTip(e: React.MouseEvent<SVGElement>, link: ReturnType<typeof computeSankey>["computedLinks"][0]) {
    const rect = (e.currentTarget.closest("svg") as SVGSVGElement).getBoundingClientRect();
    const lid = `${link.source}→${link.target}`;
    setHovId(lid);
    setTip({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      title: `${link.srcNode.label} → ${link.tgtNode.label}`,
      rows: [
        { label: "Flujo",      value: link.value.toLocaleString("es-CL"), color: link.color },
        { label: "Del origen", value: `${((link.value / link.srcNode.value) * 100).toFixed(1)}%` },
        { label: "Del total",  value: `${((link.value / 89231) * 100).toFixed(1)}%` },
      ],
    });
  }

  function hide() { setHovId(null); setTip(null); }

  // Bottom stats strip
  const STATS = [
    { label: "Inicio guiado",  value: "80.0%", sub: "71,384 continuaron",  color: "#3b82f6" },
    { label: "Logos escaneados", value: "81.5%", sub: "58,200 escanearon",   color: "#6366f1" },
    { label: "Usaron Chat",    value: "37.5%", sub: "21,840 interactuaron", color: "#8b5cf6" },
    { label: "Escanearon Caja", value: "70.8%", sub: "41,200 escanearon",   color: "#0ea5e9" },
    { label: "Conversión Final", value: "36.6%", sub: "32,660 compraron",   color: "#10b981" },
  ];

  return (
    <Card className="border border-slate-200 shadow-none rounded-xl">
      <CardHeader className="pb-2 px-5 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="text-sm text-slate-800" style={{ fontWeight: 600 }}>
              Ruta de conversión
            </CardTitle>
            <CardDescription className="text-xs text-slate-400 mt-0.5">
              Flujo completo: Entrar → Onboarding → Escanear Logos (×5) → Chat (opcional) → Escanear Caja → Comprar
            </CardDescription>
          </div>
          <div className="flex items-center gap-3 shrink-0 mt-0.5">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: "#10b981" }} />
              <span className="text-xs text-slate-500">Conversión</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: "#e2e8f0" }} />
              <span className="text-xs text-slate-500">Abandono</span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-5 pb-5">
        {/* ── Sankey SVG ────────────────────────────────────────────── */}
        <div className="relative w-full" style={{ userSelect: "none" }}>
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            width="100%"
            style={{ display: "block" }}
            onMouseLeave={hide}
          >
            {/* Step column headers */}
            {STEP_LABELS.map((s, li) => {
              const cx = LAYER_X[li] + NODE_W / 2;
              return (
                <g key={s.n} style={{ pointerEvents: "none" }}>
                  {/* Step circle */}
                  <circle cx={cx} cy={16} r={9} fill={nodes.find(n => n.layer === li && n.main)?.color ?? "#94a3b8"} opacity={0.15} />
                  <text x={cx} y={17} textAnchor="middle" dominantBaseline="middle"
                    fontSize={8} fontWeight={700} fill={nodes.find(n => n.layer === li && n.main)?.color ?? "#94a3b8"}
                    fontFamily="Inter, sans-serif">
                    {s.n}
                  </text>
                  {/* Title */}
                  <text x={cx} y={31} textAnchor="middle" dominantBaseline="middle"
                    fontSize={9} fontWeight={600} fill="#64748b" fontFamily="Inter, sans-serif">
                    {s.title}
                  </text>
                </g>
              );
            })}

            {/* ── Link bands ── */}
            {computedLinks.map((link) => {
              const lid = `${link.source}→${link.target}`;
              const isHov  = hovId === lid;
              const isNode = hovId === link.source || hovId === link.target;
              const isDrop = !link.tgtNode.main && link.target !== "no_buy";
              const dimmed = hovId !== null && !isHov && !isNode;
              const baseOp = isDrop ? 0.12 : 0.2;
              const hovOp  = isDrop ? 0.25 : 0.42;
              return (
                <path
                  key={lid}
                  d={link.path}
                  fill={link.color}
                  opacity={dimmed ? 0.05 : isHov ? hovOp : baseOp}
                  style={{ cursor: "pointer", transition: "opacity 0.15s" }}
                  onMouseEnter={(e) => showLinkTip(e, link)}
                />
              );
            })}

            {/* ── Node rectangles ── */}
            {nodes.map((node) => {
              const isHov = hovId === node.id;
              const linkedLids = computedLinks
                .filter((l) => l.source === node.id || l.target === node.id)
                .map((l) => `${l.source}→${l.target}`);
              const dimmed = hovId !== null && !isHov && !linkedLids.includes(hovId ?? "");

              return (
                <g
                  key={node.id}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={(e) => showNodeTip(e, node)}
                >
                  {isHov && (
                    <rect
                      x={node.x - 2} y={node.y - 2}
                      width={NODE_W + 4} height={node.h + 4}
                      rx={5} fill={node.color} opacity={0.18}
                    />
                  )}
                  <rect
                    x={node.x} y={node.y}
                    width={NODE_W} height={node.h}
                    rx={3}
                    fill={node.color}
                    opacity={dimmed ? 0.22 : 1}
                    style={{ transition: "opacity 0.15s" }}
                  />
                </g>
              );
            })}

            {/* ── Node labels ── */}
            {nodes.map((node) => {
              const midY  = node.y + node.h / 2;
              const isL0  = node.layer === 0;
              const isL5  = node.layer === 5;
              const textX = isL0 ? node.x - 8 : node.x + NODE_W + 8;
              const anchor = isL0 ? "end" : "start";
              const showSub = node.h > 26;

              return (
                <g key={`lbl-${node.id}`} style={{ pointerEvents: "none" }}>
                  <text
                    x={textX}
                    y={midY + (showSub ? -6 : 0)}
                    textAnchor={anchor}
                    dominantBaseline="middle"
                    fontSize={10}
                    fontWeight={node.main ? 600 : 500}
                    fill={node.main ? "#1e293b" : "#94a3b8"}
                    fontFamily="Inter, sans-serif"
                  >
                    {isL5 && !node.main ? "No compró" : node.label}
                  </text>
                  {showSub && (
                    <text
                      x={textX}
                      y={midY + 7}
                      textAnchor={anchor}
                      dominantBaseline="middle"
                      fontSize={8.5}
                      fontWeight={500}
                      fill={node.main ? "#94a3b8" : "#cbd5e1"}
                      fontFamily="Inter, sans-serif"
                    >
                      {node.sub}
                    </text>
                  )}
                </g>
              );
            })}

            {/* ── Conversion rate labels on main conversion links ── */}
            {computedLinks
              .filter((l) => l.tgtNode.main && l.srcNode.main && l.source !== "entrada")
              .map((link) => {
                const midX = (link.srcNode.x + NODE_W + link.tgtNode.x) / 2;
                const midY = (link.sY0 + link.tY1) / 2;
                const rate = ((link.value / link.srcNode.value) * 100).toFixed(0);
                if (link.srcW < 14) return null; // skip if too narrow
                return (
                  <text
                    key={`rate-${link.source}-${link.target}`}
                    x={midX} y={midY}
                    textAnchor="middle" dominantBaseline="middle"
                    fontSize={8.5} fontWeight={700}
                    fill={link.tgtNode.color}
                    fontFamily="Inter, sans-serif"
                    style={{ pointerEvents: "none" }}
                  >
                    {rate}%
                  </text>
                );
              })}
          </svg>

          {/* ── Tooltip ── */}
          {tip && (
            <div
              className="absolute z-50 pointer-events-none bg-white border border-slate-200 rounded-xl shadow-lg"
              style={{
                left: tip.x + 14,
                top: tip.y - 8,
                padding: "9px 12px",
                minWidth: 172,
                transform: tip.x > 680 ? "translateX(-115%)" : undefined,
              }}
            >
              <p className="text-slate-800 mb-2" style={{ fontSize: 11, fontWeight: 700 }}>
                {tip.title}
              </p>
              {tip.rows.map((r) => (
                <div key={r.label} className="flex justify-between gap-5 mb-0.5">
                  <span className="text-slate-400" style={{ fontSize: 11 }}>{r.label}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: r.color ?? "#1e293b" }}>
                    {r.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Logo scanning detail ──────────────────────────────────── */}
        <div className="mt-4 rounded-xl bg-slate-50 border border-slate-100 px-4 py-3">
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-xs text-slate-500" style={{ fontWeight: 600 }}>
              Detalle escaneos de logos · 5 apariciones durante el programa
            </p>
            <p className="text-xs text-slate-400">Base: 71,384 usuarios post onboarding</p>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {LOGO_EVENTS.map((logo) => (
              <div key={logo.id} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-600" style={{ fontWeight: 600 }}>
                    Logo {logo.id}
                  </span>
                  <span className="text-xs" style={{ fontWeight: 700, color: logo.color }}>
                    {logo.pct}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${logo.pct}%`, background: logo.color }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">{logo.time}</span>
                  <span className="text-xs text-slate-500">{logo.value.toLocaleString("es-CL")}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Conversion summary ───────────────────────────────────── */}
        <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-5 gap-2">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`text-center ${i < 4 ? "border-r border-slate-100" : ""}`}
            >
              <p style={{ fontSize: "1rem", fontWeight: 700, color: s.color }}>
                {s.value}
              </p>
              <p className="text-xs text-slate-600 mt-0.5" style={{ fontWeight: 500 }}>
                {s.label}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
