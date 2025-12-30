import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";

export const useQueueStore = create<any>((set, get) => ({
  queue: [],

  loadQueue: async () => {
    const q = await AsyncStorage.getItem("queue");
    if (q) set({ queue: JSON.parse(q) });
  },

  addToQueue: async (item: any) => {
    const updated = [...get().queue, item];
    await AsyncStorage.setItem("queue", JSON.stringify(updated));
    set({ queue: updated });
  },

  syncQueue: async () => {
    if (get().queue.length === 0) return;
    // simulate API upload
    await AsyncStorage.removeItem("queue");
    set({ queue: [] });
  },
}));

NetInfo.addEventListener((state) => {
  if (state.isConnected) {
    useQueueStore.getState().syncQueue();
  }
});
