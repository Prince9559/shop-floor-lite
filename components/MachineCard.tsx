import { View, Text, TouchableOpacity } from "react-native";

export default function MachineCard({ machine, onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ padding: 15, borderWidth: 1, marginBottom: 10 }}>
        <Text>{machine.name}</Text>
        <Text>Status: {machine.status}</Text>
      </View>
    </TouchableOpacity>
  );
}
