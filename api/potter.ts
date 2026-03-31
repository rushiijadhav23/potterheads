const BASE_URL = "https://api.potterdb.com/v1";

export interface PotterListResponse<T> {
    data: T[];
    meta: {
        pagination: {
            current: number;
            next: number | null;
            last: number;
            records: number;
        };
    };
}

export interface PotterSingleResponse<T> {
    data: T;
}

// --------------Characters--------------

export interface CharacterAttributes {
    name: string;
    slug: string;
    house: string | null;
    image: string | null;
    born: string | null;
    died: string | null;
    gender: string | null;
    species: string | null;
    blood_status: string | null;
    patronus: string | null;
    animagus: string | null;
    boggart: string | null;
    wand: string[] | null;
    jobs: string[] | null;
    titles: string[] | null;
    alias_names: string[] | null;
    family_members: string[] | null;
    nationality: string | null;
    eye_color: string | null;
    hair_color: string | null;
    height: string | null;
    weight: string | null;
    wiki: string | null;
}

export interface Character {
    id: string;
    type: "character";
    attributes: CharacterAttributes
}

// --------Spells--------

export interface SpellAttributes {
    name: string;
    slug: string;
    incantation: string | null;
    category: string | null;
    effect: string | null;
    light: string | null;
    hand: string | null;
    creator: string | null;
    image: string | null;
    wiki: string | null;
}

export interface Spell {
  id: string;
  type: "spell";
  attributes: SpellAttributes;
}

// ------Potions------

export interface PotionAttributes {
    name: string;
    slug: string;
    effect: string | null;
    side_effects: string | null;
    characteristics: string | null;
    difficulty: string | null;
    ingredients: string | null;
    inventors: string | null;
    manufacturers: string | null;
    time: string | null;
    image: string | null;
    wiki: string | null;
}

export interface Potion {
  id: string;
  type: "potion";
  attributes: PotionAttributes;
}

export interface MovieAttributes {
  title: string;
  slug: string;
  summary: string | null;
  directors: string[] | null;
  producers: string[] | null;
  screenwriters: string[] | null;
  distributors: string[] | null;
  music_composers: string[] | null;
  release_date: string | null;
  running_time: string | null;
  budget: string | null;
  box_office: string | null;
  rating: string | null;
  trailer: string | null;
  wiki: string | null;
  poster: string | null;
}

export interface Movie {
  id: string;
  type: "movie";
  attributes: MovieAttributes;
}

// ------Books------

export interface BookAttributes {
  title: string;
  slug: string;
  summary: string | null;
  author: string | null;
  release_date: string | null;
  dedication: string | null;
  pages: number | null;
  order: number | null;
  cover: string | null;
  wiki: string | null;
}

export interface Book {
  id: string;
  type: "book";
  attributes: BookAttributes;
}

// ------API Functions------

//Characters
export const getCharacters = async (
    page: number = 1,
    pageSize: number = 20,
    search: string = "",
    house: string = ""
): Promise<PotterListResponse<Character>> => {
    let url = `${BASE_URL}/characters?page[number]=${page}&page[size]=${pageSize}`;
    if(search) url += `&filter[name_cont]=${encodeURIComponent(search)}`;
    if(house) url += `&filter[house_cont]=${encodeURIComponent(house)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch characters");
    return res.json();
};

export const getCharacterById = async (id: string): Promise<PotterSingleResponse<Character>> => {
    const res = await fetch(`${BASE_URL}/characters/${id}`);
    if(!res.ok) throw new Error("Failed to fetch characters");
    return res.json()
}

// Spells
export const getSpells = async (
    page: number = 1,
    pageSize: number = 20,
    search: string = ""
): Promise<PotterListResponse<Spell>> => {
    let url = `${BASE_URL}/spells?page[number]=${page}&page[size]=${pageSize}`;
    if (search) url += `&filter[name_cont]=${encodeURIComponent(search)}`;
    const res = await fetch(url);
    if(!res.ok) throw new Error("Failed to fetch spells");
    return res.json();
}

export const getSpellById = async (id: string): Promise<PotterSingleResponse<Spell>> => {
    const res = await fetch(`${BASE_URL}/spells/${id}`);
    if(!res.ok) throw new Error("Failed to fetch spell");
    return res.json();
};

// Potions
export const getPotions = async (
    page: number = 1,
    pageSize: number = 20,
    search: string = ""
): Promise<PotterListResponse<Potion>> => {
    let url = `${BASE_URL}/potions?page[number]=${page}&page[size]=${pageSize}`;
    if(search) url += `&filter[name_cont]=${encodeURIComponent(search)}`;
    const res = await fetch(url);
    if(!res.ok) throw new Error("Failed to fetch potions");
    return res.json();
};

export const getPotionById = async (id: string): Promise<PotterSingleResponse<Potion>> => {
  const res = await fetch(`${BASE_URL}/potions/${id}`);
  if (!res.ok) throw new Error("Failed to fetch potion");
  return res.json();
};

// Movies
export const getMovies = async (): Promise<PotterListResponse<Movie>> => {
  const res = await fetch(`${BASE_URL}/movies`);
  if (!res.ok) throw new Error("Failed to fetch movies");
  return res.json();
};

export const getMovieById = async (id: string): Promise<PotterSingleResponse<Movie>> => {
  const res = await fetch(`${BASE_URL}/movies/${id}`);
  if (!res.ok) throw new Error("Failed to fetch movie");
  return res.json();
};

// Books
export const getBooks = async (): Promise<PotterListResponse<Book>> => {
  const res = await fetch(`${BASE_URL}/books`);
  if (!res.ok) throw new Error("Failed to fetch books");
  return res.json();
};

export const getBookById = async (id: string): Promise<PotterSingleResponse<Book>> => {
  const res = await fetch(`${BASE_URL}/books/${id}`);
  if (!res.ok) throw new Error("Failed to fetch book");
  return res.json();
};