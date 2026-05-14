import React from 'react';
import { MoodEntry } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { PRIMARY_BUTTON_STYLE, SECONDARY_BUTTON_STYLE } from '../constants';
import ScreenHeader from './ScreenHeader';
import { Leaf, Trash2, Sparkles, BrainCircuit } from 'lucide-react';
import { pluralizeRecords } from '../lib/logic';

interface JournalScreenProps {
  entries: MoodEntry[];
  emojiMap: Record<number, string>;
  onEntryClick: (entry: MoodEntry) => void;
  onDeleteEntry: (dateId: number) => void;
}

export default function JournalScreen({ entries, emojiMap, onEntryClick, onDeleteEntry }: JournalScreenProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Filter entries that have title, note or explicit intent, sort Oldest to Newest
  const filteredEntries = React.useMemo(() => {
    return [...entries]
      .filter(e => (e.title && !['Без названия', ''].includes(e.title)) || (e.note && e.note.trim().length > 0) || e.hasJournalIntent)
      .sort((a, b) => b.dateId - a.dateId); // Newest to Oldest as per reference
  }, [entries]);

  // Group by month
  const groups = React.useMemo(() => {
    const g: { monthYear: string; entries: MoodEntry[] }[] = [];
    filteredEntries.forEach(entry => {
      const date = new Date(entry.dateId);
      const monthYear = date.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });
      const lastGroup = g[g.length - 1];
      
      if (lastGroup && lastGroup.monthYear === monthYear) {
        lastGroup.entries.push(entry);
      } else {
        g.push({ monthYear, entries: [entry] });
      }
    });
    return g;
  }, [filteredEntries]);

  return (
    <>
    <div 
      ref={containerRef}
      className={cn(
        "flex flex-col h-full animate-in fade-in duration-500 scroll-smooth relative",
        filteredEntries.length > 0 ? "overflow-y-auto no-scrollbar pb-40" : "overflow-hidden"
      )}
    >
      <ScreenHeader 
        title="Журнал"
        subtitle={{
          text: pluralizeRecords(filteredEntries.length),
          icon: Leaf
        }}
        className="sticky top-0 bg-dark-bg z-50 shrink-0 -mx-6 px-6 pt-6 pb-4"
      />

      {filteredEntries.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-between animate-in fade-in duration-700 px-6 pb-2 overflow-hidden">
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative flex flex-col items-center text-center max-w-xs">
              {/* Circular Asset Container */}
              <div className="w-64 h-64 rounded-full border border-accent-green/30 flex items-center justify-center overflow-hidden mb-8 shadow-[0_0_30px_rgba(16,185,129,0.15)] bg-dark-card/50 aspect-square">
                <img 
                  alt="Mascot" 
                  className="w-full h-full object-cover rounded-full"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6eiS4YJbOHMkm4EOxdy1cmn_ha6kCudVnoil8P9GD9Zip0L0Xzav0fwY528wZXL5QuvUObaWJQDpugY7lTnQGBNlpriToYivI_UzMlgtyfXmqwVpUFnNVUjCYq8whqnb4cMsbE96aWENxODtezgpQux2H889C53_qhbYh1Lfh_lECxG_bWXifGvokeMGH9fh4hrg0uqTHjOWaew6c0QkcS9eMdEZouGOn151rB2WZlbtapVvbfYjL9z3KX0GVBpnIGoXGqakqIPlM"
                />
              </div>
              {/* Empty State Typography */}
              <h2 className="text-white text-xl font-bold mb-2">Пока тут пусто</h2>
              <p className="text-gray-400 text-sm leading-relaxed max-w-[240px]">
                Заполни заметку о любом из дней и тут появится запись
              </p>
            </div>
          </div>
          
          {/* Go Home Button - Removed from here to be placed fixed at the bottom */}
        </div>
      ) : (
        <div className="flex flex-col space-y-10 relative z-10">
          {/* USP / Support Card */}
          <div className="relative overflow-hidden rounded-[32px] bg-accent-green/5 p-8 border border-accent-green/20 mt-2 group">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-accent-green/10 blur-[40px] rounded-full" />
            <div className="relative z-10 flex flex-col gap-4">
              <div className="w-12 h-12 bg-accent-green/20 rounded-2xl flex items-center justify-center text-accent-green">
                <Sparkles size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2 leading-tight">Твой прогресс растет</h2>
                <p className="text-gray-400 text-base leading-relaxed max-w-[90%]">
                  Вы ведете журнал уже {filteredEntries.length} {filteredEntries.length === 1 ? 'день' : 'дня'}. 
                  Это верный путь к осознанности и спокойствию.
                </p>
              </div>
              <div className="flex items-center gap-2 text-accent-green opacity-60">
                <BrainCircuit size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">Проверено психологией</span>
              </div>
            </div>
            
            <div className="absolute -right-4 -bottom-4 opacity-5 transform rotate-12 pointer-events-none group-hover:rotate-6 transition-transform duration-700">
               <BrainCircuit size={120} />
            </div>
          </div>

          {groups.map((group) => (
            <div key={group.monthYear} className="space-y-4">
              <h4 className="text-[14px] font-semibold text-accent-green uppercase tracking-[0.15em] px-1 sticky top-[80px] py-1 z-10 backdrop-blur-sm bg-dark-bg/60 inline-block capitalize">
                {group.monthYear}
              </h4>
              <div className="space-y-3">
                {group.entries.map((entry) => {
                  const date = new Date(entry.dateId);
                  const dayStr = date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
                  
                  return (
                    <div key={entry.dateId} className="relative group/item bg-dark-card rounded-2xl p-5 shadow-xl border border-white/[0.04] transition-opacity hover:opacity-90">
                      <button
                        onClick={() => onEntryClick(entry)}
                        className="w-full flex items-center text-left"
                      >
                        <div className="w-14 h-14 shrink-0 rounded-full bg-dark-bg flex items-center justify-center text-3xl border border-accent-green/30 shadow-[0_0_20px_rgba(16,185,129,0.1)] group-hover/item:border-accent-green/50 transition-all">
                          {emojiMap[entry.moodIndex || 0]}
                        </div>
                        <div className="flex-1 min-w-0 px-5">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-white font-bold text-lg truncate">
                              {(!entry.title || ['Без названия', ''].includes(entry.title)) 
                                ? 'Заметка' 
                                : entry.title}
                            </span>
                          </div>
                          {entry.note && (
                            <p className="text-gray-400 text-sm truncate line-clamp-1 font-medium opacity-60">{entry.note}</p>
                          )}
                        </div>
                        <div className="text-gray-500 text-[13px] font-bold opacity-60 ml-2 whitespace-nowrap">
                          {dayStr}
                        </div>
                      </button>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteEntry(entry.dateId);
                        }}
                        className="absolute right-2 top-2 p-1.5 text-gray-700 hover:text-red-500 transition-colors opacity-0 group-hover/item:opacity-100 focus:opacity-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

        </div>
      )}
    </div>

    </>
  );
}
