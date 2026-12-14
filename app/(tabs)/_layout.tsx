import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../src/theme";

const tabs = [
  { name: "index", title: "Главная", icon: "home-outline", active: "home" },
  { name: "schedule", title: "Расписание", icon: "calendar-outline", active: "calendar" },
  { name: "assignments", title: "Задания", icon: "checkbox-outline", active: "checkbox" },
  { name: "notes", title: "Конспекты", icon: "book-outline", active: "book" },
  { name: "profile", title: "Профиль", icon: "person-outline", active: "person" }
] as const;

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopColor: colors.border,
        height: 68,
        paddingTop: 8,
        paddingBottom: 8
      },
      tabBarActiveTintColor: colors.accent,
      tabBarInactiveTintColor: colors.muted,
      tabBarLabelStyle: { fontSize: 10, fontWeight: "600" }
    }}>
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons name={(focused ? tab.active : tab.icon) as any} color={color} size={size} />
            )
          }}
        />
      ))}
    </Tabs>
  );
}
