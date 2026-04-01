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
import { Book, getBooks } from "../../api/potter";
import AppHeader from "../../components/app-header";
import { COLORS } from "../../constant/colors";
import { FONTS } from "../../constant/fonts";

const BooksListScreen = () => {
  const navigation = useNavigation<any>();
  const [data, setData] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBooks()
      .then((r) => setData(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <AppHeader title="Books" subtitle="The Harry Potter Series" />
      {loading ? (
        <View style={styles.center}>
          <MaterialCommunityIcons
            name="book-open-page-variant"
            size={40}
            color={COLORS.gold}
          />
          <Text style={styles.loadingText}>Opening the library...</Text>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(i) => i.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate("BookDetail", { book: item })}
              activeOpacity={0.8}
            >
              <View
                style={[styles.accentBar, { backgroundColor: COLORS.purple }]}
              />
              <View style={styles.body}>
                <View style={styles.orderBadge}>
                  {/* <Text style={styles.orderText}>
                    {item.attributes.order ?? "?"}
                  </Text> */}
                </View>
                {item.attributes.cover ? (
                  <Image
                    source={{ uri: item.attributes.cover }}
                    style={styles.cover}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.coverFallback}>
                    <MaterialCommunityIcons
                      name="book"
                      size={28}
                      color={COLORS.goldDim}
                    />
                  </View>
                )}
                <View style={styles.info}>
                  <Text style={styles.title} numberOfLines={2}>
                    {item.attributes.title}
                  </Text>
                  {item.attributes.author ? (
                    <View style={styles.metaRow}>
                      <Ionicons
                        name="person-outline"
                        size={11}
                        color={COLORS.textMuted}
                      />
                      <Text style={styles.meta}>{item.attributes.author}</Text>
                    </View>
                  ) : null}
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
                  {item.attributes.pages ? (
                    <View style={styles.metaRow}>
                      <MaterialCommunityIcons
                        name="book-open"
                        size={11}
                        color={COLORS.textMuted}
                      />
                      <Text style={styles.meta}>
                        {item.attributes.pages} pages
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

export default BooksListScreen;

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
  orderBadge: { width: 24, alignItems: "center" },
  orderText: { color: COLORS.gold, fontSize: 13, fontWeight: "700" },
  cover: { width: 60, height: 85, borderRadius: 6 },
  coverFallback: {
    width: 60,
    height: 85,
    borderRadius: 6,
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
});
