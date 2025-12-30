import { create } from "zustand";

export const useMaintenanceStore = create<any>((set) => ({
  tasks: [],
  completeTask: (id: string, note: string) =>
    set((state: any) => ({
      tasks: state.tasks.map((t: any) =>
        t.id === id ? { ...t, status: "DONE", note } : t
      ),
    })),
}));
