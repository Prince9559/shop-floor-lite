import { create } from "zustand";
import { v4 as uuid } from "uuid";

export const useAlertStore = create<any>((set) => ({
  alerts: [],

  addAlert: () =>
    set((state: any) => ({
      alerts: [
        ...state.alerts,
        { id: uuid(), status: "CREATED", createdAt: Date.now() },
      ],
    })),

  acknowledge: (id: string, email: string) =>
    set((state: any) => ({
      alerts: state.alerts.map((a: any) =>
        a.id === id
          ? { ...a, status: "ACKNOWLEDGED", email, time: Date.now() }
          : a
      ),
    })),
}));
