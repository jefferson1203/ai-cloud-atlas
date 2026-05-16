/**
 * agentSelfCorrection.tsx
 *
 * Données de la thématique "Enterprise AI Agents" - Self-Correcting Code Generation Agent.
 */

import type { Node, Edge } from "@xyflow/react";

// ─── Palette de couleurs ──────────────────────────────────────────────────────

const THEME = {
  input: { bg: "#0f172a", border: "#64748b", text: "#e2e8f0", mutedText: "#94a3b8" }, // Slate
  llm: { bg: "#260e29", border: "#d946ef", text: "#f5d0fe", mutedText: "#e879f9" }, // Fuchsia
  sandbox: { bg: "#081f3d", border: "#0ea5e9", text: "#bae6fd", mutedText: "#7dd3fc" }, // Sky
  error: { bg: "#2e0f15", border: "#e11d48", text: "#fda4af", mutedText: "#fb7185" }, // Rose
  success: { bg: "#062319", border: "#10b981", text: "#a7f3d0", mutedText: "#34d399" }, // Emerald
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

export const selfCorrectionNodes: Node[] = [
  {
    id: "node-input", position: { x: 100, y: 200 },
    data: { label: nodeLabel("Task Input", "Objectif ou User Story initiale", THEME.input) },
    style: nodeStyle(THEME.input),
  },
  {
    id: "node-generator", position: { x: 350, y: 200 },
    data: { label: nodeLabel("Code Generator LLM", "Génération du code Python/TypeScript", THEME.llm) },
    style: nodeStyle(THEME.llm),
  },
  {
    id: "node-sandbox", position: { x: 650, y: 200 },
    data: { label: nodeLabel("Secure Sandbox", "Exécution du code et tests unitaires", THEME.sandbox) },
    style: nodeStyle(THEME.sandbox),
  },
  {
    id: "node-analyzer", position: { x: 650, y: 400 },
    data: { label: nodeLabel("Error Analyzer", "Extraction de la stack trace d'erreur", THEME.error) },
    style: nodeStyle(THEME.error),
  },
  {
    id: "node-deploy", position: { x: 950, y: 200 },
    data: { label: nodeLabel("Deployment Target", "Dépôt validé prêt pour la production", THEME.success) },
    style: nodeStyle(THEME.success),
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

export const selfCorrectionEdges: Edge[] = [
  edge("e-in-gen", "node-input", "node-generator", THEME.input.border, true, "Prompt"),
  edge("e-gen-box", "node-generator", "node-sandbox", THEME.llm.border, true, "Code Source"),
  
  // Boucle de succès / échec
  edge("e-box-dep", "node-sandbox", "node-deploy", THEME.success.border, true, "Tests Passés"),
  edge("e-box-err", "node-sandbox", "node-analyzer", THEME.error.border, true, "Tests Échoués"),
  
  // Rétroaction (Self-Correction)
  edge("e-err-gen", "node-analyzer", "node-generator", THEME.error.border, true, "Correction (Feedback Loop)"),
];
