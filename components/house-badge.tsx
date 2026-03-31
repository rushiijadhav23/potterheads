import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { getHouseColor, HOUSE_ICONS } from "../constant/houses";
import { COLORS } from "../constant/colors";

interface HouseBadgeProps {
  house: string | null;
  size?: "small" | "large";
}

export const HouseBadge = ({ house, size = "small" }: HouseBadgeProps) => {
  if (!house) return null;
  const bg = getHouseColor(house);
  const icon = HOUSE_ICONS[house as keyof typeof HOUSE_ICONS] ?? "🏰";
  const isLarge = size === "large";

  return (
    <View style={[styles.container, { backgroundColor: bg }, isLarge && styles.large]}>
      <Text style={isLarge ? styles.iconLarge : styles.iconSmall}>{icon}</Text>
      <Text style={[styles.text, isLarge && styles.textLarge]}>{house}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 4,
    alignSelf: "flex-start",
  },
  large: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  iconSmall: { fontSize: 11 },
  iconLarge: { fontSize: 16 },
  text: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  textLarge: {
    fontSize: 15,
  },
});