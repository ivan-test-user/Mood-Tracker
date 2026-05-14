import { motion, AnimatePresence } from 'motion/react';
import React, { ReactNode } from 'react';
import { cn } from '../lib/utils';
import { X } from 'lucide-react';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
  fullHeight?: boolean;
}

export default function BottomSheet({ isOpen, onClose, title, children, className, fullHeight }: BottomSheetProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60]"
          />
          
          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300, mass: 0.8 }}
            className={cn(
              "fixed bottom-0 inset-x-0 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-md z-[70] bg-[#0d141d]/80 backdrop-blur-3xl rounded-t-[40px] pb-safe shadow-[0_-20px_100px_rgba(16,185,129,0.15)] border-t border-x border-white/20 flex flex-col box-border transition-all duration-300",
              fullHeight ? "h-[94vh]" : "h-auto max-h-[92vh] md:max-h-[85vh] md:mb-6 md:rounded-[40px] md:border",
              className
            )}
          >
            {/* Handle area with ghost glow */}
            <div className="relative shrink-0 pt-4 pb-4">
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-accent-green/30 blur-2xl rounded-full" />
            </div>
            
            <div className={cn("flex-1 flex flex-col overflow-hidden px-6 pb-8 pt-0")}>
              <div className="flex items-center justify-between mb-4 shrink-0 mt-2">
                <div className="flex-1">
                  {title && <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>}
                </div>
                <button 
                  onClick={onClose} 
                  className="p-2.5 -mr-2 text-white/50 hover:text-white transition-all bg-white/5 hover:bg-white/10 rounded-full border border-white/10"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="relative z-10 transition-all flex-1 flex flex-col overflow-hidden">
                {children}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
