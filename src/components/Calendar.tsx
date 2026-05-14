import React, { useMemo, useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay, startOfWeek, endOfWeek, addMonths, subMonths } from 'date-fns';
import { ru } from 'date-fns/locale';
import { MoodEntry } from '../types';
import { cn } from '../lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarProps {
  entries: MoodEntry[];
  onDateClick: (date: Date) => void;
  emojiMap?: Record<number, string>;
}

const MOOD_COLORS: Record<number, string> = {
  0: 'mood-entry-neutral',
  1: 'mood-entry-sad',
  2: 'mood-entry-sad',
  3: 'mood-entry-sad',
  4: 'mood-entry-neutral',
  5: 'mood-entry-happy',
  6: 'mood-entry-happy',
  7: 'mood-entry-happy',
};

const DEFAULT_EMOJIS: Record<number, string> = {
  0: '😐', 1: '😭', 2: '☹️', 3: '🙁', 4: '😐', 5: '🙂', 6: '☺️', 7: '🥳',
};

export default function Calendar({ entries, onDateClick, emojiMap }: CalendarProps) {
  const emojis = emojiMap || DEFAULT_EMOJIS;
  const now = new Date();
  const [viewDate, setViewDate] = useState(startOfMonth(now));

  const monthStart = startOfMonth(viewDate);
  const monthEnd = endOfMonth(viewDate);
  
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = useMemo(() => {
    return eachDayOfInterval({ start: gridStart, end: gridEnd });
  }, [gridStart, gridEnd]);

  const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  const getEntryForDate = (date: Date) => {
    return entries.find(e => isSameDay(new Date(e.dateId), date));
  };

  const handlePrevMonth = () => setViewDate(subMonths(viewDate, 1));
  const handleNextMonth = () => setViewDate(addMonths(viewDate, 1));

  return (
    <div className="bg-dark-card rounded-[32px] p-6 shadow-[0_0_50px_rgba(16,185,129,0.2)] border border-accent-green/20 relative overflow-hidden group">
      {/* Subtle background glow effect */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent-green/[0.08] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-green/[0.08] blur-[100px] rounded-full pointer-events-none" />
      
      <div className="flex items-center justify-between mb-8 relative z-10">
        <h3 className="text-sm font-bold capitalize text-white opacity-90 tracking-widest px-1">
          {format(viewDate, 'LLLL yyyy', { locale: ru })}
        </h3>
        <div className="flex items-center gap-1">
          <button 
            onClick={handlePrevMonth}
            className="p-2 hover:bg-white/5 rounded-full transition-all text-gray-400 hover:text-white active:scale-90"
          >
            <ChevronLeft size={16} />
          </button>
          <button 
            onClick={handleNextMonth}
            className="p-2 hover:bg-white/5 rounded-full transition-all text-gray-400 hover:text-white active:scale-90"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-6 mb-5 relative z-10">
        {weekdays.map(d => (
          <div key={d} className="text-center text-gray-500 text-[9px] font-bold uppercase tracking-[0.2em] opacity-40">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2.5 relative z-10">
        {days.map((date) => {
          const isCurrentMonth = isSameMonth(date, viewDate);
          const entry = getEntryForDate(date);
          const activeToday = isToday(date);
          
          return (
            <button
              key={date.toISOString()}
              onClick={() => onDateClick(date)}
              disabled={date > now}
              className={cn(
                "w-full aspect-square rounded-full flex flex-col items-center justify-center relative transition-all active:scale-90 group/date",
                !isCurrentMonth && "opacity-10 pointer-events-none",
                date > now ? "cursor-not-allowed opacity-[0.4]" : "cursor-pointer",
                entry ? (
                  entry.moodIndex === 0 
                    ? "bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg" 
                    : cn(
                        MOOD_COLORS[entry.moodIndex], 
                        "backdrop-blur-xl shadow-[0_8px_25px_rgba(0,0,0,0.3)] border border-white/20 scale-105 z-10 brightness-110"
                      )
                ) : "bg-white/[0.03] backdrop-blur-[2px] border border-white/[0.02] hover:bg-white/[0.08]",
                activeToday && "ring-1 ring-white/20 ring-offset-2 ring-offset-dark-bg z-20"
              )}
            >
              <span className={cn(
                "text-[9px] absolute top-1.5 left-2 font-black tracking-tighter transition-colors z-20",
                entry ? (entry.moodIndex === 0 ? "text-white/40" : "text-white/90 text-shadow-sm") : "text-white/20",
                activeToday && "text-accent-green/80"
              )}>
                {format(date, 'd')}
              </span>
              
              {entry ? (
                <div className="relative flex items-center justify-center transition-transform group-hover/date:scale-110 z-10">
                  <span className={cn(
                    "text-2xl pt-0.5",
                    entry.moodIndex === 0 ? "opacity-[0.25] grayscale brightness-125" : "drop-shadow-xl"
                  )}>
                    {entry.moodIndex === 0 ? '🫥' : emojis[entry.moodIndex]}
                  </span>
                </div>
              ) : (
                isCurrentMonth && date <= now && (
                  <span className="text-white/5 text-[8px] font-black uppercase tracking-widest mt-1 group-hover/date:text-white/20 transition-colors">???</span>
                )
              )}

              {activeToday && !entry && (
                <div className="w-1 h-1 bg-accent-green/40 rounded-full absolute bottom-1.5 blur-[0.5px]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
