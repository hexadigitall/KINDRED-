import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Search, 
  PlusSquare, 
  ShieldAlert, 
  User, 
  Menu, 
  TrendingUp,
  Wallet,
  LogOut
} from 'lucide-react';
import { signOut } from '@/src/services/firebase';
import { cn, formatCurrency } from '@/src/lib/utils';
import { UserProfile } from '@/src/types';

interface NavigationProps {
  user?: UserProfile | null;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Navigation({ user, activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'feed', label: 'Marketplace', icon: Search },
    { id: 'create', label: 'Ask-Me-How', icon: PlusSquare },
    { id: 'court', label: 'Community Court', icon: ShieldAlert },
    { id: 'profile', label: 'My Hero', icon: User },
  ];

  return (
    <div className="flex flex-col h-screen w-64 bg-sleek-bg text-sleek-text fixed left-0 top-0 z-50 border-r border-sleek-border backdrop-blur-xl">
      <div className="p-8 border-b border-sleek-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">K</div>
          <h1 className="text-xl font-semibold tracking-tight text-white italic">KINDRED</h1>
        </div>
        <p className="text-[9px] uppercase tracking-[0.2em] opacity-30 mt-3 font-semibold">Decentralized Trust</p>
      </div>

      <div className="flex-1 px-4 py-8 space-y-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex items-center w-full px-4 py-3 rounded-xl transition-all text-[11px] font-bold uppercase tracking-widest group",
                isActive 
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20" 
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className={cn("w-4 h-4 mr-3 transition-colors", isActive ? "text-white" : "text-slate-500 group-hover:text-white")} />
              {tab.label}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </button>
          );
        })}
      </div>

      <div className="p-6 bg-white/2 border-t border-sleek-border space-y-5">
        <div className="bg-white/5 p-4 rounded-2xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/10 blur-2xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-indigo-500/20 transition-colors" />
          <div className="flex items-center justify-between text-[9px] uppercase opacity-40 mb-1.5 font-bold tracking-widest relative z-10">
            <span>Vault Balance</span>
            <Wallet className="w-3 h-3 text-indigo-400" />
          </div>
          <div className="font-mono text-lg font-bold tracking-tight text-white relative z-10">
            {formatCurrency(user?.balance || 0)}
          </div>
        </div>

        <div className="flex items-center justify-between px-2">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center font-display font-bold text-xs overflow-hidden bg-cover bg-center shadow-inner" style={user?.photoURL ? {backgroundImage: `url(${user.photoURL})`} : {}}>
              {!user?.photoURL && (user?.displayName?.[0] || 'A')}
            </div>
            <div>
              <p className="text-[11px] font-bold leading-none text-white">{user?.displayName?.split(' ')[0] || 'Member'}</p>
              <p className="text-[9px] text-indigo-400 uppercase mt-1.5 tracking-widest font-bold">{user?.tier || 'Apprentice'}</p>
            </div>
          </div>
          <button 
            onClick={signOut}
            className="p-2.5 hover:bg-white/5 rounded-xl transition-colors text-slate-500 hover:text-white border border-transparent hover:border-white/5"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
