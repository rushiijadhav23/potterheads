export const COLORS = {
  // ─── Base Theme ───────────────────────────────────────────
  background:   '#0d1a0f',   // deep forest black-green
  card:         '#111f13',   // dark forest card
  cardElevated: '#172b1a',   // slightly lifted card
  surface:      '#1e3622',   // surface / input bg
  border:       '#2d4f32',   // forest border
  borderLight:  '#3d6b43',   // lighter border for accents

  // ─── Text ─────────────────────────────────────────────────
  text:         '#e8f5e0',   // soft leaf white
  textMuted:    '#7a9e7e',   // muted forest green-grey
  textDim:      '#4a6b4e',   // very dim, hints only

  // ─── Accents ──────────────────────────────────────────────
  gold:         '#d4a843',   // enchanted gold
  goldDim:      '#8a6c2a',   // dimmed gold
  goldLight:    '#f0c96a',   // bright gold highlight
  green:        '#3a7d44',   // forest green accent
  greenLight:   '#52b069',   // bright green
  greenGlow:    '#1a4d2e',   // deep glow green

  // ─── House Colors ─────────────────────────────────────────
  gryffindor:       '#7a1c1c',   // deep scarlet
  gryffindorLight:  '#c0392b',   // bright red
  slytherin:        '#1a472a',   // deep green
  slytherinLight:   '#27ae60',   // bright green
  hufflepuff:       '#7a5c00',   // deep gold
  hufflepuffLight:  '#f39c12',   // bright yellow-gold
  ravenclaw:        '#0d2a5e',   // deep navy
  ravenclawLight:   '#2980b9',   // bright blue

  // ─── Spell Light Colors ───────────────────────────────────
  blue:    '#3498db',
  red:     '#e74c3c',
  purple:  '#9b59b6',
  white:   '#ecf0f1',
  silver:  '#bdc3c7',
  orange:  '#e67e22',
  pink:    '#e91e8c',
  yellow:  '#f1c40f',

  // ─── Difficulty ───────────────────────────────────────────
  beginner:  '#27ae60',
  moderate:  '#f39c12',
  advanced:  '#e74c3c',
  OWL:       '#9b59b6',
  NEWT:      '#c0392b',
} as const;

export type ColorKey = keyof typeof COLORS;