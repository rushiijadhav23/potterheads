import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "../constant/colors";
import { FONTS } from "../constant/fonts";

interface SearchInputProps extends TextInputProps {
  onClear?: () => void;
}

const SearchInput = ({ onClear, style, ...props }: SearchInputProps) => {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={17} color={COLORS.textMuted} />
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor={COLORS.textMuted}
        selectionColor={COLORS.gold}
        {...props}
      />
      {props.value ? (
        <TouchableOpacity
          onPress={onClear}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="close-circle" size={17} color={COLORS.textMuted} />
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
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    height: 46,
    gap: 10,
  },
  input: {
    flex: 1,
    color: COLORS.text,
    fontFamily: FONTS.body,
    fontSize: 14,
    height: "100%",
  },
});
