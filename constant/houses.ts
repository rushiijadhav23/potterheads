import { COLORS } from './colors';

export const HOGWARTS_HOUSES = [
  'Gryffindor',
  'Slytherin',
  'Hufflepuff',
  'Ravenclaw',
] as const;

export type HogwartsHouse = typeof HOGWARTS_HOUSES[number];

export const HOUSE_DATA: Record<HogwartsHouse, {
  color: string;
  lightColor: string;
  icon: string;
  motto: string;
}> = {
  Gryffindor: {
    color: COLORS.gryffindor,
    lightColor: COLORS.gryffindorLight,
    icon: 'shield-sword',
    motto: 'Brave at heart',
  },
  Slytherin: {
    color: COLORS.slytherin,
    lightColor: COLORS.slytherinLight,
    icon: 'diamond-stone',
    motto: 'Ambitious & cunning',
  },
  Hufflepuff: {
    color: COLORS.hufflepuff,
    lightColor: COLORS.hufflepuffLight,
    icon: 'flower-tulip',
    motto: 'Just & loyal',
  },
  Ravenclaw: {
    color: COLORS.ravenclaw,
    lightColor: COLORS.ravenclawLight,
    icon: 'feather',
    motto: 'Wit & wisdom',
  },
};

export const getHouseColor = (house: string | null): string => {
  if (!house) return COLORS.border;
  const h = house.toLowerCase();
  if (h.includes('gryffindor')) return COLORS.gryffindor;
  if (h.includes('slytherin'))  return COLORS.slytherin;
  if (h.includes('hufflepuff')) return COLORS.hufflepuff;
  if (h.includes('ravenclaw'))  return COLORS.ravenclaw;
  return COLORS.border;
};

export const getHouseLightColor = (house: string | null): string => {
  if (!house) return COLORS.gold;
  const h = house.toLowerCase();
  if (h.includes('gryffindor')) return COLORS.gryffindorLight;
  if (h.includes('slytherin'))  return COLORS.slytherinLight;
  if (h.includes('hufflepuff')) return COLORS.hufflepuffLight;
  if (h.includes('ravenclaw'))  return COLORS.ravenclawLight;
  return COLORS.gold;
};

export const getHouseIcon = (house: string | null): string => {
  if (!house) return 'castle';
  const h = house.toLowerCase();
  if (h.includes('gryffindor')) return 'shield-sword';
  if (h.includes('slytherin'))  return 'diamond-stone';
  if (h.includes('hufflepuff')) return 'flower-tulip';
  if (h.includes('ravenclaw'))  return 'feather';
  return 'castle';
};

export const getLightColor = (light: string | null): string => {
  if (!light) return COLORS.textMuted;
  const l = light.toLowerCase();
  if (l.includes('blue'))                       return COLORS.blue;
  if (l.includes('red'))                        return COLORS.red;
  if (l.includes('green'))                      return COLORS.greenLight;
  if (l.includes('purple') || l.includes('violet')) return COLORS.purple;
  if (l.includes('white') || l.includes('silver'))  return COLORS.silver;
  if (l.includes('gold')  || l.includes('yellow'))  return COLORS.gold;
  if (l.includes('orange'))                     return COLORS.orange;
  if (l.includes('pink'))                       return COLORS.pink;
  return COLORS.gold;
};