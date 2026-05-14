import { MoodEntry, UserPreferences, DEFAULT_PREFERENCES } from '../types';

const STORAGE_KEYS = {
  MOOD_ENTRIES: 'serenity_mood_entries',
  USER_PREFS: 'serenity_user_prefs',
};

export const moodRepository = {
  getEntries: (): MoodEntry[] => {
    const data = localStorage.getItem(STORAGE_KEYS.MOOD_ENTRIES);
    return data ? JSON.parse(data) : [];
  },

  saveEntry: (entry: MoodEntry) => {
    const entries = moodRepository.getEntries();
    const index = entries.findIndex((e) => e.dateId === entry.dateId);
    
    if (index >= 0) {
      entries[index] = { ...entry, updatedAt: Date.now() };
    } else {
      entries.push(entry);
    }
    
    localStorage.setItem(STORAGE_KEYS.MOOD_ENTRIES, JSON.stringify(entries));
  },

  deleteEntry: (dateId: number) => {
    const entries = moodRepository.getEntries();
    const index = entries.findIndex((e) => e.dateId === dateId);
    
    if (index >= 0) {
      // Soft delete: reset mood and details but keep the entry record for streak
      entries[index] = {
        ...entries[index],
        moodIndex: 0,
        title: '',
        note: null,
        hasJournalIntent: false,
        updatedAt: Date.now()
      };
      localStorage.setItem(STORAGE_KEYS.MOOD_ENTRIES, JSON.stringify(entries));
    }
  },

  clearJournalData: (dateId: number) => {
    const entries = moodRepository.getEntries();
    const index = entries.findIndex((e) => e.dateId === dateId);
    
    if (index >= 0) {
      entries[index] = {
        ...entries[index],
        title: '',
        note: null,
        hasJournalIntent: false,
        updatedAt: Date.now()
      };
      localStorage.setItem(STORAGE_KEYS.MOOD_ENTRIES, JSON.stringify(entries));
    }
  },
};

export const prefsRepository = {
  getPrefs: (): UserPreferences => {
    const data = localStorage.getItem(STORAGE_KEYS.USER_PREFS);
    return data ? JSON.parse(data) : DEFAULT_PREFERENCES;
  },

  savePrefs: (prefs: UserPreferences) => {
    localStorage.setItem(STORAGE_KEYS.USER_PREFS, JSON.stringify(prefs));
  },

  updateUserName: (newName: string) => {
    const prefs = prefsRepository.getPrefs();
    prefs.userName = newName;
    prefsRepository.savePrefs(prefs);
  }
};
