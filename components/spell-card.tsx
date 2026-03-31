import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Spell } from "../api/potter";
import { COLORS } from "../constant/colors";
import { getLightColor } from "../constant/houses";

interface SpellCardProps {
  spell: Spell;
  onPress: (spell: Spell) => void;
}

const SpellCard = ({ spell, onPress }: SpellCardProps) => {
  const { name, incantation, effect, category, light } = spell.attributes;
  const lightColor = getLightColor(light);

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(spell)} activeOpacity={0.75}>
      <View style={[styles.glowDot, { backgroundColor: lightColor }]} />
      <View style={styles.content}>
        <View style={styles.top}>
          <Text style={styles.name} numberOfLines={1}>{name}</Text>
          {incantation ? (
            <Text style={[styles.incantation, { color: lightColor }]}>"{incantation}"</Text>
          ) : null}
        </View>
        {effect ? <Text style={styles.effect} numberOfLines={2}>{effect}</Text> : null}
        {category ? (
          <View style={styles.row}>
            <MaterialCommunityIcons name="tag-outline" size={11} color={COLORS.subtext} />
            <Text style={styles.category}>{category}</Text>
          </View>
        ) : null}
      </View>
      <MaterialCommunityIcons name="chevron-right" size={20} color={COLORS.cardBorder} />
    </TouchableOpacity>
  );
};

export default SpellCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  glowDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  content: { flex: 1, gap: 4 },
  top: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  name: { color: COLORS.text, fontSize: 15, fontWeight: "bold" },
  incantation: { fontSize: 12, fontStyle: "italic" },
  effect: { color: COLORS.subtext, fontSize: 12, lineHeight: 17 },
  row: { flexDirection: "row", alignItems: "center", gap: 4 },
  category: { color: COLORS.subtext, fontSize: 11 },
});