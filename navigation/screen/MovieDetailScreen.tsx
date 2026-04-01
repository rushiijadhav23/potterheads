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
import { Movie } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { InfoRow } from "../../components/info-row";
import { COLORS } from "../../constant/colors";
import { FONTS } from "../../constant/fonts";

const MovieDetailScreen = () => {
  const route = useRoute<any>();
  const movie: Movie = route.params.movie;
  const a = movie.attributes;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title={a.title} subtitle="Film" showBack />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          {a.poster ? (
            <Image
              source={{ uri: a.poster }}
              style={styles.poster}
              resizeMode="contain"
            />
          ) : (
            <MaterialCommunityIcons name="film" size={80} color={COLORS.gold} />
          )}
        </View>
        <View style={styles.content}>
          <Text style={styles.name}>{a.title}</Text>

          {a.summary ? (
            <View style={styles.box}>
              <Text style={styles.boxLabel}>Synopsis</Text>
              <Text style={styles.boxText}>{a.summary}</Text>
            </View>
          ) : null}

          <Text style={[styles.sectionTitle, { color: COLORS.gold }]}>
            🎬 Film Details
          </Text>
          <View style={styles.infoBlock}>
            <InfoRow
              label="Release Date"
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
              label="Running Time"
              value={a.running_time}
              icon={
                <Ionicons
                  name="time-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Rating"
              value={a.rating}
              icon={
                <MaterialCommunityIcons
                  name="star-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Budget"
              value={a.budget}
              icon={
                <MaterialCommunityIcons
                  name="cash"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Box Office"
              value={a.box_office}
              icon={
                <MaterialCommunityIcons
                  name="trending-up"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Directors"
              value={a.directors?.join(", ")}
              icon={
                <MaterialCommunityIcons
                  name="movie-open"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Producers"
              value={a.producers?.join(", ")}
              icon={
                <Ionicons
                  name="person-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Screenwriters"
              value={a.screenwriters?.join(", ")}
              icon={
                <MaterialCommunityIcons
                  name="pen"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
            <InfoRow
              label="Music"
              value={a.music_composers?.join(", ")}
              icon={
                <Ionicons
                  name="musical-notes-outline"
                  size={13}
                  color={COLORS.textMuted}
                />
              }
            />
          </View>

          <View style={styles.btnRow}>
            {a.trailer ? (
              <TouchableOpacity
                style={[
                  styles.btn,
                  {
                    backgroundColor: COLORS.red + "22",
                    borderColor: COLORS.red,
                  },
                ]}
                onPress={() => Linking.openURL(a.trailer!)}
              >
                <Ionicons
                  name="play-circle-outline"
                  size={18}
                  color={COLORS.red}
                />
                <Text style={[styles.btnText, { color: COLORS.red }]}>
                  Watch Trailer
                </Text>
              </TouchableOpacity>
            ) : null}
            {a.wiki ? (
              <TouchableOpacity
                style={[styles.btn, { borderColor: COLORS.gold }]}
                onPress={() => Linking.openURL(a.wiki!)}
              >
                <Ionicons name="globe-outline" size={18} color={COLORS.gold} />
                <Text style={[styles.wikiBtnText, { color: COLORS.gold }]}>
                  Wiki
                </Text>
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
  hero: {
    height: 280,
    backgroundColor: COLORS.card,
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  poster: { width: 180, height: 260 },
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
    marginBottom: 16,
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
    marginBottom: 16,
  },
  btnRow: { flexDirection: "row", gap: 10 },
  btn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
  },
  btnText: { fontSize: 13, fontFamily: FONTS.headingLight },
  wikiBtnText: {
    fontSize: 14,
    fontFamily: FONTS.headingLight,
  },
});
