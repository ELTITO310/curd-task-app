import { create } from "zustand";
import { getTasks } from "../lib/api";

export interface Task {
    id: string
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
}

interface TaskStore {
    tasks: Task[] | [],
    addTask: (task: Task) => void,
    removeTask: (id: string) => void,
    updateTask: (task: Task) => void,
    setTasks: (tasks: Task[]) => void,
}

export const useTaskStore = create<TaskStore>((set) => ({
    tasks: [],
    addTask: (task: Task) => set((state) => ({ tasks: [...state.tasks, task] })),
    removeTask: (id: string) => set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),
    updateTask: (task: Task) => set((state) => ({ tasks: state.tasks.map((t) => (t.id === task.id ? task : t)) })),
    setTasks: (tasks: Task[]) => set(() => ({ tasks })),
}))