export type Department =
  | 'Engineering'
  | 'Marketing'
  | 'RH'
  | 'Finance'
  | 'Operations'
  | 'Autre';

export type PostType = 'rex' | 'idea' | 'tip';

export interface CommunityPost {
  id: string;
  author: string;
  role: string;
  department: Department;
  type: PostType;
  title: string;
  content: string;
  impact?: string; // ex: "2h gagnées / jour", "Zéro papier"
  likes: number;
  liked?: boolean; // État local pour gérer le toggle de like
  createdAt: string; // Format ISO
}
