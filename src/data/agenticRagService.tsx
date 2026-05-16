/**
 * agenticRagService.tsx
 *
 * Données de la thématique "Enterprise AI Agents" - Agentic RAG Customer Support.
 */

import type { Node, Edge } from "@xyflow/react";

// ─── Palette de couleurs ──────────────────────────────────────────────────────

const THEME = {
  input: { bg: "#0f172a", border: "#64748b", text: "#e2e8f0", mutedText: "#94a3b8" }, // Slate
  router: { bg: "#260e29", border: "#d946ef", text: "#f5d0fe", mutedText: "#e879f9" }, // Fuchsia
  rag: { bg: "#062319", border: "#10b981", text: "#a7f3d0", mutedText: "#34d399" }, // Emerald
  escalation: { bg: "#2b1800", border: "#f59e0b", text: "#fde68a", mutedText: "#fbbf24" }, // Amber
  output: { bg: "#081f3d", border: "#0ea5e9", text: "#bae6fd", mutedText: "#7dd3fc" }, // Sky
} as const;

const NODE_W = 190;
const NODE_H = 80;

// ─── Styles & Labels ──────────────────────────────────────────────────────────

function nodeStyle(theme: (typeof THEME)[keyof typeof THEME]): React.CSSProperties {
  return {
    background: theme.bg, border: `1px solid ${theme.border}`, borderRadius: 12,
    width: NODE_W, height: NODE_H, display: "flex", alignItems: "center",
    justifyContent: "center", padding: 0, boxShadow: `0 0 16px ${theme.border}18`,
  };
}

function nodeLabel(name: string, description: string, theme: (typeof THEME)[keyof typeof THEME]) {
  return (
    <div style={{ textAlign: "center", padding: "8px 12px" }}>
      <div style={{ fontWeight: 700, fontSize: 13, color: theme.text, lineHeight: 1.2, letterSpacing: "0.01em" }}>{name}</div>
      <div style={{ fontSize: 11, color: theme.mutedText, marginTop: 6, lineHeight: 1.3 }}>{description}</div>
    </div>
  );
}

// ─── Nœuds ────────────────────────────────────────────────────────────────────

export const agenticRagNodes: Node[] = [
  {
    id: "node-ticket", position: { x: 100, y: 250 },
    data: { label: nodeLabel("Incoming Ticket", "Email ou chat client entrant", THEME.input) },
    style: nodeStyle(THEME.input),
  },
  {
    id: "node-router", position: { x: 350, y: 250 },
    data: { label: nodeLabel("Intent Router LLM", "Analyse sémantique et qualification", THEME.router) },
    style: nodeStyle(THEME.router),
  },
  {
    id: "node-rag", position: { x: 650, y: 150 },
    data: { label: nodeLabel("Knowledge Base Retrieval", "Recherche RAG pour questions standards", THEME.rag) },
    style: nodeStyle(THEME.rag),
  },
  {
    id: "node-human", position: { x: 650, y: 350 },
    data: { label: nodeLabel("Human Escalation", "File d'attente plaintes / cas complexes", THEME.escalation) },
    style: nodeStyle(THEME.escalation),
  },
  {
    id: "node-synth", position: { x: 950, y: 250 },
    data: { label: nodeLabel("Response Synthesizer", "Génération de l'email officiel", THEME.output) },
    style: nodeStyle(THEME.output),
  },
];

// ─── Arêtes ───────────────────────────────────────────────────────────────────

function edge(id: string, source: string, target: string, color: string, animated = true, label?: string): Edge {
  return {
    id, source, target, animated, label,
    style: { stroke: color, strokeWidth: 2 }, markerEnd: { type: "arrowclosed" as const, color },
    labelStyle: { fill: "#94a3b8", fontWeight: 600, fontSize: 10 },
    labelBgStyle: { fill: "#0f172a", fillOpacity: 1, rx: 4 },
  };
}

export const agenticRagEdges: Edge[] = [
  edge("e-tkt-rt", "node-ticket", "node-router", THEME.input.border, true, "Message"),
  
  // Branchement du routeur
  edge("e-rt-rag", "node-router", "node-rag", THEME.rag.border, true, "Information Standard"),
  edge("e-rt-hum", "node-router", "node-human", THEME.escalation.border, true, "Escalade Requise"),
  
  // Convergence
  edge("e-rag-syn", "node-rag", "node-synth", THEME.rag.border, true, "Contexte Récupéré"),
];
