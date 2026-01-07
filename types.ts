// Maps to the SQL Structure request
export interface WordEntry {
  id: number;
  akha: string;
  pronunciation: string;
  thai: string;
  english: string;
  category: string;
  tags: string; // Comma separated tags
  ex_akha: string;
  ex_thai: string;
  ex_english: string;
}

export type ThemeName = 
  | 'Akha Traditional' | 'Nature Green' | 'Sky Blue' | 'Earth Brown' 
  | 'Dark Night' | 'Clean White' | 'Warm Sand' | 'Deep Ocean' 
  | 'Forest' | 'Berry' | 'Slate' | 'Zinc' | 'Neutral' | 'Red' 
  | 'Orange' | 'Amber' | 'Lime' | 'Emerald' | 'Teal' | 'Cyan';

export interface ThemeColors {
  name: ThemeName;
  bgMain: string;
  bgCard: string;
  textMain: string;
  textSub: string;
  primary: string; // Buttons, highlights
  accent: string; // Secondary highlights
  border: string;
}

export interface AppSettings {
  theme: ThemeName;
  fontFamily: string;
  fontSizeScale: number; // 1 = normal, 1.2 = large
  language: 'th' | 'en';
  showWordOfTheDay: boolean;
}

export const PHONETICS_LIST = [
  'b', 'c', 'd', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 's', 't', 'y', 'z', 
  'by', 'dz', 'gh', 'kh', 'my', 'ng', 'ny', 'py', 'sh', 'ts', 
  'a', 'ae', 'ai', 'am', 'an', 'ao', 'aw', 'e', 'eu', 'i', 'o', 'oe', 'oi', 'u', 'ui', 'm'
];

export const CATEGORIES_LIST = [
  'General', 'Nature', 'Family', 'Religion', 'Tools', 'Animals', 'Food', 'Body', 'Verbs', 'Adjectives', 'Time'
];