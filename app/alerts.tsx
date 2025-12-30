import { View, Text, Button, FlatList } from "react-native";
import { useEffect } from "react";
import { useAlertStore } from "./store/alertStore";
import { useAuthStore } from "./store/authStore";

export default function Alerts() {
  const { alerts, addAlert, acknowledge } = useAlertStore();
  const email = useAuthStore((s) => s.email);

  useEffect(() => {
    const t = setInterval(addAlert, 15000);
    return () => clearInterval(t);
  }, []);

  return (
    <FlatList
      data={alerts}
      keyExtractor={(i) => i.id}
      renderItem={({ item }) => (
        <View>
          <Text>{item.status}</Text>
          <Button title="Acknowledge" onPress={() => acknowledge(item.id, email)} />
        </View>
      )}
    />
  );
}
