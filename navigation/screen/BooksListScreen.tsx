import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Book, getBooks } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { COLORS } from "../../constant/colors";

const BooksListScreen = () => {
  const navigation = useNavigation<any>();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBooks()
      .then((d) => setBooks(d.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title="Books" subtitle="The Harry Potter Series" />
      {loading ? (
        <View style={styles.center}>
          <MaterialCommunityIcons name="book-open-page-variant" size={40} color={COLORS.accentGold} />
          <Text style={styles.loadingText}>Opening the library...</Text>
        </View>
      ) : (
        <FlatList
          data={books}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate("BookDetail", { book: item })}
              activeOpacity={0.75}
            >
              <View style={styles.orderBadge}>
                <Text style={styles.orderText}>{item.attributes.order ?? "?"}</Text>
              </View>
              {item.attributes.cover ? (
                <Image source={{ uri: item.attributes.cover }} style={styles.cover} resizeMode="cover" />
              ) : (
                <View style={styles.coverPlaceholder}>
                  <MaterialCommunityIcons name="book" size={32} color={COLORS.accentGoldDim} />
                </View>
              )}
              <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>{item.attributes.title}</Text>
                {item.attributes.author ? (
                  <View style={styles.row}>
                    <Ionicons name="person-outline" size={12} color={COLORS.subtext} />
                    <Text style={styles.meta}>{item.attributes.author}</Text>
                  </View>
                ) : null}
                {item.attributes.release_date ? (
                  <View style={styles.row}>
                    <Ionicons name="calendar-outline" size={12} color={COLORS.subtext} />
                    <Text style={styles.meta}>{item.attributes.release_date}</Text>
                  </View>
                ) : null}
                {item.attributes.pages ? (
                  <View style={styles.row}>
                    <MaterialCommunityIcons name="book-open" size={12} color={COLORS.subtext} />
                    <Text style={styles.meta}>{item.attributes.pages} pages</Text>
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

export default BooksListScreen;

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
    paddingRight: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  orderBadge: {
    width: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.accentGoldDim + "33",
  },
  orderText: { color: COLORS.accentGold, fontSize: 13, fontWeight: "bold" },
  cover: { width: 70, height: 105 },
  coverPlaceholder: {
    width: 70, height: 105,
    backgroundColor: COLORS.surface,
    justifyContent: "center", alignItems: "center",
  },
  info: { flex: 1, padding: 14, gap: 6 },
  title: { color: COLORS.text, fontSize: 15, fontWeight: "bold" },
  row: { flexDirection: "row", alignItems: "center", gap: 5 },
  meta: { color: COLORS.subtext, fontSize: 12 },
});