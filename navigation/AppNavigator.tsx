import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { COLORS } from "../../05PotterHeads/constant/colors";

// ── Screens ──────────────────────────────────────────────────────────────────
import HomeScreen from "./screen/HomeScreen";
import CharacterListScreen from "./screen/CharacterListScreen";
import CharacterDetailScreen from "./screen/CharacterDetailScreen";
import SpellsListScreen from "./screen/SpellsListScreen";
import SpellDetailScreen from "./screen/SpellDetailScreen";
import PotionsListScreen from "./screen/PotionsListScreen";
import PotionDetailScreen from "./screen/PotionDetailScreen";
import MoviesListScreen from "./screen/MoviesListScreen";
import MovieDetailScreen from "./screen/MovieDetailScreen";
import BooksListScreen from "./screen/BooksListScreen";
import BookDetailScreen from "./screen/BookDetailScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const STACK_OPTIONS = {
  headerShown: false,
  contentStyle: { backgroundColor: COLORS.background },
};

// ── Explore Stack ─────────────────────────────────────────────────────────────
const ExploreStack = () => (
  <Stack.Navigator screenOptions={STACK_OPTIONS}>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="CharacterDetail" component={CharacterDetailScreen} />
    <Stack.Screen name="SpellDetail" component={SpellDetailScreen} />
  </Stack.Navigator>
);

// ── Characters Stack ──────────────────────────────────────────────────────────
const CharactersStack = () => (
  <Stack.Navigator screenOptions={STACK_OPTIONS}>
    <Stack.Screen name="CharacterList" component={CharacterListScreen} />
    <Stack.Screen name="CharacterDetail" component={CharacterDetailScreen} />
  </Stack.Navigator>
);

// ── Spells Stack ──────────────────────────────────────────────────────────────
const SpellsStack = () => (
  <Stack.Navigator screenOptions={STACK_OPTIONS}>
    <Stack.Screen name="SpellsList" component={SpellsListScreen} />
    <Stack.Screen name="SpellDetail" component={SpellDetailScreen} />
  </Stack.Navigator>
);

// ── Potions Stack ─────────────────────────────────────────────────────────────
const PotionsStack = () => (
  <Stack.Navigator screenOptions={STACK_OPTIONS}>
    <Stack.Screen name="PotionsList" component={PotionsListScreen} />
    <Stack.Screen name="PotionDetail" component={PotionDetailScreen} />
  </Stack.Navigator>
);

// ── Movies Stack ──────────────────────────────────────────────────────────────
const MoviesStack = () => (
  <Stack.Navigator screenOptions={STACK_OPTIONS}>
    <Stack.Screen name="MoviesList" component={MoviesListScreen} />
    <Stack.Screen name="MovieDetail" component={MovieDetailScreen} />
  </Stack.Navigator>
);

// ── Books Stack ───────────────────────────────────────────────────────────────
const BooksStack = () => (
  <Stack.Navigator screenOptions={STACK_OPTIONS}>
    <Stack.Screen name="BooksList" component={BooksListScreen} />
    <Stack.Screen name="BookDetail" component={BookDetailScreen} />
  </Stack.Navigator>
);

// ── Tab Icon Helper ───────────────────────────────────────────────────────────
type TabIconProps = { focused: boolean; color: string; size: number };

const tabIcon = (
  route: string,
  { focused, color, size }: TabIconProps
) => {
  switch (route) {
    case "Explore":
      return <Ionicons name={focused ? "compass" : "compass-outline"} size={size} color={color} />;
    case "Characters":
      return <Ionicons name={focused ? "people" : "people-outline"} size={size} color={color} />;
    case "Spells":
      return (
        <MaterialCommunityIcons
          name={focused ? "auto-fix" : "auto-fix"}
          size={size}
          color={color}
        />
      );
    case "Potions":
      return (
        <MaterialCommunityIcons
          name={focused ? "bottle-tonic" : "bottle-tonic-outline"}
          size={size}
          color={color}
        />
      );
    case "Movies":
      return <Ionicons name={focused ? "film" : "film-outline"} size={size} color={color} />;
    case "Books":
      return <Ionicons name={focused ? "book" : "book-outline"} size={size} color={color} />;
    default:
      return <Ionicons name="help-circle-outline" size={size} color={color} />;
  }
};

// ── Root Tab Navigator ────────────────────────────────────────────────────────
const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: (props) => tabIcon(route.name, props),
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.cardBorder,
          borderTopWidth: 1,
          paddingTop: 6,
          paddingBottom: 6,
          height: 62,
        },
        tabBarActiveTintColor: COLORS.accentGold,
        tabBarInactiveTintColor: COLORS.subtext,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
          letterSpacing: 0.3,
          marginTop: 2,
        },
        tabBarHideOnKeyboard: true,
      })}
    >
      <Tab.Screen name="Explore" component={ExploreStack} />
      <Tab.Screen name="Characters" component={CharactersStack} />
      <Tab.Screen name="Spells" component={SpellsStack} />
      <Tab.Screen name="Potions" component={PotionsStack} />
      <Tab.Screen name="Movies" component={MoviesStack} />
      <Tab.Screen name="Books" component={BooksStack} />
    </Tab.Navigator>
  );
};

export default AppNavigator;