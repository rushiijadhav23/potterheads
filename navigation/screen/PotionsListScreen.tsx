import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getPotions, Potion } from "../../api/potter";
import AppHeader from "../../components/app-header";
import PotionCard from "../../components/potion-card";
import SearchInput from "../../components/search-input";
import { COLORS } from "../../constant/colors";

const PotionsListScreen = () => {
  const navigation = useNavigation<any>();
  const [data, setData] = useState<Potion[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState("");
  const searchTimer = useRef<any>(null);

  useEffect(() => {
    fetchData(1, true);
  }, []);
  useEffect(() => {
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => fetchData(1, true), 500);
  }, [search]);

  const fetchData = async (pageNum: number, reset: boolean) => {
    reset ? setLoading(true) : setLoadingMore(true);
    try {
      const res = await getPotions(pageNum, 20, search);
      setData(reset ? res.data : (prev) => [...prev, ...res.data]);
      setPage(pageNum);
      setHasMore(res.meta.pagination.next !== null);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title="Potions" subtitle="Brews & Concoctions" />
      <View style={styles.searchBox}>
        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search potions..."
          onClear={() => setSearch("")}
        />
      </View>
      {loading ? (
        <View style={styles.center}>
          <MaterialCommunityIcons
            name="bottle-tonic"
            size={40}
            color={COLORS.gold}
          />
          <Text style={styles.loadingText}>Brewing something up...</Text>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <PotionCard
              potion={item}
              onPress={(p) =>
                navigation.navigate("PotionDetail", { potion: p })
              }
            />
          )}
          contentContainerStyle={styles.list}
          onEndReached={() => {
            if (!loadingMore && hasMore) fetchData(page + 1, false);
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loadingMore ? (
              <ActivityIndicator
                color={COLORS.gold}
                style={{ marginVertical: 16 }}
              />
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>No potions found</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

export default PotionsListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  searchBox: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8 },
  list: { padding: 16, paddingTop: 4 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    paddingTop: 60,
  },
  loadingText: { color: COLORS.textMuted, fontSize: 13, fontStyle: "italic" },
  emptyText: { color: COLORS.textMuted, fontSize: 14 },
});
