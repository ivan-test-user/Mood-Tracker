export type MoodIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface MoodEntry {
  dateId: number; // Midnight timestamp in ms
  moodIndex: MoodIndex;
  title: string;
  note: string | null;
  createdAt: number;
  updatedAt: number;
  hasJournalIntent?: boolean;
}

export interface UserPreferences {
  userName: string;
  isOnboarded: boolean;
  notificationEnabled: boolean;
  notificationTime: string; // "HH:MM"
  selectedEmojiPack: 'classic' | 'cats' | 'pandas' | 'ghosts' | 'pixels' | 'custom';
  customEmojiMap?: Record<number, string>; // position 1-7 -> emoji string
  isJournalEnabled: boolean;
}

export const DEFAULT_EMOJIS: Record<number, string> = {
  0: '🫥', 1: '🥳', 2: '🤩', 3: '🥰', 4: '😁', 5: '🙂', 6: '😉', 7: '😍',
};

export const DEFAULT_PREFERENCES: UserPreferences = {
  userName: '',
  isOnboarded: false,
  notificationEnabled: true,
  notificationTime: '20:00',
  selectedEmojiPack: 'classic',
  customEmojiMap: DEFAULT_EMOJIS,
  isJournalEnabled: true,
};
