import { PropsWithChildren } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { colors } from "../theme";

export function Card({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return <View style={[{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 17, padding: 14 }, style]}>{children}</View>;
}
