import { create } from 'zustand';
import { User, Project, Task } from '../types';

interface AppState {
    user: User | null;
    token: string | null;
    projects: Project[];
    tasks: Task[];

    // Auth actions
    login: (user: User, token: string) => void;
    logout: () => void;

    // Project actions
    setProjects: (projects: Project[]) => void;
    addProject: (project: Project) => void;
    updateProject: (id: number, project: Partial<Project>) => void;
    deleteProject: (id: number) => void;

    // Task actions
    setTasks: (tasks: Task[]) => void;
    addTask: (task: Task) => void;
    updateTask: (id: number, task: Partial<Task>) => void;
    deleteTask: (id: number) => void;
}

export const useStore = create<AppState>((set) => ({
    user: null,
    token: localStorage.getItem('token'),
    projects: [],
    tasks: [],

    login: (user, token) => {
        localStorage.setItem('token', token);
        set({ user, token });
    },

    logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null, projects: [], tasks: [] });
    },

    setProjects: (projects) => set({ projects }),
    addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
    updateProject: (id, updatedProject) => set((state) => ({
        projects: state.projects.map(p => p.id === id ? { ...p, ...updatedProject } : p)
    })),
    deleteProject: (id) => set((state) => ({
        projects: state.projects.filter(p => p.id !== id)
    })),

    setTasks: (tasks) => set({ tasks }),
    addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
    updateTask: (id, updatedTask) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, ...updatedTask } : t)
    })),
    deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(t => t.id !== id)
    }))
}));
