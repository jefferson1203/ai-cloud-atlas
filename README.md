# AI & Cloud Atlas

> **Plateforme éducative interactive de référence architecturale** — Cartographie et vulgarise les patterns Cloud modernes et l'état de l'art de l'IA Générative pour aligner les équipes techniques et les décideurs business.

<br/>

[![CI/CD](https://github.com/<ORG>/ai-cloud-atlas/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/<ORG>/ai-cloud-atlas/actions/workflows/ci-cd.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16.x-black?logo=next.js)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate.svg)](LICENSE)

---

## Table des matières

1. [🎯 Project Overview & Business Value](#-project-overview--business-value)
2. [🛠️ Architecture & Tech Stack](#️-architecture--tech-stack)
3. [🗂️ Data-Driven Design & Extensibility Guide](#️-data-driven-design--extensibility-guide)
4. [🚀 CI/CD & Deployment Pipeline](#-cicd--deployment-pipeline)
5. [📈 Taxonomy Matrix — Les 6 Piliers](#-taxonomy-matrix--les-6-piliers)
6. [⚡ Getting Started](#-getting-started)

---

## 🎯 Project Overview & Business Value

### Le problème

Les architectures Cloud et les patterns d'IA Générative évoluent à une vitesse que les équipes peinent à absorber. La documentation est dispersée, les schémas vieillissent rapidement, et le fossé entre les équipes techniques et les décideurs business ne cesse de s'agrandir.

### La solution

**AI & Cloud Atlas** est une plateforme web interactive qui centralise, structure et cartographie :

- **Les architectures Cloud** (AWS, Azure, GCP) — comparaison structurée par couches fonctionnelles (Ingestion → Storage → ETL → Data Warehouse)
- **L'infrastructure IA** — GPU clusters, TPUs, orchestration Kubernetes
- **Les pipelines LLM en production** — Gateways, semantic caching, FinOps
- **Les architectures RAG avancées** — GraphRAG, hybrid search, évaluation RAGAS
- **Les systèmes multi-agents** — LangGraph, AutoGen, patterns de fiabilité
- **La gouvernance IA d'entreprise** — AI Act, PII masking, souveraineté des données

### Valeur business

| Bénéficiaire | Valeur délivrée |
|---|---|
| **Architectes & Tech Leads** | Source de vérité visuelle, diagrammes interactifs maintenables |
| **Engineering Managers** | Alignement rapide des équipes sur des décisions d'architecture |
| **CTO / Décideurs** | Rapports d'architecture exportables en **PNG haute définition (3×)** |
| **Développeurs juniors** | Onboarding accéléré sur les patterns Cloud et IA modernes |

> 💡 **Export HD** — Chaque diagramme est exportable en PNG haute résolution (pixelRatio 3×) via le bouton "Télécharger le schéma (PNG)", prêt pour insertion dans des rapports d'architecture ou des présentations executive.

---

## 🛠️ Architecture & Tech Stack

### Vue d'ensemble

```
src/
├── app/                    # Next.js App Router (layouts, pages)
│   ├── layout.tsx          # Layout global : Inter font, dark mode, SEO metadata
│   └── page.tsx            # Page principale data-driven (filtres, registry, canvas)
├── components/             # Composants UI réutilisables
│   ├── Sidebar.tsx         # Navigation latérale à 6 thématiques
│   ├── DiagramCanvas.tsx   # Canvas React Flow + export PNG
│   ├── TagFilterBar.tsx    # Filtrage dynamique par tags
│   └── DiagramSelector.tsx # Sélecteur de vues multiples
├── data/                   # Données des diagrammes
│   ├── registry.ts         # 🔑 Registre centralisé (source unique de vérité)
│   └── cloudProviders.tsx  # Layout des nœuds — Cloud Providers Matrix
└── types/
    └── diagram.ts          # Interface TypeScript stricte DiagramMetadata
```

### Stack technique justifiée

| Couche | Technologie | Justification architecturale |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | Server Components pour le SEO, file-based routing, layouts imbriqués, optimisation d'images native |
| **Langage** | TypeScript 5 (strict mode) | Typage exhaustif du registre de diagrammes, autocomplétion IDE, détection d'erreurs à la compilation |
| **Diagram Engine** | @xyflow/react | Le standard de fait pour les graphes nodaux React : pan/zoom fluide, handles configurables, custom nodes, performance sur des centaines de nœuds |
| **Styling** | Tailwind CSS 4 | Dark mode natif, classes utilitaires composables, pas de CSS mort en production, design system cohérent |
| **Icons** | lucide-react | Bibliothèque SVG tree-shakeable, cohérence visuelle, strokeWidth configurable |
| **Export** | html-to-image | Capture fidèle du viewport WebGL/HTML — support pixelRatio 3× pour export print-ready |
| **CI/CD** | GitHub Actions | Intégration native GitHub, matrice de jobs parallèles, cache npm et Next.js persistant |

### Décisions architecturales clés

**1. `use client` stratégique** — Seuls les composants qui nécessitent l'interactivité portent `"use client"`. Le layout global reste Server Component pour optimiser le TTI.

**2. Pattern Registry** — Le registre centralisé (`src/data/registry.ts`) est la **source unique de vérité** pour tous les diagrammes. La page principale ne connaît pas les données, elle interroge le registre. Respect du principe **Open/Closed** : ajouter un diagramme n'implique aucune modification du code UI.

**3. `useMemo` pour les dérivations** — Toutes les valeurs dérivées (filtrage par tags, sélection active, liste de tags disponibles) sont mémoïsées pour éviter les re-renders inutiles lors des interactions utilisateur.

**4. `ReactFlowProvider` encapsulé** — Le Provider est intégré dans `DiagramCanvas` plutôt que dans la page, rendant le composant **auto-suffisant** et utilisable sans configuration parente.

---

## 🗂️ Data-Driven Design & Extensibility Guide

### Comment fonctionne le registre

```
DIAGRAMS_REGISTRY (src/data/registry.ts)
        │
        ▼ getDiagramsByCategory(currentTab)
categoryDiagrams[]
        │
        ├──▶ getUniqueTags()  ──▶  <TagFilterBar />   (calculé dynamiquement)
        │
        └──▶ filter(activeTags)
                    │
                    ▼ find(activeDiagramId) ?? [0]
              activeDiagram  ──▶  <DiagramCanvas nodes edges />
```

**Principe Open/Closed en action** : L'interface (`page.tsx`) ne connaît que le type `DiagramMetadata`. Elle filtre, sélectionne et affiche sans jamais être modifiée lors de l'ajout d'un nouveau diagramme.

---

### ⏱️ Ajouter un nouveau diagramme en < 2 minutes

#### Étape 1 — Créer le fichier de données

```tsx
// src/data/llmGateway.tsx
import type { Node, Edge } from "@xyflow/react";

export const llmGatewayNodes: Node[] = [
  {
    id: "client",
    type: "input",
    position: { x: 80, y: 200 },
    data: { label: "🖥️ Client Application" },
    style: { background: "#1a0d00", border: "1px solid #FF9900", borderRadius: 12 },
  },
  {
    id: "gateway",
    position: { x: 340, y: 200 },
    data: { label: "🔀 LLM Gateway" },
    style: { background: "#0a0f1e", border: "1px solid #0078D4", borderRadius: 12 },
  },
  // ... autres nœuds
];

export const llmGatewayEdges: Edge[] = [
  { id: "e1", source: "client", target: "gateway", animated: true },
];
```

#### Étape 2 — Définir les métadonnées strictes

Le type `DiagramMetadata` garantit la cohérence via TypeScript. Tout champ manquant est détecté **à la compilation** (et bloqué par la CI).

```ts
// src/types/diagram.ts
export interface DiagramMetadata {
  id: string;                // slug unique, utilisé pour le nom du fichier PNG exporté
  title: string;             // affiché dans le DiagramSelector
  description: string;       // affiché dans la subtitle card
  category: DiagramCategory; // 'cloud' | 'infra' | 'llm' | 'rag' | 'agents' | 'security'
  tags: string[];            // alimentent automatiquement la TagFilterBar
  nodes: Node[];
  edges: Edge[];
}
```

#### Étape 3 — Enregistrer dans le registre

Ajouter **une seule entrée** dans `src/data/registry.ts` :

```ts
import { llmGatewayNodes, llmGatewayEdges } from "./llmGateway";

export const DIAGRAMS_REGISTRY: DiagramMetadata[] = [
  // ... entrées existantes inchangées ...

  // ✅ Nouveau diagramme — aucune autre modification nécessaire
  {
    id: "llm-gateway-pattern",
    title: "LLM Gateway Pattern",
    description:
      "Architecture de gateway centralisé pour les appels LLM : " +
      "rate limiting, semantic caching, routing multi-provider et observabilité.",
    category: "llm",
    tags: ["Gateway", "Caching", "FinOps", "Architecture"],
    nodes: llmGatewayNodes,
    edges: llmGatewayEdges,
  },
];
```

**Résultat immédiat — sans toucher au code UI :**

- ✅ L'onglet "LLM & LLMOps Production" affiche le nouveau diagramme
- ✅ Les tags "Gateway", "Caching", "FinOps" apparaissent dans la `TagFilterBar`
- ✅ Le compteur dans le header passe à `1 / 1 diagramme`
- ✅ Le bouton export génère `llm-gateway-pattern.png`

---

## 🚀 CI/CD & Deployment Pipeline

### Cycle de vie du code

```
Developer Push / PR
        │
        ├──────────────────────────────────────────────────┐
        ▼                                                  ▼
┌─────────────────────────┐               ┌───────────────────────────┐
│  🔍 Job: verify          │               │  🏗️ Job: build             │
│  ─────────────────────  │               │  ─────────────────────    │
│  npm run lint            │               │  npm run build            │
│  npm run typecheck       │               │  Cache .next/cache        │
└─────────────────────────┘               │  Upload artifact          │
        │                                  └───────────────────────────┘
        └──────────────────────────────────────────────────┘
                              │
                    needs: [verify, build]
                    if: push main only
                              │
                              ▼
                ┌─────────────────────────────┐
                │  🚀 Job: deploy-vercel       │
                │  ─────────────────────────  │
                │  vercel build --prod        │
                │  vercel deploy --prebuilt   │
                │  → URL dans Job Summary     │
                └─────────────────────────────┘
```

### Phase 1 — Vérification (`verify`)

| Commande | Rôle | Bloquant |
|---|---|---|
| `npm run lint` | ESLint via `next lint` — détecte erreurs et mauvaises pratiques React | ✅ Oui |
| `npm run typecheck` | `tsc --noEmit` — vérifie la cohérence des types sans produire de bundle | ✅ Oui |

### Phase 2 — Build (`build`)

- Exécute `next build` en mode production pour valider l'absence d'erreurs
- **Cache persistant** sur `.next/cache` — clé composite `package-lock.json` + fichiers TS/TSX — réduit les builds répétitifs de ~60%
- Publie l'artefact `.next/` pour le déploiement (rétention 1 jour)

### Phase 3 — Déploiement Vercel (`deploy-vercel`)

```bash
# 1. Lier le projet (une seule fois, en local)
npx vercel link

# 2. Récupérer les identifiants
cat .vercel/project.json
# → { "orgId": "team_xxx", "projectId": "prj_yyy" }
```

Ajouter dans **GitHub → Settings → Secrets and variables → Actions** :

| Secret | Description |
|---|---|
| `VERCEL_TOKEN` | Créer sur [vercel.com/account/tokens](https://vercel.com/account/tokens) |
| `VERCEL_ORG_ID` | Champ `orgId` dans `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | Champ `projectId` dans `.vercel/project.json` |

> **Alternative GitHub Pages** — Le job `deploy-pages` est disponible en commentaire dans `.github/workflows/ci-cd.yml`. Nécessite `output: 'export'` dans `next.config.ts`. Aucun secret requis.

### Optimisations du pipeline

| Optimisation | Impact |
|---|---|
| `concurrency: cancel-in-progress` | Annule les runs obsolètes sur la même branche |
| `cache: "npm"` sur chaque job | Évite de re-télécharger `node_modules` (~30s économisés) |
| Cache `.next/cache` avec clé composite | Rebuilds incrémentaux — gain ~60% sur les builds répétitifs |
| `NEXT_TELEMETRY_DISABLED: "1"` | Supprime les appels réseau vers Vercel en CI |
| `timeout-minutes` par job | Garantit qu'aucun runner n'est bloqué indéfiniment |

---

## 📈 Taxonomy Matrix — Les 6 Piliers

| # | Pilier | Focus métier | Tags types |
|---|---|---|---|
| 1 | **Cloud Providers Matrix** | Décision de stack data multi-cloud : comparaison structurée AWS vs Azure vs GCP par couche fonctionnelle (Ingestion, Storage, ETL, DWH) | `Multi-Cloud`, `FinOps`, `Architecture` |
| 2 | **AI Infrastructure & Hardware** | Sélection et orchestration du matériel IA : GPU H100/A100, TPUs, edge inference, Kubernetes et cluster scheduling | `GPU`, `Hardware`, `Kubernetes` |
| 3 | **LLM & LLMOps Production** | Industrialisation des LLMs : gateway patterns, semantic caching, routing multi-provider et optimisation des coûts d'inférence | `Gateway`, `Caching`, `FinOps` |
| 4 | **Advanced RAG & GraphRAG** | Évolution du RAG d'entreprise : GraphRAG, hybrid search, reranking, évaluation RAGAS et architectures multi-index | `GraphRAG`, `Reranking`, `RAGAS` |
| 5 | **Enterprise AI Agents** | Systèmes multi-agents autonomes : orchestration LangGraph / AutoGen, mémoire long-terme et patterns de fiabilité | `LangGraph`, `AutoGen`, `Memory` |
| 6 | **AI Security & Governance** | Conformité réglementaire et sécurité IA : AI Act, PII masking, souveraineté des données et red-teaming LLM | `AI Act`, `PII`, `Red-Teaming` |

---

## ⚡ Getting Started

### Prérequis

- Node.js ≥ 20
- npm ≥ 10

### Installation

```bash
# Cloner le dépôt
git clone https://github.com/<ORG>/ai-cloud-atlas.git
cd ai-cloud-atlas

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

L'application est disponible sur **[http://localhost:3000](http://localhost:3000)**

### Scripts disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Compile l'application pour la production |
| `npm run start` | Démarre le serveur de production (après build) |
| `npm run lint` | Vérifie le code avec ESLint (`next lint`) |
| `npm run typecheck` | Vérifie les types TypeScript sans compiler |

---

## Licence

MIT — voir [LICENSE](LICENSE)

---

<p align="center">
  Construit avec ❤️ — <em>AI & Cloud Atlas</em>
</p>
