import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { COLORS } from "../constant/colors";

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
import { FONTS } from "../constant/fonts";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const SO = {
  headerShown: false,
  contentStyle: { backgroundColor: COLORS.background },
};

const ExploreStack = () => (
  <Stack.Navigator screenOptions={SO}>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="CharacterDetail" component={CharacterDetailScreen} />
    <Stack.Screen name="SpellDetail" component={SpellDetailScreen} />
  </Stack.Navigator>
);

const CharactersStack = () => (
  <Stack.Navigator screenOptions={SO}>
    <Stack.Screen name="CharacterList" component={CharacterListScreen} />
    <Stack.Screen name="CharacterDetail" component={CharacterDetailScreen} />
  </Stack.Navigator>
);

const SpellsStack = () => (
  <Stack.Navigator screenOptions={SO}>
    <Stack.Screen name="SpellsList" component={SpellsListScreen} />
    <Stack.Screen name="SpellDetail" component={SpellDetailScreen} />
  </Stack.Navigator>
);

const PotionsStack = () => (
  <Stack.Navigator screenOptions={SO}>
    <Stack.Screen name="PotionsList" component={PotionsListScreen} />
    <Stack.Screen name="PotionDetail" component={PotionDetailScreen} />
  </Stack.Navigator>
);

const MoviesStack = () => (
  <Stack.Navigator screenOptions={SO}>
    <Stack.Screen name="MoviesList" component={MoviesListScreen} />
    <Stack.Screen name="MovieDetail" component={MovieDetailScreen} />
  </Stack.Navigator>
);

const BooksStack = () => (
  <Stack.Navigator screenOptions={SO}>
    <Stack.Screen name="BooksList" component={BooksListScreen} />
    <Stack.Screen name="BookDetail" component={BookDetailScreen} />
  </Stack.Navigator>
);

const AppNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarStyle: {
        backgroundColor: COLORS.card,
        borderTopColor: COLORS.border,
        borderTopWidth: 1,
        height: 60,
        paddingBottom: 8,
        paddingTop: 6,
      },
      tabBarActiveTintColor: COLORS.gold,
      tabBarInactiveTintColor: COLORS.textMuted,
      tabBarLabelStyle: {
        fontSize: 10,
        fontFamily: FONTS.headingMedium,
        letterSpacing: 0.2,
        paddingBottom: 4,
      },
      tabBarHideOnKeyboard: true,
      tabBarIcon: ({ focused, color, size }) => {
        const s = focused ? size : size - 1;
        switch (route.name) {
          case "Explore":
            return (
              <Ionicons
                name={focused ? "compass" : "compass-outline"}
                size={s}
                color={color}
              />
            );
          case "Characters":
            return (
              <Ionicons
                name={focused ? "people" : "people-outline"}
                size={s}
                color={color}
              />
            );
          case "Spells":
            return (
              <MaterialCommunityIcons name="auto-fix" size={s} color={color} />
            );
          case "Potions":
            return (
              <MaterialCommunityIcons
                name={focused ? "bottle-tonic" : "bottle-tonic-outline"}
                size={s}
                color={color}
              />
            );
          case "Movies":
            return (
              <Ionicons
                name={focused ? "film" : "film-outline"}
                size={s}
                color={color}
              />
            );
          case "Books":
            return (
              <Ionicons
                name={focused ? "book" : "book-outline"}
                size={s}
                color={color}
              />
            );
          default:
            return (
              <Ionicons name="help-circle-outline" size={s} color={color} />
            );
        }
      },
    })}
  >
    <Tab.Screen name="Explore" component={ExploreStack}/>
    <Tab.Screen name="Characters" component={CharactersStack} />
    <Tab.Screen name="Spells" component={SpellsStack} />
    <Tab.Screen name="Potions" component={PotionsStack} />
    <Tab.Screen name="Movies" component={MoviesStack} />
    <Tab.Screen name="Books" component={BooksStack} />
  </Tab.Navigator>
);

export default AppNavigator;
