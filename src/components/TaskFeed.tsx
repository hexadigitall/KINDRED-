import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  MapPin, 
  Clock, 
  AlertCircle,
  Video,
  Camera,
  MessageCircle,
  ShieldCheck,
  PlusSquare
} from 'lucide-react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/src/services/firebase';
import { KINDCard, KINDButton } from '@/src/components/ui/KIND';
import { formatCurrency, SKILL_TAGS, cn } from '@/src/lib/utils';
import { Task } from '@/src/types';

export default function TaskFeedView({ onSelectTask }: { onSelectTask: (id: string) => void }) {
  const [filter, setFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let tasksQuery = query(
      collection(db, 'tasks'),
      where('status', '==', 'OPEN'),
      orderBy('createdAt', 'desc')
    );

    if (filter !== 'ALL') {
      tasksQuery = query(
        collection(db, 'tasks'),
        where('status', '==', 'OPEN'),
        where('category', '==', filter),
        orderBy('createdAt', 'desc')
      );
    }

    const unsubscribe = onSnapshot(tasksQuery, (snap) => {
      let results = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
      
      if (searchQuery) {
        results = results.filter(t => 
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
          t.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      
      setTasks(results);
      setLoading(false);
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'tasks'));

    return () => unsubscribe();
  }, [filter, searchQuery]);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 sleek-glass p-10 rounded-[2.5rem] relative overflow-hidden group">
        <div className="absolute inset-0 dashboard-grid shadow-inner pointer-events-none opacity-20" />
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full group-hover:bg-indigo-500/20 transition-all duration-700" />
        
        <div className="flex-1 relative z-10 space-y-4">
          <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.4em] text-indigo-400 font-bold">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_8px_rgba(99,102,241,1)]" />
            Active Node Marketplace
          </div>
          <h2 className="text-5xl font-bold italic tracking-tighter text-white">Neighbor Assistance</h2>
          
          <div className="mt-8 flex flex-wrap gap-3">
            <div className="flex bg-white/5 rounded-xl border border-white/10 group/search focus-within:border-indigo-500/50 transition-colors shadow-inner overflow-hidden">
              <div className="px-4 py-3 border-r border-white/10">
                <Search className="w-4 h-4 text-slate-500" />
              </div>
              <input 
                type="text" 
                placeholder="SCAN FREQUENCIES..."
                className="bg-transparent px-5 py-3 text-[11px] font-mono focus:outline-none w-72 uppercase text-white placeholder:text-slate-600"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="relative group/select">
              <select 
                className="bg-white/5 border border-white/10 px-6 py-3 rounded-xl text-[11px] font-bold tracking-widest focus:outline-none uppercase text-slate-300 appearance-none cursor-pointer hover:bg-white/10 hover:border-white/20 transition-all pr-12"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="ALL" className="bg-sleek-bg">ALL NODES</option>
                {SKILL_TAGS.map(tag => (
                  <option key={tag} value={tag} className="bg-sleek-bg">{tag.replace('#', '')}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <KINDButton variant="secondary" className="shrink-0 h-14 px-8 rounded-2xl group shadow-indigo-500/10" onClick={() => (window as any).setActiveTab('create')}>
          <PlusSquare className="w-5 h-5 mr-3 group-hover:rotate-90 transition-transform duration-500" /> 
          Broadcast New Mission
        </KINDButton>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-48 hardware-border bg-kind-ink/5 animate-pulse" />
          ))}
        </div>
      ) : tasks.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {tasks.map((task, i) => (
            <TaskCard key={task.id} task={task} index={i} onClick={() => onSelectTask(task.id)} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 hardware-border bg-white/50 border-dashed border-2">
          <h3 className="text-xl font-bold opacity-20 uppercase italic font-display">No missions detected</h3>
          <p className="text-[10px] font-mono opacity-40 mt-2 uppercase">Adjust your tracking parameters or post a new mission.</p>
        </div>
      )}
    </div>
  );
}

function TaskCard({ task, index, onClick }: any) {
  const timeAgo = (timestamp: any) => {
    const time = (timestamp && typeof timestamp === 'object' && 'toMillis' in timestamp) 
      ? (timestamp as any).toMillis() 
      : timestamp;
    const seconds = Math.floor((Date.now() - time) / 1000);
    if (seconds < 60) return `${seconds}S AGO`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}M AGO`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}H AGO`;
    return `${Math.floor(seconds / 86400)}D AGO`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
    >
      <KINDCard 
        className="group cursor-pointer hover:border-indigo-500/50 transition-all h-full hover:scale-[1.01] active:scale-[0.99] duration-500"
        footer={`NODE SERIAL: ${task.id.slice(0, 10).toUpperCase()}`}
      >
        <div className="flex gap-6">
          <div className="w-32 h-32 sleek-glass rounded-2xl bg-white/5 flex flex-col items-center justify-center text-slate-500 shrink-0 relative overflow-hidden bg-cover bg-center group-hover:border-indigo-500/30 transition-all" style={task.images?.[0] ? {backgroundImage: `url(${task.images[0]})`} : {}}>
            {!task.images?.[0] && (
              <>
                <div className="absolute top-2 left-2 bg-indigo-500 text-white text-[7px] px-1.5 py-0.5 rounded-sm font-bold tracking-widest uppercase">Telemetry</div>
                <Camera className="w-6 h-6 mb-1 opacity-20 group-hover:opacity-40 transition-opacity" />
                <span className="text-[8px] uppercase font-bold opacity-30 tracking-tighter">No Vis-Data</span>
              </>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-sleek-bg/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-3">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">{task.category.replace('#', '')}</span>
              <span className="flex items-center text-[10px] font-mono text-slate-500">
                <Clock className="w-3 h-3 mr-1" /> {timeAgo(task.createdAt)}
              </span>
            </div>
            
            <h4 className="text-xl font-bold truncate leading-tight text-white group-hover:text-indigo-300 transition-colors">{task.title}</h4>
            <p className="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed italic">
              {task.description}
            </p>
            
            <div className="flex items-center justify-between mt-6">
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Bounty</p>
                <p className="text-xl font-bold tracking-tighter text-white">{formatCurrency(task.bounty)}</p>
              </div>
              <div className="flex gap-2">
                <KINDButton size="sm" variant="ghost" className="h-9 px-4 rounded-xl text-slate-400 hover:text-white transition-colors">
                  <Video className="w-3.5 h-3.5 mr-2" /> <span className="text-[10px] font-bold uppercase tracking-widest">Guide</span>
                </KINDButton>
                <KINDButton size="sm" variant="secondary" className="h-9 px-5 rounded-xl text-[10px] font-bold tracking-widest uppercase shadow-indigo-500/5">
                  Engage Node
                </KINDButton>
              </div>
            </div>
          </div>
        </div>
      </KINDCard>
    </motion.div>
  );
}
