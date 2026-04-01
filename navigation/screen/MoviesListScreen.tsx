import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { getMovies, Movie } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { COLORS } from "../../constant/colors";
import { FONTS } from "../../constant/fonts";

const MoviesListScreen = () => {
  const navigation = useNavigation<any>();
  const [data, setData] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovies()
      .then((r) => setData(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title="Movies" subtitle="The Wizarding World Films" />
      {loading ? (
        <View style={styles.center}>
          <MaterialCommunityIcons name="film" size={40} color={COLORS.gold} />
          <Text style={styles.loadingText}>Rolling the reel...</Text>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(i) => i.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("MovieDetail", { movie: item })
              }
              activeOpacity={0.8}
            >
              <View
                style={[styles.accentBar, { backgroundColor: COLORS.gold }]}
              />
              <View style={styles.body}>
                {item.attributes.poster ? (
                  <Image
                    source={{ uri: item.attributes.poster }}
                    style={styles.poster}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.posterFallback}>
                    <MaterialCommunityIcons
                      name="film"
                      size={28}
                      color={COLORS.goldDim}
                    />
                  </View>
                )}
                <View style={styles.info}>
                  <Text style={styles.title} numberOfLines={2}>
                    {item.attributes.title}
                  </Text>
                  {item.attributes.release_date ? (
                    <View style={styles.metaRow}>
                      <Ionicons
                        name="calendar-outline"
                        size={11}
                        color={COLORS.textMuted}
                      />
                      <Text style={styles.meta}>
                        {item.attributes.release_date}
                      </Text>
                    </View>
                  ) : null}
                  {item.attributes.running_time ? (
                    <View style={styles.metaRow}>
                      <Ionicons
                        name="time-outline"
                        size={11}
                        color={COLORS.textMuted}
                      />
                      <Text style={styles.meta}>
                        {item.attributes.running_time}
                      </Text>
                    </View>
                  ) : null}
                  {item.attributes.rating ? (
                    <View
                      style={[
                        styles.ratingBadge,
                        {
                          backgroundColor: COLORS.goldDim + "33",
                          borderColor: COLORS.goldDim,
                        },
                      ]}
                    >
                      <Text style={styles.ratingText}>
                        {item.attributes.rating}
                      </Text>
                    </View>
                  ) : null}
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={COLORS.textDim}
                />
              </View>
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
  loadingText: { color: COLORS.textMuted, fontSize: 13, fontStyle: "italic" },
  list: { padding: 16, gap: 10 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  accentBar: { height: 3 },
  body: { flexDirection: "row", alignItems: "center", padding: 12, gap: 12 },
  poster: { width: 70, height: 95, borderRadius: 8 },
  posterFallback: {
    width: 70,
    height: 95,
    borderRadius: 8,
    backgroundColor: COLORS.surface,
    justifyContent: "center",
    alignItems: "center",
  },
  info: { flex: 1, gap: 5 },
  title: {
    color: COLORS.text,
    fontSize: 15,
    fontFamily: FONTS.headingMedium,
  },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  meta: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontFamily: FONTS.body,
  },
  ratingBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  ratingText: { color: COLORS.gold, fontSize: 10, fontWeight: "700" },
});
