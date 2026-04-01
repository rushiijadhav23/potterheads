import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { getSpells, Spell } from "../../api/potter";
import AppHeader from "../../components/app-header";
import SearchInput from "../../components/search-input";
import SpellCard from "../../components/spell-card";
import { COLORS } from "../../constant/colors";

const SpellsListScreen = () => {
  const navigation = useNavigation<any>();
  const [spells, setSpells] = useState<Spell[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState("");
  const [searchTimeout, setSearchTimeout] = useState<any>(null);

  useEffect(() => { fetchSpells(1, true); }, []);

  useEffect(() => {
    if (searchTimeout) clearTimeout(searchTimeout);
    const t = setTimeout(() => fetchSpells(1, true), 500);
    setSearchTimeout(t);
  }, [search]);

  const fetchSpells = async (pageNum: number, reset: boolean) => {
    if (reset) setLoading(true); else setLoadingMore(true);
    try {
      const data = await getSpells(pageNum, 20, search);
      setSpells(reset ? data.data : (prev) => [...prev, ...data.data]);
      setPage(pageNum);
      setHasMore(data.meta.pagination.next !== null);
    } catch (e) { console.error(e); }
    finally { setLoading(false); setLoadingMore(false); }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title="Spells" subtitle="Incantations & Enchantments" />

      <View style={styles.searchBox}>
        <SearchInput value={search} onChangeText={setSearch} placeholder="Search spells..." onClear={() => setSearch("")} />
      </View>

      {loading ? (
        <View style={styles.center}>
          <MaterialCommunityIcons name="auto-fix" size={40} color={COLORS.accentGold} />
          <Text style={styles.loadingText}>Casting summoning spell...</Text>
        </View>
      ) : (
        <FlatList
          data={spells}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <SpellCard spell={item} onPress={(s) => navigation.navigate("SpellDetail", { spell: s })} />
          )}
          contentContainerStyle={styles.list}
          onEndReached={() => { if (!loadingMore && hasMore) fetchSpells(page + 1, false); }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={loadingMore ? <ActivityIndicator color={COLORS.accentGold} style={{ marginVertical: 12 }} /> : null}
          ListEmptyComponent={<View style={styles.center}><Text style={styles.emptyText}>✨ No spells found</Text></View>}
        />
      )}
    </View>
  );
};

export default SpellsListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  searchBox: { padding: 16, paddingBottom: 8 },
  list: { padding: 16, paddingTop: 4 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  loadingText: { color: COLORS.subtext, fontSize: 13, fontStyle: "italic" },
  emptyText: { color: COLORS.subtext, fontSize: 15 },
});