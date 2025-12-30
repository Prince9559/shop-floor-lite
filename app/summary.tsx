import { View } from "react-native";
import KPIBlock from "../components/KPIBlock";

export default function Summary() {
  return (
    <View style={{ padding: 20 }}>
      <KPIBlock label="Total Downtime (min)" value="45" />
      <KPIBlock label="Downtime Events" value="3" />
      <KPIBlock label="Maintenance Done" value="5" />
      <KPIBlock label="Alerts Ack" value="2" />
    </View>
  );
}
