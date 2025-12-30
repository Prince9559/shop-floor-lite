import { View, Button, Text } from "react-native";
import { v4 as uuid } from "uuid";
import { useQueueStore } from "./store/offlineQueueStore";
import { useAuthStore } from "./store/authStore";

export default function Downtime() {
  const addToQueue = useQueueStore((s) => s.addToQueue);
  const tenant_id = useAuthStore((s) => s.tenant_id);

  const endDowntime = async () => {
    await addToQueue({
      id: uuid(),
      type: "DOWNTIME",
      reason: "POWER-GRID",
      start: Date.now() - 60000,
      end: Date.now(),
      tenant_id,
    });
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Downtime Running...</Text>
      <Button title="End Downtime" onPress={endDowntime} />
    </View>
  );
}
