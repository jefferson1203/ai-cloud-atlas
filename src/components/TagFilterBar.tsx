"use client";

import { Tag, X } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface TagFilterBarProps {
  /** Tags disponibles calculés depuis les diagrammes de la catégorie active */
  tags: string[];
  /** Tags actuellement sélectionnés */
  activeTags: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function TagFilterBar({
  tags,
  activeTags,
  onToggle,
  onClear,
}: TagFilterBarProps) {
  if (tags.length === 0) {
    return (
      <p className="text-xs text-slate-600 italic">
        Aucun tag disponible pour cette thématique.
      </p>
    );
  }

  const hasActiveFilters = activeTags.length > 0;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Label */}
      <span className="flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
        <Tag size={11} strokeWidth={2} />
        Tags
      </span>

      {/* Tag pills */}
      {tags.map((tag) => {
        const isActive = activeTags.includes(tag);
        return (
          <button
            key={tag}
            onClick={() => onToggle(tag)}
            className={[
              "rounded-full border px-3 py-1 text-xs font-medium transition-all duration-150",
              isActive
                ? "border-indigo-500/50 bg-indigo-600/20 text-indigo-300 shadow-sm shadow-indigo-500/10"
                : "border-slate-700/60 bg-slate-800/60 text-slate-400 hover:border-slate-600 hover:bg-slate-700/80 hover:text-slate-200",
            ].join(" ")}
          >
            {tag}
          </button>
        );
      })}

      {/* Reset button */}
      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-slate-500 transition-all duration-150 hover:bg-slate-800 hover:text-slate-300"
        >
          <X size={11} strokeWidth={2.5} />
          Réinitialiser
        </button>
      )}
    </div>
  );
}
