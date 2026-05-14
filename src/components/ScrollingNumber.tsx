import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface ScrollingNumberProps {
  value: number;
  className?: string;
}

export default function ScrollingNumber({ value, className }: ScrollingNumberProps) {
  const digits = value.toString().split('').map(Number);

  return (
    <div className="flex overflow-hidden">
      {digits.map((digit, idx) => (
        <Digit key={`${idx}-${digit}`} value={digit} className={className} />
      ))}
    </div>
  );
}

function Digit({ value, className }: { value: number; className?: string; key?: string | number }) {
  return (
    <div className="relative h-[1em] leading-none overflow-hidden flex items-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 30,
            mass: 0.8
          }}
          className={cn("inline-block", className)}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
