import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constant/colors";
import { FONTS } from "../constant/fonts";

interface InfoRowProps {
  label: string;
  value: string | null | undefined;
  icon?: React.ReactNode;
  accent?: string;
}

export const InfoRow = ({ label, value, icon, accent }: InfoRowProps) => {
  if (!value) return null;
  return (
    <View style={styles.row}>
      <View style={styles.labelSide}>
        {icon ?? null}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={[styles.value, accent ? { color: accent } : null]}>
        {value}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 16,
  },
  labelSide: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    width: 120,
  },
  label: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontFamily: FONTS.bodySemiBold,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  value: {
    color: COLORS.text,
    fontSize: 13,
    flex: 1,
    textAlign: "right",
    lineHeight: 19,
    fontFamily: FONTS.body,
  },
});
