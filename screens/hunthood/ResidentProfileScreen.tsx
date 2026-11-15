// ResidentProfileScreen.tsx — Exact Pixel-Perfect Implementation of User Reference Design (media_1794331792285_6cd14e11.jpg)
// Features:
// 1. Soft Mint Silhouette Top Background with City Skylines
// 2. Exact Header (< Profile, Bell with Red Dot)
// 3. User Card with Green Pencil Badge, Name "Vinay", "7991696120", Edit Profile, Divider, Trophy 0 Rewards
// 4. Join VIP Membership Dark Green Card with Gold Crown, "Save Upto ₹20,000 on services & bookings", White Pill "Upgrade Now →"
// 5. My Flat: Apartment Building Photo, "🏠 Residing as Tenant", "TOWER-10-G003", "La Residentia", "Share Address <",
//    Passcode "969347 [copy]", 4 Action Columns (Add Family, Add Vehicles, Add Pets, Daily Help), Documents Row
// 6. Marketplace: 3 Columns (Orders, Listing, Messages with red dot)
// 7. Settings & IVR: Overlay Notifications with green toggle, Mobile Intercom (IVR), Notification Settings, Change Password
// 8. Support & Help: 4 Pastel Cards (Society Related Issues, Service Booking Issues, App Related Issues, Troubleshooting App)
// 9. Others: Share App, App Feedback, App Policies
// 10. Logout: Soft Pink/Red Button with Red Exit Icon
// 11. Footer: "Crafted in Bengaluru, India with ❤️", "Version 3.6.11"
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Bell,
  Edit2,
  Trophy,
  Crown,
  Building2,
  PlusCircle,
  Share2,
  Copy,
  Users,
  Car,
  PawPrint,
  Headphones,
  FileText,
  ChevronRight,
  ShoppingCart,
  Package,
  Layers,
  MessageSquare,
  Settings,
  PhoneCall,
  Lock,
  Wrench,
  Smartphone,
  Briefcase,
  LayoutGrid,
  Star,
  ShieldCheck,
  LogOut,
  Check,
  X,
  AlertTriangle,
  Wifi,
  Activity,
  CheckCircle2,
  User,
  Home,
  Heart,
  Sparkles,
  Ticket
} from 'lucide-react';
import { HoodStatusBar } from './design-system/HoodStatusBar';
import { triggerHaptic } from './design-system/HoodTokens';

export const ResidentProfileScreen: React.FC = () => {
  const navigate = useNavigate();

  // Core Profile State
  const [userName, setUserName] = useState('Vinay');
  const [userPhone, setUserPhone] = useState('7991696120');
  const [userEmail] = useState('vinay.resident@hunthood.com');
  const [rewardsCount] = useState(0);
  const [passcode] = useState('969347');
  const [overlayNotifications, setOverlayNotifications] = useState(true);

  // Micro-feedback states
  const [copiedPasscode, setCopiedPasscode] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals
  const [showEditModal, setShowEditModal] = useState(false);
  const [showVIPModal, setShowVIPModal] = useState(false);
  const [showAddFamilyModal, setShowAddFamilyModal] = useState(false);
  const [showAddPetModal, setShowAddPetModal] = useState(false);
  const [showDocumentsModal, setShowDocumentsModal] = useState(false);
  const [showDiagnosticsModal, setShowDiagnosticsModal] = useState(false);
  const [diagnosticsRunning, setDiagnosticsRunning] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Edit Profile Form State
  const [editName, setEditName] = useState(userName);
  const [editPhone, setEditPhone] = useState(userPhone);

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    setUserName(editName.trim());
    setUserPhone(editPhone.trim());
    setShowEditModal(false);
    showToast('Profile updated successfully!');
  };

  const handleCopyPasscode = () => {
    navigator.clipboard?.writeText(passcode);
    setCopiedPasscode(true);
    showToast(`Passcode ${passcode} copied to clipboard!`);
    setTimeout(() => setCopiedPasscode(false), 2000);
  };

  const handleShareAddress = () => {
    const address = 'Tower-10, Flat G003, La Residentia, Sarjapur Road, Bengaluru - 560100';
    navigator.clipboard?.writeText(address);
    setCopiedAddress(true);
    showToast('Address copied to clipboard!');
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  const runDiagnostics = () => {
    setDiagnosticsRunning(true);
    setTimeout(() => {
      setDiagnosticsRunning(false);
      showToast('All services operating nominally (100% OK)');
    }, 1400);
  };

  return (
    <div className="flex flex-col h-full bg-[#F4FAF8] select-none overflow-hidden relative font-sans text-slate-800">
      <HoodStatusBar />

      {/* ======================================================== */}
      {/* 1. TOP HEADER WITH SOFT SKYLINE SILHOUETTE BACKGROUND    */}
      {/* ======================================================== */}
      <div className="relative shrink-0">
        {/* Soft Mint Gradient Skyline Backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4F1E8] via-[#E6F7F1] to-[#F4FAF8] pointer-events-none overflow-hidden">
          {/* Subtle City Skyline Illustration on Top Right */}
          <svg
            className="absolute top-1 right-12 w-48 h-16 text-[#BFE8DC]/50 pointer-events-none"
            viewBox="0 0 200 60"
            fill="currentColor"
          >
            <rect x="10" y="30" width="18" height="30" rx="2" />
            <rect x="32" y="15" width="22" height="45" rx="2" />
            <rect x="58" y="25" width="16" height="35" rx="2" />
            <rect x="78" y="8" width="28" height="52" rx="2" />
            <rect x="110" y="22" width="20" height="38" rx="2" />
            <rect x="134" y="12" width="26" height="48" rx="2" />
            <rect x="164" y="28" width="24" height="32" rx="2" />
          </svg>
        </div>

        {/* Top Header Row: < Profile + Bell with Red Dot */}
        <header className="relative z-10 px-4 pt-3 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/hunthood')}
              className="w-9 h-9 rounded-full flex items-center justify-center text-gray-900 hover:bg-black/5 active:scale-95 transition-all cursor-pointer -ml-1"
              aria-label="Back"
            >
              <ChevronLeft size={24} strokeWidth={2.4} />
            </button>
            <h1 className="text-lg font-bold text-gray-900 tracking-tight">
              Profile
            </h1>
          </div>

          {/* Right: Bell with Red Notification Dot */}
          <button
            onClick={() => navigate('/hunthood/notifications')}
            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-900 hover:bg-black/5 active:scale-95 transition-all cursor-pointer relative"
            title="Notifications"
          >
            <Bell size={21} strokeWidth={2} />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#E4002B] ring-2 ring-white" />
          </button>
        </header>
      </div>

      {/* ======================================================== */}
      {/* 2. MAIN SCROLLABLE BODY (Exact Flow from Reference Image) */}
      {/* ======================================================== */}
      <main
        className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-28 space-y-3.5"
        style={{ scrollbarWidth: 'none' }}
      >
        {/* ======================================================== */}
        {/* CARD 1: USER IDENTITY HERO WITH REWARDS                  */}
        {/* ======================================================== */}
        <div className="bg-white rounded-2xl p-4 shadow-2xs border border-slate-100 flex items-center justify-between">
          {/* Left: Avatar with green pencil + Name + Phone + Edit */}
          <div className="flex items-center gap-3.5 min-w-0">
            {/* Avatar Circle with small green pencil edit badge */}
            <div className="relative shrink-0">
              <div className="w-14 h-14 rounded-full bg-[#E2E8F0] flex items-center justify-center text-slate-400">
                <User size={30} strokeWidth={2} className="text-slate-400" />
              </div>
              <button
                onClick={() => {
                  setEditName(userName);
                  setEditPhone(userPhone);
                  setShowEditModal(true);
                }}
                className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#0E9384] text-white flex items-center justify-center ring-2 ring-white shadow-xs cursor-pointer active:scale-95"
                title="Edit Photo"
              >
                <Edit2 size={10} strokeWidth={3} />
              </button>
            </div>

            {/* Name, Phone, Edit Profile */}
            <div className="min-w-0">
              <h2 className="text-base font-bold text-gray-900 leading-tight">
                {userName}
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {userPhone}
              </p>
              <button
                onClick={() => {
                  setEditName(userName);
                  setEditPhone(userPhone);
                  setShowEditModal(true);
                }}
                className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#0E9384] hover:text-[#0b776a] cursor-pointer"
              >
                <Edit2 size={12} strokeWidth={2.4} />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>

          {/* Right: Vertical Divider + Trophy 0 Rewards */}
          <div className="flex items-center gap-4 shrink-0 pl-3 border-l border-slate-100">
            <div
              onClick={() => showToast('Resident Rewards: 0 Coins. Pay maintenance on time to earn!')}
              className="flex flex-col items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div className="flex items-center gap-1.5">
                <Trophy size={16} className="text-amber-500 fill-amber-400 shrink-0" />
                <span className="text-base font-bold text-gray-900 leading-none">
                  {rewardsCount}
                </span>
              </div>
              <span className="text-xs text-slate-500 font-medium mt-1">
                Rewards
              </span>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* CARD 2: JOIN VIP MEMBERSHIP BANNER                       */}
        {/* ======================================================== */}
        <div
          onClick={() => setShowVIPModal(true)}
          className="relative bg-gradient-to-r from-[#074E3E] via-[#095745] to-[#043E30] rounded-2xl p-3.5 px-4 text-white shadow-xs flex items-center justify-between cursor-pointer hover:opacity-98 active:scale-[0.99] transition-all overflow-hidden"
        >
          {/* Subtle Crown Watermark in Background */}
          <Crown
            size={72}
            className="absolute -right-3 -bottom-3 text-white/5 pointer-events-none rotate-12"
          />

          {/* Left: Crown Icon + Text */}
          <div className="flex items-center gap-3 relative z-10 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-amber-400/20 flex items-center justify-center shrink-0">
              <Crown size={16} className="text-amber-400 fill-amber-400" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-white flex items-center gap-1">
                <span>Join</span>
                <span className="text-amber-300 font-black">VIP</span>
                <span>Membership</span>
              </div>
              <p className="text-[10.5px] text-emerald-200/90 font-medium mt-0.5 truncate">
                Save Upto ₹20,000 on services & bookings
              </p>
            </div>
          </div>

          {/* Right: Upgrade Now → Pill */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowVIPModal(true);
            }}
            className="px-3 py-1.5 rounded-full bg-white text-gray-900 text-xs font-bold shrink-0 shadow-xs hover:bg-slate-50 active:scale-95 transition-all flex items-center gap-1 cursor-pointer relative z-10"
          >
            <span>Upgrade Now</span>
            <span className="text-gray-900 font-bold">→</span>
          </button>
        </div>

        {/* ======================================================== */}
        {/* SECTION 3: MY FLAT                                       */}
        {/* ======================================================== */}
        <div className="space-y-2">
          {/* Section Header */}
          <div className="flex items-center justify-between px-0.5">
            <div className="flex items-center gap-1.5 text-sm font-bold text-gray-900">
              <Building2 size={17} className="text-[#0E9384]" />
              <span>My Flat</span>
            </div>
            <button
              onClick={() => showToast('Opening Flat Management...')}
              className="text-xs font-bold text-[#0E9384] hover:text-[#0b776a] flex items-center gap-1 cursor-pointer"
            >
              <PlusCircle size={14} strokeWidth={2.4} />
              <span>Add / Manage Flat</span>
            </button>
          </div>

          {/* Flat Card Container */}
          <div className="bg-white rounded-2xl p-4 shadow-2xs border border-slate-100 space-y-3.5">
            {/* Top Row: Building Thumbnail + Flat Details + Passcode Box */}
            <div className="flex items-start justify-between gap-3">
              {/* Left: Building Image + Info */}
              <div className="flex items-start gap-3 min-w-0">
                {/* Modern Apartment Building Image */}
                <img
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=200&h=200&q=80"
                  alt="La Residentia"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 shadow-2xs border border-slate-100"
                />

                <div className="min-w-0">
                  {/* Residing as Tenant Tag */}
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFF5EB] text-[#C25E00] text-[10px] font-semibold">
                    <Home size={10} className="text-[#C25E00]" />
                    <span>Residing as Tenant</span>
                  </span>

                  {/* Tower & Flat */}
                  <h3 className="text-sm font-bold text-gray-900 leading-tight mt-1">
                    TOWER-10-G003
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    La Residentia
                  </p>

                  {/* Share Address Button */}
                  <button
                    onClick={handleShareAddress}
                    className="mt-1.5 px-2.5 py-1 rounded-full border border-emerald-200/90 bg-emerald-50/40 text-[#0E9384] text-[11px] font-semibold flex items-center gap-1 hover:bg-emerald-50 active:scale-95 transition-all cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check size={11} strokeWidth={3} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <span>Share Address</span>
                        <Share2 size={11} />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right: Passcode Box with Copy Icon */}
              <div
                onClick={handleCopyPasscode}
                className="bg-[#F0FAF7] border border-emerald-100/80 rounded-xl p-2 px-3 text-center shrink-0 cursor-pointer hover:border-emerald-200 active:scale-95 transition-all"
                title="Tap to copy Passcode"
              >
                <span className="text-[10px] font-medium text-slate-500 block leading-none">
                  Passcode
                </span>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <span className="font-bold text-sm text-gray-900 tracking-wide font-mono">
                    {passcode}
                  </span>
                  {copiedPasscode ? (
                    <Check size={12} className="text-[#0E9384]" strokeWidth={3} />
                  ) : (
                    <Copy size={12} className="text-slate-500 hover:text-gray-900" />
                  )}
                </div>
              </div>
            </div>

            {/* 4 Action Columns (Add Family, Add Vehicles, Add Pets, Daily Help) */}
            <div className="grid grid-cols-4 gap-2 pt-1">
              {/* 1. Add Family */}
              <button
                onClick={() => setShowAddFamilyModal(true)}
                className="bg-[#F0FAF7] hover:bg-[#E4F5EE] active:scale-95 rounded-xl py-3 px-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
              >
                <Users size={19} className="text-[#0E9384]" strokeWidth={2.2} />
                <span className="text-[11px] font-bold text-gray-800 leading-tight mt-1.5">
                  Add<br />Family
                </span>
              </button>

              {/* 2. Add Vehicles */}
              <button
                onClick={() => navigate('/hunthood/vehicles')}
                className="bg-[#F0FAF7] hover:bg-[#E4F5EE] active:scale-95 rounded-xl py-3 px-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
              >
                <Car size={19} className="text-[#0E9384]" strokeWidth={2.2} />
                <span className="text-[11px] font-bold text-gray-800 leading-tight mt-1.5">
                  Add<br />Vehicles
                </span>
              </button>

              {/* 3. Add Pets */}
              <button
                onClick={() => setShowAddPetModal(true)}
                className="bg-[#F0FAF7] hover:bg-[#E4F5EE] active:scale-95 rounded-xl py-3 px-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
              >
                <PawPrint size={19} className="text-[#0E9384]" strokeWidth={2.2} />
                <span className="text-[11px] font-bold text-gray-800 leading-tight mt-1.5">
                  Add<br />Pets
                </span>
              </button>

              {/* 4. Daily Help */}
              <button
                onClick={() => navigate('/hunthood/daily-help')}
                className="bg-[#F0FAF7] hover:bg-[#E4F5EE] active:scale-95 rounded-xl py-3 px-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
              >
                <Headphones size={19} className="text-[#0E9384]" strokeWidth={2.2} />
                <span className="text-[11px] font-bold text-gray-800 leading-tight mt-1.5">
                  Daily<br />Help
                </span>
              </button>
            </div>

            {/* Documents Row */}
            <div
              onClick={() => setShowDocumentsModal(true)}
              className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-gray-800 hover:text-gray-900 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-[#0E9384]" />
                <span>Documents</span>
              </div>
              <ChevronRight size={15} className="text-slate-400" />
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SECTION 4: MARKETPLACE                                   */}
        {/* ======================================================== */}
        <div className="space-y-2">
          {/* Section Header */}
          <div className="flex items-center gap-1.5 text-sm font-bold text-gray-900 px-0.5">
            <ShoppingCart size={17} className="text-[#0E9384]" />
            <span>Marketplace</span>
          </div>

          {/* 3-Column Card */}
          <div className="bg-white rounded-2xl p-3.5 shadow-2xs border border-slate-100 grid grid-cols-3 divide-x divide-slate-100">
            {/* Orders */}
            <button
              onClick={() => navigate('/hunthood/marketplace')}
              className="py-1 flex flex-col items-center justify-center gap-1 cursor-pointer hover:opacity-80 active:scale-95 transition-all"
            >
              <Package size={22} className="text-[#0E9384]" strokeWidth={2} />
              <span className="text-xs font-bold text-gray-900">Orders</span>
            </button>

            {/* Listing */}
            <button
              onClick={() => navigate('/my-listings')}
              className="py-1 flex flex-col items-center justify-center gap-1 cursor-pointer hover:opacity-80 active:scale-95 transition-all"
            >
              <Layers size={22} className="text-[#0E9384]" strokeWidth={2} />
              <span className="text-xs font-bold text-gray-900">Listing</span>
            </button>

            {/* Messages with red notification dot */}
            <button
              onClick={() => navigate('/chats')}
              className="py-1 flex flex-col items-center justify-center gap-1 cursor-pointer hover:opacity-80 active:scale-95 transition-all"
            >
              <div className="relative">
                <MessageSquare size={22} className="text-[#0E9384]" strokeWidth={2} />
                <span className="w-2 h-2 rounded-full bg-rose-500 absolute -top-0.5 -right-0.5 ring-2 ring-white" />
              </div>
              <span className="text-xs font-bold text-gray-900">Messages</span>
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SECTION 5: SETTINGS & IVR                                */}
        {/* ======================================================== */}
        <div className="space-y-2">
          {/* Section Header */}
          <div className="flex items-center gap-1.5 text-sm font-bold text-gray-900 px-0.5">
            <Settings size={17} className="text-[#0E9384]" />
            <span>Settings & IVR</span>
          </div>

          {/* Inset List Card */}
          <div className="bg-white rounded-2xl shadow-2xs border border-slate-100 overflow-hidden divide-y divide-slate-100">
            {/* Enable Overlay Notifications with Switch */}
            <div className="p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-[#EBF7F5] text-[#0E9384] flex items-center justify-center shrink-0">
                  <Bell size={16} />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-gray-900 leading-tight">
                    Enable overlay notifications
                  </h4>
                  <p className="text-[10.5px] text-slate-400 font-medium mt-0.5">
                    Ensure you don't miss approval notifications
                  </p>
                </div>
              </div>

              {/* Green iOS Switch */}
              <button
                type="button"
                onClick={() => {
                  const nextState = !overlayNotifications;
                  setOverlayNotifications(nextState);
                  showToast(`Overlay notifications ${nextState ? 'enabled' : 'disabled'}`);
                }}
                className={`w-11 h-6 rounded-full transition-colors cursor-pointer p-0.5 relative shrink-0 focus:outline-none ${
                  overlayNotifications ? 'bg-[#10B981]' : 'bg-slate-200'
                }`}
                aria-label="Toggle overlay notifications"
              >
                <motion.div
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className={`w-5 h-5 rounded-full bg-white shadow-xs ${
                    overlayNotifications ? 'ml-5' : 'ml-0'
                  }`}
                />
              </button>
            </div>

            {/* Mobile Intercom (IVR) */}
            <button
              onClick={() => showToast('Connecting to Mobile Intercom (IVR)...')}
              className="w-full p-3.5 flex items-center justify-between text-xs font-semibold text-gray-900 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EBF7F5] text-[#0E9384] flex items-center justify-center shrink-0">
                  <PhoneCall size={15} />
                </div>
                <span>Mobile Intercom (IVR)</span>
              </div>
              <ChevronRight size={15} className="text-slate-400" />
            </button>

            {/* Notification Settings */}
            <button
              onClick={() => navigate('/hunthood/notifications')}
              className="w-full p-3.5 flex items-center justify-between text-xs font-semibold text-gray-900 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EBF7F5] text-[#0E9384] flex items-center justify-center shrink-0">
                  <Bell size={15} />
                </div>
                <span>Notification Settings</span>
              </div>
              <ChevronRight size={15} className="text-slate-400" />
            </button>

            {/* Change Password */}
            <button
              onClick={() => navigate('/change-password')}
              className="w-full p-3.5 flex items-center justify-between text-xs font-semibold text-gray-900 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EBF7F5] text-[#0E9384] flex items-center justify-center shrink-0">
                  <Lock size={15} />
                </div>
                <span>Change Password</span>
              </div>
              <ChevronRight size={15} className="text-slate-400" />
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SECTION 6: SUPPORT & HELP (4 Pastel Grid Cards)          */}
        {/* ======================================================== */}
        <div className="space-y-2">
          {/* Section Header */}
          <div className="flex items-center gap-1.5 text-sm font-bold text-gray-900 px-0.5">
            <Headphones size={17} className="text-[#0E9384]" />
            <span>Support & Help</span>
          </div>

          {/* 4 Pastel Cards Grid (Exact from Reference Image) */}
          <div className="grid grid-cols-4 gap-2">
            {/* 1. Society Related Issues (Mint) */}
            <button
              onClick={() => navigate('/hunthood/helpdesk')}
              className="bg-[#EBF7F5] hover:bg-[#DFF2EE] active:scale-95 rounded-2xl py-3 px-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
            >
              <Building2 size={20} className="text-[#0E9384]" strokeWidth={2} />
              <span className="text-[10px] font-bold text-gray-800 leading-tight mt-1.5">
                Society<br />Related Issues
              </span>
            </button>

            {/* 2. Service Booking Issues (Peach) */}
            <button
              onClick={() => navigate('/hunthood/helpdesk')}
              className="bg-[#FFF5EB] hover:bg-[#FEEBD6] active:scale-95 rounded-2xl py-3 px-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
            >
              <Wrench size={20} className="text-[#F59E0B]" strokeWidth={2} />
              <span className="text-[10px] font-bold text-gray-800 leading-tight mt-1.5">
                Service<br />Booking Issues
              </span>
            </button>

            {/* 3. App Related Issues (Light Blue) */}
            <button
              onClick={() => showToast('Opening App Issues Desk...')}
              className="bg-[#EFF6FF] hover:bg-[#DBEAFE] active:scale-95 rounded-2xl py-3 px-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
            >
              <Smartphone size={20} className="text-[#3B82F6]" strokeWidth={2} />
              <span className="text-[10px] font-bold text-gray-800 leading-tight mt-1.5">
                App<br />Related Issues
              </span>
            </button>

            {/* 4. Troubleshooting App (Lavender) */}
            <button
              onClick={() => setShowDiagnosticsModal(true)}
              className="bg-[#F5F3FF] hover:bg-[#EDE9FE] active:scale-95 rounded-2xl py-3 px-1.5 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
            >
              <Briefcase size={20} className="text-[#8B5CF6]" strokeWidth={2} />
              <span className="text-[10px] font-bold text-gray-800 leading-tight mt-1.5">
                Troubleshooting<br />App
              </span>
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SECTION 7: OTHERS                                        */}
        {/* ======================================================== */}
        <div className="space-y-2">
          {/* Section Header */}
          <div className="flex items-center gap-1.5 text-sm font-bold text-gray-900 px-0.5">
            <LayoutGrid size={17} className="text-[#0E9384]" />
            <span>Others</span>
          </div>

          {/* Inset List Card */}
          <div className="bg-white rounded-2xl shadow-2xs border border-slate-100 overflow-hidden divide-y divide-slate-100">
            {/* Share App */}
            <button
              onClick={() => {
                navigator.clipboard?.writeText('https://hunthood.app/download');
                showToast('App link copied to clipboard!');
              }}
              className="w-full p-3.5 flex items-center justify-between text-xs font-semibold text-gray-900 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EBF7F5] text-[#0E9384] flex items-center justify-center shrink-0">
                  <Share2 size={15} />
                </div>
                <span>Share App</span>
              </div>
              <ChevronRight size={15} className="text-slate-400" />
            </button>

            {/* App Feedback */}
            <button
              onClick={() => showToast('Thank you! Feedback form opened.')}
              className="w-full p-3.5 flex items-center justify-between text-xs font-semibold text-gray-900 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EBF7F5] text-[#0E9384] flex items-center justify-center shrink-0">
                  <Star size={15} />
                </div>
                <span>App Feedback</span>
              </div>
              <ChevronRight size={15} className="text-slate-400" />
            </button>

            {/* App Policies */}
            <button
              onClick={() => showToast('Opening App Policies and Terms...')}
              className="w-full p-3.5 flex items-center justify-between text-xs font-semibold text-gray-900 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EBF7F5] text-[#0E9384] flex items-center justify-center shrink-0">
                  <ShieldCheck size={15} />
                </div>
                <span>App Policies</span>
              </div>
              <ChevronRight size={15} className="text-slate-400" />
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SECTION 8: LOGOUT BUTTON (Soft Red/Pink Container)       */}
        {/* ======================================================== */}
        <div className="pt-1">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full py-3.5 rounded-2xl bg-[#FFF0F2] hover:bg-[#FFE5E9] active:scale-[0.99] text-[#E11D48] text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer border border-rose-100/60"
          >
            <LogOut size={16} strokeWidth={2.4} />
            <span>Logout</span>
          </button>
        </div>

        {/* ======================================================== */}
        {/* SECTION 9: BRAND FOOTER (Exact from Reference Image)     */}
        {/* ======================================================== */}
        <div className="pt-2 pb-4 text-center space-y-1">
          <p className="text-[11px] font-medium text-slate-500 flex items-center justify-center gap-1">
            <span>Crafted in Bengaluru, India with</span>
            <Heart size={12} className="text-rose-500 fill-rose-500" />
          </p>
          <p className="text-[10px] text-slate-400 font-medium">
            Version 3.6.11
          </p>
        </div>
      </main>

      {/* ======================================================== */}
      {/* MODAL 1: EDIT PROFILE                                    */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showEditModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl relative border border-slate-100 text-left"
            >
              <button
                onClick={() => setShowEditModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#0E9384] flex items-center justify-center font-bold border border-emerald-100">
                  <Edit2 size={18} strokeWidth={2.4} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 leading-tight">Edit Profile</h3>
                  <p className="text-xs text-slate-400">Update resident details</p>
                </div>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-3.5 pt-1">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0E9384]/20"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0E9384]/20"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Registered Email (Read-Only)</label>
                  <input
                    type="email"
                    disabled
                    value={userEmail}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-11 rounded-xl bg-[#0E9384] hover:bg-[#0b776a] text-white font-bold text-xs shadow-xs cursor-pointer transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 2: VIP MEMBERSHIP BENEFITS SHEET                   */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showVIPModal && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="bg-white rounded-t-3xl sm:rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl relative border border-slate-100"
            >
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto -mt-1 mb-2 sm:hidden" />
              
              <button
                onClick={() => setShowVIPModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#074E3E] to-[#0D6B56] text-amber-400 flex items-center justify-center font-bold shadow-xs">
                  <Crown size={24} className="fill-amber-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 leading-tight">VIP Membership</h3>
                  <p className="text-xs text-[#0E9384] font-bold">Save Upto ₹20,000 on Services</p>
                </div>
              </div>

              <div className="space-y-2.5 pt-1 text-slate-700">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                  <Sparkles size={16} className="text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-gray-900 block leading-tight">Unlimited Free Visitor Passes</span>
                    <span className="text-[10px] text-slate-500">Zero convenience fee for guest & cab entries</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                  <ShieldCheck size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-gray-900 block leading-tight">Priority Security Response</span>
                    <span className="text-[10px] text-slate-500">Sub-60 second guard verification</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                  <Ticket size={16} className="text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-gray-900 block leading-tight">₹20,000 Vouchers</span>
                    <span className="text-[10px] text-slate-500">Home cleaning, appliance repair & painting vouchers</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setShowVIPModal(false);
                  showToast('VIP Membership activated successfully!');
                }}
                className="w-full h-11 rounded-xl bg-[#074E3E] hover:bg-[#064234] text-amber-300 font-bold text-xs shadow-md cursor-pointer mt-1 transition-colors"
              >
                Join VIP Membership · ₹999 / year
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 3: ADD FAMILY MEMBER                               */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showAddFamilyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl relative border border-slate-100 text-left"
            >
              <button
                onClick={() => setShowAddFamilyModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#0E9384] flex items-center justify-center font-bold border border-emerald-100">
                  <Users size={18} strokeWidth={2.4} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 leading-tight">Add Family</h3>
                  <p className="text-xs text-slate-400">Add co-residents for TOWER-10-G003</p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="Family Member Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0E9384]/20"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    placeholder="10-digit Mobile Number"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0E9384]/20"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Relationship</label>
                  <select className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-gray-900 bg-white focus:outline-none">
                    <option>Spouse</option>
                    <option>Parent</option>
                    <option>Child</option>
                    <option>Sibling / Other</option>
                  </select>
                </div>

                <button
                  onClick={() => {
                    setShowAddFamilyModal(false);
                    showToast('Family member added & invitation sent!');
                  }}
                  className="w-full h-11 rounded-xl bg-[#0E9384] hover:bg-[#0b776a] text-white font-bold text-xs shadow-xs cursor-pointer mt-2 transition-colors"
                >
                  Send Invite
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 4: ADD PET                                         */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showAddPetModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl relative border border-slate-100 text-left"
            >
              <button
                onClick={() => setShowAddPetModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#0E9384] flex items-center justify-center font-bold border border-emerald-100">
                  <PawPrint size={18} strokeWidth={2.4} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 leading-tight">Add Society Pet</h3>
                  <p className="text-xs text-slate-400">Register pet with security desk</p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Pet Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Bruno or Milo"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0E9384]/20"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Species</label>
                  <select className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-gray-900 bg-white focus:outline-none">
                    <option>Dog (Vaccinated)</option>
                    <option>Cat</option>
                    <option>Other Pet</option>
                  </select>
                </div>

                <button
                  onClick={() => {
                    setShowAddPetModal(false);
                    showToast('Pet registered in society records!');
                  }}
                  className="w-full h-11 rounded-xl bg-[#0E9384] hover:bg-[#0b776a] text-white font-bold text-xs shadow-xs cursor-pointer mt-2 transition-colors"
                >
                  Register Pet
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 5: DOCUMENTS & KYC SHEET                           */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showDocumentsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl relative border border-slate-100 text-left"
            >
              <button
                onClick={() => setShowDocumentsModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-[#0E9384] flex items-center justify-center font-bold border border-emerald-100">
                  <FileText size={18} strokeWidth={2.4} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 leading-tight">Documents</h3>
                  <p className="text-xs text-slate-400">TOWER-10-G003 Verified Records</p>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={18} className="text-[#0E9384]" />
                    <div>
                      <span className="text-xs font-bold text-gray-900 block leading-tight">Rental Agreement</span>
                      <span className="text-[10px] text-slate-400 font-mono">PDF · Signed & Stamped</span>
                    </div>
                  </div>
                  <button
                    onClick={() => showToast('Opening Rental Agreement PDF...')}
                    className="text-[11px] font-bold text-[#0E9384] hover:underline cursor-pointer"
                  >
                    View
                  </button>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={18} className="text-[#0E9384]" />
                    <div>
                      <span className="text-xs font-bold text-gray-900 block leading-tight">Tenant Police Verification</span>
                      <span className="text-[10px] text-slate-400 font-mono">Acknowledgment #LR-2024</span>
                    </div>
                  </div>
                  <button
                    onClick={() => showToast('Opening Police NOC Record...')}
                    className="text-[11px] font-bold text-[#0E9384] hover:underline cursor-pointer"
                  >
                    View
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  setShowDocumentsModal(false);
                  showToast('Document portal opened.');
                }}
                className="w-full h-11 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 cursor-pointer shadow-xs transition-colors"
              >
                Upload Document
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 6: TROUBLESHOOTING APP DIAGNOSTICS                 */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showDiagnosticsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl relative border border-slate-100 text-left"
            >
              <button
                onClick={() => setShowDiagnosticsModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-50 text-[#8B5CF6] flex items-center justify-center font-bold border border-purple-100">
                  <Briefcase size={18} strokeWidth={2.4} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 leading-tight">Troubleshooting App</h3>
                  <p className="text-xs text-slate-400">Gate security link & audio tests</p>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Wifi size={15} className="text-emerald-500" />
                    <span className="font-bold text-gray-900">Gate Intercom Link</span>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-emerald-600">ONLINE (14ms)</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Bell size={15} className="text-emerald-500" />
                    <span className="font-bold text-gray-900">Push Notifications</span>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-emerald-600">CONNECTED</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Activity size={15} className="text-emerald-500" />
                    <span className="font-bold text-gray-900">App Cache</span>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-emerald-600">HEALTHY</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    showToast('App cache cleared · Restarting services...');
                    setShowDiagnosticsModal(false);
                  }}
                  className="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-colors"
                >
                  Clear Cache
                </button>
                <button
                  type="button"
                  disabled={diagnosticsRunning}
                  onClick={runDiagnostics}
                  className="h-10 rounded-xl bg-[#0E9384] hover:bg-[#0b776a] text-white font-bold text-xs shadow-xs cursor-pointer flex items-center justify-center gap-1.5 transition-colors"
                >
                  {diagnosticsRunning ? 'Checking...' : 'Run Diagnostics'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 7: LOGOUT CONFIRMATION                             */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showLogoutModal && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm text-center space-y-3.5 shadow-2xl relative border border-slate-100"
            >
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-100 shadow-2xs">
                <AlertTriangle size={24} />
              </div>

              <div>
                <h3 className="text-base font-bold text-gray-900">Logout from Hunt Hood?</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  You will need to re-verify OTP (+91 {userPhone}) to manage gate approvals and flat payments.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowLogoutModal(false);
                    showToast('Logged out successfully');
                    navigate('/');
                  }}
                  className="h-11 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer shadow-xs transition-colors"
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* TOAST NOTIFICATION                                       */}
      {/* ======================================================== */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-4 right-4 z-50 bg-slate-900/95 backdrop-blur-sm text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold border border-slate-700"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Check size={11} strokeWidth={3} />
            </div>
            <span className="flex-1 leading-tight">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
