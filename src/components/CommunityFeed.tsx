"use client";

import { useState, useId, useMemo } from "react";
import {
  ThumbsUp,
  Lightbulb,
  Zap,
  BookMarked,
  Send,
  Code,
  Briefcase,
  Users,
  LineChart,
  Settings,
  MoreHorizontal,
  Filter,
  ArrowDownWideNarrow,
  Trophy
} from "lucide-react";
import type { CommunityPost, Department, PostType } from "@/types/community";

// ─── Configuration ────────────────────────────────────────────────────────────

const TYPE_CONFIG: Record<PostType, { label: string; icon: React.ElementType; border: string; badge: string; text: string }> = {
  rex:  { label: "Retour d'Expérience", icon: BookMarked, border: "border-l-emerald-500", badge: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/20", text: "text-emerald-400" },
  idea: { label: "Idée de Projet",       icon: Lightbulb,  border: "border-l-violet-500",  badge: "bg-violet-500/10 text-violet-400 ring-violet-500/20", text: "text-violet-400" },
  tip:  { label: "Astuce Productivité",  icon: Zap,        border: "border-l-sky-500",     badge: "bg-sky-500/10 text-sky-400 ring-sky-500/20", text: "text-sky-400" },
};

const DEPT_CONFIG: Record<Department, { icon: React.ElementType }> = {
  Engineering: { icon: Code },
  Marketing:   { icon: Briefcase },
  RH:          { icon: Users },
  Finance:     { icon: LineChart },
  Operations:  { icon: Settings },
  Autre:       { icon: MoreHorizontal },
};

// ─── Avatar utils ─────────────────────────────────────────────────────────────

const PALETTE = [
  { bg: "bg-indigo-900/80",  text: "text-indigo-300"  },
  { bg: "bg-fuchsia-900/80", text: "text-fuchsia-300" },
  { bg: "bg-sky-900/80",     text: "text-sky-300"     },
  { bg: "bg-emerald-900/80", text: "text-emerald-300" },
  { bg: "bg-rose-900/80",    text: "text-rose-300"    },
  { bg: "bg-amber-900/80",   text: "text-amber-300"   },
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
  const h = Math.floor(diff / 3_600_000);
  const days = Math.floor(h / 24);
  if (days > 6) return `il y a ${Math.floor(days / 7)} sem`;
  if (days > 0) return `il y a ${days}j`;
  if (h > 0) return `il y a ${h}h`;
  return "à l'instant";
}

// ─── Données initiales ────────────────────────────────────────────────────────

const SEED_POSTS: CommunityPost[] = [
  {
    id: "1",
    author: "Yann Durand",
    role: "ML Engineer",
    department: "Engineering",
    type: "tip",
    title: "Réduire les coûts API LLM avec un Semantic Cache",
    content: "Tip pour réduire vos coûts API LLM de 30 à 50 % : implémentez du semantic caching avec Redis + pgvector. Au lieu de re-appeler OpenAI pour des questions similaires, vous vérifiez si une réponse proche existe dans votre cache vectoriel (cosine similarity > 0.92).",
    impact: "-43 % de coûts d'API",
    likes: 89,
    liked: false,
    createdAt: new Date(Date.now() - 2 * 3_600_000).toISOString(),
  },
  {
    id: "2",
    author: "Claire Lemaire",
    role: "Talent Acquisition Lead",
    department: "RH",
    type: "rex",
    title: "Tri automatisé des CVs avec un LLM local",
    content: "Nous avons déployé Mistral 7B en local (pour respecter le RGPD) afin de pré-qualifier les CVs entrants. Le modèle extrait les compétences clés et les compare à nos fiches de poste. Attention : l'IA ne rejette jamais un candidat, elle fait remonter les profils les plus pertinents pour une relecture humaine prioritaire.",
    impact: "+15h gagnées / semaine",
    likes: 156,
    liked: false,
    createdAt: new Date(Date.now() - 26 * 3_600_000).toISOString(),
  },
  {
    id: "3",
    author: "Thomas Lebrun",
    role: "Product Manager",
    department: "Marketing",
    type: "idea",
    title: "Générateur de landing pages dynamiques",
    content: "Et si on utilisait l'API Claude 3.5 Sonnet pour générer la structure et le copy de nos landing pages à la volée en fonction du segment de marché du visiteur ? On pourrait brancher ça à notre CMS headless.",
    likes: 31,
    liked: false,
    createdAt: new Date(Date.now() - 3 * 86_400_000).toISOString(),
  },
  {
    id: "4",
    author: "Sarah Marchand",
    role: "Financial Analyst",
    department: "Finance",
    type: "rex",
    title: "Automatisation des rapports ESG",
    content: "Nous avons automatisé la génération de nos rapports environnementaux (ESG) avec un pipeline Python + GPT-4o. La clé : structurer les prompts avec un template strict et valider les sorties via Pydantic avant injection dans Excel. Zéro hallucination mesurée sur le dernier trimestre.",
    impact: "8h manuelles évitées",
    likes: 47,
    liked: false,
    createdAt: new Date(Date.now() - 7 * 86_400_000).toISOString(),
  },
  {
    id: "5",
    author: "Amir Hoss",
    role: "SRE / DevOps",
    department: "Operations",
    type: "tip",
    title: "Alerte de sécurité IA dans la CI/CD",
    content: "Ajoutez un scanner de secrets spécifiquement entraîné pour repérer les clés API OpenAI, Anthropic et HuggingFace dans vos pipelines GitHub Actions. Les regex classiques ratent parfois les nouveaux formats de tokens.",
    impact: "Zéro fuite en prod",
    likes: 112,
    liked: true,
    createdAt: new Date(Date.now() - 12 * 3_600_000).toISOString(),
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  const c = avatarColor(name);
  const dim = size === "sm" ? "h-8 w-8 text-xs" : "h-10 w-10 text-sm";
  return (
    <div className={`${dim} ${c.bg} ${c.text} flex shrink-0 items-center justify-center rounded-full font-bold`}>
      {initials(name)}
    </div>
  );
}

function PostCard({ post, onLike }: { post: CommunityPost; onLike: (id: string) => void }) {
  const typeCfg = TYPE_CONFIG[post.type];
  const DeptIcon = DEPT_CONFIG[post.department].icon;
  const TypeIcon = typeCfg.icon;

  return (
    <article className={`relative flex flex-col gap-4 overflow-hidden rounded-xl border-y border-r border-slate-800/70 ${typeCfg.border} border-l-[3px] bg-slate-900/60 p-5 transition-all hover:bg-slate-900/80 hover:shadow-lg hover:shadow-black/20`}>
      
      {/* Header : Avatar + Infos + Impact Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar name={post.author} />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold text-slate-100">{post.author}</h3>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="truncate">{post.role}</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <DeptIcon size={10} />
                {post.department}
              </span>
              <span>·</span>
              <span>{relativeDate(post.createdAt)}</span>
            </div>
          </div>
        </div>

        {post.impact && (
          <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-slate-800/80 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-amber-300 ring-1 ring-amber-500/20">
            <Trophy size={10} />
            {post.impact}
          </div>
        )}
      </div>

      {/* Body : Title + Content */}
      <div>
        <h4 className={`mb-1.5 text-sm font-bold ${typeCfg.text} flex items-center gap-1.5`}>
           <TypeIcon size={14} strokeWidth={2.5} />
           {post.title}
        </h4>
        <p className="text-sm leading-relaxed text-slate-300 line-clamp-4">{post.content}</p>
      </div>

      {/* Footer : Type Badge + Likes */}
      <div className="mt-auto flex items-center justify-between border-t border-slate-800/60 pt-3">
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1 ${typeCfg.badge}`}>
          {typeCfg.label}
        </span>

        <button
          onClick={() => onLike(post.id)}
          className={[
            "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150",
            post.liked
              ? "bg-fuchsia-600/20 text-fuchsia-300 ring-1 ring-fuchsia-500/30"
              : "bg-slate-800/60 text-slate-400 hover:bg-slate-700 hover:text-slate-200",
          ].join(" ")}
        >
          <ThumbsUp size={13} strokeWidth={post.liked ? 2.5 : 1.75} />
          {post.likes}
        </button>
      </div>
    </article>
  );
}

// ─── Formulaire ───────────────────────────────────────────────────────────────

const POST_TYPES: { value: PostType; label: string }[] = [
  { value: "rex",  label: "Retour d'Expérience" },
  { value: "idea", label: "Idée de Projet" },
  { value: "tip",  label: "Astuce Productivité" },
];

function SubmitForm({ onSubmit }: { onSubmit: (p: CommunityPost) => void }) {
  const uid = useId();
  const [author, setAuthor] = useState("");
  const [role, setRole]     = useState("");
  const [department, setDepartment] = useState<Department>("Engineering");
  const [type, setType]     = useState<PostType>("rex");
  const [title, setTitle]   = useState("");
  const [content, setContent] = useState("");
  const [impact, setImpact] = useState("");
  const [error, setError]   = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !role.trim() || !title.trim() || !content.trim()) {
      setError("Les champs Nom, Rôle, Titre et Contenu sont requis.");
      return;
    }
    onSubmit({
      id: Date.now().toString(),
      author: author.trim(),
      role: role.trim(),
      department,
      type,
      title: title.trim(),
      content: content.trim(),
      impact: impact.trim() || undefined,
      likes: 0,
      liked: false,
      createdAt: new Date().toISOString(),
    });
    setAuthor(""); setRole(""); setTitle(""); setContent(""); setImpact(""); setError("");
  };

  const inputCls = "w-full rounded-lg border border-slate-700/60 bg-slate-800/60 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none ring-0 transition focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-2xl border border-slate-700/60 bg-slate-900/70 p-6 shadow-xl">
      <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
        <Send size={16} className="text-indigo-400" />
        Publier un REX ou une Idée
      </h2>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <input id={`${uid}-author`} value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Nom / Pseudo *" className={inputCls} />
        <input id={`${uid}-role`}   value={role}   onChange={(e) => setRole(e.target.value)}   placeholder="Rôle / Poste *" className={inputCls} />
        <select id={`${uid}-dept`} value={department} onChange={(e) => setDepartment(e.target.value as Department)} className={inputCls}>
          {Object.keys(DEPT_CONFIG).map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        {POST_TYPES.map(({ value, label }) => (
          <button key={value} type="button" onClick={() => setType(value)}
            className={["rounded-full border px-3 py-1 text-xs font-medium transition-all", type === value ? "border-indigo-500/50 bg-indigo-600/20 text-indigo-300" : "border-slate-700/60 bg-slate-800/60 text-slate-400 hover:border-slate-600 hover:text-slate-200"].join(" ")}
          >{label}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
         <input id={`${uid}-title`} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titre clair et accrocheur *" className={`${inputCls} md:col-span-3`} />
         <input id={`${uid}-impact`} value={impact} onChange={(e) => setImpact(e.target.value)} placeholder="Impact ex: +2h gagnées" className={inputCls} />
      </div>

      <textarea id={`${uid}-content`} value={content} onChange={(e) => setContent(e.target.value)} rows={3} placeholder="Détaillez le contexte, la solution technique et les résultats..." className={`${inputCls} resize-none`} />

      {error && <p className="text-xs text-rose-400">{error}</p>}

      <div className="flex justify-end">
        <button type="submit" className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-95 shadow-lg shadow-indigo-500/20">
           Publier sur le Feed
        </button>
      </div>
    </form>
  );
}

// ─── FilterBar ────────────────────────────────────────────────────────────────

interface FilterBarProps {
  filterType: PostType | "all";
  setFilterType: (val: PostType | "all") => void;
  filterDept: Department | "all";
  setFilterDept: (val: Department | "all") => void;
  sortBy: "recent" | "popular";
  setSortBy: (val: "recent" | "popular") => void;
}

function FeedFilterBar({ filterType, setFilterType, filterDept, setFilterDept, sortBy, setSortBy }: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800/60 bg-slate-900/40 px-5 py-3">
      {/* Left: Type filters */}
      <div className="flex flex-wrap items-center gap-2">
        <Filter size={14} className="text-slate-500 mr-1" />
        <button
          onClick={() => setFilterType("all")}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${filterType === "all" ? "bg-slate-700 text-white" : "bg-transparent text-slate-400 hover:bg-slate-800"}`}
        >
          Tous
        </button>
        {POST_TYPES.map(pt => (
          <button
            key={pt.value}
            onClick={() => setFilterType(pt.value)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${filterType === pt.value ? "bg-slate-700 text-white" : "bg-transparent text-slate-400 hover:bg-slate-800"}`}
          >
            {pt.label}
          </button>
        ))}
      </div>

      {/* Right: Dept dropdown & Sort */}
      <div className="flex flex-wrap items-center gap-3">
        <select 
          value={filterDept} 
          onChange={(e) => setFilterDept(e.target.value as Department | "all")}
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-indigo-500"
        >
          <option value="all">Tous les départements</option>
          {Object.keys(DEPT_CONFIG).map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>

        <div className="h-5 w-px bg-slate-700" />

        <div className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 p-1">
           <button 
             onClick={() => setSortBy("recent")}
             className={`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${sortBy === "recent" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-slate-200"}`}
           >
             <ArrowDownWideNarrow size={12} /> Récents
           </button>
           <button 
             onClick={() => setSortBy("popular")}
             className={`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${sortBy === "popular" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-slate-200"}`}
           >
             <ThumbsUp size={12} /> Populaires
           </button>
        </div>
      </div>
    </div>
  );
}

// ─── CommunityFeed ────────────────────────────────────────────────────────────

export default function CommunityFeed() {
  const [posts, setPosts] = useState<CommunityPost[]>(SEED_POSTS);
  
  // Filters state
  const [filterType, setFilterType] = useState<PostType | "all">("all");
  const [filterDept, setFilterDept] = useState<Department | "all">("all");
  const [sortBy, setSortBy]         = useState<"recent" | "popular">("recent");

  const handleLike = (id: string) => {
    setPosts((prev) => prev.map((p) => {
      if (p.id === id) {
        return { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 };
      }
      return p;
    }));
  };

  const handleSubmit = (post: CommunityPost) => setPosts((prev) => [post, ...prev]);

  // Derived state: filtered and sorted posts
  const displayedPosts = useMemo(() => {
    let result = [...posts];

    if (filterType !== "all") {
      result = result.filter(p => p.type === filterType);
    }
    
    if (filterDept !== "all") {
      result = result.filter(p => p.department === filterDept);
    }

    result.sort((a, b) => {
      if (sortBy === "popular") {
        return b.likes - a.likes;
      } else {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return result;
  }, [posts, filterType, filterDept, sortBy]);

  return (
    <div className="flex flex-col gap-6 pb-10">
      <SubmitForm onSubmit={handleSubmit} />
      
      <FeedFilterBar 
        filterType={filterType} setFilterType={setFilterType}
        filterDept={filterDept} setFilterDept={setFilterDept}
        sortBy={sortBy}         setSortBy={setSortBy}
      />

      <div className="flex items-center gap-2 text-xs text-slate-500">
        <span className="h-px flex-1 bg-slate-800" />
        <span>Affichage de {displayedPosts.length} publication{displayedPosts.length > 1 ? "s" : ""}</span>
        <span className="h-px flex-1 bg-slate-800" />
      </div>
      
      {displayedPosts.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {displayedPosts.map((p) => <PostCard key={p.id} post={p} onLike={handleLike} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-slate-500">
           <Filter size={32} className="mb-3 opacity-50" />
           <p>Aucune publication ne correspond à ces filtres.</p>
           <button onClick={() => { setFilterType("all"); setFilterDept("all"); }} className="mt-2 text-indigo-400 hover:underline text-sm">
             Réinitialiser les filtres
           </button>
        </div>
      )}
    </div>
  );
}
