import React, { useState } from 'react';
import BottomSheet from './BottomSheet';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';
import { PRIMARY_BUTTON_STYLE } from '../constants';

interface EditNameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  currentName: string;
}

export default function EditNameModal({ isOpen, onClose, onSave, currentName }: EditNameModalProps) {
  const [name, setName] = useState(currentName);

  // Reset when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setName(currentName);
    }
  }, [isOpen, currentName]);

  const handleSave = () => {
    if (name.trim().length >= 2) {
      onSave(name.trim());
    }
  };

  return (
    <BottomSheet 
      isOpen={isOpen} 
      onClose={onClose}
      title="Как тебя зовут?"
    >
      <div className="flex flex-col items-center relative">
        <p className="text-gray-400 text-sm mb-10 text-center opacity-50 font-medium">Твоё имя будет отображаться в приветствии</p>

        <div className="w-full mb-10">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Твое имя"
            className="w-full h-14 bg-white/5 rounded-[22px] px-8 text-white border border-white/5 focus:border-accent-green/50 outline-none transition-all shadow-inner text-lg font-medium placeholder:text-gray-600"
            autoFocus
          />
        </div>

        <button
          disabled={name.trim().length < 2}
          onClick={handleSave}
          className={cn(
            PRIMARY_BUTTON_STYLE,
            name.trim().length < 2 && "opacity-40 grayscale pointer-events-none"
          )}
        >
          Сохранить
        </button>
        
        <div className="h-4" />
      </div>
    </BottomSheet>
  );
}
