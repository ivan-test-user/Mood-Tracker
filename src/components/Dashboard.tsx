import React from 'react';
import { Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { getGreeting, calculateRatingsCount, getRussianRatingForm, startOfDayMillis } from '../lib/logic';
import { MoodEntry, UserPreferences } from '../types';
import Calendar from './Calendar';
import ScrollingNumber from './ScrollingNumber';

import ScreenHeader from './ScreenHeader';
import { PRIMARY_BUTTON_STYLE } from '../constants';

interface DashboardProps {
  entries: MoodEntry[];
  prefs: UserPreferences;
  onDateClick: (date: Date) => void;
}

export default function Dashboard({ entries, prefs, onDateClick }: DashboardProps) {
  const ratingsCount = calculateRatingsCount(entries);
  
  const todayId = startOfDayMillis(Date.now());
  const todayEntry = entries.find(e => e.dateId === todayId);
  const isTodayRecorded = todayEntry && todayEntry.moodIndex > 0;
  
  const getButtonText = () => {
    if (!prefs.isJournalEnabled) return 'Обновить оценку';
    return isTodayRecorded ? 'Заметка' : 'Записать день';
  };
  
  const buttonText = getButtonText();

  return (
    <div className="flex flex-col space-y-4 pb-40">
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <ScreenHeader title={getGreeting(prefs.userName)}>
          {ratingsCount >= 1 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 flex items-center gap-2 px-1 w-fit"
            >
              <Flame size={16} fill="currentColor" className="text-accent-green/60" />
              <div className="flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-[11px] text-white/40">
                <ScrollingNumber value={ratingsCount} className="text-accent-green/70" />
                <span className="translate-y-[0.5px]">{getRussianRatingForm(ratingsCount)}</span>
              </div>
            </motion.div>
          )}
        </ScreenHeader>
      </div>

      <section className="animate-in fade-in slide-in-from-bottom-6 duration-1000 fill-mode-both">
        <Calendar 
          entries={entries} 
          onDateClick={onDateClick} 
          emojiMap={prefs.customEmojiMap}
        />
      </section>

    </div>
  );
}
