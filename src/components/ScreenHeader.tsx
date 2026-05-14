import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface ScreenHeaderProps {
  title: string;
  subtitle?: {
    text: string;
    icon?: LucideIcon;
    iconFill?: string;
    isGlassy?: boolean;
    numberValue?: number;
  };
  className?: string;
  children?: React.ReactNode;
}

export default function ScreenHeader({ title, subtitle, className, children }: ScreenHeaderProps) {
  const Icon = subtitle?.icon;

  return (
    <header className={cn("flex flex-col gap-1.5 pt-0 pb-3", className)}>
      <h1 className="text-[32px] font-bold tracking-[-0.02em] text-white leading-tight whitespace-pre-line px-1">
        {title}
      </h1>
      {children ? children : (
        subtitle && (
          <div className={cn(
            "flex items-center self-start transition-all duration-500",
            subtitle.isGlassy 
              ? "px-5 py-2.5 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-full shadow-[0_8px_32px_rgba(16,185,129,0.15)] ring-1 ring-white/5 gap-3" 
              : "px-1 gap-2"
          )}>
            {Icon && <Icon size={subtitle.isGlassy ? 20 : 16} fill={subtitle.iconFill || "none"} className={cn(subtitle.isGlassy ? "text-accent-green" : "text-accent-green/60")} />}
            <span className={cn(
              "uppercase tracking-[0.12em] flex items-center gap-1",
              subtitle.isGlassy ? "font-bold text-[13px] text-white/90" : "font-semibold text-[11px] text-white/40 translate-y-[0.5px]"
            )}>
              {subtitle.text}
            </span>
          </div>
        )
      )}
    </header>
  );
}
