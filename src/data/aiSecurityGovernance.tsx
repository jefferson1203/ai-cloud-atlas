/**
 * aiSecurityGovernance.tsx
 *
 * Données de la thématique "AI Security & Governance".
 */

import type { Node, Edge } from "@xyflow/react";

// ─── Palette de couleurs ──────────────────────────────────────────────────────

const THEME = {
  user: {
    bg: "#0f172a", border: "#64748b", text: "#e2e8f0", mutedText: "#94a3b8" // Slate
  },
  security: {
    bg: "#2e0f15", border: "#e11d48", text: "#fda4af", mutedText: "#fb7185" // Rose
  },
  privacy: {
    bg: "#2b1800", border: "#f59e0b", text: "#fde68a", mutedText: "#fbbf24" // Amber
  },
  vault: {
    bg: "#260e29", border: "#d946ef", text: "#f5d0fe", mutedText: "#e879f9" // Fuchsia
  },
  sovereignty: {
    bg: "#062319", border: "#10b981", text: "#a7f3d0", mutedText: "#34d399" // Emerald
  },
  output: {
    bg: "#081f3d", border: "#0ea5e9", text: "#bae6fd", mutedText: "#7dd3fc" // Sky
  },
  layer: {
    bg: "#0f172a", border: "#1e293b", text: "#64748b"
  },
} as const;

const NODE_W = 190;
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

// ─── Nœuds ────────────────────────────────────────────────────────────────────

export const securityNodes: Node[] = [
  // 1. ENTRÉE UTILISATEUR COMPROMISE / CLASSIQUE
  {
    id: "node-prompt",
    position: { x: 100, y: 200 },
    data: { label: nodeLabel("Requête Utilisateur", "Contient potentiellement des secrets ou données PII", THEME.user) },
    style: nodeStyle(THEME.user),
  },

  // 2. PREMIÈRE BARRIÈRE : SÉCURITÉ DES PROMPTS
  {
    id: "node-firewall",
    position: { x: 350, y: 200 },
    data: { label: nodeLabel("Prompt Firewall", "Llama Guard : Bloque jailbreak et prompt injection", THEME.security) },
    style: nodeStyle(THEME.security),
  },

  // 3. DEUXIÈME BARRIÈRE : CONFIDENTIALITÉ DES DONNÉES
  {
    id: "node-pii",
    position: { x: 600, y: 200 },
    data: { label: nodeLabel("PII Masking", "Anonymisation automatique (Noms, Emails, CB)", THEME.privacy) },
    style: nodeStyle(THEME.privacy),
  },

  // 4. TROISIÈME BARRIÈRE : GOUVERNANCE ET SECRETS
  {
    id: "node-vault",
    position: { x: 600, y: 380 },
    data: { label: nodeLabel("Enterprise Key Vault", "HashiCorp / Azure : Gestion sécurisée des API Keys", THEME.vault) },
    style: nodeStyle(THEME.vault),
  },

  // 5. QUATRIÈME BARRIÈRE : COUCHE DE SOUVERAINETÉ ET CLOUD PRIVÉ
  {
    id: "node-vpc",
    position: { x: 850, y: 200 },
    data: { label: nodeLabel("Sovereign VPC", "Déploiement LLM isolé (Llama 3, Mistral) sans internet", THEME.sovereignty) },
    style: nodeStyle(THEME.sovereignty),
  },

  // 6. SORTIE : RÉINTERPRÉTATION ET DÉ-ANONYMISATION
  {
    id: "node-reid",
    position: { x: 1100, y: 200 },
    data: { label: nodeLabel("Re-identification Layer", "Réinjection des données réelles dans la réponse", THEME.output) },
    style: nodeStyle(THEME.output),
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

export const securityEdges: Edge[] = [
  // Flux principal
  edge("e-prompt-fw", "node-prompt", "node-firewall", THEME.user.border, true, "Texte Brut"),
  edge("e-fw-pii", "node-firewall", "node-pii", THEME.security.border, true, "Safe Prompt"),
  edge("e-pii-vpc", "node-pii", "node-vpc", THEME.privacy.border, true, "Tokens Anonymes"),
  edge("e-vpc-reid", "node-vpc", "node-reid", THEME.sovereignty.border, true, "Réponse Générée"),

  // Parallèle (Key Vault)
  edge("e-vault-vpc", "node-vault", "node-vpc", THEME.vault.border, true, "Secrets Injectés"),
];
