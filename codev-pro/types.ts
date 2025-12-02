export type UserRole = 'JUNIOR' | 'EXPERT' | 'ENTREPRISE';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  level: number;
  xp: number;
  badges: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  difficulty: 'Débutant' | 'Intermédiaire' | 'Avancé';
  status: 'Open' | 'In Progress' | 'Completed';
  mentorId: string;
  members: string[]; // User IDs
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'Backlog' | 'To Do' | 'Doing' | 'Code Review' | 'Done';
  assignee?: string;
  priority: 'Low' | 'Medium' | 'High';
}

export interface AIReviewResponse {
  review: string;
  score: number;
  suggestions: string[];
}
