import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, TrendingUp, ArrowRight } from 'lucide-react';
import { collection, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/src/services/firebase';
import { KINDCard, KINDButton } from '@/src/components/ui/KIND';
import { formatCurrency, cn } from '@/src/lib/utils';
import { UserProfile, Task } from '@/src/types';

export default function DashboardView({ onSelectTask }: { onSelectTask: (id: string) => void }) {
  const [heroes, setHeroes] = useState<UserProfile[]>([]);
  const [recentTasks, setRecentTasks] = useState<Task[]>([]);

  useEffect(() => {
    // Fetch top heroes (Master/Elder)
    const heroesQuery = query(
      collection(db, 'users'),
      where('tier', 'in', ['Master', 'Elder']),
      orderBy('balance', 'desc'),
      limit(3)
    );

    const unsubscribeHeroes = onSnapshot(heroesQuery, (snap) => {
      setHeroes(snap.docs.map(doc => ({ ...doc.data() } as UserProfile)));
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'users'));

    // Fetch latest missions
    const tasksQuery = query(
      collection(db, 'tasks'),
      where('status', '==', 'OPEN'),
      orderBy('createdAt', 'desc'),
      limit(5)
    );

    const unsubscribeTasks = onSnapshot(tasksQuery, (snap) => {
      setRecentTasks(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task)));
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'tasks'));

    return () => {
      unsubscribeHeroes();
      unsubscribeTasks();
    };
  }, []);

  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      <header className="relative h-64 rounded-[2.5rem] overflow-hidden border border-white/10 flex items-center p-12 bg-gradient-to-br from-slate-900 via-[#0F1115] to-[#1a1c22]">
        <div className="absolute inset-0 dashboard-grid pointer-events-none opacity-20" />
        <div className="absolute top-0 right-0 w-[500px] h-full bg-indigo-500/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="relative z-10 space-y-6 max-w-2xl">
          <div className="flex items-center space-x-3 text-[10px] font-bold tracking-[0.4em] text-indigo-400 uppercase">
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
            <span>Community Ascension Protocol Active</span>
          </div>
          <h2 className="text-5xl font-bold tracking-tighter text-white">
            Honor the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 italic">Masters</span>
          </h2>
          <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-lg">
            High-tier community members bridging the gap between complexity and collective resilience. Verification active for all sector transactions.
          </p>
          <div className="flex gap-4">
            <KINDButton size="md" className="bg-white text-black rounded-full px-8 hover:scale-105 transition-transform">Explore Registry</KINDButton>
            <KINDButton size="md" variant="ghost" className="text-slate-400 hover:text-white group">
              View Stats <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </KINDButton>
          </div>
        </div>
      </header>

      <section className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Elite Ops / Tier 1 Mentors</h3>
          <span className="text-[10px] font-bold text-indigo-400 hover:underline cursor-pointer">FULL RANKINGS</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {heroes.length > 0 ? heroes.map((hero, i) => (
            <motion.div
              key={hero.uid}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <KINDCard 
                accent={hero.tier === 'Elder'}
                footer={`NODE_ID: ${hero.uid.slice(0, 12).toUpperCase()}`}
                className="hover:scale-[1.02] transition-all duration-300 group"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-24 h-24 rounded-2xl bg-slate-800 border-2 border-white/10 flex items-center justify-center font-display text-3xl font-black overflow-hidden bg-cover bg-center shadow-2xl relative z-10 group-hover:border-indigo-500/50 transition-colors" style={hero.photoURL ? {backgroundImage: `url(${hero.photoURL})`} : {}}>
                      {!hero.photoURL && (hero.displayName?.[0] || 'H')}
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center text-white border-4 border-[#0F1115] shadow-lg z-20">
                      <Trophy className="w-4 h-4" />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="text-xl font-bold tracking-tight text-white">{hero.displayName}</h4>
                    <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-[0.2em]">{hero.tier} MENTOR</p>
                  </div>

                  <div className="flex items-center justify-center gap-4 mt-6 py-4 border-y border-white/5 w-full">
                    <div className="text-center">
                      <p className="text-[9px] uppercase font-bold text-slate-500">Reputation</p>
                      <p className="text-sm font-bold text-white">4.9</p>
                    </div>
                    <div className="w-px h-6 bg-white/5" />
                    <div className="text-center">
                      <p className="text-[9px] uppercase font-bold text-slate-500">Missions</p>
                      <p className="text-sm font-bold text-white">{hero.tasksCompleted || 0}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 w-full mt-6">
                    <KINDButton size="sm" variant="outline" className="w-full text-[9px] font-bold">PROFILE</KINDButton>
                    <KINDButton size="sm" variant="secondary" className="w-full text-[9px] font-bold">CONNECT</KINDButton>
                  </div>
                </div>
              </KINDCard>
            </motion.div>
          )) : (
            [1, 2, 3].map(i => (
              <div key={i} className="h-80 rounded-3xl sleek-glass animate-pulse" />
            ))
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <KINDCard title="Decentralized Mission Feed" footer="ENCRYPTED P2P CHANNEL ACTIVE">
            <div className="space-y-2">
              {recentTasks.length > 0 ? recentTasks.map(task => (
                <div 
                  key={task.id} 
                  onClick={() => onSelectTask(task.id)}
                  className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all group cursor-pointer border border-transparent hover:border-white/10"
                >
                  <div className="flex items-center space-x-5">
                    <div className="w-14 h-14 bg-slate-800/50 rounded-xl flex items-center justify-center border border-white/5 group-hover:border-indigo-500/30 transition-colors shadow-inner overflow-hidden relative">
                      <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                       <span className="text-[10px] font-black text-indigo-400 relative z-10">{task.category?.slice(1, 3).toUpperCase() || 'KND'}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors leading-tight">{task.title}</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1.5">{task.category} • SECTOR {Math.floor(Math.random() * 900) + 100}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm font-bold text-indigo-400 italic">{formatCurrency(task.bounty)}</p>
                    <p className="text-[9px] uppercase font-bold text-slate-600 mt-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 tracking-widest">Intercept &rarr;</p>
                  </div>
                </div>
              )) : (
                <div className="py-20 text-center">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">📡</div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em]">Scanning frequencies for new missions...</p>
                </div>
              )}
            </div>
          </KINDCard>
        </div>

        <div className="space-y-8">
          <KINDCard title="Ascension Roadmap" footer="NEURAL LINK STABLE" className="bg-gradient-to-br from-indigo-500/5 to-purple-500/5">
            <div className="space-y-8 py-4">
              {[
                { tier: 'Apprentice', status: 'ACTIVE', progress: 100, desc: 'Marketplace access enabled.' },
                { tier: 'Journeyman', status: 'LOCKED', progress: 42, desc: 'Earn 1,000 $KIND to unlock.' },
                { tier: 'Master', status: 'LOCKED', progress: 0, desc: 'Earn 5,000 $KIND to unlock.' },
              ].map((step, i) => (
                <div key={step.tier} className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={cn("text-xs font-bold uppercase tracking-widest", step.status === 'LOCKED' ? "text-slate-500" : "text-white")}>
                      {step.tier}
                    </h4>
                    <span className="text-[9px] font-bold text-indigo-400">{step.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${step.progress}%` }}
                      className={cn(
                        "h-full rounded-full transition-all duration-1000",
                        step.status === 'ACTIVE' ? "bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" : "bg-slate-700"
                      )} 
                    />
                  </div>
                  <p className="text-[9px] text-slate-500 mt-2 font-medium">{step.desc}</p>
                </div>
              ))}
            </div>
            <KINDButton variant="outline" size="sm" className="w-full mt-4 border-dashed rounded-2xl py-6 opacity-50 hover:opacity-100">
              View Node Requirements
            </KINDButton>
          </KINDCard>
        </div>
      </div>
    </div>
  );
}
