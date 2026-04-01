import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { COLORS } from "../constant/colors";
import {
  getHouseColor,
  getHouseIconName,
  HOGWARTS_HOUSES,
} from "../constant/houses";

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
        contentContainerStyle={styles.container}
      >
        {/* ── All Chip ── */}
        <Pressable
          style={[
            styles.chip,
            !selectedHouse && {
              backgroundColor: COLORS.accentGold,
              borderColor: COLORS.accentGold,
            },
          ]}
          onPress={() => onSelectHouse(null)}
        >
          <MaterialCommunityIcons
            name="castle"
            size={14}
            color={!selectedHouse ? COLORS.background : COLORS.text}
          />
          <Text style={[styles.text, !selectedHouse && styles.activeText]}>
            All
          </Text>
        </Pressable>

        {/* ── House Chips ── */}
        {HOGWARTS_HOUSES.map((house) => {
          const isSelected = selectedHouse === house;
          const color = getHouseColor(house);
          const iconName = getHouseIconName(house);

          return (
            <Pressable
              key={house}
              style={[
                styles.chip,
                isSelected
                  ? { backgroundColor: color, borderColor: color }
                  : { backgroundColor: COLORS.card, borderColor: COLORS.border },
              ]}
              onPress={() => onSelectHouse(isSelected ? null : house)}
            >
              <MaterialCommunityIcons
                name={iconName as any}
                size={14}
                color={COLORS.text}
              />
              <Text style={[styles.text, isSelected && styles.activeText]}>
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
  // KEY FIX: wrap in a View with fixed height
  // this prevents the ScrollView from stretching to fill parent
  wrapper: {
    height: 56,
    justifyContent: "center",
  },
  container: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    // NO paddingVertical here — height is controlled by wrapper
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    gap: 6,
    // KEY FIX: explicitly prevent chip from growing vertically
    alignSelf: "center",
    height: 36,
  },
  text: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "600",
    // prevent text from wrapping
    includeFontPadding: false,
  },
  activeText: {
    color: COLORS.background,
    fontWeight: "bold",
  },
});