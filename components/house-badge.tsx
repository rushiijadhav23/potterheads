import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constant/colors";
import { FONTS } from "../constant/fonts";
import {
  getHouseColor,
  getHouseLightColor,
  getHouseIcon,
} from "../constant/houses";

interface HouseBadgeProps {
  house: string | null;
  size?: "small" | "large";
}

export const HouseBadge = ({ house, size = "small" }: HouseBadgeProps) => {
  if (!house) return null;
  const bg = getHouseColor(house);
  const light = getHouseLightColor(house);
  const icon = getHouseIcon(house);
  const isLarge = size === "large";

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: bg, borderColor: light + "55" },
        isLarge && styles.badgeLarge,
      ]}
    >
      <MaterialCommunityIcons
        name={icon as any}
        size={isLarge ? 14 : 11}
        color={light}
      />
      <Text
        style={[styles.label, { color: light }, isLarge && styles.labelLarge]}
      >
        {house}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  badgeLarge: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
    gap: 6,
  },
  label: {
    fontSize: 11,
    fontFamily: FONTS.headingLight,
    letterSpacing: 0.8,
  },
  labelLarge: {
    fontSize: 14,
  },
});
