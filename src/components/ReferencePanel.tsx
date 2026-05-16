/**
 * ReferencePanel.tsx
 *
 * Affiche la section "Ressources de référence & Apprentissage profond"
 * sous le canvas de diagramme. Les ressources sont affichées sous forme
 * de grille de cartes cliquables stylisées selon leur type.
 */

"use client";

import {
  FileText,
  ExternalLink,
  PlayCircle,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";
import type { ResourceReference, ReferenceType } from "@/types/diagram";

// ─── Configuration par type de ressource ──────────────────────────────────────

interface TypeConfig {
  icon: React.ElementType;
  label: string;
  accent: string;       // couleur de l'icône et du badge
  badgeBg: string;      // fond du badge de type
  hoverBorder: string;  // border au hover
  glowColor: string;    // ombre colorée au hover
}

const TYPE_CONFIG: Record<ReferenceType, TypeConfig> = {
  documentation: {
    icon: BookOpen,
    label: "Documentation",
    accent: "text-sky-400",
    badgeBg: "bg-sky-500/10 text-sky-400 ring-sky-500/20",
    hoverBorder: "hover:border-sky-500/40",
    glowColor: "hover:shadow-sky-500/5",
  },
  article: {
    icon: ExternalLink,
    label: "Article",
    accent: "text-indigo-400",
    badgeBg: "bg-indigo-500/10 text-indigo-400 ring-indigo-500/20",
    hoverBorder: "hover:border-indigo-500/40",
    glowColor: "hover:shadow-indigo-500/5",
  },
  paper: {
    icon: FileText,
    label: "Research Paper",
    accent: "text-violet-400",
    badgeBg: "bg-violet-500/10 text-violet-400 ring-violet-500/20",
    hoverBorder: "hover:border-violet-500/40",
    glowColor: "hover:shadow-violet-500/5",
  },
  video: {
    icon: PlayCircle,
    label: "Vidéo",
    accent: "text-rose-400",
    badgeBg: "bg-rose-500/10 text-rose-400 ring-rose-500/20",
    hoverBorder: "hover:border-rose-500/40",
    glowColor: "hover:shadow-rose-500/5",
  },
};

// ─── Carte individuelle ───────────────────────────────────────────────────────

function ReferenceCard({ ref: _ref, ...props }: { item: ResourceReference }) {
  const { item } = props;
  const config = TYPE_CONFIG[item.type];
  const Icon = config.icon;

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={[
        "group relative flex flex-col gap-3 rounded-xl border border-slate-800/80",
        "bg-slate-900/60 p-4 backdrop-blur-sm",
        "transition-all duration-200",
        config.hoverBorder,
        "hover:bg-slate-900/90 hover:shadow-lg",
        config.glowColor,
      ].join(" ")}
    >
      {/* En-tête : icône + badge de type */}
      <div className="flex items-start justify-between gap-2">
        <span
          className={[
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
            "bg-slate-800 transition-colors duration-200 group-hover:bg-slate-700",
            config.accent,
          ].join(" ")}
        >
          <Icon size={15} strokeWidth={1.75} />
        </span>

        <span
          className={[
            "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold",
            "uppercase tracking-wider ring-1",
            config.badgeBg,
          ].join(" ")}
        >
          {config.label}
        </span>
      </div>

      {/* Titre */}
      <p className="text-sm font-medium leading-snug text-slate-200 transition-colors duration-150 group-hover:text-white">
        {item.label}
      </p>

      {/* Pied : auteur + flèche */}
      <div className="mt-auto flex items-center justify-between">
        {item.author ? (
          <span className="rounded-md bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-500">
            {item.author}
          </span>
        ) : (
          <span />
        )}

        <ArrowUpRight
          size={14}
          strokeWidth={2}
          className="text-slate-600 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-400"
        />
      </div>
    </a>
  );
}

// ─── Props ────────────────────────────────────────────────────────────────────

interface ReferencePanelProps {
  references: ResourceReference[];
}

// ─── Composant principal ──────────────────────────────────────────────────────

export default function ReferencePanel({ references }: ReferencePanelProps) {
  if (references.length === 0) return null;

  return (
    <section aria-labelledby="references-heading" className="flex flex-col gap-4">
      {/* En-tête de section */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-800/60" />
        <h2
          id="references-heading"
          className="flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500"
        >
          <BookOpen size={12} strokeWidth={2} />
          Ressources de référence &amp; Apprentissage profond
        </h2>
        <div className="h-px flex-1 bg-slate-800/60" />
      </div>

      {/* Compteur */}
      <p className="text-xs text-slate-600">
        {references.length} ressource{references.length > 1 ? "s" : ""} sélectionnée{references.length > 1 ? "s" : ""} par nos architectes
      </p>

      {/* Grille de cartes */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {references.map((item, index) => (
          <ReferenceCard key={`${item.url}-${index}`} item={item} />
        ))}
      </div>
    </section>
  );
}
