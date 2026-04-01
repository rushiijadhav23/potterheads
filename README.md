# ⚡ Potterheads

A Harry Potter fan app built with **React Native + Expo** that lets you explore the entire Wizarding World - characters, spells, potions, movies, and books - with the help of [PotterDB API](https://api.potterdb.com).

## ✨ Features

- **Home Screen** - A dashboard with a rotating Wizarding World quote, quick-navigation tiles, and previews of featured characters and spells.
- **Characters** - Browse and search all characters with house filtering. Tap any card to see full details: patronus, animagus, boggart, wand, family, and more.
- **Spells** - Browse and search spells. Detail view shows incantation, effect, spell-light color, and category.
- **Potions** - Full potion encyclopedia with ingredients, effects, difficulty level, and brewing time.
- **Movies** - All 8 films with cast, crew, release date, budget, box office, and trailer link.
- **Books** - The complete book series with cover art, summary, page count, and author info.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native 0.83 + Expo SDK 55 |
| Language | TypeScript 5.9 |
| Navigation | React Navigation 7 (Bottom Tabs + Native Stack) |
| Icons | `@expo/vector-icons` (Ionicons + MaterialCommunityIcons) |
| Fonts | `expo-font` with Google Fonts |
| API | [PotterDB REST API](https://api.potterdb.com/v1) |

---

## 🔤 Typography

Two Google Fonts are used throughout the app, loaded at startup via `expo-font`:

| Role | Font | Usage |
|---|---|---|
| **Headings** | `Cinzel` (Regular, SemiBold, Bold) | Screen titles, character names, tab labels, section headers |
| **Body** | `Crimson Text` (Regular, Italic, SemiBold) | Descriptions, quotes, metadata, subtitles |

The font map is defined in `constant/fonts.ts` and exported as the `FONTS` constant:

```ts
export const FONTS = {
  heading:       "Cinzel_700Bold",
  headingMedium: "Cinzel_600SemiBold",
  headingLight:  "Cinzel_400Regular",
  body:          "CrimsonText_400Regular",
  bodyItalic:    "CrimsonText_400Regular_Italic",
  bodySemiBold:  "CrimsonText_600SemiBold",
};
```

Fonts are loaded in `App.tsx` using `useFonts()`, and the splash screen is held until fonts are ready.

---

## 🎨 Design System

### Color Palette

The theme is a **dark forest green** with **gold** accents, defined in `constant/colors.ts`.

| Token | Hex | Description |
|---|---|---|
| `background` | `#0d1a0f` | Deep forest black-green |
| `card` | `#111f13` | Dark card surface |
| `surface` | `#1e3622` | Input / elevated surface |
| `border` | `#2d4f32` | Subtle forest border |
| `text` | `#e8f5e0` | Soft leaf white |
| `textMuted` | `#7a9e7e` | Muted green-grey |
| `gold` | `#d4a843` | Enchanted gold (primary accent) |
| `goldLight` | `#f0c96a` | Bright gold highlight |

### House Colors

Each Hogwarts house has its own color pair used in badges, filters, and detail cards:

| House | Color | Light |
|---|---|---|
| Gryffindor | `#7a1c1c` | `#c0392b` |
| Slytherin | `#1a472a` | `#27ae60` |
| Hufflepuff | `#7a5c00` | `#f39c12` |
| Ravenclaw | `#0d2a5e` | `#2980b9` |

---

## 🗂️ Project Structure

```
potterheads-main/
├── App.tsx                        # Root - fonts, navigation container, status bar
├── index.ts                       # Expo entry point
├── app.json                       # Expo app config (name, icons, splash)
│
├── api/
│   └── potter.ts                  # All API functions + TypeScript interfaces
│
├── constant/
│   ├── colors.ts                  # Full color palette
│   ├── fonts.ts                   # Font name map
│   └── houses.ts                  # House data, color helpers, spell-light helpers
│
├── components/
│   ├── app-header.tsx             # Reusable header (title, back button, optional right action)
│   ├── character-card.tsx         # Character list card
│   ├── house-badge.tsx            # Colored house pill badge
│   ├── house-chips.tsx            # House filter chip row
│   ├── info-row.tsx               # Label + value row for detail screens
│   ├── potion-card.tsx            # Potion list card
│   ├── search-input.tsx           # Styled search bar
│   └── spell-card.tsx             # Spell list card
│
├── navigation/
│   ├── AppNavigator.tsx           # Bottom tab navigator + 6 stack navigators
│   └── screen/
│       ├── HomeScreen.tsx
│       ├── CharacterListScreen.tsx
│       ├── CharacterDetailScreen.tsx
│       ├── SpellsListScreen.tsx
│       ├── SpellDetailScreen.tsx
│       ├── PotionsListScreen.tsx
│       ├── PotionDetailScreen.tsx
│       ├── MoviesListScreen.tsx
│       ├── MovieDetailScreen.tsx
│       ├── BooksListScreen.tsx
│       └── BookDetailScreen.tsx
│
└── assets/                        # App icons and splash screen images
```

---

## 🌐 API

All data is fetched from the **PotterDB API** (`https://api.potterdb.com/v1`), a free, open-source Harry Potter REST API.

The `api/potter.ts` file exports typed fetch functions for every resource:

```ts
getCharacters(page, pageSize, search, house)
getCharacterById(id)
getSpells(page, pageSize, search)
getSpellById(id)
getPotions(page, pageSize, search)
getPotionById(id)
getMovies()
getMovieById(id)
getBooks()
getBookById(id)
```

Pagination is supported on characters, spells, and potions using `page[number]` and `page[size]` query params. Search and house filtering use `filter[name_cont]` and `filter[house_cont]` respectively.

---

## 🧭 Navigation

The app uses a **6-tab bottom navigation** with nested native stacks in each tab:

```
Bottom Tabs
├── Explore   → HomeScreen → CharacterDetail / SpellDetail
├── Characters → CharacterListScreen → CharacterDetailScreen
├── Spells    → SpellsListScreen → SpellDetailScreen
├── Potions   → PotionsListScreen → PotionDetailScreen
├── Movies    → MoviesListScreen → MovieDetailScreen
└── Books     → BooksListScreen → BookDetailScreen
```

The tab bar uses `Cinzel_600SemiBold` for labels, gold for the active tint, and a dark forest card background.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator / Android Emulator, or Expo Go on a physical device

### Install & Run

```bash
# Clone the repository
git clone <your-repo-url>
cd potterheads-main

# Install dependencies
npm install

# Start the development server
npm start

# Run on specific platform
npm run ios
npm run android
npm run web
```

---

## 📦 Dependencies

```json
"@expo-google-fonts/cinzel": "^0.4.2"
"@expo-google-fonts/crimson-text": "^0.4.0"
"@expo/vector-icons": "^15.1.1"
"@react-navigation/bottom-tabs": "^7.15.9"
"@react-navigation/native": "^7.2.2"
"@react-navigation/native-stack": "^7.14.10"
"expo": "~55.0.9"
"expo-font": "~55.0.4"
"expo-splash-screen": "^55.0.13"
"expo-status-bar": "~55.0.4"
"react": "19.2.0"
"react-native": "0.83.4"
"react-native-safe-area-context": "~5.6.2"
"react-native-screens": "~4.23.0"
```

---

## 🎥 Video

A demo walkthrough of the Potterheads app is available in the repository as `potterhead.mp4`.

[Watch the demo video](./potterhead.mp4)

---

## 🪄 Built With Love For The Wizarding World

> *"It does not do to dwell on dreams and forget to live."* - Albus Dumbledore