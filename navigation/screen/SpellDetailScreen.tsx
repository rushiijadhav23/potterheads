import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Spell } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { InfoRow } from "../../components/info-row";
import { COLORS } from "../../constant/colors";
import { getLightColor } from "../../constant/houses";

const SpellDetailScreen = () => {
  const route = useRoute<any>();
  const spell: Spell = route.params.spell;
  const attr = spell.attributes;
  const lightColor = getLightColor(attr.light);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title={attr.name} subtitle={attr.category ?? "Spell"} showBack />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Hero ── */}
        <View style={[styles.hero, { backgroundColor: lightColor + "22" }]}>
          <MaterialCommunityIcons name="auto-fix" size={64} color={lightColor} />
          {attr.incantation ? (
            <Text style={[styles.incantation, { color: lightColor }]}>"{attr.incantation}"</Text>
          ) : null}
          {attr.light ? (
            <View style={[styles.lightBadge, { backgroundColor: lightColor + "33", borderColor: lightColor }]}>
              <View style={[styles.lightDot, { backgroundColor: lightColor }]} />
              <Text style={[styles.lightText, { color: lightColor }]}>{attr.light} light</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.content}>
          <Text style={styles.name}>{attr.name}</Text>

          {attr.effect ? (
            <View style={styles.effectBox}>
              <Text style={styles.effectLabel}>Effect</Text>
              <Text style={styles.effectText}>{attr.effect}</Text>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: lightColor }]}>📖 Details</Text>
            <InfoRow label="Category" value={attr.category}
              icon={<MaterialCommunityIcons name="tag-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Incantation" value={attr.incantation}
              icon={<MaterialCommunityIcons name="microphone" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Light" value={attr.light}
              icon={<Ionicons name="flash-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Hand" value={attr.hand}
              icon={<MaterialCommunityIcons name="hand-wave" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Creator" value={attr.creator}
              icon={<Ionicons name="person-outline" size={14} color={COLORS.subtext} />} />
          </View>

          {attr.wiki ? (
            <TouchableOpacity
              style={[styles.wikiBtn, { borderColor: lightColor }]}
              onPress={() => Linking.openURL(attr.wiki!)}
            >
              <Ionicons name="globe-outline" size={16} color={lightColor} />
              <Text style={[styles.wikiBtnText, { color: lightColor }]}>View on Harry Potter Wiki</Text>
            </TouchableOpacity>
          ) : null}

          <View style={{ height: 32 }} />
        </View>
      </ScrollView>
    </View>
  );
};

export default SpellDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  hero: {
    height: 220,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  incantation: { fontSize: 22, fontStyle: "italic", fontWeight: "bold" },
  lightBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  lightDot: { width: 8, height: 8, borderRadius: 4 },
  lightText: { fontSize: 12, fontWeight: "bold" },
  content: { padding: 20 },
  name: { color: COLORS.text, fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 16 },
  effectBox: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 16,
    marginBottom: 24,
    gap: 8,
  },
  effectLabel: { color: COLORS.subtext, fontSize: 11, textTransform: "uppercase", letterSpacing: 1 },
  effectText: { color: COLORS.text, fontSize: 14, lineHeight: 22 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 15, fontWeight: "bold", marginBottom: 10 },
  wikiBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  wikiBtnText: { fontSize: 14, fontWeight: "bold" },
});