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
import { getSpells, Spell } from "../../api/potter";
import AppHeader from "../../components/app-header";
import SearchInput from "../../components/search-input";
import SpellCard from "../../components/spell-card";
import { COLORS } from "../../constant/colors";

const SpellsListScreen = () => {
  const navigation = useNavigation<any>();
  const [data, setData] = useState<Spell[]>([]);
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
      const res = await getSpells(pageNum, 20, search);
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
      <AppHeader title="Spells" subtitle="Incantations & Enchantments" />
      <View style={styles.searchBox}>
        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search spells..."
          onClear={() => setSearch("")}
        />
      </View>
      {loading ? (
        <View style={styles.center}>
          <MaterialCommunityIcons
            name="auto-fix"
            size={40}
            color={COLORS.gold}
          />
          <Text style={styles.loadingText}>Casting summoning spell...</Text>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <SpellCard
              spell={item}
              onPress={(s) => navigation.navigate("SpellDetail", { spell: s })}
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
              <Text style={styles.emptyText}>No spells found</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

export default SpellsListScreen;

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
