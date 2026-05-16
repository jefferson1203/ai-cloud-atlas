"use client";

import { useState } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";
import DiagramCanvas from "./DiagramCanvas";
import type { DiagramMetadata } from "@/types/diagram";

// ─── Renderers Spécialisés ────────────────────────────────────────────────────

/**
 * Rendu Mermaid via l'API mermaid.ink (Zero dependency)
 */
function MermaidCanvas({ definition }: { definition: string }) {
  const [isLoading, setIsLoading] = useState(true);

  // Encodage base64 sûr pour l'UTF-8
  const encoded = typeof window !== "undefined" ? btoa(unescape(encodeURIComponent(definition))) : "";
  const url = `https://mermaid.ink/svg/${encoded}`;

  return (
    <div className="relative flex h-full min-h-[460px] w-full items-center justify-center bg-slate-900/30 p-8">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-indigo-500"></div>
        </div>
      )}
      <img
        src={url}
        alt="Mermaid Diagram"
        className={`max-h-[80vh] max-w-full object-contain transition-opacity duration-500 ${isLoading ? "opacity-0" : "opacity-100"}`}
        onLoad={() => setIsLoading(false)}
        loading="lazy"
      />
    </div>
  );
}

/**
 * Rendu de code brut stylisé avec bouton de copie
 */
function CodeCanvas({ snippet }: { snippet: { language: string; content: string } }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative h-full min-h-[460px] w-full overflow-hidden bg-[#0d1117] p-6 font-mono">
      <div className="absolute right-4 top-4 flex items-center gap-2">
        <span className="rounded-md bg-slate-800/80 px-2 py-1 text-xs font-semibold uppercase text-slate-400">
          {snippet.language}
        </span>
        <button
          onClick={handleCopy}
          title="Copier le code"
          className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-800 text-slate-300 opacity-0 transition-all hover:bg-slate-700 hover:text-white group-hover:opacity-100 active:scale-95"
        >
          {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
        </button>
      </div>
      <pre className="h-full w-full overflow-auto text-sm leading-relaxed text-slate-300">
        <code>{snippet.content}</code>
      </pre>
    </div>
  );
}

/**
 * Rendu Excalidraw via image SVG exportée
 */
function ExcalidrawCanvas({ url }: { url: string }) {
  return (
    <div className="flex h-full min-h-[460px] w-full items-center justify-center bg-slate-900/50 p-4">
      <img
        src={url}
        alt="Excalidraw Diagram"
        loading="lazy"
        className="max-h-[80vh] max-w-full rounded-xl object-contain drop-shadow-2xl"
      />
    </div>
  );
}

/**
 * Rendu Iframe pour Figma, Miro, ou démos interactives
 */
function IframeCanvas({ url }: { url: string }) {
  return (
    <div className="relative flex h-full min-h-[600px] w-full flex-col bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-4 py-2">
        <span className="text-xs font-medium text-slate-400">Aperçu interactif externe</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
        >
          Ouvrir l'original <ExternalLink size={12} />
        </a>
      </div>
      <iframe
        src={url}
        sandbox="allow-scripts allow-same-origin"
        className="h-full min-h-[560px] w-full border-0"
        title="Interactive Iframe"
      />
    </div>
  );
}

// ─── Composant Routeur Principal ──────────────────────────────────────────────

export default function UniversalCanvas({ diagram }: { diagram: DiagramMetadata }) {
  const type = diagram.renderType || "react-flow";

  switch (type) {
    case "react-flow":
      return (
        <DiagramCanvas
          nodes={diagram.nodes ?? []}
          edges={diagram.edges ?? []}
          exportFileName={diagram.id}
        />
      );
    case "mermaid":
      return <MermaidCanvas definition={diagram.mermaidDefinition ?? ""} />;
    case "code":
      return (
        <CodeCanvas
          snippet={diagram.codeSnippet ?? { language: "text", content: "" }}
        />
      );
    case "excalidraw":
      return <ExcalidrawCanvas url={diagram.excalidrawSvgUrl ?? ""} />;
    case "iframe":
      return <IframeCanvas url={diagram.iframeUrl ?? ""} />;
    default:
      return (
        <div className="flex h-full min-h-[460px] w-full flex-col items-center justify-center gap-2 bg-slate-900/20 text-slate-400">
          <p className="font-semibold">Moteur de rendu non supporté</p>
          <code className="rounded bg-slate-800 px-2 py-1 text-xs">{type}</code>
        </div>
      );
  }
}
