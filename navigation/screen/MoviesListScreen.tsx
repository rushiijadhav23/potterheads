import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getMovies, Movie } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { COLORS } from "../../constant/colors";

const MoviesListScreen = () => {
  const navigation = useNavigation<any>();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovies()
      .then((d) => setMovies(d.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title="Movies" subtitle="The Wizarding World Films" />
      {loading ? (
        <View style={styles.center}>
          <MaterialCommunityIcons name="film" size={40} color={COLORS.accentGold} />
          <Text style={styles.loadingText}>Rolling the reel...</Text>
        </View>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate("MovieDetail", { movie: item })}
              activeOpacity={0.75}
            >
              {item.attributes.poster ? (
                <Image source={{ uri: item.attributes.poster }} style={styles.poster} resizeMode="cover" />
              ) : (
                <View style={styles.posterPlaceholder}>
                  <MaterialCommunityIcons name="film" size={36} color={COLORS.accentGoldDim} />
                </View>
              )}
              <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>{item.attributes.title}</Text>
                {item.attributes.release_date ? (
                  <View style={styles.row}>
                    <Ionicons name="calendar-outline" size={12} color={COLORS.subtext} />
                    <Text style={styles.meta}>{item.attributes.release_date}</Text>
                  </View>
                ) : null}
                {item.attributes.running_time ? (
                  <View style={styles.row}>
                    <Ionicons name="time-outline" size={12} color={COLORS.subtext} />
                    <Text style={styles.meta}>{item.attributes.running_time}</Text>
                  </View>
                ) : null}
                {item.attributes.rating ? (
                  <View style={[styles.ratingBadge]}>
                    <Text style={styles.rating}>{item.attributes.rating}</Text>
                  </View>
                ) : null}
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.cardBorder} />
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

export default MoviesListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  loadingText: { color: COLORS.subtext, fontSize: 13, fontStyle: "italic" },
  list: { padding: 16, gap: 12 },
  card: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    overflow: "hidden",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    paddingRight: 12,
  },
  poster: { width: 80, height: 110 },
  posterPlaceholder: {
    width: 80, height: 110,
    backgroundColor: COLORS.surface,
    justifyContent: "center", alignItems: "center",
  },
  info: { flex: 1, padding: 14, gap: 6 },
  title: { color: COLORS.text, fontSize: 16, fontWeight: "bold" },
  row: { flexDirection: "row", alignItems: "center", gap: 5 },
  meta: { color: COLORS.subtext, fontSize: 12 },
  ratingBadge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.accentGoldDim + "44",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: COLORS.accentGoldDim,
  },
  rating: { color: COLORS.accentGold, fontSize: 11, fontWeight: "bold" },
});