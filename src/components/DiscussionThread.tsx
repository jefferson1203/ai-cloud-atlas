"use client";

import { useState, useId, useMemo, useEffect } from "react";
import { MessageSquare, Send, Clock, ChevronUp, CheckCircle, Flame, ListFilter } from "lucide-react";
import type { ArchitectureComment } from "@/types/comment";

// ─── Avatar utils ─────────────────────────────────────────────────────────────

const PALETTE = [
  { bg: "bg-indigo-900/80", text: "text-indigo-300"  },
  { bg: "bg-sky-900/80",    text: "text-sky-300"     },
  { bg: "bg-teal-900/80",   text: "text-teal-300"    },
  { bg: "bg-rose-900/80",   text: "text-rose-300"    },
  { bg: "bg-amber-900/80",  text: "text-amber-300"   },
  { bg: "bg-violet-900/80", text: "text-violet-300"  },
];

function avatarColor(name: string) {
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return PALETTE[hash % PALETTE.length];
}
function initials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}
function relativeDate(isoStr: string) {
  const diff = Date.now() - new Date(isoStr).getTime();
  const m = Math.floor(diff / 60_000);
  const h = Math.floor(m / 60);
  const days = Math.floor(h / 24);
  if (days > 0) return `il y a ${days}j`;
  if (h > 0) return `il y a ${h}h`;
  if (m > 0) return `il y a ${m}min`;
  return "à l'instant";
}

// ─── Données initiales (seed par diagramme) ───────────────────────────────────

const SEED_COMMENTS: Record<string, ArchitectureComment[]> = {
  "cloud-providers-matrix": [
    {
      id: "c1",
      diagramId: "cloud-providers-matrix",
      author: "Alexandre Torres",
      role: "Cloud Architect",
      content: "Pour un pipeline d'ingestion à très haut débit (>100k msg/sec), je vois que GCP propose Pub/Sub et AWS propose Kinesis. Avez-vous un retour d'expérience sur les coûts cachés de Kinesis Data Streams par rapport à la tarification purement au volume de Pub/Sub ?",
      upvotes: 12,
      hasUpvoted: false,
      isVerifiedSolution: false,
      createdAt: new Date(Date.now() - 5 * 86_400_000).toISOString(),
    },
    {
      id: "c2",
      diagramId: "cloud-providers-matrix",
      author: "Karim Mansour",
      role: "Lead Data Engineer @ OVHcloud",
      content: "Excellente question. J'ai migré une plateforme de Kinesis vers Pub/Sub l'an dernier. Avec Kinesis, tu paies à l'heure de 'shard' provisionné ET au PUT payload unit. Si ton trafic est très en dents de scie (spiky), tu dois soit sur-provisionner tes shards (très cher), soit gérer l'auto-scaling toi-même (complexe et lent à réagir). Pub/Sub est 100% serverless, tu ne paies vraiment qu'au volume. Pour des workloads imprévisibles, Pub/Sub est souvent 30 à 40% moins cher sur la facture finale.",
      upvotes: 45,
      hasUpvoted: true,
      isVerifiedSolution: true,
      createdAt: new Date(Date.now() - 4 * 86_400_000).toISOString(),
    },
    {
      id: "c3",
      diagramId: "cloud-providers-matrix",
      author: "Julie Chen",
      role: "Cloud Security Specialist",
      content: "Pour les projets souverains en France, n'oubliez pas qu'AWS Paris (eu-west-3) et Azure France Central ont tous deux des certifications HDS. GCP est plus limité sur ce point en région France, ce qui peut être décisif dans les secteurs réglementés (santé, banque, défense).",
      upvotes: 8,
      hasUpvoted: false,
      isVerifiedSolution: false,
      createdAt: new Date(Date.now() - 12 * 3_600_000).toISOString(),
    },
  ],
};

const DEFAULT_SEEDS = (diagramId: string): ArchitectureComment[] => [
  {
    id: `seed-${diagramId}`,
    diagramId,
    author: "Équipe AI & Cloud Atlas",
    role: "Plateforme éducative",
    content: "Soyez le premier à commenter ce diagramme ! Partagez vos retours d'expérience, questions techniques ou suggestions d'amélioration.",
    upvotes: 1,
    hasUpvoted: true,
    isVerifiedSolution: true,
    createdAt: new Date(Date.now() - 86_400_000).toISOString(),
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function CommentAvatar({ name, url }: { name: string; url?: string }) {
  if (url) {
    return <img src={url} alt={name} className="h-9 w-9 shrink-0 rounded-full object-cover" />;
  }
  const c = avatarColor(name);
  return (
    <div className={`h-9 w-9 ${c.bg} ${c.text} flex shrink-0 items-center justify-center rounded-full text-xs font-bold`}>
      {initials(name)}
    </div>
  );
}

function CommentCard({ comment, onUpvote }: { comment: ArchitectureComment; onUpvote: (id: string) => void }) {
  const isVerified = comment.isVerifiedSolution;

  return (
    <div
      className={[
        "flex gap-4 rounded-xl border p-4 transition-all duration-200",
        isVerified
          ? "border-emerald-500/30 bg-emerald-950/10 shadow-[0_0_15px_-3px_rgba(16,185,129,0.05)]"
          : "border-slate-800/60 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60",
      ].join(" ")}
    >
      {/* Colonne de vote (gauche) */}
      <div className="flex shrink-0 flex-col items-center gap-1">
        <button
          onClick={() => onUpvote(comment.id)}
          className={[
            "flex h-8 w-8 items-center justify-center rounded-md transition-all active:scale-90",
            comment.hasUpvoted
              ? "bg-indigo-600/20 text-indigo-400"
              : "bg-slate-800/50 text-slate-400 hover:bg-slate-700 hover:text-slate-300",
          ].join(" ")}
        >
          <ChevronUp size={18} strokeWidth={comment.hasUpvoted ? 3 : 2} />
        </button>
        <span className={`text-xs font-bold ${comment.hasUpvoted ? "text-indigo-400" : "text-slate-500"}`}>
          {comment.upvotes}
        </span>
      </div>

      {/* Contenu principal */}
      <div className="min-w-0 flex-1">
        {/* En-tête */}
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <CommentAvatar name={comment.author} url={comment.avatarUrl} />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-100">{comment.author}</span>
              {isVerified && (
                <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold tracking-wide text-emerald-400 ring-1 ring-emerald-500/20">
                  <CheckCircle size={10} strokeWidth={2.5} />
                  Solution Validée
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="rounded bg-slate-800 px-1.5 py-0.5 font-medium">{comment.role}</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock size={10} /> {relativeDate(comment.createdAt)}
              </span>
            </div>
          </div>
        </div>

        {/* Message */}
        <p className="text-sm leading-relaxed text-slate-300">{comment.content}</p>
      </div>
    </div>
  );
}

// ─── Formulaire de commentaire ────────────────────────────────────────────────

function CommentForm({ onSubmit }: { onSubmit: (c: ArchitectureComment) => void }) {
  const uid = useId();
  const [author,  setAuthor]  = useState("");
  const [role,    setRole]    = useState("");
  const [content, setContent] = useState("");
  const [error,   setError]   = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) { setError("Nom et message requis."); return; }
    onSubmit({
      id: Date.now().toString(),
      diagramId: "", // setted by parent
      author: author.trim(),
      role: role.trim() || "Utilisateur",
      content: content.trim(),
      upvotes: 0,
      hasUpvoted: false,
      isVerifiedSolution: false,
      createdAt: new Date().toISOString(),
    });
    setAuthor(""); setRole(""); setContent(""); setError("");
  };

  const inputCls = "w-full rounded-lg border border-slate-700/60 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30";

  return (
    <form onSubmit={handleSubmit} className="sticky top-4 flex flex-col gap-4 rounded-xl border border-slate-700/60 bg-slate-900/70 p-5 shadow-xl">
      <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
        <MessageSquare size={16} className="text-indigo-400" />
        Poser une question ou partager un avis
      </h3>

      <div className="flex flex-col gap-3">
        <input id={`${uid}-a`} value={author}  onChange={(e) => setAuthor(e.target.value)}  placeholder="Votre nom / pseudo *" className={inputCls} />
        <input id={`${uid}-r`} value={role}    onChange={(e) => setRole(e.target.value)}    placeholder="Rôle / Entreprise (ex: Lead Data Engineer)" className={inputCls} />
        <textarea id={`${uid}-c`} value={content} onChange={(e) => setContent(e.target.value)} rows={4} placeholder="Votre question technique ou retour d'expérience détaillé sur cette architecture…" className={`${inputCls} resize-none`} />
      </div>
      
      {error && <p className="text-xs text-rose-400">{error}</p>}
      
      <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-95 shadow-lg shadow-indigo-500/20">
        <Send size={14} /> Publier le commentaire
      </button>
    </form>
  );
}

// ─── DiscussionThread ─────────────────────────────────────────────────────────

interface DiscussionThreadProps {
  diagramId: string;
  diagramTitle: string;
}

export default function DiscussionThread({ diagramId, diagramTitle }: DiscussionThreadProps) {
  // On garde en mémoire tous les commentaires de la session
  const [allComments, setAllComments] = useState<ArchitectureComment[]>(() => {
    return Object.values(SEED_COMMENTS).flat();
  });
  const [sortBy, setSortBy] = useState<"top" | "recent">("top");

  // Injection des seeds par défaut lorsqu'on visite un diagramme vide pour la première fois
  useEffect(() => {
    setAllComments((prev) => {
      const hasComments = prev.some((c) => c.diagramId === diagramId);
      if (hasComments) return prev;
      return [...prev, ...DEFAULT_SEEDS(diagramId)];
    });
  }, [diagramId]);

  const handleUpvote = (id: string) => {
    setAllComments((prev) => prev.map((c) => {
      if (c.id === id) {
        const increment = c.hasUpvoted ? -1 : 1;
        return { ...c, hasUpvoted: !c.hasUpvoted, upvotes: c.upvotes + increment };
      }
      return c;
    }));
  };

  const handleAdd = (c: ArchitectureComment) => {
    // 1. Lier le commentaire au diagramme actif
    c.diagramId = diagramId;
    setAllComments((prev) => [c, ...prev]);
  };

  const displayedComments = useMemo(() => {
    // 2. Filtrer les commentaires pour ne garder que ceux du diagramme actif
    const filteredComments = allComments.filter(c => c.diagramId === diagramId);

    const sorted = [...filteredComments];
    sorted.sort((a, b) => {
      if (sortBy === "top") {
        // Solutions validées toujours en haut en mode "Top"
        if (a.isVerifiedSolution && !b.isVerifiedSolution) return -1;
        if (!a.isVerifiedSolution && b.isVerifiedSolution) return 1;
        return b.upvotes - a.upvotes;
      } else {
        // Mode "Récents" : pur chronologique
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
    return sorted;
  }, [allComments, diagramId, sortBy]);

  return (
    <section aria-labelledby="discussion-heading" className="flex flex-col gap-6 pt-6 mt-6 border-t border-slate-800/60">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 id="discussion-heading" className="flex items-center gap-2 text-lg font-bold text-slate-100">
            <MessageSquare size={18} className="text-indigo-400" />
            Espace d'Échange Technique
            <span className="ml-2 rounded-full bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-400">
              {displayedComments.length}
            </span>
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Discussions, Q&A et insights liés à <strong className="text-slate-300">{diagramTitle}</strong>
          </p>
        </div>

        {/* Tabs de Tri */}
        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/50 p-1">
          <button
            onClick={() => setSortBy("top")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
              sortBy === "top" ? "bg-slate-700 text-white shadow-sm" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
            }`}
          >
            <Flame size={14} className={sortBy === "top" ? "text-amber-400" : ""} /> Top
          </button>
          <button
            onClick={() => setSortBy("recent")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
              sortBy === "recent" ? "bg-slate-700 text-white shadow-sm" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
            }`}
          >
            <Clock size={14} className={sortBy === "recent" ? "text-sky-400" : ""} /> Récents
          </button>
        </div>
      </div>

      {/* Grid Layout : Form (Left/Top) | Thread (Right/Bottom) */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Colonne Formulaire (Sticky) */}
        <div className="lg:col-span-1">
          <CommentForm onSubmit={handleAdd} />
        </div>

        {/* Colonne Thread */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          {displayedComments.length > 0 ? (
            displayedComments.map((c) => <CommentCard key={c.id} comment={c} onUpvote={handleUpvote} />)
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-500">
              <ListFilter size={32} className="mb-3 opacity-50" />
              <p>Aucun commentaire pour le moment.</p>
              <p className="text-sm">Lancez la discussion !</p>
            </div>
          )}
        </div>
      </div>

    </section>
  );
}
