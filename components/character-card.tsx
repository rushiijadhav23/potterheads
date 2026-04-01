import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Character } from "../api/potter";
import { COLORS } from "../constant/colors";
import { getHouseColor, getHouseLightColor } from "../constant/houses";
import { HouseBadge } from "./house-badge";
import { FONTS } from "../constant/fonts";

interface CharacterCardProps {
  character: Character;
  onPress: (character: Character) => void;
}

const CharacterCard = ({ character, onPress }: CharacterCardProps) => {
  const { name, house, image, patronus, species, born } = character.attributes;
  const houseColor = getHouseColor(house);
  const houseLightColor = getHouseLightColor(house);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(character)}
      activeOpacity={0.8}
    >
      {/* Colored top accent bar */}
      <View style={[styles.accentBar, { backgroundColor: houseColor }]} />

      <View style={styles.body}>
        {/* Image */}
        <View style={[styles.imageBox, { borderColor: houseColor }]}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[
                styles.imageFallback,
                { backgroundColor: houseColor + "33" },
              ]}
            >
              <MaterialCommunityIcons
                name="wizard-hat"
                size={32}
                color={houseLightColor}
              />
            </View>
          )}
        </View>

        {/* Info */}
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>

          {house ? (
            <HouseBadge house={house} size="small" />
          ) : (
            <View style={styles.noHouseRow}>
              <MaterialCommunityIcons
                name="castle"
                size={11}
                color={COLORS.textMuted}
              />
              <Text style={styles.noHouseText}>Unknown House</Text>
            </View>
          )}

          <View style={styles.metaRow}>
            {patronus ? (
              <View style={styles.metaItem}>
                <MaterialCommunityIcons
                  name="ghost"
                  size={11}
                  color={COLORS.goldDim}
                />
                <Text style={styles.metaText} numberOfLines={1}>
                  {patronus}
                </Text>
              </View>
            ) : null}
            {species && species !== "Human" ? (
              <View style={styles.metaItem}>
                <Ionicons name="ellipse" size={8} color={COLORS.textDim} />
                <Text style={styles.metaText} numberOfLines={1}>
                  {species}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* Chevron */}
        <Ionicons name="chevron-forward" size={16} color={COLORS.textDim} />
      </View>
    </TouchableOpacity>
  );
};

export default CharacterCard;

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
  accentBar: {
    height: 3,
    width: "100%",
  },
  body: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 12,
  },
  imageBox: {
    width: 64,
    height: 64,
    borderRadius: 12,
    borderWidth: 1.5,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  imageFallback: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  info: {
    flex: 1,
    gap: 5,
  },
  name: {
    color: COLORS.text,
    fontSize: 15,
    fontFamily: FONTS.headingMedium,  // ← Cinzel
    letterSpacing: 0.5,
  },
  noHouseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  noHouseText: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 2,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontFamily: FONTS.bodyItalic,     // ← Crimson Italic
  },
});
