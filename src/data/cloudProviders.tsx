/**
 * cloudProviders.tsx
 *
 * Données de la thématique "Cloud Providers Matrix".
 * Exporte `cloudNodes` et `cloudEdges` typés pour @xyflow/react.
 *
 * Grille logique :
 *   Colonnes → AWS (x:100) | Azure (x:450) | GCP (x:800)
 *   Lignes   → Ingestion (y:100) | Storage (y:250) | ETL (y:400) | DWH (y:550)
 */

import type { Node, Edge } from "@xyflow/react";

// ─── Palette de couleurs par provider ────────────────────────────────────────

const THEME = {
  aws: {
    bg: "#1a0d00",
    border: "#FF9900",
    text: "#FFB84D",
    mutedText: "#CC7A00",
    headerBg: "#2d1600",
    headerBorder: "#FF9900",
    headerText: "#FFAD33",
  },
  azure: {
    bg: "#010d1f",
    border: "#0078D4",
    text: "#5BA8FF",
    mutedText: "#2E6DA8",
    headerBg: "#011629",
    headerBorder: "#0078D4",
    headerText: "#5BA8FF",
  },
  gcp: {
    bg: "#01150a",
    border: "#34A853",
    text: "#4FC86E",
    mutedText: "#1D7A3A",
    headerBg: "#012010",
    headerBorder: "#34A853",
    headerText: "#4FC86E",
  },
  layer: {
    bg: "#0f172a",
    border: "#1e293b",
    text: "#64748b",
  },
} as const;

/** Largeur fixe des nœuds de service pour un alignement matriciel parfait */
const NODE_W = 195;

/** Hauteur fixe des nœuds de service */
const NODE_H = 68;

// ─── Factory : style d'un nœud de service ────────────────────────────────────

function serviceStyle(
  theme: (typeof THEME)[keyof Omit<typeof THEME, "layer">]
): React.CSSProperties {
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

// ─── Factory : label JSX d'un nœud de service ────────────────────────────────

function serviceLabel(
  name: string,
  description: string,
  theme: (typeof THEME)[keyof Omit<typeof THEME, "layer">]
): React.ReactNode {
  return (
    <div style={{ textAlign: "center", padding: "8px 12px" }}>
      <div
        style={{
          fontWeight: 700,
          fontSize: 12.5,
          color: theme.text,
          lineHeight: 1.2,
          letterSpacing: "0.01em",
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontSize: 10.5,
          color: theme.mutedText,
          marginTop: 4,
          lineHeight: 1.3,
        }}
      >
        {description}
      </div>
    </div>
  );
}

// ─── Factory : style d'un nœud d'en-tête de provider ─────────────────────────

function headerStyle(
  theme: (typeof THEME)[keyof Omit<typeof THEME, "layer">]
): React.CSSProperties {
  return {
    background: theme.headerBg,
    border: `1.5px solid ${theme.headerBorder}`,
    borderRadius: 14,
    width: NODE_W,
    fontWeight: 800,
    fontSize: 13,
    color: theme.headerText,
    letterSpacing: "0.04em",
    textAlign: "center",
    padding: "10px 0",
    boxShadow: `0 0 24px ${theme.headerBorder}28`,
  };
}

// ─── Factory : style d'un nœud d'étiquette de ligne ─────────────────────────

function layerLabelStyle(): React.CSSProperties {
  return {
    background: THEME.layer.bg,
    border: `1px dashed ${THEME.layer.border}`,
    borderRadius: 8,
    width: 115,
    fontSize: 10,
    fontWeight: 700,
    color: THEME.layer.text,
    textAlign: "center",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    padding: "6px 0",
  };
}

// ─── Coordonnées de la grille ────────────────────────────────────────────────

const X = { aws: 100, azure: 450, gcp: 800 } as const;
const Y = {
  header: 0,
  ingestion: 100,
  storage: 250,
  etl: 400,
  dw: 550,
} as const;

/** Décalage X des étiquettes de lignes (à gauche de la grille) */
const LABEL_X = -155;

// ─── Nœuds ───────────────────────────────────────────────────────────────────

export const cloudNodes: Node[] = [
  // ── En-têtes providers ──────────────────────────────────────────────────────
  {
    id: "header-aws",
    position: { x: X.aws, y: Y.header },
    data: { label: "☁️ Amazon Web Services" },
    style: headerStyle(THEME.aws),
    selectable: false,
  },
  {
    id: "header-azure",
    position: { x: X.azure, y: Y.header },
    data: { label: "☁️ Microsoft Azure" },
    style: headerStyle(THEME.azure),
    selectable: false,
  },
  {
    id: "header-gcp",
    position: { x: X.gcp, y: Y.header },
    data: { label: "☁️ Google Cloud" },
    style: headerStyle(THEME.gcp),
    selectable: false,
  },

  // ── Étiquettes de couches ───────────────────────────────────────────────────
  {
    id: "layer-ingestion",
    position: { x: LABEL_X, y: Y.ingestion + (NODE_H - 30) / 2 },
    data: { label: "Ingestion" },
    style: layerLabelStyle(),
    selectable: false,
    draggable: false,
  },
  {
    id: "layer-storage",
    position: { x: LABEL_X, y: Y.storage + (NODE_H - 30) / 2 },
    data: { label: "Storage / Lake" },
    style: layerLabelStyle(),
    selectable: false,
    draggable: false,
  },
  {
    id: "layer-etl",
    position: { x: LABEL_X, y: Y.etl + (NODE_H - 30) / 2 },
    data: { label: "Compute / ETL" },
    style: layerLabelStyle(),
    selectable: false,
    draggable: false,
  },
  {
    id: "layer-dw",
    position: { x: LABEL_X, y: Y.dw + (NODE_H - 30) / 2 },
    data: { label: "Data Warehouse" },
    style: layerLabelStyle(),
    selectable: false,
    draggable: false,
  },

  // ── AWS ─────────────────────────────────────────────────────────────────────
  {
    id: "aws-ingestion",
    position: { x: X.aws, y: Y.ingestion },
    data: {
      label: serviceLabel(
        "SQS / Kinesis",
        "Files & streaming temps réel",
        THEME.aws
      ),
    },
    style: serviceStyle(THEME.aws),
  },
  {
    id: "aws-storage",
    position: { x: X.aws, y: Y.storage },
    data: {
      label: serviceLabel(
        "Amazon S3",
        "Object store universel & data lake",
        THEME.aws
      ),
    },
    style: serviceStyle(THEME.aws),
  },
  {
    id: "aws-etl",
    position: { x: X.aws, y: Y.etl },
    data: {
      label: serviceLabel(
        "EMR / Glue",
        "Spark managé & ETL serverless",
        THEME.aws
      ),
    },
    style: serviceStyle(THEME.aws),
  },
  {
    id: "aws-dw",
    position: { x: X.aws, y: Y.dw },
    data: {
      label: serviceLabel(
        "Redshift / Athena",
        "DWH colonnaire & SQL on S3",
        THEME.aws
      ),
    },
    style: serviceStyle(THEME.aws),
  },

  // ── Azure ────────────────────────────────────────────────────────────────────
  {
    id: "azure-ingestion",
    position: { x: X.azure, y: Y.ingestion },
    data: {
      label: serviceLabel(
        "Service Bus / Event Hubs",
        "Messages & streaming Kafka-natif",
        THEME.azure
      ),
    },
    style: serviceStyle(THEME.azure),
  },
  {
    id: "azure-storage",
    position: { x: X.azure, y: Y.storage },
    data: {
      label: serviceLabel(
        "ADLS Gen2 / OneLake",
        "Data lake hiérarchique & Fabric",
        THEME.azure
      ),
    },
    style: serviceStyle(THEME.azure),
  },
  {
    id: "azure-etl",
    position: { x: X.azure, y: Y.etl },
    data: {
      label: serviceLabel(
        "Synapse Spark / Fabric",
        "Analytics unifié & Dataflow Gen2",
        THEME.azure
      ),
    },
    style: serviceStyle(THEME.azure),
  },
  {
    id: "azure-dw",
    position: { x: X.azure, y: Y.dw },
    data: {
      label: serviceLabel(
        "Synapse DW / Fabric WH",
        "MPP cloud & serverless lakehouse",
        THEME.azure
      ),
    },
    style: serviceStyle(THEME.azure),
  },

  // ── GCP ─────────────────────────────────────────────────────────────────────
  {
    id: "gcp-ingestion",
    position: { x: X.gcp, y: Y.ingestion },
    data: {
      label: serviceLabel(
        "Cloud Pub/Sub",
        "Messaging serverless global",
        THEME.gcp
      ),
    },
    style: serviceStyle(THEME.gcp),
  },
  {
    id: "gcp-storage",
    position: { x: X.gcp, y: Y.storage },
    data: {
      label: serviceLabel(
        "Cloud Storage",
        "Object store multi-région & classes",
        THEME.gcp
      ),
    },
    style: serviceStyle(THEME.gcp),
  },
  {
    id: "gcp-etl",
    position: { x: X.gcp, y: Y.etl },
    data: {
      label: serviceLabel(
        "Dataproc / Dataflow",
        "Spark managé & Apache Beam",
        THEME.gcp
      ),
    },
    style: serviceStyle(THEME.gcp),
  },
  {
    id: "gcp-dw",
    position: { x: X.gcp, y: Y.dw },
    data: {
      label: serviceLabel(
        "BigQuery",
        "DWH serverless à l'exabyte",
        THEME.gcp
      ),
    },
    style: serviceStyle(THEME.gcp),
  },
];

// ─── Arêtes ───────────────────────────────────────────────────────────────────

/** Factory : arête verticale stylisée par provider */
function verticalEdge(
  id: string,
  source: string,
  target: string,
  color: string
): Edge {
  return {
    id,
    source,
    target,
    animated: true,
    style: { stroke: color, strokeWidth: 1.75 },
    markerEnd: {
      type: "arrowclosed" as const,
      color,
    },
  };
}

export const cloudEdges: Edge[] = [
  // ── AWS (vertical) ──────────────────────────────────────────────────────────
  verticalEdge("e-aws-ing-sto", "aws-ingestion", "aws-storage", THEME.aws.border),
  verticalEdge("e-aws-sto-etl", "aws-storage", "aws-etl", THEME.aws.border),
  verticalEdge("e-aws-etl-dw", "aws-etl", "aws-dw", THEME.aws.border),

  // ── Azure (vertical) ────────────────────────────────────────────────────────
  verticalEdge("e-azure-ing-sto", "azure-ingestion", "azure-storage", THEME.azure.border),
  verticalEdge("e-azure-sto-etl", "azure-storage", "azure-etl", THEME.azure.border),
  verticalEdge("e-azure-etl-dw", "azure-etl", "azure-dw", THEME.azure.border),

  // ── GCP (vertical) ──────────────────────────────────────────────────────────
  verticalEdge("e-gcp-ing-sto", "gcp-ingestion", "gcp-storage", THEME.gcp.border),
  verticalEdge("e-gcp-sto-etl", "gcp-storage", "gcp-etl", THEME.gcp.border),
  verticalEdge("e-gcp-etl-dw", "gcp-etl", "gcp-dw", THEME.gcp.border),
];
