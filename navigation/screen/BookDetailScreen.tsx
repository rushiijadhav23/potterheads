import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Book } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { InfoRow } from "../../components/info-row";
import { COLORS } from "../../constant/colors";

const BookDetailScreen = () => {
  const route = useRoute<any>();
  const book: Book = route.params.book;
  const attr = book.attributes;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title={attr.title} subtitle={`Book ${attr.order ?? ""}`} showBack />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          {attr.cover ? (
            <Image source={{ uri: attr.cover }} style={styles.cover} resizeMode="contain" />
          ) : (
            <MaterialCommunityIcons name="book-open-page-variant" size={80} color={COLORS.accentGold} />
          )}
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>{attr.title}</Text>

          {attr.dedication ? (
            <View style={styles.dedicationBox}>
              <MaterialCommunityIcons name="format-quote-open" size={18} color={COLORS.accentGoldDim} />
              <Text style={styles.dedicationText}>{attr.dedication}</Text>
            </View>
          ) : null}

          {attr.summary ? (
            <View style={styles.summaryBox}>
              <Text style={styles.summaryLabel}>Summary</Text>
              <Text style={styles.summaryText}>{attr.summary}</Text>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: COLORS.accentGold }]}>📖 Book Details</Text>
            <InfoRow label="Author" value={attr.author}
              icon={<Ionicons name="person-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Released" value={attr.release_date}
              icon={<Ionicons name="calendar-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Pages" value={attr.pages?.toString()}
              icon={<MaterialCommunityIcons name="book-open" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Book Number" value={attr.order?.toString()}
              icon={<MaterialCommunityIcons name="numeric" size={14} color={COLORS.subtext} />} />
          </View>

          {attr.wiki ? (
            <TouchableOpacity style={[styles.wikiBtn, { borderColor: COLORS.accentGold }]}
              onPress={() => Linking.openURL(attr.wiki!)}>
              <Ionicons name="globe-outline" size={16} color={COLORS.accentGold} />
              <Text style={[styles.wikiBtnText, { color: COLORS.accentGold }]}>View on Harry Potter Wiki</Text>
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
  hero: { height: 280, backgroundColor: COLORS.surface, justifyContent: "center", alignItems: "center" },
  cover: { width: 180, height: 260 },
  content: { padding: 20 },
  title: { color: COLORS.text, fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 16 },
  dedicationBox: {
    backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 1,
    borderColor: COLORS.accentGoldDim, borderLeftWidth: 3, borderLeftColor: COLORS.accentGold,
    padding: 16, marginBottom: 16, gap: 8,
  },
  dedicationText: { color: COLORS.text, fontSize: 13, fontStyle: "italic", lineHeight: 20 },
  summaryBox: {
    backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 1,
    borderColor: COLORS.cardBorder, padding: 16, marginBottom: 24, gap: 8,
  },
  summaryLabel: { color: COLORS.subtext, fontSize: 11, textTransform: "uppercase", letterSpacing: 1 },
  summaryText: { color: COLORS.text, fontSize: 13, lineHeight: 22 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 15, fontWeight: "bold", marginBottom: 10 },
  wikiBtn: {
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 8, padding: 14, borderRadius: 12, borderWidth: 1,
  },
  wikiBtnText: { fontSize: 14, fontWeight: "bold" },
});