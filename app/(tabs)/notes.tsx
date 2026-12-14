import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../../src/components/Screen";
import { Card } from "../../src/components/Card";
import { colors, spacing } from "../../src/theme";

const notes = [
  { title: "Основы компьютерных сетей", subject: "Компьютерные сети", date: "Изменено сегодня", icon: "wifi-outline" as const },
  { title: "Переменные и типы данных", subject: "Программирование", date: "Изменено вчера", icon: "code-slash-outline" as const },
  { title: "Формулы и определения", subject: "Математика", date: "12 декабря", icon: "calculator-outline" as const }
];

export default function NotesScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Конспекты</Text>
        <Text style={styles.subtitle}>Все учебные записи в одном месте</Text>
        <Card style={styles.search}><Ionicons name="search-outline" color={colors.muted} size={18}/><Text style={styles.searchText}>Поиск по конспектам</Text></Card>
        {notes.map((note) => (
          <Card key={note.title} style={styles.note}>
            <View style={styles.icon}><Ionicons name={note.icon} color={colors.accent} size={20}/></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{note.title}</Text>
              <Text style={styles.subject}>{note.subject}</Text>
              <Text style={styles.date}>{note.date}</Text>
            </View>
            <Ionicons name="chevron-forward" color={colors.muted} size={18}/>
          </Card>
        ))}
        <Text style={styles.hint}>Пока отображаются примеры. Редактор и сохранение заметок появятся в следующем спринте.</Text>
      </ScrollView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: 14 },
  title: { color: colors.text, fontSize: 26, fontWeight: "800" },
  subtitle: { color: colors.muted, fontSize: 13, marginTop: -10 },
  search: { flexDirection: "row", alignItems: "center", gap: 9, paddingVertical: 13 },
  searchText: { color: colors.muted, fontSize: 12 },
  note: { flexDirection: "row", alignItems: "center", gap: 12 },
  icon: { width: 40, height: 40, borderRadius: 13, backgroundColor: colors.surfaceAlt, alignItems: "center", justifyContent: "center" },
  name: { color: colors.text, fontWeight: "700", fontSize: 13 },
  subject: { color: colors.secondary, fontSize: 11, marginTop: 4 },
  date: { color: colors.muted, fontSize: 10, marginTop: 4 },
  hint: { color: colors.muted, fontSize: 11, lineHeight: 17 }
});
