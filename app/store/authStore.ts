import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Role = "OPERATOR" | "SUPERVISOR";

export const useAuthStore = create<any>((set) => ({
  email: null,
  role: null,
  tenant_id: "TENANT-001",

  login: async (email: string, role: Role) => {
    const token = "mock-jwt-token";
    await AsyncStorage.setItem(
      "auth",
      JSON.stringify({ email, role, token })
    );
    set({ email, role });
  },
}));
