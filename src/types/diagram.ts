import type { Node, Edge } from "@xyflow/react";

// ─── Category ─────────────────────────────────────────────────────────────────

export type DiagramCategory =
  | "cloud"
  | "infra"
  | "llm"
  | "rag"
  | "agents"
  | "security";

// ─── References ───────────────────────────────────────────────────────────────

/** Type de ressource de référence associée à un diagramme */
export type ReferenceType = "article" | "paper" | "video" | "documentation";

export interface ResourceReference {
  /** Catégorie de la ressource — détermine l'icône affichée */
  type: ReferenceType;
  /** Titre court de la ressource */
  label: string;
  /** URL externe — s'ouvre dans un nouvel onglet */
  url: string;
  /** Auteur ou organisation éditrice (ex: "AWS", "Google Cloud") */
  author?: string;
}

// ─── Diagram ──────────────────────────────────────────────────────────────────

export interface DiagramMetadata {
  /** Identifiant unique slug (ex: "cloud-providers-matrix") */
  id: string;
  /** Titre court affiché dans le sélecteur */
  title: string;
  /** Description longue affichée dans la carte de contexte */
  description: string;
  /** Catégorie qui mappe sur le TabId de la Sidebar */
  category: DiagramCategory;
  /** Tags libres pour le filtrage (ex: "FinOps", "Multi-Cloud") */
  tags: string[];
  /** Nœuds React Flow */
  nodes: Node[];
  /** Arêtes React Flow */
  edges: Edge[];
  /**
   * Références documentaires associées au diagramme.
   * Champ optionnel — rétrocompatible avec les entrées existantes du registre.
   */
  references?: ResourceReference[];
}
