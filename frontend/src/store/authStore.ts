import {create} from 'zustand'
import {createJSONStorage, persist} from 'zustand/middleware'

interface Task {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
}

interface User {
    name: string;
    email: string;
    id: string;
    tasks: Task[];
}

interface UserStore {
    isAuthenticate: boolean;
    user: User | null;
    signIn: (user: User) => void;
    signOut: () => void;
}

export const useAuthStore = create<UserStore>()(persist(
  (set) => ({
    isAuthenticate: false,
    user: null,
    signIn: (user: User) => set({ user, isAuthenticate: true }),
    signOut: () => set({ user: null, isAuthenticate: false })
  }),
  {
    name: 'user-storage',
    storage: createJSONStorage(() => localStorage)
  }
));