import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, TextInputProps, TouchableOpacity, View } from "react-native";
import { COLORS } from "../constant/colors";

interface SearchInputProps extends TextInputProps {
  onClear?: () => void;
}

const SearchInput = ({ onClear, style, ...props }: SearchInputProps) => {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={18} color={COLORS.accentGoldDim} style={styles.icon} />
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor={COLORS.subtext}
        selectionColor={COLORS.accentGold}
        {...props}
      />
      {props.value ? (
        <TouchableOpacity onPress={onClear}>
          <Ionicons name="close-circle" size={18} color={COLORS.subtext} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default SearchInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    paddingHorizontal: 12,
    height: 48,
    gap: 8,
  },
  icon: {},
  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    height: "100%",
  },
});