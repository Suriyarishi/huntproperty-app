// HuntHoodHub.tsx — Complete 2026 Redesign of Hunt Hood Hub
// Matches exact reference screenshots: Greeting header, Emerald Society Card, 4-Tab Bento Dock,
// Secondary Due Strip, Your Actions Shortcuts, All Hub 8 Modules, and Signature Bottom Nav
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  CreditCard,
  Building2,
  Wrench,
  Edit3,
  X,
  Check,
  Sparkles,
  Megaphone,
  AlertTriangle,
  Car,
  ShoppingBag,
  UserCheck,
  ArrowRight,
  Waves,
  MessageSquare,
  Users,
  QrCode,
  Radio,
  FileText,
  RotateCcw,
  Plug,
  Building,
  Truck,
  Paintbrush,
  Hammer,
  Home,
  PhoneCall
} from 'lucide-react';
import { HoodStatusBar } from './design-system/HoodStatusBar';
import { HoodBottomNav } from './design-system/HoodBottomNav';
import { triggerHaptic } from './design-system/HoodTokens';

export const HuntHoodHub: React.FC = () => {
  const navigate = useNavigate();
  const [activeTopTab, setActiveTopTab] = useState<'visitors' | 'bills' | 'society' | 'services'>('bills');
  const [societyModalOpen, setSocietyModalOpen] = useState(false);
  const [selectedFlat, setSelectedFlat] = useState('Unit B-402 · 2BHK');
  const [selectedSociety, setSelectedSociety] = useState('Prestige Palm Heights');
  const [selectedService, setSelectedService] = useState<{ title: string; price: string; eta: string; desc: string } | null>(null);
  const [serviceBookedToast, setServiceBookedToast] = useState<string | null>(null);

  // 4 Top Signature Segmented Tabs
  const TOP_TABS = [
    { id: 'visitors' as const, label: 'Visitors', icon: ShieldCheck, badge: null },
    { id: 'bills' as const, label: 'My Bills', icon: CreditCard, badge: null },
    { id: 'society' as const, label: 'Society', icon: Building2, badge: null },
    { id: 'services' as const, label: 'Services', icon: Wrench, badge: '15m⚡' },
  ];

  // 8 Core Hub Modules matching Screenshot 1
  const ALL_MODULES = [
    {
      id: 'gate',
      title: 'Gate & Security',
      subtitle: 'Passes, staff & intercom',
      route: '/hunthood/gate',
      badge: 'Protected',
      badgeColor: 'bg-emerald-50 text-[#00C058]',
      illustration: (
        <div className="w-16 h-12 relative flex items-center justify-center">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-2xs">
            <ShieldCheck size={22} strokeWidth={2.4} />
          </div>
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-black border-2 border-white shadow-xs">
            ✓
          </span>
        </div>
      )
    },
    {
      id: 'payments',
      title: 'Society Payments',
      subtitle: 'Maintenance, bills & ledger',
      route: '/hunthood/payments',
      badge: '₹3,072 Due',
      badgeColor: 'bg-rose-50 text-[#E4002B]',
      illustration: (
        <div className="w-16 h-12 relative flex items-center justify-center">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#00C058] shadow-2xs">
            <CreditCard size={22} strokeWidth={2.4} />
          </div>
          <span className="absolute -top-1 -right-1 px-1.5 py-0.2 rounded-full bg-[#E4002B] text-white text-[8px] font-black shadow-xs">
            DUE
          </span>
        </div>
      )
    },
    {
      id: 'helpdesk',
      title: 'Helpdesk & Services',
      subtitle: 'Complaints & home repairs',
      route: '/hunthood/helpdesk',
      badge: '15m Express',
      badgeColor: 'bg-amber-50 text-amber-700',
      illustration: (
        <div className="w-16 h-12 relative flex items-center justify-center">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shadow-2xs">
            <Wrench size={22} strokeWidth={2.4} />
          </div>
          <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[8px] font-black shadow-xs">
            15m⚡
          </span>
        </div>
      )
    },
    {
      id: 'amenities',
      title: 'Amenity Booking',
      subtitle: 'Pool, clubhouse & courts',
      route: '/hunthood/amenities',
      badge: 'Free Slot',
      badgeColor: 'bg-teal-50 text-teal-700',
      illustration: (
        <div className="w-16 h-12 relative flex items-center justify-center">
          <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shadow-2xs">
            <Waves size={22} strokeWidth={2.4} />
          </div>
        </div>
      )
    },
    {
      id: 'community',
      title: 'Community & Forum',
      subtitle: 'Notices, polls & directory',
      route: '/hunthood/community',
      badge: '3 New',
      badgeColor: 'bg-blue-50 text-blue-700',
      illustration: (
        <div className="w-16 h-12 relative flex items-center justify-center">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-2xs">
            <MessageSquare size={22} strokeWidth={2.4} />
          </div>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-blue-600 border border-white" />
        </div>
      )
    },
    {
      id: 'sos',
      title: 'SOS Emergency',
      subtitle: '1-touch alarm & guard call',
      route: '/hunthood/sos',
      badge: '24/7 Guard',
      badgeColor: 'bg-rose-50 text-rose-700',
      illustration: (
        <div className="w-16 h-12 relative flex items-center justify-center">
          <div className="w-10 h-10 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shadow-2xs">
            <AlertTriangle size={22} strokeWidth={2.4} />
          </div>
        </div>
      )
    },
    {
      id: 'vehicles',
      title: 'Vehicles & Parking',
      subtitle: 'Fastag RFID & EV charge',
      route: '/hunthood/vehicles',
      badge: '2 Parked',
      badgeColor: 'bg-sky-50 text-sky-700',
      illustration: (
        <div className="w-16 h-12 relative flex items-center justify-center">
          <div className="w-10 h-10 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shadow-2xs">
            <Car size={22} strokeWidth={2.4} />
          </div>
        </div>
      )
    },
    {
      id: 'marketplace',
      title: 'Society Bazaar',
      subtitle: 'Buy, sell & flatmates',
      route: '/hunthood/marketplace',
      badge: 'Active Deals',
      badgeColor: 'bg-purple-50 text-purple-700',
      illustration: (
        <div className="w-16 h-12 relative flex items-center justify-center">
          <div className="w-10 h-10 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shadow-2xs">
            <ShoppingBag size={22} strokeWidth={2.4} />
          </div>
        </div>
      )
    },
  ];

  return (
    <div className="flex flex-col h-full bg-[#FFFFFF] select-none overflow-hidden relative font-sans text-gray-900">
      {/* Real Mobile Status Bar */}
      <HoodStatusBar />

      {/* ======================================================== */}
      {/* 1. TOP GREETING HEADER (Exact Reference Screen 1)        */}
      {/* ======================================================== */}
      <header className="px-4 pt-2.5 pb-2 bg-white flex items-center justify-between shrink-0 z-30">
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <div className="w-4 h-4 rounded bg-[#00C058] flex items-center justify-center text-white shadow-2xs">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 21V10l5-4 5 4v11" />
                <path d="M12 14v4" />
              </svg>
            </div>
            <span className="text-[10px] font-black tracking-wider text-gray-900 uppercase">
              Hunt Lockdoor
            </span>
          </div>
          <h1 className="text-[18px] font-black text-gray-950 tracking-tight flex items-center gap-1.5">
            <span>Good Morning, Rishi</span>
            <Sparkles size={16} className="text-[#00C058]" />
          </h1>
          <p className="text-[11px] text-gray-500 font-semibold">
            Here's your society update
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate('/search')}
            className="w-9 h-9 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-700 transition-colors cursor-pointer"
            aria-label="Search"
          >
            <Search size={20} strokeWidth={2.4} />
          </button>

          <button
            onClick={() => navigate('/hunthood/profile')}
            className="w-9 h-9 rounded-full bg-[#00C058] text-white font-black text-sm flex items-center justify-center shadow-xs cursor-pointer ring-2 ring-white active:scale-95 hover:scale-105 transition-transform"
            title="Resident Profile"
          >
            V
          </button>
        </div>
      </header>

      {/* ======================================================== */}
      {/* SCROLLABLE FEED BODY                                     */}
      {/* ======================================================== */}
      <main
        className="flex-1 overflow-y-auto no-scrollbar px-3 space-y-3 pb-28"
        style={{ scrollbarWidth: 'none' }}
      >
        {/* ====================================================== */}
        {/* 2. SOCIETY EMERALD HERO CARD                           */}
        {/* ====================================================== */}
        <div className="relative rounded-[22px] bg-gradient-to-r from-[#00C853] via-[#00BF58] to-[#00A84D] p-4 text-white shadow-sm overflow-hidden flex items-center justify-between">
          <div className="z-10">
            <button
              onClick={() => setSocietyModalOpen(true)}
              className="flex items-center gap-1 text-left cursor-pointer group"
            >
              <span className="font-black text-base tracking-tight text-white group-hover:text-emerald-100 transition-colors">
                {selectedSociety}
              </span>
              <ChevronDown size={17} className="text-white/90" />
            </button>
            <p className="text-xs font-semibold text-white/90 mt-1">
              {selectedFlat}
            </p>
          </div>

          {/* Clean High-Rise Building 3D Graphic */}
          <div className="w-24 h-16 relative shrink-0 z-10 flex items-center justify-end">
            <img
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=260&q=80"
              alt="Prestige Palm Heights"
              className="w-22 h-14 object-cover rounded-xl shadow-md border border-white/40"
            />
          </div>

          {/* Translucent Corner Artwork */}
          <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
        </div>

        {/* ====================================================== */}
        {/* 3. SEGMENTED TABS BENTO INTERACTION DOCK               */}
        {/* ====================================================== */}
        <div className="bg-gradient-to-b from-[#EBF9F1] via-[#F4FBF7] to-[#E6F8EF] rounded-3xl p-3 border border-emerald-100/90 shadow-2xs space-y-3">
          
          {/* Top 4 Tabs Navigation Segment */}
          <div className="bg-white/80 backdrop-blur-xs p-1 rounded-2xl flex items-center justify-between gap-1 border border-emerald-100/60 shadow-2xs">
            {TOP_TABS.map((tab) => {
              const isActive = activeTopTab === tab.id;
              const IconComp = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    triggerHaptic('selection');
                    setActiveTopTab(tab.id);
                  }}
                  className={`flex-1 py-2 px-1 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer relative ${
                    isActive
                      ? 'bg-white text-gray-950 shadow-xs font-black'
                      : 'text-gray-500 font-semibold hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-1 mb-0.5 relative">
                    <IconComp
                      size={17}
                      strokeWidth={isActive ? 2.6 : 2}
                      className={isActive ? 'text-[#00C058]' : 'text-gray-400'}
                    />
                    {tab.badge && (
                      <span className="text-[8px] px-1 py-0.2 rounded-full font-black leading-none bg-amber-400 text-gray-950">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-[11px] leading-tight tracking-tight ${isActive ? 'text-gray-950 font-black' : 'text-gray-500'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Intelligent Dynamic Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTopTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              {/* TAB 1: VISITORS & GATE */}
              {activeTopTab === 'visitors' && (
                <div className="space-y-3">
                  {/* Pre-Approve Row */}
                  <div className="bg-white rounded-2xl p-3 shadow-2xs border border-gray-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-gray-900">
                        Pre-Approve Visitors
                      </span>
                      <button
                        onClick={() => navigate('/hunthood/pre-approve')}
                        className="text-[11px] font-bold text-[#00C058] flex items-center gap-0.5 hover:underline"
                      >
                        New Pass +
                      </button>
                    </div>

                    <div className="grid grid-cols-4 gap-2 pt-1">
                      {[
                        { label: 'Delivery', icon: Truck, color: 'text-[#00C058]', bg: 'bg-[#E8F8EE]', route: '/hunthood/pre-approve' },
                        { label: 'Guest', icon: Users, color: 'text-[#7A5AF8]', bg: 'bg-[#F5F3FF]', route: '/hunthood/pre-approve' },
                        { label: 'Cab', icon: Car, color: 'text-[#175CD3]', bg: 'bg-[#EFF8FF]', route: '/hunthood/pre-approve' },
                        { label: 'Others', icon: Wrench, color: 'text-[#B54708]', bg: 'bg-[#FFFAEB]', route: '/hunthood/pre-approve' },
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => navigate(item.route)}
                          className="p-2.5 rounded-2xl bg-white hover:bg-gray-50 border border-gray-100 flex flex-col items-center justify-center text-center cursor-pointer transition-all active:scale-95 group shadow-2xs"
                        >
                          <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-1 group-hover:scale-105 transition-transform`}>
                            <item.icon size={19} strokeWidth={2.4} />
                          </div>
                          <span className="text-[10px] font-bold text-gray-800">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Gate 1 & 2 Live Feed */}
                  <div className="p-3 bg-white rounded-2xl border border-gray-100 shadow-2xs flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-emerald-100 text-[#00C058] flex items-center justify-center">
                        <ShieldCheck size={18} strokeWidth={2.4} />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <h4 className="text-xs font-black text-gray-900">Gate 1 Live</h4>
                        </div>
                        <p className="text-[10px] text-gray-500 font-medium mt-0.5">Flipkart delivery arrived at Main Barrier</p>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate('/hunthood/visitors')}
                      className="px-3 py-1.5 rounded-full bg-[#00C058] text-white text-[10.5px] font-black cursor-pointer shadow-2xs hover:bg-[#00B050]"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: MY BILLS (Exact Design & Layout from Reference Screen 1) */}
              {activeTopTab === 'bills' && (
                <div className="space-y-3">
                  {/* Top White Card: Due Now & Amount */}
                  <div className="bg-white rounded-2xl p-3.5 shadow-2xs border border-gray-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-[#E4002B] text-white text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider">
                          DUE NOW
                        </span>
                        <span className="text-xs font-black text-gray-900">
                          Prestige Palm Heights
                        </span>
                      </div>
                      <div className="text-xl font-black text-gray-950 tracking-tight">
                        ₹3,072.00
                      </div>
                      <p className="text-[10px] text-gray-500 font-semibold mt-0.5">
                        Due by 10 Nov · Maintenance + Water
                      </p>
                    </div>

                    <button
                      onClick={() => navigate('/hunthood/payments?tab=due')}
                      className="px-4 py-2 rounded-full bg-[#E4002B] hover:bg-red-700 text-white font-black text-xs flex items-center gap-1.5 shadow-xs active:scale-95 transition-all cursor-pointer"
                    >
                      <span>Pay Bill</span>
                      <ArrowRight size={13} strokeWidth={2.6} />
                    </button>
                  </div>

                  {/* 4 Circular Action Buttons matching Screenshot */}
                  <div className="grid grid-cols-4 gap-2 pt-0.5 pb-1">
                    {/* 1. Maintenance Bill */}
                    <button
                      onClick={() => navigate('/hunthood/payments?tab=due')}
                      className="flex flex-col items-center text-center group cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-full bg-white shadow-2xs border border-emerald-100/80 flex items-center justify-center text-gray-700 group-hover:scale-105 group-hover:border-[#00C058] transition-all">
                        <FileText size={18} strokeWidth={2.2} />
                      </div>
                      <span className="text-[10.5px] font-black text-gray-800 mt-1.5 leading-tight">
                        Maintenance<br />Bill
                      </span>
                    </button>

                    {/* 2. Meter Recharge */}
                    <button
                      onClick={() => navigate('/hunthood/payments?tab=recharge')}
                      className="flex flex-col items-center text-center group cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-full bg-white shadow-2xs border border-emerald-100/80 flex items-center justify-center text-gray-700 group-hover:scale-105 group-hover:border-[#00C058] transition-all">
                        <RotateCcw size={18} strokeWidth={2.4} />
                      </div>
                      <span className="text-[10.5px] font-black text-gray-800 mt-1.5 leading-tight">
                        Meter<br />Recharge
                      </span>
                    </button>

                    {/* 3. Utility */}
                    <button
                      onClick={() => navigate('/hunthood/payments?tab=advance')}
                      className="flex flex-col items-center text-center group cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-full bg-white shadow-2xs border border-emerald-100/80 flex items-center justify-center text-gray-700 group-hover:scale-105 group-hover:border-[#00C058] transition-all">
                        <Plug size={18} strokeWidth={2.2} />
                      </div>
                      <span className="text-[10.5px] font-black text-gray-800 mt-1.5 leading-tight">
                        Utility
                      </span>
                    </button>

                    {/* 4. Pay Rent */}
                    <button
                      onClick={() => navigate('/hunthood/payments?tab=due')}
                      className="flex flex-col items-center text-center group cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-full bg-white shadow-2xs border border-emerald-100/80 flex items-center justify-center text-gray-700 group-hover:scale-105 group-hover:border-[#00C058] transition-all">
                        <Building size={18} strokeWidth={2.2} />
                      </div>
                      <span className="text-[10.5px] font-black text-gray-800 mt-1.5 leading-tight">
                        Pay Rent
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 3: SOCIETY */}
              {activeTopTab === 'society' && (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { title: 'Amenities', icon: Waves, route: '/hunthood/amenities', color: 'text-violet-600', bg: 'bg-violet-50' },
                      { title: 'Forum', icon: MessageSquare, route: '/hunthood/community', color: 'text-blue-600', bg: 'bg-blue-50' },
                      { title: 'Directory', icon: Users, route: '/hunthood/community', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                      { title: 'Daily Helps', icon: UserCheck, route: '/hunthood/daily-help', color: 'text-amber-600', bg: 'bg-amber-50' },
                      { title: 'Marketplace', icon: ShoppingBag, route: '/hunthood/marketplace', color: 'text-rose-600', bg: 'bg-rose-50' },
                      { title: 'Notices', icon: Megaphone, route: '/hunthood/community', color: 'text-orange-600', bg: 'bg-orange-50' },
                      { title: 'Visit Pass', icon: QrCode, route: '/hunthood/pre-approve', color: 'text-sky-600', bg: 'bg-sky-50' },
                      { title: 'Pinless Entry', icon: Radio, route: '/hunthood/vehicles', color: 'text-teal-600', bg: 'bg-teal-50' },
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => navigate(item.route)}
                        className="p-2 rounded-2xl bg-white hover:bg-gray-50 border border-emerald-100/70 transition-all flex flex-col items-center text-center cursor-pointer group shadow-2xs"
                      >
                        <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-1 group-hover:scale-105 transition-transform`}>
                          <item.icon size={19} strokeWidth={2.3} />
                        </div>
                        <span className="text-[10.5px] font-black text-gray-900 leading-tight">
                          {item.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: SERVICES */}
              {activeTopTab === 'services' && (
                <div className="space-y-2.5">
                  <div
                    onClick={() => {
                      setSelectedService({
                        title: 'Twinkling Lights & Festive Decor',
                        price: '₹299 onwards',
                        eta: 'Same Day 2 Hours',
                        desc: 'Balcony LED strings, diya setups & main door illumination done safely by verified society electricians.'
                      });
                    }}
                    className="p-2.5 px-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white flex items-center justify-between shadow-xs cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                        <Sparkles size={18} className="text-amber-200" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-black uppercase bg-white/20 px-1.5 py-0.2 rounded-md">
                            FESTIVE SPECIAL
                          </span>
                          <span className="text-xs font-black">
                            Twinkling Lights & Balcony Decor
                          </span>
                        </div>
                        <p className="text-[10px] text-amber-100 font-medium">
                          Professional electrician setup with zero ladder hassle · ₹299
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-black bg-white text-gray-900 px-2.5 py-1 rounded-xl shrink-0 shadow-2xs">
                      Book
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { title: 'Deep Clean', sub: 'Full House', icon: Sparkles, color: 'text-blue-600', bg: 'bg-blue-50', price: '₹1,499' },
                      { title: 'Painting', sub: 'Waterproof', icon: Paintbrush, color: 'text-orange-600', bg: 'bg-orange-50', price: 'Free Quote' },
                      { title: 'Packers', sub: '& Movers', icon: Truck, color: 'text-violet-600', bg: 'bg-violet-50', price: '20% Off' },
                      { title: 'Plumbing', sub: '15m Express⚡', icon: Wrench, color: 'text-sky-600', bg: 'bg-sky-50', price: '₹149' },
                      { title: 'Carpenter', sub: 'Drill & Fit', icon: Hammer, color: 'text-amber-700', bg: 'bg-amber-50', price: '₹199' },
                      { title: 'Bath Clean', sub: 'Descaling', icon: Sparkles, color: 'text-emerald-600', bg: 'bg-emerald-50', price: '₹449' },
                      { title: 'Interiors', sub: '3D Design', icon: Home, color: 'text-purple-600', bg: 'bg-purple-50', price: 'Free Consult' },
                      { title: 'Agreement', sub: 'E-Stamp', icon: FileText, color: 'text-rose-600', bg: 'bg-rose-50', price: '₹499' },
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedService({
                          title: item.title,
                          price: item.price,
                          eta: 'Today Slot Available',
                          desc: 'Society verified service professional with doorstep guarantee.'
                        })}
                        className="p-2 rounded-2xl bg-white hover:bg-gray-50 border border-emerald-100/70 transition-all flex flex-col items-center text-center cursor-pointer group shadow-2xs"
                      >
                        <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-1 group-hover:scale-105 transition-transform`}>
                          <item.icon size={19} strokeWidth={2.3} />
                        </div>
                        <span className="text-[10.5px] font-black text-gray-900 leading-tight">
                          {item.title}
                        </span>
                        <span className={`text-[8.5px] font-bold ${item.color} mt-0.5`}>
                          {item.sub}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ====================================================== */}
        {/* 4. SECONDARY STRIP CARD (Directly below Bento)         */}
        {/* ====================================================== */}
        <div className="p-3 rounded-2xl bg-gradient-to-r from-[#E6F8EF]/70 via-[#F0FDF4]/80 to-[#E6F8EF]/50 border border-emerald-100/90 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFEBEF] text-[#E4002B] flex items-center justify-center shrink-0">
              <CreditCard size={18} strokeWidth={2.2} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black text-gray-900">
                  ₹3,072.00
                </span>
                <span className="bg-[#E4002B] text-white text-[9px] font-black px-1.5 py-0.2 rounded-full leading-none">
                  DUE
                </span>
              </div>
              <p className="text-[10px] text-gray-600 font-semibold mt-0.5">
                November Maintenance · Due in 4 days
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              triggerHaptic('medium');
              navigate('/hunthood/payments?tab=due');
            }}
            className="px-3.5 py-1.5 rounded-full bg-[#E4002B] hover:bg-red-700 text-white font-black text-xs flex items-center gap-1 shadow-xs active:scale-95 transition-all cursor-pointer"
          >
            <span>Pay Bill</span>
            <ArrowRight size={12} strokeWidth={2.5} />
          </button>
        </div>

        {/* ====================================================== */}
        {/* 5. YOUR ACTIONS (Customizable Resident Shortcuts)      */}
        {/* ====================================================== */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between px-0.5">
            <div
              onClick={() => navigate('/hunthood/actions')}
              className="flex items-center gap-1.5 cursor-pointer group"
            >
              <h4 className="text-xs font-black text-gray-900 tracking-tight group-hover:text-[#00C058] transition-colors">
                Your actions
              </h4>
              <Edit3 size={12} className="text-gray-400 group-hover:text-[#00C058] transition-colors" />
            </div>
            <button
              onClick={() => navigate('/hunthood/actions')}
              className="text-[11px] font-bold text-gray-500 hover:text-[#00C058] cursor-pointer flex items-center gap-0.5"
            >
              <span>See all</span>
              <ChevronRight size={13} />
            </button>
          </div>

          {/* 4 Quick Action Cards */}
          <div className="grid grid-cols-4 gap-2">
            {/* Shortcut 1: Helpdesk */}
            <button
              onClick={() => navigate('/hunthood/helpdesk')}
              className="bg-white rounded-2xl border border-gray-100 p-2.5 flex flex-col items-center justify-center gap-1.5 shadow-2xs hover:border-gray-200 transition-all cursor-pointer group active:scale-95"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#E8F8EE] text-[#00C058] flex items-center justify-center group-hover:scale-105 transition-transform">
                <Wrench size={18} strokeWidth={2.4} />
              </div>
              <span className="text-[10.5px] font-bold text-gray-800 text-center leading-tight">
                Helpdesk
              </span>
            </button>

            {/* Shortcut 2: 15-Mins Cleaning */}
            <button
              onClick={() => navigate('/hunthood/helpdesk')}
              className="bg-white rounded-2xl border border-gray-100 p-2.5 flex flex-col items-center justify-center gap-1.5 shadow-2xs hover:border-gray-200 transition-all cursor-pointer group active:scale-95"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7C3AED] to-[#9333EA] text-white flex flex-col items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
                <span className="text-[9px] font-black italic leading-none">⚡15</span>
                <span className="text-[7.5px] font-bold uppercase tracking-wider leading-none mt-0.5">MINS</span>
              </div>
              <span className="text-[10.5px] font-bold text-gray-800 text-center leading-tight">
                Cleaning
              </span>
            </button>

            {/* Shortcut 3: Forum */}
            <button
              onClick={() => navigate('/hunthood/community')}
              className="bg-white rounded-2xl border border-gray-100 p-2.5 flex flex-col items-center justify-center gap-1.5 shadow-2xs hover:border-gray-200 transition-all cursor-pointer group active:scale-95"
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                <MessageSquare size={18} strokeWidth={2.4} />
              </div>
              <span className="text-[10.5px] font-bold text-gray-800 text-center leading-tight">
                Forum
              </span>
            </button>

            {/* Shortcut 4: Bazaar */}
            <button
              onClick={() => navigate('/hunthood/marketplace')}
              className="bg-white rounded-2xl border border-gray-100 p-2.5 flex flex-col items-center justify-center gap-1.5 shadow-2xs hover:border-gray-200 transition-all cursor-pointer group active:scale-95"
            >
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                <ShoppingBag size={18} strokeWidth={2.4} />
              </div>
              <span className="text-[10.5px] font-bold text-gray-800 text-center leading-tight">
                Bazaar
              </span>
            </button>
          </div>
        </div>

        {/* ====================================================== */}
        {/* 6. ALL HUB (8 Comprehensive Society Modules)           */}
        {/* ====================================================== */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between px-0.5">
            <h4 className="text-sm font-black text-gray-900 leading-tight">
              All Hub
            </h4>
            <span className="text-[11px] font-semibold text-gray-500">
              by: Hunt Lockdoor
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {ALL_MODULES.map((mod) => (
              <div
                key={mod.id}
                onClick={() => {
                  triggerHaptic('light');
                  navigate(mod.route);
                }}
                className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-3 hover:border-gray-300 transition-all active:scale-[0.98] cursor-pointer flex flex-col justify-between group"
                style={{ minHeight: '124px' }}
              >
                <div className="flex items-start justify-between">
                  {mod.illustration}
                  <span className={`text-[8.5px] font-bold px-2 py-0.5 rounded-full ${mod.badgeColor}`}>
                    {mod.badge}
                  </span>
                </div>

                <div className="mt-2">
                  <h5 className="text-xs font-black text-gray-900 leading-tight group-hover:text-[#00C058] transition-colors">
                    {mod.title}
                  </h5>
                  <p className="text-[10px] text-gray-500 font-medium truncate mt-0.5">
                    {mod.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certified Badge */}
        <div className="pt-2 pb-1 text-center text-[10px] text-gray-400 font-bold flex items-center justify-center gap-1.5">
          <ShieldCheck size={13} className="text-[#00C058]" />
          <span className="text-[#00C058] font-black">GREEN RESIDENCE CERTIFIED</span>
          <span>·</span>
          <span className="text-gray-600 font-black">HUNT LOCKDOOR SMART LIVING</span>
        </div>
      </main>

      {/* ======================================================== */}
      {/* 7. SIGNATURE FLOATING 5-TAB DOCK BAR                     */}
      {/* ======================================================== */}
      <HoodBottomNav />

      {/* ======================================================== */}
      {/* MODAL 1: FLAT SWITCHER SHEET                             */}
      {/* ======================================================== */}
      <AnimatePresence>
        {societyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full bg-white rounded-t-[28px] p-5 space-y-4 shadow-2xl border-t border-gray-100 max-h-[80vh] overflow-y-auto"
            >
              <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto" />
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-black text-gray-900">Select Flat / Society</h4>
                  <p className="text-xs text-gray-500">Switch residential living profile</p>
                </div>
                <button
                  onClick={() => setSocietyModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-2">
                {[
                  { name: 'Unit B-402 · 2BHK', society: 'Prestige Palm Heights' },
                  { name: 'Tower ER · Flat G003 · 3BHK', society: 'Greenfield Heights' },
                ].map((flat, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedFlat(flat.name);
                      setSelectedSociety(flat.society);
                      setSocietyModalOpen(false);
                    }}
                    className={`w-full p-3.5 rounded-2xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                      selectedFlat === flat.name
                        ? 'border-[#00C058] bg-[#E8F8EE]/50 font-black'
                        : 'border-gray-100 hover:bg-gray-50 font-bold'
                    }`}
                  >
                    <div>
                      <h5 className="text-xs font-black text-gray-900">{flat.society}</h5>
                      <p className="text-[11px] text-gray-500 font-medium mt-0.5">{flat.name}</p>
                    </div>
                    {selectedFlat === flat.name && (
                      <div className="w-5 h-5 rounded-full bg-[#00C058] text-white flex items-center justify-center">
                        <Check size={12} strokeWidth={3} />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 2: 15-MIN SERVICE INSTANT BOOKING SHEET            */}
      {/* ======================================================== */}
      <AnimatePresence>
        {selectedService && (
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
                  <span className="text-[10px] font-black uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    ✓ Verified Society Technician
                  </span>
                  <h3 className="text-base font-black text-gray-900 mt-1">
                    {selectedService.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">{selectedService.desc}</p>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Service Meta Card */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                <div>
                  <div className="text-[10.5px] text-slate-500 font-bold uppercase">Estimated Price</div>
                  <div className="text-base font-black text-gray-900">{selectedService.price}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10.5px] text-slate-500 font-bold uppercase">Estimated Arrival</div>
                  <div className="text-xs font-black text-emerald-600">{selectedService.eta}</div>
                </div>
              </div>

              {/* Address Strip */}
              <div className="p-2.5 bg-slate-100/70 rounded-xl text-xs flex items-center justify-between">
                <span className="text-slate-600 font-semibold">Service at: <strong className="text-gray-900">{selectedSociety} · {selectedFlat}</strong></span>
                <span className="text-[10px] font-bold text-emerald-600">Unit Confirmed</span>
              </div>

              {/* Booking Actions */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => setSelectedService(null)}
                  className="h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    triggerHaptic('success');
                    setServiceBookedToast(`Order confirmed for ${selectedService.title}! Technician arriving at ${selectedFlat}.`);
                    setSelectedService(null);
                    setTimeout(() => setServiceBookedToast(null), 3500);
                  }}
                  className="h-11 rounded-xl bg-[#00C058] hover:bg-[#00B050] text-white font-black text-xs cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                >
                  <Sparkles size={15} />
                  <span>Confirm Booking</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Booking Toast */}
      <AnimatePresence>
        {serviceBookedToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 left-4 right-4 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <Check size={12} strokeWidth={3} />
            </div>
            <span className="flex-1">{serviceBookedToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
