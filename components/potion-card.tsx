import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Potion } from "../api/potter";
import { COLORS } from "../constant/colors";

interface PotionCardProps {
  potion: Potion;
  onPress: (potion: Potion) => void;
}

const DIFFICULTY_COLOR: Record<string, string> = {
  beginner: COLORS.beginner,
  moderate: COLORS.moderate,
  advanced: COLORS.advanced,
  "o.w.l.": COLORS.OWL,
  "n.e.w.t.": COLORS.NEWT,
};

const PotionCard = ({ potion, onPress }: PotionCardProps) => {
  const { name, effect, difficulty, image } = potion.attributes;
  const diffColor = difficulty
    ? DIFFICULTY_COLOR[difficulty.toLowerCase()] ?? COLORS.subtext
    : COLORS.subtext;

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(potion)} activeOpacity={0.75}>
      <View style={styles.imageBox}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
        ) : (
          <MaterialCommunityIcons name="bottle-tonic" size={40} color={COLORS.accentGoldDim} />
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        {difficulty ? (
          <View style={[styles.diffBadge, { backgroundColor: diffColor + "33", borderColor: diffColor }]}>
            <Text style={[styles.diffText, { color: diffColor }]}>{difficulty}</Text>
          </View>
        ) : null}
        {effect ? <Text style={styles.effect} numberOfLines={2}>{effect}</Text> : null}
      </View>
      <MaterialCommunityIcons name="chevron-right" size={20} color={COLORS.cardBorder} />
    </TouchableOpacity>
  );
};

export default PotionCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  imageBox: {
    width: 64,
    height: 64,
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: 60, height: 60 },
  content: { flex: 1, gap: 5 },
  name: { color: COLORS.text, fontSize: 15, fontWeight: "bold" },
  diffBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
  },
  diffText: { fontSize: 10, fontWeight: "bold", textTransform: "uppercase" },
  effect: { color: COLORS.subtext, fontSize: 12, lineHeight: 17 },
});