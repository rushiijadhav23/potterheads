import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { getPotions, Potion } from "../../api/potter";
import AppHeader from "../../components/app-header";
import PotionCard from "../../components/potion-card";
import SearchInput from "../../components/search-input";
import { COLORS } from "../../constant/colors";

const PotionsListScreen = () => {
  const navigation = useNavigation<any>();
  const [potions, setPotions] = useState<Potion[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState("");
  const [searchTimeout, setSearchTimeout] = useState<any>(null);

  useEffect(() => { fetchPotions(1, true); }, []);

  useEffect(() => {
    if (searchTimeout) clearTimeout(searchTimeout);
    const t = setTimeout(() => fetchPotions(1, true), 500);
    setSearchTimeout(t);
  }, [search]);

  const fetchPotions = async (pageNum: number, reset: boolean) => {
    if (reset) setLoading(true); else setLoadingMore(true);
    try {
      const data = await getPotions(pageNum, 20, search);
      setPotions(reset ? data.data : (prev) => [...prev, ...data.data]);
      setPage(pageNum);
      setHasMore(data.meta.pagination.next !== null);
    } catch (e) { console.error(e); }
    finally { setLoading(false); setLoadingMore(false); }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title="Potions" subtitle="Brews & Concoctions" />
      <View style={styles.searchBox}>
        <SearchInput value={search} onChangeText={setSearch} placeholder="Search potions..." onClear={() => setSearch("")} />
      </View>
      {loading ? (
        <View style={styles.center}>
          <MaterialCommunityIcons name="bottle-tonic" size={40} color={COLORS.accentGold} />
          <Text style={styles.loadingText}>Brewing something up...</Text>
        </View>
      ) : (
        <FlatList
          data={potions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PotionCard potion={item} onPress={(p) => navigation.navigate("PotionDetail", { potion: p })} />
          )}
          contentContainerStyle={styles.list}
          onEndReached={() => { if (!loadingMore && hasMore) fetchPotions(page + 1, false); }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={loadingMore ? <ActivityIndicator color={COLORS.accentGold} style={{ marginVertical: 12 }} /> : null}
          ListEmptyComponent={<View style={styles.center}><Text style={styles.emptyText}>🧪 No potions found</Text></View>}
        />
      )}
    </View>
  );
};

export default PotionsListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  searchBox: { padding: 16, paddingBottom: 8 },
  list: { padding: 16, paddingTop: 4 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  loadingText: { color: COLORS.subtext, fontSize: 13, fontStyle: "italic" },
  emptyText: { color: COLORS.subtext, fontSize: 15 },
});