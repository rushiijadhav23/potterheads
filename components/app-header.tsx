import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  Platform,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../constant/colors";
import { FONTS } from "../constant/fonts";

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
}

const AppHeader = ({
  title,
  subtitle,
  showBack = false,
  rightAction,
}: AppHeaderProps) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <SafeAreaView>
        <View style={styles.row}>
          {/* Left */}
          {showBack ? (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.iconBtn}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={22} color={COLORS.gold} />
            </TouchableOpacity>
          ) : (
            <View style={styles.logoBtn}>
              <Ionicons name="leaf" size={18} color={COLORS.gold} />
            </View>
          )}

          {/* Title */}
          <View style={styles.titleBlock}>
            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>
            {subtitle ? (
              <Text style={styles.subtitle} numberOfLines={1}>
                {subtitle}
              </Text>
            ) : null}
          </View>

          {/* Right */}
          {rightAction ? (
            <View>{rightAction}</View>
          ) : (
            <View style={styles.iconBtn} />
          )}
        </View>
      </SafeAreaView>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === "android" ? RNStatusBar.currentHeight : 0,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  row: {
    height: 58,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  logoBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
  },
  iconBtn: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    color: COLORS.text,
    fontSize: 20,
    fontFamily: FONTS.heading,       // ← Cinzel
    letterSpacing: 1,
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontFamily: FONTS.body,          // ← Crimson
    marginTop: 1,
    letterSpacing: 0.3,
  },
});
