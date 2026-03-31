import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constant/colors";

interface InfoRowProps {
  label: string;
  value: string | null | undefined;
  icon?: React.ReactNode;
}

export const InfoRow = ({ label, value, icon }: InfoRowProps) => {
  if (!value) return null;
  return (
    <View style={styles.row}>
      <View style={styles.labelBox}>
        {icon}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
    gap: 12,
  },
  labelBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    width: 110,
  },
  label: {
    color: COLORS.subtext,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    fontWeight: "600",
  },
  value: {
    color: COLORS.text,
    fontSize: 13,
    flex: 1,
    textAlign: "right",
    lineHeight: 18,
  },
});