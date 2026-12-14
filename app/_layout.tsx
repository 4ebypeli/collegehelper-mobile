import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LanguageProvider } from "../src/i18n/LanguageProvider";

export default function RootLayout() {
  return (
    <LanguageProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#0B0D12" } }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </LanguageProvider>
  );
}
