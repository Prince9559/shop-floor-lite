import { View, Text } from "react-native";

export default function KPIBlock({ label, value }: any) {
  return (
    <View style={{ padding: 10, borderWidth: 1 }}>
      <Text>{label}</Text>
      <Text>{value}</Text>
    </View>
  );
}
