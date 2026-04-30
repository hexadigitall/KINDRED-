import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Video, 
  MessageCircle, 
  ShieldAlert, 
  CheckCircle2, 
  MapPin, 
  Clock,
  ArrowLeft,
  Lock,
  PauseCircle,
  HelpCircle
} from 'lucide-react';
import { KINDCard, KINDButton } from '@/src/components/ui/KIND';
import { formatCurrency } from '@/src/lib/utils';

export default function TaskDetailsView({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'CHAT' | 'VIDEO'>('CHAT');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-700 pb-20">
      <header className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center text-[10px] font-bold uppercase tracking-[0.4em] text-slate-500 hover:text-indigo-400 transition-all group"
        >
          <ArrowLeft className="w-3 h-3 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Feed
        </button>
        <div className="flex items-center space-x-3">
          <div className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-[9px] font-bold text-indigo-400 uppercase rounded-full tracking-[0.2em] shadow-[0_0_10px_rgba(99,102,241,0.1)]">
            Active Encryption Protocol
          </div>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative aspect-video sleek-glass rounded-[2rem] bg-sleek-bg group overflow-hidden border-white/5">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
            
            {/* HUD Overlay */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="flex space-x-3">
                  <div className="sleek-glass px-4 py-2 rounded-xl flex items-center bg-black/40 backdrop-blur-md">
                    <div className="w-2 h-2 rounded-full bg-red-500 mr-3 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                    <span className="text-[10px] font-mono text-white tracking-widest uppercase">REC 00:12:45 / PROXIMITY_LOCK</span>
                  </div>
                </div>
                <div className="bg-white text-[#0F1115] px-4 py-2 font-bold text-[10px] rounded-xl uppercase hover:bg-indigo-400 hover:text-white transition-all cursor-pointer shadow-xl tracking-widest">
                  Thermal Mapping
                </div>
              </div>
              
              <div className="flex justify-center">
                <div className="sleek-glass backdrop-blur-2xl px-10 py-5 border-white/10 rounded-[2rem] flex items-center space-x-12 bg-black/40">
                  <button className="text-slate-400 hover:text-indigo-400 transition-all hover:scale-110"><Video className="w-6 h-6" /></button>
                  <button className="text-slate-400 hover:text-white transition-colors relative">
                    <MessageCircle className="w-6 h-6" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-500 rounded-full border border-black" />
                  </button>
                  <div className="w-[1px] h-8 bg-white/10" />
                  <button className="bg-red-500 p-3 rounded-2xl text-white hover:scale-110 hover:shadow-lg hover:shadow-red-500/20 transition-all"><ShieldAlert className="w-6 h-6" /></button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <KINDButton 
              variant={activeTab === 'CHAT' ? 'primary' : 'ghost'}
              className="h-14 rounded-2xl shadow-indigo-500/5 group"
              onClick={() => setActiveTab('CHAT')}
            >
              <div className="flex items-center">
                <MessageCircle className="w-4 h-4 mr-3" />
                C-14 Secured Channel
              </div>
            </KINDButton>
            <KINDButton 
              variant={activeTab === 'VIDEO' ? 'primary' : 'ghost'}
              className="h-14 rounded-2xl shadow-indigo-500/5 group"
              onClick={() => setActiveTab('VIDEO')}
            >
              <div className="flex items-center">
                <Video className="w-4 h-4 mr-3" />
                RTC Visual Guidance
              </div>
            </KINDButton>
          </div>

          <KINDCard title="Node Transmission" footer="VERIFIED ENCRYPTED CHANNEL / 4096-BIT">
            <div className="h-80 flex flex-col justify-end space-y-6 pb-2">
              <div className="flex flex-col items-start max-w-[85%] animate-in slide-in-from-left-4 duration-500">
                <div className="sleek-glass bg-white/5 border-white/10 p-5 rounded-2xl rounded-bl-none text-[13px] leading-relaxed text-slate-200">
                  I'm on site at the junction box. I have my multimeter and insulated pliers. What's the first test point?
                </div>
                <span className="text-[9px] text-slate-500 font-bold mt-2 uppercase tracking-widest ml-1">SEEKER NODE • 14:12 GMT</span>
              </div>
              <div className="flex flex-col items-end max-w-[85%] self-end animate-in slide-in-from-right-4 duration-500">
                <div className="bg-indigo-500 p-5 rounded-2xl rounded-br-none text-[13px] leading-relaxed text-white shadow-xl shadow-indigo-500/20 font-medium">
                  Understood. Set the meter to 600V AC. Check the continuity between the main bus and the lower breaker terminals. Be extremely careful.
                </div>
                <span className="text-[9px] text-indigo-400 font-bold mt-2 uppercase tracking-widest mr-1 text-right">EXPERT NODE • 14:14 GMT</span>
              </div>
            </div>
            <div className="mt-8 flex bg-white/5 sleek-glass p-1.5 rounded-2xl border-white/10">
              <input 
                type="text" 
                placeholder="TRANSMIT GUIDANCE TO NODE..."
                className="flex-1 bg-transparent px-6 py-3 text-xs font-bold focus:outline-none text-white placeholder:text-slate-500 uppercase tracking-widest"
              />
              <KINDButton variant="secondary" className="px-8 rounded-xl">SEND</KINDButton>
            </div>
          </KINDCard>
        </div>

        <div className="space-y-8">
          <KINDCard title="Mission Allocation" accent>
            <div className="space-y-6">
              <div className="p-6 sleek-glass border-white/10 space-y-4 rounded-[2rem] bg-indigo-500/5">
                <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-[0.3em] text-indigo-300">
                  <span>Escrow Allocation</span>
                  <Lock className="w-3.5 h-3.5" />
                </div>
                <p className="text-4xl font-bold tracking-tighter text-white">SECURED</p>
                <div className="h-1.5 bg-white/5 rounded-full w-full overflow-hidden">
                  <motion.div 
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="h-full w-1/3 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Amount</p>
                  <p className="text-[13px] font-bold text-white tracking-widest">{formatCurrency(25)} KIND</p>
                </div>
              </div>

              <div className="space-y-3">
                <KINDButton variant="secondary" className="w-full h-15 rounded-2xl flex items-center justify-center font-bold tracking-[0.1em] text-sm shadow-indigo-500/10">
                  <CheckCircle2 className="w-5 h-5 mr-3" /> Broadcast Complete
                </KINDButton>
                <KINDButton variant="ghost" className="w-full h-14 rounded-2xl border border-white/5 text-slate-400 hover:text-white flex items-center justify-center group text-[11px] font-bold tracking-widest uppercase">
                  <PauseCircle className="w-5 h-5 mr-3 group-hover:rotate-180 transition-transform duration-700" /> Open Discrepancy Case
                </KINDButton>
              </div>
            </div>
          </KINDCard>

          <KINDCard title="Safety & Trust" footer="NEIGHBOR PROTECTION PROTOCOL 4.2">
            <div className="space-y-5">
              <div className="flex gap-4 p-4 sleek-glass border-red-500/20 bg-red-500/5 rounded-2xl">
                <ShieldAlert className="w-6 h-6 text-red-500 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-red-400">SOS Vector Locked</p>
                  <p className="text-[10px] leading-relaxed mt-1 text-slate-400 font-medium">
                    Geofencing active. Your emergency beacon is ready to broadcast to local authority nodes if the safety perimeter is breached.
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Biometric Verification</p>
                  <CheckCircle2 className="w-4 h-4 text-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Neutral Ground Protocol</p>
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                </div>
                <div className="flex items-center justify-between opacity-30">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 italic">Witness Node Assigned</p>
                  <div className="w-4 h-4 border-2 border-slate-500 rounded-full" />
                </div>
              </div>
            </div>
          </KINDCard>
        </div>
      </div>
    </div>
  );
}
