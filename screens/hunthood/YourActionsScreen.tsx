// YourActionsScreen.tsx — Complete "Your Actions" Flow (2026 UI/UX Design System)
// Searchable Living Catalog, Pinned Shortcuts Customizer, Categorized Modules,
// and Direct 1-Tap Navigation across All 29 Hunt Hood Features.
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Search,
  X,
  Check,
  Plus,
  ShieldCheck,
  PhoneCall,
  Car,
  Megaphone,
  ShoppingBag,
  CreditCard,
  Wrench,
  Sparkles,
  Waves,
  Users,
  FileText,
  AlertTriangle,
  Radio,
  Package,
  Bot,
  Zap,
  Home,
  Paintbrush,
  Truck,
  Hammer,
  Receipt,
  Droplet,
  Smartphone,
  ChevronRight,
  Pin,
  Bookmark,
  Building2,
  Calendar,
  Lock,
  MessageSquare
} from 'lucide-react';
import { HoodStatusBar } from './design-system/HoodStatusBar';
import { HoodBottomNav } from './design-system/HoodBottomNav';
import { triggerHaptic } from './design-system/HoodTokens';

export interface ActionItem {
  id: string;
  title: string;
  subtitle?: string;
  category: 'gate' | 'society' | 'bills' | 'services' | 'marketplace' | 'emergency';
  icon: any;
  color: string;
  bg: string;
  route: string;
  isPinned?: boolean;
}

export const YourActionsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Master Action Catalog
  const [allActions, setAllActions] = useState<ActionItem[]>([
    // Gate & Security
    { id: 'gate_preapprove', title: 'Visitor Pass', subtitle: 'PIN & WhatsApp QR', category: 'gate', icon: ShieldCheck, color: '#7A5AF8', bg: 'bg-violet-50 text-violet-600', route: '/hunthood/visitors', isPinned: true },
    { id: 'gate_help', title: 'Add Help', subtitle: 'Maid & driver biometric', category: 'gate', icon: Users, color: '#067647', bg: 'bg-emerald-50 text-emerald-600', route: '/hunthood/gate', isPinned: true },
    { id: 'gate_call', title: 'Call Guard', subtitle: 'Intercom & directory', category: 'gate', icon: PhoneCall, color: '#175CD3', bg: 'bg-blue-50 text-blue-600', route: '/hunthood/guards-directory', isPinned: true },
    { id: 'gate_rfid', title: 'Pinless Entry', subtitle: 'RFID Fastag barrier', category: 'gate', icon: Radio, color: '#0E9384', bg: 'bg-teal-50 text-teal-600', route: '/hunthood/vehicles', isPinned: true },
    { id: 'gate_packages', title: 'My Packages', subtitle: 'Gate parcel pickup', category: 'gate', icon: Package, color: '#EA580C', bg: 'bg-orange-50 text-orange-600', route: '/hunthood/gate' },
    { id: 'gate_kids', title: 'Kid Gate Pass', subtitle: 'Exit security lock', category: 'gate', icon: Lock, color: '#B54708', bg: 'bg-amber-50 text-amber-600', route: '/hunthood/gate' },

    // My Society
    { id: 'soc_amenities', title: 'Amenities', subtitle: 'Book Pool, Gym, Club', category: 'society', icon: Waves, color: '#7A5AF8', bg: 'bg-violet-50 text-violet-600', route: '/hunthood/amenities', isPinned: true },
    { id: 'soc_forum', title: 'Society Forum', subtitle: 'Resident feed & chat', category: 'society', icon: MessageSquare, color: '#175CD3', bg: 'bg-blue-50 text-blue-600', route: '/hunthood/community', isPinned: true },
    { id: 'soc_directory', title: 'Directory', subtitle: 'Committee & neighbors', category: 'society', icon: Building2, color: '#067647', bg: 'bg-emerald-50 text-emerald-600', route: '/hunthood/community', isPinned: true },
    { id: 'soc_notices', title: 'Notices', subtitle: 'Circulars & AGM', category: 'society', icon: Megaphone, color: '#EA580C', bg: 'bg-orange-50 text-orange-600', route: '/hunthood/community', isPinned: true },
    { id: 'soc_docs', title: 'Documents', subtitle: 'Bylaws & NOC forms', category: 'society', icon: FileText, color: '#475467', bg: 'bg-slate-100 text-slate-700', route: '/hunthood/community' },
    { id: 'soc_findhelp', title: 'Find Daily Help', subtitle: 'Rated maids & cooks', category: 'society', icon: Users, color: '#0E9384', bg: 'bg-teal-50 text-teal-600', route: '/hunthood/visitors' },

    // My Bills
    { id: 'bill_maint', title: 'Maintenance Bill', subtitle: '₹3,072 Due · 0% UPI', category: 'bills', icon: CreditCard, color: '#E4002B', bg: 'bg-rose-50 text-rose-600', route: '/hunthood/payments', isPinned: true },
    { id: 'bill_utility', title: 'Utility Bills', subtitle: 'Water & Common Power', category: 'bills', icon: Droplet, color: '#0284C7', bg: 'bg-sky-50 text-sky-600', route: '/hunthood/payments' },
    { id: 'bill_rent', title: 'Rent Payment', subtitle: 'Credit Card & rewards', category: 'bills', icon: Home, color: '#7A5AF8', bg: 'bg-violet-50 text-violet-600', route: '/hunthood/payments' },
    { id: 'bill_meter', title: 'Prepaid Meter', subtitle: 'Recharge & live balance', category: 'bills', icon: Zap, color: '#D97706', bg: 'bg-amber-50 text-amber-600', route: '/hunthood/payments' },
    { id: 'bill_maid', title: 'Pay Staff', subtitle: 'Direct UPI salary transfer', category: 'bills', icon: Smartphone, color: '#067647', bg: 'bg-emerald-50 text-emerald-600', route: '/hunthood/payments' },
    { id: 'bill_ledger', title: 'Statements', subtitle: 'Tax invoices & receipts', category: 'bills', icon: Receipt, color: '#475467', bg: 'bg-slate-100 text-slate-700', route: '/hunthood/payments' },

    // Home Services
    { id: 'srv_clean', title: 'Deep Cleaning', subtitle: '15m Pro sanitization', category: 'services', icon: Sparkles, color: '#0284C7', bg: 'bg-sky-50 text-sky-600', route: '/hunthood/helpdesk', isPinned: true },
    { id: 'srv_plumb', title: 'Plumbing', subtitle: '15m arrival guaranteed', category: 'services', icon: Wrench, color: '#175CD3', bg: 'bg-blue-50 text-blue-600', route: '/hunthood/helpdesk' },
    { id: 'srv_elect', title: 'Electrician', subtitle: 'Wiring & fuse repairs', category: 'services', icon: Zap, color: '#D97706', bg: 'bg-amber-50 text-amber-600', route: '/hunthood/helpdesk' },
    { id: 'srv_paint', title: 'Home Painting', subtitle: 'Waterproofing & quotes', category: 'services', icon: Paintbrush, color: '#EA580C', bg: 'bg-orange-50 text-orange-600', route: '/hunthood/helpdesk' },
    { id: 'srv_carpenter', title: 'Carpentry', subtitle: 'Furniture & lock repair', category: 'services', icon: Hammer, color: '#78350F', bg: 'bg-amber-100 text-amber-900', route: '/hunthood/helpdesk' },
    { id: 'srv_movers', title: 'Packers & Movers', subtitle: 'Safe transit & packing', category: 'services', icon: Truck, color: '#7A5AF8', bg: 'bg-violet-50 text-violet-600', route: '/hunthood/helpdesk' },

    // Marketplace & Emergency
    { id: 'mkt_bazaar', title: 'Marketplace', subtitle: 'Buy, sell & furniture', category: 'marketplace', icon: ShoppingBag, color: '#E4002B', bg: 'bg-rose-50 text-rose-600', route: '/hunthood/marketplace', isPinned: true },
    { id: 'emg_sos', title: 'SOS Panic', subtitle: 'Instant guard siren', category: 'emergency', icon: AlertTriangle, color: '#E4002B', bg: 'bg-red-50 text-red-600', route: '/hunthood/sos', isPinned: true },
    { id: 'ai_assist', title: 'AI Assist', subtitle: 'Society living bot', category: 'society', icon: Bot, color: '#7A5AF8', bg: 'bg-violet-50 text-violet-600', route: '/chat' }
  ]);

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Toggle Pin shortcut
  const togglePin = (actionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = allActions.map((item) => {
      if (item.id === actionId) {
        const nextState = !item.isPinned;
        showToast(nextState ? `Pinned "${item.title}" to Home shortcuts` : `Unpinned "${item.title}"`);
        return { ...item, isPinned: nextState };
      }
      return item;
    });
    setAllActions(updated);
  };

  // Filter Search
  const filtered = allActions.filter((a) =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (a.subtitle && a.subtitle.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const pinnedActions = allActions.filter((a) => a.isPinned);

  const sections: { key: ActionItem['category']; label: string; desc: string }[] = [
    { key: 'gate', label: 'GATE UPDATES & SECURITY', desc: 'Visitor PINs, staff punches & barriers' },
    { key: 'society', label: 'MY SOCIETY & COMMUNITY', desc: 'Amenities, forum feeds & committee' },
    { key: 'bills', label: 'MY BILLS & ACCOUNTS', desc: 'Maintenance dues, meters & digital ledger' },
    { key: 'services', label: '15-MIN HOME SERVICES', desc: 'Verified plumbers, electricians & cleaners' },
    { key: 'marketplace', label: 'RESIDENT MARKETPLACE', desc: 'Pre-owned goods, rentals & flatmates' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      {/* ======================================================== */}
      {/* 1. TOP HEADER (Exact Flow Header)                        */}
      {/* ======================================================== */}
      <header className="px-4 py-3 bg-white border-b border-slate-100 flex items-center justify-between shrink-0 z-30 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate('/hunthood')}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
          >
            <ChevronLeft size={22} strokeWidth={2.4} />
          </button>
          <div>
            <h1 className="text-base font-black text-gray-900 tracking-tight leading-none">
              Your Actions
            </h1>
            <span className="text-[10px] font-bold text-slate-400 mt-0.5 block">
              Manage & Customize All 29 Living Shortcuts
            </span>
          </div>
        </div>

        <button
          onClick={() => navigate('/hunthood')}
          className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
        >
          <X size={17} strokeWidth={2.4} />
        </button>
      </header>

      {/* ======================================================== */}
      {/* 2. INSTANT SEARCH BAR (Hick's Law - Fast Feature Finder) */}
      {/* ======================================================== */}
      <div className="px-3.5 py-2.5 bg-white border-b border-slate-100 shrink-0">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search features (e.g. Maid, Maintenance, Pool, RFID)..."
            className="w-full pl-10 pr-9 py-2 bg-slate-100/80 border border-slate-200/60 rounded-2xl text-xs font-semibold text-gray-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E4002B]/20 focus:bg-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. SCROLLABLE ACTIONS BODY                               */}
      {/* ======================================================== */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-3.5 py-3 space-y-4 pb-28" style={{ scrollbarWidth: 'none' }}>
        
        {/* If no search active: Show Pinned Actions Bento Box */}
        {!searchQuery && (
          <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-black text-gray-900 tracking-tight">
                    Pinned on Home Screen
                  </h3>
                  <span className="text-[9px] font-black bg-rose-50 text-[#E4002B] px-1.5 py-0.2 rounded-md">
                    {pinnedActions.length} Shortcuts
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                  Tap pin icon to add or remove shortcuts from your Home widget
                </p>
              </div>
            </div>

            {/* Pinned 4-Column Grid (Miller's Law Chunking) */}
            <div className="grid grid-cols-4 gap-2">
              {pinnedActions.map((action) => {
                const IconComp = action.icon;
                return (
                  <div
                    key={action.id}
                    onClick={() => navigate(action.route)}
                    className="p-2.5 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-100 hover:border-slate-300 transition-all flex flex-col items-center text-center cursor-pointer group shadow-2xs relative"
                  >
                    {/* Unpin trigger badge */}
                    <button
                      onClick={(e) => togglePin(action.id, e)}
                      title="Unpin shortcut"
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-white text-rose-500 flex items-center justify-center shadow-xs border border-slate-200/60 hover:bg-rose-50 transition-colors"
                    >
                      <Check size={11} strokeWidth={3} />
                    </button>

                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform ${action.bg}`}>
                      <IconComp size={19} strokeWidth={2.4} />
                    </div>
                    <span className="text-[10.5px] font-black text-gray-900 leading-tight truncate w-full">
                      {action.title}
                    </span>
                    <span className="text-[8.5px] font-bold text-slate-400 mt-0.5 truncate w-full">
                      {action.subtitle}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Categorized Action Modules */}
        {sections.map((sec) => {
          const items = filtered.filter((a) => a.category === sec.key);
          if (items.length === 0) return null;

          return (
            <div key={sec.key} className="space-y-2">
              {/* Section Header Strip */}
              <div className="flex items-center justify-between px-1">
                <div>
                  <h4 className="text-[11px] font-mono font-black uppercase tracking-wider text-slate-500">
                    {sec.label}
                  </h4>
                  <p className="text-[9.5px] text-slate-400 font-medium">
                    {sec.desc}
                  </p>
                </div>
                <button
                  onClick={() => {
                    const firstRoute = items[0]?.route || '/hunthood';
                    navigate(firstRoute);
                  }}
                  className="text-[10.5px] font-bold text-[#E4002B] hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  <span>Open Hub</span>
                  <ChevronRight size={13} />
                </button>
              </div>

              {/* 4-Column Card Grid (Clean 2026 UI - No 5-Column Cramming) */}
              <div className="grid grid-cols-4 gap-2">
                {items.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.id}
                      onClick={() => navigate(item.route)}
                      className="p-2.5 rounded-2xl bg-white hover:bg-slate-50/80 border border-slate-200/80 hover:border-slate-300 transition-all flex flex-col items-center text-center cursor-pointer group shadow-2xs relative"
                    >
                      {/* Pin/Unpin Toggle */}
                      <button
                        onClick={(e) => togglePin(item.id, e)}
                        title={item.isPinned ? 'Unpin' : 'Pin to Home'}
                        className={`absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center transition-colors border shadow-2xs ${
                          item.isPinned
                            ? 'bg-rose-50 text-[#E4002B] border-rose-200'
                            : 'bg-slate-100 text-slate-400 border-slate-200 hover:text-gray-900'
                        }`}
                      >
                        {item.isPinned ? <Check size={11} strokeWidth={3} /> : <Plus size={11} strokeWidth={2.6} />}
                      </button>

                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform ${item.bg}`}>
                        <IconComp size={19} strokeWidth={2.4} />
                      </div>

                      <span className="text-[10.5px] font-black text-gray-900 leading-tight truncate w-full">
                        {item.title}
                      </span>
                      <span className="text-[8.5px] font-bold text-slate-400 mt-0.5 truncate w-full">
                        {item.subtitle}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Empty Search State */}
        {filtered.length === 0 && (
          <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-200 p-6 space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-xl">
              🔍
            </div>
            <h4 className="text-xs font-black text-gray-900">No feature matching "{searchQuery}"</h4>
            <p className="text-[11px] text-slate-500">
              Try searching for "Maid", "Maintenance", "Pool", "RFID", or "Plumber".
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-black mt-2 cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        )}

      </main>

      {/* ======================================================== */}
      {/* 4. SIGNATURE 5-TAB BOTTOM NAVIGATION                     */}
      {/* ======================================================== */}
      <HoodBottomNav />

      {/* Toast Feedback */}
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

