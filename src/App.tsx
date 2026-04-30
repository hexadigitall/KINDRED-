import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import Navigation from './components/Navigation';
import DashboardView from './components/Dashboard';
import TaskFeedView from './components/TaskFeed';
import CreateTaskView from './components/CreateTask';
import TaskDetailsView from './components/TaskDetails';
import { auth, db, signIn, handleFirestoreError, OperationType } from './services/firebase';
import { UserProfile } from './types';
import { KINDButton } from './components/ui/KIND';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        
        const unsubscribeProfile = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) {
            setUser(docSnap.data() as UserProfile);
          } else {
            const newUser: any = {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName,
              photoURL: firebaseUser.photoURL,
              skills: [],
              balance: 10,
              tasksCompleted: 0,
              tier: 'Apprentice',
              createdAt: serverTimestamp(),
            };
            setDoc(userRef, newUser).catch(e => handleFirestoreError(e, OperationType.WRITE, `users/${firebaseUser.uid}`));
            setUser(newUser);
          }
          setLoading(false);
        }, (error) => {
          handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
        });

        return () => unsubscribeProfile();
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0F1115]">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-500/20 rounded-full" />
          <div className="absolute top-0 w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-sleek-bg p-6 relative overflow-hidden">
        <div className="fixed inset-0 dashboard-grid pointer-events-none opacity-20" />
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-500/10 blur-[150px] rounded-full" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-purple-500/10 blur-[150px] rounded-full" />
        
        <div className="z-10 text-center space-y-12 max-w-lg">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 text-[10px] uppercase font-bold tracking-[0.5em] text-indigo-400 mb-2">
              <div className="w-10 h-[1px] bg-indigo-500" />
              <span>Neighbor Protocol Node</span>
            </div>
            <h1 className="text-8xl font-bold tracking-tighter text-white">KINDRED</h1>
            <p className="text-slate-400 text-sm font-medium leading-relaxed tracking-widest uppercase italic max-w-xs mx-auto">
              Skills for Life. Currency for Community. Decentralized Support.
            </p>
          </div>

          <div className="sleek-glass p-12 space-y-8 rounded-[2.5rem] border-white/5 relative group">
            <p className="text-slate-300 text-base leading-relaxed font-display px-4">
              Join our decentralized neighborhood. Give help, earn <span className="text-indigo-400 font-bold">$KIND</span>, and build community resilience.
            </p>
            <KINDButton variant="secondary" onClick={signIn} className="w-full h-16 text-lg rounded-2xl group relative overflow-hidden">
              <span className="relative z-10 font-bold tracking-widest text-[11px] uppercase">Access Terminal</span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </KINDButton>
          </div>
          
          <p className="text-[9px] text-slate-500 uppercase font-bold tracking-[0.2em]">
            Verified new connection nodes receive <span className="text-indigo-300">10 $KIND</span> fuel tokens.
          </p>
        </div>
      </div>
    );
  }

  const renderView = () => {
    if (selectedTask) {
      return <TaskDetailsView onBack={() => setSelectedTask(null)} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <DashboardView onSelectTask={setSelectedTask} />;
      case 'feed':
        return <TaskFeedView onSelectTask={setSelectedTask} />;
      case 'create':
        return <CreateTaskView onSuccess={() => setActiveTab('feed')} />;
      case 'court':
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
            <h2 className="text-2xl font-black italic opacity-20 uppercase tracking-tighter">Community Court Locked</h2>
            <p className="text-xs font-mono opacity-40 uppercase">Aspiration Requirement: Journeyman (1,000 $KIND Earned)</p>
          </div>
        );
      case 'profile':
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
            <h2 className="text-2xl font-black italic opacity-20 uppercase tracking-tighter">Hero Showcase Protocol</h2>
            <p className="text-xs font-mono opacity-40 uppercase">User Hero Data Interface Under Construction</p>
          </div>
        );
      default:
        return <DashboardView onSelectTask={setSelectedTask} />;
    }
  };

  return (
    <div className="flex bg-kind-paper min-h-screen">
      <Navigation 
        user={user} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
      
      <main className="flex-1 ml-64 p-12 relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="fixed inset-0 ml-64 dashboard-grid pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
