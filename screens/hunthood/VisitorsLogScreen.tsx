// VisitorsLogScreen.tsx — View All Visitors Flow (2026 UI/UX Design System)
// Complete Visitor Management Log: Real-time Entry/Exit, Filter Pills,
// Daily Help Strip, Call Security, Wrong Entry Reporting, and Pre-Approve FAB
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Phone,
  PhoneCall,
  SlidersHorizontal,
  CheckCircle2,
  Clock,
  ShieldAlert,
  UserCheck,
  Plus,
  X,
  Search,
  Check,
  Share2,
  QrCode,
  Copy,
  AlertTriangle,
  ChevronRight,
  Sparkles,
  Users,
  Lock,
  Ban,
  ChevronDown,
  Calendar,
  Building2,
  LogIn,
  LogOut,
  DoorOpen,
  BellOff,
  HelpCircle,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { HoodStatusBar } from './design-system/HoodStatusBar';
import { HoodBottomNav } from './design-system/HoodBottomNav';
import { triggerHaptic } from './design-system/HoodTokens';

export interface VisitorLogItem {
  id: string;
  name: string;
  company?: string;
  category: 'delivery' | 'help' | 'guest' | 'cab';
  categoryLabel: string;
  categoryColor: string;
  avatar: string;
  badgeLogo?: string;
  badgeBg?: string;
  approvalType: string;
  approvalBy: string;
  isAutoApproved?: boolean;
  timeRange: string;
  inTime?: string;
  outTime?: string;
  entryGate?: string;
  exitGate?: string;
  passId?: string;
  vehicleNo?: string;
  dateGroup: 'TODAY' | 'YESTERDAY' | '05 NOV 2026';
  status: 'INSIDE' | 'EXITED' | 'EXPECTED' | 'PRE_APPROVED';
  gate: string;
  phone: string;
  isPrivate?: boolean;
  isMarkedWrong?: boolean;
  isDenied?: boolean;
}

export const VisitorsLogScreen: React.FC = () => {
  const navigate = useNavigate();

  // Filter State
  const [activeFilter, setActiveFilter] = useState<'all' | 'help' | 'delivery' | 'guest' | 'cab'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  // Filters Modal State (Exact Reference Screen)
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedVisitDate, setSelectedVisitDate] = useState<string>('all');
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<('INSIDE' | 'EXPECTED' | 'EXITED')[]>([]);
  const [selectedTags, setSelectedTags] = useState<('private' | 'wrong' | 'denied')[]>([]);

  // Date Dropdown Options
  const DATE_OPTIONS = [
    { id: 'all', label: 'Select date' },
    { id: 'TODAY', label: 'Today' },
    { id: 'YESTERDAY', label: 'Yesterday' },
    { id: '05 NOV 2026', label: '05 Nov 2026' },
    { id: 'past_7_days', label: 'Past 7 Days' },
  ];

  // Modals & Drawers
  const [showPreApproveModal, setShowPreApproveModal] = useState(false);
  const [showSecurityCallModal, setShowSecurityCallModal] = useState(false);
  const [reportingVisitor, setReportingVisitor] = useState<VisitorLogItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Visitor Details Popup Bottom Sheet (Exact Content from Reference Image)
  const [selectedVisitorDetails, setSelectedVisitorDetails] = useState<VisitorLogItem | null>(null);
  const [showNotificationHelpModal, setShowNotificationHelpModal] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Pre-approve Form State
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestType, setGuestType] = useState('Guest');
  const [generatedPin, setGeneratedPin] = useState<string | null>(null);

  // Sample Visitor Log Data
  const [visitorLogs, setVisitorLogs] = useState<VisitorLogItem[]>([
    {
      id: 'v1',
      name: 'Zepto Express',
      company: 'Zepto',
      category: 'delivery',
      categoryLabel: 'Delivery',
      categoryColor: 'bg-purple-100 text-purple-700',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: 'Z',
      badgeBg: 'bg-purple-600',
      approvalType: 'Approved By',
      approvalBy: 'Vinay (Flat G003)',
      timeRange: '02:45 pm · Still Inside',
      inTime: '02:45 pm',
      outTime: 'Still Inside',
      entryGate: 'GATE NO-1',
      exitGate: 'Pending Exit',
      dateGroup: 'TODAY',
      status: 'INSIDE',
      gate: 'Main Gate 1',
      phone: '9845012345',
      passId: 'VP-2450'
    },
    {
      id: 'v2',
      name: 'Vikash Sharma',
      company: 'Personal Driver',
      category: 'help',
      categoryLabel: 'Daily Help',
      categoryColor: 'bg-emerald-100 text-emerald-700',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: '★',
      badgeBg: 'bg-emerald-600',
      approvalType: 'Passcode Verified',
      approvalBy: 'RFID Tag #DR-402',
      timeRange: '08:15 am · Still Inside',
      inTime: '08:15 am',
      outTime: 'Still Inside',
      entryGate: 'GATE NO-2',
      exitGate: 'Pending Exit',
      dateGroup: 'TODAY',
      status: 'INSIDE',
      gate: 'South Gate 2',
      phone: '9845198765',
      passId: 'VP-0815'
    },
    {
      id: 'v3',
      name: 'Amit',
      company: 'Zepto',
      category: 'delivery',
      categoryLabel: 'Delivery',
      categoryColor: 'bg-purple-100 text-purple-700',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: 'Z',
      badgeBg: 'bg-purple-600',
      approvalType: 'Approved By',
      approvalBy: 'Vinay',
      timeRange: '07:56 pm - 08:29 pm',
      inTime: '07:56 pm',
      outTime: '08:29 pm',
      entryGate: 'GATE NO-1',
      exitGate: 'GATE NO-1',
      dateGroup: 'YESTERDAY',
      status: 'EXITED',
      gate: 'GATE NO-1',
      phone: '7482036867',
      passId: 'VP-7482'
    },
    {
      id: 'v4',
      name: 'Zomato Delivery',
      company: 'Zomato',
      category: 'delivery',
      categoryLabel: 'Delivery',
      categoryColor: 'bg-rose-100 text-rose-700',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: 'Z',
      badgeBg: 'bg-red-600',
      approvalType: 'Auto-approved',
      approvalBy: 'Instant Gate Pass',
      isAutoApproved: true,
      timeRange: '06:25 am - 11:38 am',
      inTime: '06:25 am',
      outTime: '11:38 am',
      entryGate: 'GATE NO-1',
      exitGate: 'GATE NO-1',
      dateGroup: 'YESTERDAY',
      status: 'EXITED',
      gate: 'Main Gate 1',
      phone: '9845234567',
      passId: 'VP-0625'
    },
    {
      id: 'v5',
      name: 'Lakshmi Devi',
      company: 'Housekeeping & Maid',
      category: 'help',
      categoryLabel: 'Daily Help',
      categoryColor: 'bg-emerald-100 text-emerald-700',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: '★',
      badgeBg: 'bg-emerald-600',
      approvalType: 'Biometric Pass',
      approvalBy: 'Security Kiosk',
      timeRange: '07:30 am - 11:45 am',
      inTime: '07:30 am',
      outTime: '11:45 am',
      entryGate: 'GATE NO-3',
      exitGate: 'GATE NO-3',
      dateGroup: 'YESTERDAY',
      status: 'EXITED',
      gate: 'Service Gate 3',
      phone: '9845345678',
      passId: 'VP-0730'
    },
    {
      id: 'v6',
      name: 'Rahul Sharma',
      company: 'Personal Guest',
      category: 'guest',
      categoryLabel: 'Guest Pass',
      categoryColor: 'bg-blue-100 text-blue-700',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: 'PIN',
      badgeBg: 'bg-blue-600',
      approvalType: 'Pre-Approved PIN',
      approvalBy: 'Passcode 482916',
      timeRange: '04:15 pm - 09:30 pm',
      inTime: '04:15 pm',
      outTime: '09:30 pm',
      entryGate: 'GATE NO-1',
      exitGate: 'GATE NO-1',
      dateGroup: '05 NOV 2026',
      status: 'EXITED',
      gate: 'Main Gate 1',
      phone: '9845456789',
      passId: 'VP-4829'
    },
    {
      id: 'v7',
      name: 'Uber Premier',
      company: 'Uber',
      category: 'cab',
      categoryLabel: 'Cab Entry',
      categoryColor: 'bg-gray-100 text-gray-800',
      avatar: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: 'U',
      badgeBg: 'bg-black',
      approvalType: 'Vehicle OTP',
      approvalBy: 'KA 05 AB 1092',
      timeRange: '09:10 am - 09:28 am',
      inTime: '09:10 am',
      outTime: '09:28 am',
      entryGate: 'GATE NO-1',
      exitGate: 'GATE NO-1',
      dateGroup: '05 NOV 2026',
      status: 'EXITED',
      gate: 'Main Gate 1',
      phone: '9845567890',
      passId: 'VP-0910',
      vehicleNo: 'KA 05 AB 1092'
    },
    {
      id: 'v8',
      name: 'Amazon Parcel Delivery',
      company: 'Amazon',
      category: 'delivery',
      categoryLabel: 'Delivery',
      categoryColor: 'bg-amber-100 text-amber-800',
      avatar: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: 'a',
      badgeBg: 'bg-amber-600',
      approvalType: 'Pre-Approved Pass',
      approvalBy: 'Delivery PIN #9201',
      timeRange: 'Expected Today 07:30 pm',
      inTime: 'Expected 07:30 pm',
      outTime: 'Pending Arrival',
      entryGate: 'GATE NO-1',
      exitGate: 'GATE NO-1',
      dateGroup: 'TODAY',
      status: 'EXPECTED',
      gate: 'Main Gate 1',
      phone: '9845678901',
      passId: 'VP-9201'
    },
    {
      id: 'v9',
      name: 'Dr. Alok Verma',
      company: 'Consultation',
      category: 'guest',
      categoryLabel: 'Guest Pass',
      categoryColor: 'bg-purple-100 text-purple-700',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: '🔒',
      badgeBg: 'bg-purple-600',
      approvalType: 'Private Entry',
      approvalBy: 'Resident Confirmed',
      timeRange: '11:00 am - 12:15 pm',
      inTime: '11:00 am',
      outTime: '12:15 pm',
      entryGate: 'Tower Lobby G',
      exitGate: 'Tower Lobby G',
      dateGroup: 'TODAY',
      status: 'EXITED',
      gate: 'Tower Lobby G',
      phone: '9845789012',
      isPrivate: true,
      passId: 'VP-1100'
    },
    {
      id: 'v10',
      name: 'Unknown Courier',
      company: 'Unregistered Courier',
      category: 'delivery',
      categoryLabel: 'Flagged',
      categoryColor: 'bg-rose-100 text-rose-700',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: '⃠',
      badgeBg: 'bg-rose-600',
      approvalType: 'Security Flag',
      approvalBy: 'Reported by Flat G003',
      timeRange: '03:10 pm - 03:15 pm',
      inTime: '03:10 pm',
      outTime: '03:15 pm',
      entryGate: 'GATE NO-2',
      exitGate: 'GATE NO-2',
      dateGroup: 'YESTERDAY',
      status: 'EXITED',
      gate: 'Gate 2',
      phone: '9845890123',
      isMarkedWrong: true,
      passId: 'VP-0310'
    },
    {
      id: 'v11',
      name: 'Direct Sales Agent',
      company: 'Direct Promo',
      category: 'guest',
      categoryLabel: 'Denied Entry',
      categoryColor: 'bg-slate-100 text-slate-700',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: '✕',
      badgeBg: 'bg-slate-600',
      approvalType: 'Denied by Resident',
      approvalBy: 'Gate 1 Intercom Call',
      timeRange: '10:45 am · Blocked at Gate',
      inTime: '10:45 am',
      outTime: '10:47 am (Turned Away)',
      entryGate: 'GATE NO-1',
      exitGate: 'GATE NO-1',
      dateGroup: '05 NOV 2026',
      status: 'EXITED',
      gate: 'Gate 1 Barrier',
      phone: '9845901234',
      isDenied: true,
      passId: 'VP-1045'
    }
  ]);

  // Trigger Toast Notification
  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Active Advanced Filter Count
  const activeAdvancedFilterCount =
    (selectedVisitDate !== 'all' ? 1 : 0) +
    selectedStatus.length +
    selectedTags.length;

  const handleClearAllFilters = () => {
    setSelectedVisitDate('all');
    setSelectedStatus([]);
    setSelectedTags([]);
    setDateDropdownOpen(false);
    showToast('Filters cleared');
  };

  // Comprehensive Filter Logic
  const filteredVisitors = visitorLogs.filter((item) => {
    // 1. Horizontal pill category filter
    const matchesCategory = activeFilter === 'all' || item.category === activeFilter;

    // 2. Search query filter
    const matchesSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.company && item.company.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.approvalBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.includes(searchQuery);

    // 3. Visit Date filter
    let matchesDate = true;
    if (selectedVisitDate === 'TODAY') matchesDate = item.dateGroup === 'TODAY';
    else if (selectedVisitDate === 'YESTERDAY') matchesDate = item.dateGroup === 'YESTERDAY';
    else if (selectedVisitDate === '05 NOV 2026') matchesDate = item.dateGroup === '05 NOV 2026';
    else if (selectedVisitDate === 'past_7_days') matchesDate = true;

    // 4. Status filter
    let matchesStatus = true;
    if (selectedStatus.length > 0) {
      matchesStatus = selectedStatus.some((st) => item.status === st);
    }

    // 5. Tags filter
    let matchesTags = true;
    if (selectedTags.length > 0) {
      matchesTags = selectedTags.some((tag) => {
        if (tag === 'private') return !!item.isPrivate;
        if (tag === 'wrong') return !!item.isMarkedWrong;
        if (tag === 'denied') return !!item.isDenied;
        return false;
      });
    }

    return matchesCategory && matchesSearch && matchesDate && matchesStatus && matchesTags;
  });

  // Unique Date Groups in chronological order
  const dateGroups: ('TODAY' | 'YESTERDAY' | '05 NOV 2026')[] = ['TODAY', 'YESTERDAY', '05 NOV 2026'];

  // Handle Mark as Wrong Entry
  const handleMarkWrongEntry = (visitor: VisitorLogItem) => {
    setReportingVisitor(visitor);
  };

  const confirmWrongEntryReport = () => {
    if (!reportingVisitor) return;
    showToast(`Alert dispatched to Gate 1 security: Entry for ${reportingVisitor.name} flagged as wrong entry.`);
    setReportingVisitor(null);
  };

  // Generate PIN
  const handleCreatePass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName) return;
    const pin = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedPin(pin);

    // Add to state
    const newLog: VisitorLogItem = {
      id: `v_${Date.now()}`,
      name: guestName,
      company: guestType,
      category: 'guest',
      categoryLabel: 'Pre-Approved',
      categoryColor: 'bg-blue-100 text-blue-700',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&h=120&q=80',
      badgeLogo: '+',
      badgeBg: 'bg-blue-600',
      approvalType: 'Pre-Approved PIN',
      approvalBy: `PIN ${pin}`,
      timeRange: 'Valid Today until 11:59 PM',
      dateGroup: 'TODAY',
      status: 'PRE_APPROVED',
      gate: 'Any Gate',
      phone: guestPhone || '+91 99999 00000'
    };
    setVisitorLogs([newLog, ...visitorLogs]);
    showToast(`Pass created for ${guestName} with PIN ${pin}`);
  };

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      {/* ======================================================== */}
      {/* 1. TOP HEADER (Exact Flow Header)                        */}
      {/* ======================================================== */}
      <header className="px-3.5 py-3 bg-white border-b border-slate-100 flex items-center justify-between shrink-0 z-30 shadow-2xs">
        {/* Left: Back Arrow + Screen Title */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/hunthood')}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
          >
            <ChevronLeft size={22} strokeWidth={2.4} />
          </button>
          <div>
            <h1 className="text-base font-black text-gray-900 tracking-tight leading-none">
              Visitors
            </h1>
            <span className="text-[10px] font-bold text-slate-400 mt-0.5 block">
              Prestige Palm Heights · ER-10-G003
            </span>
          </div>
        </div>

        {/* Right: Call Security Button (Guards Directory Flow) */}
        <button
          onClick={() => navigate('/hunthood/guards-directory')}
          className="h-8 px-3 rounded-full bg-slate-100/90 hover:bg-slate-200 text-slate-800 font-black text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs border border-slate-200/60"
        >
          <PhoneCall size={13} strokeWidth={2.4} className="text-slate-700" />
          <span>Call Security</span>
        </button>
      </header>

      {/* ======================================================== */}
      {/* 2. FILTER PILLS STRIP (Hick's Law & Touch Ergonomics)    */}
      {/* ======================================================== */}
      <div className="px-3.5 py-2.5 bg-white border-b border-slate-100 shrink-0">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          
          {/* Advanced Filter Modal Trigger Button */}
          <button
            onClick={() => setShowFilterModal(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black shrink-0 transition-all cursor-pointer border ${
              activeAdvancedFilterCount > 0
                ? 'bg-[#0E9384]/10 text-[#0E9384] border-[#0E9384]/40 shadow-xs'
                : 'text-slate-700 border-slate-200/80 hover:bg-slate-50'
            }`}
          >
            <SlidersHorizontal size={13} strokeWidth={2.4} />
            <span>Filter</span>
            {activeAdvancedFilterCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#0E9384] text-white text-[10px] font-black flex items-center justify-center leading-none">
                {activeAdvancedFilterCount}
              </span>
            )}
          </button>

          {/* Quick Search Toggle */}
          <button
            onClick={() => setShowSearch(!showSearch)}
            className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 border transition-all cursor-pointer ${
              showSearch || searchQuery
                ? 'bg-slate-900 text-white border-slate-900'
                : 'text-slate-500 border-slate-200 hover:bg-slate-100'
            }`}
            title="Search logs"
          >
            <Search size={13} />
          </button>

          {/* All Pill */}
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-black shrink-0 transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-[#0E9384] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All
          </button>

          {/* Daily Helps Pill */}
          <button
            onClick={() => setActiveFilter('help')}
            className={`px-3 py-1.5 rounded-full text-xs font-black shrink-0 transition-all cursor-pointer ${
              activeFilter === 'help'
                ? 'bg-[#0E9384] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Daily Helps
          </button>

          {/* Delivery Pill */}
          <button
            onClick={() => setActiveFilter('delivery')}
            className={`px-3 py-1.5 rounded-full text-xs font-black shrink-0 transition-all cursor-pointer ${
              activeFilter === 'delivery'
                ? 'bg-[#0E9384] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Delivery
          </button>

          {/* Guests Pill */}
          <button
            onClick={() => setActiveFilter('guest')}
            className={`px-3 py-1.5 rounded-full text-xs font-black shrink-0 transition-all cursor-pointer ${
              activeFilter === 'guest'
                ? 'bg-[#0E9384] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Guests
          </button>

          {/* Cabs Pill */}
          <button
            onClick={() => setActiveFilter('cab')}
            className={`px-3 py-1.5 rounded-full text-xs font-black shrink-0 transition-all cursor-pointer ${
              activeFilter === 'cab'
                ? 'bg-[#0E9384] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Cabs
          </button>

        </div>

        {/* Optional Search Input Expand */}
        {showSearch && (
          <div className="pt-2">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search visitor by name, Zepto, Zomato, PIN..."
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-gray-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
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
        )}
      </div>

      {/* ======================================================== */}
      {/* 3. SCROLLABLE TIMELINE BODY                              */}
      {/* ======================================================== */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-3.5 py-3 space-y-3.5 pb-28" style={{ scrollbarWidth: 'none' }}>
        
        {/* "Your Daily Help" Elevated Shortcut Card */}
        <div
          onClick={() => navigate('/hunthood/daily-help')}
          className="bg-white rounded-2xl p-3.5 px-4 shadow-xs border border-slate-200/80 flex items-center justify-between cursor-pointer hover:border-slate-300 transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform">
              🧹
            </div>
            <div>
              <h3 className="text-xs font-black text-gray-900 tracking-tight">
                Your daily help
              </h3>
              <p className="text-[11px] font-medium text-slate-500 mt-0.5 leading-tight">
                View and manage added daily help & staff attendance
              </p>
            </div>
          </div>
          <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
        </div>

        {/* Chronological Timeline Groups */}
        {dateGroups.map((date) => {
          const groupItems = filteredVisitors.filter((v) => v.dateGroup === date);
          if (groupItems.length === 0) return null;

          return (
            <div key={date} className="space-y-2.5">
              
              {/* Date Group Header Divider */}
              <div className="flex items-center gap-3 py-1">
                <div className="h-px bg-slate-200/80 flex-1" />
                <span className="text-[10.5px] font-mono font-black uppercase tracking-widest text-slate-400">
                  {date}
                </span>
                <div className="h-px bg-slate-200/80 flex-1" />
              </div>

              {/* Cards in this Date Group */}
              <div className="space-y-2.5">
                {groupItems.map((visitor) => (
                  <div
                    key={visitor.id}
                    onClick={() => setSelectedVisitorDetails(visitor)}
                    className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer group active:scale-[0.995]"
                  >
                    {/* Top Body Row */}
                    <div className="p-3.5 flex items-start justify-between gap-3">
                      
                      {/* Left: Avatar with Service Logo Badge */}
                      <div className="relative shrink-0">
                        <div className="w-11 h-11 rounded-full p-0.5 bg-slate-100 border border-slate-200 overflow-hidden shadow-2xs">
                          <img
                            src={visitor.avatar}
                            alt={visitor.name}
                            className="w-full h-full object-cover rounded-full"
                          />
                        </div>
                        {visitor.badgeLogo && (
                          <div
                            className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full ${visitor.badgeBg} text-white font-black text-[9px] flex items-center justify-center border-2 border-white shadow-2xs`}
                          >
                            {visitor.badgeLogo}
                          </div>
                        )}
                      </div>

                      {/* Center: Visitor Info & Approval Status */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h4 className="text-xs font-black text-gray-900 leading-tight truncate group-hover:text-[#0E9384] transition-colors">
                            {visitor.name}
                          </h4>
                          <span className={`text-[9px] font-black px-1.5 py-0.2 rounded-md ${visitor.categoryColor}`}>
                            {visitor.categoryLabel}
                          </span>

                          {/* Status Badge */}
                          {visitor.status === 'INSIDE' && (
                            <span className="text-[8.5px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.2 rounded-full flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                              <span>Inside</span>
                            </span>
                          )}
                          {visitor.status === 'EXPECTED' && (
                            <span className="text-[8.5px] font-black bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.2 rounded-full flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                              <span>Expected</span>
                            </span>
                          )}
                          {visitor.status === 'EXITED' && (
                            <span className="text-[8.5px] font-black bg-slate-100 text-slate-600 border border-slate-200 px-1.5 py-0.2 rounded-full flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                              <span>Left</span>
                            </span>
                          )}

                          {/* Tags Badges */}
                          {visitor.isPrivate && (
                            <span className="text-[8.5px] font-black bg-purple-50 text-purple-700 border border-purple-200 px-1.5 py-0.2 rounded-md flex items-center gap-0.5">
                              <Lock size={9} />
                              <span>Private</span>
                            </span>
                          )}
                          {visitor.isMarkedWrong && (
                            <span className="text-[8.5px] font-black bg-rose-50 text-rose-700 border border-rose-200 px-1.5 py-0.2 rounded-md flex items-center gap-0.5">
                              <Ban size={9} />
                              <span>Wrong</span>
                            </span>
                          )}
                          {visitor.isDenied && (
                            <span className="text-[8.5px] font-black bg-slate-100 text-slate-700 border border-slate-300 px-1.5 py-0.2 rounded-md flex items-center gap-0.5">
                              <X size={9} />
                              <span>Denied</span>
                            </span>
                          )}
                        </div>

                        {/* Approval Info */}
                        <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-600 font-semibold">
                          <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                          <span className="truncate">
                            {visitor.approvalType} <strong className="font-black text-gray-900">{visitor.approvalBy}</strong>
                          </span>
                        </div>

                        {/* Timestamp */}
                        <div className="flex items-center gap-1 mt-0.5 text-[10.5px] text-slate-400 font-medium">
                          <Clock size={12} className="shrink-0" />
                          <span>{visitor.timeRange}</span>
                          <span className="text-slate-300">·</span>
                          <span>{visitor.gate}</span>
                        </div>
                      </div>

                      {/* Right: Phone Call Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          showToast(`Connecting direct call to ${visitor.name} (${visitor.phone})...`);
                        }}
                        className="w-9 h-9 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-2xs border border-emerald-100"
                        title="Call Visitor"
                      >
                        <Phone size={15} strokeWidth={2.4} />
                      </button>
                    </div>

                    {/* Bottom Action Row: "Mark as wrong entry" + Details cue */}
                    <div className="border-t border-slate-100 px-3.5 py-2 bg-slate-50/50 flex items-center justify-between text-xs">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkWrongEntry(visitor);
                        }}
                        className="flex items-center gap-1.5 text-slate-500 hover:text-rose-600 font-bold transition-colors cursor-pointer"
                      >
                        <ShieldAlert size={14} className="text-slate-400 hover:text-rose-600" />
                        <span className="text-[11px]">Mark as wrong entry</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            showToast(`Gate pass details for ${visitor.name} copied to clipboard!`);
                          }}
                          className="text-[10px] font-bold text-slate-400 hover:text-gray-700 flex items-center gap-0.5"
                        >
                          Pass #{visitor.id.toUpperCase()}
                        </button>
                        <ChevronRight size={13} className="text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          );
        })}

        {/* Empty State */}
        {filteredVisitors.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200 p-6 space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400 text-xl">
              🔍
            </div>
            <h4 className="text-xs font-black text-gray-900">No visitors found</h4>
            <p className="text-[11px] text-slate-500">
              No entries match the selected filter '{activeFilter}'.
            </p>
            <button
              onClick={() => { setActiveFilter('all'); setSearchQuery(''); }}
              className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-black mt-2 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </main>

      {/* ======================================================== */}
      {/* 4. FLOATING ACTION BUTTON (Fitts's Law Pre-Approve FAB)  */}
      {/* ======================================================== */}
      <div className="absolute bottom-16 right-4 z-30">
        <button
          onClick={() => navigate('/hunthood/pre-approve')}
          className="h-11 px-4 rounded-2xl bg-[#E4002B] hover:bg-[#C50025] active:scale-95 text-white font-black text-xs shadow-lg flex items-center gap-2 cursor-pointer transition-all border border-red-400/30"
        >
          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
            <UserCheck size={14} strokeWidth={2.6} />
          </div>
          <span>Pre-approve</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* 5. SIGNATURE 5-TAB BOTTOM NAVIGATION                     */}
      {/* ======================================================== */}
      <HoodBottomNav />

      {/* ======================================================== */}
      {/* MODAL 1: PRE-APPROVE VISITOR PASS (PIN & WHATSAPP)       */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showPreApproveModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full bg-white rounded-t-[28px] p-5 space-y-4 shadow-2xl border-t border-slate-100 max-h-[85vh] overflow-y-auto"
            >
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto" />

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-black text-gray-900">Pre-Approve Visitor</h3>
                  <p className="text-xs text-slate-500 font-medium">Issue 1-tap Gate PIN for fast campus entry</p>
                </div>
                <button
                  onClick={() => setShowPreApproveModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {!generatedPin ? (
                <form onSubmit={handleCreatePass} className="space-y-3.5">
                  
                  {/* Visitor Type Selector */}
                  <div>
                    <label className="text-xs font-black text-gray-800 block mb-1.5">
                      Visitor Type
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {['Guest', 'Delivery', 'Cab', 'Repair'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setGuestType(type)}
                          className={`py-2 px-1 rounded-xl text-xs font-black transition-all cursor-pointer border ${
                            guestType === type
                              ? 'bg-[#E4002B] text-white border-[#E4002B] shadow-xs'
                              : 'bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name Input */}
                  <div>
                    <label className="text-xs font-black text-gray-800 block mb-1">
                      Visitor / Driver Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Rahul Sharma, Amazon Driver"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-gray-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E4002B]/20 focus:border-[#E4002B]"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="text-xs font-black text-gray-800 block mb-1">
                      Mobile Number (Optional for WhatsApp Pass)
                    </label>
                    <input
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-gray-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E4002B]/20"
                    />
                  </div>

                  {/* Generate Button */}
                  <button
                    type="submit"
                    className="w-full h-11 rounded-xl bg-[#E4002B] hover:bg-red-700 text-white font-black text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Sparkles size={16} />
                    <span>Generate Gate PIN & Pass</span>
                  </button>
                </form>
              ) : (
                /* Generated PIN View */
                <div className="space-y-4 text-center py-2">
                  <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-200/60 px-2 py-0.5 rounded-full">
                      ✓ PASS ACTIVE FOR TODAY
                    </span>
                    <h4 className="text-sm font-black text-gray-900">
                      {guestName} ({guestType})
                    </h4>
                    <div className="text-3xl font-mono font-black tracking-widest text-[#E4002B] py-1">
                      {generatedPin.slice(0, 3)} · {generatedPin.slice(3)}
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Share this 6-digit PIN with the visitor for instant barrier gate entry.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        showToast(`PIN ${generatedPin} copied to clipboard!`);
                      }}
                      className="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-gray-800 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Copy size={14} />
                      <span>Copy PIN</span>
                    </button>

                    <button
                      onClick={() => {
                        showToast(`Gate Pass sent via WhatsApp to ${guestName}!`);
                        setShowPreApproveModal(false);
                      }}
                      className="h-10 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Share2 size={14} />
                      <span>WhatsApp Pass</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 2: CALL SECURITY GATE DIALOG                       */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showSecurityCallModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm text-center space-y-3 shadow-2xl relative"
            >
              <button
                onClick={() => setShowSecurityCallModal(false)}
                className="absolute top-3 right-3 text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto shadow-md">
                <PhoneCall size={24} />
              </div>

              <div>
                <h3 className="text-base font-black text-gray-900">Direct Gate Intercom</h3>
                <p className="text-xs text-slate-500 mt-0.5">Prestige Palm Heights Campus Guard Posts</p>
              </div>

              <div className="space-y-2 pt-1 text-left">
                {[
                  { name: 'Gate 1 (Main Entrance)', phone: '+91 80 4912 0001', guard: 'Head Guard Ram Singh · On Duty' },
                  { name: 'Gate 2 (South Gate / Cabs)', phone: '+91 80 4912 0002', guard: 'Guard Suresh B · On Duty' },
                  { name: 'Clubhouse & Security Desk', phone: '+91 80 4912 0005', guard: 'Central Intercom Desk' },
                ].map((post, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      showToast(`Calling ${post.name} (${post.phone})...`);
                      setShowSecurityCallModal(false);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-200/80 hover:bg-slate-50 flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-xs font-black text-gray-900">{post.name}</div>
                      <div className="text-[10px] text-slate-500 font-medium">{post.guard}</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <Phone size={14} />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 3: REPORT WRONG ENTRY ALERT                        */}
      {/* ======================================================== */}
      <AnimatePresence>
        {reportingVisitor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm text-center space-y-3.5 shadow-2xl relative"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-200 shadow-xs">
                <AlertTriangle size={26} strokeWidth={2.4} />
              </div>

              <div>
                <h3 className="text-base font-black text-gray-900">Mark as Wrong Entry?</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Did you not order or expect <strong className="text-gray-900 font-bold">{reportingVisitor.name}</strong> ({reportingVisitor.timeRange})?
                </p>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-xl text-[11px] text-slate-600 text-left border border-slate-200/80">
                ⚠️ Marking this entry will immediately trigger a security alert to Gate 1 guards and log the guard who permitted entry for investigation.
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => setReportingVisitor(null)}
                  className="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmWrongEntryReport}
                  className="h-10 rounded-xl bg-[#E4002B] hover:bg-red-700 text-white font-black text-xs cursor-pointer shadow-xs"
                >
                  Flag Security Alert
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 4: FILTERS BOTTOM SHEET (Exact Reference Flow)     */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showFilterModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="w-full bg-white rounded-t-[32px] p-6 shadow-2xl border-t border-slate-100 max-h-[90vh] overflow-y-auto flex flex-col"
            >
              {/* Drag Handle Bar */}
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-4 shrink-0" />

              {/* Header: Filters + Close */}
              <div className="flex items-center justify-between pb-4">
                <h3 className="text-xl font-bold text-gray-900 tracking-tight">
                  Filters
                </h3>
                <button
                  onClick={() => setShowFilterModal(false)}
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
                >
                  <X size={20} strokeWidth={2.2} />
                </button>
              </div>

              {/* Filter Body Sections */}
              <div className="space-y-6 pt-1 pb-6 flex-1">
                
                {/* 1. Visit Date Section */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-900 block">
                    Visit Date
                  </label>
                  
                  {/* Select date Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setDateDropdownOpen(!dateDropdownOpen)}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 text-left flex items-center justify-between transition-all cursor-pointer shadow-2xs"
                    >
                      <span className={`text-sm ${selectedVisitDate === 'all' ? 'text-slate-400 font-medium' : 'text-gray-900 font-bold'}`}>
                        {DATE_OPTIONS.find((d) => d.id === selectedVisitDate)?.label || 'Select date'}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-slate-400 transition-transform ${dateDropdownOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {/* Dropdown Options */}
                    <AnimatePresence>
                      {dateDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          className="absolute z-20 left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden py-1 divide-y divide-slate-100"
                        >
                          {DATE_OPTIONS.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {
                                setSelectedVisitDate(opt.id);
                                setDateDropdownOpen(false);
                              }}
                              className={`w-full px-4 py-2.5 text-left text-xs font-bold flex items-center justify-between cursor-pointer transition-colors ${
                                selectedVisitDate === opt.id
                                  ? 'bg-emerald-50 text-[#0E9384]'
                                  : 'text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <span>{opt.label}</span>
                              {selectedVisitDate === opt.id && (
                                <Check size={14} className="text-[#0E9384]" />
                              )}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* 2. Status Section */}
                <div className="space-y-2.5">
                  <label className="text-sm font-bold text-gray-900 block">
                    Status
                  </label>
                  
                  <div className="flex items-center gap-2.5 flex-wrap">
                    {/* Inside Pill */}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStatus((prev) =>
                          prev.includes('INSIDE')
                            ? prev.filter((s) => s !== 'INSIDE')
                            : [...prev, 'INSIDE']
                        );
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                        selectedStatus.includes('INSIDE')
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800 shadow-2xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>Inside</span>
                    </button>

                    {/* Expected Pill */}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStatus((prev) =>
                          prev.includes('EXPECTED')
                            ? prev.filter((s) => s !== 'EXPECTED')
                            : [...prev, 'EXPECTED']
                        );
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                        selectedStatus.includes('EXPECTED')
                          ? 'border-amber-500 bg-amber-50 text-amber-800 shadow-2xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" />
                      <span>Expected</span>
                    </button>

                    {/* Left Pill */}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStatus((prev) =>
                          prev.includes('EXITED')
                            ? prev.filter((s) => s !== 'EXITED')
                            : [...prev, 'EXITED']
                        );
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                        selectedStatus.includes('EXITED')
                          ? 'border-slate-600 bg-slate-100 text-slate-900 shadow-2xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0" />
                      <span>Left</span>
                    </button>
                  </div>
                </div>

                {/* 3. Tags Section */}
                <div className="space-y-2.5">
                  <label className="text-sm font-bold text-gray-900 block">
                    Tags
                  </label>

                  <div className="space-y-2">
                    {/* Row 1: Private Entry & Marked as wrong */}
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTags((prev) =>
                            prev.includes('private')
                              ? prev.filter((t) => t !== 'private')
                              : [...prev, 'private']
                          );
                        }}
                        className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                          selectedTags.includes('private')
                            ? 'border-purple-600 bg-purple-50 text-purple-800 shadow-2xs'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <Lock size={14} className={selectedTags.includes('private') ? 'text-purple-700' : 'text-slate-400'} />
                        <span>Private entry</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTags((prev) =>
                            prev.includes('wrong')
                              ? prev.filter((t) => t !== 'wrong')
                              : [...prev, 'wrong']
                          );
                        }}
                        className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                          selectedTags.includes('wrong')
                            ? 'border-rose-600 bg-rose-50 text-rose-800 shadow-2xs'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <Ban size={14} className={selectedTags.includes('wrong') ? 'text-rose-600' : 'text-slate-400'} />
                        <span>Marked as wrong</span>
                      </button>
                    </div>

                    {/* Row 2: Denied */}
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTags((prev) =>
                            prev.includes('denied')
                              ? prev.filter((t) => t !== 'denied')
                              : [...prev, 'denied']
                          );
                        }}
                        className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                          selectedTags.includes('denied')
                            ? 'border-slate-700 bg-slate-100 text-slate-900 shadow-2xs'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <X size={14} className={selectedTags.includes('denied') ? 'text-slate-800' : 'text-slate-400'} />
                        <span>Denied</span>
                      </button>
                    </div>
                  </div>

                  {/* Helper Text */}
                  <p className="text-xs text-slate-400 font-medium pt-1">
                    Only private entries made by you will be visible
                  </p>
                </div>

              </div>

              {/* Bottom Sticky Action Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleClearAllFilters}
                  className="text-[#0E9384] hover:text-[#0b776a] font-bold text-sm cursor-pointer px-1 py-2 transition-colors"
                >
                  Clear all
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowFilterModal(false);
                    showToast(`Showing ${filteredVisitors.length} filtered results`);
                  }}
                  className="px-8 py-3 rounded-full bg-[#0E9384] hover:bg-[#0b776a] active:scale-95 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  Show Results
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 5: VISITOR DETAILS POPUP BOTTOM SHEET             */}
      {/* (2026 Modern Redesign of Reference Screen)               */}
      {/* ======================================================== */}
      <AnimatePresence>
        {selectedVisitorDetails && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="w-full bg-white rounded-t-[32px] p-5 shadow-2xl border-t border-slate-100 max-h-[92vh] overflow-y-auto flex flex-col space-y-4"
            >
              {/* Drag Handle Bar */}
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto shrink-0" />

              {/* Top Campus Perk / Promo Banner (Modern 2026 Redesign of Amazon Now Promo) */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-amber-50 via-orange-50 to-amber-100 p-3.5 border border-amber-200/70 shadow-2xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center text-xl shrink-0 shadow-xs">
                    🍪
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-200/80 px-1.5 py-0.2 rounded-md">
                        CAMPUS PERK
                      </span>
                      <span className="text-[10.5px] font-bold text-amber-900">· Amazon Now</span>
                    </div>
                    <h4 className="text-xs font-black text-amber-950 truncate mt-0.5">
                      Craving something sweet? Get cookies now
                    </h4>
                    <p className="text-[10px] text-amber-800/80 font-medium">
                      Assured cashback · 10 min gate delivery
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => showToast('Opening Amazon Now Campus Store...')}
                  className="px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-black shrink-0 cursor-pointer shadow-xs active:scale-95 transition-all"
                >
                  Order Now
                </button>
              </div>

              {/* Visitor Identity Header Card */}
              <div className="bg-slate-50/90 rounded-2xl p-4 border border-slate-200/80 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  
                  {/* Avatar + Badge */}
                  <div className="relative shrink-0">
                    <div className="w-14 h-14 rounded-2xl p-0.5 bg-white border border-slate-200 overflow-hidden shadow-sm">
                      <img
                        src={selectedVisitorDetails.avatar}
                        alt={selectedVisitorDetails.name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                    {selectedVisitorDetails.badgeLogo && (
                      <div
                        className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${selectedVisitorDetails.badgeBg || 'bg-slate-900'} text-white font-black text-[10px] flex items-center justify-center border-2 border-white shadow-2xs`}
                      >
                        {selectedVisitorDetails.badgeLogo}
                      </div>
                    )}
                  </div>

                  {/* Name, Category & Status */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-black text-gray-900 leading-tight truncate">
                        {selectedVisitorDetails.name}
                      </h3>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${selectedVisitorDetails.categoryColor}`}>
                        {selectedVisitorDetails.categoryLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-1.5">
                      {selectedVisitorDetails.status === 'INSIDE' ? (
                        <span className="text-[10.5px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          Currently Inside Campus
                        </span>
                      ) : selectedVisitorDetails.status === 'EXPECTED' ? (
                        <span className="text-[10.5px] font-bold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded-full flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-amber-500" />
                          Expected Arrival
                        </span>
                      ) : (
                        <span className="text-[10.5px] font-bold text-slate-600 bg-slate-200/80 px-2 py-0.5 rounded-full flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-slate-400" />
                          Exited Campus
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedVisitorDetails(null)}
                  className="w-8 h-8 rounded-full bg-white hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer border border-slate-200/80 shadow-2xs shrink-0"
                >
                  <X size={18} strokeWidth={2.4} />
                </button>
              </div>

              {/* Detailed Bento Structured Cards */}
              <div className="space-y-2.5">
                
                {/* 1. Core Profile Details Card: Company, Phone, Approved By */}
                <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden shadow-2xs">
                  
                  {/* Company Row */}
                  <div className="p-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-slate-500">
                      <Building2 size={16} className="text-slate-400" />
                      <span className="text-xs font-bold text-slate-700">Company</span>
                    </div>
                    <span className="text-xs font-black text-gray-900">
                      {selectedVisitorDetails.company || selectedVisitorDetails.categoryLabel}
                    </span>
                  </div>

                  {/* Phone Row with Copy Action */}
                  <div className="p-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-slate-500">
                      <Phone size={16} className="text-slate-400" />
                      <span className="text-xs font-bold text-slate-700">Phone</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-black text-gray-900">
                        {selectedVisitorDetails.phone}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(selectedVisitorDetails.phone);
                          setCopiedPhone(true);
                          showToast(`Phone number ${selectedVisitorDetails.phone} copied!`);
                          setTimeout(() => setCopiedPhone(false), 2000);
                        }}
                        className="p-1 rounded-lg hover:bg-slate-100 text-[#0E9384] transition-colors cursor-pointer"
                        title="Copy phone"
                      >
                        {copiedPhone ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  {/* Approved By Row */}
                  <div className="p-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-slate-500">
                      <ShieldCheck size={16} className="text-emerald-600" />
                      <span className="text-xs font-bold text-slate-700">Approved By</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-black text-gray-900">
                        {selectedVisitorDetails.approvalBy}
                      </span>
                      {selectedVisitorDetails.isAutoApproved && (
                        <span className="text-[9px] font-black bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded-md">
                          Auto
                        </span>
                      )}
                    </div>
                  </div>

                </div>

                {/* 2. Campus Movement Card: In Time, Out Time, Entry Gate, Exit Gate */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between text-[10.5px] font-black uppercase tracking-wider text-slate-400 pb-1 border-b border-slate-100">
                    <span>Gate Movement</span>
                    <span>Pass #{selectedVisitorDetails.passId || selectedVisitorDetails.id.toUpperCase()}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    
                    {/* In Time & Entry Gate */}
                    <div className="bg-emerald-50/70 rounded-xl p-3 border border-emerald-100/90 space-y-1">
                      <div className="flex items-center gap-1.5 text-emerald-800 text-[11px] font-bold">
                        <LogIn size={14} className="text-emerald-600" />
                        <span>In time</span>
                      </div>
                      <div className="text-sm font-black text-emerald-950 font-mono">
                        {selectedVisitorDetails.inTime || '07:56 pm'}
                      </div>
                      <div className="text-[10px] text-emerald-800/80 font-bold flex items-center gap-1 pt-0.5">
                        <DoorOpen size={12} />
                        <span>Entry: {selectedVisitorDetails.entryGate || 'GATE NO-1'}</span>
                      </div>
                    </div>

                    {/* Out Time & Exit Gate */}
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-1">
                      <div className="flex items-center gap-1.5 text-slate-700 text-[11px] font-bold">
                        <LogOut size={14} className="text-slate-500" />
                        <span>Out time</span>
                      </div>
                      <div className="text-sm font-black text-gray-900 font-mono">
                        {selectedVisitorDetails.outTime || (selectedVisitorDetails.status === 'INSIDE' ? 'Still Inside' : '08:29 pm')}
                      </div>
                      <div className="text-[10px] text-slate-500 font-bold flex items-center gap-1 pt-0.5">
                        <DoorOpen size={12} />
                        <span>Exit: {selectedVisitorDetails.exitGate || (selectedVisitorDetails.status === 'INSIDE' ? 'Pending Exit' : 'GATE NO-1')}</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* 3. Notification Troubleshooting Prompt */}
                <button
                  type="button"
                  onClick={() => setShowNotificationHelpModal(true)}
                  className="w-full p-3 rounded-2xl bg-rose-50/70 hover:bg-rose-100/80 border border-rose-200/80 flex items-center justify-between text-left transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <BellOff size={15} className="text-rose-600 shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-rose-700 underline underline-offset-2">
                      Did not receive notification?
                    </span>
                  </div>
                  <HelpCircle size={15} className="text-rose-400 group-hover:text-rose-600" />
                </button>

              </div>

              {/* Bottom Sticky Action Buttons (Wrong Entry & Call) */}
              <div className="pt-2 grid grid-cols-2 gap-2.5">
                
                {/* Left: Wrong Entry */}
                <button
                  type="button"
                  onClick={() => {
                    const v = selectedVisitorDetails;
                    setSelectedVisitorDetails(null);
                    handleMarkWrongEntry(v);
                  }}
                  className="h-12 rounded-2xl bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 font-black text-xs flex items-center justify-center gap-2 cursor-pointer shadow-2xs active:scale-95 transition-all"
                >
                  <Ban size={15} strokeWidth={2.4} />
                  <span>Wrong Entry</span>
                </button>

                {/* Right: Call */}
                <button
                  type="button"
                  onClick={() => {
                    showToast(`Connecting direct call to ${selectedVisitorDetails.name} (${selectedVisitorDetails.phone})...`);
                  }}
                  className="h-12 rounded-2xl bg-[#0E9384] hover:bg-[#0b776a] text-white font-black text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95 transition-all"
                >
                  <Phone size={15} strokeWidth={2.4} />
                  <span>Call</span>
                </button>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 6: NOTIFICATION TROUBLESHOOTING SHEET              */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showNotificationHelpModal && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setShowNotificationHelpModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <X size={16} />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
                <BellOff size={22} />
              </div>

              <div>
                <h3 className="text-base font-black text-gray-900">Why was there no gate chime?</h3>
                <p className="text-xs text-slate-500 mt-0.5">Here are common reasons gate entry notifications might be silent:</p>
              </div>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2">
                  <span className="font-bold text-gray-900 shrink-0">1.</span>
                  <span><strong>Auto-Approved delivery:</strong> If you or another flat member pre-approved this delivery or service PIN, entry is permitted without buzzing your phone.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2">
                  <span className="font-bold text-gray-900 shrink-0">2.</span>
                  <span><strong>Device DND / Battery Saver:</strong> Android battery optimization may delay gate VoIP calls unless background push is enabled in system settings.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2">
                  <span className="font-bold text-gray-900 shrink-0">3.</span>
                  <span><strong>Guard intercom override:</strong> Guard Ram Singh manually verified the parcel label and permitted contactless delivery.</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    showToast('Playing test Hunt Hood campus doorbell chime...');
                    setShowNotificationHelpModal(false);
                  }}
                  className="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
                >
                  Test Gate Chime
                </button>
                <button
                  type="button"
                  onClick={() => setShowNotificationHelpModal(false)}
                  className="h-10 rounded-xl bg-[#0E9384] text-white font-bold text-xs cursor-pointer shadow-xs"
                >
                  Got It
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
            className="fixed bottom-20 left-4 right-4 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <Check size={12} strokeWidth={3} />
            </div>
            <span className="flex-1">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

