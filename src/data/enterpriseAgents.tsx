/**
 * enterpriseAgents.tsx
 *
 * Données de la thématique "Enterprise AI Agents".
 */

import type { Node, Edge } from "@xyflow/react";

// ─── Palette de couleurs ──────────────────────────────────────────────────────

const THEME = {
  core: {
    bg: "#260e29", border: "#d946ef", text: "#f5d0fe", mutedText: "#e879f9" // Fuchsia
  },
  memory: {
    bg: "#2b1800", border: "#f59e0b", text: "#fde68a", mutedText: "#fbbf24" // Amber
  },
  tools: {
    bg: "#081f3d", border: "#0ea5e9", text: "#bae6fd", mutedText: "#7dd3fc" // Sky
  },
  agent: {
    bg: "#062319", border: "#10b981", text: "#a7f3d0", mutedText: "#34d399" // Emerald
  },
  human: {
    bg: "#2e0f15", border: "#e11d48", text: "#fda4af", mutedText: "#fb7185" // Rose
  },
  layer: {
    bg: "#0f172a", border: "#1e293b", text: "#64748b"
  },
} as const;

const NODE_W = 180;
const NODE_H = 80;

// ─── Styles & Labels ──────────────────────────────────────────────────────────

function nodeStyle(theme: (typeof THEME)[keyof Omit<typeof THEME, "layer">]): React.CSSProperties {
  return {
    background: theme.bg,
    border: `1px solid ${theme.border}`,
    borderRadius: 12,
    width: NODE_W,
    height: NODE_H,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
    boxShadow: `0 0 16px ${theme.border}18`,
  };
}

function nodeLabel(name: string, description: string, theme: (typeof THEME)[keyof Omit<typeof THEME, "layer">]) {
  return (
    <div style={{ textAlign: "center", padding: "8px 12px" }}>
      <div style={{ fontWeight: 700, fontSize: 13, color: theme.text, lineHeight: 1.2, letterSpacing: "0.01em" }}>
        {name}
      </div>
      <div style={{ fontSize: 11, color: theme.mutedText, marginTop: 6, lineHeight: 1.3 }}>
        {description}
      </div>
    </div>
  );
}

function layerLabelStyle(width: number): React.CSSProperties {
  return {
    background: THEME.layer.bg,
    border: `1px dashed ${THEME.layer.border}`,
    borderRadius: 8,
    width,
    fontSize: 10,
    fontWeight: 700,
    color: THEME.layer.text,
    textAlign: "center",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    padding: "6px 0",
  };
}

// ─── Nœuds ────────────────────────────────────────────────────────────────────

export const agentNodes: Node[] = [
  // Étiquettes de sections
  {
    id: "layer-anatomy",
    position: { x: 100, y: 70 },
    data: { label: "Anatomie Core d'un Agent" },
    style: layerLabelStyle(360),
    selectable: false, draggable: false,
  },
  {
    id: "layer-system",
    position: { x: 500, y: 70 },
    data: { label: "Système Multi-Agent" },
    style: layerLabelStyle(380),
    selectable: false, draggable: false,
  },

  // SECTION A : ANATOMIE D'UN AGENT
  {
    id: "node-core",
    position: { x: 100, y: 150 },
    data: { label: nodeLabel("Agent Core / Brain", "Moteur de raisonnement (ReAct, GPT-4o)", THEME.core) },
    style: nodeStyle(THEME.core),
  },
  {
    id: "node-short-memory",
    position: { x: 100, y: 300 },
    data: { label: nodeLabel("Short-Term Memory", "Contexte de session, Historique (In-Memory)", THEME.memory) },
    style: nodeStyle(THEME.memory),
  },
  {
    id: "node-long-memory",
    position: { x: 280, y: 300 },
    data: { label: nodeLabel("Long-Term Memory", "Base de connaissances persistante (Vector DB)", THEME.memory) },
    style: nodeStyle(THEME.memory),
  },
  {
    id: "node-tools",
    position: { x: 100, y: 450 },
    data: { label: nodeLabel("Tool Execution Engine", "Capacité d'action (Code, SQL, APIs)", THEME.tools) },
    style: nodeStyle(THEME.tools),
  },

  // SECTION B : SYSTÈME MULTI-AGENT
  {
    id: "node-supervisor",
    position: { x: 600, y: 150 },
    data: { label: nodeLabel("Supervisor / Router", "Reçoit l'objectif, planifie et distribue", THEME.agent) },
    style: nodeStyle(THEME.agent),
  },
  {
    id: "node-research",
    position: { x: 500, y: 320 },
    data: { label: nodeLabel("Research Agent", "Spécialisé web & documents", THEME.agent) },
    style: nodeStyle(THEME.agent),
  },
  {
    id: "node-coder",
    position: { x: 700, y: 320 },
    data: { label: nodeLabel("Execution & Code Agent", "Sandbox d'exécution sécurisée", THEME.agent) },
    style: nodeStyle(THEME.agent),
  },
  {
    id: "node-human",
    position: { x: 600, y: 480 },
    data: { label: nodeLabel("Human-In-The-Loop", "Validation avant exécution critique", THEME.human) },
    style: nodeStyle(THEME.human),
  },
];

// ─── Arêtes ───────────────────────────────────────────────────────────────────

function edge(id: string, source: string, target: string, color: string, animated = true, label?: string): Edge {
  return {
    id,
    source,
    target,
    animated,
    label,
    style: { stroke: color, strokeWidth: 2 },
    markerEnd: { type: "arrowclosed" as const, color },
    labelStyle: { fill: "#94a3b8", fontWeight: 600, fontSize: 10 },
    labelBgStyle: { fill: "#0f172a", fillOpacity: 1, rx: 4 },
  };
}

export const agentEdges: Edge[] = [
  // Anatomie
  edge("e-core-short", "node-core", "node-short-memory", THEME.memory.border, true, "Lecture / Écriture"),
  edge("e-core-long", "node-core", "node-long-memory", THEME.memory.border, true, "Recherche"),
  edge("e-core-tools", "node-core", "node-tools", THEME.tools.border, true, "Appel d'outil"),
  
  // Outils vers Core (Retour de l'outil)
  edge("e-tools-core", "node-tools", "node-core", THEME.tools.border, true, "Résultat"),

  // Multi-Agent
  edge("e-sup-res", "node-supervisor", "node-research", THEME.agent.border, true, "Délégation"),
  edge("e-sup-cod", "node-supervisor", "node-coder", THEME.agent.border, true, "Délégation"),
  
  // Retour au superviseur
  edge("e-res-sup", "node-research", "node-supervisor", THEME.agent.border, true, "Résultat"),
  edge("e-cod-sup", "node-coder", "node-supervisor", THEME.agent.border, true, "Résultat"),

  // Validation humaine
  edge("e-sup-hum", "node-supervisor", "node-human", THEME.human.border, true, "Demande d'approbation"),
  edge("e-hum-sup", "node-human", "node-supervisor", THEME.human.border, true, "Validé / Rejeté"),
];
