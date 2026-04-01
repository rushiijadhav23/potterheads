import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Book } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { InfoRow } from "../../components/info-row";
import { COLORS } from "../../constant/colors";
import { FONTS } from "../../constant/fonts";

const BookDetailScreen = () => {
  const route = useRoute<any>();
  const book: Book = route.params.book;
  const a = book.attributes;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title={a.title} subtitle={`Book ${a.order ?? ""}`} showBack />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          {a.cover ? (
            <Image
              source={{ uri: a.cover }}
              style={styles.cover}
              resizeMode="contain"
            />
          ) : (
            <MaterialCommunityIcons
              name="book-open-page-variant"
              size={80}
              color={COLORS.gold}
            />
          )}
        </View>
        <View style={styles.content}>
          <Text style={styles.name}>{a.title}</Text>

          {a.dedication ? (
            <View
              style={[
                styles.box,
                { borderLeftWidth: 3, borderLeftColor: COLORS.gold },
              ]}
            >
              <MaterialCommunityIcons
                name="format-quote-open"
                size={16}
                color={COLORS.goldDim}
              />
              <Text style={styles.dedicationText}>{a.dedication}</Text>
            </View>
          ) : null}

          {a.summary ? (
            <View style={styles.box}>
              <Text style={styles.boxLabel}>Summary</Text>
              <Text style={styles.boxText}>{a.summary}</Text>
            </View>
          ) : null}

          <Text style={[styles.sectionTitle, { color: COLORS.gold }]}>
            📖 Book Details
          </Text>
          <View style={styles.infoBlock}>
            <InfoRow
              label="Author"
              value={a.author}
              icon={
                <Ionicons
                  name="person-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Released"
              value={a.release_date}
              icon={
                <Ionicons
                  name="calendar-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Pages"
              value={a.pages?.toString()}
              icon={
                <MaterialCommunityIcons
                  name="book-open"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Book Number"
              value={a.order?.toString()}
              icon={
                <MaterialCommunityIcons
                  name="numeric"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
          </View>

          {a.wiki ? (
            <TouchableOpacity
              style={[styles.wikiBtn, { borderColor: COLORS.gold }]}
              onPress={() => Linking.openURL(a.wiki!)}
            >
              <Ionicons name="globe-outline" size={16} color={COLORS.gold} />
              <Text style={[styles.wikiBtnText, { color: COLORS.gold }]}>
                View on Harry Potter Wiki
              </Text>
            </TouchableOpacity>
          ) : null}
          <View style={{ height: 32 }} />
        </View>
      </ScrollView>
    </View>
  );
};

export default BookDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  hero: {
    height: 280,
    backgroundColor: COLORS.card,
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  cover: { width: 180, height: 260 },
  content: { padding: 20 },
  name: {
    color: COLORS.text,
    fontSize: 24,
    fontFamily: FONTS.heading,
    textAlign: "center",
    letterSpacing: 1,
    marginBottom: 16,
  },
  box: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 14,
    gap: 6,
  },
  boxText: {
    color: COLORS.text,
    fontSize: 13,
    fontFamily: FONTS.body,
    lineHeight: 21,
  },
  boxLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontFamily: FONTS.bodySemiBold,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  dedicationText: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontFamily: FONTS.bodyItalic,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: FONTS.headingMedium,
    marginBottom: 4,
    marginTop: 4,
  },
  infoBlock: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  wikiBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 8,
  },
  wikiBtnText: {
    fontSize: 14,
    fontFamily: FONTS.headingLight,
  },
});
