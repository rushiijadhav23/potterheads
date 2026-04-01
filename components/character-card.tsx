import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Character } from "../api/potter";
import { COLORS } from "../constant/colors";
import { getHouseColor, getHouseAccent } from "../constant/houses";
import { HouseBadge } from "./house-badge";

interface CharacterCardProps {
  character: Character;
  onPress: (character: Character) => void;
}

const CharacterCard = ({ character, onPress }: CharacterCardProps) => {
  const { name, house, image, patronus, species } = character.attributes;
  const houseColor = getHouseColor(house);
  const houseAccent = getHouseAccent(house);

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { borderLeftColor: houseAccent, borderLeftWidth: 3 },
      ]}
      onPress={() => onPress(character)}
      activeOpacity={0.75}
    >
      <View
        style={[styles.imageContainer, { backgroundColor: houseColor + "33" }]}
      >
        {image ? (
          <Image
            source={{ uri: image }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <MaterialCommunityIcons
            name="wizard-hat"
            size={48}
            color={houseAccent}
          />
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>

        {house ? (
          <HouseBadge house={house} size="small" />
        ) : (
          <View style={styles.unknownRow}>
            <MaterialCommunityIcons
              name="castle"
              size={12}
              color={COLORS.subtext}
            />
            <Text style={styles.unknown}>Unknown House</Text>
          </View>
        )}

        {patronus ? (
          <View style={styles.row}>
            <MaterialCommunityIcons
              name="ghost"
              size={12}
              color={COLORS.accentGoldDim}
            />
            <Text style={styles.detail} numberOfLines={1}>
              {patronus}
            </Text>
          </View>
        ) : null}

        {species && species !== "Human" ? (
          <View style={styles.row}>
            <MaterialCommunityIcons
              name="paw"
              size={12}
              color={COLORS.subtext}
            />
            <Text style={styles.species} numberOfLines={1}>
              {species}
            </Text>
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default CharacterCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    overflow: "hidden",
    flexDirection: "row",
    height: 110,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  imageContainer: {
    width: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 110,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: "center",
    gap: 5,
  },
  name: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  unknown: {
    color: COLORS.subtext,
    fontSize: 11,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 2,
  },
  detail: {
    color: COLORS.accentGoldDim,
    fontSize: 11,
    fontStyle: "italic",
  },
  species: {
    color: COLORS.subtext,
    fontSize: 11,
  },
  unknownRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  unknown: {
    color: COLORS.subtext,
    fontSize: 11,
  },
});
