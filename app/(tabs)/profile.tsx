import { ScrollView, StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../../src/components/Screen";
import { Card } from "../../src/components/Card";
import { colors, spacing } from "../../src/theme";
import { useLanguage } from "../../src/i18n/LanguageProvider";

export default function ProfileScreen() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t("profile.title")}</Text>
        <Card style={styles.user}>
          <View style={styles.avatar}><Text style={styles.avatarText}>CH</Text></View>
          <View><Text style={styles.name}>Студент CollegeHelper</Text><Text style={styles.email}>student@example.com</Text></View>
        </Card>
        <Text style={styles.section}>{t("profile.language")}</Text>
        <Card style={styles.languages}>
          {(["ru", "kk", "en"] as const).map(code => (
            <Pressable key={code} onPress={() => setLanguage(code)} style={[styles.language, language === code && styles.selected]}>
              <Text style={[styles.languageText, language === code && styles.selectedText]}>{code === "ru" ? "Русский" : code === "kk" ? "Қазақша" : "English"}</Text>
              {language === code && <Ionicons name="checkmark" color={colors.accent} size={17}/>}
            </Pressable>
          ))}
        </Card>
        <Text style={styles.section}>{t("profile.settings")}</Text>
        {[
          ["notifications-outline", t("profile.notifications")],
          ["cloud-offline-outline", t("profile.offline")],
          ["shield-checkmark-outline", t("profile.privacy")],
          ["help-circle-outline", t("profile.help")]
        ].map(([icon, label]) => (
          <Card key={label} style={styles.option}>
            <Ionicons name={icon as any} color={colors.secondary} size={19}/>
            <Text style={styles.optionText}>{label}</Text>
            <Ionicons name="chevron-forward" color={colors.muted} size={17}/>
          </Card>
        ))}
        <Text style={styles.version}>CollegeHelper · Prototype 0.1.0</Text>
      </ScrollView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: 14 },
  title: { color: colors.text, fontSize: 26, fontWeight: "800" },
  user: { flexDirection: "row", alignItems: "center", gap: 13, paddingVertical: 18 },
  avatar: { width: 52, height: 52, borderRadius: 17, backgroundColor: colors.accentSoft, alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#D2CCFF", fontWeight: "900", fontSize: 17 },
  name: { color: colors.text, fontWeight: "700", fontSize: 14 },
  email: { color: colors.muted, fontSize: 11, marginTop: 5 },
  section: { color: colors.secondary, fontWeight: "700", fontSize: 13, marginTop: 8 },
  languages: { padding: 7, gap: 5 },
  language: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 12, borderRadius: 10 },
  selected: { backgroundColor: colors.accentSoft },
  languageText: { color: colors.secondary, fontSize: 13, fontWeight: "600" },
  selectedText: { color: "#D2CCFF" },
  option: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 15 },
  optionText: { color: colors.text, flex: 1, fontSize: 13, fontWeight: "600" },
  version: { color: colors.muted, textAlign: "center", fontSize: 10, marginTop: 15 }
});
