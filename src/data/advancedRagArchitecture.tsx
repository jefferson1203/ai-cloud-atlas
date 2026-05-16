/**
 * advancedRagArchitecture.tsx
 *
 * Données de la thématique "Advanced RAG & GraphRAG".
 */

import type { Node, Edge } from "@xyflow/react";

// ─── Palette de couleurs ──────────────────────────────────────────────────────

const THEME = {
  data: {
    bg: "#2b1800", border: "#f59e0b", text: "#fde68a", mutedText: "#fbbf24" // Amber
  },
  storage: {
    bg: "#062319", border: "#10b981", text: "#a7f3d0", mutedText: "#34d399" // Emerald
  },
  llm: {
    bg: "#260e29", border: "#d946ef", text: "#f5d0fe", mutedText: "#e879f9" // Fuchsia
  },
  retrieval: {
    bg: "#081f3d", border: "#0ea5e9", text: "#bae6fd", mutedText: "#7dd3fc" // Sky
  },
  user: {
    bg: "#0f172a", border: "#64748b", text: "#e2e8f0", mutedText: "#94a3b8" // Slate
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

function layerLabelStyle(): React.CSSProperties {
  return {
    background: THEME.layer.bg,
    border: `1px dashed ${THEME.layer.border}`,
    borderRadius: 8,
    width: 160,
    fontSize: 10,
    fontWeight: 700,
    color: THEME.layer.text,
    textAlign: "center",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    padding: "6px 0",
  };
}

// ─── Coordonnées ──────────────────────────────────────────────────────────────

const X = {
  col1: 100,
  col2: 350,
  col3: 650,
  col4: 800,
  col5: 1050,
};

const Y = {
  ingestionTop: 100,
  ingestionBottom: 220,
  query: 400,
};

const LABEL_X = -120;

// ─── Nœuds ────────────────────────────────────────────────────────────────────

export const ragNodes: Node[] = [
  // Étiquettes de sections
  {
    id: "layer-ingestion",
    position: { x: LABEL_X, y: Y.ingestionTop + (NODE_H - 30) / 2 },
    data: { label: "Pipeline Ingestion" },
    style: layerLabelStyle(),
    selectable: false, draggable: false,
  },
  {
    id: "layer-query",
    position: { x: LABEL_X, y: Y.query + (NODE_H - 30) / 2 },
    data: { label: "Pipeline Requêtage" },
    style: layerLabelStyle(),
    selectable: false, draggable: false,
  },

  // 1. PIPELINE D'INGESTION
  {
    id: "node-docs",
    position: { x: X.col1, y: Y.ingestionTop },
    data: { label: nodeLabel("Documents Bruts", "Sources d'entreprise (Sharepoint, PDF, Notion)", THEME.data) },
    style: nodeStyle(THEME.data),
  },
  {
    id: "node-chunking",
    position: { x: X.col2, y: Y.ingestionTop },
    data: { label: nodeLabel("Advanced Chunking", "Découpage sémantique intelligent & Embedding", THEME.data) },
    style: nodeStyle(THEME.data),
  },
  {
    id: "node-vectordb",
    position: { x: X.col3, y: Y.ingestionTop },
    data: { label: nodeLabel("Vector Database", "Stockage des vecteurs (Qdrant, Milvus, Pinecone)", THEME.storage) },
    style: nodeStyle(THEME.storage),
  },
  {
    id: "node-extraction",
    position: { x: X.col2, y: Y.ingestionBottom },
    data: { label: nodeLabel("Entity Extraction", "Extraction de concepts & relations (LLM)", THEME.llm) },
    style: nodeStyle(THEME.llm),
  },
  {
    id: "node-kg",
    position: { x: X.col3, y: Y.ingestionBottom },
    data: { label: nodeLabel("Knowledge Graph", "Stockage des relations d'entreprise (Neo4j)", THEME.storage) },
    style: nodeStyle(THEME.storage),
  },

  // 2. PIPELINE DE REQUÊTAGE
  {
    id: "node-query",
    position: { x: X.col1, y: Y.query },
    data: { label: nodeLabel("Requête Utilisateur", "Question en langage naturel", THEME.user) },
    style: nodeStyle(THEME.user),
  },
  {
    id: "node-rewriting",
    position: { x: 300, y: Y.query },
    data: { label: nodeLabel("Query Rewriting", "Reformulation et expansion (LLM)", THEME.llm) },
    style: nodeStyle(THEME.llm),
  },
  {
    id: "node-retrieval",
    position: { x: 550, y: Y.query },
    data: { label: nodeLabel("Hybrid Retrieval", "Requête simultanée Vecteurs + Graphes", THEME.retrieval) },
    style: nodeStyle(THEME.retrieval),
  },
  {
    id: "node-reranking",
    position: { x: X.col4, y: Y.query },
    data: { label: nodeLabel("Reranking Engine", "Cohere / BGE : Filtrage du top K pertinent", THEME.retrieval) },
    style: nodeStyle(THEME.retrieval),
  },
  {
    id: "node-synthesis",
    position: { x: X.col5, y: Y.query },
    data: { label: nodeLabel("Contextual Synthesis", "Génération de la réponse ultra-précise (LLM)", THEME.llm) },
    style: nodeStyle(THEME.llm),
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

export const ragEdges: Edge[] = [
  // Flux Ingestion
  edge("e-docs-chunking", "node-docs", "node-chunking", THEME.data.border, false, "Texte"),
  edge("e-chunking-vectordb", "node-chunking", "node-vectordb", THEME.data.border, false, "Vecteurs"),
  edge("e-chunking-ext", "node-chunking", "node-extraction", THEME.data.border, false, "Texte"),
  edge("e-ext-kg", "node-extraction", "node-kg", THEME.llm.border, false, "Graphe"),

  // Flux Requêtage
  edge("e-query-rewrite", "node-query", "node-rewriting", THEME.user.border, true),
  edge("e-rewrite-retrieval", "node-rewriting", "node-retrieval", THEME.llm.border, true, "Requêtes Optimisées"),
  
  // Requêtage vers stockage
  edge("e-ret-vectordb", "node-retrieval", "node-vectordb", THEME.retrieval.border, true, "Sémantique"),
  edge("e-ret-kg", "node-retrieval", "node-kg", THEME.retrieval.border, true, "Relations"),
  
  // Flux final
  edge("e-ret-rerank", "node-retrieval", "node-reranking", THEME.retrieval.border, true, "Documents"),
  edge("e-rerank-synth", "node-reranking", "node-synthesis", THEME.retrieval.border, true, "Top K"),
];
