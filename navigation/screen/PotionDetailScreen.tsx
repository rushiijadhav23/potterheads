import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Potion } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { InfoRow } from "../../components/info-row";
import { COLORS } from "../../constant/colors";
import { FONTS } from "../../constant/fonts";

const DIFF_COLOR: Record<string, string> = {
  beginner: COLORS.beginner,
  moderate: COLORS.moderate,
  advanced: COLORS.advanced,
  "o.w.l.": COLORS.OWL,
  "n.e.w.t.": COLORS.NEWT,
};

const PotionDetailScreen = () => {
  const route = useRoute<any>();
  const potion: Potion = route.params.potion;
  const a = potion.attributes;
  const diffColor = a.difficulty
    ? (DIFF_COLOR[a.difficulty.toLowerCase()] ?? COLORS.gold)
    : COLORS.gold;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title={a.name} subtitle="Potion" showBack />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { backgroundColor: diffColor + "18" }]}>
          {a.image ? (
            <Image
              source={{ uri: a.image }}
              style={styles.image}
              resizeMode="contain"
            />
          ) : (
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: diffColor + "22",
                  borderColor: diffColor + "44",
                },
              ]}
            >
              <MaterialCommunityIcons
                name="bottle-tonic"
                size={52}
                color={diffColor}
              />
            </View>
          )}
          {a.difficulty ? (
            <View
              style={[
                styles.diffBadge,
                {
                  backgroundColor: diffColor + "22",
                  borderColor: diffColor + "55",
                },
              ]}
            >
              <Text style={[styles.diffText, { color: diffColor }]}>
                {a.difficulty}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.content}>
          <Text style={styles.name}>{a.name}</Text>

          {a.effect ? (
            <View style={styles.box}>
              <Text style={styles.boxLabel}>Effect</Text>
              <Text style={styles.boxText}>{a.effect}</Text>
            </View>
          ) : null}

          {a.side_effects ? (
            <View style={[styles.box, { borderColor: COLORS.red + "55" }]}>
              <Text style={[styles.boxLabel, { color: COLORS.red }]}>
                ⚠️ Side Effects
              </Text>
              <Text style={styles.boxText}>{a.side_effects}</Text>
            </View>
          ) : null}

          <Text style={[styles.sectionTitle, { color: diffColor }]}>
            🧪 Details
          </Text>
          <View style={styles.infoBlock}>
            <InfoRow
              label="Difficulty"
              value={a.difficulty}
              icon={
                <MaterialCommunityIcons
                  name="star-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Time"
              value={a.time}
              icon={
                <Ionicons
                  name="time-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Characteristics"
              value={a.characteristics}
              icon={
                <MaterialCommunityIcons
                  name="flask-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Inventors"
              value={a.inventors}
              icon={
                <Ionicons
                  name="person-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Manufacturers"
              value={a.manufacturers}
              icon={
                <MaterialCommunityIcons
                  name="factory"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
          </View>

          {a.ingredients ? (
            <>
              <Text style={[styles.sectionTitle, { color: diffColor }]}>
                🌿 Ingredients
              </Text>
              <View style={styles.box}>
                <Text style={styles.boxText}>{a.ingredients}</Text>
              </View>
            </>
          ) : null}

          {a.wiki ? (
            <TouchableOpacity
              style={[styles.wikiBtn, { borderColor: diffColor }]}
              onPress={() => Linking.openURL(a.wiki!)}
            >
              <Ionicons name="globe-outline" size={16} color={diffColor} />
              <Text style={[styles.wikiBtnText, { color: diffColor }]}>
                View on Harry Potter Wiki
              </Text>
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
  hero: { paddingVertical: 32, alignItems: "center", gap: 14 },
  iconBox: {
    width: 90,
    height: 90,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  image: { width: 120, height: 140 },
  diffBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  diffText: {
    fontSize: 11,
    fontFamily: FONTS.bodySemiBold,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  content: { padding: 20 },
  name: {
    color: COLORS.text,
    fontSize: 24,
    fontFamily: FONTS.heading,
    textAlign: "center",
    letterSpacing: 1,
    marginBottom: 16,
  },
  box: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 14,
    gap: 6,
  },
  boxLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontFamily: FONTS.bodySemiBold,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  boxText: {
    color: COLORS.text,
    fontSize: 13,
    fontFamily: FONTS.body,
    lineHeight: 21,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: FONTS.headingMedium,
    marginBottom: 4,
    marginTop: 4,
  },
  infoBlock: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  wikiBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 8,
  },
  wikiBtnText: {
    fontSize: 14,
    fontFamily: FONTS.headingLight,
  },
});
