"use client";

import { LayoutPanelLeft } from "lucide-react";
import type { DiagramMetadata } from "@/types/diagram";

// ─── Types ────────────────────────────────────────────────────────────────────

interface DiagramSelectorProps {
  /** Diagrammes disponibles après filtrage par tags */
  diagrams: DiagramMetadata[];
  /** ID du diagramme actif (null = premier par défaut) */
  activeDiagramId: string | null;
  onSelect: (id: string) => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Affiché uniquement lorsque plusieurs diagrammes sont disponibles dans la
 * catégorie/filtrage actif. Propose des onglets secondaires compacts.
 */
export default function DiagramSelector({
  diagrams,
  activeDiagramId,
  onSelect,
}: DiagramSelectorProps) {
  if (diagrams.length <= 1) return null;

  const effectiveActiveId = activeDiagramId ?? diagrams[0]?.id;

  return (
    <div className="flex shrink-0 items-center gap-2">
      {/* Label */}
      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
        <LayoutPanelLeft size={11} strokeWidth={2} />
        Vue
      </span>

      {/* Tab strip */}
      <div className="flex items-center gap-0.5 rounded-lg bg-slate-900 p-0.5 ring-1 ring-slate-800">
        {diagrams.map((diagram) => {
          const isActive = diagram.id === effectiveActiveId;
          return (
            <button
              key={diagram.id}
              onClick={() => onSelect(diagram.id)}
              title={diagram.title}
              className={[
                "max-w-[180px] truncate rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150",
                isActive
                  ? "bg-indigo-600/20 text-indigo-300 shadow-sm ring-1 ring-inset ring-indigo-500/30"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200",
              ].join(" ")}
            >
              {diagram.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}
