/**
 * DiagramCanvas.tsx
 *
 * Composant de canvas interactif basé sur @xyflow/react.
 * Fonctionnalités :
 *   - Rendu de nœuds et connexions fournis via props
 *   - Grille de fond, contrôles de zoom/pan, mini-map
 *   - Export PNG haute définition via html-to-image (capture le viewport exact)
 *   - S'adapte à 100% de la largeur/hauteur de son conteneur parent
 *   - ReactFlowProvider intégré pour que useReactFlow fonctionne correctement
 */

"use client";

import { useCallback, useRef } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useReactFlow,
  type Node,
  type Edge,
  type FitViewOptions,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { toPng } from "html-to-image";
import { Download } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface DiagramCanvasProps {
  /** Liste des nœuds à afficher dans le canvas */
  nodes: Node[];
  /** Liste des connexions entre les nœuds */
  edges: Edge[];
  /** Nom du fichier téléchargé (sans extension). Défaut : "diagram" */
  exportFileName?: string;
}

// ─── Constantes ───────────────────────────────────────────────────────────────

/** Options d'ajustement automatique de la vue au montage */
const FIT_VIEW_OPTIONS: FitViewOptions = {
  padding: 0.2,
  maxZoom: 1.2,
};

/** Styles CSS injectés pour surcharger le thème par défaut de ReactFlow */
const FLOW_STYLE: React.CSSProperties = {
  background: "transparent",
};

// ─── Sous-composant interne (accès au hook useReactFlow) ──────────────────────

function FlowCanvas({
  nodes,
  edges,
  exportFileName = "diagram",
}: DiagramCanvasProps) {
  const { getViewport } = useReactFlow();
  const containerRef = useRef<HTMLDivElement>(null);
  const isExporting = useRef(false);

  /**
   * Capture le viewport ReactFlow (.react-flow__viewport) via html-to-image
   * et déclenche le téléchargement d'un fichier PNG haute définition.
   *
   * On cible le wrapper du canvas (containerRef) avec un pixelRatio élevé
   * pour une qualité optimale, et on réinitialise les filtres CSS parasites.
   */
  const handleExport = useCallback(async () => {
    if (isExporting.current || !containerRef.current) return;

    // Cibler le viewport interne de ReactFlow pour capturer exactement
    // ce qui est visible à l'écran (nœuds + connexions rendus par SVG/HTML)
    const viewport = containerRef.current.querySelector<HTMLElement>(
      ".react-flow__viewport"
    );
    if (!viewport) return;

    isExporting.current = true;

    try {
      const dataUrl = await toPng(viewport, {
        // Haute résolution : x2 pour les écrans Retina, x3 pour l'export print
        pixelRatio: 3,
        // Fond explicite correspondant au thème sombre de l'application
        backgroundColor: "#020617", // slate-950
        // Filtres css à ignorer pour éviter les artefacts de capture
        filter: (node) =>
          !(node instanceof Element && node.classList.contains("react-flow__minimap")),
        // Forcer les styles inline pour les éléments SVG
        style: {
          // Retirer les transformations de zoom/pan avant export
          transform: `translate(${getViewport().x}px, ${getViewport().y}px) scale(${getViewport().zoom})`,
        },
      });

      // Déclencher le téléchargement navigateur
      const link = document.createElement("a");
      link.download = `${exportFileName}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("[DiagramCanvas] Erreur lors de l'export PNG :", error);
    } finally {
      isExporting.current = false;
    }
  }, [exportFileName, getViewport]);

  return (
    // Conteneur relatif nécessaire pour positionner le bouton flottant
    <div ref={containerRef} className="relative h-full w-full">
      {/* ── Bouton d'export flottant ── */}
      <button
        onClick={handleExport}
        title="Télécharger le schéma en PNG haute définition"
        className="
          absolute right-4 top-4 z-10
          flex items-center gap-2
          rounded-lg border border-slate-700/60
          bg-slate-900/80 px-3 py-2
          text-xs font-medium text-slate-300
          shadow-lg shadow-black/30
          backdrop-blur-sm
          transition-all duration-150
          hover:border-indigo-500/40 hover:bg-slate-800 hover:text-indigo-300
          active:scale-95
        "
      >
        <Download size={13} strokeWidth={2} />
        Télécharger le schéma (PNG)
      </button>

      {/* ── Canvas ReactFlow ── */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        style={FLOW_STYLE}
        fitView
        fitViewOptions={FIT_VIEW_OPTIONS}
        defaultEdgeOptions={{
          type: "smoothstep",
          interactionWidth: 20,
          zIndex: 1000,
          labelStyle: {
            fill: "#94a3b8",
            fontWeight: 600,
            fontSize: "11px",
            fontFamily: "Inter, sans-serif",
          },
          labelBgStyle: {
            fill: "#0f172a",
            fillOpacity: 0.9,
            rx: 4,
          },
          labelBgPadding: [6, 4],
        }}
        // Désactiver l'interaction avec les nœuds par défaut (mode lecture)
        // Retirer ces props pour rendre le canvas entièrement interactif
        nodesDraggable={true}
        nodesConnectable={false}
        elementsSelectable={true}
        // Accessibilité
        aria-label="Diagramme interactif"
      >
        {/* Grille de fond — dots pour un look moderne et discret */}
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#1e293b" // slate-800
        />

        {/* Contrôles de zoom/pan (bas gauche) */}
        <Controls
          showInteractive={false}
          className="!border-slate-700 !bg-slate-900 !shadow-lg"
        />

        {/* Mini-map (bas droit) — exclue de l'export via le filtre html-to-image */}
        <MiniMap
          className="react-flow__minimap !border-slate-700/50 !bg-slate-900/80"
          nodeColor="#4f46e5" // indigo-600
          maskColor="rgba(2, 6, 23, 0.7)"
        />
      </ReactFlow>
    </div>
  );
}

// ─── Composant exporté (avec Provider) ───────────────────────────────────────

/**
 * DiagramCanvas
 *
 * Enveloppe FlowCanvas dans un ReactFlowProvider pour que le hook
 * `useReactFlow` (nécessaire pour l'export) soit disponible même quand
 * ce composant est rendu à la racine de la page (sans Provider parent).
 *
 * @example
 * <DiagramCanvas nodes={myNodes} edges={myEdges} exportFileName="cloud-diagram" />
 */
export default function DiagramCanvas(props: DiagramCanvasProps) {
  return (
    <ReactFlowProvider>
      <FlowCanvas {...props} />
    </ReactFlowProvider>
  );
}
