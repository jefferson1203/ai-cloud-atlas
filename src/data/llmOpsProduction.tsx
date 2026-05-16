/**
 * llmOpsProduction.tsx
 *
 * Données de la thématique "LLM & LLMOps Production".
 */

import type { Node, Edge } from "@xyflow/react";

// ─── Palette de couleurs ──────────────────────────────────────────────────────

const THEME = {
  app: {
    bg: "#0f172a", border: "#64748b", text: "#e2e8f0", mutedText: "#94a3b8"
  },
  security: {
    bg: "#2e0f15", border: "#e11d48", text: "#fda4af", mutedText: "#fb7185"
  },
  finops: {
    bg: "#2b1800", border: "#f59e0b", text: "#fde68a", mutedText: "#fbbf24"
  },
  gateway: {
    bg: "#081f3d", border: "#0ea5e9", text: "#bae6fd", mutedText: "#7dd3fc"
  },
  observability: {
    bg: "#260e29", border: "#d946ef", text: "#f5d0fe", mutedText: "#e879f9"
  },
  models: {
    bg: "#062319", border: "#10b981", text: "#a7f3d0", mutedText: "#34d399"
  },
  layer: {
    bg: "#0f172a", border: "#1e293b", text: "#64748b"
  },
} as const;

const NODE_W = 200;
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

// ─── Coordonnées ──────────────────────────────────────────────────────────────

const X = {
  app: 100,
  guardrails: 350,
  cache: 600,
  gateway: 850,
  models: 1100,
};

const Y = {
  mainFlow: 200,
  observability: 350,
};

// ─── Nœuds ────────────────────────────────────────────────────────────────────

export const llmOpsNodes: Node[] = [
  // 1. POINT D'ENTRÉE
  {
    id: "node-app",
    position: { x: X.app, y: Y.mainFlow },
    data: { label: nodeLabel("Application Utilisateur", "Point d'entrée du prompt (Chatbot, API interne)", THEME.app) },
    style: nodeStyle(THEME.app),
  },

  // 2. COUCHE SÉCURITÉ
  {
    id: "node-guardrails",
    position: { x: X.guardrails, y: Y.mainFlow },
    data: { label: nodeLabel("Input Guardrails", "NeMo / Llama Guard : Détection injections, PII, toxicité", THEME.security) },
    style: nodeStyle(THEME.security),
  },

  // 3. COUCHE FINOPS
  {
    id: "node-cache",
    position: { x: X.cache, y: Y.mainFlow },
    data: { label: nodeLabel("Semantic Cache", "Redis / GPTCache : Réponse en <50ms si hit de cache", THEME.finops) },
    style: nodeStyle(THEME.finops),
  },

  // 4. COUCHE ROUTING
  {
    id: "node-gateway",
    position: { x: X.gateway, y: Y.mainFlow },
    data: { label: nodeLabel("Enterprise LLM Gateway", "LiteLLM / Portkey : Load-balancing, failover, clés API", THEME.gateway) },
    style: nodeStyle(THEME.gateway),
  },

  // 5. COUCHE OBSERVABILITÉ
  {
    id: "node-observability",
    position: { x: X.gateway, y: Y.observability },
    data: { label: nodeLabel("LLM Observability", "LangSmith / Arize : Tracing, latences, coût tokens/dpt", THEME.observability) },
    style: nodeStyle(THEME.observability),
  },

  // 6. COUCHE FOUNDATION MODELS
  {
    id: "node-models",
    position: { x: X.models, y: Y.mainFlow },
    data: { label: nodeLabel("Cloud AI Providers", "OpenAI GPT-4o, Anthropic Claude 3.5, AWS Bedrock", THEME.models) },
    style: nodeStyle(THEME.models),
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
    labelBgStyle: { fill: "#0f172a", fillOpacity: 0.8 },
  };
}

export const llmOpsEdges: Edge[] = [
  edge("e-app-guard", "node-app", "node-guardrails", THEME.app.border, true, "Prompt"),
  edge("e-guard-cache", "node-guardrails", "node-cache", THEME.security.border, true, "Validé"),
  edge("e-cache-gateway", "node-cache", "node-gateway", THEME.finops.border, true, "Miss"),
  edge("e-gateway-models", "node-gateway", "node-models", THEME.gateway.border, true, "Routage"),
  
  // Tracing (Asynchrone)
  edge("e-gateway-obs", "node-gateway", "node-observability", THEME.observability.border, true, "Logs Asynchrones"),
];
