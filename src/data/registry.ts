/**
 * registry.ts — Registre centralisé des diagrammes
 *
 * Chaque diagramme est enregistré ici avec ses métadonnées et ses données
 * React Flow. La page principale lit ce registre pour peupler dynamiquement
 * les filtres, le sélecteur et le canvas.
 *
 * Pour ajouter un nouveau diagramme :
 *   1. Créer son fichier de données dans src/data/
 *   2. L'importer ici
 *   3. Ajouter une entrée dans DIAGRAMS_REGISTRY
 */

import type { DiagramMetadata } from "@/types/diagram";
import { cloudNodes, cloudEdges } from "./cloudProviders";
import { infraNodes, infraEdges } from "./aiInfrastructure";

// ─── Registre ─────────────────────────────────────────────────────────────────

export const DIAGRAMS_REGISTRY: DiagramMetadata[] = [
  // ── Cloud ──────────────────────────────────────────────────────────────────
  {
    id: "cloud-providers-matrix",
    title: "Cloud Providers Matrix",
    description:
      "Comparaison structurelle des services AWS, Azure et GCP par couche " +
      "(Ingestion → Storage/Lake → ETL → Data Warehouse). " +
      "Idéal pour guider un choix de stack data multi-cloud.",
    category: "cloud",
    tags: ["Architecture", "Multi-Cloud", "Data Platform", "FinOps"],
    nodes: cloudNodes,
    edges: cloudEdges,
    references: [
      {
        type: "documentation",
        label: "AWS Architecture Center — Big Data Analytics",
        url: "https://aws.amazon.com/architecture/analytics-big-data/",
        author: "Amazon Web Services",
      },
      {
        type: "documentation",
        label: "Azure Synapse Analytics — Documentation officielle",
        url: "https://learn.microsoft.com/en-us/azure/synapse-analytics/overview-what-is",
        author: "Microsoft",
      },
      {
        type: "documentation",
        label: "Microsoft Fabric — Unified Analytics Platform",
        url: "https://learn.microsoft.com/en-us/fabric/get-started/microsoft-fabric-overview",
        author: "Microsoft",
      },
      {
        type: "documentation",
        label: "BigQuery — Architecture & Best Practices",
        url: "https://cloud.google.com/bigquery/docs/best-practices-performance-overview",
        author: "Google Cloud",
      },
      {
        type: "article",
        label: "Choosing a Multi-Cloud Data Platform Strategy",
        url: "https://cloud.google.com/architecture/framework/system-design/multicloud",
        author: "Google Cloud",
      },
      {
        type: "video",
        label: "Google Cloud Pub/Sub — Deep Dive & Architecture",
        url: "https://www.youtube.com/watch?v=MjEam95T0-0",
        author: "Google Cloud",
      },
      {
        type: "paper",
        label: "The Data Lakehouse — A New Generation of Data Platforms",
        url: "https://www.databricks.com/research/lakehouse-a-new-generation-of-open-platforms-that-unify-data-warehousing-and-advanced-analytics",
        author: "Databricks Research",
      },
      {
        type: "documentation",
        label: "Amazon Kinesis — Streaming Data Service",
        url: "https://docs.aws.amazon.com/streams/latest/dev/introduction.html",
        author: "Amazon Web Services",
      },
      {
        type: "article",
        label: "AWS vs Azure vs GCP — Data Engineering Comparison",
        url: "https://aws.amazon.com/comparison/aws-vs-azure-vs-google-cloud/",
        author: "Amazon Web Services",
      },
    ],
  },

  // ── Infra ─────────────────────────────────────────────────────────────────
  {
    id: "ai-infra-hardware",
    title: "AI Infrastructure & Compute Hardware Architecture",
    description:
      "Cartographie de la couche matérielle et des clusters de calcul pour l'entraînement et l'inférence à grande échelle.",
    category: "infra",
    tags: ["Hardware", "GPU", "Networking", "DataCenter"],
    nodes: infraNodes,
    edges: infraEdges,
    references: [
      {
        type: "paper",
        label: "NVIDIA H100 Tensor Core Architecture Whitepaper",
        url: "https://resources.nvidia.com/en-us-tensor-core",
        author: "NVIDIA",
      },
      {
        type: "documentation",
        label: "AWS EC2 UltraClusters Architecture",
        url: "https://aws.amazon.com/ec2/instance-types/p5/",
        author: "Amazon Web Services",
      },
      {
        type: "article",
        label: "Introducing Cloud TPU v5p and AI Hypercomputer",
        url: "https://cloud.google.com/blog/products/compute/introducing-cloud-tpu-v5p-and-ai-hypercomputer",
        author: "Google Cloud",
      },
    ],
  },

  // ── LLM — à venir ─────────────────────────────────────────────────────────
  // { id: "llm-gateway-pattern", category: "llm", tags: ["Gateway", "Caching", "FinOps"], ... }

  // ── RAG — à venir ─────────────────────────────────────────────────────────
  // { id: "advanced-rag-pipeline", category: "rag", tags: ["GraphRAG", "Reranking", "RAGAS"], ... }

  // ── Agents — à venir ──────────────────────────────────────────────────────
  // { id: "multi-agent-orchestration", category: "agents", tags: ["LangGraph", "AutoGen", "Memory"], ... }

  // ── Security — à venir ────────────────────────────────────────────────────
  // { id: "ai-governance-framework", category: "security", tags: ["AI Act", "PII", "Red-Teaming"], ... }
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Retourne tous les diagrammes d'une catégorie donnée */
export function getDiagramsByCategory(
  category: string
): DiagramMetadata[] {
  return DIAGRAMS_REGISTRY.filter((d) => d.category === category);
}

/** Retourne les tags uniques triés d'une liste de diagrammes */
export function getUniqueTags(diagrams: DiagramMetadata[]): string[] {
  return Array.from(new Set(diagrams.flatMap((d) => d.tags))).sort();
}
