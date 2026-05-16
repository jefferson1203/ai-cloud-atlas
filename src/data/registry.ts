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
import { llmOpsNodes, llmOpsEdges } from "./llmOpsProduction";
import { ragNodes, ragEdges } from "./advancedRagArchitecture";
import { agentNodes, agentEdges } from "./enterpriseAgents";
import { selfCorrectionNodes, selfCorrectionEdges } from "./agentSelfCorrection";
import { agenticRagNodes, agenticRagEdges } from "./agenticRagService";
import { securityNodes, securityEdges } from "./aiSecurityGovernance";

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

  // ── LLM ─────────────────────────────────────────────────────────────────
  {
    id: "llmops-enterprise-pipeline",
    title: "Enterprise LLMOps & Gateway Architecture",
    description: "Architecture de production industrialisée pour centraliser, sécuriser, superviser et optimiser les coûts des appels LLM à l'échelle d'une organisation.",
    category: "llm",
    tags: ["LLMOps", "FinOps", "Security", "Gateway", "Production"],
    nodes: llmOpsNodes,
    edges: llmOpsEdges,
    references: [
      {
        type: "documentation",
        label: "LiteLLM Enterprise Gateway Architecture",
        url: "https://docs.litellm.ai/docs/",
        author: "LiteLLM",
      },
      {
        type: "article",
        label: "Semantic Caching for LLM Applications",
        url: "https://redis.com/blog/semantic-caching-for-llm-applications/",
        author: "Redis",
      },
      {
        type: "documentation",
        label: "Arize Phoenix — LLM Tracing & Evaluation",
        url: "https://docs.arize.com/phoenix/",
        author: "Arize AI",
      },
      {
        type: "documentation",
        label: "LangSmith — Cost Tracking & ROI",
        url: "https://docs.smith.langchain.com/",
        author: "LangChain",
      }
    ]
  },

  // ── RAG ──────────────────────────────────────────────────────────────────
  {
    id: "advanced-rag-graphrag",
    title: "Enterprise Advanced RAG & GraphRAG Pipeline",
    description: "Architecture de recherche hybride combinant la recherche vectorielle et les graphes de connaissances pour éliminer les hallucinations et structurer le savoir de l'entreprise.",
    category: "rag",
    tags: ["RAG", "GraphRAG", "VectorDB", "Neo4j", "KnowledgeGraph"],
    nodes: ragNodes,
    edges: ragEdges,
    references: [
      {
        type: "paper",
        label: "GraphRAG: From Local to Global (Microsoft Research)",
        url: "https://arxiv.org/abs/2404.16130",
        author: "Microsoft Research",
      },
      {
        type: "article",
        label: "Building Hybrid RAG Applications with Neo4j",
        url: "https://neo4j.com/developer-blog/advanced-rag-strategies-neo4j/",
        author: "Neo4j",
      },
      {
        type: "documentation",
        label: "Advanced Chunking Strategies",
        url: "https://docs.llamaindex.ai/en/stable/optimizing/advanced_retrieval/node_postprocessors/",
        author: "LlamaIndex",
      }
    ]
  },

  // ── Agents ────────────────────────────────────────────────────────────────
  {
    id: "enterprise-multi-agents",
    title: "Enterprise Multi-Agent Orchestration & Core Anatomy",
    description: "Architecture d'un système multi-agent supervisé avec gestion de la mémoire, utilisation d'outils (Tool Calling) et boucles de validation humaine.",
    category: "agents",
    tags: ["Agents", "Multi-Agent", "LangGraph", "Orchestration", "Automation"],
    nodes: agentNodes,
    edges: agentEdges,
    references: [
      {
        type: "paper",
        label: "LLM Powered Autonomous Agents",
        url: "https://lilianweng.github.io/posts/2023-06-23-agent/",
        author: "Lilian Weng (OpenAI)",
      },
      {
        type: "documentation",
        label: "LangGraph Multi-Agent Architecture",
        url: "https://langchain-ai.github.io/langgraph/tutorials/multi_agent/multi-agent-collaboration/",
        author: "LangChain",
      },
      {
        type: "article",
        label: "ReAct: Synergizing Reasoning and Acting in Language Models",
        url: "https://react-lm.github.io/",
        author: "Princeton & Google Brain",
      }
    ]
  },
  {
    id: "agent-self-correction",
    title: "Self-Correcting Code Generation Agent",
    description: "Architecture d'un agent autonome capable de générer du code, de l'exécuter dans une sandbox isolée, d'analyser les logs d'erreurs et de s'auto-corriger jusqu'à réussite des tests.",
    category: "agents",
    tags: ["Agents", "Coding", "Self-Correction", "LangGraph"],
    nodes: selfCorrectionNodes,
    edges: selfCorrectionEdges,
    references: [
      {
        type: "paper",
        label: "Reflexion: Language Agents with Verbal Reinforcement Learning",
        url: "https://arxiv.org/abs/2303.11366",
        author: "MIT & Northeastern University",
      }
    ]
  },
  {
    id: "agentic-rag-service",
    title: "Agentic RAG Customer Support",
    description: "Pipeline d'agent de support client intelligent qui qualifie la demande, décide de manière autonome s'il doit interroger la base de connaissances (RAG) ou escalader à un humain.",
    category: "agents",
    tags: ["Agents", "RAG", "Routing", "CustomerService"],
    nodes: agenticRagNodes,
    edges: agenticRagEdges,
    references: [
      {
        type: "documentation",
        label: "LlamaIndex: Agentic RAG Patterns",
        url: "https://docs.llamaindex.ai/en/stable/use_cases/agents/",
        author: "LlamaIndex",
      }
    ]
  },
  {
    id: "mermaid-test-flow",
    title: "Mermaid Rendering Test",
    description: "Validation de l'intégration du moteur de rendu Mermaid JS textuel.",
    category: "agents",
    tags: ["Mermaid", "Testing", "Text-to-Diagram"],
    renderType: "mermaid",
    mermaidDefinition: `%%{init: {'theme': 'dark'}}%%\ngraph TD\n    A[Demande Support] --> B{Analyse LLM}\n    B -->|Cas Simple| C[Réponse Agentic RAG]\n    B -->|Cas Complexe| D[Escalade Humain]`,
  },

  // ── Security ──────────────────────────────────────────────────────────────
  {
    id: "ai-security-governance",
    title: "Enterprise AI Security, Governance & Compliance Architecture",
    description: "Pipeline de sécurité pour l'anonymisation des données privées (PII), la protection contre les injections de prompts, et la conformité aux réglementations comme l'EU AI Act.",
    category: "security",
    tags: ["Security", "Compliance", "Privacy", "PII", "Sovereignty"],
    nodes: securityNodes,
    edges: securityEdges,
    references: [
      {
        type: "documentation",
        label: "OWASP Top 10 for Large Language Model Applications",
        url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
        author: "OWASP Foundation",
      },
      {
        type: "paper",
        label: "Data Anonymization and PII Masking in ML Pipelines",
        url: "https://arxiv.org/abs/2102.10080",
        author: "Privacy Enhancing Technologies",
      },
      {
        type: "article",
        label: "EU AI Act: Compliance for High-Risk AI Systems",
        url: "https://artificialintelligenceact.eu/",
        author: "European Union",
      }
    ]
  }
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
