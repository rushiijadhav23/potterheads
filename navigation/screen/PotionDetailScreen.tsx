import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Potion } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { InfoRow } from "../../components/info-row";
import { COLORS } from "../../constant/colors";

const DIFFICULTY_COLOR: Record<string, string> = {
  beginner: COLORS.beginner,
  moderate: COLORS.moderate,
  advanced: COLORS.advanced,
  "o.w.l.": COLORS.OWL,
  "n.e.w.t.": COLORS.NEWT,
};

const PotionDetailScreen = () => {
  const route = useRoute<any>();
  const potion: Potion = route.params.potion;
  const attr = potion.attributes;
  const diffColor = attr.difficulty
    ? DIFFICULTY_COLOR[attr.difficulty.toLowerCase()] ?? COLORS.accentGold
    : COLORS.accentGold;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title={attr.name} subtitle="Potion" showBack />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { backgroundColor: diffColor + "22" }]}>
          {attr.image ? (
            <Image source={{ uri: attr.image }} style={styles.image} resizeMode="contain" />
          ) : (
            <MaterialCommunityIcons name="bottle-tonic" size={80} color={diffColor} />
          )}
          {attr.difficulty ? (
            <View style={[styles.diffBadge, { backgroundColor: diffColor + "33", borderColor: diffColor }]}>
              <Text style={[styles.diffText, { color: diffColor }]}>{attr.difficulty}</Text>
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

          {attr.side_effects ? (
            <View style={[styles.effectBox, { borderColor: COLORS.accentRed + "66" }]}>
              <Text style={[styles.effectLabel, { color: COLORS.accentRed }]}>⚠️ Side Effects</Text>
              <Text style={styles.effectText}>{attr.side_effects}</Text>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: diffColor }]}>🧪 Details</Text>
            <InfoRow label="Difficulty" value={attr.difficulty}
              icon={<MaterialCommunityIcons name="star-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Time" value={attr.time}
              icon={<Ionicons name="time-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Characteristics" value={attr.characteristics}
              icon={<MaterialCommunityIcons name="flask-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Inventors" value={attr.inventors}
              icon={<Ionicons name="person-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Manufacturers" value={attr.manufacturers}
              icon={<MaterialCommunityIcons name="factory" size={14} color={COLORS.subtext} />} />
          </View>

          {attr.ingredients ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: diffColor }]}>🌿 Ingredients</Text>
              <Text style={styles.ingredients}>{attr.ingredients}</Text>
            </View>
          ) : null}

          {attr.wiki ? (
            <TouchableOpacity style={[styles.wikiBtn, { borderColor: diffColor }]} onPress={() => Linking.openURL(attr.wiki!)}>
              <Ionicons name="globe-outline" size={16} color={diffColor} />
              <Text style={[styles.wikiBtnText, { color: diffColor }]}>View on Harry Potter Wiki</Text>
            </TouchableOpacity>
          ) : null}
          <View style={{ height: 32 }} />
        </View>
      </ScrollView>
    </View>
  );
};

export default PotionDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  hero: { height: 220, justifyContent: "center", alignItems: "center", gap: 16 },
  image: { width: 140, height: 160 },
  diffBadge: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  diffText: { fontSize: 12, fontWeight: "bold", textTransform: "uppercase" },
  content: { padding: 20 },
  name: { color: COLORS.text, fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 16 },
  effectBox: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 16,
    marginBottom: 16,
    gap: 8,
  },
  effectLabel: { color: COLORS.subtext, fontSize: 11, textTransform: "uppercase", letterSpacing: 1 },
  effectText: { color: COLORS.text, fontSize: 14, lineHeight: 22 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 15, fontWeight: "bold", marginBottom: 10 },
  ingredients: { color: COLORS.text, fontSize: 13, lineHeight: 22 },
  wikiBtn: {
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 8, padding: 14, borderRadius: 12, borderWidth: 1,
  },
  wikiBtnText: { fontSize: 14, fontWeight: "bold" },
});