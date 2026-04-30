import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, 
  Video, 
  MapPin, 
  Wallet, 
  ShieldCheck, 
  AlertTriangle,
  Info,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '@/src/services/firebase';
import { KINDCard, KINDButton } from '@/src/components/ui/KIND';
import { formatCurrency, SKILL_TAGS, cn } from '@/src/lib/utils';

export default function CreateTaskView({ onSuccess }: { onSuccess: () => void }) {
  const [loading, setLoading] = useState(false);
  const [bounty, setBounty] = useState(10);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('#Plumbing');

  const handleSubmit = async () => {
    if (!title || !description || !auth.currentUser) return;
    
    setLoading(true);
    try {
      await addDoc(collection(db, 'tasks'), {
        seekerId: auth.currentUser.uid,
        seekerName: auth.currentUser.displayName || 'Anonymous',
        title,
        description,
        category,
        bounty,
        status: 'OPEN',
        images: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      onSuccess();
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, 'tasks');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in zoom-in-95 duration-1000 pb-20">
      <header className="space-y-4">
        <div className="flex items-center space-x-3 text-[10px] font-bold tracking-[0.4em] text-indigo-400 uppercase">
          <div className="w-4 h-[1px] bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
          Protocol: KIND-04-TRANSMIT
        </div>
        <h2 className="text-5xl font-bold tracking-tighter text-white">Broadcast Mission</h2>
        <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-lg italic">
          Describe your challenge to the community. Encrypted telemetry ensures your mission is visible to high-tier neighbors instantly.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <KINDCard title="Visual Payload" footer="MANDATORY: MIN 1 PHOTO OR 15s VIDEO">
            <div className="grid grid-cols-2 gap-6 mb-8">
              <button className="aspect-video sleek-glass border-dashed border-2 flex flex-col items-center justify-center text-slate-500 hover:text-indigo-400 hover:border-indigo-500/50 transition-all cursor-pointer group rounded-3xl bg-white/2">
                <Camera className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-widest font-display">Capture Data</span>
              </button>
              <button className="aspect-video sleek-glass border-dashed border-2 flex flex-col items-center justify-center text-slate-500 hover:text-purple-400 hover:border-purple-500/50 transition-all cursor-pointer group rounded-3xl bg-white/2">
                <Video className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-widest font-display">Record Stream</span>
              </button>
            </div>

            <div className="space-y-6">
              <div className="group">
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] mb-3 block text-slate-500 group-focus-within:text-indigo-400 transition-colors">Mission Designation</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="E.G., CRITICAL ELECTRICAL FAULT IN SECTOR 4"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs focus:outline-none focus:border-indigo-500/50 hover:border-white/20 uppercase font-bold text-white transition-all shadow-inner"
                />
              </div>
              
              <div className="group">
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] mb-3 block text-slate-500 group-focus-within:text-indigo-400 transition-colors">Incident Briefing</label>
                <textarea 
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="DESCRIBE THE PROBLEM IN DETAIL. LIST TOOLS AVAILABLE ON SITE..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs focus:outline-none focus:border-indigo-500/50 hover:border-white/20 uppercase font-medium text-white transition-all shadow-inner"
                />
              </div>
            </div>
          </KINDCard>

          <KINDCard title="Classification / Sector Mapping">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {SKILL_TAGS.map(tag => (
                <button 
                  key={tag}
                  onClick={() => setCategory(tag)}
                  className={cn(
                    "px-4 py-3 border rounded-xl text-[10px] font-bold transition-all uppercase tracking-widest",
                    category === tag 
                      ? "bg-indigo-500 border-indigo-400 text-white shadow-lg shadow-indigo-500/20" 
                      : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
                  )}
                >
                  {tag.replace('#', '')}
                </button>
              ))}
            </div>
          </KINDCard>
        </div>

        <div className="space-y-8">
          <KINDCard title="Escrow Allocation" accent>
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-end mb-4 px-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">Bounty Pool</p>
                  <p className="text-3xl font-bold tracking-tighter text-white">{formatCurrency(bounty)}</p>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="200" 
                  step="5"
                  value={bounty}
                  onChange={(e) => setBounty(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between mt-3 text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono">
                  <span>MIN: 10 KIND</span>
                  <span>MAX: 200 KIND</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10">
                  <ShieldCheck className="w-4 h-4 text-indigo-400 animate-pulse shrink-0" />
                  <p className="text-[10px] leading-relaxed text-slate-400 font-medium uppercase tracking-tight">
                    <span className="text-white font-bold">Safe Lock:</span> Bounty secured in P2P escrow until mission verification.
                  </p>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-purple-500/5 rounded-2xl border border-purple-500/10">
                  <Info className="w-4 h-4 text-purple-400 shrink-0" />
                  <p className="text-[10px] leading-relaxed text-slate-400 font-medium uppercase tracking-tight">
                    <span className="text-white font-bold">Priority:</span> Level 4 broadcast active at current bounty.
                  </p>
                </div>
              </div>

              <KINDButton 
                variant="secondary"
                className="w-full h-15 rounded-2xl flex items-center justify-center group text-sm font-bold" 
                onClick={handleSubmit}
                disabled={loading || !title || !description}
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                  <>
                    Transmit Protocol
                    <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </KINDButton>
            </div>
          </KINDCard>

          <div className="sleek-glass p-6 rounded-3xl border-dashed border-2 border-white/5 opacity-50">
             <div className="flex space-x-3 items-start">
              <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
              <p className="text-[10px] leading-relaxed text-slate-400 font-medium italic">
                Encryption active. Your mission dossier is only visible to verified community nodes within your proximity radius.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


