export interface ArchitectureComment {
  id: string;
  diagramId: string;
  author: string;
  role: string;
  avatarUrl?: string;
  content: string;
  upvotes: number;
  hasUpvoted?: boolean; // État local pour le toggle du vote
  isVerifiedSolution?: boolean; // Pour mettre en valeur une réponse validée par un expert
  createdAt: string; // Format ISO
}
