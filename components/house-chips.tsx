import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import { COLORS } from "../constant/colors";
import { getHouseColor, HOGWARTS_HOUSES, HOUSE_ICONS } from "../constant/houses";

interface HouseChipsProps {
  selectedHouse: string | null;
  onSelectHouse: (house: string | null) => void;
}

const HouseChips = ({ selectedHouse, onSelectHouse }: HouseChipsProps) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <TouchableOpacity
        style={[styles.chip, !selectedHouse && styles.allActive]}
        onPress={() => onSelectHouse(null)}
      >
        <Text style={styles.chipIcon}>🏰</Text>
        <Text style={[styles.text, !selectedHouse && styles.activeText]}>All</Text>
      </TouchableOpacity>

      {HOGWARTS_HOUSES.map((house) => {
        const isSelected = selectedHouse === house;
        const color = getHouseColor(house);
        return (
          <TouchableOpacity
            key={house}
            style={[styles.chip, isSelected && { backgroundColor: color, borderColor: color }]}
            onPress={() => onSelectHouse(isSelected ? null : house)}
          >
            <Text style={styles.chipIcon}>{HOUSE_ICONS[house]}</Text>
            <Text style={[styles.text, isSelected && styles.activeText]}>{house}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default HouseChips;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    backgroundColor: "transparent",
    gap: 6,
  },
  allActive: {
    backgroundColor: COLORS.accentGold,
    borderColor: COLORS.accentGold,
  },
  chipIcon: { fontSize: 13 },
  text: {
    color: COLORS.subtext,
    fontSize: 13,
    fontWeight: "600",
  },
  activeText: {
    color: COLORS.background,
    fontWeight: "bold",
  },
});