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
import { SafeAreaView } from "react-native-safe-area-context";
import { Character } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { HouseBadge } from "../../components/house-badge";
import { InfoRow } from "../../components/info-row";
import { COLORS } from "../../constant/colors";
import { getHouseColor, getHouseAccent } from "../../constant/houses";

const CharacterDetailScreen = () => {
  const route = useRoute<any>();
  const character: Character = route.params.character;
  const attr = character.attributes;

  const houseColor = getHouseColor(attr.house);
  const accentColor = getHouseAccent(attr.house);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title={attr.name} subtitle={attr.house ?? "Unknown House"} showBack />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ── Hero ── */}
        <View style={[styles.hero, { backgroundColor: houseColor + "44" }]}>
          {attr.image ? (
            <Image source={{ uri: attr.image }} style={styles.image} resizeMode="contain" />
          ) : (
            <View style={styles.imagePlaceholder}>
              <MaterialCommunityIcons name="wizard-hat" size={80} color={accentColor} />
            </View>
          )}
        </View>

        <View style={styles.content}>
          {/* Name + House */}
          <Text style={styles.name}>{attr.name}</Text>
          <View style={styles.badgeRow}>
            {attr.house ? <HouseBadge house={attr.house} size="large" /> : null}
            {attr.species && attr.species !== "Human" ? (
              <View style={[styles.speciesBadge, { borderColor: accentColor }]}>
                <Text style={[styles.speciesText, { color: accentColor }]}>{attr.species}</Text>
              </View>
            ) : null}
          </View>

          {/* ── Magical Info ── */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: accentColor }]}>
              ✨ Magical Identity
            </Text>
            <InfoRow
              label="Patronus"
              value={attr.patronus}
              icon={<MaterialCommunityIcons name="ghost" size={14} color={COLORS.subtext} />}
            />
            <InfoRow
              label="Animagus"
              value={attr.animagus}
              icon={<MaterialCommunityIcons name="paw" size={14} color={COLORS.subtext} />}
            />
            <InfoRow
              label="Boggart"
              value={attr.boggart}
              icon={<MaterialCommunityIcons name="emoticon-devil" size={14} color={COLORS.subtext} />}
            />
            {attr.wand && attr.wand.length > 0 ? (
              <InfoRow
                label="Wand"
                value={attr.wand.join(", ")}
                icon={<MaterialCommunityIcons name="magic-staff" size={14} color={COLORS.subtext} />}
              />
            ) : null}
          </View>

          {/* ── Personal Info ── */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: accentColor }]}>
              📜 Personal Details
            </Text>
            <InfoRow label="Born" value={attr.born}
              icon={<Ionicons name="calendar-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Died" value={attr.died}
              icon={<Ionicons name="skull-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Gender" value={attr.gender}
              icon={<Ionicons name="person-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Nationality" value={attr.nationality}
              icon={<Ionicons name="globe-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Blood Status" value={attr.blood_status}
              icon={<MaterialCommunityIcons name="water" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Eye Color" value={attr.eye_color}
              icon={<Ionicons name="eye-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Hair Color" value={attr.hair_color}
              icon={<MaterialCommunityIcons name="hair-dryer" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Height" value={attr.height}
              icon={<MaterialCommunityIcons name="human-male-height" size={14} color={COLORS.subtext} />} />
          </View>

          {/* ── Jobs & Titles ── */}
          {attr.jobs && attr.jobs.length > 0 ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: accentColor }]}>💼 Jobs</Text>
              {attr.jobs.map((job, i) => (
                <View key={i} style={styles.listItem}>
                  <MaterialCommunityIcons name="briefcase-outline" size={14} color={COLORS.subtext} />
                  <Text style={styles.listText}>{job}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {attr.titles && attr.titles.length > 0 ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: accentColor }]}>🎖️ Titles</Text>
              {attr.titles.map((title, i) => (
                <View key={i} style={styles.listItem}>
                  <MaterialCommunityIcons name="crown-outline" size={14} color={COLORS.subtext} />
                  <Text style={styles.listText}>{title}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {/* ── Wiki Link ── */}
          {attr.wiki ? (
            <TouchableOpacity
              style={[styles.wikiBtn, { borderColor: accentColor }]}
              onPress={() => Linking.openURL(attr.wiki!)}
            >
              <Ionicons name="globe-outline" size={16} color={accentColor} />
              <Text style={[styles.wikiBtnText, { color: accentColor }]}>View on Harry Potter Wiki</Text>
            </TouchableOpacity>
          ) : null}

          <View style={{ height: 32 }} />
        </View>
      </ScrollView>
    </View>
  );
};

export default CharacterDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  hero: { height: 280, justifyContent: "center", alignItems: "center" },
  image: { width: 220, height: 260 },
  imagePlaceholder: {
    width: 160,
    height: 160,
    justifyContent: "center",
    alignItems: "center",
  },
  content: { padding: 20 },
  name: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  badgeRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 28,
    flexWrap: "wrap",
  },
  speciesBadge: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  speciesText: { fontSize: 13, fontWeight: "bold" },
  section: { marginBottom: 24 },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 10,
    letterSpacing: 0.3,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  listText: { color: COLORS.text, fontSize: 13 },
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
  wikiBtnText: { fontSize: 14, fontWeight: "bold" },
});