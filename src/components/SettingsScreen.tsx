import React from 'react';
import { UserPreferences } from '../types';
import { Bell, ChevronRight, Info, Heart, BookText, Brush, User, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

import ScreenHeader from './ScreenHeader';

interface SettingsScreenProps {
  prefs: UserPreferences;
  onUpdatePrefs: (prefs: UserPreferences) => void;
  onOpenEmojiEditor: () => void;
  onEditName: () => void;
  onOpenTimePicker: () => void;
}

export default function SettingsScreen({ prefs, onUpdatePrefs, onOpenEmojiEditor, onEditName, onOpenTimePicker }: SettingsScreenProps) {
  const openTelegram = () => {
    window.open('https://t.me/ivan_user', '_blank');
  };

  return (
    <div className="flex flex-col h-full relative animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-7">
        <ScreenHeader title="Настройки" className="mb-2 h-max" />

        {/* Section: ПРОФИЛЬ */}
        <section className="space-y-4">
          <h4 className="text-[11px] font-medium text-white/40 uppercase tracking-[0.25em] px-2 mb-1">
            ПРОФИЛЬ
          </h4>
          <div className="bg-gradient-to-br from-[#1c263d] to-[#111827] rounded-[28px] border border-white/[0.05] shadow-[0_0_30px_rgba(16,185,129,0.08)] overflow-hidden backdrop-blur-md">
            <button 
              onClick={onEditName}
              className="w-full flex items-center justify-between p-6 hover:bg-accent-green/[0.02] transition-all text-left outline-none active:scale-[0.98] group"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center text-accent-green border border-accent-green/20 shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all shrink-0">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-lg font-bold text-white leading-none mb-1 group-hover:text-accent-green transition-colors">Мое имя</p>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest opacity-60">{prefs.userName}</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-white/20 group-hover:text-accent-green transition-colors" />
            </button>
          </div>
        </section>

        {/* Section: ФУНКЦИИ */}
        <section className="space-y-4">
          <h4 className="text-[11px] font-medium text-white/40 uppercase tracking-[0.25em] px-2 mb-1">
            ФУНКЦИИ
          </h4>
          <div className="bg-gradient-to-br from-[#1c263d] to-[#111827] rounded-[28px] border border-white/[0.05] shadow-[0_0_30px_rgba(16,185,129,0.08)] overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between p-6 group hover:bg-accent-green/[0.01] transition-colors">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center text-accent-green border border-accent-green/20 shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all shrink-0">
                  <BookText size={20} />
                </div>
                <div>
                  <p className="text-lg font-bold text-white leading-none mb-1">Вести журнал</p>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest opacity-60">Заметки и история</p>
                </div>
              </div>
              <button 
                onClick={() => onUpdatePrefs({ ...prefs, isJournalEnabled: !prefs.isJournalEnabled })}
                className={cn(
                  "w-14 h-7 rounded-full relative transition-all duration-300 shrink-0",
                  prefs.isJournalEnabled ? "bg-accent-green shadow-[0_0_15px_rgba(16,185,129,0.3)]" : "bg-gray-800"
                )}
              >
                <div className={cn(
                  "w-5 h-5 bg-white rounded-full absolute top-1 transition-all duration-300",
                  prefs.isJournalEnabled ? "left-8" : "left-1"
                )} />
              </button>
            </div>
          </div>
        </section>

        {/* Section: НАПОМИНАНИЯ */}
        <section className="space-y-4">
          <h4 className="text-[11px] font-medium text-white/40 uppercase tracking-[0.25em] px-2 mb-1">
            НАПОМИНАНИЯ
          </h4>
          <div className="bg-gradient-to-br from-[#1c263d] to-[#111827] rounded-[28px] border border-white/[0.05] shadow-[0_0_30px_rgba(16,185,129,0.08)] overflow-hidden backdrop-blur-md divide-y divide-white/[0.02]">
            <div className="flex items-center justify-between p-6 group hover:bg-accent-green/[0.01] transition-colors">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center text-accent-green border border-accent-green/20 shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all shrink-0">
                  <Bell size={20} />
                </div>
                <div>
                  <p className="text-lg font-bold text-white leading-tight">Напоминания</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  const newState = !prefs.notificationEnabled;
                  onUpdatePrefs({ ...prefs, notificationEnabled: newState });
                  if (newState) onOpenTimePicker();
                }}
                className={cn(
                  "w-14 h-7 rounded-full relative transition-all duration-300 shrink-0",
                  prefs.notificationEnabled ? "bg-accent-green shadow-[0_0_15px_rgba(16,185,129,0.3)]" : "bg-gray-800"
                )}
              >
                <div className={cn(
                  "w-5 h-5 bg-white rounded-full absolute top-1 transition-all duration-300",
                  prefs.notificationEnabled ? "left-8" : "left-1"
                )} />
              </button>
            </div>

            {prefs.notificationEnabled && (
              <button 
                onClick={onOpenTimePicker}
                className="w-full flex items-center justify-between p-6 hover:bg-accent-green/[0.02] transition-all text-left outline-none active:scale-[0.98] group"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center text-accent-green border border-accent-green/20 shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white leading-none mb-1 group-hover:text-accent-green transition-colors">Время уведомления</p>
                    <p className="text-2xl font-black text-accent-green tracking-tighter drop-shadow-[0_0_10px_rgba(16,185,129,0.3)]">{prefs.notificationTime}</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-white/20 group-hover:text-accent-green transition-colors" />
              </button>
            )}
          </div>
        </section>

        {/* Section: СТИЛЬ ЭМОДЗИ */}
        <section className="space-y-4">
          <h4 className="text-[11px] font-medium text-white/40 uppercase tracking-[0.25em] px-2 mb-1">
            СТИЛЬ ЭМОДЗИ
          </h4>
          <div className="bg-gradient-to-br from-[#1c263d] to-[#111827] rounded-[28px] border border-white/[0.05] shadow-[0_0_30px_rgba(16,185,129,0.08)] overflow-hidden backdrop-blur-md">
            <button 
              onClick={onOpenEmojiEditor}
              className="w-full flex items-center justify-between p-6 hover:bg-accent-green/[0.02] transition-all text-left outline-none active:scale-[0.98] group"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center text-accent-green border border-accent-green/20 shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all shrink-0">
                  <Brush size={20} />
                </div>
                <div>
                  <p className="text-lg font-bold text-white leading-none mb-1 group-hover:text-accent-green transition-colors">Персонализация</p>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest opacity-60">Мой набор смайлов</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-white/20 group-hover:text-accent-green transition-colors" />
            </button>
          </div>
        </section>

        {/* Section: СЕРВИС */}
        <section className="space-y-4">
          <h4 className="text-[11px] font-medium text-white/40 uppercase tracking-[0.25em] px-2 mb-1">
            СЕРВИС
          </h4>
          <div className="bg-gradient-to-br from-[#1c263d] to-[#111827] rounded-[28px] border border-white/[0.05] shadow-[0_0_30px_rgba(16,185,129,0.08)] overflow-hidden backdrop-blur-md">
            <button 
              onClick={openTelegram}
              className="w-full flex items-center justify-between p-6 hover:bg-accent-green/[0.02] transition-all text-left outline-none active:scale-[0.98] group"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center text-accent-green border border-accent-green/20 shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all shrink-0">
                  <Heart size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-lg font-bold text-white leading-none group-hover:text-accent-green transition-colors">Поддержать автора</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-white/20 group-hover:text-accent-green transition-colors" />
            </button>
          </div>
        </section>

        {/* Version Info */}
        <div className="flex justify-center pt-2 pb-6 opacity-20">
          <span className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.3em] font-mono">Версия 1.1.6</span>
        </div>
      </div>
    </div>
  );
}
