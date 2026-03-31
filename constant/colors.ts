export const COLORS = {
  // ─── Base Theme (Dark & Spooky) ───────────────────────────
  background: '#0a0a0f',      // near black
  card: '#12101a',            // deep dark purple
  cardBorder: '#2a1f3d',      // muted purple border
  surface: '#1a1625',         // slightly lighter surface
  text: '#f0e6d3',            // parchment white
  subtext: '#8a7a6a',         // aged parchment brown
  border: '#2a1f3d',          // dark purple border
  overlay: 'rgba(0,0,0,0.6)', // dark overlay

  // ─── Accents ──────────────────────────────────────────────
  accentGold: '#c9a84c',      // Hogwarts golden accent
  accentGoldDim: '#7a6230',   // dimmed gold
  accentPurple: '#7b4fa6',    // magic purple
  accentRed: '#8b0000',       // dark red

  // ─── House Colors ─────────────────────────────────────────
  gryffindor: '#ae0001',      // deep scarlet
  slytherin: '#1a472a',       // dark green
  hufflepuff: '#ecb939',      // badger gold
  ravenclaw: '#0e1a40',       // midnight blue

  // ─── House Accent Colors (lighter, for text/badges) ───────
  gryffindorAccent: '#e8a000',  // gold trim
  slytherinAccent: '#5dbb63',   // silver-green
  hufflepuffAccent: '#60605a',  // badger grey
  ravenclawAccent: '#946b2d',   // bronze

  // ─── Spell Light Colors ───────────────────────────────────
  blue: '#4a90d9',
  red: '#d94a4a',
  green: '#4ad94a',
  purple: '#9b4ad9',
  white: '#ffffff',
  gold: '#c9a84c',
  silver: '#c0c0c0',
  orange: '#d9844a',
  pink: '#d94a90',
  yellow: '#d9d94a',

  // ─── Difficulty colors (Potions) ──────────────────────────
  beginner: '#4ad94a',
  moderate: '#d9d94a',
  advanced: '#d94a4a',
  OWL: '#9b4ad9',
  NEWT: '#d94a4a',
} as const;

export type ColorKey = keyof typeof COLORS;