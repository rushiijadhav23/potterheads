import { COLORS } from './colors';

export const HOGWARTS_HOUSES = [
  'Gryffindor',
  'Slytherin',
  'Hufflepuff',
  'Ravenclaw',
] as const;

export type HogwartsHouse = typeof HOGWARTS_HOUSES[number];

export const HOUSE_ICONS: Record<HogwartsHouse, string> = {
  Gryffindor: '🦁',
  Slytherin: '🐍',
  Hufflepuff: '🦡',
  Ravenclaw: '🦅',
};

export const HOUSE_MOTTO: Record<HogwartsHouse, string> = {
  Gryffindor: 'Daring, Nerve & Chivalry',
  Slytherin: 'Ambition, Cunning & Leadership',
  Hufflepuff: 'Patience, Loyalty & Hard Work',
  Ravenclaw: 'Wit, Wisdom & Learning',
};

export const getHouseColor = (house: string | null): string => {
  if (!house) return COLORS.cardBorder;
  const normalized = house.toLowerCase();
  if (normalized.includes('gryffindor')) return COLORS.gryffindor;
  if (normalized.includes('slytherin')) return COLORS.slytherin;
  if (normalized.includes('hufflepuff')) return COLORS.hufflepuff;
  if (normalized.includes('ravenclaw')) return COLORS.ravenclaw;
  return COLORS.cardBorder;
};

export const getHouseAccent = (house: string | null): string => {
  if (!house) return COLORS.accentGold;
  const normalized = house.toLowerCase();
  if (normalized.includes('gryffindor')) return COLORS.gryffindorAccent;
  if (normalized.includes('slytherin')) return COLORS.slytherinAccent;
  if (normalized.includes('hufflepuff')) return COLORS.hufflepuffAccent;
  if (normalized.includes('ravenclaw')) return COLORS.ravenclawAccent;
  return COLORS.accentGold;
};

export const getLightColor = (light: string | null): string => {
  if (!light) return COLORS.subtext;
  const normalized = light.toLowerCase();
  if (normalized.includes('blue')) return COLORS.blue;
  if (normalized.includes('red')) return COLORS.red;
  if (normalized.includes('green')) return COLORS.green;
  if (normalized.includes('purple')) return COLORS.purple;
  if (normalized.includes('white') || normalized.includes('silver')) return COLORS.silver;
  if (normalized.includes('gold') || normalized.includes('yellow')) return COLORS.gold;
  if (normalized.includes('orange')) return COLORS.orange;
  if (normalized.includes('pink')) return COLORS.pink;
  return COLORS.accentGold;
};