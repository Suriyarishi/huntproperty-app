// GuardsDirectoryScreen.tsx — Campus Guards & Security Directory (2026 Clean UI/UX)
// Simplified & Neatly Chunked: Only Important Details (Prägnanz & Hick's Law)
// Inside (On Duty by Gate) & Outside (Off Duty Guards & Supervisors)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Phone,
  Search,
  X,
  Radio,
  Check,
  Mic,
  MicOff,
  Volume2,
  PhoneOff
} from 'lucide-react';
import { HoodStatusBar } from './design-system/HoodStatusBar';
import { HoodBottomNav } from './design-system/HoodBottomNav';
import { triggerHaptic } from './design-system/HoodTokens';

export interface GuardItem {
  id: string;
  name: string;
  role: string;
  assignedGate: string;
  phone: string;
  avatar: string;
  status: 'INSIDE' | 'OUTSIDE';
}

export const GuardsDirectoryScreen: React.FC = () => {
  const navigate = useNavigate();

  // Active Tab: INSIDE vs OUTSIDE (Exact from reference screenshots)
  const [activeTab, setActiveTab] = useState<'INSIDE' | 'OUTSIDE'>('INSIDE');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCallingGuard, setActiveCallingGuard] = useState<GuardItem | null>(null);
  const [isCallingConnected, setIsCallingConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Guards Data (Only Important Details — Clean & Minimalist)
  const guardsData: GuardItem[] = [
    // ──────────────── INSIDE GUARDS (On Duty by Gate) ────────────────
    {
      id: 'g1',
      name: 'Admin',
      role: 'Gate 1 Incharge',
      assignedGate: 'GATE NO-1',
      phone: '+91 80 4912 0001',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'INSIDE'
    },
    {
      id: 'g2',
      name: 'Ram Singh',
      role: 'Main Barrier Guard',
      assignedGate: 'GATE NO-1',
      phone: '+91 80 4912 0002',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'INSIDE'
    },
    {
      id: 'g3',
      name: 'Suresh B',
      role: 'South Gate Security',
      assignedGate: 'GATE NO-2',
      phone: '+91 80 4912 0003',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'INSIDE'
    },
    {
      id: 'g4',
      name: 'Campus Control Desk',
      role: '24x7 Central Intercom',
      assignedGate: 'CLUBHOUSE & DESK',
      phone: '+91 80 4912 0000',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'INSIDE'
    },

    // ──────────────── OUTSIDE GUARDS (Exact 10 from Reference Image) ────────────────
    {
      id: 'o1',
      name: 'Amit',
      role: 'Security Guard',
      assignedGate: 'Off Campus',
      phone: '+91 98450 11001',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'OUTSIDE'
    },
    {
      id: 'o2',
      name: 'Atul night supervisior',
      role: 'Night Supervisor',
      assignedGate: 'Campus Supervisor',
      phone: '+91 98450 11002',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'OUTSIDE'
    },
    {
      id: 'o3',
      name: 'BIJENDER SINGH',
      role: 'Security Officer',
      assignedGate: 'Main Gate Relief',
      phone: '+91 98450 11003',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'OUTSIDE'
    },
    {
      id: 'o4',
      name: 'Bijendra Kumar suoervisior',
      role: 'Area Supervisor',
      assignedGate: 'Field Patrol',
      phone: '+91 98450 11004',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'OUTSIDE'
    },
    {
      id: 'o5',
      name: 'Bijendra Kumar suoervisior',
      role: 'Operations Supervisor',
      assignedGate: 'Field Patrol',
      phone: '+91 98450 11005',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'OUTSIDE'
    },
    {
      id: 'o6',
      name: 'Brijendra Singh',
      role: 'Patrol Guard',
      assignedGate: 'Perimeter Security',
      phone: '+91 98450 11006',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'OUTSIDE'
    },
    {
      id: 'o7',
      name: 'Devendra Singh',
      role: 'CCTV Operator',
      assignedGate: 'Control Room',
      phone: '+91 98450 11007',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'OUTSIDE'
    },
    {
      id: 'o8',
      name: 'jitender kumar',
      role: 'Relief Guard',
      assignedGate: 'Gate 2 Relief',
      phone: '+91 98450 11008',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'OUTSIDE'
    },
    {
      id: 'o9',
      name: 'Jitender Pradhan Ji',
      role: 'Chief Security Incharge',
      assignedGate: 'Security Office',
      phone: '+91 98450 11009',
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'OUTSIDE'
    },
    {
      id: 'o10',
      name: 'Jitendra Kumar',
      role: 'Concierge Guard',
      assignedGate: 'Tower Lobby',
      phone: '+91 98450 11010',
      avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=150&h=150&q=80',
      status: 'OUTSIDE'
    }
  ];

  // Toast Helper
  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };
  // Filter Guards by Tab & Search
  const filteredGuards = guardsData.filter((guard) => {
    const matchesTab = guard.status === activeTab;
    const matchesSearch =
      !searchQuery ||
      guard.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guard.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guard.assignedGate.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Group Inside Guards by Gate
  const insideGates = Array.from(new Set(filteredGuards.map((g) => g.assignedGate)));

  // Initiate In-App Call
  const handleStartCall = (guard: GuardItem) => {
    triggerHaptic('medium');
    setActiveCallingGuard(guard);
    setIsCallingConnected(false);
    setIsMuted(false);
    setIsSpeaker(true);

    setTimeout(() => {
      setIsCallingConnected(true);
    }, 1600);
  };

  const handleEndCall = () => {
    setActiveCallingGuard(null);
    setIsCallingConnected(false);
    showToast('Call ended');
  };

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      {/* ======================================================== */}
      {/* 1. TOP HEADER (Clean, Minimalist & Focused)              */}
      {/* ======================================================== */}
      <header className="px-4 py-3 bg-white border-b border-slate-100 flex items-center justify-between shrink-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/hunthood/visitors')}
            className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-800 transition-colors cursor-pointer -ml-1"
          >
            <ChevronLeft size={24} strokeWidth={2.4} />
          </button>
          <h1 className="text-base font-bold text-gray-900 tracking-tight">
            Guards Directory
          </h1>
        </div>
      </header>

      {/* ======================================================== */}
      {/* 2. TAB SWITCHER (Exact INSIDE | OUTSIDE Tabs)            */}
      {/* ======================================================== */}
      <div className="bg-white border-b border-slate-200/80 px-4 shrink-0">
        <div className="flex">
          
          {/* INSIDE TAB */}
          <button
            onClick={() => {
              triggerHaptic('selection');
              setActiveTab('INSIDE');
            }}
            className={`flex-1 py-3 text-center text-xs font-bold tracking-wider uppercase transition-all relative cursor-pointer ${
              activeTab === 'INSIDE'
                ? 'text-[#E4002B]'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <span>INSIDE</span>
            {activeTab === 'INSIDE' && (
              <motion.div
                layoutId="tabUnderline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E4002B]"
              />
            )}
          </button>

          {/* OUTSIDE TAB */}
          <button
            onClick={() => {
              triggerHaptic('selection');
              setActiveTab('OUTSIDE');
            }}
            className={`flex-1 py-3 text-center text-xs font-bold tracking-wider uppercase transition-all relative cursor-pointer ${
              activeTab === 'OUTSIDE'
                ? 'text-[#E4002B]'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <span>OUTSIDE</span>
            {activeTab === 'OUTSIDE' && (
              <motion.div
                layoutId="tabUnderline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E4002B]"
              />
            )}
          </button>

        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. SEARCH BAR (Neat & Clean Input)                       */}
      {/* ======================================================== */}
      <div className="px-4 py-2.5 bg-white border-b border-slate-100 shrink-0">
        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guards by name or gate..."
            className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-medium text-gray-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9384]/20 focus:border-[#0E9384]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. GUARDS DIRECTORY LIST (Spacious & Zero Visual Noise)   */}
      {/* ======================================================== */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-3 space-y-4 pb-28" style={{ scrollbarWidth: 'none' }}>
        
        {/* ── TAB 1: INSIDE GUARDS (Grouped by Gate) ── */}
        {activeTab === 'INSIDE' && (
          <div className="space-y-4">
            {insideGates.map((gate) => {
              const gateGuards = filteredGuards.filter((g) => g.assignedGate === gate);
              if (gateGuards.length === 0) return null;

              return (
                <div key={gate} className="space-y-2">
                  
                  {/* Gate Group Header (Clean & Minimalist) */}
                  <div className="pt-1 px-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                      {gate}
                    </span>
                  </div>

                  {/* Clean Guard Cards */}
                  <div className="space-y-2">
                    {gateGuards.map((guard) => (
                      <div
                        key={guard.id}
                        className="bg-white rounded-2xl p-3.5 shadow-2xs border border-slate-200/80 flex items-center justify-between gap-3 hover:border-slate-300 transition-all"
                      >
                        {/* Left: Avatar + Guard Info */}
                        <div className="flex items-center gap-3 min-w-0">
                          
                          {/* Avatar with Status Ring */}
                          <div className="relative shrink-0">
                            <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                              <img
                                src={guard.avatar}
                                alt={guard.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
                          </div>

                          {/* Name & Role (Clean Single Line, No Clutter) */}
                          <div className="min-w-0">
                            <h4 className="text-sm font-bold text-gray-900 truncate leading-snug">
                              {guard.name}
                            </h4>
                            <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                              {guard.role}
                            </p>
                          </div>

                        </div>

                        {/* Right: Dedicated Call Button */}
                        <button
                          onClick={() => handleStartCall(guard)}
                          className="h-9 px-4 rounded-full bg-[#0E9384] hover:bg-[#0b776a] active:scale-95 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs cursor-pointer shrink-0 transition-all"
                          title="Call Guard"
                        >
                          <Phone size={13} strokeWidth={2.4} />
                          <span>Call</span>
                        </button>

                      </div>
                    ))}
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* ── TAB 2: OUTSIDE GUARDS (Exact 10 from Reference Screen) ── */}
        {activeTab === 'OUTSIDE' && (
          <div className="space-y-2">
            
            <div className="pt-1 px-1 pb-0.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                Off-Duty & Supervisors
              </span>
            </div>

            {filteredGuards.map((guard) => (
              <div
                key={guard.id}
                className="bg-white rounded-2xl p-3.5 shadow-2xs border border-slate-200/80 flex items-center justify-between gap-3 hover:border-slate-300 transition-all"
              >
                {/* Left: Avatar + Guard Info */}
                <div className="flex items-center gap-3 min-w-0">
                  
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                      <img
                        src={guard.avatar}
                        alt={guard.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-slate-300 border-2 border-white" />
                  </div>

                  {/* Name & Role */}
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-gray-900 truncate leading-snug">
                      {guard.name}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                      {guard.role}
                    </p>
                  </div>

                </div>

                {/* Right: Call Button */}
                <button
                  onClick={() => handleStartCall(guard)}
                  className="h-9 px-4 rounded-full bg-slate-100 hover:bg-[#0E9384] text-slate-700 hover:text-white active:scale-95 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shrink-0 border border-slate-200/60"
                  title={`Call ${guard.name}`}
                >
                  <Phone size={13} strokeWidth={2.4} />
                  <span>Call</span>
                </button>

              </div>
            ))}

          </div>
        )}

        {/* Empty Search State */}
        {filteredGuards.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200 p-6 space-y-2">
            <h4 className="text-xs font-bold text-gray-900">No guards found</h4>
            <p className="text-[11px] text-slate-500">
              No results matching '{searchQuery}'
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold mt-1 cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        )}

      </main>

      {/* ======================================================== */}
      {/* 5. IN-APP CALLING OVERLAY                                */}
      {/* ======================================================== */}
      <AnimatePresence>
        {activeCallingGuard && (
          <div className="fixed inset-0 z-60 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4">
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              className="w-full max-w-sm bg-slate-900 text-white rounded-t-[32px] sm:rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center relative border border-slate-800"
            >
              {/* Close */}
              <button
                onClick={handleEndCall}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>

              {/* Status Header */}
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                  {isCallingConnected ? 'CONNECTED · HIGH DEFINITION VOIP' : 'CONNECTING TO GUARD POST...'}
                </span>
              </div>

              {/* Guard Avatar */}
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-slate-700 shadow-xl mx-auto my-1">
                <img
                  src={activeCallingGuard.avatar}
                  alt={activeCallingGuard.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Guard Details */}
              <div className="mt-3 space-y-0.5">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {activeCallingGuard.name}
                </h3>
                <p className="text-xs font-medium text-slate-400">
                  {activeCallingGuard.role} · {activeCallingGuard.assignedGate}
                </p>
                <p className="text-xs font-mono text-emerald-400 font-bold pt-1">
                  {activeCallingGuard.phone}
                </p>
              </div>

              {/* In-Call Controls */}
              <div className="grid grid-cols-3 gap-3 w-full mt-6 pt-4 border-t border-slate-800">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`h-12 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                    isMuted ? 'bg-amber-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {isMuted ? <MicOff size={16} /> : <Mic size={16} />}
                  <span className="text-[10px] font-bold">{isMuted ? 'Muted' : 'Mute'}</span>
                </button>

                <button
                  onClick={() => setIsSpeaker(!isSpeaker)}
                  className={`h-12 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                    isSpeaker ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Volume2 size={16} />
                  <span className="text-[10px] font-bold">{isSpeaker ? 'Speaker' : 'Earpiece'}</span>
                </button>

                <button
                  onClick={() => showToast(`Sent buzzer alert to ${activeCallingGuard.name}`)}
                  className="h-12 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all"
                >
                  <Radio size={16} />
                  <span className="text-[10px] font-bold">Buzzer</span>
                </button>
              </div>

              {/* End Call Button */}
              <div className="w-full mt-5">
                <button
                  onClick={handleEndCall}
                  className="w-full h-11 rounded-xl bg-[#E4002B] hover:bg-red-700 active:scale-95 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-all"
                >
                  <PhoneOff size={16} />
                  <span>End Call</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 6. TOAST NOTIFICATION                                   */}
      {/* ======================================================== */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 left-4 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-medium"
          >
            <div className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <Check size={10} strokeWidth={3} />
            </div>
            <span className="flex-1">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 7. SIGNATURE BOTTOM NAVIGATION                           */}
      {/* ======================================================== */}
      <HoodBottomNav />

    </div>
  );
};
