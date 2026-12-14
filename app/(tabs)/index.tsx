import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../../src/theme";
import { Screen } from "../../src/components/Screen";
import { Card } from "../../src/components/Card";
import { SectionTitle } from "../../src/components/SectionTitle";
import { useLanguage } from "../../src/i18n/LanguageProvider";

const lessons = [
  { time: "08:30", name: "Компьютерные сети", detail: "Аудитория 204 · Лекция", color: colors.purple },
  { time: "10:10", name: "Программирование", detail: "Аудитория 312 · Практика", color: colors.blue },
  { time: "11:50", name: "Математика", detail: "Аудитория 105 · Практика", color: colors.green }
];

export default function HomeScreen() {
  const { t } = useLanguage();
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>{t("dashboard.greeting")}</Text>
            <Text style={styles.title}>CollegeHelper</Text>
            <Text style={styles.subtitle}>ИС-23 · {t("dashboard.college")}</Text>
          </View>
          <View style={styles.avatar}><Text style={styles.avatarText}>CH</Text></View>
        </View>

        <Card style={styles.progressCard}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>{t("dashboard.todayProgress")}</Text>
            <Text style={styles.progressValue}>3/5</Text>
          </View>
          <View style={styles.track}><View style={styles.fill} /></View>
          <Text style={styles.muted}>{t("dashboard.progressHint")}</Text>
        </Card>

        <SectionTitle title={t("dashboard.nextLesson")} action={t("common.seeAll")} />
        <Card style={styles.nextCard}>
          <View style={styles.timePill}><Text style={styles.timeText}>08:30</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.lessonName}>Компьютерные сети</Text>
            <Text style={styles.muted}>Аудитория 204 · Лекция</Text>
          </View>
          <Ionicons name="chevron-forward" color={colors.muted} size={19} />
        </Card>

        <SectionTitle title={t("dashboard.todaySchedule")} action={t("common.seeAll")} />
        {lessons.map((lesson) => (
          <View key={lesson.time} style={styles.lessonRow}>
            <Text style={styles.lessonTime}>{lesson.time}</Text>
            <View style={[styles.lessonDot, { backgroundColor: lesson.color }]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.lessonName}>{lesson.name}</Text>
              <Text style={styles.muted}>{lesson.detail}</Text>
            </View>
          </View>
        ))}

        <SectionTitle title={t("dashboard.tasks")} action={t("common.seeAll")} />
        <Card style={styles.taskCard}>
          <View style={styles.taskIcon}><Ionicons name="document-text-outline" size={18} color={colors.purple} /></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.lessonName}>Лабораторная работа №4</Text>
            <Text style={styles.muted}>Компьютерные сети · Завтра</Text>
          </View>
          <View style={styles.dueBadge}><Text style={styles.dueText}>Скоро</Text></View>
        </Card>
        <Card style={styles.taskCard}>
          <View style={styles.taskIcon}><Ionicons name="book-outline" size={18} color={colors.green} /></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.lessonName}>Подготовить конспект</Text>
            <Text style={styles.muted}>Программирование · Сегодня</Text>
          </View>
          <Ionicons name="checkmark-circle" color={colors.green} size={21} />
        </Card>
        <View style={{ height: 12 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, paddingTop: 18, gap: 18 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 2 },
  eyebrow: { color: colors.muted, fontSize: 12, marginBottom: 5 },
  title: { color: colors.text, fontSize: 25, fontWeight: "800", letterSpacing: -0.7 },
  subtitle: { color: colors.secondary, fontSize: 12, marginTop: 5 },
  avatar: { width: 46, height: 46, borderRadius: 16, backgroundColor: colors.accentSoft, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#554C88" },
  avatarText: { color: "#C9C1FF", fontWeight: "800" },
  progressCard: { backgroundColor: colors.surface, gap: 12 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardLabel: { color: colors.secondary, fontSize: 13, fontWeight: "600" },
  progressValue: { color: colors.text, fontSize: 24, fontWeight: "800" },
  track: { height: 8, borderRadius: 20, backgroundColor: colors.track, overflow: "hidden" },
  fill: { width: "60%", height: "100%", backgroundColor: colors.accent, borderRadius: 20 },
  muted: { color: colors.muted, fontSize: 11, marginTop: 4 },
  nextCard: { flexDirection: "row", alignItems: "center", gap: 12 },
  timePill: { backgroundColor: colors.accentSoft, paddingHorizontal: 10, paddingVertical: 9, borderRadius: 11 },
  timeText: { color: "#C9C1FF", fontSize: 12, fontWeight: "800" },
  lessonName: { color: colors.text, fontSize: 13, fontWeight: "700" },
  lessonRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 5 },
  lessonTime: { color: colors.secondary, fontSize: 12, width: 43, fontWeight: "700" },
  lessonDot: { width: 8, height: 8, borderRadius: 4 },
  taskCard: { flexDirection: "row", alignItems: "center", gap: 11, paddingVertical: 13 },
  taskIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.surfaceAlt, alignItems: "center", justifyContent: "center" },
  dueBadge: { backgroundColor: "#3B3021", borderRadius: 8, paddingHorizontal: 9, paddingVertical: 5 },
  dueText: { color: colors.warning, fontSize: 10, fontWeight: "700" }
});
