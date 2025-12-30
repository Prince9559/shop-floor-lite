import { FlatList } from "react-native";
import { useRouter } from "expo-router";
import { MACHINES } from "./data/machines";
import MachineCard from "../components/MachineCard";

export default function Dashboard() {
  const router = useRouter();

  return (
    <FlatList
      data={MACHINES}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <MachineCard
          machine={item}
          onPress={() => router.push(`/machine/${item.id}`)}
        />
      )}
    />
  );
}
