import React, { useState, useEffect } from 'react';
import { MoodEntry, UserPreferences, MoodIndex, DEFAULT_EMOJIS } from './types';
import { moodRepository, prefsRepository } from './lib/storage';
import { cn } from './lib/utils';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import SettingsScreen from './components/SettingsScreen';
import JournalScreen from './components/JournalScreen';
import MoodPickerModal from './components/MoodPickerModal';
import DetailPromptModal from './components/DetailPromptModal';
import NoteModal from './components/NoteModal';
import EmojiEditorModal from './components/EmojiEditorModal';
import EditNameModal from './components/EditNameModal';
import TimePickerModal from './components/TimePickerModal';
import BottomSheet from './components/BottomSheet';
import { startOfDayMillis, shouldShowDetailPrompt } from './lib/logic';
import { notificationService } from './services/notificationService';
import { PRIMARY_BUTTON_STYLE } from './constants';
import { AnimatePresence, motion } from 'motion/react';
import { Ghost, Home, Settings, BookText } from 'lucide-react';

export default function App() {
  const [prefs, setPrefs] = useState<UserPreferences | null>(null);
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [activeTab, setActiveTab] = useState<'main' | 'journal' | 'settings'>('main');
  const [isInitializing, setIsInitializing] = useState(true);

  // Modal states
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isMoodPickerOpen, setIsMoodPickerOpen] = useState(false);
  const [isDetailPromptOpen, setIsDetailPromptOpen] = useState(false);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [isEmojiEditorOpen, setIsEmojiEditorOpen] = useState(false);
  const [isEditNameModalOpen, setIsEditNameModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isJournalDeleteConfirmOpen, setIsJournalDeleteConfirmOpen] = useState(false);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);
  
  // Transient state for current edit
  const [currentEntry, setCurrentEntry] = useState<MoodEntry | null>(null);

  const isTodayRecorded = entries.some(e => e.dateId === startOfDayMillis(Date.now()) && e.moodIndex > 0);
  
  const isAnyModalOpen = isMoodPickerOpen || isDetailPromptOpen || isNoteModalOpen || isEmojiEditorOpen || isEditNameModalOpen || isDeleteConfirmOpen || isJournalDeleteConfirmOpen || isTimePickerOpen;

  const getActionButtonText = () => {
    if (!prefs?.isJournalEnabled) return 'Обновить оценку';
    return isTodayRecorded ? 'Заметка' : 'Записать день';
  };

  const hasJournalEntries = entries.some(e => (e.title && !['Без названия', ''].includes(e.title)) || (e.note && e.note.trim().length > 0) || e.hasJournalIntent);

  // Load initial data
  useEffect(() => {
    const init = async () => {
      // Load from repositories
      const storedPrefs = prefsRepository.getPrefs();
      const storedEntries = moodRepository.getEntries();
      
      setPrefs(storedPrefs);
      setEntries(storedEntries);

      // Debug onboarding route
      if (window.location.hash === '#onboarding') {
        const reset = { ...storedPrefs, isOnboarded: false };
        setPrefs(reset);
        window.location.hash = '';
      }

      // Small delay for smooth splash transition
      setTimeout(() => setIsInitializing(false), 1000);
    };

    init();
  }, []);

  // Notification monitoring
  useEffect(() => {
    if (!prefs) return;
    
    const syncNotifications = async () => {
      if (prefs.notificationEnabled) {
        const granted = await notificationService.requestPermissions();
        if (granted) {
          await notificationService.scheduleDailyReminder(prefs.notificationTime);
        }
      } else {
        await notificationService.cancelAll();
      }
    };

    syncNotifications();
  }, [prefs?.notificationEnabled, prefs?.notificationTime]);

  const handleOnboardingComplete = (name: string) => {
    const newPrefs: UserPreferences = {
      userName: name,
      isOnboarded: true,
      notificationEnabled: true,
      notificationTime: '20:00',
      selectedEmojiPack: 'classic',
      customEmojiMap: DEFAULT_EMOJIS,
      isJournalEnabled: true
    };
    setPrefs(newPrefs);
    prefsRepository.savePrefs(newPrefs);
  };

  const handleUpdateName = (newName: string) => {
    if (prefs) {
      const updated = { ...prefs, userName: newName };
      setPrefs(updated);
      prefsRepository.savePrefs(updated);
      setIsEditNameModalOpen(false);
    }
  };

  const handleRecordDay = (date: Date = new Date()) => {
    const entryId = startOfDayMillis(date.getTime());
    const existing = entries.find(e => e.dateId === entryId) || null;
    
    setSelectedDate(date);
    setCurrentEntry(existing);
    
    setIsMoodPickerOpen(true);
  };

  const handleSaveMood = (moodIndex: MoodIndex) => {
    const dId = startOfDayMillis(selectedDate.getTime());
    const newEntry: MoodEntry = {
      dateId: dId,
      moodIndex,
      title: currentEntry?.title || '',
      note: currentEntry?.note || null,
      createdAt: currentEntry?.createdAt || Date.now(),
      updatedAt: Date.now(),
    };

    moodRepository.saveEntry(newEntry);
    setEntries(moodRepository.getEntries());
    setIsMoodPickerOpen(false);

    // If journal is enabled OR (today/late and should prompt), auto-show prompt
    const isToday = dId === startOfDayMillis(Date.now());
    if (prefs?.isJournalEnabled) {
      // If journal is ON, always show prompt after recording mood
      setCurrentEntry(newEntry);
      setIsDetailPromptOpen(true);
    } else {
      // If journal is OFF, NEVER show detail prompt
      setIsMoodPickerOpen(false);
    }
  };

  const handleSaveMoodAndOpenNotes = (moodIndex: MoodIndex) => {
    const dId = startOfDayMillis(selectedDate.getTime());
    const isEditMode = currentEntry && currentEntry.moodIndex > 0;
    
    const newEntry: MoodEntry = {
      dateId: dId,
      moodIndex,
      title: currentEntry?.title || '',
      note: currentEntry?.note || null,
      createdAt: currentEntry?.createdAt || Date.now(),
      updatedAt: Date.now(),
    };

    moodRepository.saveEntry(newEntry);
    setEntries(moodRepository.getEntries());
    setCurrentEntry(newEntry);
    setIsMoodPickerOpen(false);

    if (prefs?.isJournalEnabled) {
      setIsNoteModalOpen(true);
    }
    // If journal is OFF, we don't open NoteModal. 
    // The picker is already closed by setIsMoodPickerOpen(false) above.
  };

  const handleDeleteEntry = () => {
    if (currentEntry) {
      const hasNote = currentEntry.note && currentEntry.note.trim().length > 0;
      const hasCustomTitle = currentEntry.title && 
                            currentEntry.title.trim().length > 0 && 
                            currentEntry.title !== 'Без названия' && 
                            currentEntry.title !== 'Хороший день' &&
                            currentEntry.title !== 'Заметка';
      
      const hasJournalEntry = hasNote || hasCustomTitle;
      
      if (hasJournalEntry) {
        setIsMoodPickerOpen(false);
        // Small delay to ensure the bottom sheet transition starts before showing the dialog
        setTimeout(() => {
          setIsDeleteConfirmOpen(true);
        }, 100);
      } else {
        performSoftDelete();
      }
    }
  };

  const performSoftDelete = () => {
    if (currentEntry) {
      moodRepository.deleteEntry(currentEntry.dateId);
      setEntries(moodRepository.getEntries());
      setIsMoodPickerOpen(false);
      setIsDeleteConfirmOpen(false);
    }
  };

  const handleJournalDelete = (dateId: number) => {
    const entry = entries.find(e => e.dateId === dateId);
    if (entry) {
      setCurrentEntry(entry);
      setIsJournalDeleteConfirmOpen(true);
    }
  };

  const performJournalDelete = () => {
    if (currentEntry) {
      moodRepository.clearJournalData(currentEntry.dateId);
      setEntries(moodRepository.getEntries());
      setIsJournalDeleteConfirmOpen(false);
    }
  };

  const handleSaveEmojiPack = (customMap: Record<number, string>) => {
    if (prefs) {
      const updated: UserPreferences = {
        ...prefs,
        selectedEmojiPack: 'custom',
        customEmojiMap: customMap
      };
      setPrefs(updated);
      prefsRepository.savePrefs(updated);
      setIsEmojiEditorOpen(false);
    }
  };

  const handleSaveDetails = (title: string, note: string) => {
    if (currentEntry) {
      const updated: MoodEntry = {
        ...currentEntry,
        title,
        note,
        updatedAt: Date.now(),
        hasJournalIntent: true,
      };
      moodRepository.saveEntry(updated);
      setEntries(moodRepository.getEntries());
      setIsNoteModalOpen(false);
    }
  };

  if (isInitializing) {
    return (
      <div className="fixed inset-0 bg-[#0d141d] flex flex-col items-center justify-center z-[100]">
        <div className="flex flex-col items-center">
          {/* Circular Container with Glow from the layout */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative w-72 h-72 flex items-center justify-center rounded-full border-2 border-accent-green/30 bg-[#16202a] shadow-[0_0_60px_rgba(16,185,129,0.15)] mb-12"
          >
            {/* Inner Gradient Circle */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-b from-[#1c263d] to-[#0d141d] z-0" />
            
            {/* The 3D-styled Ghost and Emojis */}
            <div className="relative z-10 flex flex-col items-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                {/* 3D Ghost Body with Light Emission */}
                <div className="w-36 h-36 bg-white rounded-t-full rounded-b-[45%] shadow-[inset_0_-10px_20px_rgba(0,0,0,0.1),0_20px_40px_rgba(255,255,255,0.1)] relative overflow-hidden">
                  <div className="absolute top-[42%] left-[28%] w-3 h-3 bg-[#0d141d] rounded-full shadow-inner" />
                  <div className="absolute top-[42%] right-[28%] w-3 h-3 bg-[#0d141d] rounded-full shadow-inner" />
                  <div className="absolute top-[58%] left-1/2 -translate-x-1/2 w-5 h-2.5 border-b-2 border-[#0d141d]/80 rounded-full" />
                </div>
                
                {/* Sitting "Feet" shadow */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4/5 h-4 bg-black/10 blur-sm rounded-full" />
              </motion.div>

              {/* Floating Emojis at the base */}
              <div className="absolute -bottom-6 flex items-center gap-1">
                <motion.div
                  animate={{ scale: [1, 1.15, 1], rotate: [-6, 6, -6] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-4xl drop-shadow-xl"
                >
                  😍
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1], y: [0, -4, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.2 }}
                  className="text-4xl drop-shadow-xl relative z-20"
                >
                  😁
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.15, 1], rotate: [6, -6, 6] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 0.4 }}
                  className="text-4xl drop-shadow-xl"
                >
                  🥳
                </motion.div>
              </div>
            </div>

            {/* Glowing neon stroke */}
            <motion.div 
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 rounded-full border border-accent-green/40 blur-[1px]"
            />
          </motion.div>

          {/* Typography exactly as in layout */}
          <h2 className="text-[#dce3f0] text-xl font-bold tracking-[0.02em] mb-6 font-sans">
            Загружаю
          </h2>

          {/* Progress Indicators (3 dots) */}
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ 
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.3, 1]
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity, 
                  delay: i * 0.3 
                }}
                className="w-2 h-2 rounded-full bg-accent-green shadow-[0_0_8px_rgba(16,185,129,0.5)]"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {!prefs?.isOnboarded ? (
        <motion.div
          key="onboarding-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="min-h-screen bg-dark-bg"
        >
          <Onboarding onComplete={handleOnboardingComplete} />
        </motion.div>
      ) : (
        <motion.div
          key="app-shell"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen bg-dark-bg relative flex flex-col font-sans"
        >
          <main className="relative z-10 flex-1 flex flex-col p-6 pb-0">
            <AnimatePresence mode="wait">
          {activeTab === 'main' && (
            <motion.div
              key="dash"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 flex flex-col"
            >
              <Dashboard 
                entries={entries} 
                prefs={prefs} 
                onDateClick={(date) => handleRecordDay(date)}
              />
            </motion.div>
          )}

          {activeTab === 'journal' && (
            <motion.div
              key="journal"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <JournalScreen 
                entries={entries}
                emojiMap={prefs.customEmojiMap || DEFAULT_EMOJIS}
                onEntryClick={(entry) => {
                  const date = new Date(entry.dateId);
                  setSelectedDate(date);
                  setCurrentEntry(entry);
                  setIsNoteModalOpen(true);
                }}
                onDeleteEntry={handleJournalDelete}
              />
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <SettingsScreen 
                prefs={prefs} 
                onUpdatePrefs={(p) => {
                  setPrefs(p);
                  prefsRepository.savePrefs(p);
                }}
                onOpenEmojiEditor={() => setIsEmojiEditorOpen(true)}
                onEditName={() => setIsEditNameModalOpen(true)}
                onOpenTimePicker={() => setIsTimePickerOpen(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Fixed Action Button outside tab animations for stability */}
      <AnimatePresence>
        {activeTab !== 'settings' && !(activeTab === 'journal' && hasJournalEntries) && !isAnyModalOpen && (
          <motion.div 
            key="main-action-button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ 
              duration: 0.2, 
              delay: 0.3 // Delay appearance until modal animations are mostly finished
            }}
            className="fixed bottom-[96px] left-6 right-6 z-[100]"
          >
            <button 
              onClick={activeTab === 'journal' ? () => setActiveTab('main') : () => handleRecordDay()}
              className={PRIMARY_BUTTON_STYLE}
            >
              {activeTab === 'journal' ? 'На главную' : getActionButtonText()}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-dark-card/95 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-4 z-40 pb-safe">
        <button
          onClick={() => setActiveTab('main')}
          className={cn(
            "flex flex-col items-center justify-center gap-1.5 transition-all duration-300 relative px-6 py-2 rounded-full",
            activeTab === 'main' ? "text-accent-green" : "text-gray-500 hover:text-gray-300"
          )}
        >
          {activeTab === 'main' && (
            <motion.div 
              layoutId="nav-bg"
              className="absolute inset-0 bg-accent-green/10 rounded-full"
              transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
            />
          )}
          <Home size={22} strokeWidth={activeTab === 'main' ? 2.5 : 2} />
          <span className="text-[10px] font-bold tracking-tight">Главная</span>
        </button>

        {prefs.isJournalEnabled && (
          <button
            onClick={() => setActiveTab('journal')}
            className={cn(
              "flex flex-col items-center justify-center gap-1.5 transition-all duration-300 relative px-6 py-2 rounded-full",
              activeTab === 'journal' ? "text-accent-green" : "text-gray-500 hover:text-gray-300"
            )}
          >
            {activeTab === 'journal' && (
              <motion.div 
                layoutId="nav-bg"
                className="absolute inset-0 bg-accent-green/10 rounded-full"
                transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
              />
            )}
            <BookText size={22} strokeWidth={activeTab === 'journal' ? 2.5 : 2} />
            <span className="text-[10px] font-bold tracking-tight">Журнал</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('settings')}
          className={cn(
            "flex flex-col items-center justify-center gap-1.5 transition-all duration-300 relative px-6 py-2 rounded-full",
            activeTab === 'settings' ? "text-accent-green" : "text-gray-500 hover:text-gray-300"
          )}
        >
          {activeTab === 'settings' && (
            <motion.div 
              layoutId="nav-bg"
              className="absolute inset-0 bg-accent-green/10 rounded-full"
              transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
            />
          )}
          <Settings size={22} strokeWidth={activeTab === 'settings' ? 2.5 : 2} />
          <span className="text-[10px] font-bold tracking-tight">Настройки</span>
        </button>
      </nav>

      {/* Modals Container */}
      <MoodPickerModal 
        isOpen={isMoodPickerOpen}
        onClose={() => setIsMoodPickerOpen(false)}
        onSave={handleSaveMood}
        onNoteClick={handleSaveMoodAndOpenNotes}
        onDelete={handleDeleteEntry}
        existingEntry={currentEntry}
        date={selectedDate}
        emojiMap={prefs.customEmojiMap}
        isJournalEnabled={prefs.isJournalEnabled}
      />

      {prefs.isJournalEnabled && (
        <DetailPromptModal 
          isOpen={isDetailPromptOpen}
          onYes={() => {
            setIsDetailPromptOpen(false);
            setIsNoteModalOpen(true);
          }}
          onNo={() => setIsDetailPromptOpen(false)}
        />
      )}

      {prefs.isJournalEnabled && (
        <NoteModal 
          isOpen={isNoteModalOpen}
          onClose={() => setIsNoteModalOpen(false)}
          onSave={handleSaveDetails}
          existingEntry={currentEntry}
        />
      )}

      <EmojiEditorModal
        isOpen={isEmojiEditorOpen}
        onClose={() => setIsEmojiEditorOpen(false)}
        onSave={handleSaveEmojiPack}
        initialMap={prefs.customEmojiMap || DEFAULT_EMOJIS}
      />

      <EditNameModal
        isOpen={isEditNameModalOpen}
        onClose={() => setIsEditNameModalOpen(false)}
        onSave={handleUpdateName}
        currentName={prefs.userName}
      />

      {/* Delete Confirmation Dialog */}
      <AnimatePresence>
        {isDeleteConfirmOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-[280px] bg-[#0d141d]/90 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 shadow-2xl z-10"
            >
              <h3 className="text-xl font-bold text-white mb-3 text-center">Удалить оценку дня?</h3>
              <p className="text-gray-400 text-center text-sm mb-8 leading-relaxed">
                При удалении оценки дня также будет удалена запись из журнала
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={performSoftDelete}
                  className="w-full bg-red-500 py-2.5 rounded-[24px] font-bold text-white shadow-lg active:scale-95 transition-transform"
                >
                  Удалить
                </button>
                <button
                  onClick={() => setIsDeleteConfirmOpen(false)}
                  className="w-full bg-white/5 py-2.5 rounded-[24px] font-bold text-gray-400 active:scale-95 transition-transform"
                >
                  Назад
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Journal Delete Confirmation Dialog */}
      <AnimatePresence>
        {isJournalDeleteConfirmOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-[280px] bg-[#0d141d]/90 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 shadow-2xl z-10"
            >
              <h3 className="text-xl font-bold text-white mb-3 text-center">Удалить запись?</h3>
              <p className="text-gray-400 text-center text-sm mb-8 leading-relaxed">
                Сама оценка дня сохранится, но текст и заголовок будут удалены навсегда.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={performJournalDelete}
                  className="w-full bg-red-500 py-2.5 rounded-[24px] font-bold text-white shadow-lg active:scale-95 transition-transform"
                >
                  Удалить
                </button>
                <button
                  onClick={() => setIsJournalDeleteConfirmOpen(false)}
                  className="w-full bg-white/5 py-2.5 rounded-[24px] font-bold text-gray-400 active:scale-95 transition-transform"
                >
                  Назад
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {prefs && (
        <TimePickerModal
          isOpen={isTimePickerOpen}
          onClose={() => setIsTimePickerOpen(false)}
          initialTime={prefs.notificationTime}
          onSave={(newTime) => {
            if (prefs) {
              const updated = { ...prefs, notificationTime: newTime };
              setPrefs(updated);
              prefsRepository.savePrefs(updated);
            }
          }}
        />
      )}
    </motion.div>
  )}
</AnimatePresence>
  );
}


