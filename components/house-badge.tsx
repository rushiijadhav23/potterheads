import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constant/colors";
import { getHouseColor, getHouseIconName } from "../constant/houses";

interface HouseBadgeProps {
  house: string | null;
  size?: "small" | "large";
}

export const HouseBadge = ({ house, size = "small" }: HouseBadgeProps) => {
  if (!house) return null;

  const bg = getHouseColor(house);
  const iconName = getHouseIconName(house);
  const isLarge = size === "large";

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: bg },
        isLarge && styles.large,
      ]}
    >
      <MaterialCommunityIcons
        name={iconName as any}
        size={isLarge ? 16 : 11}
        color={COLORS.text}
      />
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
    gap: 5,
    alignSelf: "flex-start",
  },
  large: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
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