import { View, Button, Text } from "react-native";
import { useQueueStore } from "./store/offlineQueueStore";
import { v4 as uuid } from "uuid";

export default function Maintenance() {
  const addToQueue = useQueueStore((s) => s.addToQueue);

  const complete = async () => {
    await addToQueue({
      id: uuid(),
      type: "MAINTENANCE",
      status: "DONE",
    });
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Maintenance Task</Text>
      <Button title="Mark Complete" onPress={complete} />
    </View>
  );
}
