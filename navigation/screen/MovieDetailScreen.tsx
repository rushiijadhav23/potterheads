import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Movie } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { InfoRow } from "../../components/info-row";
import { COLORS } from "../../constant/colors";

const MovieDetailScreen = () => {
  const route = useRoute<any>();
  const movie: Movie = route.params.movie;
  const attr = movie.attributes;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title={attr.title} subtitle="Film" showBack />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          {attr.poster ? (
            <Image source={{ uri: attr.poster }} style={styles.poster} resizeMode="contain" />
          ) : (
            <MaterialCommunityIcons name="film" size={80} color={COLORS.accentGold} />
          )}
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>{attr.title}</Text>

          {attr.summary ? (
            <View style={styles.summaryBox}>
              <Text style={styles.summaryLabel}>Synopsis</Text>
              <Text style={styles.summaryText}>{attr.summary}</Text>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: COLORS.accentGold }]}>🎬 Film Details</Text>
            <InfoRow label="Release Date" value={attr.release_date}
              icon={<Ionicons name="calendar-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Running Time" value={attr.running_time}
              icon={<Ionicons name="time-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Rating" value={attr.rating}
              icon={<MaterialCommunityIcons name="star-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Budget" value={attr.budget}
              icon={<MaterialCommunityIcons name="cash" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Box Office" value={attr.box_office}
              icon={<MaterialCommunityIcons name="trending-up" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Directors" value={attr.directors?.join(", ")}
              icon={<MaterialCommunityIcons name="movie-open" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Producers" value={attr.producers?.join(", ")}
              icon={<Ionicons name="person-outline" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Screenwriters" value={attr.screenwriters?.join(", ")}
              icon={<MaterialCommunityIcons name="pen" size={14} color={COLORS.subtext} />} />
            <InfoRow label="Music" value={attr.music_composers?.join(", ")}
              icon={<Ionicons name="musical-notes-outline" size={14} color={COLORS.subtext} />} />
          </View>

          <View style={styles.btnRow}>
            {attr.trailer ? (
              <TouchableOpacity style={[styles.btn, { backgroundColor: COLORS.accentRed + "33", borderColor: COLORS.accentRed }]}
                onPress={() => Linking.openURL(attr.trailer!)}>
                <Ionicons name="play-circle-outline" size={18} color={COLORS.accentRed} />
                <Text style={[styles.btnText, { color: COLORS.accentRed }]}>Watch Trailer</Text>
              </TouchableOpacity>
            ) : null}
            {attr.wiki ? (
              <TouchableOpacity style={[styles.btn, { borderColor: COLORS.accentGold }]}
                onPress={() => Linking.openURL(attr.wiki!)}>
                <Ionicons name="globe-outline" size={18} color={COLORS.accentGold} />
                <Text style={[styles.btnText, { color: COLORS.accentGold }]}>Wiki</Text>
              </TouchableOpacity>
            ) : null}
          </View>
          <View style={{ height: 32 }} />
        </View>
      </ScrollView>
    </View>
  );
};

export default MovieDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  hero: { height: 280, backgroundColor: COLORS.surface, justifyContent: "center", alignItems: "center" },
  poster: { width: 180, height: 260 },
  content: { padding: 20 },
  title: { color: COLORS.text, fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 16 },
  summaryBox: { backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 1, borderColor: COLORS.cardBorder, padding: 16, marginBottom: 24, gap: 8 },
  summaryLabel: { color: COLORS.subtext, fontSize: 11, textTransform: "uppercase", letterSpacing: 1 },
  summaryText: { color: COLORS.text, fontSize: 13, lineHeight: 22 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 15, fontWeight: "bold", marginBottom: 10 },
  btnRow: { flexDirection: "row", gap: 12, marginBottom: 16 },
  btn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, padding: 14, borderRadius: 12, borderWidth: 1 },
  btnText: { fontSize: 14, fontWeight: "bold" },
});