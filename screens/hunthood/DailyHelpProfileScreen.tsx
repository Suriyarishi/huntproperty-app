// DailyHelpProfileScreen.tsx — Daily Help Staff Profile / "Others Profile" (2026 Clean UI/UX Design System)
// Principles: Law of Proximity, Chunking (Bento Grid), Fitts's Law, Zero Visual Noise
// Complete Content: Hero Profile, 1-Tap Call & Pay, Attendance Metric, Open to Work Toggle,
// Employment Details, Gate Management Group, and Availability Bottom Sheet
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Share2,
  Phone,
  Clock,
  CheckCircle2,
  Star,
  Hand,
  Calendar,
  MapPin,
  ChevronRight,
  Edit2,
  CreditCard,
  History,
  KeyRound,
  Bell,
  Trash2,
  X,
  Check,
  Sun,
  Sunset,
  Sunrise,
  AlertTriangle,
  Building2,
  ShieldCheck,
  Languages
} from 'lucide-react';
import { HoodStatusBar } from './design-system/HoodStatusBar';
import { HoodBottomNav } from './design-system/HoodBottomNav';
import { triggerHaptic } from './design-system/HoodTokens';

export const DailyHelpProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Profile State
  const [isOpenToWork, setIsOpenToWork] = useState(false);
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [notifyOnEntryExit, setNotifyOnEntryExit] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [userRating, setUserRating] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Availability Bottom Sheet State (Exact from Reference Image 3)
  const [selectedDays, setSelectedDays] = useState<string[]>(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  const [selectedTimes, setSelectedTimes] = useState<string[]>(['morning', 'evening']);

  const DAYS_LIST = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const TIME_SLOTS = [
    { id: 'morning', label: 'Morning', time: '5:00 am - 12:00 pm', icon: Sunrise },
    { id: 'afternoon', label: 'Afternoon', time: '12:00 pm - 5:00 pm', icon: Sun },
    { id: 'evening', label: 'Evening', time: '5:00 pm - 11:00 pm', icon: Sunset },
  ];

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Toggle Day Selection
  const handleToggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  // Toggle Time Selection
  const handleToggleTime = (timeId: string) => {
    setSelectedTimes((prev) =>
      prev.includes(timeId) ? prev.filter((t) => t !== timeId) : [...prev, timeId]
    );
  };

  // Handle Availability Submit
  const handleSaveAvailability = () => {
    triggerHaptic('success');
    setIsOpenToWork(true);
    setShowAvailabilityModal(false);
    showToast('Availability updated & marked as open to work!');
  };

  const handleClearAvailability = () => {
    setSelectedDays([]);
    setSelectedTimes([]);
  };

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      {/* ======================================================== */}
      {/* 1. TOP HEADER (Clean, Minimalist & Focused)              */}
      {/* ======================================================== */}
      <header className="px-4 py-3 bg-white border-b border-slate-100 flex items-center justify-between shrink-0 z-30">
        
        {/* Left: Back + Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/hunthood/daily-help')}
            className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-800 transition-colors cursor-pointer -ml-1"
          >
            <ChevronLeft size={24} strokeWidth={2.4} />
          </button>
          <h1 className="text-base font-bold text-gray-900 tracking-tight">
            Others Profile
          </h1>
        </div>

        {/* Right: Share Button */}
        <button
          onClick={() => {
            navigator.clipboard?.writeText(window.location.href);
            showToast('Staff profile link copied to clipboard!');
          }}
          className="flex items-center gap-1.5 text-xs font-bold text-[#0E9384] hover:text-[#0b776a] cursor-pointer"
        >
          <Share2 size={16} />
          <span>Share</span>
        </button>

      </header>

      {/* ======================================================== */}
      {/* 2. MAIN SCROLLABLE BENTO BODY (Law of Proximity)         */}
      {/* ======================================================== */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-3.5 space-y-3.5 pb-28" style={{ scrollbarWidth: 'none' }}>
        
        {/* ======================================================== */}
        {/* BENTO 1: HERO IDENTITY & PRIMARY ACTION DOCK             */}
        {/* ======================================================== */}
        <div className="bg-white rounded-3xl p-4 shadow-2xs border border-slate-200/80 space-y-3.5">
          
          {/* Identity Row */}
          <div className="flex items-center gap-3.5">
            {/* Avatar with Presence Ring */}
            <div className="relative shrink-0">
              <div className="w-15 h-15 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-2xs">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80"
                  alt="Vikash Kumar"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-amber-400 border-2 border-white shadow-2xs" />
            </div>

            {/* Name, Role & Verified Badge */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h2 className="text-base font-bold text-gray-900 leading-tight truncate">
                  Vikash Ku.ar
                </h2>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded-md flex items-center gap-0.5">
                  <CheckCircle2 size={11} />
                  Since 2024
                </span>
              </div>

              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Other · Driver
              </p>

              <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                <span className="font-mono text-slate-600">📞 ********91</span>
                <span>·</span>
                <span className="text-amber-600 font-medium flex items-center gap-1">
                  <Clock size={11} />
                  Not in yet
                </span>
              </div>
            </div>
          </div>

          {/* Primary Action Buttons (Fitts's Law: Direct Thumb Ergonomics) */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              onClick={() => showToast('Calling Vikash Ku.ar (+91 98451 98765)...')}
              className="h-10 rounded-xl bg-[#0E9384] hover:bg-[#0b776a] active:scale-95 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer transition-all"
            >
              <Phone size={14} strokeWidth={2.4} />
              <span>Call Staff</span>
            </button>

            <button
              onClick={() => showToast('Opening instant UPI salary payment to Vikash Ku.ar...')}
              className="h-10 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#0E9384] border border-[#0E9384]/30 active:scale-95 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all"
            >
              <CreditCard size={14} strokeWidth={2.4} />
              <span>Pay Salary</span>
            </button>
          </div>

          {/* Review Rating Row */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">
              Add your review
            </span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => {
                    setUserRating(star);
                    showToast(`Rated ${star} stars!`);
                  }}
                  className="p-1 hover:scale-115 transition-transform cursor-pointer"
                >
                  <Star
                    size={17}
                    className={
                      userRating >= star
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-300 hover:text-amber-300'
                    }
                  />
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* ======================================================== */}
        {/* BENTO 2: WORK & ATTENDANCE 2-COLUMN POD                  */}
        {/* ======================================================== */}
        <div className="grid grid-cols-2 gap-3">
          
          {/* Left Pod: Attendance */}
          <div
            onClick={() => showToast('Monthly attendance calendar: 0 entries this month.')}
            className="bg-white rounded-3xl p-3.5 shadow-2xs border border-slate-200/80 space-y-2 cursor-pointer hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                  Attendance
                </span>
                <Calendar size={13} className="text-[#0E9384]" />
              </div>

              <div className="mt-1.5">
                <div className="text-lg font-bold text-gray-900 leading-tight">
                  0 / 30 <span className="text-xs font-medium text-slate-400">days</span>
                </div>
                <p className="text-[10.5px] text-slate-500 font-medium mt-0.5">
                  Last 30 days
                </p>
              </div>
            </div>

            <div className="pt-1 text-[11px] font-bold text-[#0E9384] flex items-center gap-1">
              <span>View record</span>
              <ChevronRight size={13} />
            </div>
          </div>

          {/* Right Pod: Mark as Open to Work */}
          <div
            onClick={() => setShowAvailabilityModal(true)}
            className="bg-white rounded-3xl p-3.5 shadow-2xs border border-purple-100/90 space-y-2 cursor-pointer hover:border-purple-200 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Hand size={13} className="text-purple-600" />
                  <span className="text-[10px] font-black text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded-md">
                    NEW
                  </span>
                </div>

                {/* Switch Toggle */}
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isOpenToWork) {
                      setShowAvailabilityModal(true);
                    } else {
                      setIsOpenToWork(false);
                      showToast('Marked as not looking for more work');
                    }
                  }}
                  className={`w-9 h-5 rounded-full transition-colors cursor-pointer p-0.5 relative shrink-0 ${
                    isOpenToWork ? 'bg-[#0E9384]' : 'bg-slate-200'
                  }`}
                >
                  <motion.div
                    layout
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className={`w-4 h-4 rounded-full bg-white shadow-xs ${isOpenToWork ? 'ml-4' : 'ml-0'}`}
                  />
                </div>
              </div>

              <div className="mt-1.5">
                <h3 className="text-xs font-bold text-gray-900 leading-tight">
                  Open to Work
                </h3>
                <p className="text-[10.5px] text-slate-500 font-medium mt-0.5 line-clamp-1">
                  Find work faster
                </p>
              </div>
            </div>

            <div className="pt-1 text-[11px] font-bold text-purple-700 flex items-center gap-1">
              <span>{isOpenToWork ? 'Active · Set shifts' : 'Set availability'}</span>
              <ChevronRight size={13} />
            </div>
          </div>

        </div>

        {/* ======================================================== */}
        {/* BENTO 3: EMPLOYMENT & CAMPUS DETAILS                     */}
        {/* ======================================================== */}
        <div className="bg-white rounded-3xl p-4 shadow-2xs border border-slate-200/80 space-y-3">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">
            Employment Details
          </span>

          <div className="space-y-2.5 pt-0.5 text-xs">
            
            {/* Assigned Flat */}
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <MapPin size={14} className="text-rose-500" />
                Assigned Flat
              </span>
              <div className="text-right">
                <span className="font-bold text-gray-900">TOWER-10 · Flat G003</span>
                <span className="block text-[10.5px] text-slate-400 font-medium">2+ years working here</span>
              </div>
            </div>

            {/* Date Joined */}
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <Calendar size={14} className="text-slate-400" />
                Joined Campus
              </span>
              <span className="font-bold text-gray-900">6 September 2024</span>
            </div>

            {/* Languages */}
            <div className="flex items-center justify-between py-1">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <Languages size={14} className="text-slate-400" />
                Languages
              </span>
              <div className="flex items-center gap-1.5 font-bold text-gray-900">
                <span>Hindi, English</span>
                <Edit2
                  size={12}
                  onClick={() => showToast('Editing staff languages...')}
                  className="text-[#0E9384] cursor-pointer hover:scale-110 transition-transform"
                />
              </div>
            </div>

          </div>
        </div>

        {/* ======================================================== */}
        {/* BENTO 4: MANAGEMENT & GATE ACTIONS                       */}
        {/* ======================================================== */}
        <div className="bg-white rounded-3xl shadow-2xs border border-slate-200/80 overflow-hidden divide-y divide-slate-100">
          
          {/* Section Label */}
          <div className="px-4 py-2.5 bg-slate-50/70">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">
              Management Actions
            </span>
          </div>

          {/* Send Passcode */}
          <button
            onClick={() => showToast('6-digit Gate Passcode sent via SMS to Vikash Ku.ar!')}
            className="w-full px-4 py-3 flex items-center justify-between text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <KeyRound size={15} className="text-[#0E9384]" />
              <span className="font-bold">Send Gate Passcode</span>
            </div>
            <ChevronRight size={15} className="text-slate-400" />
          </button>

          {/* View Transactions */}
          <button
            onClick={() => showToast('Displaying past salary payment receipts...')}
            className="w-full px-4 py-3 flex items-center justify-between text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <History size={15} className="text-slate-400" />
              <span>View Past Transactions</span>
            </div>
            <ChevronRight size={15} className="text-slate-400" />
          </button>

          {/* Notify on Entry & Exit Switch */}
          <div className="px-4 py-3 flex items-center justify-between text-xs font-medium text-slate-800">
            <div className="flex items-center gap-2.5">
              <Bell size={15} className="text-slate-400" />
              <span>Notify on entry & exit</span>
            </div>
            <div
              onClick={() => {
                setNotifyOnEntryExit(!notifyOnEntryExit);
                showToast(`Notifications ${!notifyOnEntryExit ? 'enabled' : 'disabled'}`);
              }}
              className={`w-9 h-5 rounded-full transition-colors cursor-pointer p-0.5 relative shrink-0 ${
                notifyOnEntryExit ? 'bg-[#0E9384]' : 'bg-slate-200'
              }`}
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className={`w-4 h-4 rounded-full bg-white shadow-xs ${notifyOnEntryExit ? 'ml-4' : 'ml-0'}`}
              />
            </div>
          </div>

          {/* Remove From Flat (Danger Link) */}
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full px-4 py-3 flex items-center gap-2 text-xs font-bold text-rose-600 hover:bg-rose-50/50 transition-colors cursor-pointer"
          >
            <Trash2 size={15} />
            <span>Remove from flat</span>
          </button>

        </div>

      </main>

      {/* ======================================================== */}
      {/* 3. AVAILABILITY BOTTOM SHEET MODAL (Exact from Image 3)  */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showAvailabilityModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="w-full bg-white rounded-t-[32px] p-5 shadow-2xl border-t border-slate-100 max-h-[85vh] overflow-y-auto space-y-5"
            >
              {/* Drag Handle */}
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto" />

              {/* Header */}
              <div className="flex items-center justify-between pb-1">
                <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                  Availability
                </h3>
                <button
                  onClick={() => setShowAvailabilityModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
                >
                  <X size={18} strokeWidth={2.2} />
                </button>
              </div>

              {/* SECTION 1: DAYS (Image 3 Circular Pills) */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-gray-900 block">
                  Days
                </label>

                <div className="flex items-center gap-2 flex-wrap">
                  {DAYS_LIST.map((day) => {
                    const isSelected = selectedDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => handleToggleDay(day)}
                        className={`w-12 h-12 rounded-full text-xs font-bold flex items-center justify-center transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-[#0E9384] text-white border-[#0E9384] shadow-xs scale-105'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 2: TIME SLOTS (Image 3 Slot Checkboxes) */}
              <div className="space-y-2.5 pt-1">
                <label className="text-xs font-bold text-gray-900 block">
                  Time
                </label>

                <div className="space-y-2">
                  {TIME_SLOTS.map((slot) => {
                    const isChecked = selectedTimes.includes(slot.id);
                    const SlotIcon = slot.icon;
                    return (
                      <div
                        key={slot.id}
                        onClick={() => handleToggleTime(slot.id)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                          isChecked
                            ? 'bg-emerald-50/50 border-[#0E9384] shadow-2xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <SlotIcon size={17} className={isChecked ? 'text-[#0E9384]' : 'text-slate-400'} />
                          <div>
                            <span className="text-xs font-bold text-gray-900 block leading-tight">
                              {slot.label}
                            </span>
                            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
                              {slot.time}
                            </span>
                          </div>
                        </div>

                        {/* Custom Square Checkbox (Matching Image 3) */}
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                            isChecked
                              ? 'bg-[#0E9384] border-[#0E9384] text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check size={13} strokeWidth={3} />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* BOTTOM FOOTER (Clear all & Submit) */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleClearAvailability}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer px-2 py-2"
                >
                  Clear all
                </button>

                <button
                  type="button"
                  onClick={handleSaveAvailability}
                  className="px-8 py-2.5 rounded-full bg-[#0E9384] hover:bg-[#0b776a] active:scale-95 text-white font-bold text-xs shadow-md cursor-pointer transition-all"
                >
                  Submit
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* CONFIRMATION: REMOVE FROM FLAT                           */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm text-center space-y-3.5 shadow-2xl relative"
            >
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-200">
                <AlertTriangle size={24} />
              </div>

              <div>
                <h3 className="text-base font-bold text-gray-900">Remove from Flat?</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Are you sure you want to remove <strong>Vikash Ku.ar</strong> from your flat staff directory? Their automatic gate RFID and biometric pass will be deactivated.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    showToast('Vikash Ku.ar removed from flat staff.');
                    navigate('/hunthood/daily-help');
                  }}
                  className="h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer shadow-xs"
                >
                  Confirm Remove
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 4. TOAST NOTIFICATION                                   */}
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
      {/* 5. BOTTOM NAVIGATION                                     */}
      {/* ======================================================== */}
      <HoodBottomNav />

    </div>
  );
};
