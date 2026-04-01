import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Character, getCharacters } from "../../api/potter";
import AppHeader from "../../components/app-header";
import CharacterCard from "../../components/character-card";
import HouseChips from "../../components/house-chips";
import SearchInput from "../../components/search-input";
import { COLORS } from "../../constant/colors";

const CharacterListScreen = () => {
  const navigation = useNavigation<any>();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedHouse, setSelectedHouse] = useState<string | null>(null);
  const [searchTimeout, setSearchTimeout] = useState<any>(null);

  useEffect(() => {
    fetchCharacters(1, true);
  }, [selectedHouse]);

  useEffect(() => {
    if (searchTimeout) clearTimeout(searchTimeout);
    const t = setTimeout(() => fetchCharacters(1, true), 500);
    setSearchTimeout(t);
  }, [search]);

  const fetchCharacters = async (pageNum: number, reset: boolean) => {
    if (reset) setLoading(true);
    else setLoadingMore(true);

    try {
      const data = await getCharacters(pageNum, 20, search, selectedHouse ?? "");
      const newData = data.data;
      setCharacters(reset ? newData : (prev) => [...prev, ...newData]);
      setPage(pageNum);
      setHasMore(data.meta.pagination.next !== null);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const loadMore = () => {
    if (!loadingMore && hasMore) fetchCharacters(page + 1, false);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title="Characters" subtitle="The Wizarding World" />

      <View style={styles.searchBox}>
        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search characters..."
          onClear={() => setSearch("")}
        />
      </View>

      <HouseChips selectedHouse={selectedHouse} onSelectHouse={(h) => { setSelectedHouse(h); }} />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.accentGold} />
          <Text style={styles.loadingText}>Summoning characters...</Text>
        </View>
      ) : (
        <FlatList
          data={characters}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CharacterCard
              character={item}
              onPress={(c) => navigation.navigate("CharacterDetail", { character: c })}
            />
          )}
          contentContainerStyle={styles.list}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loadingMore ? <ActivityIndicator color={COLORS.accentGold} style={{ marginVertical: 12 }} /> : null
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>🧙 No characters found</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

export default CharacterListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  searchBox: { padding: 16, paddingBottom: 0 },
  list: { padding: 16, paddingTop: 8 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 10 },
  loadingText: { color: COLORS.subtext, fontSize: 13, fontStyle: "italic" },
  emptyText: { color: COLORS.subtext, fontSize: 15 },
});