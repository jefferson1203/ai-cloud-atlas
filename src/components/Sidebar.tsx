"use client";

import { Layers, Cpu, Network, Database, Bot, Shield, MessageSquare } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type TabId =
  | "cloud"
  | "infra"
  | "llm"
  | "rag"
  | "agents"
  | "security"
  | "community";

interface NavItem {
  id: TabId;
  /** Libellé principal affiché dans la sidebar */
  label: string;
  /** Sous-titre contextuel (focus stratégique) */
  subtitle: string;
  icon: React.ElementType;
}

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

// ─── Nav items definition ─────────────────────────────────────────────────────

const NAV_ITEMS: NavItem[] = [
  {
    id: "cloud",
    label: "Cloud Providers Matrix",
    subtitle: "AWS · GCP · Azure · multi-cloud",
    icon: Layers,
  },
  {
    id: "infra",
    label: "AI Infrastructure & Hardware",
    subtitle: "GPU clusters · TPUs · edge",
    icon: Cpu,
  },
  {
    id: "llm",
    label: "LLM & LLMOps Production",
    subtitle: "Gateways · caching · coûts",
    icon: Network,
  },
  {
    id: "rag",
    label: "Advanced RAG & GraphRAG",
    subtitle: "Évolution RAG d'entreprise",
    icon: Database,
  },
  {
    id: "agents",
    label: "Enterprise AI Agents",
    subtitle: "Multi-agents · autonomie",
    icon: Bot,
  },
  {
    id: "security",
    label: "AI Security & Governance",
    subtitle: "AI Act · PII · souveraineté",
    icon: Shield,
  },
];

/** Onglet communautaire — séparé visuellement dans la sidebar */
const COMMUNITY_NAV_ITEMS: NavItem[] = [
  {
    id: "community",
    label: "Community REX & Ideas",
    subtitle: "REX · Idées · Astuces",
    icon: MessageSquare,
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Sidebar({ currentTab, setCurrentTab }: SidebarProps) {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-900">
      {/* Logo / Brand */}
      <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 shadow-lg shadow-indigo-500/30">
          {/* Simple SVG globe icon */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 text-white"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-100">
            AI &amp; Cloud Atlas
          </p>
          <p className="text-xs text-slate-400">Plateforme éducative</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          Thématiques
        </p>
        {NAV_ITEMS.map(({ id, label, subtitle, icon: Icon }) => {
          const isActive = currentTab === id;
          return (
            <button
              key={id}
              onClick={() => setCurrentTab(id)}
              className={[
                "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-150",
                isActive
                  ? "bg-indigo-600/20 text-indigo-300 shadow-sm ring-1 ring-indigo-500/30"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-100",
              ].join(" ")}
            >
              <span className={["flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-150", isActive ? "bg-indigo-600/30 text-indigo-400" : "bg-slate-800 text-slate-500 group-hover:bg-slate-700 group-hover:text-slate-300"].join(" ")}>
                <Icon size={15} strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium leading-tight">{label}</span>
                <span className={["block truncate text-[11px] leading-tight mt-0.5 transition-colors duration-150", isActive ? "text-indigo-400/70" : "text-slate-600 group-hover:text-slate-500"].join(" ")}>{subtitle}</span>
              </span>
              {isActive && <span className="ml-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />}
            </button>
          );
        })}

        {/* ── Séparateur Communauté ── */}
        <div className="mx-2 my-3 h-px bg-slate-800" />
        <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          Communauté
        </p>

        {COMMUNITY_NAV_ITEMS.map(({ id, label, subtitle, icon: Icon }) => {
          const isActive = currentTab === id;
          return (
            <button
              key={id}
              onClick={() => setCurrentTab(id)}
              className={[
                "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-150",
                isActive
                  ? "bg-fuchsia-600/20 text-fuchsia-300 shadow-sm ring-1 ring-fuchsia-500/30"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-100",
              ].join(" ")}
            >
              <span className={["flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-150", isActive ? "bg-fuchsia-600/30 text-fuchsia-400" : "bg-slate-800 text-slate-500 group-hover:bg-slate-700 group-hover:text-slate-300"].join(" ")}>
                <Icon size={15} strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium leading-tight">{label}</span>
                <span className={["block truncate text-[11px] leading-tight mt-0.5 transition-colors duration-150", isActive ? "text-fuchsia-400/70" : "text-slate-600 group-hover:text-slate-500"].join(" ")}>{subtitle}</span>
              </span>
              {isActive && <span className="ml-1 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-400" />}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 px-5 py-4">
        <p className="text-xs text-slate-600">
          &copy; {new Date().getFullYear()} AI &amp; Cloud Atlas
        </p>
      </div>
    </aside>
  );
}
