import React from 'react';
import { cn } from '@/src/lib/utils';

interface KINDCardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  footer?: React.ReactNode;
  accent?: boolean;
}

export function KINDCard({ children, title, className, footer, accent }: KINDCardProps) {
  return (
    <div className={cn(
      "sleek-glass rounded-3xl overflow-hidden flex flex-col transition-all active:scale-[0.99]",
      accent && "border-indigo-500/50 shadow-[0_0_40px_rgba(99,102,241,0.1)]",
      className
    )}>
      {title && (
        <div className={cn(
          "px-6 py-4 border-b border-sleek-border flex items-center justify-between",
          accent ? "bg-indigo-500/10 text-indigo-300" : "bg-white/5 text-slate-400"
        )}>
          <h3 className="text-[10px] font-bold uppercase tracking-widest">{title}</h3>
          <div className="w-1 h-1 rounded-full bg-current opacity-50" />
        </div>
      )}
      <div className="p-6 flex-1">
        {children}
      </div>
      {footer && (
        <div className="px-6 py-3 border-t border-sleek-border bg-black/20 text-[9px] font-mono opacity-40 uppercase tracking-tight">
          {footer}
        </div>
      )}
    </div>
  );
}

interface KINDButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  className?: string;
  onClick?: any;
  disabled?: boolean;
}

export function KINDButton({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className,
  ...props 
}: KINDButtonProps) {
  const variants = {
    primary: "bg-white text-black hover:bg-indigo-400 hover:text-white shadow-lg shadow-white/5",
    secondary: "bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-500/20",
    outline: "border border-sleek-border bg-white/5 text-slate-200 hover:bg-white/10 hover:border-slate-400",
    ghost: "bg-transparent text-slate-400 hover:text-white hover:bg-white/5",
  };

  const sizes = {
    sm: "px-4 py-2 text-[10px] rounded-lg",
    md: "px-6 py-3 text-xs rounded-xl",
    lg: "px-8 py-4 text-sm font-bold rounded-full",
  };

  return (
    <button
      className={cn(
        "uppercase tracking-widest font-semibold transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
