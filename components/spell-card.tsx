import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Spell } from "../api/potter";
import { COLORS } from "../constant/colors";
import { getLightColor } from "../constant/houses";
import { FONTS } from "../constant/fonts";

interface SpellCardProps {
  spell: Spell;
  onPress: (spell: Spell) => void;
}

const SpellCard = ({ spell, onPress }: SpellCardProps) => {
  const { name, incantation, effect, category, light } = spell.attributes;
  const lightColor = getLightColor(light);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(spell)}
      activeOpacity={0.8}
    >
      <View style={[styles.glowBar, { backgroundColor: lightColor }]} />
      <View style={styles.body}>
        <View style={[styles.iconBox, { backgroundColor: lightColor + "22" }]}>
          <MaterialCommunityIcons
            name="auto-fix"
            size={22}
            color={lightColor}
          />
        </View>
        <View style={styles.info}>
          <View style={styles.topRow}>
            <Text style={styles.name} numberOfLines={1}>
              {name}
            </Text>
            {incantation ? (
              <Text
                style={[styles.incantation, { color: lightColor }]}
                numberOfLines={1}
              >
                "{incantation}"
              </Text>
            ) : null}
          </View>
          {effect ? (
            <Text style={styles.effect} numberOfLines={2}>
              {effect}
            </Text>
          ) : null}
          {category ? (
            <View style={styles.categoryRow}>
              <MaterialCommunityIcons
                name="tag-outline"
                size={10}
                color={COLORS.textDim}
              />
              <Text style={styles.category}>{category}</Text>
            </View>
          ) : null}
        </View>
        <Ionicons name="chevron-forward" size={16} color={COLORS.textDim} />
      </View>
    </TouchableOpacity>
  );
};

export default SpellCard;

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
  glowBar: { height: 3 },
  body: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  info: { flex: 1, gap: 4 },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  name: {
    color: COLORS.text,
    fontSize: 14,
    fontFamily: FONTS.headingMedium,
  },
  incantation: {
    fontSize: 12,
    fontFamily: FONTS.bodyItalic,
  },
  effect: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontFamily: FONTS.body,
    lineHeight: 17,
  },
  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  category: {
    color: COLORS.textDim,
    fontSize: 10,
    letterSpacing: 0.3,
  },
});
