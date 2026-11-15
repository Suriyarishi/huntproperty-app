import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  Plus,
  PhoneCall,
  ShieldCheck,
  QrCode,
  Truck,
  Users,
  Baby,
  Clock,
  CreditCard,
  Wrench,
  Sparkles,
  Megaphone,
  AlertTriangle,
  Car,
  ShoppingBag,
  Share2,
  CheckCircle2,
  Download,
  Home,
  Store,
  Zap,
  X,
  Check,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Unlock,
  Edit3,
  ArrowUpRight,
  Star,
  Copy,
  Building,
  Phone,
  UserCheck,
  AlertOctagon,
  Eye,
  Info,
  Receipt
} from 'lucide-react';

// ==========================================
// TYPES & MOCK DATA
// ==========================================

export type HoodBottomTab = 'myhood' | 'society' | 'market' | 'services' | 'homes';
export type QuickTopTab = 'visitors' | 'bills' | 'society' | 'services';
export type GateSubTab = 'all' | 'guests' | 'delivery' | 'staff' | 'kids' | 'intercom' | 'overstay';
export type BillSubTab = 'dues' | 'pay' | 'history' | 'penalty' | 'all';

export interface GuestPass {
  id: string;
  name: string;
  phone: string;
  pin: string;
  qrCodeUrl: string;
  date: string;
  timeSlot: string;
  visitorsCount: number;
  type: 'Guest' | 'Family' | 'Delivery' | 'Cab' | 'Service';
  vehicleNo?: string;
  status: 'PENDING' | 'INSIDE' | 'EXITED';
  enteredAt?: string;
  avatar?: string;
}

export interface DeliveryPartner {
  id: string;
  name: string;
  category: 'Food' | 'Grocery' | 'E-Commerce' | 'Cab';
  logo: string;
  bgColor: string;
  badge: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: 'Maid' | 'Cook' | 'Driver' | 'Nanny' | 'Car Cleaner';
  avatar: string;
  phone: string;
  rating: number;
  reviewsCount: number;
  isPoliceVerified: boolean;
  status: 'INSIDE' | 'OUTSIDE';
  lastPunchTime: string;
  flats: string[];
  salaryRange: string;
}

export interface KidProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  allowedExit: boolean;
  allowedWith: string;
  lastGateActivity: string;
}

export interface OverstayAlert {
  id: string;
  name: string;
  vehicleNo: string;
  entryTime: string;
  overstayMinutes: number;
  gate: string;
  type: 'Cab' | 'Delivery' | 'Unknown';
}

const INITIAL_GUEST_PASSES: GuestPass[] = [
  {
    id: 'gp-1',
    name: 'Rahul Sharma (Family)',
    phone: '+91 98451 23456',
    pin: '482 910',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=HP-HOOD-482910-RahulSharma',
    date: 'Today, 05 Nov',
    timeSlot: '04:00 PM - 09:00 PM',
    visitorsCount: 2,
    type: 'Family',
    vehicleNo: 'KA 03 MH 4421',
    status: 'INSIDE',
    enteredAt: '04:22 PM via Gate 1',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'gp-2',
    name: 'Priya Sundaram (Guest)',
    phone: '+91 97312 88765',
    pin: '739 104',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=HP-HOOD-739104-PriyaSundaram',
    date: 'Today, 05 Nov',
    timeSlot: '07:00 PM - 11:00 PM',
    visitorsCount: 1,
    type: 'Guest',
    status: 'PENDING',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'gp-3',
    name: 'Zepto Delivery',
    phone: 'Order #ZP-8821',
    pin: '592 104',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=HP-HOOD-592104-Zepto',
    date: 'Today, 11:25 AM',
    timeSlot: 'Immediate (20 min)',
    visitorsCount: 1,
    type: 'Delivery',
    status: 'INSIDE',
    enteredAt: '11:28 AM via Gate 1',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  }
];

const DELIVERY_PARTNERS: DeliveryPartner[] = [
  { id: 'zomato', name: 'Zomato', category: 'Food', logo: 'https://img.icons8.com/color/48/zomato.png', bgColor: 'bg-red-500', badge: '1-Tap Pass' },
  { id: 'swiggy', name: 'Swiggy', category: 'Food', logo: 'https://img.icons8.com/color/48/swiggy.png', bgColor: 'bg-orange-500', badge: '1-Tap Pass' },
  { id: 'blinkit', name: 'Blinkit', category: 'Grocery', logo: 'https://img.icons8.com/color/48/shopping-cart.png', bgColor: 'bg-yellow-400', badge: '10-Min' },
  { id: 'amazon', name: 'Amazon', category: 'E-Commerce', logo: 'https://img.icons8.com/color/48/amazon.png', bgColor: 'bg-slate-900', badge: 'Package' },
  { id: 'uber', name: 'Uber Cab', category: 'Cab', logo: 'https://img.icons8.com/color/48/uber.png', bgColor: 'bg-black', badge: 'Cab Pass' },
  { id: 'ola', name: 'Ola Cab', category: 'Cab', logo: 'https://img.icons8.com/color/48/taxi.png', bgColor: 'bg-emerald-600', badge: 'Auto/Cab' }
];

const INITIAL_STAFF: StaffMember[] = [
  {
    id: 'st-1',
    name: 'Lakshmi Devi',
    role: 'Maid',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    phone: '+91 98452 77102',
    rating: 4.9,
    reviewsCount: 38,
    isPoliceVerified: true,
    status: 'INSIDE',
    lastPunchTime: 'Entered 07:45 AM (Gate 1)',
    flats: ['ER-10-G003 (You)', 'A-201', 'C-503'],
    salaryRange: '₹3,500 - ₹5,000 / mo'
  },
  {
    id: 'st-2',
    name: 'Rameshwar Singh',
    role: 'Cook',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
    phone: '+91 97401 22910',
    rating: 4.8,
    reviewsCount: 24,
    isPoliceVerified: true,
    status: 'INSIDE',
    lastPunchTime: 'Entered 08:10 AM (Gate 1)',
    flats: ['ER-10-G003 (You)', 'B-301'],
    salaryRange: '₹6,000 - ₹9,000 / mo'
  },
  {
    id: 'st-3',
    name: 'Manjunath K',
    role: 'Driver',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    phone: '+91 99011 55431',
    rating: 4.7,
    reviewsCount: 19,
    isPoliceVerified: true,
    status: 'OUTSIDE',
    lastPunchTime: 'Left yesterday 07:15 PM',
    flats: ['ER-10-G003 (You)'],
    salaryRange: '₹14,000 - ₹18,000 / mo'
  }
];

const INITIAL_KIDS: KidProfile[] = [
  {
    id: 'kid-1',
    name: 'Aarav Johnson',
    age: 9,
    avatar: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?q=80&w=200&auto=format&fit=crop',
    allowedExit: false,
    allowedWith: 'With Parents / Guardian Only',
    lastGateActivity: 'Inside Campus (Playing in Park B)'
  },
  {
    id: 'kid-2',
    name: 'Ananya Johnson',
    age: 14,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
    allowedExit: true,
    allowedWith: 'School Bus (07:30 AM & 02:45 PM)',
    lastGateActivity: 'Boarded DPS Bus 12 at 07:32 AM'
  }
];

const INITIAL_OVERSTAYS: OverstayAlert[] = [
  {
    id: 'ov-1',
    name: 'Uber Cab (KA 05 AB 1234)',
    vehicleNo: 'KA 05 AB 1234',
    entryTime: '01:15 PM via Gate 1',
    overstayMinutes: 45,
    gate: 'Gate 1 (Main Entrance)',
    type: 'Cab'
  },
  {
    id: 'ov-2',
    name: 'Unknown Visitor (Tower B Lobby)',
    vehicleNo: 'DL 01 Z 9081',
    entryTime: '11:40 AM',
    overstayMinutes: 120,
    gate: 'Gate 2 (Visitor Parking)',
    type: 'Unknown'
  }
];

export const HuntHoodScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Navigation States
  const [activeBottomTab, setActiveBottomTab] = useState<HoodBottomTab>('myhood');
  const [activeQuickTab, setActiveQuickTab] = useState<QuickTopTab>('visitors');
  const [activeGateSubTab, setActiveGateSubTab] = useState<GateSubTab>('guests');
  const [activeBillSubTab, setActiveBillSubTab] = useState<BillSubTab>('dues');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>('monthly');
  const [paymentMethod, setPaymentMethod] = useState<'gpay' | 'phonepe' | 'card' | 'netbanking'>('gpay');
  const [autoPayEnabled, setAutoPayEnabled] = useState(false);
  const [historyYear, setHistoryYear] = useState<'2026' | '2025'>('2026');
  const [selectedFlat, setSelectedFlat] = useState('Greenfield Heights · ER-10-G003');
  const [showFlatPicker, setShowFlatPicker] = useState(false);

  // Module 1 Data Stores
  const [guestPasses, setGuestPasses] = useState<GuestPass[]>(INITIAL_GUEST_PASSES);
  const [staffList] = useState<StaffMember[]>(INITIAL_STAFF);
  const [kidsList, setKidsList] = useState<KidProfile[]>(INITIAL_KIDS);
  const [overstayList, setOverstayList] = useState<OverstayAlert[]>(INITIAL_OVERSTAYS);

  // Modals & Popups
  const [showPreApproveModal, setShowPreApproveModal] = useState(false);
  const [selectedPass, setSelectedPass] = useState<GuestPass | null>(null);
  const [copiedPin, setCopiedPin] = useState<string | null>(null);
  const [kidAlertModal, setKidAlertModal] = useState<{ kid: KidProfile; reason: string } | null>(null);

  // Digital Intercom States
  const [isIntercomActive, setIsIntercomActive] = useState(false);
  const [intercomGuard, setIntercomGuard] = useState('Gate 1 Guard Shankar');
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [barrierOpened, setBarrierOpened] = useState(false);

  // Module 2: Maintenance Bills State
  const [isBillPaid, setIsBillPaid] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  // Floating Action Button
  const [showFabMenu, setShowFabMenu] = useState(false);

  // Pre-approve Form
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestType, setGuestType] = useState<'Guest' | 'Family' | 'Delivery' | 'Cab'>('Guest');
  const [guestVehicle, setGuestVehicle] = useState('');
  const [guestTime, setGuestTime] = useState('Next 4 Hours');

  useEffect(() => {
    const mod = searchParams.get('module');
    const tab = searchParams.get('tab');
    const subtab = searchParams.get('subtab');

    if (mod === 'payments' || mod === 'billing' || tab === 'bills') {
      setActiveQuickTab('bills');
      if (subtab && ['all', 'dues', 'pay', 'history', 'penalty'].includes(subtab)) {
        setActiveBillSubTab(subtab as BillSubTab);
      }
    } else if (mod === 'gate' || tab === 'visitors') {
      setActiveQuickTab('visitors');
      if (subtab && ['all', 'guests', 'delivery', 'staff', 'kids', 'intercom', 'overstay'].includes(subtab)) {
        setActiveGateSubTab(subtab as GateSubTab);
      }
    }

    if (tab === 'guests') {
      setActiveQuickTab('visitors');
      setActiveGateSubTab('guests');
      setShowPreApproveModal(true);
    } else if (tab === 'delivery') {
      setActiveQuickTab('visitors');
      setActiveGateSubTab('delivery');
    } else if (tab === 'staff') {
      setActiveQuickTab('visitors');
      setActiveGateSubTab('staff');
    } else if (tab === 'kids') {
      setActiveQuickTab('visitors');
      setActiveGateSubTab('kids');
    } else if (tab === 'intercom') {
      setIsIntercomActive(true);
    } else if (tab === 'overstay') {
      setActiveQuickTab('visitors');
      setActiveGateSubTab('overstay');
    }
  }, [searchParams]);

  const handleCreatePass = () => {
    if (!guestName.trim()) return;
    const pin = Math.floor(100000 + Math.random() * 900000).toString();
    const formattedPin = `${pin.slice(0, 3)} ${pin.slice(3)}`;
    const newPass: GuestPass = {
      id: `gp-${Date.now()}`,
      name: guestName,
      phone: guestPhone || '+91 98000 00000',
      pin: formattedPin,
      qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=HP-HOOD-${pin}-${encodeURIComponent(guestName)}`,
      date: 'Today, Just Now',
      timeSlot: guestTime,
      visitorsCount: 1,
      type: guestType,
      vehicleNo: guestVehicle,
      status: 'PENDING'
    };
    setGuestPasses([newPass, ...guestPasses]);
    setSelectedPass(newPass);
    setShowPreApproveModal(false);
    setGuestName('');
    setGuestPhone('');
    setGuestVehicle('');
  };

  const handle1TapDeliveryPass = (partner: DeliveryPartner) => {
    const pin = Math.floor(100000 + Math.random() * 900000).toString();
    const formattedPin = `${pin.slice(0, 3)} ${pin.slice(3)}`;
    const newPass: GuestPass = {
      id: `dp-${Date.now()}`,
      name: `${partner.name} Executive`,
      phone: 'Delivery OTP Cleared',
      pin: formattedPin,
      qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=HP-HOOD-${pin}-${partner.id}`,
      date: 'Today, Just Now',
      timeSlot: 'Immediate (30 min)',
      visitorsCount: 1,
      type: 'Delivery',
      status: 'INSIDE',
      enteredAt: 'Auto-Cleared at Gate 1 via 1-Tap Pass'
    };
    setGuestPasses([newPass, ...guestPasses]);
    setSelectedPass(newPass);
  };

  const handleShareWhatsApp = (pass: GuestPass) => {
    const msg = encodeURIComponent(
      `👋 Hello ${pass.name},\n\nYour Entry Pass for Flat ER-10-G003 at Greenfield Heights has been pre-approved!\n\n🔑 6-Digit Gate PIN: ${pass.pin}\n📍 Gate: Gate 1 Main Entrance\n\nPlease show this PIN or QR code at security for instant entry.\n\nPowered by HuntProperty HuntHood.`
    );
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  const toggleKidExit = (kidId: string) => {
    setKidsList(prev => prev.map(k => k.id === kidId ? { ...k, allowedExit: !k.allowedExit } : k));
  };

  const handleEscortOut = (id: string) => {
    setOverstayList(prev => prev.filter(o => o.id !== id));
    alert("Alert dispatched to Gate 1 security guards. Security patrol is escorting the vehicle out.");
  };

  const handleExtendOverstay = (id: string) => {
    setOverstayList(prev => prev.map(o => o.id === id ? { ...o, overstayMinutes: 5 } : o));
    alert("Parking permit extended by 30 minutes. Guard log updated.");
  };

  
  // 6 Core Gate Tools Configuration (UI/UX 2x3 Grid - Zero Horizontal Scroll)
  
  // Module 2: Society Payments & Billing Tools (UI/UX 2x2 Grid - Zero Horizontal Scroll)
  const billTools = [
    {
      id: 'dues' as BillSubTab,
      num: '2.1',
      title: '2.1 Maintenance Dues',
      subtitle: 'Sinking, Water & Common Power',
      icon: Receipt,
      iconBg: 'bg-[#2FED9A]',
      iconColor: 'text-gray-900',
      badge: isBillPaid ? 'Paid' : '₹3,072 Due',
      badgeBg: isBillPaid ? 'bg-emerald-100' : 'bg-rose-100',
      badgeColor: isBillPaid ? 'text-emerald-800' : 'text-rose-800'
    },
    {
      id: 'pay' as BillSubTab,
      num: '2.2',
      title: '2.2 Instant Digital Pay',
      subtitle: 'UPI, Card & Auto-Receipt',
      icon: CreditCard,
      iconBg: 'bg-[#00AEEF]',
      iconColor: 'text-white',
      badge: 'Zero Fee',
      badgeBg: 'bg-[#00AEEF]/15',
      badgeColor: 'text-[#007ba7]'
    },
    {
      id: 'history' as BillSubTab,
      num: '2.3 Payment History',
      subtitle: 'GST Invoices & Statements',
      icon: Download,
      iconBg: 'bg-purple-500',
      iconColor: 'text-white',
      badge: '12 Bills',
      badgeBg: 'bg-purple-100',
      badgeColor: 'text-purple-800'
    },
    {
      id: 'penalty' as BillSubTab,
      num: '2.4',
      title: '2.4 Penalty & Due Tracker',
      subtitle: 'Avoid ₹250 Late Fee & Auto-Pay',
      icon: Clock,
      iconBg: 'bg-amber-500',
      iconColor: 'text-white',
      badge: '4 Days Left',
      badgeBg: 'bg-amber-100',
      badgeColor: 'text-amber-900'
    }
  ];

  const gateTools = [
    {
      id: 'guests' as GateSubTab,
      num: '1.1',
      title: '1.1 Pre-Approve Guest',
      subtitle: '6-Digit PIN, QR & WhatsApp',
      icon: QrCode,
      iconBg: 'bg-[#2FED9A]',
      iconColor: 'text-gray-900',
      badge: 'Active PIN',
      badgeBg: 'bg-[#2FED9A]/20',
      badgeColor: 'text-emerald-900'
    },
    {
      id: 'delivery' as GateSubTab,
      num: '1.2',
      title: '1.2 Delivery & Cabs',
      subtitle: '1-Tap Zomato, Blinkit, Uber',
      icon: Truck,
      iconBg: 'bg-[#00AEEF]',
      iconColor: 'text-white',
      badge: '1-Tap Pass',
      badgeBg: 'bg-[#00AEEF]/15',
      badgeColor: 'text-[#007ba7]'
    },
    {
      id: 'staff' as GateSubTab,
      num: '1.3',
      title: '1.3 Daily Help Staff',
      subtitle: 'Attendance & Police Verified',
      icon: Users,
      iconBg: 'bg-purple-500',
      iconColor: 'text-white',
      badge: '2 Staff Inside',
      badgeBg: 'bg-purple-100',
      badgeColor: 'text-purple-800'
    },
    {
      id: 'kids' as GateSubTab,
      num: '1.4',
      title: '1.4 Kid Exit Pass',
      subtitle: 'Gate Safety Authorization',
      icon: Baby,
      iconBg: 'bg-rose-500',
      iconColor: 'text-white',
      badge: 'Safety Auth',
      badgeBg: 'bg-rose-100',
      badgeColor: 'text-rose-800'
    },
    {
      id: 'intercom' as GateSubTab,
      num: '1.5',
      title: '1.5 Digital Intercom',
      subtitle: 'Direct Guard HD Video Call',
      icon: PhoneCall,
      iconBg: 'bg-indigo-500',
      iconColor: 'text-white',
      badge: 'Live CCTV',
      badgeBg: 'bg-indigo-100',
      badgeColor: 'text-indigo-800'
    },
    {
      id: 'overstay' as GateSubTab,
      num: '1.6',
      title: '1.6 Overstay Alerts',
      subtitle: 'Cab & Unknown Vehicle Watch',
      icon: Clock,
      iconBg: 'bg-amber-500',
      iconColor: 'text-white',
      badge: `${overstayList.length} Active`,
      badgeBg: 'bg-amber-100',
      badgeColor: 'text-amber-900'
    }
  ];

  return (
    <div className="h-full bg-[#F4F6F9] flex flex-col relative overflow-hidden font-sans select-none">

      {/* ======================================================== */}
      {/* 1. TOP STATUS & FLAT SELECTOR HEADER (NoBrokerHood Style) */}
      {/* ======================================================== */}
      <div className="bg-white px-4 pt-9 pb-2.5 shrink-0 border-b border-gray-100 flex items-center justify-between z-30 shadow-2xs">
        
        {/* Left: User Avatar + Flat Selector Dropdown */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/')}
            title="Back to HuntProperty"
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors text-gray-700 cursor-pointer"
          >
            <ArrowLeft size={16} />
          </button>

          <button
            onClick={() => setShowFlatPicker(!showFlatPicker)}
            className="flex items-center gap-1.5 bg-gray-50 hover:bg-gray-100/80 px-2.5 py-1.5 rounded-full border border-gray-200/60 transition-all cursor-pointer"
          >
            <div className="w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center text-[10px] text-gray-700 font-bold">
              👤
            </div>
            <span className="text-xs font-black text-gray-900 tracking-tight max-w-[150px] truncate">
              ...ER-10-G003
            </span>
            <ChevronDown size={14} className="text-gray-500" />
          </button>
        </div>

        {/* Right: Search & Society Initials Notification Badge */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => alert("Search across Visitors, Deliveries, Staff, and Bills")}
            className="w-8 h-8 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors cursor-pointer"
          >
            <Search size={16} />
          </button>

          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-orange-400 text-white flex items-center justify-center font-black text-xs shadow-sm cursor-pointer">
              N
            </div>
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#FF4E4E] border-2 border-white rounded-full flex items-center justify-center text-[8px] font-bold text-white">
              2
            </span>
          </div>
        </div>
      </div>

      {/* Flat Picker Popup */}
      <AnimatePresence>
        {showFlatPicker && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-20 left-4 z-40 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 w-64 space-y-2 text-xs"
          >
            <p className="font-black text-gray-400 uppercase text-[9px] tracking-wider">Select Society Unit</p>
            <button
              onClick={() => { setSelectedFlat('Greenfield Heights · ER-10-G003'); setShowFlatPicker(false); }}
              className="w-full text-left p-2 rounded-xl bg-[#2FED9A]/15 text-gray-900 font-bold flex items-center justify-between cursor-pointer"
            >
              <span>Tower ER · Flat G003 (Owner)</span>
              <Check size={14} className="text-emerald-700" />
            </button>
            <button
              onClick={() => { setSelectedFlat('Greenfield Heights · Flat B-402'); setShowFlatPicker(false); }}
              className="w-full text-left p-2 rounded-xl hover:bg-gray-50 text-gray-600 font-medium cursor-pointer"
            >
              <span>Tower B · Flat B-402 (Tenant)</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 2. SCROLLABLE CONTENT BODY                               */}
      {/* ======================================================== */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3.5 py-3 space-y-3.5 pb-24">

        {/* 2.1 RESIDENT PRIVILEGE & COMMUNITY NOTICE HERO */}
        <div className="w-full rounded-[24px] overflow-hidden bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#1E293B] shadow-md relative p-4 text-white border border-slate-700/50">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-black uppercase tracking-wider bg-[#E4002B] px-2 py-0.5 rounded-full text-white shadow-xs">
              RESIDENT PRIVILEGES
            </span>
            <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
              Diwali 2026
            </span>
          </div>

          <div className="mt-1">
            <h3 className="text-base font-black tracking-tight leading-tight text-white">
              Prestige Palm Heights · Living Perks
            </h3>
            <p className="text-[11px] font-medium text-slate-300 mt-0.5 leading-relaxed">
              Curated dining passes, verified home services & exclusive community festive hampers.
            </p>
            <div className="grid grid-cols-3 gap-2 pt-2 mt-2 border-t border-slate-700/60">
              <div className="bg-slate-800/80 rounded-xl p-1.5 text-center border border-slate-700/50">
                <span className="text-[11px] font-black text-amber-300 block">50% OFF</span>
                <span className="text-[8.5px] text-slate-300 font-bold">Deep Cleaning</span>
              </div>
              <div className="bg-slate-800/80 rounded-xl p-1.5 text-center border border-slate-700/50">
                <span className="text-[11px] font-black text-rose-300 block">Flat ₹200</span>
                <span className="text-[8.5px] text-slate-300 font-bold">Club Dining</span>
              </div>
              <div className="bg-slate-800/80 rounded-xl p-1.5 text-center border border-slate-700/50">
                <span className="text-[11px] font-black text-emerald-300 block">0% Fee</span>
                <span className="text-[8.5px] text-slate-300 font-bold">Maintenance UPI</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2.2 CORE QUICK MODULE TABS CARD (2026 Segmented Bento UI) */}
        <div className="bg-white rounded-[24px] p-3 shadow-xs border border-slate-200/80 space-y-3">
          
          {/* Top 4 Primary Navigation Tabs */}
          <div className="bg-slate-100/90 p-1 rounded-2xl flex items-center justify-between gap-1 border border-slate-200/50">
            {[
              { id: 'visitors', label: 'Visitors', icon: ShieldCheck, badge: '2 Live', iconColor: 'text-violet-600' },
              { id: 'bills', label: 'My Bills', icon: CreditCard, badge: 'Due', iconColor: 'text-rose-600' },
              { id: 'society', label: 'Society', icon: Building, badge: null, iconColor: 'text-emerald-600' },
              { id: 'services', label: 'Services', icon: Wrench, badge: '15m⚡', iconColor: 'text-amber-600' }
            ].map(tab => {
              const isActive = activeQuickTab === tab.id;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveQuickTab(tab.id as QuickTopTab)}
                  className={`flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-gray-900 shadow-xs font-black'
                      : 'text-slate-500 font-semibold hover:text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-1 mb-0.5">
                    <TabIcon size={16} strokeWidth={isActive ? 2.5 : 2} className={isActive ? tab.iconColor : 'text-slate-400'} />
                    {tab.badge && (
                      <span className={`text-[8px] px-1 py-0.2 rounded-full font-black leading-none ${
                        isActive ? 'bg-rose-500 text-white' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-[10.5px] leading-tight ${isActive ? 'text-gray-950 font-black' : 'text-slate-500'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Action & Live Cards (Ergonomic 4-Column Grid) */}
          <div className="grid grid-cols-4 gap-2">
            {/* 1.1 Pre-Approve Action Circle */}
            <button
              onClick={() => { setActiveGateSubTab('guests'); setShowPreApproveModal(true); }}
              className="flex flex-col items-center text-center p-2 rounded-2xl bg-gradient-to-b from-blue-50/80 to-blue-50/30 border border-blue-100 hover:border-blue-300 transition-all cursor-pointer group shadow-2xs"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#0284C7] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform relative mb-1">
                <UserCheck size={18} strokeWidth={2.4} />
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-white text-[#0284C7] font-black text-[9px] flex items-center justify-center shadow-xs border border-blue-200">
                  +
                </span>
              </div>
              <span className="text-[10px] font-black text-gray-900 leading-tight">Pre-Approve</span>
              <span className="text-[8.5px] font-bold text-sky-600 mt-0.5">Pass PIN</span>
            </button>

            {/* 1.2 Zepto 1-Tap Delivery */}
            <button
              onClick={() => handle1TapDeliveryPass(DELIVERY_PARTNERS[2])}
              className="flex flex-col items-center text-center p-2 rounded-2xl bg-slate-50/80 border border-slate-100 hover:border-purple-200 transition-all cursor-pointer group shadow-2xs"
            >
              <div className="w-10 h-10 rounded-2xl p-0.5 bg-purple-100 border border-purple-200 relative mb-1 shadow-xs group-hover:scale-105 transition-transform overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
                  alt="Zepto"
                  className="w-full h-full rounded-xl object-cover"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white" />
              </div>
              <span className="text-[10px] font-black text-gray-900 leading-tight truncate w-full">Zepto</span>
              <span className="text-[8.5px] font-bold text-emerald-600 mt-0.5">At Gate 1</span>
            </button>

            {/* Recent Guest: Vikash */}
            <button
              onClick={() => setSelectedPass(guestPasses[1])}
              className="flex flex-col items-center text-center p-2 rounded-2xl bg-slate-50/80 border border-slate-100 hover:border-blue-200 transition-all cursor-pointer group shadow-2xs"
            >
              <div className="w-10 h-10 rounded-2xl p-0.5 bg-blue-100 border border-blue-200 relative mb-1 shadow-xs group-hover:scale-105 transition-transform overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
                  alt="Vikash"
                  className="w-full h-full rounded-xl object-cover"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white" />
              </div>
              <span className="text-[10px] font-black text-gray-900 leading-tight truncate w-full">Vikash</span>
              <span className="text-[8.5px] font-bold text-slate-500 mt-0.5">Driver · In</span>
            </button>

            {/* 1.5 Intercom Call */}
            <button
              onClick={() => setIsIntercomActive(true)}
              className="flex flex-col items-center text-center p-2 rounded-2xl bg-slate-50/80 border border-slate-100 hover:border-slate-300 transition-all cursor-pointer group shadow-2xs"
            >
              <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform mb-1">
                <PhoneCall size={18} strokeWidth={2.4} className="text-violet-600" />
              </div>
              <span className="text-[10px] font-black text-gray-900 leading-tight">Intercom</span>
              <span className="text-[8.5px] font-bold text-violet-600 mt-0.5">Guard Live</span>
            </button>
          </div>
        </div>

        {/* 2.3 VERIFIED NEIGHBORHOOD PRIVILEGES */}
        <div
          onClick={() => setActiveQuickTab('market')}
          className="rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50 p-2.5 px-3.5 flex items-center justify-between border border-amber-200/60 shadow-2xs cursor-pointer hover:shadow-xs transition-shadow"
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-lg bg-amber-500 text-white flex items-center justify-center text-[10px] font-black shrink-0 shadow-xs">
              <Sparkles size={13} />
            </div>
            <span className="font-bold text-gray-800 text-[11px] truncate">
              Resident Club Privileges: Verified Neighborhood Dining & Salon Partners
            </span>
          </div>
          <ChevronRight size={14} className="text-amber-700 shrink-0" />
        </div>

        {/* 2.4 QUICK DUE BILL REMINDER PILL */}
        <div className="bg-white rounded-2xl p-3 border border-gray-100/90 shadow-xs flex items-center justify-between text-xs relative overflow-hidden">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-gray-100 flex items-center justify-center text-gray-700">
              <Wrench size={14} />
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-mono font-black text-gray-900 text-sm">
                {isBillPaid ? '₹0.00' : '₹3,072'}
              </span>
              <span className="text-gray-400">|</span>
              <span className="font-bold text-gray-700 text-xs">Maintenance Bill</span>
              <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md ${
                isBillPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-teal-700 text-white'
              }`}>
                {isBillPaid ? 'PAID' : 'DUE'}
              </span>
            </div>
          </div>

          <button
            onClick={() => { setIsBillPaid(true); setShowReceiptModal(true); }}
            className="text-xs font-black text-[#00AEEF] hover:underline flex items-center gap-0.5 cursor-pointer shrink-0"
          >
            <span>{isBillPaid ? 'View Receipt' : 'Pay Now'}</span>
            <ChevronRight size={14} />
          </button>
        </div>

        {/* ======================================================== */}
        {/* MODULE 2: SOCIETY PAYMENTS & BILLING SECTION             */}
        {/* ======================================================== */}
        {activeQuickTab === 'bills' && (
          <div className="space-y-4 pt-1">
            {/* Header Strip */}
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#007ba7] bg-[#00AEEF]/20 px-2 py-0.5 rounded-md">
                    Module 2: Payments & Billing
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#00AEEF] animate-pulse" />
                </div>
                <h3 className="font-black text-base text-gray-900 tracking-tight mt-0.5">
                  Society Maintenance & Digital Accounts
                </h3>
              </div>
              <span className="text-xs font-bold text-gray-400">4 Core Tools</span>
            </div>

            {/* UI/UX LAW: CHUNKING & FITTS'S LAW - 2x2 CARDS GRID (ZERO HORIZONTAL SCROLL) */}
            <div className="grid grid-cols-2 gap-2.5">
              {billTools.map(tool => {
                const isSelected = activeBillSubTab === tool.id;
                return (
                  <motion.button
                    key={tool.id}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setActiveBillSubTab(tool.id)}
                    className={`p-3 rounded-2xl text-left transition-all border flex flex-col justify-between cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? 'bg-white border-[#00AEEF] shadow-md ring-2 ring-[#00AEEF]/30'
                        : 'bg-white/90 hover:bg-white border-gray-100 hover:border-gray-200 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className={`w-8 h-8 rounded-xl ${tool.iconBg} ${tool.iconColor} flex items-center justify-center font-black shadow-xs`}>
                        <tool.icon size={16} strokeWidth={2.4} />
                      </div>
                      <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded-md ${tool.badgeBg} ${tool.badgeColor}`}>
                        {tool.badge}
                      </span>
                    </div>

                    <div className="mt-2.5">
                      <h4 className="text-xs font-black text-gray-900 leading-tight">
                        {tool.title}
                      </h4>
                      <p className="text-[10px] text-gray-500 font-medium mt-0.5 truncate">
                        {tool.subtitle}
                      </p>
                    </div>

                    {isSelected && (
                      <motion.div
                        layoutId="activeBillToolBar"
                        className="absolute bottom-0 left-2 right-2 h-[3px] bg-[#00AEEF] rounded-full"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Contextual Workspace Header */}
            <div className="flex items-center justify-between px-1 pt-1 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#00AEEF] animate-pulse" />
                <span className="text-[11px] font-black text-gray-900">
                  Workspace: {activeBillSubTab === 'all' ? 'All 4 Features Stacked' : billTools.find(t => t.id === activeBillSubTab)?.title}
                </span>
              </div>

              <button
                onClick={() => setActiveBillSubTab(activeBillSubTab === 'all' ? 'dues' : 'all')}
                className={`text-[10px] font-black px-2.5 py-1 rounded-xl transition-all cursor-pointer ${
                  activeBillSubTab === 'all'
                    ? 'bg-gray-900 text-[#00AEEF] shadow-xs'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {activeBillSubTab === 'all' ? '✓ Showing All' : 'Show All Stacked'}
              </button>
            </div>

            {/* ---------------------------------------------------- */}
            {/* FEATURE 2.1: SOCIETY MAINTENANCE DUES & BREAKDOWN   */}
            {/* ---------------------------------------------------- */}
            {(activeBillSubTab === 'all' || activeBillSubTab === 'dues') && (
              <div className="bg-white rounded-3xl p-4.5 shadow-sm border border-gray-100 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black uppercase text-[#059669] bg-[#2FED9A]/20 px-2 py-0.5 rounded">
                      Greenfield Heights RWA
                    </span>
                    <h4 className="font-black text-sm text-gray-900 mt-1">
                      2.1 Society Maintenance Dues
                    </h4>
                    <p className="text-[11px] text-gray-500">Unit ER-10-G003 (1,450 sq.ft @ ₹2.12/sq.ft)</p>
                  </div>

                  {/* Billing Cycle Toggle */}
                  <div className="flex bg-gray-100 p-0.5 rounded-xl text-[10px] font-black">
                    <button
                      onClick={() => setBillingCycle('monthly')}
                      className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                        billingCycle === 'monthly' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      onClick={() => setBillingCycle('quarterly')}
                      className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                        billingCycle === 'quarterly' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'
                      }`}
                    >
                      Quarterly (-5%)
                    </button>
                  </div>
                </div>

                {/* Amount Hero Box */}
                <div className="bg-gradient-to-r from-gray-900 via-slate-900 to-gray-950 text-white rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                      {billingCycle === 'monthly' ? 'Total Payable for June 2026' : 'Q2 2026 (Apr - Jun)'}
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="text-2xl font-black font-mono text-[#2FED9A]">
                        {billingCycle === 'monthly' ? '₹3,072.00' : '₹8,755.00'}
                      </span>
                      {billingCycle === 'quarterly' && (
                        <span className="text-[10px] text-gray-400 line-through">₹9,216</span>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-400 mt-0.5">Due by 10 June 2026</p>
                  </div>

                  <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-xl ${
                    isBillPaid ? 'bg-emerald-500 text-white' : 'bg-[#FF4E4E] text-white shadow-sm'
                  }`}>
                    {isBillPaid ? 'PAID' : 'DUE'}
                  </span>
                </div>

                {/* Detailed Monthly Breakdown (Sinking Fund, Water, Common Electricity) */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <h5 className="font-black text-xs text-gray-900">Itemized Cost Breakdown</h5>
                    <span className="text-[10px] text-gray-400 font-bold">Rule: Zero GST (&lt; ₹7.5k)</span>
                  </div>

                  <div className="bg-gray-50/80 rounded-2xl p-3 space-y-2 text-xs border border-gray-100">
                    <div className="flex items-start justify-between">
                      <div>
                        <strong className="text-gray-900 font-bold">Sinking & Capital Replacement Fund</strong>
                        <p className="text-[10px] text-gray-500">15% reserve for building repainting & elevator overhaul</p>
                      </div>
                      <span className="font-mono font-black text-gray-900">₹650.00</span>
                    </div>

                    <div className="border-t border-gray-200/60" />

                    <div className="flex items-start justify-between">
                      <div>
                        <strong className="text-gray-900 font-bold">Water & Sewage Treatment Charges</strong>
                        <p className="text-[10px] text-gray-500">Flat G-003 Sub-meter reading (14.2 KL consumed)</p>
                      </div>
                      <span className="font-mono font-black text-gray-900">₹780.00</span>
                    </div>

                    <div className="border-t border-gray-200/60" />

                    <div className="flex items-start justify-between">
                      <div>
                        <strong className="text-gray-900 font-bold">Common Electricity & 4 Elevators AMC</strong>
                        <p className="text-[10px] text-gray-500">Corridor LED, pump house & lift generator backup</p>
                      </div>
                      <span className="font-mono font-black text-gray-900">₹920.00</span>
                    </div>

                    <div className="border-t border-gray-200/60" />

                    <div className="flex items-start justify-between">
                      <div>
                        <strong className="text-gray-900 font-bold">24x7 Security & Housekeeping Services</strong>
                        <p className="text-[10px] text-gray-500">Gate guards, boom barrier maintenance & cleaning</p>
                      </div>
                      <span className="font-mono font-black text-gray-900">₹522.00</span>
                    </div>

                    <div className="border-t border-gray-200/60" />

                    <div className="flex items-start justify-between">
                      <div>
                        <strong className="text-gray-900 font-bold">Swimming Pool, Garden & Pest Control</strong>
                        <p className="text-[10px] text-gray-500">Monthly chlorine treatment, lawn care & fumigation</p>
                      </div>
                      <span className="font-mono font-black text-gray-900">₹200.00</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ---------------------------------------------------- */}
            {/* FEATURE 2.2: INSTANT DIGITAL PAYMENT (UPI / CARDS)   */}
            {/* ---------------------------------------------------- */}
            {(activeBillSubTab === 'all' || activeBillSubTab === 'pay') && (
              <div className="bg-white rounded-3xl p-4.5 shadow-sm border border-gray-100 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-black text-sm text-gray-900 leading-tight">
                      2.2 Instant Digital Payment
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Pay via UPI, Credit/Debit card, Netbanking with auto-generated receipt
                    </p>
                  </div>
                  <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                    100% Encrypted
                  </span>
                </div>

                <div className="space-y-2">
                  <div
                    onClick={() => setPaymentMethod('gpay')}
                    className={`p-3 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                      paymentMethod === 'gpay'
                        ? 'bg-emerald-50/60 border-[#2FED9A] ring-1 ring-[#2FED9A]'
                        : 'bg-gray-50/60 border-gray-200/70 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-black text-xs text-blue-600 shadow-2xs">
                        UPI
                      </div>
                      <div>
                        <h5 className="font-black text-xs text-gray-900">UPI 1-Tap (GPay, PhonePe, Paytm)</h5>
                        <p className="text-[10px] text-gray-500">Zero convenience fee · Instant confirmation</p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === 'gpay' ? 'border-emerald-600 bg-emerald-600' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'gpay' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-emerald-50/60 border-[#2FED9A] ring-1 ring-[#2FED9A]'
                        : 'bg-gray-50/60 border-gray-200/70 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-black text-xs text-indigo-600 shadow-2xs">
                        <CreditCard size={18} />
                      </div>
                      <div>
                        <h5 className="font-black text-xs text-gray-900">Credit / Debit Card</h5>
                        <p className="text-[10px] text-gray-500">Visa, Mastercard, RuPay (Earn 2X Reward Points)</p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === 'card' ? 'border-emerald-600 bg-emerald-600' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'card' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-3 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                      paymentMethod === 'netbanking'
                        ? 'bg-emerald-50/60 border-[#2FED9A] ring-1 ring-[#2FED9A]'
                        : 'bg-gray-50/60 border-gray-200/70 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-black text-xs text-purple-600 shadow-2xs">
                        <Building size={16} />
                      </div>
                      <div>
                        <h5 className="font-black text-xs text-gray-900">Netbanking</h5>
                        <p className="text-[10px] text-gray-500">HDFC, ICICI, SBI, Axis, Kotak</p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === 'netbanking' ? 'border-emerald-600 bg-emerald-600' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'netbanking' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                  </div>
                </div>

                {!isBillPaid ? (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setIsBillPaid(true);
                      setShowReceiptModal(true);
                    }}
                    className="w-full py-3.5 bg-[#2FED9A] hover:bg-[#25d487] text-gray-900 font-black text-sm rounded-2xl shadow-lg shadow-[#2FED9A]/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Zap size={18} fill="currentColor" />
                    <span>Pay {billingCycle === 'monthly' ? '₹3,072.00' : '₹8,755.00'} & Get Instant Receipt</span>
                  </motion.button>
                ) : (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-emerald-900 font-bold">
                      <CheckCircle2 size={16} className="text-emerald-600" />
                      <span>Bill Settled · Receipt #RCP-2026-06-8812</span>
                    </div>
                    <button
                      onClick={() => setShowReceiptModal(true)}
                      className="text-xs font-black text-emerald-800 underline cursor-pointer"
                    >
                      View Receipt
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ---------------------------------------------------- */}
            {/* FEATURE 2.3: PAYMENT HISTORY & STATEMENT DOWNLOAD   */}
            {/* ---------------------------------------------------- */}
            {(activeBillSubTab === 'all' || activeBillSubTab === 'history') && (
              <div className="bg-white rounded-3xl p-4.5 shadow-sm border border-gray-100 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-black text-sm text-gray-900 leading-tight">
                      2.3 Payment History & Statement
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Download past bills, tax receipts, and annual ledger statements
                    </p>
                  </div>

                  <div className="flex bg-gray-100 p-0.5 rounded-xl text-[10px] font-black">
                    <button
                      onClick={() => setHistoryYear('2026')}
                      className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                        historyYear === '2026' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'
                      }`}
                    >
                      2026
                    </button>
                    <button
                      onClick={() => setHistoryYear('2025')}
                      className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                        historyYear === '2025' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'
                      }`}
                    >
                      2025
                    </button>
                  </div>
                </div>

                <div className="bg-purple-50/70 border border-purple-100 rounded-2xl p-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Download size={16} className="text-purple-600" />
                    <div>
                      <strong className="text-gray-900 font-bold block text-[11px]">FY 2025-26 Annual Statement</strong>
                      <span className="text-[10px] text-gray-500">Consolidated ledger for Income Tax / HRA filing</span>
                    </div>
                  </div>
                  <button
                    onClick={() => alert("Downloading FY 2025-26 Consolidated Society Statement (PDF)...")}
                    className="text-[10px] font-black text-purple-700 bg-purple-100 hover:bg-purple-200 px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    Download PDF
                  </button>
                </div>

                <div className="space-y-2">
                  {[
                    { month: 'May 2026 Maintenance', amount: '₹3,072.00', date: 'Paid 04 May 2026 via UPI', receiptNo: 'RCP-2026-05-991' },
                    { month: 'April 2026 Maintenance', amount: '₹3,072.00', date: 'Paid 02 Apr 2026 via Card', receiptNo: 'RCP-2026-04-874' },
                    { month: 'March 2026 Maintenance', amount: '₹3,072.00', date: 'Paid 05 Mar 2026 via UPI', receiptNo: 'RCP-2026-03-712' },
                    { month: 'Q1 Water Meter True-up', amount: '₹450.00', date: 'Paid 15 Mar 2026 via UPI', receiptNo: 'RCP-2026-W1' },
                  ].map((bill, idx) => (
                    <div key={idx} className="p-3 bg-gray-50/70 rounded-2xl border border-gray-100 flex items-center justify-between text-xs">
                      <div>
                        <h5 className="font-black text-gray-900">{bill.month}</h5>
                        <p className="text-[10px] text-gray-500">{bill.date}</p>
                        <span className="text-[9px] font-mono text-gray-400">{bill.receiptNo}</span>
                      </div>

                      <div className="text-right flex flex-col items-end gap-1">
                        <span className="font-mono font-black text-gray-900">{bill.amount}</span>
                        <button
                          onClick={() => alert(`Downloading official GST receipt ${bill.receiptNo} for ${bill.month}...`)}
                          className="text-[10px] font-black text-[#00AEEF] hover:underline flex items-center gap-0.5 cursor-pointer"
                        >
                          <Download size={11} />
                          <span>GST Receipt</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ---------------------------------------------------- */}
            {/* FEATURE 2.4: PENALTY & DUE DATE TRACKER              */}
            {/* ---------------------------------------------------- */}
            {(activeBillSubTab === 'all' || activeBillSubTab === 'penalty') && (
              <div className="bg-white rounded-3xl p-4.5 shadow-sm border border-gray-100 space-y-3.5">
                <div>
                  <h4 className="font-black text-sm text-gray-900 leading-tight">
                    2.4 Penalty & Due Date Tracker
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Real-time reminders and countdown before late fee penalties apply
                  </p>
                </div>

                <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-4 text-center space-y-2">
                  <span className="text-[10px] font-black uppercase text-amber-900 bg-amber-200/60 px-2.5 py-0.5 rounded-md inline-block">
                    Due Date Countdown
                  </span>
                  <h3 className="text-2xl font-black font-mono text-amber-950 tracking-wider">
                    04d : 09h : 32m : 18s
                  </h3>
                  <p className="text-xs text-amber-900 font-medium">
                    Pay before <strong>10 June 2026 (11:59 PM)</strong> to avoid late fee penalties.
                  </p>
                </div>

                <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Grace Period:</span>
                    <strong className="text-gray-900">Till 15 June 2026</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Late Fee after Grace Period:</span>
                    <strong className="text-red-600 font-mono">₹250 flat + 18% p.a. interest</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">On-Time Payment Reward:</span>
                    <strong className="text-[#059669]">Earn +100 HuntProperty Coins</strong>
                  </div>
                </div>

                <div className="p-3.5 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black">
                      <Zap size={16} />
                    </div>
                    <div>
                      <strong className="text-xs font-black text-gray-900 block">Enable Auto-Debit (UPI Mandate)</strong>
                      <p className="text-[10px] text-gray-600">Auto-pays on 5th of every month. Zero late fee guarantee.</p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setAutoPayEnabled(!autoPayEnabled);
                      alert(autoPayEnabled ? "Auto-Debit cancelled." : "Auto-Debit active! Next bill will be debited on 05 July.");
                    }}
                    className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${
                      autoPayEnabled ? 'bg-[#2FED9A]' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      autoPayEnabled ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ======================================================== */}
        {/* 2.5 MODULE 1: GATE & SECURITY DEEP FEATURES SECTION      */}
        {/* ======================================================== */}
        {activeQuickTab === 'visitors' && (
        <div className="space-y-3 pt-1">
          
          {/* Header Strip */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#059669] bg-[#2FED9A]/20 px-2 py-0.5 rounded-md">
                  Module 1: Gate & Security
                </span>
                <span className="w-2 h-2 rounded-full bg-[#2FED9A] animate-pulse" />
              </div>
              <h3 className="font-black text-base text-gray-900 tracking-tight mt-0.5">
                Visitor Management & Safety Hub
              </h3>
            </div>
            <span className="text-xs font-bold text-gray-400">6 Core Tools</span>
          </div>

          {/* 2.5.1 UI/UX LAW: CHUNKING & COMMON REGION - 2-COLUMN CARDS GRID (ZERO HORIZONTAL SCROLL) */}
          <div className="grid grid-cols-2 gap-2.5">
            {gateTools.map(tool => {
              const isSelected = activeGateSubTab === tool.id;
              return (
                <motion.button
                  key={tool.id}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveGateSubTab(tool.id)}
                  className={`p-3 rounded-2xl text-left transition-all border flex flex-col justify-between cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? 'bg-white border-[#2FED9A] shadow-md ring-2 ring-[#2FED9A]/30'
                      : 'bg-white/90 hover:bg-white border-gray-100 hover:border-gray-200 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className={`w-8 h-8 rounded-xl ${tool.iconBg} ${tool.iconColor} flex items-center justify-center font-black shadow-xs`}>
                      <tool.icon size={16} strokeWidth={2.4} />
                    </div>
                    <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded-md ${tool.badgeBg} ${tool.badgeColor}`}>
                      {tool.badge}
                    </span>
                  </div>

                  <div className="mt-2.5">
                    <h4 className="text-xs font-black text-gray-900 leading-tight">
                      {tool.title}
                    </h4>
                    <p className="text-[10px] text-gray-500 font-medium mt-0.5 truncate">
                      {tool.subtitle}
                    </p>
                  </div>

                  {/* Active Selected Card Indicator Bar */}
                  {isSelected && (
                    <motion.div
                      layoutId="activeGateToolBar"
                      className="absolute bottom-0 left-2 right-2 h-[3px] bg-[#2FED9A] rounded-full"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Contextual Workspace Header & 'View All Stacked' Toggle */}
          <div className="flex items-center justify-between px-1 pt-1 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#2FED9A] animate-pulse" />
              <span className="text-[11px] font-black text-gray-900">
                Workspace: {activeGateSubTab === 'all' ? 'All 6 Features Stacked' : gateTools.find(t => t.id === activeGateSubTab)?.title}
              </span>
            </div>

            <button
              onClick={() => setActiveGateSubTab(activeGateSubTab === 'all' ? 'guests' : 'all')}
              className={`text-[10px] font-black px-2.5 py-1 rounded-xl transition-all cursor-pointer ${
                activeGateSubTab === 'all'
                  ? 'bg-gray-900 text-[#2FED9A] shadow-xs'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {activeGateSubTab === 'all' ? '✓ Showing All' : 'Show All Stacked'}
            </button>
          </div>
{/* ------------------------------------------------------ */}
          {/* 1.1 PRE-APPROVE VISITORS & GUESTS                      */}
          {/* ------------------------------------------------------ */}
          {(activeGateSubTab === 'all' || activeGateSubTab === 'guests') && (
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100/90 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-black text-sm text-gray-900 leading-tight">
                    1.1 Pre-Approve Visitors & Guests
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Generate 6-digit entry PIN, QR code, or instant WhatsApp invite pass
                  </p>
                </div>
                <button
                  onClick={() => setShowPreApproveModal(true)}
                  className="flex items-center gap-1 bg-[#2FED9A] hover:bg-[#25d487] text-gray-900 px-3 py-1.5 rounded-xl text-xs font-black shadow-xs active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  <Plus size={14} strokeWidth={3} />
                  <span>Invite</span>
                </button>
              </div>

              {/* Passes List */}
              <div className="space-y-2.5 pt-1">
                {guestPasses.map(pass => (
                  <div
                    key={pass.id}
                    onClick={() => setSelectedPass(pass)}
                    className="p-3 bg-gray-50/70 hover:bg-white rounded-2xl border border-gray-100 transition-all flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs ${
                        pass.status === 'INSIDE' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {pass.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-black text-xs text-gray-900">{pass.name}</h5>
                          <span className={`text-[8px] font-black uppercase px-1.5 py-0.2 rounded ${
                            pass.status === 'INSIDE' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {pass.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500">{pass.timeSlot}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-xs text-gray-900 bg-white border border-gray-200 px-2 py-1 rounded-lg">
                        {pass.pin}
                      </span>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleShareWhatsApp(pass); }}
                        className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100 cursor-pointer"
                      >
                        <Share2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ------------------------------------------------------ */}
          {/* 1.2 DELIVERY & CAB PASS                                */}
          {/* ------------------------------------------------------ */}
          {(activeGateSubTab === 'all' || activeGateSubTab === 'delivery') && (
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100/90 space-y-3">
              <div>
                <h4 className="font-black text-sm text-gray-900 leading-tight">
                  1.2 Delivery & Cab Pass
                </h4>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  One-tap entry approval for delivery executives (Zomato, Swiggy, Amazon, Blinkit) and cabs (Uber, Ola)
                </p>
              </div>

              {/* 1-Tap Delivery Grid */}
              <div className="grid grid-cols-3 gap-2">
                {DELIVERY_PARTNERS.map(partner => (
                  <motion.button
                    key={partner.id}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handle1TapDeliveryPass(partner)}
                    className="p-2.5 bg-gray-50 hover:bg-white rounded-2xl border border-gray-100 flex flex-col items-center gap-1.5 text-center transition-all cursor-pointer group shadow-2xs hover:border-[#2FED9A]"
                  >
                    <img src={partner.logo} alt={partner.name} className="w-7 h-7 object-contain" />
                    <div>
                      <p className="text-[11px] font-black text-gray-900 leading-tight">{partner.name}</p>
                      <span className="text-[8px] font-black text-[#059669] bg-[#2FED9A]/20 px-1.5 py-0.2 rounded mt-0.5 inline-block">
                        {partner.badge}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* ------------------------------------------------------ */}
          {/* 1.3 DAILY HELP & DOMESTIC STAFF                        */}
          {/* ------------------------------------------------------ */}
          {(activeGateSubTab === 'all' || activeGateSubTab === 'staff') && (
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100/90 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-black text-sm text-gray-900 leading-tight">
                    1.3 Daily Help & Domestic Staff
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    In/out attendance punch, ratings, background check badge, and directory to hire local staff
                  </p>
                </div>
                <button
                  onClick={() => alert("Opening Greenfield Heights Verified Domestic Staff Directory to hire local maids, cooks & drivers")}
                  className="text-xs font-black text-[#00AEEF] hover:underline cursor-pointer"
                >
                  Hire Directory
                </button>
              </div>

              <div className="space-y-2">
                {staffList.map(st => (
                  <div key={st.id} className="p-3 bg-gray-50/70 rounded-2xl border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img src={st.avatar} alt={st.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h5 className="font-black text-xs text-gray-900">{st.name}</h5>
                          <span className="text-[9px] font-black uppercase text-purple-700 bg-purple-50 px-1.5 py-0.2 rounded">
                            {st.role}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-0.5">
                          <span className="text-emerald-700 font-bold flex items-center gap-0.5">
                            <ShieldCheck size={11} /> Police Verified
                          </span>
                          <span>·</span>
                          <span className="text-amber-600 font-bold flex items-center gap-0.5">
                            <Star size={10} fill="currentColor" /> {st.rating}
                          </span>
                        </div>
                        <p className="text-[9px] text-gray-400 mt-0.5">{st.lastPunchTime}</p>
                      </div>
                    </div>

                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-lg ${
                      st.status === 'INSIDE' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {st.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ------------------------------------------------------ */}
          {/* 1.4 KID GATE PASS & PERMISSIONS                        */}
          {/* ------------------------------------------------------ */}
          {(activeGateSubTab === 'all' || activeGateSubTab === 'kids') && (
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100/90 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-black text-sm text-gray-900 leading-tight">
                    1.4 Kid Gate Pass & Permissions
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Security authorization required before children can exit society premises
                  </p>
                </div>
                <button
                  onClick={() => setKidAlertModal({
                    kid: kidsList[0],
                    reason: 'Aarav is attempting to exit Gate 1 with bicycle accompanied by classmate'
                  })}
                  className="text-[10px] font-black text-red-600 bg-red-50 hover:bg-red-100 px-2 py-1 rounded-lg cursor-pointer"
                >
                  Test Guard Alert
                </button>
              </div>

              <div className="space-y-2">
                {kidsList.map(kid => (
                  <div key={kid.id} className="p-3 bg-gray-50/70 rounded-2xl border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img src={kid.avatar} alt={kid.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <h5 className="font-black text-xs text-gray-900">{kid.name} ({kid.age} yrs)</h5>
                        <p className="text-[10px] text-gray-500">{kid.allowedWith}</p>
                        <p className="text-[9px] text-[#059669] font-bold mt-0.5">{kid.lastGateActivity}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleKidExit(kid.id)}
                      className={`px-2.5 py-1 rounded-xl text-[10px] font-black transition-all cursor-pointer ${
                        kid.allowedExit
                          ? 'bg-emerald-500 text-white shadow-xs'
                          : 'bg-red-50 text-red-600 border border-red-200'
                      }`}
                    >
                      {kid.allowedExit ? 'Exit Allowed' : 'Exit Locked'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ------------------------------------------------------ */}
          {/* 1.5 DIGITAL INTERCOM                                   */}
          {/* ------------------------------------------------------ */}
          {(activeGateSubTab === 'all' || activeGateSubTab === 'intercom') && (
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100/90 space-y-3">
              <div>
                <h4 className="font-black text-sm text-gray-900 leading-tight">
                  1.5 Digital Intercom
                </h4>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Direct app audio/video call with gate guards without landline intercom wiring
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => { setIntercomGuard('Gate 1 Guard Shankar'); setIsIntercomActive(true); }}
                  className="p-3 bg-gray-50 hover:bg-white rounded-2xl border border-gray-100 flex flex-col items-center gap-1.5 text-center transition-all cursor-pointer hover:border-[#2FED9A]"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <PhoneCall size={18} />
                  </div>
                  <div>
                    <h5 className="font-black text-xs text-gray-900">Gate 1 Main Guard</h5>
                    <p className="text-[9px] text-gray-400">Shankar · Live CCTV</p>
                  </div>
                  <span className="text-[8px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Online
                  </span>
                </button>

                <button
                  onClick={() => { setIntercomGuard('Gate 2 Guard Bahadur'); setIsIntercomActive(true); }}
                  className="p-3 bg-gray-50 hover:bg-white rounded-2xl border border-gray-100 flex flex-col items-center gap-1.5 text-center transition-all cursor-pointer hover:border-[#2FED9A]"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <PhoneCall size={18} />
                  </div>
                  <div>
                    <h5 className="font-black text-xs text-gray-900">Gate 2 Parking Guard</h5>
                    <p className="text-[9px] text-gray-400">Bahadur · Live CCTV</p>
                  </div>
                  <span className="text-[8px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Online
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* ------------------------------------------------------ */}
          {/* 1.6 OVERSTAY & UNKNOWN VISITOR ALERTS                  */}
          {/* ------------------------------------------------------ */}
          {(activeGateSubTab === 'all' || activeGateSubTab === 'overstay') && (
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100/90 space-y-3">
              <div>
                <h4 className="font-black text-sm text-gray-900 leading-tight">
                  1.6 Overstay & Unknown Visitor Alerts
                </h4>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Real-time push alert when a visitor/cab stays longer than permitted
                </p>
              </div>

              <div className="space-y-2">
                {overstayList.map(ov => (
                  <div key={ov.id} className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-2xl space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                          <Clock size={16} />
                        </div>
                        <div>
                          <h5 className="font-black text-xs text-gray-900">{ov.name}</h5>
                          <p className="text-[10px] text-amber-900 font-bold">
                            Overstayed by {ov.overstayMinutes}m · {ov.entryTime}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-amber-200/50">
                      <button
                        onClick={() => handleExtendOverstay(ov.id)}
                        className="px-2.5 py-1 bg-white text-amber-900 border border-amber-300 rounded-lg text-[10px] font-black cursor-pointer hover:bg-amber-100/40"
                      >
                        +30 Min Extend
                      </button>
                      <button
                        onClick={() => handleEscortOut(ov.id)}
                        className="px-2.5 py-1 bg-red-600 text-white rounded-lg text-[10px] font-black cursor-pointer hover:bg-red-700 shadow-2xs"
                      >
                        Escort Out via Guard
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* ======================================================== */}
      {/* MODULE 3-8 PREVIEWS FOR 'SOCIETY' & 'SERVICES' QUICK TABS */}
      {/* ======================================================== */}
      {activeQuickTab === 'society' && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md">
                  Society Management
                </span>
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              </div>
              <h3 className="font-black text-base text-gray-900 tracking-tight mt-0.5">
                Greenfield Heights Community Hub
              </h3>
            </div>
            <button
              onClick={() => setActiveQuickTab('bills')}
              className="text-xs font-black text-[#00AEEF] hover:underline cursor-pointer"
            >
              Go to Bills →
            </button>
          </div>

          <div className="bg-white rounded-3xl p-4.5 shadow-sm border border-gray-100 space-y-3">
            <h4 className="font-black text-xs text-gray-900">Active Society Circulars</h4>
            <div className="p-3 bg-indigo-50/70 border border-indigo-100 rounded-2xl flex items-center justify-between text-xs">
              <div>
                <strong className="text-gray-900 font-bold block">Annual General Meeting (AGM 2026)</strong>
                <span className="text-[10px] text-gray-500">Sunday, 15 June 2026 · Clubhouse Hall A</span>
              </div>
              <span className="text-[9px] font-black bg-indigo-200 text-indigo-900 px-2 py-0.5 rounded">Official</span>
            </div>
            <div className="p-3 bg-amber-50/70 border border-amber-100 rounded-2xl flex items-center justify-between text-xs">
              <div>
                <strong className="text-gray-900 font-bold block">Elevator B2 Preventive Servicing</strong>
                <span className="text-[10px] text-gray-500">Tomorrow 10:00 AM - 02:00 PM</span>
              </div>
              <span className="text-[9px] font-black bg-amber-200 text-amber-900 px-2 py-0.5 rounded">Maintenance</span>
            </div>
          </div>
        </div>
      )}

      {activeQuickTab === 'services' && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                  On-Demand Services
                </span>
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              </div>
              <h3 className="font-black text-base text-gray-900 tracking-tight mt-0.5">
                Verified In-Society Helpdesk
              </h3>
            </div>
            <button
              onClick={() => setActiveQuickTab('bills')}
              className="text-xs font-black text-[#00AEEF] hover:underline cursor-pointer"
            >
              Go to Bills →
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { title: 'Plumbing & Taps', subtitle: 'Society Electrician/Plumber', time: '15 mins', icon: '🔧' },
              { title: 'Deep Cleaning', subtitle: 'Flat & Sofa Sanitization', time: 'Today', icon: '✨' },
              { title: 'Water Tanker Order', subtitle: '20L Bisleri Cans', time: '20 mins', icon: '💧' },
              { title: 'Carpenter & Repairs', subtitle: 'Door Lock & Hinge Fix', time: '1 hour', icon: '🪚' },
            ].map((svc, i) => (
              <div key={i} className="p-3 bg-white rounded-2xl border border-gray-100 shadow-2xs space-y-1">
                <span className="text-xl">{svc.icon}</span>
                <h5 className="font-black text-xs text-gray-900 mt-1">{svc.title}</h5>
                <p className="text-[10px] text-gray-500">{svc.subtitle}</p>
                <span className="text-[8px] font-black text-[#059669] bg-[#2FED9A]/20 px-1.5 py-0.5 rounded inline-block">
                  Available in {svc.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      </div>

      {/* ======================================================== */}
      {/* 3. FLOATING ACTION BUTTON (Coral FAB '+')                 */}
      {/* ======================================================== */}
      <div className="absolute right-4 bottom-20 z-40">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowFabMenu(!showFabMenu)}
          className="w-14 h-14 rounded-full bg-[#FF4E4E] text-white flex items-center justify-center shadow-xl shadow-[#FF4E4E]/30 active:scale-95 transition-all cursor-pointer"
        >
          <Plus size={26} strokeWidth={3} className={showFabMenu ? 'rotate-45 transition-transform' : 'transition-transform'} />
        </motion.button>
      </div>

      {/* FAB Quick Action Sheet */}
      <AnimatePresence>
        {showFabMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute right-4 bottom-36 z-40 bg-white rounded-3xl shadow-2xl border border-gray-100 p-3 w-52 space-y-1.5 text-xs font-black text-gray-900"
          >
            <button
              onClick={() => { setShowPreApproveModal(true); setShowFabMenu(false); }}
              className="w-full p-2.5 rounded-xl hover:bg-gray-50 flex items-center gap-2.5 text-left cursor-pointer"
            >
              <QrCode size={16} className="text-[#2FED9A]" />
              <span>1.1 Pre-Approve Guest</span>
            </button>
            <button
              onClick={() => { setIsIntercomActive(true); setShowFabMenu(false); }}
              className="w-full p-2.5 rounded-xl hover:bg-gray-50 flex items-center gap-2.5 text-left cursor-pointer"
            >
              <PhoneCall size={16} className="text-indigo-600" />
              <span>1.5 Digital Intercom</span>
            </button>
            <button
              onClick={() => {
                alert("Triggering 24x7 Emergency SOS Alarm to Gate Guards!");
                setShowFabMenu(false);
              }}
              className="w-full p-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 flex items-center gap-2.5 text-left cursor-pointer"
            >
              <AlertTriangle size={16} />
              <span>Emergency SOS</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 4. BOTTOM 5-TAB NAVIGATION BAR (NoBrokerHood Style)       */}
      {/* ======================================================== */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200/70 z-30 flex items-center justify-around px-2 text-xs select-none shadow-lg">
        <button
          onClick={() => setActiveBottomTab('myhood')}
          className="flex flex-col items-center gap-0.5 text-[#FF4E4E] font-black cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-[#FF4E4E]/10 flex items-center justify-center">
            <span className="text-sm font-black">♾️</span>
          </div>
          <span className="text-[10px]">My Hood</span>
        </button>

        <button
          onClick={() => { setActiveBottomTab('society'); setActiveQuickTab('society'); }}
          className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-gray-900 font-bold cursor-pointer"
        >
          <Users size={18} />
          <span className="text-[10px]">Society</span>
        </button>

        <button
          onClick={() => alert("Opening Society Marketplace: Buy & sell items with verified neighbors")}
          className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-gray-900 font-bold cursor-pointer"
        >
          <Store size={18} />
          <span className="text-[10px]">Market</span>
        </button>

        <button
          onClick={() => { setActiveBottomTab('services'); setActiveQuickTab('services'); }}
          className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-gray-900 font-bold cursor-pointer relative"
        >
          <Zap size={18} className="text-purple-600" />
          <span className="text-[10px]">Services</span>
          <span className="absolute -top-1 -right-2 text-[8px] font-black text-purple-700 bg-purple-100 px-1 rounded-sm">
            15m
          </span>
        </button>

        <button
          onClick={() => navigate('/')}
          className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-gray-900 font-bold cursor-pointer"
        >
          <Home size={18} />
          <span className="text-[10px]">Homes</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* 5. MODAL: 1.1 PRE-APPROVE GUEST FORM                     */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showPreApproveModal && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-[32px] bg-white p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto no-scrollbar"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#2FED9A] flex items-center justify-center text-gray-900">
                    <QrCode size={18} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="font-black text-base text-gray-900">Pre-Approve Guest</h3>
                    <p className="text-[10px] text-gray-500">6-Digit PIN, Dynamic QR & WhatsApp Pass</p>
                  </div>
                </div>
                <button onClick={() => setShowPreApproveModal(false)} className="p-1 text-gray-400 hover:text-gray-900 cursor-pointer">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-black text-gray-700 block mb-1">Visitor / Guest Name *</label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="font-black text-gray-700 block mb-1">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="+91 98000 00000"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="font-black text-gray-700 block mb-1">Visit Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Guest', 'Family', 'Delivery'] as const).map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setGuestType(t)}
                        className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                          guestType === t ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-black text-gray-700 block mb-1">Vehicle Plate (Optional)</label>
                  <input
                    type="text"
                    value={guestVehicle}
                    onChange={(e) => setGuestVehicle(e.target.value)}
                    placeholder="e.g. KA 03 MH 4421"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 outline-none font-medium uppercase font-mono"
                  />
                </div>
              </div>

              <button
                onClick={handleCreatePass}
                className="w-full py-3 bg-[#2FED9A] text-gray-900 font-black rounded-2xl shadow-lg active:scale-97 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles size={16} />
                <span>Generate 6-Digit PIN & QR</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 6. MODAL: 1.1 GUEST PASS QR & PIN DISPLAY                */}
      {/* ======================================================== */}
      <AnimatePresence>
        {selectedPass && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-[32px] bg-white p-6 shadow-2xl text-center space-y-4 relative"
            >
              <button
                onClick={() => setSelectedPass(null)}
                className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-900 cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-[#2FED9A] mx-auto flex items-center justify-center text-gray-900 shadow-md">
                <CheckCircle2 size={24} />
              </div>

              <div>
                <h3 className="font-black text-lg text-gray-900">{selectedPass.name}</h3>
                <p className="text-xs text-gray-500">Greenfield Heights · Flat ER-10-G003</p>
              </div>

              {/* Scannable QR Code */}
              <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 inline-block shadow-inner">
                <img src={selectedPass.qrCodeUrl} alt="Pass QR" className="w-36 h-36 mx-auto rounded-lg" />
              </div>

              {/* 6-Digit PIN Display */}
              <div className="bg-gray-900 text-white p-3.5 rounded-2xl">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Entry PIN Code</span>
                <span className="text-2xl font-mono font-black tracking-widest text-[#2FED9A]">{selectedPass.pin}</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(selectedPass.pin.replace(/\s/g, ''));
                    setCopiedPin(selectedPass.pin);
                    setTimeout(() => setCopiedPin(null), 2000);
                  }}
                  className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-xl text-xs font-black transition-colors cursor-pointer"
                >
                  {copiedPin === selectedPass.pin ? 'Copied!' : 'Copy PIN'}
                </button>
                <button
                  onClick={() => handleShareWhatsApp(selectedPass)}
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Share2 size={13} />
                  <span>WhatsApp</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 7. MODAL: 1.4 KID GATE EXIT REQUEST ALERT                */}
      {/* ======================================================== */}
      <AnimatePresence>
        {kidAlertModal && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-sm rounded-[32px] bg-white p-6 shadow-2xl space-y-4 text-center border-2 border-red-500"
            >
              <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center">
                <AlertOctagon size={28} />
              </div>

              <div>
                <span className="text-[10px] font-black uppercase text-red-700 bg-red-50 px-2 py-0.5 rounded">
                  Gate Exit Authorization Required
                </span>
                <h3 className="font-black text-lg text-gray-900 mt-2">{kidAlertModal.kid.name} at Gate 1</h3>
                <p className="text-xs text-gray-600 mt-1">{kidAlertModal.reason}</p>
              </div>

              <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 text-xs text-left space-y-1">
                <p><strong>Guard on Duty:</strong> Guard Shankar (Gate 1)</p>
                <p><strong>Rule:</strong> {kidAlertModal.kid.allowedWith}</p>
                <p><strong>Time:</strong> Just now (11:46 AM)</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    alert(`Exit DENIED for ${kidAlertModal.kid.name}. Guard Shankar instructed to escort child back to flat.`);
                    setKidAlertModal(null);
                  }}
                  className="flex-1 py-3 bg-red-600 text-white font-black text-xs rounded-xl shadow-md cursor-pointer hover:bg-red-700"
                >
                  Deny Exit
                </button>
                <button
                  onClick={() => {
                    alert(`Exit APPROVED for ${kidAlertModal.kid.name}. Gate 1 boom barrier opening.`);
                    setKidAlertModal(null);
                  }}
                  className="flex-1 py-3 bg-[#2FED9A] text-gray-900 font-black text-xs rounded-xl shadow-md cursor-pointer hover:bg-[#25d487]"
                >
                  Approve Exit
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 8. MODAL: 1.5 DIGITAL INTERCOM LIVE CALL POPUP           */}
      {/* ======================================================== */}
      <AnimatePresence>
        {isIntercomActive && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-xl text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="w-full max-w-sm rounded-[36px] bg-slate-900 p-6 flex flex-col items-center justify-between min-h-[440px] border border-white/10 shadow-2xl relative"
            >
              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2FED9A]/20 text-[#2FED9A] text-[10px] font-black uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2FED9A] animate-ping" />
                  Digital Intercom HD Video
                </div>
                <h3 className="text-xl font-black text-white mt-2">{intercomGuard}</h3>
                <p className="text-xs text-gray-400">Greenfield Heights · Gate Terminal</p>
              </div>

              {/* Guard Camera Simulated View */}
              <div className="w-full h-40 rounded-2xl bg-slate-800 border border-slate-700 relative overflow-hidden flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=400&auto=format&fit=crop"
                  alt="Gate Cam"
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute top-2 left-2 bg-black/60 px-2 py-0.5 rounded text-[9px] font-mono font-bold text-emerald-400">
                  LIVE · CAM-01 BOOM BARRIER
                </div>
              </div>

              <button
                onClick={() => {
                  setBarrierOpened(true);
                  setTimeout(() => { alert("Gate 1 Boom Barrier opened remotely!"); setIsIntercomActive(false); }, 1500);
                }}
                disabled={barrierOpened}
                className="w-full py-3 bg-[#2FED9A] text-gray-900 font-black text-xs rounded-2xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Unlock size={16} />
                <span>{barrierOpened ? 'Opening Barrier...' : 'Open Boom Barrier Remotely'}</span>
              </button>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isMuted ? 'bg-red-500 text-white' : 'bg-slate-800 text-gray-300'}`}
                >
                  {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
                </button>
                <button
                  onClick={() => setIsIntercomActive(false)}
                  className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-xl active:scale-95 transition-transform cursor-pointer"
                >
                  <Phone size={24} className="rotate-135" />
                </button>
                <button
                  onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isSpeakerOn ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-gray-300'}`}
                >
                  {isSpeakerOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 9. MODAL: RECEIPT (Module 2)                             */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showReceiptModal && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-[32px] bg-white p-6 shadow-2xl space-y-4 text-center relative"
            >
              <button onClick={() => setShowReceiptModal(false)} className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-900 cursor-pointer">
                <X size={20} />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
                <CheckCircle2 size={24} />
              </div>

              <div>
                <h3 className="font-black text-lg text-gray-900">Payment Successful!</h3>
                <p className="text-xs text-gray-500">Receipt #RCP-2026-06-8812</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-left space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">Unit:</span>
                  <strong className="text-gray-900">Flat ER-10-G003</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Bill:</span>
                  <strong className="text-gray-900">Maintenance Due</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Amount Paid:</span>
                  <strong className="text-emerald-700 font-mono text-sm">₹3,072.00</strong>
                </div>
              </div>

              <button
                onClick={() => { alert("Downloading Tax Invoice PDF..."); setShowReceiptModal(false); }}
                className="w-full py-3 bg-[#2FED9A] text-gray-900 font-black rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Download size={14} />
                <span>Download GST Tax Invoice</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
