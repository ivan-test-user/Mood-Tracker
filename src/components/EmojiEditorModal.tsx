import React, { useState, useRef } from 'react';
import BottomSheet from './BottomSheet';
import { cn } from '../lib/utils';
import { PRIMARY_BUTTON_STYLE } from '../constants';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { EmojiCategory, CATEGORY_EMOJIS } from '../constants/emojiCategories';

interface EmojiEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (customMap: Record<number, string>) => void;
  initialMap: Record<number, string>;
}

export default function EmojiEditorModal({ isOpen, onClose, onSave, initialMap }: EmojiEditorModalProps) {
  const [currentMap, setCurrentMap] = useState<Record<number, string>>({ ...initialMap });
  const [selectedPos, setSelectedPos] = useState<number | null>(1);
  const [selectedCategory, setSelectedCategory] = useState<EmojiCategory>(EmojiCategory.CLASSIC);
  const [hasChanges, setHasChanges] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  const handleEmojiSelect = (emoji: string) => {
    if (selectedPos === null) return;
    
    setCurrentMap(prev => {
      const next = { ...prev, [selectedPos]: emoji };
      setHasChanges(JSON.stringify(next) !== JSON.stringify(initialMap));
      return next;
    });
  };

  const handleClose = () => {
    setCurrentMap({ ...initialMap });
    setSelectedPos(1);
    setHasChanges(false);
    onClose();
  };

  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabsRef.current) {
      const scrollAmount = 150;
      tabsRef.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const emojiList = [1, 2, 3, 4, 5, 6, 7].map(pos => ({ pos, emoji: currentMap[pos] }));
  const row1 = emojiList.slice(0, 4);
  const row2 = emojiList.slice(4);

  return (
    <BottomSheet 
      isOpen={isOpen} 
      onClose={handleClose}
      fullHeight={true}
      title="Твои эмодзи"
    >
      <div className="flex flex-col h-full overflow-hidden">
        {/* Main Content Area - Scrollable */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
          <p className="text-gray-400 text-sm opacity-60 text-center mb-8">Настрой свой уникальный набор</p>
          {/* Selected Emojis Container */}
          <div className="px-6 py-6 mb-2">
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-3 justify-center">
                {row1.map(({ pos, emoji }) => (
                  <button
                    key={pos}
                    onClick={() => setSelectedPos(pos)}
                    className={cn(
                      "w-[60px] h-[60px] flex items-center justify-center text-3xl rounded-[22px] transition-all relative shrink-0",
                      selectedPos === pos 
                        ? "bg-accent-green/20 border-2 border-accent-green scale-110 shadow-[0_10px_20px_rgba(16,185,129,0.2)]" 
                        : "bg-white/5 border border-white/5 scale-100 opacity-40 hover:opacity-100"
                    )}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 justify-center">
                {row2.map(({ pos, emoji }) => (
                  <button
                    key={pos}
                    onClick={() => setSelectedPos(pos)}
                    className={cn(
                      "w-[60px] h-[60px] flex items-center justify-center text-3xl rounded-[22px] transition-all relative shrink-0",
                      selectedPos === pos 
                        ? "bg-accent-green/20 border-2 border-accent-green scale-110 shadow-[0_10px_20px_rgba(16,185,129,0.2)]" 
                        : "bg-white/5 border border-white/5 scale-100 opacity-40 hover:opacity-100"
                    )}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Categories Bar */}
          <div className="sticky top-0 bg-[#0d141d]/80 backdrop-blur-lg z-20 px-4 py-4 flex items-center group border-y border-white/5">
            <button 
              onClick={() => scrollTabs('left')}
              className="p-1 text-[#10B981] opacity-40 hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>
            
            <div 
              ref={tabsRef}
              className="flex-1 flex overflow-x-auto gap-6 no-scrollbar scroll-smooth px-4"
            >
              {Object.values(EmojiCategory).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "pb-1 px-1 text-[11px] font-bold transition-all whitespace-nowrap relative uppercase tracking-[0.15em] shrink-0",
                    selectedCategory === cat ? "text-[#10B981]" : "text-gray-500"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button 
              onClick={() => scrollTabs('right')}
              className="p-1 text-[#10B981] opacity-40 hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Emoji Grid */}
          <div className="grid grid-cols-5 gap-3 p-6 pb-2">
            {CATEGORY_EMOJIS[selectedCategory].map((emoji) => (
              <button
                key={emoji}
                onClick={() => handleEmojiSelect(emoji)}
                className="aspect-square bg-white/5 hover:bg-white/10 rounded-[20px] flex items-center justify-center text-3xl active:scale-90 transition-all border border-white/5 shadow-inner"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Footer - Solid & Fixed */}
        <div className="p-8 pb-10 bg-[#0d141d] border-t border-accent-green/10 shrink-0">
          <button
            disabled={!hasChanges}
            onClick={() => onSave(currentMap)}
            className={cn(
              PRIMARY_BUTTON_STYLE,
              !hasChanges && "bg-white/5 text-gray-500 border border-white/5 shadow-none"
            )}
          >
            Сохранить
          </button>
        </div>
      </div>
    </BottomSheet>
  );
}
