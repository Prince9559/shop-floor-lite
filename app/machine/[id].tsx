import { View, Button, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function MachineScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={{ padding: 20 }}>
      <Text>Machine: {id}</Text>
      <Button title="Start Downtime" onPress={() => router.push("/downtime")} />
      <Button title="Maintenance Checklist" onPress={() => router.push("/maintenance")} />
    </View>
  );
}
