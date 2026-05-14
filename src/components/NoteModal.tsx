import React, { useState } from 'react';
import { MoodEntry } from '../types';
import BottomSheet from './BottomSheet';
import { X } from 'lucide-react';
import { PRIMARY_BUTTON_STYLE, SECONDARY_BUTTON_STYLE } from '../constants';

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (title: string, note: string) => void;
  existingEntry?: MoodEntry | null;
}

export default function NoteModal({ isOpen, onClose, onSave, existingEntry }: NoteModalProps) {
  const [title, setTitle] = useState(existingEntry?.title || 'Хороший день');
  const [note, setNote] = useState(existingEntry?.note || '');

  // Dynamic header
  const formattedHeaderDate = existingEntry?.dateId 
    ? new Date(existingEntry.dateId).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
    : new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
    
  const headerText = existingEntry?.dateId 
    ? `Запись за ${formattedHeaderDate}`
    : 'Запиши детали дня';

  // Reset when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setTitle(existingEntry?.title && existingEntry.title !== 'Без названия' ? existingEntry.title : 'Хороший день');
      setNote(existingEntry?.note || '');
    }
  }, [isOpen, existingEntry]);

  return (
    <BottomSheet 
      isOpen={isOpen} 
      onClose={onClose}
      title="Детали дня"
      className="max-h-[95vh]"
    >
      <div className="flex flex-col items-center relative">
        <p className="text-accent-green font-bold text-[10px] mb-8 uppercase tracking-[0.3em] opacity-60 text-center">
          {headerText.includes(' за ') ? headerText.split(' за ')[1] : formattedHeaderDate}
        </p>
        
        <div className="w-full flex flex-col gap-8 mb-10">
          {/* Field 1: Title */}
          <div className="flex flex-col gap-3">
            <label className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] px-2 opacity-50">
              Событие
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full h-14 bg-white/5 rounded-[22px] px-8 text-white border border-white/5 focus:border-accent-green/50 outline-none transition-all shadow-inner text-lg font-medium"
              placeholder="Хороший день"
            />
          </div>

          {/* Field 2: Note */}
          <div className="flex flex-col gap-3">
            <label className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] px-2 opacity-50">
              Как это было?
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full min-h-[160px] bg-white/5 rounded-[32px] p-8 text-white border border-white/5 focus:border-accent-green/50 outline-none transition-all resize-none no-scrollbar text-lg font-medium leading-relaxed"
              placeholder="Что запомнилось сегодня?..."
            />
          </div>
        </div>

        <div className="w-full flex flex-col gap-4">
          <button
            onClick={() => onSave(title, note)}
            className={PRIMARY_BUTTON_STYLE}
          >
            Сохранить
          </button>
          <button
            onClick={onClose}
            className={SECONDARY_BUTTON_STYLE}
          >
            Не сейчас
          </button>
        </div>
      </div>
    </BottomSheet>
  );
}
