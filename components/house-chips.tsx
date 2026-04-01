import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constant/colors";
import {
  getHouseIcon,
  getHouseColor,
  getHouseLightColor,
  HOGWARTS_HOUSES,
} from "../constant/houses";
import { FONTS } from "../constant/fonts";

interface HouseChipsProps {
  selectedHouse: string | null;
  onSelectHouse: (house: string | null) => void;
}

const HouseChips = ({ selectedHouse, onSelectHouse }: HouseChipsProps) => {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── All ── */}
        <Pressable
          onPress={() => onSelectHouse(null)}
          style={[styles.chip, !selectedHouse && styles.chipActiveAll]}
        >
          <View
            style={[
              styles.iconCircle,
              !selectedHouse && { backgroundColor: COLORS.gold + "33" },
            ]}
          >
            <MaterialCommunityIcons
              name="castle"
              size={20}
              color={!selectedHouse ? COLORS.gold : COLORS.textMuted}
            />
          </View>
          <Text
            style={[styles.chipLabel, !selectedHouse && styles.chipLabelActive]}
          >
            All
          </Text>
        </Pressable>

        {/* ── Houses ── */}
        {HOGWARTS_HOUSES.map((house) => {
          const isSelected = selectedHouse === house;
          const bgColor = getHouseColor(house);
          const lightColor = getHouseLightColor(house);
          const iconName = getHouseIcon(house);

          return (
            <Pressable
              key={house}
              onPress={() => onSelectHouse(isSelected ? null : house)}
              style={[
                styles.chip,
                isSelected && {
                  backgroundColor: bgColor,
                  borderColor: lightColor + "66",
                },
              ]}
            >
              <View
                style={[
                  styles.iconCircle,
                  isSelected && { backgroundColor: lightColor + "33" },
                ]}
              >
                <MaterialCommunityIcons
                  name={iconName as any}
                  size={20}
                  color={isSelected ? lightColor : COLORS.textMuted}
                />
              </View>
              <Text
                style={[styles.chipLabel, isSelected && { color: COLORS.text }]}
              >
                {house}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default HouseChips;

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 12,
  },
  scrollContent: {
    paddingHorizontal: 16,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  chip: {
    width: 80,
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  chipActiveAll: {
    borderColor: COLORS.gold + "66",
    backgroundColor: COLORS.surface,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
    justifyContent: "center",
    alignItems: "center",
  },
  chipLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontFamily: FONTS.headingLight,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  chipLabelActive: {
    color: COLORS.gold,
  },
});
