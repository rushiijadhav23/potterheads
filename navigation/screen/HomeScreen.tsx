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
import {
  Character,
  getCharacters,
  getSpells,
  Spell,
} from "../../api/potter";
import { COLORS } from "../../constant/colors";
import CharacterCard from "../../components/character-card";

const QUOTES = [
  "It does not do to dwell on dreams and forget to live.",
  "Happiness can be found even in the darkest of times.",
  "Words are our most inexhaustible source of magic.",
  "We must all face the choice between what is right and what is easy.",
  "It is our choices that show what we truly are.",
];

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const [featuredChars, setFeaturedChars] = useState<Character[]>([]);
  const [featuredSpells, setFeaturedSpells] = useState<Spell[]>([]);
  const [loading, setLoading] = useState(true);
  const [quote] = useState(QUOTES[Math.floor(Math.random() * QUOTES.length)]);

  useEffect(() => {
    fetchFeatured();
  }, []);

  const fetchFeatured = async () => {
    try {
      const [chars, spells] = await Promise.all([
        getCharacters(1, 6),
        getSpells(1, 5),
      ]);
      setFeaturedChars(chars.data);
      setFeaturedSpells(spells.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* ── Header ── */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>⚡ Welcome to</Text>
              <Text style={styles.appTitle}>The Wizarding World</Text>
            </View>
            <View style={styles.crest}>
              <MaterialCommunityIcons name="shield-star" size={36} color={COLORS.accentGold} />
            </View>
          </View>

          {/* ── Quote Banner ── */}
          <View style={styles.quoteBanner}>
            <MaterialCommunityIcons name="format-quote-open" size={20} color={COLORS.accentGoldDim} />
            <Text style={styles.quoteText}>{quote}</Text>
          </View>

          {/* ── Quick Nav Tiles ── */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Explore</Text>
          </View>
          <View style={styles.tilesGrid}>
            {[
              { label: "Characters", icon: "people", screen: "Characters", color: COLORS.gryffindor },
              { label: "Spells", icon: "sparkles", screen: "Spells", color: COLORS.accentPurple },
              { label: "Potions", icon: "flask", screen: "Potions", color: COLORS.slytherin },
              { label: "Movies", icon: "film", screen: "Movies", color: COLORS.accentRed },
              { label: "Books", icon: "book", screen: "Books", color: COLORS.hufflepuff },
            ].map((tile) => (
              <TouchableOpacity
                key={tile.label}
                style={[styles.tile, { borderColor: tile.color + "66" }]}
                onPress={() => navigation.navigate(tile.screen)}
                activeOpacity={0.75}
              >
                <View style={[styles.tileIcon, { backgroundColor: tile.color + "33" }]}>
                  <Ionicons name={tile.icon as any} size={24} color={tile.color} />
                </View>
                <Text style={styles.tileLabel}>{tile.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* ── Featured Characters ── */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Characters</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Characters")}>
              <Text style={styles.seeAll}>See all →</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator color={COLORS.accentGold} style={{ marginVertical: 20 }} />
          ) : (
            <FlatList
              data={featuredChars}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.featuredCard}
                  onPress={() => navigation.navigate("CharacterDetail", { character: item })}
                  activeOpacity={0.8}
                >
                  {item.attributes.image ? (
                    <Image
                      source={{ uri: item.attributes.image }}
                      style={styles.featuredImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={styles.featuredPlaceholder}>
                      <MaterialCommunityIcons name="wizard-hat" size={40} color={COLORS.accentGoldDim} />
                    </View>
                  )}
                  <View style={styles.featuredInfo}>
                    <Text style={styles.featuredName} numberOfLines={1}>
                      {item.attributes.name}
                    </Text>
                    {item.attributes.house ? (
                      <Text style={styles.featuredHouse} numberOfLines={1}>
                        🏰 {item.attributes.house}
                      </Text>
                    ) : null}
                  </View>
                </TouchableOpacity>
              )}
            />
          )}

          {/* ── Featured Spells ── */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>✨ Spells of the Day</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Spells")}>
              <Text style={styles.seeAll}>See all →</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator color={COLORS.accentGold} style={{ marginVertical: 20 }} />
          ) : (
            <View style={styles.spellsList}>
              {featuredSpells.map((spell) => (
                <TouchableOpacity
                  key={spell.id}
                  style={styles.spellRow}
                  onPress={() => navigation.navigate("SpellDetail", { spell })}
                  activeOpacity={0.75}
                >
                  <MaterialCommunityIcons name="auto-fix" size={16} color={COLORS.accentGold} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.spellName}>{spell.attributes.name}</Text>
                    {spell.attributes.incantation ? (
                      <Text style={styles.spellIncantation}>"{spell.attributes.incantation}"</Text>
                    ) : null}
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.cardBorder} />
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
  safeArea: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  greeting: { color: COLORS.subtext, fontSize: 13, letterSpacing: 0.5 },
  appTitle: {
    color: COLORS.accentGold,
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  crest: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.accentGoldDim,
    justifyContent: "center",
    alignItems: "center",
  },
  quoteBanner: {
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accentGold,
    padding: 14,
    gap: 6,
  },
  quoteText: {
    color: COLORS.text,
    fontSize: 13,
    fontStyle: "italic",
    lineHeight: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "bold",
    letterSpacing: 0.3,
  },
  seeAll: { color: COLORS.accentGold, fontSize: 13 },
  tilesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    gap: 10,
    marginBottom: 28,
  },
  tile: {
    width: "18%",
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
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  tileLabel: { color: COLORS.subtext, fontSize: 10, textAlign: "center" },
  horizontalList: { paddingHorizontal: 16, gap: 12, marginBottom: 28 },
  featuredCard: {
    width: 120,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    overflow: "hidden",
  },
  featuredImage: { width: 120, height: 130 },
  featuredPlaceholder: {
    width: 120,
    height: 130,
    backgroundColor: COLORS.surface,
    justifyContent: "center",
    alignItems: "center",
  },
  featuredInfo: { padding: 8 },
  featuredName: { color: COLORS.text, fontSize: 12, fontWeight: "bold" },
  featuredHouse: { color: COLORS.subtext, fontSize: 10, marginTop: 2 },
  spellsList: { paddingHorizontal: 16, gap: 8, marginBottom: 16 },
  spellRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 12,
    gap: 10,
  },
  spellName: { color: COLORS.text, fontSize: 14, fontWeight: "600" },
  spellIncantation: {
    color: COLORS.accentGoldDim,
    fontSize: 11,
    fontStyle: "italic",
    marginTop: 2,
  },
});