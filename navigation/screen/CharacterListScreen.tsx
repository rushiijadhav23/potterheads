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
import { Character, getCharacters } from "../../api/potter";
import AppHeader from "../../components/app-header";
import CharacterCard from "../../components/character-card";
import HouseChips from "../../components/house-chips";
import SearchInput from "../../components/search-input";
import { COLORS } from "../../constant/colors";

const CharacterListScreen = () => {
  const navigation = useNavigation<any>();
  const [data, setData] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState("");
  const [house, setHouse] = useState<string | null>(null);
  const searchTimer = useRef<any>(null);

  useEffect(() => {
    fetch(1, true);
  }, [house]);

  useEffect(() => {
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => fetch(1, true), 500);
  }, [search]);

  const fetch = async (pageNum: number, reset: boolean) => {
    reset ? setLoading(true) : setLoadingMore(true);
    try {
      const res = await getCharacters(pageNum, 20, search, house ?? "");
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
      <AppHeader title="Characters" subtitle="The Wizarding World" />

      <View style={styles.searchBox}>
        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search characters..."
          onClear={() => setSearch("")}
        />
      </View>

      <HouseChips
        selectedHouse={house}
        onSelectHouse={(h) => {
          setHouse(h);
        }}
      />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.gold} />
          <Text style={styles.loadingText}>Summoning characters...</Text>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CharacterCard
              character={item}
              onPress={(c) =>
                navigation.navigate("CharacterDetail", { character: c })
              }
            />
          )}
          contentContainerStyle={styles.list}
          onEndReached={() => {
            if (!loadingMore && hasMore) fetch(page + 1, false);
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
              <Text style={styles.emptyText}>No characters found</Text>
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
  searchBox: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 4 },
  list: { padding: 16, paddingTop: 8 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    paddingTop: 60,
  },
  loadingText: { color: COLORS.textMuted, fontSize: 13, fontStyle: "italic" },
  emptyText: { color: COLORS.textMuted, fontSize: 14 },
});
