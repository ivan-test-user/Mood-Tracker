import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ghost, Shield, PenTool, ArrowRight, MousePointer2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { PRIMARY_BUTTON_STYLE } from '../constants';

interface OnboardingProps {
  onComplete: (userName: string) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [userName, setUserName] = useState('');

  const nextStep = () => setStep((s) => s + 1);

  const steps = [
    {
      title: "Записывай настроение за 10 секунд",
      subtitle: "Просто выбери эмодзи — и день сохранён в истории",
      icon: <Ghost className="w-24 h-24 text-accent-green" />,
      buttonText: "Далее",
      action: nextStep
    },
    {
      title: "Всё хранится только на твоём устройстве",
      subtitle: "Никаких серверов, облаков и сбора данных",
      icon: <Shield className="w-24 h-24 text-accent-green" />,
      buttonText: "Далее",
      action: nextStep
    },
    {
      title: "Как к тебе обращаться?",
      subtitle: "",
      icon: <PenTool className="w-24 h-24 text-accent-green" />,
      buttonText: "Начать 🌱",
      action: () => {
        if (userName.trim().length >= 2) {
          onComplete(userName.trim());
        }
      }
    }
  ];

  const currentStep = steps[step - 1];

  return (
    <div className="fixed inset-0 bg-dark-bg z-50 flex flex-col px-6 pb-12 pt-20 overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, y: -20 }}
            className="flex flex-col items-center"
          >
            {/* Circular Asset Container */}
            <div className="w-64 h-64 rounded-full border-2 border-accent-green/30 flex items-center justify-center mb-12 relative">
               <div className="absolute inset-0 rounded-full bg-accent-green/5 blur-3xl" />
               <div className="relative z-10 flex items-center justify-center">
                {currentStep.icon}
               </div>
            </div>

            <h1 className="text-3xl font-bold mb-4 tracking-tight leading-tight px-4">
              {currentStep.title}
            </h1>
            
            {currentStep.subtitle && (
              <p className="text-gray-400 text-lg px-8 max-w-sm">
                {currentStep.subtitle}
              </p>
            )}

            {step === 3 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-xs mt-8"
              >
                <input
                  type="text"
                  placeholder="Твоё имя"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full h-14 bg-dark-input rounded-input border border-gray-700 px-6 text-white focus:outline-none focus:border-accent-green transition-colors text-center text-lg"
                  autoFocus
                />
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="fixed bottom-[96px] left-6 right-6 z-40 flex flex-col items-center space-y-8">
        {/* Pagination Dots */}
        <div className="flex space-x-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                step === s ? "w-6 bg-accent-green shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "w-2 bg-gray-600"
              )}
            />
          ))}
        </div>

        {/* Action Button */}
        <button
          disabled={step === 3 && userName.trim().length < 2}
          onClick={currentStep.action}
          className={cn(
            PRIMARY_BUTTON_STYLE,
            step === 3 && userName.trim().length < 2 
              ? "bg-gray-800 text-gray-500 cursor-not-allowed shadow-none" 
              : "hover:brightness-110"
          )}
        >
          {currentStep.buttonText}
        </button>
      </div>
    </div>
  );
}
