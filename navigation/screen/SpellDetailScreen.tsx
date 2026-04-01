import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Spell } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { InfoRow } from "../../components/info-row";
import { COLORS } from "../../constant/colors";
import { getLightColor } from "../../constant/houses";
import { FONTS } from "../../constant/fonts";

const SpellDetailScreen = () => {
  const route = useRoute<any>();
  const spell: Spell = route.params.spell;
  const a = spell.attributes;
  const lightColor = getLightColor(a.light);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title={a.name} subtitle={a.category ?? "Spell"} showBack />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { backgroundColor: lightColor + "18" }]}>
          <View
            style={[
              styles.iconBox,
              {
                backgroundColor: lightColor + "22",
                borderColor: lightColor + "44",
              },
            ]}
          >
            <MaterialCommunityIcons
              name="auto-fix"
              size={48}
              color={lightColor}
            />
          </View>
          {a.incantation ? (
            <Text style={[styles.incantation, { color: lightColor , fontFamily: FONTS.body}]}>
              "{a.incantation}"
            </Text>
          ) : null}
          {a.light ? (
            <View
              style={[
                styles.lightBadge,
                {
                  backgroundColor: lightColor + "22",
                  borderColor: lightColor + "55",
                },
              ]}
            >
              <View
                style={[styles.lightDot, { backgroundColor: lightColor }]}
              />
              <Text style={[styles.lightText, { color: lightColor }]}>
                {a.light} light
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.content}>
          <Text style={[styles.name, { fontFamily: FONTS.body }]}>{a.name}</Text>

          {a.effect ? (
            <View style={styles.effectBox}>
              <Text style={styles.effectLabel}>Effect</Text>
              <Text style={styles.effectText}>{a.effect}</Text>
            </View>
          ) : null}

          <Text style={[styles.sectionTitle,{ color: lightColor }]}>
            📖 Details
          </Text>
          <View style={styles.infoBlock}>
            <InfoRow
              label="Category"
              value={a.category}
              icon={
                <MaterialCommunityIcons
                  name="tag-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Incantation"
              value={a.incantation}
              icon={
                <MaterialCommunityIcons
                  name="microphone"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Light"
              value={a.light}
              icon={
                <Ionicons
                  name="flash-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Hand"
              value={a.hand}
              icon={
                <MaterialCommunityIcons
                  name="hand-wave"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Creator"
              value={a.creator}
              icon={
                <Ionicons
                  name="person-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
          </View>

          {a.wiki ? (
            <TouchableOpacity
              style={[styles.wikiBtn, { borderColor: lightColor }]}
              onPress={() => Linking.openURL(a.wiki!)}
            >
              <Ionicons name="globe-outline" size={16} color={lightColor} />
              <Text style={[styles.wikiBtnText, { color: lightColor }]}>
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

export default SpellDetailScreen;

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
  incantation: {
    fontSize: 20,
    fontFamily: FONTS.bodyItalic,
    fontWeight: "700",
  },
  lightBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  lightDot: { width: 7, height: 7, borderRadius: 4 },
  lightText: { fontSize: 12, fontFamily: FONTS.body },
  content: { padding: 20 },
  name: {
    color: COLORS.text,
    fontSize: 24,
    fontFamily: FONTS.heading,
    textAlign: "center",
    marginBottom: 16,
    letterSpacing: 1,
  },
  effectBox: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 20,
    gap: 8,
  },
  effectLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  effectText: {
    color: COLORS.text,
    fontSize: 13,
    fontFamily: FONTS.body,
    lineHeight: 21,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: FONTS.headingLight,
    marginBottom: 4,
    marginTop: 4,
  },
  infoBlock: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  wikiBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  wikiBtnText: { fontSize: 14, fontFamily: FONTS.headingLight },
});
