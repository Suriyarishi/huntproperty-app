// HoodBottomNav.tsx — Hunt Lockdoor Signature Bottom Navigation
// Exact implementation of the official "Bottom Navigation – DFD" specification:
// 1. Home (Quick overview, updates, key actions)
// 2. Society (Members, notices, requests)
// 3. Center Action: Key (Raised dome circular button for Visitor Entry / Digital Lock / Quick Access)
// 4. Market (Daily essentials & community marketplace)
// 5. Services (Home & society related services)
// Independent App: Hunt Lockdoor App is an independent app (not part of Hunt Property).
// Supports both Default State (Light) and Dark Theme States!
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home as HomeIcon,
  Users,
  Store,
  Wrench,
  X,
  ShieldCheck,
  Check,
  QrCode,
  Share2,
  Lock,
  Unlock,
  PhoneCall,
  Sun,
  Moon,
  ChevronRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { triggerHaptic } from './HoodTokens';

interface Props {
  forcedTheme?: 'light' | 'dark';
}

export const HoodBottomNav: React.FC<Props> = ({ forcedTheme }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Active states based on route
  const isHome = location.pathname === '/hunthood';
  const isSociety = location.pathname === '/hunthood/community' || location.pathname === '/hunthood/amenities';
  const isMarket = location.pathname === '/hunthood/marketplace';
  const isServices = location.pathname === '/hunthood/helpdesk';

  // Light / Dark Theme state (persisted in localStorage or default to light)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (forcedTheme) return forcedTheme;
    const saved = localStorage.getItem('huntlockdoor_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const isDark = theme === 'dark';

  const toggleTheme = () => {
    triggerHaptic('light');
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('huntlockdoor_theme', next);
  };

  // Center Key Quick Access Sheet State
  const [isQuickAccessOpen, setIsQuickAccessOpen] = useState(false);
  const [unlockedDoor, setUnlockedDoor] = useState<string | null>(null);
  const [generatedPin, setGeneratedPin] = useState<string | null>(null);
  const [copiedToast, setCopiedToast] = useState(false);

  const handleUnlockDoor = (doorName: string) => {
    triggerHaptic('success');
    setUnlockedDoor(doorName);
    setTimeout(() => {
      setUnlockedDoor(null);
    }, 4000);
  };

  const handleGenerateInstantPass = () => {
    triggerHaptic('light');
    const pin = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedPin(pin);
  };

  return (
    <>
      {/* ======================================================== */}
      {/* HUNT LOCKDOOR SIGNATURE BOTTOM NAVIGATION BAR             */}
      {/* ======================================================== */}
      <div className="relative z-40 select-none shrink-0 w-full">
        {/* Subtle Theme Mini-Toggle on top right of bar */}
        <div className="absolute -top-6 right-3 z-30">
          <button
            onClick={toggleTheme}
            className={`px-2 py-0.5 rounded-full text-[9px] font-black flex items-center gap-1 shadow-2xs border transition-all cursor-pointer ${
              isDark
                ? 'bg-gray-800 text-amber-300 border-gray-700 hover:bg-gray-700'
                : 'bg-white/90 text-gray-700 border-gray-200 hover:bg-white'
            }`}
            title="Toggle Light / Dark Nav State (from DFD)"
          >
            {isDark ? <Sun size={10} /> : <Moon size={10} />}
            <span>{isDark ? 'Dark Theme' : 'Light Theme'}</span>
          </button>
        </div>

        {/* SVG Curved Notch Container */}
        <div className="relative w-full">
          {/* Background SVG with Smooth Raised Center Dome */}
          <svg
            viewBox="0 0 375 72"
            preserveAspectRatio="none"
            className="w-full h-[72px] drop-shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
          >
            <path
              d="M0,18 
                 L138,18 
                 C154,18 160,0 187.5,0 
                 C215,0 221,18 237,18 
                 L375,18 
                 L375,72 
                 L0,72 
                 Z"
              fill={isDark ? '#062617' : '#FFFFFF'}
              stroke={isDark ? '#0A3B24' : '#F0F2F5'}
              strokeWidth="0.8"
            />
          </svg>

          {/* Navigation Items Flex Layout Overlay */}
          <div className="absolute inset-0 pt-4 flex items-center justify-between px-2">
            
            {/* 1. HOME TAB */}
            <div className="flex-1 flex justify-center">
              <button
                onClick={() => {
                  triggerHaptic('selection');
                  navigate('/hunthood');
                }}
                className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center cursor-pointer group active:scale-95 transition-transform"
                aria-label="Home"
              >
                {isHome ? (
                  <div
                    className={`rounded-2xl px-3.5 py-1 flex flex-col items-center justify-center transition-all ${
                      isDark
                        ? 'bg-[#00C058] text-white shadow-xs'
                        : 'bg-[#E8F8EE] text-[#00A34A]'
                    }`}
                  >
                    <HomeIcon
                      size={20}
                      aria-hidden="true"
                      className={isDark ? 'fill-white text-white' : 'fill-[#00C058] text-[#00C058]'}
                      strokeWidth={2.4}
                    />
                    <span
                      className={`text-[10.5px] font-black leading-tight mt-0.5 ${
                        isDark ? 'text-white' : 'text-[#00A34A]'
                      }`}
                    >
                      Home
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-1 px-2 text-gray-500 group-hover:text-gray-900">
                    <HomeIcon
                      size={20}
                      aria-hidden="true"
                      strokeWidth={2}
                      className={isDark ? 'text-emerald-200/70 group-hover:text-white' : 'text-gray-500'}
                    />
                    <span
                      className={`text-[10.5px] font-bold leading-tight mt-0.5 ${
                        isDark ? 'text-emerald-200/70 group-hover:text-white' : 'text-gray-500'
                      }`}
                    >
                      Home
                    </span>
                  </div>
                )}
              </button>
            </div>

            {/* 2. SOCIETY TAB */}
            <div className="flex-1 flex justify-center">
              <button
                onClick={() => {
                  triggerHaptic('selection');
                  navigate('/hunthood/community');
                }}
                className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center cursor-pointer group active:scale-95 transition-transform"
                aria-label="Society Management"
              >
                {isSociety ? (
                  <div
                    className={`rounded-2xl px-3.5 py-1 flex flex-col items-center justify-center transition-all ${
                      isDark
                        ? 'bg-[#00C058] text-white shadow-xs'
                        : 'bg-[#E8F8EE] text-[#00A34A]'
                    }`}
                  >
                    <Users
                      size={20}
                      aria-hidden="true"
                      className={isDark ? 'text-white' : 'text-[#00C058]'}
                      strokeWidth={2.4}
                    />
                    <span
                      className={`text-[10.5px] font-black leading-tight mt-0.5 ${
                        isDark ? 'text-white' : 'text-[#00A34A]'
                      }`}
                    >
                      Society
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-1 px-2 text-gray-500 group-hover:text-gray-900">
                    <Users
                      size={20}
                      aria-hidden="true"
                      strokeWidth={2}
                      className={isDark ? 'text-emerald-200/70 group-hover:text-white' : 'text-gray-500'}
                    />
                    <span
                      className={`text-[10.5px] font-bold leading-tight mt-0.5 ${
                        isDark ? 'text-emerald-200/70 group-hover:text-white' : 'text-gray-500'
                      }`}
                    >
                      Society
                    </span>
                  </div>
                )}
              </button>
            </div>

            {/* 3. CENTER ACTION: KEY (Floating Raised Circular Button) */}
            <div className="flex-1 flex justify-center relative -top-3.5">
              <button
                onClick={() => {
                  triggerHaptic('medium');
                  setIsQuickAccessOpen(true);
                }}
                className={`w-[54px] h-[54px] rounded-full bg-gradient-to-tr from-[#00C058] to-[#10E870] flex items-center justify-center transition-all cursor-pointer active:scale-90 hover:scale-105 ${
                  isDark
                    ? 'ring-4 ring-[#062617] shadow-[0_4px_22px_rgba(0,255,120,0.5)]'
                    : 'ring-4 ring-white shadow-[0_6px_20px_rgba(0,192,88,0.45)]'
                }`}
                title="Hunt Lockdoor Quick Access / Digital Key"
                aria-label="Hunt Lockdoor Quick Access and Digital Key"
              >
                {/* Diagonal White Key Icon matching DFD */}
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="text-white drop-shadow-xs"
                >
                  <circle cx="8" cy="8" r="5" stroke="white" strokeWidth="2.5" />
                  <circle cx="8" cy="8" r="1.8" fill="white" />
                  <path
                    d="M12 12L20 20M17 17L19 15M19 19L21 17"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* 4. MARKET TAB */}
            <div className="flex-1 flex justify-center">
              <button
                onClick={() => {
                  triggerHaptic('selection');
                  navigate('/hunthood/marketplace');
                }}
                className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center cursor-pointer group active:scale-95 transition-transform"
                aria-label="Marketplace"
              >
                {isMarket ? (
                  <div
                    className={`rounded-2xl px-3.5 py-1 flex flex-col items-center justify-center transition-all ${
                      isDark
                        ? 'bg-[#00C058] text-white shadow-xs'
                        : 'bg-[#E8F8EE] text-[#00A34A]'
                    }`}
                  >
                    <Store
                      size={20}
                      aria-hidden="true"
                      className={isDark ? 'text-white' : 'text-[#00C058]'}
                      strokeWidth={2.4}
                    />
                    <span
                      className={`text-[10.5px] font-black leading-tight mt-0.5 ${
                        isDark ? 'text-white' : 'text-[#00A34A]'
                      }`}
                    >
                      Market
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-1 px-2 text-gray-500 group-hover:text-gray-900">
                    <Store
                      size={20}
                      aria-hidden="true"
                      strokeWidth={2}
                      className={isDark ? 'text-emerald-200/70 group-hover:text-white' : 'text-gray-500'}
                    />
                    <span
                      className={`text-[10.5px] font-bold leading-tight mt-0.5 ${
                        isDark ? 'text-emerald-200/70 group-hover:text-white' : 'text-gray-500'
                      }`}
                    >
                      Market
                    </span>
                  </div>
                )}
              </button>
            </div>

            {/* 5. SERVICES TAB */}
            <div className="flex-1 flex justify-center">
              <button
                onClick={() => {
                  triggerHaptic('selection');
                  navigate('/hunthood/helpdesk');
                }}
                className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center cursor-pointer group active:scale-95 transition-transform"
                aria-label="Services"
              >
                {isServices ? (
                  <div
                    className={`rounded-2xl px-3.5 py-1 flex flex-col items-center justify-center transition-all ${
                      isDark
                        ? 'bg-[#00C058] text-white shadow-xs'
                        : 'bg-[#E8F8EE] text-[#00A34A]'
                    }`}
                  >
                    <Wrench
                      size={20}
                      aria-hidden="true"
                      className={isDark ? 'text-white' : 'text-[#00C058]'}
                      strokeWidth={2.4}
                    />
                    <span
                      className={`text-[10.5px] font-black leading-tight mt-0.5 ${
                        isDark ? 'text-white' : 'text-[#00A34A]'
                      }`}
                    >
                      Services
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-1 px-2 text-gray-500 group-hover:text-gray-900">
                    <Wrench
                      size={20}
                      aria-hidden="true"
                      strokeWidth={2}
                      className={isDark ? 'text-emerald-200/70 group-hover:text-white' : 'text-gray-500'}
                    />
                    <span
                      className={`text-[10.5px] font-bold leading-tight mt-0.5 ${
                        isDark ? 'text-emerald-200/70 group-hover:text-white' : 'text-gray-500'
                      }`}
                    >
                      Services
                    </span>
                  </div>
                )}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* CENTER ACTION MODAL: HUNT LOCKDOOR QUICK ACCESS & DIGITAL KEY */}
      {/* ======================================================== */}
      <AnimatePresence>
        {isQuickAccessOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-sm bg-white rounded-t-[32px] p-5 space-y-4 shadow-2xl border-t border-gray-100 max-h-[88vh] overflow-y-auto"
            >
              {/* Handle Bar */}
              <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto" />

              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00C058] to-[#10E870] flex items-center justify-center shadow-xs">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="text-white"
                    >
                      <circle cx="8" cy="8" r="5" stroke="white" strokeWidth="2.5" />
                      <circle cx="8" cy="8" r="1.8" fill="white" />
                      <path
                        d="M12 12L20 20M17 17L19 15M19 19L21 17"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-black text-gray-900 tracking-tight">
                      Hunt Lockdoor
                    </h3>
                    <p className="text-[11px] text-gray-500 font-semibold">
                      Digital Key & Quick Access
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsQuickAccessOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* 1. DIGITAL SMART LOCKS (One-Tap Door Unlock) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-gray-900 uppercase tracking-wide">
                    Digital Smart Locks
                  </span>
                  <span className="text-[10px] font-bold text-[#00C058] bg-[#E8F8EE] px-2 py-0.5 rounded-full">
                    NFC / BLE Ready
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {/* Lock 1: Gate 1 Barrier */}
                  <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200/80 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-black text-gray-900">Gate 1 Barrier</span>
                        {unlockedDoor === 'Gate 1' ? (
                          <Unlock size={14} className="text-[#00C058]" />
                        ) : (
                          <Lock size={14} className="text-gray-400" />
                        )}
                      </div>
                      <p className="text-[10px] text-gray-500 font-medium">Main Society Entrance</p>
                    </div>

                    <button
                      onClick={() => handleUnlockDoor('Gate 1')}
                      className={`mt-2.5 py-1.5 px-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
                        unlockedDoor === 'Gate 1'
                          ? 'bg-[#00C058] text-white shadow-xs'
                          : 'bg-white border border-gray-200 text-gray-800 hover:border-[#00C058]'
                      }`}
                    >
                      {unlockedDoor === 'Gate 1' ? (
                        <>
                          <Check size={12} strokeWidth={3} />
                          <span>Unlocked (15s)</span>
                        </>
                      ) : (
                        <span>Tap to Unlock</span>
                      )}
                    </button>
                  </div>

                  {/* Lock 2: Tower B Door */}
                  <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200/80 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-black text-gray-900">Tower B Entry</span>
                        {unlockedDoor === 'Tower B' ? (
                          <Unlock size={14} className="text-[#00C058]" />
                        ) : (
                          <Lock size={14} className="text-gray-400" />
                        )}
                      </div>
                      <p className="text-[10px] text-gray-500 font-medium">RFID Tower Lobby Door</p>
                    </div>

                    <button
                      onClick={() => handleUnlockDoor('Tower B')}
                      className={`mt-2.5 py-1.5 px-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
                        unlockedDoor === 'Tower B'
                          ? 'bg-[#00C058] text-white shadow-xs'
                          : 'bg-white border border-gray-200 text-gray-800 hover:border-[#00C058]'
                      }`}
                    >
                      {unlockedDoor === 'Tower B' ? (
                        <>
                          <Check size={12} strokeWidth={3} />
                          <span>Unlocked (15s)</span>
                        </>
                      ) : (
                        <span>Tap to Unlock</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* 2. VISITOR ENTRY / INSTANT PASS */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border border-emerald-100 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-black text-gray-900">
                      Generate Instant Visitor Pass
                    </h4>
                    <p className="text-[10px] text-gray-600 font-medium">
                      One-time 6-digit gate approval PIN
                    </p>
                  </div>
                  <button
                    onClick={handleGenerateInstantPass}
                    className="px-3 py-1.5 rounded-xl bg-[#00C058] hover:bg-[#00B050] text-white font-black text-xs shadow-xs cursor-pointer active:scale-95 transition-all"
                  >
                    Generate PIN
                  </button>
                </div>

                {generatedPin && (
                  <div className="bg-white rounded-xl p-2.5 border border-emerald-200 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-bold text-gray-400 uppercase block">Active Gate PIN</span>
                      <span className="text-lg font-black font-mono tracking-widest text-gray-950">
                        {generatedPin.slice(0, 3)} · {generatedPin.slice(3)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(generatedPin);
                          setCopiedToast(true);
                          setTimeout(() => setCopiedToast(false), 2000);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-700 cursor-pointer"
                      >
                        {copiedToast ? 'Copied!' : 'Copy'}
                      </button>
                      <button
                        onClick={() => {
                          setCopiedToast(true);
                          setTimeout(() => setCopiedToast(false), 2000);
                        }}
                        className="p-1.5 rounded-lg bg-[#25D366] text-white hover:bg-green-600 cursor-pointer"
                        title="Share on WhatsApp"
                      >
                        <Share2 size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. QUICK SHORTCUTS ROW */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  onClick={() => {
                    setIsQuickAccessOpen(false);
                    navigate('/hunthood/pre-approve');
                  }}
                  className="p-2.5 rounded-xl bg-gray-50 hover:bg-[#E8F8EE] flex flex-col items-center text-center cursor-pointer transition-all border border-gray-100"
                >
                  <QrCode size={18} className="text-[#00C058] mb-1" />
                  <span className="text-[10px] font-black text-gray-900">Pre-Approve</span>
                  <span className="text-[8.5px] text-gray-500">Guests & Cabs</span>
                </button>

                <button
                  onClick={() => {
                    setIsQuickAccessOpen(false);
                    navigate('/hunthood/guards-directory');
                  }}
                  className="p-2.5 rounded-xl bg-gray-50 hover:bg-[#E8F8EE] flex flex-col items-center text-center cursor-pointer transition-all border border-gray-100"
                >
                  <PhoneCall size={18} className="text-blue-600 mb-1" />
                  <span className="text-[10px] font-black text-gray-900">Call Guard</span>
                  <span className="text-[8.5px] text-gray-500">Gate 1 Intercom</span>
                </button>

                <button
                  onClick={() => {
                    setIsQuickAccessOpen(false);
                    navigate('/hunthood/sos');
                  }}
                  className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 flex flex-col items-center text-center cursor-pointer transition-all border border-rose-100"
                >
                  <Zap size={18} className="text-[#E4002B] mb-1" />
                  <span className="text-[10px] font-black text-[#E4002B]">SOS Alarm</span>
                  <span className="text-[8.5px] text-rose-600">Panic Guard</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
