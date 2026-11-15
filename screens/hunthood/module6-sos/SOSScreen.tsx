// SOSScreen.tsx — Module 6: SOS & Panic System (2026 High-Fidelity UI/UX)
// 6.1 One-Touch SOS Alert (Security, Medical, Fire), 6.2 Guard Dispatch Tracking, 6.3 Family Safety Sync
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ShieldAlert,
  PhoneCall,
  MapPin,
  Users,
  CheckCircle2,
  Radio,
  Flame,
  HeartPulse,
  Phone,
  Share2,
  X,
  Check,
  Shield,
  Clock,
  Mic,
  Activity,
  User,
  Heart
} from 'lucide-react';
import { HoodStatusBar } from '../design-system/HoodStatusBar';
import { HoodHeader } from '../design-system/HoodHeader';
import { HoodBottomNav } from '../design-system/HoodBottomNav';
import { triggerHaptic } from '../design-system/HoodTokens';

export const SOSScreen: React.FC = () => {
  const [sosState, setSosState] = useState<'idle' | 'countdown' | 'triggered'>('idle');
  const [countdown, setCountdown] = useState(5);
  const [sosType, setSosType] = useState<'general' | 'medical' | 'fire'>('general');
  const [locationSharing, setLocationSharing] = useState(true);
  const [isIntercomActive, setIsIntercomActive] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [callingPerson, setCallingPerson] = useState<{ name: string; phone: string } | null>(null);

  const EMERGENCY_TYPES = [
    { id: 'general', label: 'Security Threat', sub: 'Prowler / Intrusion', icon: ShieldAlert, color: '#EF4444', bg: '#FEE2E2' },
    { id: 'medical', label: 'Medical Emergency', sub: 'Doctor & Ambulance', icon: HeartPulse, color: '#2563EB', bg: '#EFF6FF' },
    { id: 'fire', label: 'Fire Hazard', sub: 'Extinguisher & Brigade', icon: Flame, color: '#EA580C', bg: '#FFEDD5' },
  ];

  const FAMILY_MEMBERS = [
    { name: 'Priya Sharma (Wife)', phone: '+91 98765 11111', status: 'GPS Sync Active · Home (Tower B)', battery: '84%' },
    { name: 'Dr. Suresh Sharma (Brother)', phone: '+91 98765 22222', status: 'Emergency Contact #2 · 4 km away', battery: '62%' },
  ];

  const RESIDENT_MEDICAL_INFO = {
    bloodGroup: 'O+ Positive',
    allergies: 'Penicillin (Severe)',
    unit: 'Tower B · Flat 402',
    society: 'Prestige Palm Heights'
  };

  useEffect(() => {
    let timer: any;
    if (sosState === 'countdown' && countdown > 0) {
      triggerHaptic('medium');
      timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    } else if (sosState === 'countdown' && countdown === 0) {
      triggerHaptic('error');
      setSosState('triggered');
    }
    return () => clearTimeout(timer);
  }, [sosState, countdown]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const startPanic = (type: 'general' | 'medical' | 'fire') => {
    triggerHaptic('heavy');
    setSosType(type);
    setCountdown(5);
    setSosState('countdown');
  };

  const cancelPanic = () => {
    triggerHaptic('light');
    setSosState('idle');
    setCountdown(5);
    setIsIntercomActive(false);
    showToast('Emergency alarm canceled. All clear broadcasted to gate.');
  };

  return (
    <div className="flex flex-col h-full bg-[#F4FAF8] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      <HoodHeader
        title="SOS Emergency Panic"
        subtitle="Instant Guard, Police & Family Dispatch"
        backRoute="/hunthood"
      />

      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4 pb-28" style={{ scrollbarWidth: 'none' }}>
        
        {/* ============================================================ */}
        {/* 6.1 COUNTDOWN STATE                                          */}
        {/* ============================================================ */}
        {sosState === 'countdown' && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gradient-to-b from-rose-600 to-rose-700 text-white rounded-3xl p-6 text-center space-y-4 shadow-xl shadow-rose-600/30 border border-rose-500"
          >
            <div className="w-16 h-16 rounded-full bg-white/20 mx-auto flex items-center justify-center animate-pulse">
              <Radio size={32} className="text-white" />
            </div>

            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-rose-200">
                Triggering Emergency Alarm in
              </span>
              <div className="text-6xl font-black font-mono my-2 tracking-tight">{countdown}</div>
              <p className="text-xs text-rose-100">
                Broadcasting high-priority alarm to Gate 1 security booth, Tower B warden, and emergency contacts.
              </p>
            </div>

            <button
              onClick={cancelPanic}
              className="w-full h-11 bg-white text-rose-700 hover:bg-rose-50 font-black text-xs rounded-2xl shadow-lg active:scale-95 cursor-pointer transition-all"
            >
              Cancel Alarm (False Trigger)
            </button>
          </motion.div>
        )}

        {/* ============================================================ */}
        {/* 6.2 TRIGGERED ACTIVE ALARM STATE                             */}
        {/* ============================================================ */}
        {sosState === 'triggered' && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 text-white rounded-3xl p-5 text-center space-y-4 border-2 border-rose-500 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="w-14 h-14 bg-rose-600 text-white rounded-2xl mx-auto flex items-center justify-center animate-bounce shadow-lg shadow-rose-600/40">
              <ShieldAlert size={30} />
            </div>

            <div>
              <span className="text-[10px] font-black uppercase tracking-wider bg-rose-500/30 text-rose-300 px-3 py-1 rounded-full border border-rose-500/30">
                Emergency Siren Active · Unit B-402
              </span>
              <h3 className="text-base font-black text-white mt-2">Security Guards Dispatched</h3>
              <p className="text-xs text-slate-300 mt-1">
                Guard Ramesh & Rapid Response Unit 1 are on the way.
              </p>
            </div>

            {/* Live ETA Card */}
            <div className="bg-white/10 rounded-2xl p-3.5 border border-white/10 text-left space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">Estimated Arrival:</span>
                <span className="font-mono font-black text-emerald-400 text-sm">Under 65 Seconds</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">Target Location:</span>
                <span className="font-bold text-white">Tower B · 4th Floor · Flat 402</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">Family Notification:</span>
                <span className="font-bold text-emerald-400">SMS & GPS Coordinates Sent</span>
              </div>
            </div>

            {/* Intercom Action */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setIsIntercomActive(!isIntercomActive);
                  showToast(isIntercomActive ? 'Intercom muted' : 'Connected to Guard Walkie-Talkie Channel 2');
                }}
                className={`flex-1 h-10 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  isIntercomActive
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white/15 hover:bg-white/20 text-white border border-white/20'
                }`}
              >
                <Mic size={14} className={isIntercomActive ? 'animate-pulse' : ''} />
                <span>{isIntercomActive ? 'Intercom Live' : 'Talk to Guard'}</span>
              </button>

              <button
                onClick={cancelPanic}
                className="px-4 h-10 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                All Clear
              </button>
            </div>
          </motion.div>
        )}

        {/* ============================================================ */}
        {/* 6.3 IDLE STATE — MAIN PANIC HUB                              */}
        {/* ============================================================ */}
        {sosState === 'idle' && (
          <div className="space-y-4">
            {/* Giant Panic Beacon Card */}
            <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-xs text-center space-y-4">
              <div>
                <h3 className="text-sm font-black text-slate-900">One-Touch Instant Panic Trigger</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tap to sound siren, alert security desk & share flat location
                </p>
              </div>

              {/* Giant Panic Beacon (Fitts's Law Target) */}
              <div className="py-2 flex justify-center">
                <motion.button
                  whileTap={{ scale: 0.93 }}
                  onClick={() => startPanic('general')}
                  className="w-36 h-36 rounded-full bg-gradient-to-b from-[#EF4444] to-[#B91C1C] text-white flex flex-col items-center justify-center shadow-xl shadow-rose-500/35 cursor-pointer border-4 border-rose-100 active:brightness-110 relative"
                >
                  <AlertTriangle size={42} strokeWidth={2.4} />
                  <span className="font-black text-sm tracking-wider uppercase mt-1">SOS PANIC</span>
                </motion.button>
              </div>

              {/* 3 Dedicated Emergency Categories */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                {EMERGENCY_TYPES.map(t => (
                  <button
                    key={t.id}
                    onClick={() => startPanic(t.id as any)}
                    className="p-2.5 rounded-2xl border border-slate-100 hover:border-slate-200 bg-slate-50/70 flex flex-col items-center gap-1.5 text-center transition-all cursor-pointer active:scale-95 hover:bg-white"
                  >
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: t.bg, color: t.color }}
                    >
                      <t.icon size={16} strokeWidth={2.4} />
                    </div>
                    <div>
                      <span className="text-[11px] font-black text-slate-900 block leading-tight">{t.label}</span>
                      <span className="text-[9px] text-slate-400 font-medium block mt-0.5">{t.sub}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Family Safety Circle & Geofence Sync */}
            <div className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center font-bold">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">Family Geofence Safety Sync</h4>
                    <p className="text-[10px] text-slate-500">Auto-notifies family if emergency is triggered</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const next = !locationSharing;
                    setLocationSharing(next);
                    showToast(next ? 'Family live safety sync enabled' : 'Family safety sync paused');
                  }}
                  className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                    locationSharing ? 'bg-[#00C058]' : 'bg-slate-300'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow-xs ${
                    locationSharing ? 'right-0.5' : 'left-0.5'
                  }`} />
                </button>
              </div>

              <div className="space-y-2 pt-1 border-t border-slate-100">
                {FAMILY_MEMBERS.map((fm, i) => (
                  <div key={i} className="p-3 bg-slate-50/70 rounded-2xl flex items-center justify-between text-xs border border-slate-100/80">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h5 className="font-black text-slate-900 text-xs">{fm.name}</h5>
                        <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">
                          {fm.battery}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5">{fm.phone} · {fm.status}</p>
                    </div>

                    <button
                      onClick={() => setCallingPerson({ name: fm.name, phone: fm.phone })}
                      className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100 cursor-pointer shadow-2xs"
                    >
                      <Phone size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Resident Medical Emergency Profile Card */}
            <div className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart size={16} className="text-rose-500" />
                  <h4 className="text-xs font-black text-slate-900">Paramedic Medical Card</h4>
                </div>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                  Shared with Ambulance
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-medium block">Blood Group</span>
                  <span className="font-mono font-black text-slate-900 mt-0.5 block">{RESIDENT_MEDICAL_INFO.bloodGroup}</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-medium block">Allergies</span>
                  <span className="font-bold text-rose-600 mt-0.5 block truncate">{RESIDENT_MEDICAL_INFO.allergies}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Dial Confirmation Modal */}
      <AnimatePresence>
        {callingPerson && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCallingPerson(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 text-center space-y-4 max-w-xs w-full relative z-10 shadow-2xl border border-slate-100"
            >
              <div className="w-14 h-14 bg-emerald-100 text-[#00C058] rounded-2xl mx-auto flex items-center justify-center ring-4 ring-emerald-50">
                <PhoneCall size={28} />
              </div>

              <div>
                <h4 className="text-base font-black text-slate-900">{callingPerson.name}</h4>
                <p className="text-sm font-mono font-black text-slate-700 mt-1">{callingPerson.phone}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => setCallingPerson(null)}
                  className="h-10 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    showToast(`Calling ${callingPerson.phone}...`);
                    setCallingPerson(null);
                  }}
                  className="h-10 rounded-xl bg-gradient-to-r from-[#00C058] to-[#009643] text-white font-black text-xs hover:brightness-105 cursor-pointer shadow-xs"
                >
                  Call Now
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-24 left-4 right-4 z-50 bg-slate-900 text-white text-xs font-bold py-3 px-4 rounded-2xl shadow-xl flex items-center justify-between border border-slate-700"
          >
            <span>{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white ml-2">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <HoodBottomNav />
    </div>
  );
};
