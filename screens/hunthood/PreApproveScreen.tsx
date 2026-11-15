// PreApproveScreen.tsx — Hunt Hood Pre-Approve Entry Module
// Designed with 2026 UI/UX Laws & Principles:
// 1. Bespoke Guest Invitation Studio (from user's latest images):
//    - "Hello! Vinay has invited you!" banner with ✏️ Edit greeting
//    - Occasion Theme selector: 🛋️ Chill, 🎂 Birthday, 🫖 Dinner, 🎮 Gaming, 🎉 Party
//    - Tabs: One Day vs Long Duration (1 Week, 1 Month)
//    - Dashed "+ Add Guest" trigger opening "Select Guests" drawer (Recent, Contacts, Add Manually)
//    - "MAKE IT PRIVATE" 🔒 checkbox
//    - "Create Invite" action with instant WhatsApp invitation card preview
// 2. Streamlined Allow Delivery Studio:
//    - One Day vs Frequent tabs
//    - Company pills: Swiggy, Zomato, Instamart, Blinkit, Zepto, Flipkart, Amazon, Any
//    - Entries stepper [- 1 +]
//    - Privacy & "Give to security" parcel collection toggles
// 3. Ergonomic Category Selector Bar: Delivery, Guest, Group, Cab, Others
// 4. White Mode Clean Design: Soft mint gradients, pure white cards, crisp typography, perfect alignment
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  X,
  Bike,
  Users,
  UserPlus,
  Car,
  Sparkles,
  Lock,
  ShoppingBag,
  Plus,
  Minus,
  Check,
  Share2,
  Copy,
  Calendar,
  Clock,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Building2,
  QrCode,
  CheckCircle2,
  Trash2,
  Search,
  Edit2,
  User,
  Heart,
  Phone,
  MessageCircle,
  PartyPopper,
  Cake,
  Coffee,
  Gamepad2,
  Paintbrush,
  Zap,
  Layers,
  ArrowRight
} from 'lucide-react';
import { HoodStatusBar } from './design-system/HoodStatusBar';
import { HoodBottomNav } from './design-system/HoodBottomNav';
import { triggerHaptic } from './design-system/HoodTokens';

type CategoryType = 'delivery' | 'guest' | 'group' | 'cab' | 'others';
type GuestDurationType = 'one_day' | 'long_duration';
type DeliveryDurationType = 'one_day' | 'frequent';

interface GuestContact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
}

const OCCASIONS = [
  {
    id: 'chill',
    label: 'Chill & Home Visit',
    code: 'chill',
    vector: (
      <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800 shadow-2xs">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
          <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
          <path d="M6 18v2" />
          <path d="M18 18v2" />
        </svg>
      </div>
    )
  },
  {
    id: 'birthday',
    label: 'Birthday Party',
    code: 'birthday',
    vector: (
      <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shadow-2xs">
        <Cake size={20} strokeWidth={2.2} />
      </div>
    )
  },
  {
    id: 'dinner',
    label: 'Dinner / Lunch',
    code: 'dinner',
    vector: (
      <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 shadow-2xs">
        <Coffee size={20} strokeWidth={2.2} />
      </div>
    )
  },
  {
    id: 'gaming',
    label: 'Gaming Night',
    code: 'gaming',
    vector: (
      <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 shadow-2xs">
        <Gamepad2 size={20} strokeWidth={2.2} />
      </div>
    )
  },
  {
    id: 'party',
    label: 'Celebration',
    code: 'party',
    vector: (
      <div className="w-8 h-8 rounded-xl bg-rose-100 flex items-center justify-center text-rose-700 shadow-2xs">
        <PartyPopper size={20} strokeWidth={2.2} />
      </div>
    )
  }
];

const DELIVERY_COMPANIES = [
  {
    id: 'any',
    name: 'Any',
    icon: (
      <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
        <Sparkles size={16} strokeWidth={2.5} />
      </div>
    )
  },
  {
    id: 'swiggy',
    name: 'Swiggy',
    icon: (
      <div className="w-7 h-7 rounded-xl bg-[#FC8019] text-white font-black text-xs flex items-center justify-center mx-auto shadow-xs">
        S
      </div>
    )
  },
  {
    id: 'instamart',
    name: 'instamart',
    icon: (
      <div className="w-7 h-7 rounded-xl bg-[#2563EB] text-white flex items-center justify-center mx-auto shadow-xs">
        <Zap size={14} className="fill-amber-300 text-amber-300" />
      </div>
    )
  },
  {
    id: 'zomato',
    name: 'Zomato',
    icon: (
      <div className="w-7 h-7 rounded-xl bg-[#E23744] text-white font-black text-[10px] flex items-center justify-center mx-auto shadow-xs italic">
        z
      </div>
    )
  },
  {
    id: 'blinkit',
    name: 'Blinkit',
    icon: (
      <div className="w-7 h-7 rounded-xl bg-[#F8CB46] text-[#0C6C38] font-black text-xs flex items-center justify-center mx-auto shadow-xs">
        b
      </div>
    )
  },
  {
    id: 'zepto',
    name: 'Zepto',
    icon: (
      <div className="w-7 h-7 rounded-xl bg-[#7C3AED] text-white font-black text-xs flex items-center justify-center mx-auto shadow-xs">
        Z
      </div>
    )
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    icon: (
      <div className="w-7 h-7 rounded-xl bg-[#2874F0] text-amber-300 font-black text-xs flex items-center justify-center mx-auto shadow-xs">
        F
      </div>
    )
  },
  {
    id: 'amazon',
    name: 'Amazon',
    icon: (
      <div className="w-7 h-7 rounded-xl bg-[#131921] text-amber-400 font-black text-xs flex items-center justify-center mx-auto shadow-xs">
        a
      </div>
    )
  }
];

const MORE_COURIER_APPS = [
  'BigBasket', 'Dunzo', "Domino's", 'KFC', 'Box8', 'Blue Dart', 'Delhivery',
  'DTDC', 'Shadowfax', 'Ecom Express', 'Xpressbees', 'FedEx', 'DHL Express',
  'Porter', 'Borzo', 'Faasos', 'Licious', 'Country Delight', 'MilkBasket',
  'Urban Company', 'Nykaa', 'Myntra', 'Ajio', 'Tata 1mg', 'Apollo Pharmacy'
];

const CATEGORY_MENU_OPTIONS = [
  { id: 'delivery', label: 'Delivery', icon: Bike, color: 'text-rose-600', bg: 'bg-rose-50' },
  { id: 'guest', label: 'Guest', icon: Users, color: 'text-rose-600', bg: 'bg-rose-50' },
  { id: 'group', label: 'Group Invite', icon: UserPlus, color: 'text-rose-600', bg: 'bg-rose-50', badge: 'New', badgeClass: 'bg-rose-500 text-white' },
  { id: 'cab', label: 'Cab', icon: Car, color: 'text-rose-600', bg: 'bg-rose-50', badge: 'Secure pickup', badgeClass: 'bg-emerald-50 text-[#00C058] border border-emerald-200' },
  { id: 'others', label: 'Others', icon: Paintbrush, color: 'text-rose-600', bg: 'bg-rose-50' },
];

const SAMPLE_CONTACTS: GuestContact[] = [
  { id: 'c1', name: 'Rahul Verma', phone: '+91 98450 12345' },
  { id: 'c2', name: 'Priya Sharma', phone: '+91 98451 98765' },
  { id: 'c3', name: 'Ankit Mehta', phone: '+91 98452 33445' },
  { id: 'c4', name: 'Sneha Patel', phone: '+91 98453 55667' },
  { id: 'c5', name: 'Vikram Singh', phone: '+91 98454 77889' }
];

export const PreApproveScreen: React.FC = () => {
  const navigate = useNavigate();

  // Active Category (defaulting to 'guest' as requested by user flow!)
  const [activeCategory, setActiveCategory] = useState<CategoryType>('guest');
  const [showCategoryPickerModal, setShowCategoryPickerModal] = useState(false);
  const [showMoreCompaniesModal, setShowMoreCompaniesModal] = useState(false);

  // ==========================================================
  // GUEST FLOW STATE (Exact from Reference Images)
  // ==========================================================
  const [inviteGreeting, setInviteGreeting] = useState('Vinay has invited you!');
  const [showEditGreetingModal, setShowEditGreetingModal] = useState(false);
  const [tempGreeting, setTempGreeting] = useState(inviteGreeting);

  const [guestDurationMode, setGuestDurationMode] = useState<GuestDurationType>('one_day');
  const [selectedOccasion, setSelectedOccasion] = useState('chill');
  const [guestDate, setGuestDate] = useState('Today');
  const [longDuration, setLongDuration] = useState('1 Week');
  const [guestMakePrivate, setGuestMakePrivate] = useState(false);

  // Selected Guests List
  const [selectedGuests, setSelectedGuests] = useState<GuestContact[]>([]);
  const [showSelectGuestDrawer, setShowSelectGuestDrawer] = useState(false);
  const [guestDrawerTab, setGuestDrawerTab] = useState<'recent' | 'contacts' | 'manual'>('contacts');
  const [searchContactQuery, setSearchContactQuery] = useState('');
  const [manualGuestName, setManualGuestName] = useState('');
  const [manualGuestPhone, setManualGuestPhone] = useState('');

  // ==========================================================
  // DELIVERY FLOW STATE (Exact from Reference Image 2)
  // ==========================================================
  const [deliveryDurationMode, setDeliveryDurationMode] = useState<DeliveryDurationType>('one_day');
  const [deliveryFromTime, setDeliveryFromTime] = useState('12:01 am');
  const [deliveryToTime, setDeliveryToTime] = useState('11:59 pm');
  const [deliveryEntries, setDeliveryEntries] = useState(1);
  const [selectedCompany, setSelectedCompany] = useState('any');
  const [deliveryPrivate, setDeliveryPrivate] = useState(false);
  const [deliverySecurity, setDeliverySecurity] = useState(false);

  // ==========================================================
  // COMMON STATE
  // ==========================================================
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [generatedInvitePass, setGeneratedInvitePass] = useState<{
    code: string;
    title: string;
    subtitle: string;
    guestCount: number;
    occasion: string;
    validity: string;
  } | null>(null);

  const showToast = (msg: string) => {
    triggerHaptic('light');
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Add Manual Guest
  const handleAddManualGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualGuestName.trim()) return;

    const newGuest: GuestContact = {
      id: `manual-${Date.now()}`,
      name: manualGuestName.trim(),
      phone: manualGuestPhone.trim() || '+91 98000 00000'
    };

    setSelectedGuests((prev) => [...prev, newGuest]);
    setManualGuestName('');
    setManualGuestPhone('');
    setShowSelectGuestDrawer(false);
    showToast(`Added ${newGuest.name} to guest list`);
  };

  // Toggle Contact Selection
  const toggleContact = (contact: GuestContact) => {
    const exists = selectedGuests.some((g) => g.id === contact.id);
    if (exists) {
      setSelectedGuests((prev) => prev.filter((g) => g.id !== contact.id));
    } else {
      setSelectedGuests((prev) => [...prev, contact]);
    }
  };

  // Generate Guest Invitation
  const handleCreateGuestInvite = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const guestLabel =
      selectedGuests.length === 0
        ? 'Guest Pass'
        : selectedGuests.length === 1
        ? selectedGuests[0].name
        : `${selectedGuests[0].name} +${selectedGuests.length - 1} guests`;

    setGeneratedInvitePass({
      code,
      title: guestLabel,
      subtitle: guestDurationMode === 'one_day' ? `Valid for ${guestDate}` : `Valid for ${longDuration}`,
      guestCount: Math.max(1, selectedGuests.length),
      occasion: selectedOccasion,
      validity: guestDurationMode === 'one_day' ? guestDate : longDuration
    });

    showToast(`Guest invite created with Gate PIN: ${code}`);
  };

  // Generate Delivery Pass
  const handleCreateDeliveryPass = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const comp = DELIVERY_COMPANIES.find((c) => c.id === selectedCompany);

    setGeneratedInvitePass({
      code,
      title: `${comp?.name || 'Any'} Delivery`,
      subtitle: `Valid today (${deliveryFromTime} – ${deliveryToTime})`,
      guestCount: 1,
      occasion: 'delivery',
      validity: `${deliveryFromTime} – ${deliveryToTime}`
    });

    showToast(`Delivery pre-approved with PIN: ${code}`);
  };

  return (
    <div className="flex flex-col h-full bg-[#F4FAF8] select-none overflow-hidden relative font-sans text-slate-800">
      <HoodStatusBar />

      {/* ======================================================== */}
      {/* 1. TOP HEADER (Spacious & Clean)                         */}
      {/* ======================================================== */}
      <header className="px-4 py-3 bg-white/95 backdrop-blur-md border-b border-slate-200/80 flex items-center justify-between shrink-0 z-30 sticky top-0">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 flex items-center justify-center text-slate-800 transition-all cursor-pointer -ml-1"
            aria-label="Back"
          >
            <ChevronLeft size={22} strokeWidth={2.4} />
          </button>
          <div>
            <h1 className="text-base font-black text-gray-900 tracking-tight leading-none">
              Pre-Approve Entry
            </h1>
            <p className="text-[10.5px] font-medium text-slate-500 mt-0.5">
              Tower-10 · Flat G003 · Gate No. 1 & 2
            </p>
          </div>
        </div>

        {/* Flat Tag */}
        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#0E9384] border border-emerald-200/80 text-xs font-bold flex items-center gap-1">
          <ShieldCheck size={13} strokeWidth={2.4} />
          <span>La Residentia</span>
        </span>
      </header>

      {/* ======================================================== */}
      {/* 2. CATEGORY SELECTOR DOCK (Spacious & Clean)             */}
      {/* ======================================================== */}
      <div className="px-4 pt-3 pb-2 bg-white border-b border-slate-100 shrink-0">
        <div className="flex items-center justify-between gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { id: 'guest', label: 'Guest', icon: Users, color: 'text-blue-600' },
            { id: 'delivery', label: 'Delivery', icon: Bike, color: 'text-amber-600' },
            { id: 'group', label: 'Group Invite', icon: UserPlus, color: 'text-rose-600', badge: 'NEW' },
            { id: 'cab', label: 'Cab', icon: Car, color: 'text-emerald-600', badge: 'Secure' },
            { id: 'others', label: 'Others', icon: Sparkles, color: 'text-purple-600' }
          ].map((cat) => {
            const isActive = activeCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as CategoryType)}
                className={`py-2 px-3 rounded-2xl flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap border shrink-0 relative ${
                  isActive
                    ? 'bg-gray-900 text-white border-gray-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100'
                }`}
              >
                <Icon size={14} strokeWidth={isActive ? 2.6 : 2} className={isActive ? 'text-white' : cat.color} />
                <span className="text-xs font-bold">{cat.label}</span>
                {cat.badge && (
                  <span
                    className={`text-[9px] font-black px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-red-500 text-white' : 'bg-red-100 text-[#E4002B]'
                    }`}
                  >
                    {cat.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* All Categories Drawer Trigger matching Reference Image */}
          <button
            onClick={() => setShowCategoryPickerModal(true)}
            className="py-2 px-2.5 rounded-2xl bg-emerald-50 text-[#00C058] border border-emerald-200/80 hover:bg-emerald-100 flex items-center gap-1 shrink-0 text-xs font-bold cursor-pointer transition-colors"
            title="Open Pre-Approve Category Menu"
          >
            <Layers size={13} />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. MAIN SCROLLABLE CONTENT BODY                          */}
      {/* ======================================================== */}
      <main
        className="flex-1 overflow-y-auto no-scrollbar px-4 py-3 space-y-4 pb-28"
        style={{ scrollbarWidth: 'none' }}
      >
        {/* ======================================================== */}
        {/* VIEW A: GUEST / GROUP INVITATION FLOW (Exact from Image) */}
        {/* ======================================================== */}
        {(activeCategory === 'guest' || activeCategory === 'group') && (
          <div className="space-y-3.5">
            {/* HERO GREETING BANNER (Exact Style from Reference Image) */}
            <div className="rounded-[28px] bg-gradient-to-br from-[#E2F5EE] via-[#EDF9F4] to-[#E2F5EE] p-5 shadow-xs border border-emerald-100 relative overflow-hidden">
              {/* Background 3D Theme Illustration Watermark */}
              <div className="absolute right-2 -bottom-2 text-emerald-900/10 pointer-events-none select-none">
                <svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
                  <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
                  <path d="M6 18v2" />
                  <path d="M18 18v2" />
                </svg>
              </div>

              {/* Greeting Top Row: Hello! + Edit Button */}
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider font-mono">
                  Hello!
                </span>

                <button
                  onClick={() => {
                    setTempGreeting(inviteGreeting);
                    setShowEditGreetingModal(true);
                  }}
                  className="px-2.5 py-1 rounded-full bg-white/90 text-[#0E9384] text-xs font-bold border border-emerald-200 shadow-2xs hover:bg-white active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Edit2 size={11} strokeWidth={2.4} />
                  <span>Edit</span>
                </button>
              </div>

              {/* Main Headline */}
              <h2 className="text-2xl font-black text-gray-900 leading-tight max-w-[80%]">
                {inviteGreeting}
              </h2>
            </div>

            {/* GUEST INVITATION CARD CONTAINER */}
            <div className="bg-white rounded-[28px] p-4.5 shadow-xs border border-slate-200/80 space-y-4">
              {/* TABS: One Day vs Long Duration (Exact from Image 1 & 2) */}
              <div className="bg-slate-100 p-1 rounded-2xl flex items-center border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => setGuestDurationMode('one_day')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer relative text-center ${
                    guestDurationMode === 'one_day'
                      ? 'text-gray-900 font-black'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {guestDurationMode === 'one_day' && (
                    <motion.div
                      layoutId="activeGuestDuration"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      className="absolute inset-0 bg-white rounded-xl shadow-xs border border-slate-200/60"
                    />
                  )}
                  <span className="relative z-10">One Day</span>
                </button>

                <button
                  type="button"
                  onClick={() => setGuestDurationMode('long_duration')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer relative text-center ${
                    guestDurationMode === 'long_duration'
                      ? 'text-gray-900 font-black'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {guestDurationMode === 'long_duration' && (
                    <motion.div
                      layoutId="activeGuestDuration"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      className="absolute inset-0 bg-white rounded-xl shadow-xs border border-slate-200/60"
                    />
                  )}
                  <span className="relative z-10">Long Duration</span>
                </button>
              </div>

              {/* OCCASION THEME TILES (Horizontal Row from Image 1) */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  CHOOSE OCCASION
                </label>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                  {OCCASIONS.map((occ) => {
                    const isSelected = selectedOccasion === occ.id;
                    return (
                      <button
                        key={occ.id}
                        type="button"
                        onClick={() => setSelectedOccasion(occ.id)}
                        className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer relative border shrink-0 ${
                          isSelected
                            ? 'bg-[#EBF7F5] border-[#0E9384] ring-2 ring-[#0E9384]/20 shadow-xs'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                        }`}
                        title={occ.label}
                      >
                        {occ.vector}
                        {isSelected && (
                          <div className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#0E9384] text-white flex items-center justify-center">
                            <Check size={8} strokeWidth={3} />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* DATE OR DURATION PICKER */}
              {guestDurationMode === 'one_day' ? (
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    DATE
                  </label>
                  <div className="relative">
                    <select
                      value={guestDate}
                      onChange={(e) => setGuestDate(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-xs font-bold text-gray-900 appearance-none focus:outline-none focus:border-[#0E9384]"
                    >
                      <option>Today</option>
                      <option>Tomorrow</option>
                      <option>This Weekend</option>
                      <option>Pick a specific date</option>
                    </select>
                    <ChevronDown size={16} className="text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    DURATION
                  </label>
                  <div className="relative">
                    <select
                      value={longDuration}
                      onChange={(e) => setLongDuration(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-2xl border border-slate-200 bg-slate-50 text-xs font-bold text-gray-900 appearance-none focus:outline-none focus:border-[#0E9384]"
                    >
                      <option>1 Week</option>
                      <option>2 Weeks</option>
                      <option>1 Month (30 Days)</option>
                      <option>Custom Duration</option>
                    </select>
                    <ChevronDown size={16} className="text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
                  </div>
                </div>
              )}

              {/* GUEST PICKER (Exact dashed button from Image 1 & 2) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">
                    GUEST
                  </label>
                  {selectedGuests.length > 0 && (
                    <span className="text-[11px] font-bold text-[#0E9384]">
                      {selectedGuests.length} guest(s) selected
                    </span>
                  )}
                </div>

                {selectedGuests.length === 0 ? (
                  <button
                    type="button"
                    onClick={() => setShowSelectGuestDrawer(true)}
                    className="w-full py-3.5 px-4 rounded-2xl border-2 border-dashed border-[#0E9384]/40 hover:border-[#0E9384] bg-emerald-50/30 hover:bg-emerald-50/60 active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-xs font-bold text-[#0E9384] cursor-pointer"
                  >
                    <Plus size={16} strokeWidth={2.6} />
                    <span>Add Guest</span>
                  </button>
                ) : (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {selectedGuests.map((g) => (
                        <div
                          key={g.id}
                          className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 flex items-center gap-1.5 shadow-2xs"
                        >
                          <User size={13} className="text-[#0E9384]" />
                          <span>{g.name}</span>
                          <button
                            type="button"
                            onClick={() => toggleContact(g)}
                            className="w-4 h-4 rounded-full hover:bg-emerald-200 flex items-center justify-center text-emerald-700 cursor-pointer ml-0.5"
                          >
                            <X size={10} strokeWidth={3} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowSelectGuestDrawer(true)}
                      className="text-xs font-bold text-[#0E9384] hover:underline flex items-center gap-1 cursor-pointer pt-0.5"
                    >
                      <Plus size={12} strokeWidth={3} />
                      <span>Add more guests</span>
                    </button>
                  </div>
                )}
              </div>

              {/* PRIVACY CHECKBOX (Exact style from Image 1, 2 & 3) */}
              <div
                onClick={() => setGuestMakePrivate(!guestMakePrivate)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  guestMakePrivate
                    ? 'bg-blue-50/70 border-blue-200 text-blue-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      guestMakePrivate
                        ? 'bg-blue-600 border-blue-600 text-white shadow-2xs'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {guestMakePrivate && <Check size={12} strokeWidth={3} />}
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold uppercase tracking-wider block leading-tight">
                      MAKE IT PRIVATE
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium block truncate">
                      Only notify me about this visit
                    </span>
                  </div>
                </div>
                <Lock size={18} className="text-blue-500 shrink-0 ml-2" />
              </div>

              {/* PRIMARY CTA: CREATE INVITE (Exact from Image 3) */}
              <button
                type="button"
                onClick={handleCreateGuestInvite}
                className="w-full h-12 rounded-2xl bg-[#0E9384] hover:bg-[#0b776a] active:scale-[0.99] text-white font-black text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer mt-1"
              >
                <PartyPopper size={18} />
                <span>Create Invite</span>
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW B: ALLOW DELIVERY STUDIO (Exact match to Reference Screenshot 2) */}
        {/* ======================================================== */}
        {activeCategory === 'delivery' && (
          <div className="bg-white rounded-[28px] p-4.5 shadow-xs border border-slate-200/80 space-y-4">
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">Allow Delivery</h2>
              <div className="flex flex-wrap items-center gap-1.5 mt-1 text-xs text-slate-500 font-medium">
                <span>Ensure hassle free entry by creating new approval for deliveries like</span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-4 h-4 rounded-full bg-[#FC8019] text-white text-[9px] font-black inline-flex items-center justify-center">S</span>
                  <span className="w-4 h-4 rounded-full bg-[#E23744] text-white text-[8px] font-black inline-flex items-center justify-center italic">z</span>
                  <span className="w-4 h-4 rounded-full bg-[#2874F0] text-amber-300 text-[8px] font-black inline-flex items-center justify-center">F</span>
                </span>
              </div>
            </div>

            {/* DURATION TABS: One Day vs Frequent */}
            <div className="bg-slate-100 p-1 rounded-2xl flex items-center border border-slate-200/80">
              <button
                type="button"
                onClick={() => setDeliveryDurationMode('one_day')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer relative text-center ${
                  deliveryDurationMode === 'one_day'
                    ? 'text-gray-900 font-black'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {deliveryDurationMode === 'one_day' && (
                  <motion.div
                    layoutId="activeDeliveryDuration"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    className="absolute inset-0 bg-white rounded-xl shadow-xs border border-slate-200/60"
                  />
                )}
                <span className="relative z-10">One Day</span>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryDurationMode('frequent')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer relative text-center ${
                  deliveryDurationMode === 'frequent'
                    ? 'text-gray-900 font-black'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {deliveryDurationMode === 'frequent' && (
                  <motion.div
                    layoutId="activeDeliveryDuration"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    className="absolute inset-0 bg-white rounded-xl shadow-xs border border-slate-200/60"
                  />
                )}
                <span className="relative z-10">Frequent</span>
              </button>
            </div>

            {/* TIME RANGE: 12:01 am to 11:59 pm (Exact from Screenshot 2) */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="relative">
                <select
                  value={deliveryFromTime}
                  onChange={(e) => setDeliveryFromTime(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-2xl border border-slate-200 bg-white text-xs font-bold text-gray-900 appearance-none focus:outline-none focus:border-[#00C058] shadow-2xs"
                >
                  <option>12:01 am</option>
                  <option>06:00 am</option>
                  <option>09:00 am</option>
                  <option>12:00 pm</option>
                  <option>03:00 pm</option>
                  <option>06:00 pm</option>
                  <option>09:00 pm</option>
                </select>
                <ChevronDown size={16} className="text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={deliveryToTime}
                  onChange={(e) => setDeliveryToTime(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-2xl border border-slate-200 bg-white text-xs font-bold text-gray-900 appearance-none focus:outline-none focus:border-[#00C058] shadow-2xs"
                >
                  <option>11:59 pm</option>
                  <option>11:00 pm</option>
                  <option>09:00 pm</option>
                  <option>06:00 pm</option>
                  <option>03:00 pm</option>
                  <option>12:00 pm</option>
                </select>
                <ChevronDown size={16} className="text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

            {/* ENTRIES PER DAY (Exact from Screenshot 2) */}
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                ENTRIES PER DAY
              </label>
              <div className="inline-flex items-center gap-3 bg-white p-1.5 px-2 rounded-2xl border border-emerald-300 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setDeliveryEntries((prev) => Math.max(1, prev - 1))}
                  className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-slate-100 active:scale-95 flex items-center justify-center text-emerald-700 cursor-pointer transition-all"
                >
                  <Minus size={15} strokeWidth={2.5} />
                </button>
                <span className="font-mono font-black text-sm text-gray-900 w-6 text-center">
                  {deliveryEntries}
                </span>
                <button
                  type="button"
                  onClick={() => setDeliveryEntries((prev) => Math.min(10, prev + 1))}
                  className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-slate-100 active:scale-95 flex items-center justify-center text-emerald-700 cursor-pointer transition-all"
                >
                  <Plus size={15} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* SELECT COMPANY (Exact from Screenshot 2: Any, Swiggy, instamart, + 75) */}
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                SELECT COMPANY
              </label>
              <div className="grid grid-cols-4 gap-2.5">
                {/* 1. Any Company */}
                <button
                  type="button"
                  onClick={() => setSelectedCompany('any')}
                  className={`h-20 rounded-2xl border text-center transition-all cursor-pointer relative flex flex-col items-center justify-center gap-1.5 ${
                    selectedCompany === 'any'
                      ? 'bg-[#E8F8EE] border-[#00C058] ring-2 ring-[#00C058]/20 shadow-xs'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xs font-black text-gray-900">Any</span>
                  {selectedCompany === 'any' && (
                    <div className="absolute bottom-1.5 right-1.5 w-4 h-4 rounded-full bg-[#00C058] text-white flex items-center justify-center shadow-2xs">
                      <Check size={10} strokeWidth={3.2} />
                    </div>
                  )}
                </button>

                {/* 2. Swiggy */}
                <button
                  type="button"
                  onClick={() => setSelectedCompany('swiggy')}
                  className={`h-20 rounded-2xl border text-center transition-all cursor-pointer relative flex flex-col items-center justify-center gap-1 ${
                    selectedCompany === 'swiggy'
                      ? 'bg-[#FC8019]/10 border-[#FC8019] ring-2 ring-[#FC8019]/20 shadow-xs'
                      : 'bg-[#FC8019] text-white border-transparent hover:opacity-95'
                  }`}
                >
                  <div className="w-8 h-8 rounded-xl bg-white text-[#FC8019] font-black text-base flex items-center justify-center shadow-2xs">
                    S
                  </div>
                  <span className={`text-[10.5px] font-bold ${selectedCompany === 'swiggy' ? 'text-[#FC8019]' : 'text-white'}`}>
                    Swiggy
                  </span>
                </button>

                {/* 3. Instamart */}
                <button
                  type="button"
                  onClick={() => setSelectedCompany('instamart')}
                  className={`h-20 rounded-2xl border text-center transition-all cursor-pointer relative flex flex-col items-center justify-center gap-1 ${
                    selectedCompany === 'instamart'
                      ? 'bg-[#2563EB]/10 border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-xs'
                      : 'bg-[#2563EB] text-white border-transparent hover:opacity-95'
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-amber-300">
                    <Zap size={16} className="fill-amber-300" />
                  </div>
                  <span className="text-[10px] font-black text-white leading-tight">
                    instamart
                  </span>
                </button>

                {/* 4. + 75 Companies Pill */}
                <button
                  type="button"
                  onClick={() => setShowMoreCompaniesModal(true)}
                  className="h-20 rounded-2xl border border-emerald-200 bg-[#E8F8EE]/70 hover:bg-[#E8F8EE] text-[#00C058] text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 active:scale-95 shadow-2xs"
                >
                  <span className="text-sm font-black">+ 75</span>
                  <span className="text-[10px] font-semibold text-[#0E9384]">More Apps</span>
                </button>
              </div>
            </div>

            {/* CHECKBOXES (Exact from Screenshot 2: Make it Priva... & Give to secur...) */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDeliveryPrivate(!deliveryPrivate)}
                className={`p-3 rounded-2xl border text-left flex items-center justify-between cursor-pointer transition-all ${
                  deliveryPrivate
                    ? 'bg-blue-50/80 border-blue-300 text-blue-900 shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                      deliveryPrivate ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {deliveryPrivate && <Check size={10} strokeWidth={3} />}
                  </div>
                  <span className="text-xs font-bold truncate">Make it Priva...</span>
                </div>
                <Lock size={15} className="text-blue-500 shrink-0 ml-1" />
              </button>

              <button
                type="button"
                onClick={() => setDeliverySecurity(!deliverySecurity)}
                className={`p-3 rounded-2xl border text-left flex items-center justify-between cursor-pointer transition-all ${
                  deliverySecurity
                    ? 'bg-amber-50/80 border-amber-300 text-amber-900 shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                      deliverySecurity ? 'bg-amber-600 border-amber-600 text-white' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {deliverySecurity && <Check size={10} strokeWidth={3} />}
                  </div>
                  <span className="text-xs font-bold truncate">Give to secur...</span>
                </div>
                <ShoppingBag size={15} className="text-amber-500 shrink-0 ml-1" />
              </button>
            </div>

            {/* PRE-APPROVE CTA (Exact from Screenshot 2) */}
            <button
              type="button"
              onClick={handleCreateDeliveryPass}
              className="w-full h-12 rounded-2xl bg-[#00C058] hover:bg-[#00A84D] active:scale-[0.99] text-white font-black text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer mt-1 transition-all"
            >
              <CheckCircle2 size={18} />
              <span>Pre-Approve</span>
            </button>
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW C: CAB & OTHERS FLOW                                */}
        {/* ======================================================== */}
        {(activeCategory === 'cab' || activeCategory === 'others') && (
          <div className="bg-white rounded-[28px] p-4.5 shadow-xs border border-slate-200/80 space-y-4">
            <div>
              <h2 className="text-base font-black text-gray-900">
                {activeCategory === 'cab' ? 'Allow Cab Pickup' : 'Allow Service Staff'}
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {activeCategory === 'cab'
                  ? 'Allow Uber, Ola, or Rapido directly to your tower lobby'
                  : 'Pre-approve entry for maids, repair technicians, and service staff'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const code = Math.floor(100000 + Math.random() * 900000).toString();
                setGeneratedInvitePass({
                  code,
                  title: activeCategory === 'cab' ? 'Cab Lobby Access' : 'Service Staff Entry',
                  subtitle: 'Valid for Next 2 hours',
                  guestCount: 1,
                  occasion: activeCategory === 'cab' ? 'cab' : 'others',
                  validity: 'Next 2 hours'
                });
                showToast('Pre-approved pass generated!');
              }}
              className="w-full h-12 rounded-2xl bg-[#00C058] hover:bg-[#00A84D] text-white font-black text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <CheckCircle2 size={18} />
              <span>Generate 1-Tap Pass</span>
            </button>
          </div>
        )}
      </main>

      {/* ======================================================== */}
      {/* DRAWER 1: SELECT GUESTS (Exact from Image 4)             */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showSelectGuestDrawer && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              className="w-full bg-white rounded-t-[32px] p-5 space-y-4 shadow-2xl border-t border-slate-100 max-h-[85vh] flex flex-col"
            >
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto -mt-1 mb-1" />

              {/* Drawer Header */}
              <div className="flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowSelectGuestDrawer(false)}
                    className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <h3 className="text-base font-black text-gray-900">Select Guests</h3>
                </div>
                <button
                  onClick={() => setShowSelectGuestDrawer(false)}
                  className="px-3 py-1 rounded-full bg-[#00C058] text-white text-xs font-bold"
                >
                  Done ({selectedGuests.length})
                </button>
              </div>

              {/* 3 Tabs: RECENT, MY CONTACTS, ADD MANUALLY (Exact from Image 4) */}
              <div className="bg-slate-100 p-1 rounded-2xl flex items-center border border-slate-200/80 shrink-0">
                {(['recent', 'contacts', 'manual'] as const).map((tab) => {
                  const isActive = guestDrawerTab === tab;
                  const label =
                    tab === 'recent' ? 'RECENT' : tab === 'contacts' ? 'MY CONTACTS' : 'ADD MANUALLY';
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setGuestDrawerTab(tab)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer relative text-center ${
                        isActive ? 'text-gray-900 font-black' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeGuestDrawerTab"
                          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                          className="absolute inset-0 bg-white rounded-xl shadow-xs border border-slate-200/60"
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab 1: RECENT (Clean Vector Avatars - Zero Emojis) */}
              {guestDrawerTab === 'recent' && (
                <div className="py-12 text-center space-y-3 flex-1 flex flex-col items-center justify-center">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md">
                      <User size={20} strokeWidth={2.4} />
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-lg -mt-2">
                      <User size={24} strokeWidth={2.4} />
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-blue-500 text-white flex items-center justify-center shadow-md">
                      <User size={20} strokeWidth={2.4} />
                    </div>
                  </div>
                  <p className="text-xs font-bold text-slate-500 max-w-[200px] leading-relaxed">
                    People you invite will show up here
                  </p>
                </div>
              )}

              {/* Tab 2: MY CONTACTS */}
              {guestDrawerTab === 'contacts' && (
                <div className="space-y-3 flex-1 overflow-y-auto no-scrollbar">
                  <div className="relative">
                    <Search size={15} className="absolute left-3.5 top-3.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search phone contacts..."
                      value={searchContactQuery}
                      onChange={(e) => setSearchContactQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-gray-900 focus:outline-none"
                    />
                  </div>

                  <div className="divide-y divide-slate-100">
                    {SAMPLE_CONTACTS.filter((c) =>
                      c.name.toLowerCase().includes(searchContactQuery.toLowerCase())
                    ).map((contact) => {
                      const isSelected = selectedGuests.some((g) => g.id === contact.id);
                      return (
                        <div
                          key={contact.id}
                          onClick={() => toggleContact(contact)}
                          className="py-3 px-2 flex items-center justify-between cursor-pointer hover:bg-slate-50 rounded-xl"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-sm">
                              {contact.name.charAt(0)}
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-gray-900">{contact.name}</h4>
                              <p className="text-[11px] text-slate-400 font-mono">{contact.phone}</p>
                            </div>
                          </div>

                          <div
                            className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                              isSelected
                                ? 'bg-[#0E9384] border-[#0E9384] text-white shadow-2xs'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check size={12} strokeWidth={3} />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tab 3: ADD MANUALLY */}
              {guestDrawerTab === 'manual' && (
                <form onSubmit={handleAddManualGuest} className="space-y-3.5 py-2">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Guest Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={manualGuestName}
                      onChange={(e) => setManualGuestName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-gray-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={manualGuestPhone}
                      onChange={(e) => setManualGuestPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-gray-900 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 rounded-xl bg-[#0E9384] text-white font-bold text-xs shadow-xs"
                  >
                    Add to Invite List
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 2: EDIT INVITATION GREETING                        */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showEditGreetingModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-3.5 shadow-2xl relative border border-slate-100"
            >
              <button
                onClick={() => setShowEditGreetingModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500"
              >
                <X size={16} />
              </button>

              <h3 className="text-base font-black text-gray-900">Edit Invitation Greeting</h3>

              <input
                type="text"
                value={tempGreeting}
                onChange={(e) => setTempGreeting(e.target.value)}
                placeholder="e.g. Vinay invites you to celebrate!"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-gray-900"
              />

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowEditGreetingModal(false)}
                  className="h-10 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInviteGreeting(tempGreeting);
                    setShowEditGreetingModal(false);
                    showToast('Invitation greeting updated!');
                  }}
                  className="h-10 rounded-xl bg-[#0E9384] text-white font-bold text-xs shadow-xs"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 3: GENERATED INVITATION PASS CARD                  */}
      {/* ======================================================== */}
      <AnimatePresence>
        {generatedInvitePass && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl relative border border-slate-100 text-center"
            >
              <button
                onClick={() => setGeneratedInvitePass(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500"
              >
                <X size={16} />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#00C058] flex items-center justify-center mx-auto border border-emerald-100 shadow-2xs">
                {generatedInvitePass.occasion === 'chill' ? (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
                    <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
                    <path d="M6 18v2" />
                    <path d="M18 18v2" />
                  </svg>
                ) : generatedInvitePass.occasion === 'birthday' ? (
                  <Cake size={26} strokeWidth={2.2} />
                ) : generatedInvitePass.occasion === 'dinner' ? (
                  <Coffee size={26} strokeWidth={2.2} />
                ) : generatedInvitePass.occasion === 'gaming' ? (
                  <Gamepad2 size={26} strokeWidth={2.2} />
                ) : generatedInvitePass.occasion === 'delivery' ? (
                  <Bike size={26} strokeWidth={2.2} />
                ) : generatedInvitePass.occasion === 'cab' ? (
                  <Car size={26} strokeWidth={2.2} />
                ) : generatedInvitePass.occasion === 'others' ? (
                  <Paintbrush size={26} strokeWidth={2.2} />
                ) : (
                  <PartyPopper size={26} strokeWidth={2.2} />
                )}
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  CAMPUS PASS ACTIVE
                </span>
                <h3 className="text-base font-black text-gray-900 mt-2">
                  {generatedInvitePass.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {generatedInvitePass.subtitle}
                </p>
              </div>

              {/* 6-Digit Gate Code */}
              <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-inner space-y-1">
                <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-slate-400">
                  ONE-TIME GATE ENTRY PIN
                </span>
                <div className="text-3xl font-mono font-black tracking-widest text-amber-300">
                  {generatedInvitePass.code.slice(0, 3)} {generatedInvitePass.code.slice(3)}
                </div>
                <p className="text-[10px] text-slate-400">
                  Show at Gate 1 or Gate 2 Security Booth
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(generatedInvitePass.code);
                    showToast('Gate PIN copied to clipboard!');
                  }}
                  className="h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Copy size={14} />
                  <span>Copy PIN</span>
                </button>
                <button
                  onClick={() => {
                    setGeneratedInvitePass(null);
                    showToast('Invitation sent via WhatsApp!');
                  }}
                  className="h-11 rounded-xl bg-[#0E9384] hover:bg-[#0b776a] text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Share2 size={14} />
                  <span>WhatsApp Invite</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 4: CATEGORY MENU PICKER (Exact from Screenshot 1)  */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showCategoryPickerModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              className="w-full bg-white rounded-t-[32px] p-5 pb-8 space-y-4 shadow-2xl border-t border-slate-100 max-w-md mx-auto"
            >
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto -mt-1 mb-1" />
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight">Pre-Approve</h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Ensure hassle free entry by creating new approval for future entries
                  </p>
                </div>
                <button
                  onClick={() => setShowCategoryPickerModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="bg-slate-50 rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-2xs">
                {CATEGORY_MENU_OPTIONS.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setActiveCategory(cat.id as CategoryType);
                        setShowCategoryPickerModal(false);
                      }}
                      className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-emerald-50/50 transition-colors cursor-pointer group text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shadow-2xs">
                          <Icon size={20} strokeWidth={2.4} />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-gray-900">{cat.label}</span>
                          {cat.badge && (
                            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${cat.badgeClass}`}>
                              {cat.badge}
                            </span>
                          )}
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-slate-400 group-hover:text-gray-900 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 5: MORE COURIER APPS (+75 Apps)                    */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showMoreCompaniesModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              className="w-full bg-white rounded-t-[32px] p-5 pb-8 space-y-4 shadow-2xl border-t border-slate-100 max-h-[85vh] flex flex-col max-w-md mx-auto"
            >
              <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto -mt-1 mb-1" />
              <div className="flex items-center justify-between shrink-0">
                <div>
                  <h3 className="text-lg font-black text-gray-900">75+ Delivery Partners</h3>
                  <p className="text-xs text-slate-500 font-medium">Select authorized courier or store delivery</p>
                </div>
                <button
                  onClick={() => setShowMoreCompaniesModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 overflow-y-auto no-scrollbar py-2">
                {MORE_COURIER_APPS.map((appName) => (
                  <button
                    key={appName}
                    onClick={() => {
                      setSelectedCompany('any');
                      setShowMoreCompaniesModal(false);
                      showToast(`Selected ${appName} for delivery entry`);
                    }}
                    className="p-3 rounded-xl border border-slate-200 hover:border-[#00C058] hover:bg-emerald-50/40 text-left text-xs font-bold text-gray-900 flex items-center justify-between cursor-pointer transition-all"
                  >
                    <span>{appName}</span>
                    <ChevronRight size={14} className="text-slate-400" />
                  </button>
                ))}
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
            className="fixed bottom-20 left-4 right-4 z-50 bg-slate-900/95 backdrop-blur-sm text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold border border-slate-700"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Check size={11} strokeWidth={3} />
            </div>
            <span className="flex-1 leading-tight">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <HoodBottomNav />
    </div>
  );
};
