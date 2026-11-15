import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wifi,
  ChevronLeft,
  Circle,
  Square,
  Volume2,
  VolumeX,
  Power,
  Smartphone,
  RotateCcw,
  Check,
  Sparkles,
  Layers,
  ArrowRight,
  ShieldCheck,
  Building2
} from 'lucide-react';

interface AndroidMockupFrameProps {
  children: React.ReactNode;
}

type DeviceFinish = 'obsidian' | 'silver' | 'emerald';
type NavMode = 'gesture' | '3-button';
type FrameScale = '100' | '90' | '85' | 'fit';

export const AndroidMockupFrame: React.FC<AndroidMockupFrameProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Settings & Toggles
  const [frameEnabled, setFrameEnabled] = useState<boolean>(true);
  const [finish, setFinish] = useState<DeviceFinish>('obsidian');
  const [navMode, setNavMode] = useState<NavMode>('gesture');
  const [scale, setScale] = useState<FrameScale>('100');

  // Dynamic Time
  const isLockdoor = location.pathname === '/' || location.pathname.startsWith('/hunthood') || location.pathname === '/pre-approve' || location.pathname === '/my-bills' || location.pathname === '/notifications';

  const [currentTime, setCurrentTime] = useState<string>(() => {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  });

  const [currentDate, setCurrentDate] = useState<string>(() => {
    return new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  });

  // Simulated Hardware Controls
  const [isScreenLocked, setIsScreenLocked] = useState<boolean>(false);
  const [showVolumeToast, setShowVolumeToast] = useState<boolean>(false);
  const [volumeLevel, setVolumeLevel] = useState<number>(75);

  useEffect(() => {
    const interval = setInterval(() => {
      const d = new Date();
      setCurrentTime(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
      setCurrentDate(d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const triggerVolume = (delta: number) => {
    setVolumeLevel(prev => Math.min(100, Math.max(0, prev + delta)));
    setShowVolumeToast(true);
    const timer = setTimeout(() => setShowVolumeToast(false), 2200);
    return () => clearTimeout(timer);
  };

  const togglePower = () => {
    setIsScreenLocked(prev => !prev);
  };

  // Styling maps based on finish
  const finishStyles = {
    obsidian: {
      outerRim: 'from-[#2a2f3a] via-[#161a22] to-[#0a0d12]',
      bezelBorder: 'border-[#1b1f28]',
      highlight: 'ring-white/15',
      buttonBg: 'from-slate-700 via-slate-600 to-slate-800',
      antennaColor: 'bg-slate-700/60',
      badge: 'bg-slate-800 text-slate-200 border-slate-700',
      name: 'Obsidian Black'
    },
    silver: {
      outerRim: 'from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8]',
      bezelBorder: 'border-[#cbd5e1]',
      highlight: 'ring-white/40',
      buttonBg: 'from-slate-300 via-slate-200 to-slate-400',
      antennaColor: 'bg-slate-400/50',
      badge: 'bg-slate-200 text-slate-800 border-slate-300',
      name: 'Glacier Silver'
    },
    emerald: {
      outerRim: 'from-[#064e3b] via-[#022c22] to-[#052e16]',
      bezelBorder: 'border-[#065f46]',
      highlight: 'ring-[#2FED9A]/30',
      buttonBg: 'from-emerald-700 via-emerald-600 to-emerald-900',
      antennaColor: 'bg-emerald-600/60',
      badge: 'bg-emerald-900 text-emerald-200 border-emerald-700',
      name: 'HuntProperty Emerald'
    }
  }[finish];

  // Scale map
  const scaleStyle = {
    '100': 'scale-100',
    '90': 'scale-90',
    '85': 'scale-[0.85]',
    'fit': 'scale-[0.75] sm:scale-90 md:scale-95 lg:scale-100'
  }[scale];

  // If user disables mockup frame, render full-width view
  if (!frameEnabled) {
    return (
      <div className="min-h-screen bg-white relative flex flex-col items-center">
        {/* Floating Quick Action to re-enable frame */}
        <div className="fixed top-4 right-4 z-[999]">
          <button
            onClick={() => setFrameEnabled(true)}
            className="flex items-center gap-2 bg-slate-900 text-white text-xs font-bold px-3 py-2 rounded-full shadow-2xl hover:bg-slate-800 transition-all border border-slate-700"
          >
            <Smartphone size={14} className="text-[#2FED9A]" />
            Show Phone Mockup
          </button>
        </div>
        <div className="w-full max-w-[500px] min-h-screen relative flex flex-col">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-100 via-[#edf2f7] to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex flex-col items-center justify-start sm:justify-center p-2 sm:p-4 lg:p-6 select-none relative overflow-x-hidden font-sans">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
      <div className="absolute w-[600px] h-[600px] bg-[#2FED9A]/10 rounded-full blur-[140px] pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* ======================================================== */}
      {/* TOP APPLICATION SWITCHER (Lockdoor vs Property Portal)   */}
      {/* ======================================================== */}
      <div className="mb-3.5 flex items-center gap-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-lg border border-slate-200/80 dark:border-slate-800 z-30">
        <button
          onClick={() => navigate('/')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
            isLockdoor
              ? 'bg-[#00C058] text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <ShieldCheck size={14} strokeWidth={2.4} />
          <span>Hunt Lockdoor</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        </button>
        <button
          onClick={() => navigate('/property')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
            !isLockdoor
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Building2 size={14} strokeWidth={2.4} />
          <span>Hunt Property</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* ANDROID PHONE CHASSIS                                   */}
      {/* ======================================================== */}
      <div className={`transition-all duration-300 origin-top flex items-center justify-center ${scaleStyle}`}>
        <div className="relative">
          
          {/* Hardware Physical Buttons (Right Edge) */}
          {/* Power Button */}
          <button
            onClick={togglePower}
            title="Power / Lock Screen (Click to lock/unlock)"
            className={`absolute -right-[13px] top-[140px] w-[5px] h-[52px] rounded-r-md bg-gradient-to-r ${finishStyles.buttonBg} shadow-md transition-all active:translate-x-[-1px] hover:brightness-125 z-10 cursor-pointer`}
          />

          {/* Volume Rocker (Volume Up / Down) */}
          <div className={`absolute -right-[13px] top-[210px] w-[5px] h-[100px] rounded-r-md bg-gradient-to-r ${finishStyles.buttonBg} shadow-md z-10 flex flex-col justify-between py-1`}>
            <button
              onClick={() => triggerVolume(10)}
              title="Volume Up"
              className="w-full h-[45px] hover:bg-white/20 active:translate-x-[-1px] transition-all cursor-pointer rounded-tr-md"
            />
            <div className="h-[2px] bg-black/40 w-full" />
            <button
              onClick={() => triggerVolume(-10)}
              title="Volume Down"
              className="w-full h-[45px] hover:bg-white/20 active:translate-x-[-1px] transition-all cursor-pointer rounded-br-md"
            />
          </div>

          {/* Antenna Bands (Chassis Detail) */}
          <div className={`absolute -left-[2px] top-[80px] w-[3px] h-[6px] ${finishStyles.antennaColor}`} />
          <div className={`absolute -right-[2px] top-[80px] w-[3px] h-[6px] ${finishStyles.antennaColor}`} />
          <div className={`absolute -left-[2px] bottom-[110px] w-[3px] h-[6px] ${finishStyles.antennaColor}`} />
          <div className={`absolute -right-[2px] bottom-[110px] w-[3px] h-[6px] ${finishStyles.antennaColor}`} />

          {/* Outer Phone Shell */}
          <div
            className={`
              relative
              w-[390px] sm:w-[412px]
              h-[820px] sm:h-[860px]
              bg-gradient-to-b ${finishStyles.outerRim}
              rounded-[52px] sm:rounded-[56px]
              p-[10px] sm:p-[12px]
              shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5),0_10px_25px_-5px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.1)_inset]
              border-[3px] ${finishStyles.bezelBorder}
              transition-colors duration-300
            `}
          >
            {/* Top Earpiece Speaker Slit */}
            <div className="absolute top-[6px] left-1/2 -translate-x-1/2 w-16 h-[3.5px] bg-[#0f1217] rounded-full z-40 border border-white/5 shadow-inner" />

            {/* ==================================================== */}
            {/* INNER SCREEN DISPLAY                                 */}
            {/* ==================================================== */}
            <div
              className="relative w-full h-full bg-white rounded-[40px] sm:rounded-[44px] overflow-hidden flex flex-col shadow-inner select-auto"
              style={{
                transform: 'translateZ(0)', // Constrain fixed positioned child elements to phone screen
                contain: 'paint'
              }}
            >
              {/* -------------------------------------------------- */}
              {/* ANDROID STATUS BAR (Edge-to-Edge)                 */}
              {/* -------------------------------------------------- */}
              <div
                className="absolute top-0 left-0 right-0 h-8 px-6 flex items-center justify-between text-gray-900 z-50 pointer-events-none select-none"
                style={{ textShadow: '0 0.5px 1px rgba(255,255,255,0.4)' }}
              >
                {/* Left: Time & Notification Dot */}
                <div className="flex items-center gap-1.5 min-w-[70px]">
                  <span className="text-[12px] font-bold tracking-tight text-gray-900 leading-none">
                    {currentTime}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FF4E4E]" title="HuntProperty Alert" />
                </div>

                {/* Center: Punch-Hole Camera */}
                <div className="flex items-center justify-center">
                  <div className="w-3.5 h-3.5 bg-black rounded-full ring-2 ring-black/80 flex items-center justify-center shadow-[inset_0_1px_2px_rgba(255,255,255,0.25)] relative">
                    {/* Camera Lens Specular Reflection */}
                    <div className="w-1 h-1 bg-[#1e2f4a] rounded-full opacity-90 border border-[#2d4b77]" />
                  </div>
                </div>

                {/* Right: Cellular 5G, Wi-Fi & Battery */}
                <div className="flex items-center gap-1.5 min-w-[70px] justify-end">
                  {/* 5G Badge */}
                  <span className="text-[9px] font-black tracking-tighter text-gray-900">5G</span>

                  {/* Signal bars */}
                  <div className="flex items-end gap-[1.5px] h-2.5">
                    <span className="w-[2px] h-[3px] bg-gray-900 rounded-xs" />
                    <span className="w-[2px] h-[5px] bg-gray-900 rounded-xs" />
                    <span className="w-[2px] h-[7.5px] bg-gray-900 rounded-xs" />
                    <span className="w-[2px] h-[10px] bg-gray-900 rounded-xs" />
                  </div>

                  {/* Wi-Fi Icon */}
                  <Wifi size={13} strokeWidth={2.5} className="text-gray-900 ml-0.5" />

                  {/* Battery Indicator */}
                  <div className="flex items-center gap-1 ml-0.5">
                    <span className="text-[10px] font-bold text-gray-900 leading-none">96%</span>
                    <div className="w-[18px] h-[9px] border-[1.5px] border-gray-900 rounded-[2.5px] p-[1px] flex items-center relative">
                      <div className="h-full bg-emerald-600 rounded-[1px] w-[90%]" />
                      <div className="absolute -right-[2.5px] top-[2px] w-[1.5px] h-[3px] bg-gray-900 rounded-r-xs" />
                    </div>
                  </div>
                </div>
              </div>

              {/* -------------------------------------------------- */}
              {/* SCREEN CONTENT VIEWPORT (App Screens Render Here)  */}
              {/* -------------------------------------------------- */}
              <div className="w-full h-full relative flex flex-col overflow-hidden bg-white">
                {children}
              </div>

              {/* -------------------------------------------------- */}
              {/* ANDROID BOTTOM NAVIGATION BAR                      */}
              {/* -------------------------------------------------- */}
              {navMode === 'gesture' ? (
                /* Modern Android Gesture Bar */
                <div className="absolute bottom-1.5 left-0 right-0 z-50 flex justify-center pointer-events-none">
                  <button
                    onClick={() => navigate(isLockdoor ? '/' : '/property')}
                    title="Tap for Home (Gesture Pill)"
                    className="w-32 h-1 bg-gray-500/80 hover:bg-gray-800 active:scale-95 rounded-full shadow-sm transition-all pointer-events-auto cursor-pointer"
                  />
                </div>
              ) : (
                /* Classic Android 3-Button Navigation */
                <div className="absolute bottom-0 left-0 right-0 h-9 bg-black/90 backdrop-blur-md z-50 flex items-center justify-around px-8 text-white/80 border-t border-white/10 select-none">
                  <button
                    onClick={() => navigate(-1)}
                    title="Back"
                    className="p-1 hover:text-white active:scale-90 transition-transform cursor-pointer"
                  >
                    <ChevronLeft size={18} strokeWidth={2.5} />
                  </button>
                  <button
                    onClick={() => navigate(isLockdoor ? '/' : '/property')}
                    title="Home"
                    className="p-1 hover:text-white active:scale-90 transition-transform cursor-pointer"
                  >
                    <Circle size={14} strokeWidth={2.5} />
                  </button>
                  <button
                    onClick={() => navigate('/saved')}
                    title="Recents / Shortlist"
                    className="p-1 hover:text-white active:scale-90 transition-transform cursor-pointer"
                  >
                    <Square size={13} strokeWidth={2.5} />
                  </button>
                </div>
              )}

              {/* -------------------------------------------------- */}
              {/* INTERACTIVE ANDROID VOLUME HUD OVERLAY             */}
              {/* -------------------------------------------------- */}
              <AnimatePresence>
                {showVolumeToast && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-3 top-28 z-[60] bg-slate-900/90 text-white rounded-2xl p-2.5 shadow-2xl backdrop-blur-md flex flex-col items-center gap-2 border border-white/10"
                  >
                    <div className="text-[10px] font-bold text-gray-300">{volumeLevel}%</div>
                    <div className="w-2.5 h-24 bg-slate-700 rounded-full overflow-hidden flex flex-col justify-end p-0.5">
                      <div
                        className="w-full bg-[#2FED9A] rounded-full transition-all duration-150"
                        style={{ height: `${volumeLevel}%` }}
                      />
                    </div>
                    {volumeLevel === 0 ? <VolumeX size={14} className="text-red-400" /> : <Volume2 size={14} className="text-[#2FED9A]" />}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* -------------------------------------------------- */}
              {/* INTERACTIVE LOCK SCREEN OVERLAY (Power Button)     */}
              {/* -------------------------------------------------- */}
              <AnimatePresence>
                {isScreenLocked && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={togglePower}
                    className="absolute inset-0 bg-black/95 z-[70] backdrop-blur-xl flex flex-col items-center justify-between py-16 px-6 text-white cursor-pointer select-none"
                  >
                    <div className="text-center pt-8">
                      <div className="text-6xl font-light tracking-tight">{currentTime}</div>
                      <div className="text-sm text-gray-400 font-medium mt-1">{currentDate}</div>
                    </div>

                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#2FED9A]/20 border border-[#2FED9A]/40 flex items-center justify-center">
                        <Sparkles size={20} className="text-[#2FED9A]" />
                      </div>
                      <div className="text-center">
                        <p className="text-xs font-semibold text-gray-200">HuntProperty Ecosystem</p>
                        <p className="text-[11px] text-gray-500 mt-1">Tap screen or power button to unlock</p>
                      </div>
                    </div>

                    <div className="text-[10px] text-gray-500 tracking-widest uppercase">
                      Android 15 • Google Pixel
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

