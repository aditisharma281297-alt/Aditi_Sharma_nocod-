import { User, Workout } from '../types';

// Keys for localStorage
const USERS_KEY = 'fittrack_users';
const WORKOUTS_KEY = 'fittrack_workouts';
const SESSION_KEY = 'fittrack_session';

// Helper to delay for realism
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const storageService = {
  // --- Auth Simulation ---
  async signUp(name: string, email: string, password: string): Promise<User> {
    await delay(500);
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    
    if (users.find(u => u.email === email)) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    return newUser;
  },

  async login(email: string, password: string): Promise<User> {
    await delay(500);
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const user = users.find(u => u.email === email);
    
    // In a real app, check password hash. Here we just mock it.
    if (!user) {
      throw new Error('Invalid credentials');
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  },

  async logout(): Promise<void> {
    localStorage.removeItem(SESSION_KEY);
  },

  async getSession(): Promise<User | null> {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
  },

  // --- Workout CRUD ---
  async getWorkouts(userId: string): Promise<Workout[]> {
    await delay(300);
    const allWorkouts: Workout[] = JSON.parse(localStorage.getItem(WORKOUTS_KEY) || '[]');
    return allWorkouts
      .filter(w => w.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  },

  async getWorkout(id: string): Promise<Workout | null> {
    await delay(200);
    const allWorkouts: Workout[] = JSON.parse(localStorage.getItem(WORKOUTS_KEY) || '[]');
    return allWorkouts.find(w => w.id === id) || null;
  },

  async createWorkout(workout: Omit<Workout, 'id' | 'created_at'>): Promise<Workout> {
    await delay(400);
    const allWorkouts: Workout[] = JSON.parse(localStorage.getItem(WORKOUTS_KEY) || '[]');
    
    const newWorkout: Workout = {
      ...workout,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    };

    allWorkouts.push(newWorkout);
    localStorage.setItem(WORKOUTS_KEY, JSON.stringify(allWorkouts));
    return newWorkout;
  },

  async updateWorkout(id: string, updates: Partial<Workout>): Promise<Workout> {
    await delay(400);
    const allWorkouts: Workout[] = JSON.parse(localStorage.getItem(WORKOUTS_KEY) || '[]');
    const index = allWorkouts.findIndex(w => w.id === id);
    
    if (index === -1) throw new Error('Workout not found');

    const updatedWorkout = { ...allWorkouts[index], ...updates };
    allWorkouts[index] = updatedWorkout;
    localStorage.setItem(WORKOUTS_KEY, JSON.stringify(allWorkouts));
    return updatedWorkout;
  },

  async deleteWorkout(id: string): Promise<void> {
    await delay(300);
    const allWorkouts: Workout[] = JSON.parse(localStorage.getItem(WORKOUTS_KEY) || '[]');
    const filtered = allWorkouts.filter(w => w.id !== id);
    localStorage.setItem(WORKOUTS_KEY, JSON.stringify(filtered));
  }
};