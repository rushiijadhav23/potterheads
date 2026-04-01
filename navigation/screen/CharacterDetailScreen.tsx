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
import { Character } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { HouseBadge } from "../../components/house-badge";
import { InfoRow } from "../../components/info-row";
import { COLORS } from "../../constant/colors";
import { getHouseColor, getHouseLightColor } from "../../constant/houses";
import { FONTS } from "../../constant/fonts";

const CharacterDetailScreen = () => {
  const route = useRoute<any>();
  const character: Character = route.params.character;
  const a = character.attributes;
  const houseColor = getHouseColor(a.house);
  const houseLightColor = getHouseLightColor(a.house);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader
        title={a.name}
        subtitle={a.house ?? "Unknown House"}
        showBack
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={[styles.hero, { backgroundColor: houseColor }]}>
          <View style={styles.heroInner}>
            {a.image ? (
              <Image
                source={{ uri: a.image }}
                style={styles.image}
                resizeMode="contain"
              />
            ) : (
              <MaterialCommunityIcons
                name="wizard-hat"
                size={90}
                color={houseLightColor}
              />
            )}
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.name}>{a.name}</Text>
          <View style={styles.badgeRow}>
            {a.house ? <HouseBadge house={a.house} size="large" /> : null}
            {a.species && a.species !== "Human" ? (
              <View
                style={[styles.speciesBadge, { borderColor: COLORS.border }]}
              >
                <Text style={styles.speciesText}>{a.species}</Text>
              </View>
            ) : null}
          </View>

          {/* Magical */}
          <Text style={[styles.sectionTitle, { color: houseLightColor }]}>
            ✨ Magical Identity
          </Text>
          <View style={styles.infoBlock}>
            <InfoRow
              label="Patronus"
              value={a.patronus}
              icon={
                <MaterialCommunityIcons
                  name="ghost"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Animagus"
              value={a.animagus}
              icon={
                <MaterialCommunityIcons
                  name="paw"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Boggart"
              value={a.boggart}
              icon={
                <MaterialCommunityIcons
                  name="emoticon-devil"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            {a.wand?.length ? (
              <InfoRow
                label="Wand"
                value={a.wand.join(", ")}
                icon={
                  <MaterialCommunityIcons
                    name="magic-staff"
                    size={13}
                    color={COLORS.textMuted}
                  />
                }
              />
            ) : null}
          </View>

          {/* Personal */}
          <Text style={[styles.sectionTitle, { color: houseLightColor }]}>
            📜 Personal Details
          </Text>
          <View style={styles.infoBlock}>
            <InfoRow
              label="Born"
              value={a.born}
              icon={
                <Ionicons
                  name="calendar-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Died"
              value={a.died}
              icon={
                <Ionicons
                  name="skull-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Gender"
              value={a.gender}
              icon={
                <Ionicons
                  name="person-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Nationality"
              value={a.nationality}
              icon={
                <Ionicons
                  name="globe-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Blood Status"
              value={a.blood_status}
              icon={
                <MaterialCommunityIcons
                  name="water"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Eye Color"
              value={a.eye_color}
              icon={
                <Ionicons
                  name="eye-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Hair Color"
              value={a.hair_color}
              icon={
                <MaterialCommunityIcons
                  name="content-cut"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Height"
              value={a.height}
              icon={
                <MaterialCommunityIcons
                  name="human-male-height"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
          </View>

          {/* Jobs */}
          {a.jobs?.length ? (
            <>
              <Text style={[styles.sectionTitle, { color: houseLightColor }]}>
                💼 Jobs
              </Text>
              <View style={styles.infoBlock}>
                {a.jobs.map((j, i) => (
                  <View key={i} style={styles.listRow}>
                    <MaterialCommunityIcons
                      name="briefcase-outline"
                      size={13}
                      color={COLORS.textMuted}
                    />
                    <Text style={styles.listText}>{j}</Text>
                  </View>
                ))}
              </View>
            </>
          ) : null}

          {/* Titles */}
          {a.titles?.length ? (
            <>
              <Text style={[styles.sectionTitle, { color: houseLightColor }]}>
                🎖️ Titles
              </Text>
              <View style={styles.infoBlock}>
                {a.titles.map((t, i) => (
                  <View key={i} style={styles.listRow}>
                    <MaterialCommunityIcons
                      name="crown-outline"
                      size={13}
                      color={COLORS.textMuted}
                    />
                    <Text style={styles.listText}>{t}</Text>
                  </View>
                ))}
              </View>
            </>
          ) : null}

          {a.wiki ? (
            <TouchableOpacity
              style={[styles.wikiBtn, { borderColor: houseLightColor }]}
              onPress={() => Linking.openURL(a.wiki!)}
            >
              <Ionicons
                name="globe-outline"
                size={16}
                color={houseLightColor}
              />
              <Text style={[styles.wikiBtnText, { color: houseLightColor }]}>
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

export default CharacterDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  hero: { height: 260, justifyContent: "flex-end", alignItems: "center" },
  heroInner: { width: "100%", alignItems: "center", paddingBottom: 0 },
  image: { width: 220, height: 250 },
  content: { padding: 20 },
  name: {
    color: COLORS.text,
    fontSize: 26,
    fontFamily: FONTS.heading,
    textAlign: "center",
    marginBottom: 12,
    letterSpacing: 1,
  },
  badgeRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 24,
    flexWrap: "wrap",
  },
  speciesBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: COLORS.card,
  },
  speciesText: { color: COLORS.textMuted, fontSize: 12, fontWeight: "600" },
  sectionTitle: {
    fontSize: 13,
    fontFamily: FONTS.headingMedium,
    marginBottom: 4,
    marginTop: 20,
    letterSpacing: 0.5,
  },
  infoBlock: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    marginBottom: 4,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  listText: {
    color: COLORS.text,
    fontSize: 13,
    fontFamily: FONTS.body,
  },
  wikiBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 20,
  },
  wikiBtnText: {
    fontSize: 14,
    fontFamily: FONTS.headingLight,
  },
});
