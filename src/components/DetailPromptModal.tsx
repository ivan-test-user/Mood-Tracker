import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star } from 'lucide-react';
import { PRIMARY_BUTTON_STYLE, SECONDARY_BUTTON_STYLE } from '../constants';

interface DetailPromptModalProps {
  isOpen: boolean;
  onYes: () => void;
  onNo: () => void;
}

export default function DetailPromptModal({ isOpen, onYes, onNo }: DetailPromptModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-[280px] bg-[#0d141d]/90 backdrop-blur-2xl rounded-3xl p-6 border border-white/10 shadow-2xl relative overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute -top-4 -right-4 opacity-5 pointer-events-none">
              <Star size={120} className="text-accent-green" />
            </div>

            <div className="text-center space-y-2 mb-8 relative z-10">
              <h2 className="text-xl font-bold leading-tight">
                Хочешь записать подробнее?
              </h2>
              <p className="text-gray-400 text-sm">
                Добавь заголовок и заметку к дню
              </p>
            </div>

            <div className="flex flex-col gap-3 relative z-10">
              <button
                onClick={onYes}
                className={PRIMARY_BUTTON_STYLE}
              >
                Да, хочу
              </button>
              <button
                onClick={onNo}
                className={SECONDARY_BUTTON_STYLE}
              >
                Нет, спасибо
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
