/**
 * aiInfrastructure.tsx
 *
 * Données de la thématique "AI Infrastructure & Hardware".
 */

import type { Node, Edge } from "@xyflow/react";

// ─── Palette de couleurs ──────────────────────────────────────────────────────

const THEME = {
  aws: {
    bg: "#1a0d00", border: "#FF9900", text: "#FFB84D", mutedText: "#CC7A00"
  },
  azure: {
    bg: "#010d1f", border: "#0078D4", text: "#5BA8FF", mutedText: "#2E6DA8"
  },
  gcp: {
    bg: "#01150a", border: "#34A853", text: "#4FC86E", mutedText: "#1D7A3A"
  },
  nvidia: {
    bg: "#0a1f0a", border: "#76B900", text: "#8ce000", mutedText: "#5c8f00"
  },
  generic: {
    bg: "#0f172a", border: "#475569", text: "#94a3b8", mutedText: "#64748b"
  },
  layer: {
    bg: "#0f172a", border: "#1e293b", text: "#64748b"
  },
} as const;

const NODE_W = 210;
const NODE_H = 75;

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
      <div style={{ fontSize: 11, color: theme.mutedText, marginTop: 4, lineHeight: 1.3 }}>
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
    width: 140,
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

const X = { left: 100, center: 450, right: 800 };
const Y = {
  chips: 100,
  interconnect: 250,
  network: 400,
  managed: 550,
};
const LABEL_X = -180;

// ─── Nœuds ────────────────────────────────────────────────────────────────────

export const infraNodes: Node[] = [
  // Étiquettes de couches
  {
    id: "layer-chips",
    position: { x: LABEL_X, y: Y.chips + (NODE_H - 30) / 2 },
    data: { label: "Compute Chips" },
    style: layerLabelStyle(),
    selectable: false, draggable: false,
  },
  {
    id: "layer-interconnect",
    position: { x: LABEL_X, y: Y.interconnect + (NODE_H - 30) / 2 },
    data: { label: "Chip-to-Chip" },
    style: layerLabelStyle(),
    selectable: false, draggable: false,
  },
  {
    id: "layer-network",
    position: { x: LABEL_X, y: Y.network + (NODE_H - 30) / 2 },
    data: { label: "Cluster Network" },
    style: layerLabelStyle(),
    selectable: false, draggable: false,
  },
  {
    id: "layer-managed",
    position: { x: LABEL_X, y: Y.managed + (NODE_H - 30) / 2 },
    data: { label: "Cloud Managed" },
    style: layerLabelStyle(),
    selectable: false, draggable: false,
  },

  // 1. COUCHE COMPUTE CHIPS
  {
    id: "chip-trainium",
    position: { x: X.left, y: Y.chips },
    data: { label: nodeLabel("AWS Trainium / Inferentia", "Optimisation des coûts FinOps", THEME.aws) },
    style: nodeStyle(THEME.aws),
  },
  {
    id: "chip-nvidia",
    position: { x: X.center, y: Y.chips },
    data: { label: nodeLabel("NVIDIA H100 / A100", "Le standard du marché (Tensor Core)", THEME.nvidia) },
    style: nodeStyle(THEME.nvidia),
  },
  {
    id: "chip-tpu",
    position: { x: X.right, y: Y.chips },
    data: { label: nodeLabel("Google TPU v5p", "ASIC custom pour le Deep Learning", THEME.gcp) },
    style: nodeStyle(THEME.gcp),
  },

  // 2. COUCHE INTERCONNEXION
  {
    id: "interconnect-nvlink",
    position: { x: X.center, y: Y.interconnect },
    data: { label: nodeLabel("NVIDIA NVLink / NVSwitch", "Ultra-haute vitesse intra-serveur (900 Go/s)", THEME.nvidia) },
    style: nodeStyle(THEME.nvidia),
  },

  // 3. COUCHE INFRASTRUCTURE RÉSEAU CLUSTER
  {
    id: "network-roce",
    position: { x: X.left, y: Y.network },
    data: { label: nodeLabel("RoCE", "RDMA over Converged Ethernet", THEME.generic) },
    style: nodeStyle(THEME.generic),
  },
  {
    id: "network-infiniband",
    position: { x: X.center, y: Y.network },
    data: { label: nodeLabel("InfiniBand Networking", "Ultra-faible latence pour le distributed training", THEME.nvidia) },
    style: nodeStyle(THEME.nvidia),
  },

  // 4. COUCHE SERVICES CLOUD MANAGÉS
  {
    id: "managed-aws",
    position: { x: X.left, y: Y.managed },
    data: { label: nodeLabel("AWS UltraClusters", "Instances EC2 P5 / Trn1 massivement scalées", THEME.aws) },
    style: nodeStyle(THEME.aws),
  },
  {
    id: "managed-azure",
    position: { x: X.center, y: Y.managed },
    data: { label: nodeLabel("Azure AI Supercomputing", "Clusters de VMs propulsés par NDv5", THEME.azure) },
    style: nodeStyle(THEME.azure),
  },
  {
    id: "managed-gcp",
    position: { x: X.right, y: Y.managed },
    data: { label: nodeLabel("GCP Cloud TPU v5p Pods", "Orchestration scale-out de TPUs interconnectés", THEME.gcp) },
    style: nodeStyle(THEME.gcp),
  },
];

// ─── Arêtes ───────────────────────────────────────────────────────────────────

function edge(id: string, source: string, target: string, color: string): Edge {
  return {
    id,
    source,
    target,
    animated: true,
    style: { stroke: color, strokeWidth: 2 },
    markerEnd: { type: "arrowclosed" as const, color },
  };
}

export const infraEdges: Edge[] = [
  // Flux Nvidia principal
  edge("e-nv-chip-link", "chip-nvidia", "interconnect-nvlink", THEME.nvidia.border),
  edge("e-nv-link-net", "interconnect-nvlink", "network-infiniband", THEME.nvidia.border),
  edge("e-nv-net-azure", "network-infiniband", "managed-azure", THEME.nvidia.border),

  // Flux AWS Custom
  edge("e-aws-chip-net", "chip-trainium", "network-roce", THEME.aws.border),
  edge("e-aws-net-managed", "network-roce", "managed-aws", THEME.aws.border),

  // AWS UltraClusters utilise aussi du Nvidia + RoCE/EFA
  edge("e-nv-net-aws", "network-roce", "chip-nvidia", THEME.generic.border), // AWS P5 connect to RoCE/EFA
  
  // Flux GCP TPU (GCP gère son propre réseau ICI, on connecte direct)
  edge("e-gcp-chip-managed", "chip-tpu", "managed-gcp", THEME.gcp.border),
];
