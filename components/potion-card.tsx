import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Potion } from "../api/potter";
import { COLORS } from "../constant/colors";
import { FONTS } from "../constant/fonts";

const DIFF_COLOR: Record<string, string> = {
  beginner: COLORS.beginner,
  moderate: COLORS.moderate,
  advanced: COLORS.advanced,
  "o.w.l.": COLORS.OWL,
  "n.e.w.t.": COLORS.NEWT,
};

interface PotionCardProps {
  potion: Potion;
  onPress: (potion: Potion) => void;
}

const PotionCard = ({ potion, onPress }: PotionCardProps) => {
  const { name, effect, difficulty, image } = potion.attributes;
  const diffColor = difficulty
    ? (DIFF_COLOR[difficulty.toLowerCase()] ?? COLORS.gold)
    : COLORS.gold;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(potion)}
      activeOpacity={0.8}
    >
      <View style={[styles.accentBar, { backgroundColor: diffColor }]} />
      <View style={styles.body}>
        <View style={[styles.imageBox, { backgroundColor: diffColor + "22" }]}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={styles.image}
              resizeMode="contain"
            />
          ) : (
            <MaterialCommunityIcons
              name="bottle-tonic"
              size={28}
              color={diffColor}
            />
          )}
        </View>
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          {difficulty ? (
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
                {difficulty}
              </Text>
            </View>
          ) : null}
          {effect ? (
            <Text style={styles.effect} numberOfLines={2}>
              {effect}
            </Text>
          ) : null}
        </View>
        <Ionicons name="chevron-forward" size={16} color={COLORS.textDim} />
      </View>
    </TouchableOpacity>
  );
};

export default PotionCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  accentBar: { height: 3 },
  body: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 12,
  },
  imageBox: {
    width: 56,
    height: 56,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: 50, height: 50 },
  info: { flex: 1, gap: 5 },
  name: { 
    color: COLORS.text, 
    fontSize: 14, 
    fontFamily: FONTS.headingMedium,
  },
  diffBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  diffText: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  effect: { 
    color: COLORS.textMuted, 
    fontSize: 12, 
    fontFamily: FONTS.body,
    lineHeight: 17 
  },
});
