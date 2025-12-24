
export enum UserRole {
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT'
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  rest: string;
  notes?: string;
}

export interface Workout {
  id: string;
  title: string;
  day: string;
  exercises: Exercise[];
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar: string;
  goals?: string[];
  workouts?: Workout[];
  weightHistory?: { date: string; value: number }[];
}

export type ViewType = 'dashboard' | 'workouts' | 'evolution' | 'goals' | 'profile' | 'students';
