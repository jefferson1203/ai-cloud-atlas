"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Sidebar, { type TabId } from "@/components/Sidebar";
import DiagramCanvas from "@/components/DiagramCanvas";
import TagFilterBar from "@/components/TagFilterBar";
import DiagramSelector from "@/components/DiagramSelector";
import ReferencePanel from "@/components/ReferencePanel";
import CommunityFeed from "@/components/CommunityFeed";
import DiscussionThread from "@/components/DiscussionThread";
import { getDiagramsByCategory, getUniqueTags } from "@/data/registry";
import type { DiagramMetadata } from "@/types/diagram";
import { Layers, Cpu, Network, Database, Bot, Shield, MessageSquare, LayoutGrid, SlidersHorizontal } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface TabMeta {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  accentColor: string;
}

// ─── Tab metadata ─────────────────────────────────────────────────────────────

const TAB_META: Record<TabId, TabMeta> = {
  cloud: {
    title: "Cloud Providers Matrix",
    subtitle:
      "Comparaison stratégique AWS, GCP et Azure — services managés, pricing, régions et modèles de déploiement multi-cloud.",
    icon: Layers,
    accentColor: "indigo",
  },
  infra: {
    title: "AI Infrastructure & Hardware",
    subtitle:
      "GPU clusters (H100, A100), TPUs, edge computing et orchestration de workloads IA à grande échelle avec Kubernetes.",
    icon: Cpu,
    accentColor: "violet",
  },
  llm: {
    title: "LLM & LLMOps Production",
    subtitle:
      "Gateways LLM, semantic caching, optimisation des coûts d'inférence, fine-tuning et observabilité en production.",
    icon: Network,
    accentColor: "sky",
  },
  rag: {
    title: "Advanced RAG & GraphRAG",
    subtitle:
      "Évolution du RAG d'entreprise — GraphRAG, hybrid search, reranking, évaluation RAGAS et architectures multi-index.",
    icon: Database,
    accentColor: "emerald",
  },
  agents: {
    title: "Enterprise AI Agents",
    subtitle:
      "Systèmes multi-agents autonomes, orchestration LangGraph / AutoGen, mémoire long-terme et patterns de fiabilité.",
    icon: Bot,
    accentColor: "rose",
  },
  security: {
    title: "AI Security & Governance",
    subtitle:
      "Conformité AI Act, PII masking, souveraineté des données, red-teaming LLM et frameworks de gouvernance IA d'entreprise.",
    icon: Shield,
    accentColor: "amber",
  },
  community: {
    title: "Community REX & Ideas",
    subtitle:
      "Partagez vos retours d'expérience, idées de projets et astuces IA avec la communauté. Chaque insight compte.",
    icon: MessageSquare,
    accentColor: "fuchsia",
  },
};

// ─── Accent classes (Tailwind safe-listed) ────────────────────────────────────

const ACCENT: Record<string, { badge: string; glow: string; ring: string }> = {
  indigo: { badge: "bg-indigo-500/10 text-indigo-400 ring-indigo-500/20", glow: "from-indigo-600/10", ring: "ring-indigo-500/10" },
  violet: { badge: "bg-violet-500/10 text-violet-400 ring-violet-500/20", glow: "from-violet-600/10", ring: "ring-violet-500/10" },
  sky:    { badge: "bg-sky-500/10 text-sky-400 ring-sky-500/20",          glow: "from-sky-600/10",    ring: "ring-sky-500/10"    },
  emerald:{ badge: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/20", glow: "from-emerald-600/10", ring: "ring-emerald-500/10" },
  rose:   { badge: "bg-rose-500/10 text-rose-400 ring-rose-500/20",       glow: "from-rose-600/10",   ring: "ring-rose-500/10"   },
  amber:   { badge: "bg-amber-500/10 text-amber-400 ring-amber-500/20",    glow: "from-amber-600/10",  ring: "ring-amber-500/10"  },
  fuchsia: { badge: "bg-fuchsia-500/10 text-fuchsia-400 ring-fuchsia-500/20", glow: "from-fuchsia-600/10", ring: "ring-fuchsia-500/10" },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

/** État vide : aucun diagramme dans la thématique */
function EmptyDiagramState({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800/60 ring-1 ring-slate-700/50">
        <LayoutGrid size={22} className="text-slate-600" strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">Aucun diagramme disponible</p>
        <p className="mt-1 max-w-xs text-xs text-slate-600">
          Les diagrammes pour <span className="font-medium text-slate-500">{title}</span> seront
          ajoutés prochainement.
        </p>
      </div>
    </div>
  );
}

/** État vide : aucun résultat après filtrage par tags */
function NoFilterResultsState({ activeTags, onClear }: { activeTags: string[]; onClear: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800/60 ring-1 ring-slate-700/50">
        <SlidersHorizontal size={22} className="text-slate-600" strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">Aucun diagramme ne correspond</p>
        <p className="mt-1 text-xs text-slate-600">
          Aucun diagramme ne possède tous les tags :{" "}
          {activeTags.map((t) => (
            <span key={t} className="font-medium text-slate-400">{t} </span>
          ))}
        </p>
      </div>
      <button
        onClick={onClear}
        className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-slate-700"
      >
        Réinitialiser les filtres
      </button>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [currentTab, setCurrentTab]       = useState<TabId>("cloud");
  const [activeTags, setActiveTags]       = useState<string[]>([]);
  const [activeDiagramId, setActiveDiagramId] = useState<string | null>(null);

  // ── Derived: registry queries ──────────────────────────────────────────────
  const categoryDiagrams = useMemo(
    () => getDiagramsByCategory(currentTab),
    [currentTab]
  );

  const availableTags = useMemo(
    () => getUniqueTags(categoryDiagrams),
    [categoryDiagrams]
  );

  const filteredDiagrams = useMemo<DiagramMetadata[]>(
    () =>
      activeTags.length === 0
        ? categoryDiagrams
        : categoryDiagrams.filter((d) =>
            activeTags.every((t) => d.tags.includes(t))
          ),
    [categoryDiagrams, activeTags]
  );

  const activeDiagram = useMemo<DiagramMetadata | null>(
    () =>
      filteredDiagrams.find((d) => d.id === activeDiagramId) ??
      filteredDiagrams[0] ??
      null,
    [filteredDiagrams, activeDiagramId]
  );

  // ── Derived: UI helpers ────────────────────────────────────────────────────
  const meta   = TAB_META[currentTab];
  const accent = ACCENT[meta.accentColor];
  const Icon   = meta.icon;

  // registry stats pour le header
  const totalInCategory = categoryDiagrams.length;

  // ── Effects ────────────────────────────────────────────────────────────────
  /** Réinitialise filtres et sélection à chaque changement de thématique */
  useEffect(() => {
    setActiveTags([]);
    setActiveDiagramId(null);
  }, [currentTab]);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const toggleTag = useCallback(
    (tag: string) =>
      setActiveTags((prev) =>
        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      ),
    []
  );

  const clearTags     = useCallback(() => setActiveTags([]), []);
  const selectDiagram = useCallback((id: string) => setActiveDiagramId(id), []);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="flex h-screen overflow-hidden bg-slate-950">
      {/* ── Sidebar ── */}
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* ── Main ── */}
      <main className="flex flex-1 flex-col overflow-y-auto">

        {/* ── Top bar ── */}
        <header className="sticky top-0 z-10 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md">
          <div className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-3">
              <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ring-1 ${accent.badge}`}>
                <Icon size={18} strokeWidth={1.75} />
              </span>
              <div>
                <h1 className="text-lg font-semibold leading-tight text-slate-100">
                  {meta.title}
                </h1>
                <p className="text-xs text-slate-500">
                  AI &amp; Cloud Atlas — Thématique sélectionnée
                </p>
              </div>
            </div>

            {/* Stats chip */}
            <span className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ${accent.badge}`}>
              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
              {totalInCategory > 0
                ? `${filteredDiagrams.length} / ${totalInCategory} diagramme${totalInCategory > 1 ? "s" : ""}`
                : "Diagrammes à venir"}
            </span>
          </div>
        </header>

        {/* ── Body ── */}
        <div className="flex flex-1 flex-col gap-4 px-8 py-6">

          {/* Subtitle card */}
          <div className={`rounded-xl bg-gradient-to-br ${accent.glow} to-transparent p-px ring-1 ${accent.ring}`}>
            <div className="rounded-[11px] bg-slate-900/70 px-6 py-4">
              <p className="text-sm leading-relaxed text-slate-400">{meta.subtitle}</p>
            </div>
          </div>

          {/* ── Vue Community ── */}
          {currentTab === "community" ? (
            <CommunityFeed />
          ) : (
            <>
              {/* Controls bar */}
              {categoryDiagrams.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800/60 bg-slate-900/40 px-5 py-3">
                  <TagFilterBar tags={availableTags} activeTags={activeTags} onToggle={toggleTag} onClear={clearTags} />
                  {filteredDiagrams.length > 1 && (
                    <DiagramSelector diagrams={filteredDiagrams} activeDiagramId={activeDiagram?.id ?? null} onSelect={selectDiagram} />
                  )}
                </div>
              )}

              {/* Canvas zone */}
              <div className={`relative overflow-hidden rounded-2xl border border-slate-700/60 ring-1 ${accent.ring} min-h-[460px] transition-all duration-300`}>
                {activeDiagram ? (
                  <DiagramCanvas nodes={activeDiagram.nodes} edges={activeDiagram.edges} exportFileName={activeDiagram.id} />
                ) : activeTags.length > 0 ? (
                  <div className="flex h-full min-h-[460px] items-center justify-center bg-slate-900/20">
                    <NoFilterResultsState activeTags={activeTags} onClear={clearTags} />
                  </div>
                ) : (
                  <div className="flex h-full min-h-[460px] items-center justify-center bg-slate-900/20">
                    <EmptyDiagramState title={meta.title} />
                  </div>
                )}
              </div>

              {/* Références documentaires */}
              {activeDiagram?.references && activeDiagram.references.length > 0 && (
                <ReferencePanel references={activeDiagram.references} />
              )}

              {/* Fil de discussion */}
              {activeDiagram && (
                <DiscussionThread diagramId={activeDiagram.id} diagramTitle={activeDiagram.title} />
              )}
            </>
          )}

        </div>
      </main>
    </div>
  );
}
