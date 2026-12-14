export type ThemeId = 'colors' | 'animals';
export type GameMode = 'learn' | 'quiz';

export interface GameItem {
  id: string;
  spokenName: string;
  bgColor: string;
  borderColor?: string;
}

export const COLOR_ITEMS: GameItem[] = [
  { id: 'feher', spokenName: 'Fehér', bgColor: '#FFFFFF', borderColor: '#CBD5E1' },
  { id: 'piros', spokenName: 'Piros', bgColor: '#EF3E36', borderColor: '#D62820' },
  { id: 'zold', spokenName: 'Zöld', bgColor: '#26B357', borderColor: '#1D9446' },
  { id: 'fekete', spokenName: 'Fekete', bgColor: '#1F242D', borderColor: '#0F1218' },
  { id: 'kek', spokenName: 'Kék', bgColor: '#1D8CF8', borderColor: '#0F72D6' },
  { id: 'sarga', spokenName: 'Sárga', bgColor: '#FFD426', borderColor: '#E5B800' },
  { id: 'szurke', spokenName: 'Szürke', bgColor: '#8D99AE', borderColor: '#6F7C91' },
  { id: 'narancssarga', spokenName: 'Narancssárga', bgColor: '#FF7A1A', borderColor: '#E06000' },
  { id: 'lila', spokenName: 'Lila', bgColor: '#8B46E5', borderColor: '#702CC9' },
  { id: 'rozsaszin', spokenName: 'Rózsaszín', bgColor: '#FF69B4', borderColor: '#E64998' },
];

export const ANIMAL_ITEMS: GameItem[] = [
  { id: 'cica', spokenName: 'Cica', bgColor: '#FFF4E6', borderColor: '#FAD7B0' },
  { id: 'kutya', spokenName: 'Kutya', bgColor: '#EEF7FF', borderColor: '#C5E1FA' },
  { id: 'lo', spokenName: 'Ló', bgColor: '#FBF3E4', borderColor: '#EAD5B3' },
  { id: 'boci', spokenName: 'Boci', bgColor: '#EDFBF2', borderColor: '#BEEBD0' },
  { id: 'kacsa', spokenName: 'Kacsa', bgColor: '#E6F7FF', borderColor: '#B5E2FA' },
  { id: 'tyuk', spokenName: 'Tyúk', bgColor: '#FFF7DF', borderColor: '#F6DF9D' },
  { id: 'kakas', spokenName: 'Kakas', bgColor: '#FFF0EC', borderColor: '#FAD0C4' },
  { id: 'diszno', spokenName: 'Disznó', bgColor: '#FFF0F6', borderColor: '#FBCFE4' },
  { id: 'nyuszi', spokenName: 'Nyuszi', bgColor: '#F4F1FF', borderColor: '#DDD4FC' },
  { id: 'liba', spokenName: 'Liba', bgColor: '#EFF9EC', borderColor: '#C9E9C0' },
];

export const PRAISE_PHRASES = [
  'Jó!',
  'Ügyes vagy!',
  'Ezaz!',
  'Szuper!',
  'Helyes!',
];
