import { useState } from "react";
import { ScrollView, StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../../src/components/Screen";
import { Card } from "../../src/components/Card";
import { colors, spacing } from "../../src/theme";

const initial = [
  { id: 1, title: "Лабораторная работа №4", subject: "Компьютерные сети", due: "Завтра", done: false },
  { id: 2, title: "Подготовить конспект", subject: "Программирование", due: "Сегодня", done: true },
  { id: 3, title: "Решить задачи", subject: "Математика", due: "Пятница", done: false }
];

export default function AssignmentsScreen() {
  const [tasks, setTasks] = useState(initial);
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Задания</Text>
        <Text style={styles.subtitle}>Следи за учебными задачами</Text>
        <View style={styles.summary}><Text style={styles.summaryText}>{tasks.filter(x => !x.done).length} активных задания</Text><Text style={styles.summaryCount}>{tasks.filter(x => x.done).length} выполнено</Text></View>
        {tasks.map(task => (
          <Pressable key={task.id} onPress={() => setTasks(old => old.map(x => x.id === task.id ? { ...x, done: !x.done } : x))}>
            <Card style={styles.card}>
              <Ionicons name={task.done ? "checkmark-circle" : "ellipse-outline"} color={task.done ? colors.green : colors.muted} size={23} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.name, task.done && styles.completed]}>{task.title}</Text>
                <Text style={styles.detail}>{task.subject}</Text>
              </View>
              <Text style={[styles.due, task.due === "Завтра" && { color: colors.warning }]}>{task.done ? "Готово" : task.due}</Text>
            </Card>
          </Pressable>
        ))}
        <Text style={styles.hint}>Нажми на задание, чтобы изменить его статус. Создание и сохранение заданий подключим на следующем этапе.</Text>
      </ScrollView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: 14 },
  title: { color: colors.text, fontSize: 26, fontWeight: "800" },
  subtitle: { color: colors.muted, fontSize: 13, marginTop: -10 },
  summary: { flexDirection: "row", justifyContent: "space-between", backgroundColor: colors.surfaceAlt, padding: 14, borderRadius: 14 },
  summaryText: { color: colors.text, fontWeight: "700", fontSize: 12 },
  summaryCount: { color: colors.green, fontSize: 12, fontWeight: "700" },
  card: { flexDirection: "row", alignItems: "center", gap: 12 },
  name: { color: colors.text, fontSize: 13, fontWeight: "700" },
  completed: { color: colors.muted, textDecorationLine: "line-through" },
  detail: { color: colors.muted, fontSize: 11, marginTop: 5 },
  due: { color: colors.secondary, fontSize: 11, fontWeight: "700" },
  hint: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 5 }
});
