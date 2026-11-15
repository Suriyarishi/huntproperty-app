// DailyHelpScreen.tsx — Daily Help & Household Staff Screen (2026 UI/UX Design System)
// Clean & Ergonomic: Added Staff List, Live Attendance Status, Star Ratings,
// Instant Call Action, Campus Service Promo Banner, and Navigation to Staff Profile
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Phone,
  Search,
  Star,
  ChevronRight,
  Plus,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  Wrench,
  X,
  Share2,
  Check
} from 'lucide-react';
import { HoodStatusBar } from './design-system/HoodStatusBar';
import { HoodBottomNav } from './design-system/HoodBottomNav';
import { triggerHaptic } from './design-system/HoodTokens';

export interface DailyHelpStaff {
  id: string;
  name: string;
  category: string;
  categoryBadge: string;
  status: 'INSIDE' | 'NOT_IN_YET';
  statusText: string;
  phone: string;
  avatar: string;
  rating: number;
  totalRatings: number;
  userRating?: number;
  attendanceDays: number;
  totalDays: number;
  flatsWorkingCount: number;
}

export const DailyHelpScreen: React.FC = () => {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showFindHelpModal, setShowFindHelpModal] = useState(false);
  const [findHelpQuery, setFindHelpQuery] = useState('');

  // Sample Daily Helps Added by Resident (Exact from Reference Image: Vikash Ku.ar)
  const [staffList, setStaffList] = useState<DailyHelpStaff[]>([
    {
      id: 'vikash',
      name: 'Vikash Ku.ar',
      category: 'Other',
      categoryBadge: 'bg-slate-100 text-slate-700',
      status: 'NOT_IN_YET',
      statusText: 'Not in yet',
      phone: '+91 98451 98765',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80',
      rating: 4.8,
      totalRatings: 14,
      userRating: 0,
      attendanceDays: 0,
      totalDays: 30,
      flatsWorkingCount: 1
    },
    {
      id: 'lakshmi',
      name: 'Lakshmi Devi',
      category: 'Housekeeping',
      categoryBadge: 'bg-emerald-50 text-emerald-700',
      status: 'INSIDE',
      statusText: 'Inside since 07:30 am',
      phone: '+91 98453 45678',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&h=160&q=80',
      rating: 4.9,
      totalRatings: 32,
      userRating: 5,
      attendanceDays: 28,
      totalDays: 30,
      flatsWorkingCount: 4
    }
  ]);

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSetRating = (staffId: string, stars: number) => {
    setStaffList((prev) =>
      prev.map((s) => (s.id === staffId ? { ...s, userRating: stars } : s))
    );
    showToast(`Rated ${stars} stars! Thank you for reviewing.`);
  };

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      {/* ======================================================== */}
      {/* 1. TOP HEADER (Exact: Back + Title + "Find daily help")   */}
      {/* ======================================================== */}
      <header className="px-4 py-3 bg-white border-b border-slate-100 flex items-center justify-between shrink-0 z-30">
        
        {/* Left: Back + Title */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/hunthood/visitors')}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-800 transition-colors cursor-pointer -ml-1"
          >
            <ChevronLeft size={24} strokeWidth={2.4} />
          </button>
          <h1 className="text-base font-bold text-gray-900 tracking-tight">
            Daily Help
          </h1>
        </div>

        {/* Right: Find Daily Help Action */}
        <button
          onClick={() => setShowFindHelpModal(true)}
          className="text-xs font-bold text-[#0E9384] hover:text-[#0b776a] cursor-pointer transition-colors"
        >
          Find daily help
        </button>

      </header>

      {/* ======================================================== */}
      {/* 2. SCROLLABLE STAFF LIST & PROMO BANNER                  */}
      {/* ======================================================== */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-3.5 space-y-4 pb-28" style={{ scrollbarWidth: 'none' }}>
        
        {/* Staff Cards List */}
        <div className="space-y-3.5">
          {staffList.map((staff) => (
            <div
              key={staff.id}
              className="bg-white rounded-3xl shadow-xs border border-slate-200/80 overflow-hidden hover:border-slate-300 transition-all"
            >
              {/* Card Main Body — Tapping opens Staff Profile */}
              <div
                onClick={() => navigate(`/hunthood/daily-help/${staff.id}`)}
                className="p-4 flex items-start justify-between gap-3 cursor-pointer group"
              >
                {/* Left: Avatar + Details */}
                <div className="flex items-center gap-3.5 min-w-0">
                  
                  {/* Avatar with Presence Indicator */}
                  <div className="relative shrink-0">
                    <div className="w-13 h-13 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-2xs group-hover:scale-102 transition-transform">
                      <img
                        src={staff.avatar}
                        alt={staff.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Status Dot */}
                    <span
                      className={`absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-2xs ${
                        staff.status === 'INSIDE' ? 'bg-emerald-500' : 'bg-amber-400'
                      }`}
                    />
                  </div>

                  {/* Name, Category & Status */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-bold text-gray-900 leading-tight truncate group-hover:text-[#0E9384] transition-colors">
                        {staff.name}
                      </h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${staff.categoryBadge}`}>
                        {staff.category}
                      </span>
                    </div>

                    {/* Status Text (e.g. "Not in yet" or "Inside since 07:30 am") */}
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500 font-medium">
                      <Clock size={13} className="text-slate-400 shrink-0" />
                      <span>{staff.statusText}</span>
                    </div>
                  </div>

                </div>

                {/* Right: Direct Call Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    showToast(`Calling ${staff.name} (${staff.phone})...`);
                  }}
                  className="w-10 h-10 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 flex items-center justify-center transition-all cursor-pointer shadow-2xs shrink-0 border border-emerald-100/80 active:scale-95"
                  title="Call Staff"
                >
                  <Phone size={16} strokeWidth={2.4} />
                </button>
              </div>

              {/* View Attendance Action Link */}
              <div
                onClick={() => navigate(`/hunthood/daily-help/${staff.id}`)}
                className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/40 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <span className="text-xs font-bold text-[#0E9384] flex items-center gap-1">
                  View Attendance
                  <ChevronRight size={14} />
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  {staff.status === 'INSIDE' ? 'Active on campus' : '0/30 days this month'}
                </span>
              </div>

              {/* Add Your Review Row (Interactive Stars) */}
              <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-600">
                  Add your review
                </span>

                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleSetRating(staff.id, star)}
                      className="p-1 hover:scale-115 transition-transform cursor-pointer"
                    >
                      <Star
                        size={17}
                        className={
                          (staff.userRating || 0) >= star
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300 hover:text-amber-300'
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* ======================================================== */}
        {/* Campus Service Promo Banner (Exact from Reference Image) */}
        {/* ======================================================== */}
        <div className="rounded-3xl bg-gradient-to-r from-sky-50 via-blue-50 to-indigo-50 border border-sky-100 p-4 shadow-2xs relative overflow-hidden flex items-center justify-between gap-3">
          
          <div className="space-y-1.5 z-10 max-w-[65%]">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-sky-800 bg-sky-200/60 px-2 py-0.2 rounded-full uppercase tracking-wider">
                Don't Wait Around
              </span>
            </div>

            <h4 className="text-sm font-black text-gray-900 leading-tight">
              Repaired in 30 mins! ⏱️
            </h4>

            <p className="text-xs font-bold text-slate-700">
              Book Electrical Services <strong className="text-rose-600 font-black">@ ₹99</strong>
            </p>

            <button
              onClick={() => showToast('Opening Electrical Services booking...')}
              className="mt-1 px-4 py-2 rounded-xl bg-[#0F52BA] hover:bg-blue-700 text-white font-bold text-xs shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              Book Now
            </button>
          </div>

          {/* Banner Graphic / Icon */}
          <div className="w-24 h-24 rounded-2xl bg-white/80 border border-sky-200/60 flex items-center justify-center text-3xl shadow-xs shrink-0">
            👨‍🔧
          </div>

        </div>

      </main>

      {/* ======================================================== */}
      {/* MODAL: FIND DAILY HELP IN CAMPUS                         */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showFindHelpModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              className="w-full bg-white rounded-t-[32px] p-5 shadow-2xl border-t border-slate-100 max-h-[85vh] overflow-y-auto space-y-4"
            >
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto" />

              <div className="flex items-center justify-between pb-1">
                <div>
                  <h3 className="text-base font-bold text-gray-900">Find Daily Help</h3>
                  <p className="text-xs text-slate-500 font-medium">Verified maids, cooks & drivers in Prestige Palm</p>
                </div>
                <button
                  onClick={() => setShowFindHelpModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={findHelpQuery}
                  onChange={(e) => setFindHelpQuery(e.target.value)}
                  placeholder="Search by role: Maid, Cook, Driver, Babysitter..."
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-gray-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9384]/20"
                />
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                {['All', 'Maids', 'Cooks', 'Drivers', 'Babysitters'].map((tab) => (
                  <button
                    key={tab}
                    className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#0E9384] hover:text-white text-slate-600 text-xs font-bold shrink-0 transition-colors cursor-pointer"
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Sample Available Staff */}
              <div className="space-y-2.5 pt-1">
                {[
                  { name: 'Sunita Sharma', role: 'Cook & Meal Prep', rating: 4.9, flats: 5, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80' },
                  { name: 'Kavita Nair', role: 'Full House Maid', rating: 4.8, flats: 3, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80' },
                ].map((cand, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl border border-slate-200/80 hover:border-slate-300 flex items-center justify-between gap-3 bg-white shadow-2xs"
                  >
                    <div className="flex items-center gap-3">
                      <img src={cand.avatar} alt={cand.name} className="w-11 h-11 rounded-xl object-cover" />
                      <div>
                        <h4 className="text-xs font-bold text-gray-900">{cand.name}</h4>
                        <p className="text-[11px] text-slate-500 font-medium">{cand.role} · ★ {cand.rating}</p>
                        <span className="text-[10px] text-emerald-700 font-bold">Working in {cand.flats} flats in campus</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        showToast(`Request sent to hire ${cand.name}!`);
                        setShowFindHelpModal(false);
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#0E9384] text-white font-bold text-xs cursor-pointer hover:bg-[#0b776a]"
                    >
                      Hire
                    </button>
                  </div>
                ))}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 3. TOAST NOTIFICATION                                   */}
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
      {/* 4. BOTTOM NAVIGATION                                     */}
      {/* ======================================================== */}
      <HoodBottomNav />

    </div>
  );
};

