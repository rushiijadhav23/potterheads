import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Character, getCharacters, getSpells, Spell } from "../../api/potter";
import { COLORS } from "../../constant/colors";
import { FONTS } from "../../constant/fonts";

const QUOTES = [
  "It does not do to dwell on dreams and forget to live.",
  "Happiness can be found even in the darkest of times.",
  "Words are our most inexhaustible source of magic.",
  "We must all face the choice between what is right and what is easy.",
  "It is our choices that show what we truly are.",
];

const NAV_TILES = [
  {
    label: "Characters",
    icon: "account-group",
    tab: "Characters",
    color: COLORS.gryffindorLight,
  },
  { label: "Spells", icon: "auto-fix", tab: "Spells", color: COLORS.blue },
  {
    label: "Potions",
    icon: "bottle-tonic",
    tab: "Potions",
    color: COLORS.greenLight,
  },
  { label: "Movies", icon: "film", tab: "Movies", color: COLORS.gold },
  {
    label: "Books",
    icon: "book-open-variant",
    tab: "Books",
    color: COLORS.purple,
  },
];

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [spells, setSpells] = useState<Spell[]>([]);
  const [loading, setLoading] = useState(true);
  const [quote] = useState(QUOTES[Math.floor(Math.random() * QUOTES.length)]);

  useEffect(() => {
    Promise.all([getCharacters(1, 6), getSpells(1, 4)])
      .then(([c, s]) => {
        setCharacters(c.data);
        setSpells(s.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* ── Header ── */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerSub}>⚡ Welcome to</Text>
              <Text style={styles.headerTitle}>The Wizarding World</Text>
            </View>
            <View style={styles.crestBox}>
              <MaterialCommunityIcons
                name="shield-star"
                size={30}
                color={COLORS.gold}
              />
            </View>
          </View>

          {/* ── Quote ── */}
          <View style={styles.quoteBox}>
            <Ionicons name="leaf" size={14} color={COLORS.goldDim} />
            <Text style={styles.quoteText}>{quote}</Text>
          </View>

          {/* ── Nav Tiles ── */}
          <Text style={styles.sectionTitle}>Explore</Text>
          <View style={styles.tilesRow}>
            {NAV_TILES.map((tile) => (
              <TouchableOpacity
                key={tile.label}
                style={[styles.tile, { borderColor: tile.color + "44" }]}
                onPress={() => navigation.navigate(tile.tab)}
                activeOpacity={0.75}
              >
                <View
                  style={[
                    styles.tileIcon,
                    { backgroundColor: tile.color + "22" },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={tile.icon as any}
                    size={22}
                    color={tile.color}
                  />
                </View>
                <Text style={styles.tileLabel}>{tile.label}</Text>
                {/* <Text style={styles.tileLabel}>{tile.label.length}</Text> */}
              </TouchableOpacity>
            ))}
          </View>

          {/* ── Featured Characters ── */}
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Characters</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Characters")}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator
              color={COLORS.gold}
              style={{ marginVertical: 20 }}
            />
          ) : (
            <FlatList
              data={characters}
              keyExtractor={(i) => i.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.hList}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.charCard}
                  onPress={() =>
                    navigation.navigate("CharacterDetail", { character: item })
                  }
                  activeOpacity={0.8}
                >
                  {item.attributes.image ? (
                    <Image
                      source={{ uri: item.attributes.image }}
                      style={styles.charImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={styles.charPlaceholder}>
                      <MaterialCommunityIcons
                        name="wizard-hat"
                        size={32}
                        color={COLORS.goldDim}
                      />
                    </View>
                  )}
                  <View style={styles.charInfo}>
                    <Text style={styles.charName} numberOfLines={1}>
                      {item.attributes.name}
                    </Text>
                    {item.attributes.house ? (
                      <Text style={styles.charHouse} numberOfLines={1}>
                        {item.attributes.house}
                      </Text>
                    ) : null}
                  </View>
                </TouchableOpacity>
              )}
            />
          )}

          {/* ── Featured Spells ── */}
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>✨ Spells</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Spells")}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator
              color={COLORS.gold}
              style={{ marginVertical: 20 }}
            />
          ) : (
            <View style={styles.spellsBox}>
              {spells.map((spell) => (
                <TouchableOpacity
                  key={spell.id}
                  style={styles.spellRow}
                  onPress={() => navigation.navigate("SpellDetail", { spell })}
                  activeOpacity={0.8}
                >
                  <MaterialCommunityIcons
                    name="auto-fix"
                    size={15}
                    color={COLORS.gold}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.spellName}>
                      {spell.attributes.name}
                    </Text>
                    {spell.attributes.incantation ? (
                      <Text style={styles.spellIncant}>
                        "{spell.attributes.incantation}"
                      </Text>
                    ) : null}
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={14}
                    color={COLORS.textDim}
                  />
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={{ height: 32 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    color: COLORS.gold,
    fontSize: 22,
    fontFamily: FONTS.heading, // ← main title
    letterSpacing: 1.5,
    marginTop: 2,
  },
  headerSub: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontFamily: FONTS.body,
    letterSpacing: 0.4,
  },
  crestBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
  },
  quoteBox: {
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.gold,
    padding: 14,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  quoteText: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontFamily: FONTS.bodyItalic,     // ← quote in italic
    lineHeight: 21,
    flex: 1,
  },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontFamily: FONTS.headingMedium,
    paddingHorizontal: 16,
    marginBottom: 12,
    letterSpacing: 0.8,
  },
  seeAll: { color: COLORS.gold, fontSize: 13 },
  tilesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    gap: 10,
    marginBottom: 28,
  },
  tile: {
    width: "17.5%",
    aspectRatio: 0.85,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: 6,
  },
  tileIcon: {
    width: 38,
    height: 38,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  tileLabel: {
    color: COLORS.textMuted,
    fontSize: 9,
    fontFamily: FONTS.body,
    textAlign: "center",
  },
  hList: { paddingHorizontal: 16, gap: 10, marginBottom: 28 },
  charCard: {
    width: 110,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  charImage: { width: 110, height: 120 },
  charPlaceholder: {
    width: 110,
    height: 120,
    backgroundColor: COLORS.surface,
    justifyContent: "center",
    alignItems: "center",
  },
  charInfo: { padding: 8, gap: 3 },
  charName: {
    color: COLORS.text,
    fontSize: 11,
    fontFamily: FONTS.headingLight,
  },
  charHouse: { color: COLORS.textMuted, fontSize: 10 },
  spellsBox: { marginHorizontal: 16, gap: 8, marginBottom: 16 },
  spellRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    gap: 10,
  },
  spellName: {
    color: COLORS.text,
    fontSize: 13,
    fontFamily: FONTS.headingLight,
  },
  spellIncant: {
    color: COLORS.goldDim,
    fontSize: 11,
    fontFamily: FONTS.bodyItalic,
    marginTop: 2,
  },
});
