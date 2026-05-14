import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Check, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { PRIMARY_BUTTON_STYLE, SECONDARY_BUTTON_STYLE } from '../constants';

interface TimePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTime: string;
  onSave: (time: string) => void;
}

export default function TimePickerModal({ isOpen, onClose, initialTime, onSave }: TimePickerModalProps) {
  const [hours, setHours] = useState(initialTime.split(':')[0]);
  const [minutes, setMinutes] = useState(initialTime.split(':')[1]);
  const hoursRef = React.useRef<HTMLDivElement>(null);
  const minutesRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      const h = initialTime.split(':')[0];
      const m = initialTime.split(':')[1];
      setHours(h);
      setMinutes(m);

      setTimeout(() => {
        const hBtn = hoursRef.current?.querySelector(`[data-value="${h}"]`);
        const mBtn = minutesRef.current?.querySelector(`[data-value="${m}"]`);
        
        hBtn?.scrollIntoView({ block: 'center', behavior: 'instant' as any });
        mBtn?.scrollIntoView({ block: 'center', behavior: 'instant' as any });
      }, 50);
    }
  }, [isOpen, initialTime]);

  const hourOptions = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
  const minuteOptions = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

  const handleScroll = (e: React.UIEvent<HTMLDivElement>, setter: (val: string) => void, options: string[]) => {
    const container = e.currentTarget;
    const scrollPos = container.scrollTop;
    const itemHeight = 80; // Decreased height for better fitting
    const index = Math.round(scrollPos / itemHeight);
    if (options[index]) {
      setter(options[index]);
    }
  };

  const handleSave = () => {
    onSave(`${hours}:${minutes}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 text-on-surface">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 400, mass: 0.5 }}
            className="relative w-full max-w-[320px] bg-[#0d141d]/95 backdrop-blur-3xl border border-white/20 rounded-[40px] p-8 shadow-[0_30px_100px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            <div className="relative z-10 flex flex-col items-center pt-4">
              <div className="w-20 h-20 rounded-[28px] bg-accent-green/10 flex items-center justify-center text-accent-green mb-8 border border-accent-green/20 shadow-[0_0_35px_rgba(16,185,129,0.2)]">
                <Clock size={42} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-1 text-center tracking-tight">Напоминание</h3>
              <p className="text-gray-400 text-center text-[10px] uppercase font-bold tracking-[0.2em] mb-10 opacity-50">Выберите время записи</p>
              
              <div className="w-full flex justify-center mb-10">
                <div className="relative flex items-center">
                  {/* Realistic Glass Effect - Magnifying Lens Style */}
                  <div className="absolute top-1/2 -translate-y-1/2 left-[-32px] right-[-32px] h-[104px] z-0 pointer-events-none">
                    <div className="absolute inset-0 bg-white/[0.08] backdrop-blur-[40px] border-y border-white/10 rounded-[24px] shadow-[0_0_50px_rgba(16,185,129,0.1),inset_0_0_20px_rgba(255,255,255,0.05)] ring-1 ring-white/10" />
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                  </div>

                  <div className="flex items-center gap-6 relative z-10">
                    {/* Hours */}
                    <div 
                      ref={hoursRef}
                      onScrollCapture={(e) => handleScroll(e, setHours, hourOptions)}
                      className="relative h-[240px] w-20 overflow-y-auto no-scrollbar snap-y snap-mandatory scroll-smooth overscroll-contain"
                    >
                      <div className="h-[80px] shrink-0" />
                      {hourOptions.map((h) => {
                        const isActive = hours === h;
                        return (
                          <div
                            key={h}
                            data-value={h}
                            className={cn(
                              "w-full h-[80px] flex items-center justify-center transition-all duration-300 snap-center shrink-0 cursor-pointer select-none leading-none",
                              isActive 
                                ? "text-accent-green text-4xl font-black drop-shadow-[0_0_25px_rgba(16,185,129,0.5)] scale-125 z-20" 
                                : "text-white/40 text-3xl font-bold opacity-40 scale-75"
                            )}
                            onClick={(e) => e.currentTarget.scrollIntoView({ block: 'center', behavior: 'auto' })}
                          >
                            {h}
                          </div>
                        );
                      })}
                      <div className="h-[80px] shrink-0" />
                    </div>

                    <div className="text-3xl font-black text-accent-green/20 self-center z-10 px-1 opacity-40">:</div>

                    {/* Minutes */}
                    <div 
                      ref={minutesRef}
                      onScrollCapture={(e) => handleScroll(e, setMinutes, minuteOptions)}
                      className="relative h-[240px] w-20 overflow-y-auto no-scrollbar snap-y snap-mandatory scroll-smooth overscroll-contain"
                    >
                      <div className="h-[80px] shrink-0" />
                      {minuteOptions.map((m) => {
                        const isActive = minutes === m;
                        return (
                          <div
                            key={m}
                            data-value={m}
                            className={cn(
                              "w-full h-[80px] flex items-center justify-center transition-all duration-300 snap-center shrink-0 cursor-pointer select-none leading-none",
                              isActive 
                                ? "text-accent-green text-4xl font-black drop-shadow-[0_0_25px_rgba(16,185,129,0.5)] scale-125 z-20" 
                                : "text-white/40 text-3xl font-bold opacity-40 scale-75"
                            )}
                            onClick={(e) => e.currentTarget.scrollIntoView({ block: 'center', behavior: 'auto' })}
                          >
                            {m}
                          </div>
                        );
                      })}
                      <div className="h-[80px] shrink-0" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col w-full gap-4">
                <button
                  onClick={handleSave}
                  className={PRIMARY_BUTTON_STYLE}
                >
                  <Check size={20} />
                  <span>Выбрать</span>
                </button>
                <button
                  onClick={onClose}
                  className={SECONDARY_BUTTON_STYLE}
                >
                  Отмена
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
