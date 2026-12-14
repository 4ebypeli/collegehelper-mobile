import { Text, View } from "react-native";
import { colors } from "../theme";

export function SectionTitle({ title, action }: { title: string; action?: string }) {
  return <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 2 }}>
    <Text style={{ color: colors.text, fontWeight: "800", fontSize: 15 }}>{title}</Text>
    {action ? <Text style={{ color: colors.accent, fontWeight: "700", fontSize: 11 }}>{action}</Text> : null}
  </View>;
}
