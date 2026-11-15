// AmenitiesScreen.tsx — Module 4: Facility & Amenity Booking (2026 High-Fidelity UI/UX)
// 4.1 Amenity Catalog, 4.2 Time Slot & Guest Selector, 4.3 Deposit & Cancellation, 4.4 My Active Passes
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Waves,
  Building,
  Dumbbell,
  Trophy,
  PartyPopper,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  Plus,
  Minus,
  QrCode,
  Share2,
  AlertCircle,
  X,
  Sparkles,
  Info,
  Check
} from 'lucide-react';
import { HoodStatusBar } from '../design-system/HoodStatusBar';
import { HoodHeader } from '../design-system/HoodHeader';
import { HoodBottomNav } from '../design-system/HoodBottomNav';
import { triggerHaptic } from '../design-system/HoodTokens';

interface Amenity {
  id: string;
  name: string;
  category: string;
  desc: string;
  icon: any;
  color: string;
  bg: string;
  image: string;
  slots: string;
  deposit: string;
  depositNum: number;
  ratePerHour: number;
  maxGuests: number;
  available: boolean;
  rating: number;
  rules: string[];
}

const AMENITIES: Amenity[] = [
  {
    id: 'pool',
    name: 'Infinity Lap Pool',
    category: 'Aquatics',
    desc: 'Olympic-size heated pool with separate toddler splash area and poolside loungers',
    icon: Waves,
    color: '#0284C7',
    bg: '#E0F2FE',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=600&h=320&q=80',
    slots: '6:00 AM – 9:00 PM',
    deposit: '₹0',
    depositNum: 0,
    ratePerHour: 0,
    maxGuests: 4,
    available: true,
    rating: 4.9,
    rules: ['Swimwear mandatory', 'Shower before entry', 'Children <12 require adult guardian']
  },
  {
    id: 'clubhouse',
    name: 'The Crown Clubhouse',
    category: 'Leisure',
    desc: 'Resident private lounge, billiard tables, high-speed WiFi, and indoor games room',
    icon: Building,
    color: '#7A5AF8',
    bg: '#F5F3FF',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&h=320&q=80',
    slots: '9:00 AM – 11:00 PM',
    deposit: '₹2,000',
    depositNum: 2000,
    ratePerHour: 350,
    maxGuests: 25,
    available: true,
    rating: 4.8,
    rules: ['Resident ID required', 'No outside footwear in billiards bay', 'Quiet hours after 10:30 PM']
  },
  {
    id: 'gym',
    name: 'Pro-Fitness Gymnasium',
    category: 'Fitness',
    desc: 'Crossfit rigs, LifeFitness treadmills, free weights & certified trainer floor',
    icon: Dumbbell,
    color: '#00C058',
    bg: '#E8F8EE',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&h=320&q=80',
    slots: '5:00 AM – 10:00 PM',
    deposit: '₹0',
    depositNum: 0,
    ratePerHour: 0,
    maxGuests: 2,
    available: true,
    rating: 4.9,
    rules: ['Clean gym shoes required', 'Sanitize equipment after use', 'Towel mandatory']
  },
  {
    id: 'tennis',
    name: 'Synthetic Turf Tennis Court',
    category: 'Sports',
    desc: 'Dual floodlit professional courts with ball machine and spectator seating',
    icon: Trophy,
    color: '#059669',
    bg: '#D1FAE5',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=600&h=320&q=80',
    slots: '6:00 AM – 8:00 PM',
    deposit: '₹500',
    depositNum: 500,
    ratePerHour: 150,
    maxGuests: 4,
    available: false,
    rating: 4.7,
    rules: ['Non-marking shoes only', 'Max 1 hour slot per flat per day', 'Court lights off at 8:00 PM']
  },
  {
    id: 'party',
    name: 'Grand Banquet & Celebration Hall',
    category: 'Events',
    desc: 'Seating for up to 150 guests with stage, audio system, and attached catering pantry',
    icon: PartyPopper,
    color: '#EA580C',
    bg: '#FFEDD5',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&h=320&q=80',
    slots: 'Morning (9am-3pm) / Evening (5pm-11pm)',
    deposit: '₹5,000',
    depositNum: 5000,
    ratePerHour: 1200,
    maxGuests: 150,
    available: true,
    rating: 4.9,
    rules: ['Music allowed till 10:00 PM', 'Catering waste disposal in designated bins', 'Security deposit 100% refundable upon inspection']
  },
];

interface BookingItem {
  id: string;
  amenityId: string;
  amenityName: string;
  date: string;
  slot: string;
  guests: number;
  deposit: string;
  status: 'CONFIRMED' | 'ACTIVE';
  passCode: string;
}

export const AmenitiesScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'catalog' | 'my_bookings'>('catalog');
  const [selectedAmenity, setSelectedAmenity] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('Today, 15 Nov');
  const [selectedSlot, setSelectedSlot] = useState('06:00 PM – 07:00 PM');
  const [guestCount, setGuestCount] = useState(2);
  const [isBooked, setIsBooked] = useState(false);
  const [showQrModal, setShowQrModal] = useState<BookingItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Active bookings state
  const [myBookings, setMyBookings] = useState<BookingItem[]>([
    {
      id: 'BKG-2026-AMN-94',
      amenityId: 'pool',
      amenityName: 'Infinity Lap Pool',
      date: 'Today, 15 Nov',
      slot: '07:00 PM – 08:00 PM',
      guests: 2,
      deposit: '₹0',
      status: 'CONFIRMED',
      passCode: 'PL-7842'
    }
  ]);

  const DATES = [
    { label: 'Today', sub: '15 Nov', full: 'Today, 15 Nov' },
    { label: 'Tomorrow', sub: '16 Nov', full: 'Tomorrow, 16 Nov' },
    { label: 'Sun', sub: '17 Nov', full: 'Sunday, 17 Nov' },
    { label: 'Mon', sub: '18 Nov', full: 'Monday, 18 Nov' },
  ];

  const SLOTS = [
    { time: '06:00 AM – 07:00 AM', status: 'available', spots: '4 spots left' },
    { time: '07:00 AM – 08:00 AM', status: 'limited', spots: '1 spot left' },
    { time: '05:00 PM – 06:00 PM', status: 'available', spots: '3 spots left' },
    { time: '06:00 PM – 07:00 PM', status: 'popular', spots: 'Filling Fast' },
    { time: '07:00 PM – 08:00 PM', status: 'available', spots: '2 spots left' },
    { time: '08:00 PM – 09:00 PM', status: 'available', spots: '5 spots left' },
  ];

  const currentAmenity = AMENITIES.find(a => a.id === selectedAmenity);

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleConfirmBooking = () => {
    if (!currentAmenity) return;
    triggerHaptic('success');
    const newBooking: BookingItem = {
      id: `BKG-2026-AMN-${Math.floor(10 + Math.random() * 90)}`,
      amenityId: currentAmenity.id,
      amenityName: currentAmenity.name,
      date: selectedDate,
      slot: selectedSlot,
      guests: guestCount,
      deposit: currentAmenity.deposit,
      status: 'CONFIRMED',
      passCode: `${currentAmenity.id.slice(0, 2).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`
    };
    setMyBookings([newBooking, ...myBookings]);
    setIsBooked(true);
    showToast('Reservation confirmed! Digital QR pass generated.');
  };

  const handleCancelBooking = (bookingId: string) => {
    setMyBookings(prev => prev.filter(b => b.id !== bookingId));
    showToast('Booking cancelled. Any security deposit will be refunded in 2 hours.');
  };

  return (
    <div className="flex flex-col h-full bg-[#F4FAF8] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      <HoodHeader
        title={selectedAmenity ? (currentAmenity?.name ?? 'Book Amenity') : 'Amenities & Facilities'}
        subtitle={selectedAmenity ? 'Select Date, Time Slot & Guests' : 'Reserve Clubhouse, Pool & Sports Arenas'}
        backRoute={selectedAmenity ? undefined : '/hunthood'}
        onBack={selectedAmenity ? () => { setSelectedAmenity(null); setIsBooked(false); } : undefined}
      />

      {/* Main Screen Top Segment Toggle (When browsing catalog) */}
      {!selectedAmenity && (
        <div className="px-4 pt-3 pb-2 shrink-0 bg-white border-b border-emerald-100/60 shadow-2xs">
          <div className="grid grid-cols-2 p-1 bg-emerald-50/60 rounded-xl border border-emerald-100">
            <button
              onClick={() => setActiveTab('catalog')}
              className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'catalog'
                  ? 'bg-white text-emerald-950 shadow-xs'
                  : 'text-slate-600 hover:text-emerald-950'
              }`}
            >
              <Building size={14} className={activeTab === 'catalog' ? 'text-[#00C058]' : 'text-slate-400'} />
              <span>Book Facilities</span>
            </button>
            <button
              onClick={() => setActiveTab('my_bookings')}
              className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 relative ${
                activeTab === 'my_bookings'
                  ? 'bg-white text-emerald-950 shadow-xs'
                  : 'text-slate-600 hover:text-emerald-950'
              }`}
            >
              <QrCode size={14} className={activeTab === 'my_bookings' ? 'text-[#00C058]' : 'text-slate-400'} />
              <span>My Passes ({myBookings.length})</span>
              {myBookings.length > 0 && (
                <span className="w-2 h-2 rounded-full bg-[#00C058] absolute top-2 right-3 ring-2 ring-white" />
              )}
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4 pb-28" style={{ scrollbarWidth: 'none' }}>
        
        {/* ============================================================ */}
        {/* VIEW 1: DETAIL BOOKING FLOW FOR A SELECTED AMENITY           */}
        {/* ============================================================ */}
        {selectedAmenity && currentAmenity ? (
          isBooked ? (
            /* Digital Entry Pass / Confirmation State */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl border border-emerald-200/80 p-5 text-center space-y-4 shadow-sm"
            >
              <div className="w-14 h-14 bg-emerald-100/70 text-[#00C058] rounded-2xl mx-auto flex items-center justify-center ring-4 ring-emerald-50">
                <CheckCircle2 size={32} />
              </div>

              <div>
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                  Confirmed Entry Pass
                </span>
                <h3 className="text-base font-black text-slate-900 mt-2">Reservation Confirmed!</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {currentAmenity.name} · {guestCount} Attendee{guestCount > 1 ? 's' : ''}
                </p>
              </div>

              {/* Digital Pass Ticket Stub */}
              <div className="bg-slate-50 rounded-2xl p-4 text-left space-y-2 border border-slate-200/60 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-bl-full pointer-events-none" />
                
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
                  <span className="text-[11px] font-bold text-slate-500">Pass Code</span>
                  <span className="text-sm font-black font-mono text-emerald-800 tracking-wider">
                    {myBookings[0]?.passCode || 'PL-7842'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Date:</span>
                  <span className="font-bold text-slate-800">{selectedDate}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Time Slot:</span>
                  <span className="font-bold text-slate-800">{selectedSlot}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Deposit Paid:</span>
                  <span className="font-bold text-emerald-700">{currentAmenity.deposit} (Refundable)</span>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-500 font-medium">Pass ID:</span>
                  <span className="font-mono text-[11px] text-slate-600">{myBookings[0]?.id || 'BKG-2026-AMN-94'}</span>
                </div>
              </div>

              {/* QR Code Action Preview */}
              <div className="p-3 bg-white border border-slate-100 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                    <QrCode size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-900">Facility Gate Scanner</p>
                    <p className="text-[10px] text-slate-400">Show to guard or swipe at entry gate</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowQrModal(myBookings[0])}
                  className="px-3 py-1.5 bg-emerald-50 text-[#00C058] rounded-lg text-xs font-bold hover:bg-emerald-100 cursor-pointer"
                >
                  View QR
                </button>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => showToast('Pass link copied to clipboard!')}
                  className="h-10 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-slate-50 cursor-pointer"
                >
                  <Share2 size={13} />
                  <span>Share Pass</span>
                </button>
                <button
                  onClick={() => { setSelectedAmenity(null); setIsBooked(false); setActiveTab('my_bookings'); }}
                  className="h-10 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-black cursor-pointer shadow-xs"
                >
                  <span>My Passes</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </motion.div>
          ) : (
            /* Booking Form Details */
            <div className="space-y-4">
              {/* Amenity Hero Banner */}
              <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs">
                <div className="relative h-40 w-full overflow-hidden">
                  <img
                    src={currentAmenity.image}
                    alt={currentAmenity.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div>
                      <span className="text-[9px] font-black uppercase tracking-wider bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-full">
                        {currentAmenity.category}
                      </span>
                      <h3 className="text-base font-black text-white mt-1 drop-shadow-xs">{currentAmenity.name}</h3>
                      <p className="text-[11px] text-slate-200 drop-shadow-xs">{currentAmenity.slots}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-300 font-medium block">Deposit</span>
                      <span className="text-sm font-black text-emerald-300 font-mono">{currentAmenity.deposit}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50/60 border-t border-slate-100">
                  <p className="text-xs text-slate-600 leading-relaxed">{currentAmenity.desc}</p>
                </div>
              </div>

              {/* Date Selector */}
              <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-xs space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black text-slate-900">1. Select Reservation Date</label>
                  <span className="text-[10px] text-slate-400 font-bold">Advance booking 7 days</span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {DATES.map((d) => {
                    const isSelected = selectedDate === d.full;
                    return (
                      <button
                        key={d.full}
                        onClick={() => setSelectedDate(d.full)}
                        className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#00C058] bg-emerald-50/70 text-emerald-950 shadow-xs ring-1 ring-[#00C058]'
                            : 'border-slate-100 bg-slate-50/60 text-slate-700 hover:border-slate-200'
                        }`}
                      >
                        <span className="text-[10px] font-medium block text-slate-500">{d.label}</span>
                        <span className="text-xs font-black block mt-0.5">{d.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Slot Selector */}
              <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black text-slate-900">2. Choose 1-Hour Time Slot</label>
                  <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                    Free for residents
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {SLOTS.map((sl) => {
                    const isSelected = selectedSlot === sl.time;
                    return (
                      <button
                        key={sl.time}
                        onClick={() => {
                          triggerHaptic('selection');
                          setSelectedSlot(sl.time);
                        }}
                        className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#00C058] bg-emerald-50/70 text-emerald-950 font-black shadow-2xs'
                            : 'border-slate-100 bg-slate-50/40 text-slate-700 hover:border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Clock size={14} className={isSelected ? 'text-[#00C058]' : 'text-slate-400'} />
                          <span>{sl.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            sl.status === 'limited' ? 'bg-amber-100 text-amber-800' :
                            sl.status === 'popular' ? 'bg-rose-100 text-rose-700' :
                            'bg-slate-100 text-slate-600'
                          }`}>
                            {sl.spots}
                          </span>
                          {isSelected && <CheckCircle2 size={15} className="text-[#00C058]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest Count Stepper */}
              <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-xs flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-900">3. Total Attendees</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Resident + visiting guests (Max {currentAmenity.maxGuests})</p>
                </div>

                <div className="flex items-center gap-2.5 bg-slate-50 p-1.5 rounded-xl border border-slate-100">
                  <button
                    onClick={() => {
                      triggerHaptic('light');
                      setGuestCount(Math.max(1, guestCount - 1));
                    }}
                    className="w-8 h-8 rounded-lg bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-slate-700 font-bold active:scale-95 cursor-pointer"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="font-mono font-black text-sm text-slate-900 w-7 text-center">{guestCount}</span>
                  <button
                    onClick={() => {
                      triggerHaptic('light');
                      setGuestCount(Math.min(currentAmenity.maxGuests, guestCount + 1));
                    }}
                    className="w-8 h-8 rounded-lg bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-slate-700 font-bold active:scale-95 cursor-pointer"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>

              {/* House Rules Brief */}
              <div className="bg-emerald-50/60 rounded-2xl border border-emerald-100 p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-emerald-900 text-xs font-bold">
                  <Info size={14} className="text-[#00C058]" />
                  <span>Amenity Guidelines</span>
                </div>
                <ul className="text-[11px] text-slate-600 space-y-1 list-disc list-inside">
                  {currentAmenity.rules.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>

              {/* Confirm Reservation CTA */}
              <button
                onClick={handleConfirmBooking}
                className="w-full h-12 bg-gradient-to-r from-[#00C058] to-[#009643] hover:from-[#00B050] hover:to-[#00883C] text-white font-black text-xs rounded-2xl shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar size={16} />
                <span>Confirm Booking · Deposit: {currentAmenity.deposit}</span>
              </button>
            </div>
          )
        ) : (
          /* ============================================================ */
          /* VIEW 2: MASTER CATALOG OR MY BOOKINGS TABS                   */
          /* ============================================================ */
          activeTab === 'catalog' ? (
            <div className="space-y-4">
              {/* Quick Status Notice */}
              <div className="bg-white rounded-2xl border border-emerald-100/70 p-3.5 flex items-center justify-between shadow-2xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#00C058] flex items-center justify-center">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">Prestige Club Facilities</h4>
                    <p className="text-[10px] text-slate-500">Free access for all registered flat members</p>
                  </div>
                </div>
                <span className="text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                  5 Active
                </span>
              </div>

              {/* Amenity Cards Catalog */}
              <div className="space-y-3">
                {AMENITIES.map((amenity) => (
                  <div
                    key={amenity.id}
                    onClick={() => amenity.available && setSelectedAmenity(amenity.id)}
                    className={`bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs transition-all ${
                      amenity.available
                        ? 'hover:border-emerald-200 cursor-pointer active:scale-[0.99]'
                        : 'opacity-65 cursor-not-allowed'
                    }`}
                  >
                    {/* Visual Card Image */}
                    <div className="relative h-28 w-full overflow-hidden">
                      <img
                        src={amenity.image}
                        alt={amenity.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                      
                      <div className="absolute top-2.5 right-2.5">
                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full backdrop-blur-md shadow-xs ${
                          amenity.available ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-200'
                        }`}>
                          {amenity.available ? 'Available' : 'Maintenance'}
                        </span>
                      </div>

                      <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-white">
                        <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-md">
                          {amenity.category}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] font-mono font-bold">
                          <span>Deposit: {amenity.deposit}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Content & CTA */}
                    <div className="p-3.5 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <h4 className="text-sm font-black text-slate-900">{amenity.name}</h4>
                        <p className="text-[11px] text-slate-500 line-clamp-1">{amenity.desc}</p>
                        <div className="flex items-center gap-2 pt-1 text-[10px] text-slate-400 font-medium">
                          <span className="flex items-center gap-1">
                            <Clock size={11} className="text-slate-400" />
                            {amenity.slots}
                          </span>
                          <span>•</span>
                          <span>Max {amenity.maxGuests} Guests</span>
                        </div>
                      </div>

                      {amenity.available && (
                        <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#00C058] flex items-center justify-center shrink-0 ml-2">
                          <ChevronRight size={18} />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* ============================================================ */
            /* VIEW 3: MY RESERVATIONS & ACTIVE DIGITAL PASSES             */
            /* ============================================================ */
            <div className="space-y-3">
              <div className="flex items-center justify-between px-0.5">
                <h4 className="text-xs font-black text-slate-900">Active Bookings ({myBookings.length})</h4>
                <span className="text-[10px] text-emerald-700 font-bold">Swipe QR at gate</span>
              </div>

              {myBookings.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-100 p-8 text-center space-y-3 shadow-xs">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h5 className="text-xs font-black text-slate-800">No Active Reservations</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5">Reserve clubhouse, swimming pool or gym slots easily</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('catalog')}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 cursor-pointer"
                  >
                    Browse Amenities
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {myBookings.map((b) => (
                    <div key={b.id} className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] font-black uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                              ✓ {b.status}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">{b.id}</span>
                          </div>
                          <h4 className="text-sm font-black text-slate-900 mt-1">{b.amenityName}</h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {b.date} · <strong>{b.slot}</strong>
                          </p>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] text-slate-400">Pass Code</span>
                          <div className="font-mono font-black text-sm text-[#00C058]">{b.passCode}</div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] text-slate-500">
                          Attendees: <strong className="text-slate-800">{b.guests} Persons</strong>
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="px-2.5 py-1.5 text-[11px] font-bold text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => setShowQrModal(b)}
                            className="px-3 py-1.5 bg-slate-900 text-white text-[11px] font-bold rounded-lg flex items-center gap-1 hover:bg-black cursor-pointer"
                          >
                            <QrCode size={12} />
                            <span>Scan Pass</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        )}
      </main>

      {/* ============================================================ */}
      {/* QR CODE MODAL DRAWER                                         */}
      {/* ============================================================ */}
      <AnimatePresence>
        {showQrModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQrModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 text-center space-y-4 max-w-xs w-full relative z-10 shadow-2xl border border-slate-100"
            >
              <button
                onClick={() => setShowQrModal(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>

              <div>
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                  Gate Scanner Pass
                </span>
                <h4 className="text-base font-black text-slate-900 mt-2">{showQrModal.amenityName}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{showQrModal.slot}</p>
              </div>

              {/* Simulated QR Pattern */}
              <div className="w-48 h-48 mx-auto bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center p-4">
                <QrCode size={120} className="text-slate-900" />
                <span className="text-[11px] font-mono font-black text-slate-700 mt-2 tracking-widest">
                  {showQrModal.passCode}
                </span>
              </div>

              <div className="text-[11px] text-slate-500">
                Hold your device 10 cm from the turnstile or guard tablet
              </div>

              <button
                onClick={() => {
                  showToast('Pass image downloaded to gallery!');
                  setShowQrModal(null);
                }}
                className="w-full h-10 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-black cursor-pointer"
              >
                Save to Device
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-24 left-4 right-4 z-50 bg-slate-900 text-white text-xs font-bold py-3 px-4 rounded-2xl shadow-xl flex items-center justify-between border border-slate-700"
          >
            <span>{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white ml-2">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <HoodBottomNav />
    </div>
  );
};
