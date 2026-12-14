import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { Card } from "../../src/components/Card";
import { colors, spacing } from "../../src/theme";

const days = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"];
const items = [
  ["08:30", "Компьютерные сети", "204 · Лекция"],
  ["10:10", "Программирование", "312 · Практика"],
  ["11:50", "Математика", "105 · Практика"],
  ["13:30", "Английский язык", "218 · Семинар"]
];

export default function ScheduleScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Расписание</Text>
        <Text style={styles.subtitle}>Твоя учебная неделя</Text>
        <View style={styles.days}>
          {days.map((day, i) => <View key={day} style={[styles.day, i === 0 && styles.selected]}><Text style={[styles.dayText, i === 0 && styles.selectedText]}>{day}</Text><Text style={[styles.date, i === 0 && styles.selectedText]}>{14 + i}</Text></View>)}
        </View>
        <Text style={styles.section}>Понедельник, 14 декабря</Text>
        {items.map(([time, name, detail], i) => (
          <Card key={time} style={styles.lesson}>
            <View style={styles.time}><Text style={styles.timeText}>{time}</Text></View>
            <View style={[styles.line, { backgroundColor: [colors.purple, colors.blue, colors.green, colors.warning][i] }]} />
            <View style={{ flex: 1 }}><Text style={styles.name}>{name}</Text><Text style={styles.detail}>{detail}</Text></View>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: 16 },
  title: { color: colors.text, fontSize: 26, fontWeight: "800" },
  subtitle: { color: colors.muted, fontSize: 13, marginTop: -10 },
  days: { flexDirection: "row", justifyContent: "space-between", gap: 7, marginVertical: 8 },
  day: { flex: 1, alignItems: "center", paddingVertical: 11, borderRadius: 13, backgroundColor: colors.surface },
  selected: { backgroundColor: colors.accent },
  dayText: { color: colors.muted, fontSize: 10, fontWeight: "700" },
  date: { color: colors.text, fontSize: 15, fontWeight: "800", marginTop: 6 },
  selectedText: { color: "#FFFFFF" },
  section: { color: colors.secondary, fontWeight: "700", fontSize: 14, marginTop: 3 },
  lesson: { flexDirection: "row", alignItems: "center", gap: 12 },
  time: { width: 48 },
  timeText: { color: colors.secondary, fontWeight: "700", fontSize: 12 },
  line: { width: 3, height: 39, borderRadius: 4 },
  name: { color: colors.text, fontWeight: "700", fontSize: 13 },
  detail: { color: colors.muted, fontSize: 11, marginTop: 5 }
});
