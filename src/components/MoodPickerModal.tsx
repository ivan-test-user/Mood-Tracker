import React, { useState } from 'react';
import { MoodEntry, MoodIndex, DEFAULT_EMOJIS } from '../types';
import BottomSheet from './BottomSheet';
import { cn } from '../lib/utils';
import { PRIMARY_BUTTON_STYLE } from '../constants';
import { Trash2 } from 'lucide-react';

interface MoodPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (moodIndex: MoodIndex) => void;
  onNoteClick?: (moodIndex: MoodIndex) => void;
  onDelete?: () => void;
  existingEntry?: MoodEntry | null;
  date: Date;
  emojiMap?: Record<number, string>;
  isJournalEnabled?: boolean;
}

export default function MoodPickerModal({ isOpen, onClose, onSave, onNoteClick, onDelete, existingEntry, date, emojiMap, isJournalEnabled = true }: MoodPickerModalProps) {
  const [selected, setSelected] = useState<MoodIndex | null>(
    existingEntry && existingEntry.moodIndex !== 0 ? existingEntry.moodIndex : null
  );

  const emojis = emojiMap || DEFAULT_EMOJIS;

  const MOOD_OPTIONS: { index: MoodIndex; emoji: string }[] = [
    { index: 1, emoji: emojis[1] },
    { index: 2, emoji: emojis[2] },
    { index: 3, emoji: emojis[3] },
    { index: 4, emoji: emojis[4] },
    { index: 5, emoji: emojis[5] },
    { index: 6, emoji: emojis[6] },
    { index: 7, emoji: emojis[7] },
  ];

  const formattedDate = date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  
  const isEditMode = existingEntry && existingEntry.moodIndex > 0;
  
  const getButtonText = () => {
    return 'Сохранить';
  };

  const buttonText = getButtonText();

  // Reset selected when modal opens with new entry
  React.useEffect(() => {
    if (isOpen) {
      setSelected(existingEntry && existingEntry.moodIndex !== 0 ? existingEntry.moodIndex : null);
    }
  }, [isOpen, existingEntry]);

  const handleMainAction = () => {
    if (!selected) return;
    onSave(selected);
  };

  return (
    <BottomSheet 
      isOpen={isOpen} 
      onClose={onClose}
      title="Как прошёл твой день?"
    >
      <div className="flex flex-col items-center">
        <p className="text-accent-green font-bold text-[10px] mb-8 uppercase tracking-[0.3em] opacity-60 font-mono">{formattedDate}</p>
        
        <div className="flex flex-col items-center gap-5 mb-12 w-full">
          {/* Row 1: 4 items */}
          <div className="flex gap-3 justify-center">
            {MOOD_OPTIONS.slice(0, 4).map((opt) => (
              <button
                key={opt.index}
                onClick={() => setSelected(opt.index)}
                className={cn(
                  "w-[56px] h-[56px] flex items-center justify-center text-3xl rounded-[20px] transition-all transform active:scale-90",
                  selected === opt.index 
                    ? "bg-[#10B98122] border-2 border-[#10B981] scale-110 shadow-[0_10px_20px_rgba(16,185,129,0.2)]" 
                    : "bg-[#0B1118]/60 border-2 border-white/5 hover:bg-[#0B1118] opacity-60"
                )}
              >
                {opt.emoji}
              </button>
            ))}
          </div>
          {/* Row 2: 3 items centered */}
          <div className="flex gap-3 justify-center">
            {MOOD_OPTIONS.slice(4).map((opt) => (
              <button
                key={opt.index}
                onClick={() => setSelected(opt.index)}
                className={cn(
                  "w-[56px] h-[56px] flex items-center justify-center text-3xl rounded-[20px] transition-all transform active:scale-90",
                  selected === opt.index 
                    ? "bg-[#10B98122] border-2 border-[#10B981] scale-110 shadow-[0_10px_20px_rgba(16,185,129,0.2)]" 
                    : "bg-[#0B1118]/60 border-2 border-white/5 hover:bg-[#0B1118] opacity-60"
                )}
              >
                {opt.emoji}
              </button>
            ))}
          </div>
        </div>

        <button
          disabled={!selected}
          onClick={handleMainAction}
          className={cn(
            PRIMARY_BUTTON_STYLE,
            !selected && "bg-white/5 text-gray-700 border border-white/5 shadow-none"
          )}
        >
          {buttonText}
        </button>

        {existingEntry && existingEntry.moodIndex !== 0 && onDelete && (
          <button
            onClick={onDelete}
            className="flex items-center gap-2 text-white/40 hover:text-red-400 font-bold py-3 px-6 transition-all rounded-2xl group"
          >
            <Trash2 size={18} className="text-red-500/60 group-hover:text-red-500" />
            <span className="text-xs uppercase tracking-widest">Удалить</span>
          </button>
        )}
      </div>
    </BottomSheet>
  );
}
