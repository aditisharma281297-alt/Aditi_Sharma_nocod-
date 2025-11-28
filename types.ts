export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Workout {
  id: string;
  user_id: string;
  exercise: string;
  sets: number;
  reps: number;
  weight: number;
  notes?: string;
  created_at: string;
}

export type AuthStatus = 'idle' | 'authenticated' | 'unauthenticated';

export interface AuthState {
  user: User | null;
  status: AuthStatus;
}