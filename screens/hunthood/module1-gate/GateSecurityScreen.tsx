// GateSecurityScreen.tsx — Module 1: Gate & Security (2026 High-Fidelity UI/UX)
// 6 Core Tools (Zero Horizontal Scroll):
// 1.1 Pre-Approve Visitors, 1.2 Delivery & Cab Pass, 1.3 Daily Help & Staff,
// 1.4 Kid Gate Pass, 1.5 Digital Intercom, 1.6 Overstay Alerts
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UserCheck,
  Truck,
  Users,
  Baby,
  PhoneCall,
  Clock,
  Plus,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Phone,
  Video,
  ArrowRight,
  Sparkles,
  Calendar,
  Lock,
  Unlock,
  Check,
  X,
  Search,
  Star,
  Share2,
  ShoppingBag,
  Zap,
  Car,
  Package,
  Layers
} from 'lucide-react';
import { HoodStatusBar } from '../design-system/HoodStatusBar';
import { HoodHeader } from '../design-system/HoodHeader';
import { HoodBottomNav } from '../design-system/HoodBottomNav';
import { triggerHaptic } from '../design-system/HoodTokens';

// ─── 6 Core Tools Configuration (2x3 Card Grid - Zero Horizontal Scroll) ────
const TOOLS = [
  {
    id: 'preapprove',
    num: '1.1',
    title: 'Pre-Approve',
    subtitle: 'PIN & WhatsApp QR',
    icon: UserCheck,
    color: '#7A5AF8',
    bg: '#F5F3FF',
    badge: '2 Live',
  },
  {
    id: 'delivery',
    num: '1.2',
    title: 'Delivery Pass',
    subtitle: 'Swiggy, Zomato, Uber',
    icon: Truck,
    color: '#175CD3',
    bg: '#EFF8FF',
    badge: '1 at Gate',
  },
  {
    id: 'staff',
    num: '1.3',
    title: 'Daily Help',
    subtitle: 'Maid & driver punch',
    icon: Users,
    color: '#067647',
    bg: '#ECFDF3',
    badge: '2 In',
  },
  {
    id: 'kids',
    num: '1.4',
    title: 'Kid Gate Pass',
    subtitle: 'School exit lock',
    icon: Baby,
    color: '#B54708',
    bg: '#FFFAEB',
    badge: 'Protected',
  },
  {
    id: 'intercom',
    num: '1.5',
    title: 'Digital Intercom',
    subtitle: 'Direct guard video call',
    icon: PhoneCall,
    color: '#0E9384',
    bg: '#F0FDF9',
    badge: 'Guard Live',
  },
  {
    id: 'overstay',
    num: '1.6',
    title: 'Overstay Watch',
    subtitle: 'Cab & unknown alert',
    icon: Clock,
    color: '#E4002B',
    bg: '#FFF1F3',
    badge: '3 Alerts',
  },
];

interface ToolProps {
  showToast: (msg: string) => void;
}

// ──────────────────────────────────────────────────────────────────────────────
// 1.1 Pre-Approve Visitors
// ──────────────────────────────────────────────────────────────────────────────
const PreApproveView: React.FC<ToolProps> = ({ showToast }) => {
  const [visitorName, setVisitorName] = useState('');
  const [phone, setPhone] = useState('');
  const [visitorType, setVisitorType] = useState('Guest');
  const [generatedPass, setGeneratedPass] = useState(false);
  const [activePin, setActivePin] = useState('839201');

  const TYPES = ['Guest', 'Family', 'Delivery', 'Cab', 'Repair'];

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName) return;
    const randomPin = Math.floor(100000 + Math.random() * 900000).toString();
    setActivePin(randomPin);
    setGeneratedPass(true);
    showToast(`Pass created for ${visitorName}! PIN: ${randomPin}`);
  };

  return (
    <div className="space-y-4">
      {/* Active Passes Hero Card */}
      <div className="bg-gradient-to-br from-[#7A5AF8] to-[#5B34D6] rounded-[22px] p-4 text-white shadow-lg shadow-purple-500/15 relative overflow-hidden">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-purple-200">
              Active Visitor Pass
            </span>
            <h4 className="text-lg font-black text-white leading-tight mt-0.5">
              Rahul Sharma
            </h4>
            <p className="text-xs text-purple-200 mt-0.5">Valid today until 9:00 PM · Guest</p>
          </div>
          <div className="w-14 h-14 bg-white p-1 rounded-xl shadow-md flex items-center justify-center">
            <QrCode size={46} className="text-gray-900" />
          </div>
        </div>

        <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-md flex items-center justify-between">
          <div>
            <div className="text-[9.5px] uppercase font-bold text-purple-200">6-Digit Gate PIN</div>
            <div className="text-xl font-black font-mono tracking-widest text-white mt-0.5">
              482 · 916
            </div>
          </div>
          <button
            onClick={() => showToast("Pass sent to Rahul via WhatsApp!")}
            className="h-8 px-3 bg-white text-[#7A5AF8] rounded-lg font-black text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
          >
            <Share2 size={13} />
            <span>WhatsApp Pass</span>
          </button>
        </div>
      </div>

      {/* Generate New Visitor Pass Form */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs space-y-3.5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-purple-50 text-[#7A5AF8] flex items-center justify-center font-bold">
              <Plus size={16} />
            </div>
            <h4 className="text-xs font-black text-gray-900">Issue Instant Gate Pass</h4>
          </div>
          <span className="text-[10px] text-gray-400 font-bold">Auto-SMS PIN</span>
        </div>

        <form onSubmit={handleGenerate} className="space-y-3">
          <div>
            <label className="text-[11px] font-bold text-gray-700 block mb-1">
              Visitor Full Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Priya Mehta"
              value={visitorName}
              onChange={e => setVisitorName(e.target.value)}
              className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#7A5AF8] focus:bg-white transition-all"
              required
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-gray-700 block mb-1">
              Mobile Number (For WhatsApp Pass)
            </label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#7A5AF8] focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-gray-700 block mb-1.5">
              Visitor Category
            </label>
            <div className="grid grid-cols-5 gap-1.5">
              {TYPES.map(t => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setVisitorType(t)}
                  className={`py-1.5 rounded-lg text-[10.5px] font-bold text-center transition-all cursor-pointer ${
                    visitorType === t
                      ? 'bg-[#7A5AF8] text-white shadow-xs'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-100'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-11 bg-[#7A5AF8] hover:bg-[#6844E3] text-white font-black text-xs rounded-xl shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 mt-2 cursor-pointer"
          >
            <ShieldCheck size={16} />
            <span>Generate 6-Digit Gate PIN</span>
          </button>
        </form>

        {generatedPass && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between mt-2"
          >
            <div>
              <div className="text-[10px] text-emerald-800 font-bold uppercase">Entry Code for {visitorName}</div>
              <div className="text-lg font-black font-mono text-emerald-900">{activePin}</div>
            </div>
            <span className="text-xs text-emerald-700 font-bold">✓ Gate Sync Done</span>
          </motion.div>
        )}
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// 1.2 Delivery & Cab Pass
// ──────────────────────────────────────────────────────────────────────────────
const DeliveryPassView: React.FC<ToolProps> = ({ showToast }) => {
  const [autoApprove, setAutoApprove] = useState<Record<string, boolean>>({
    zomato: true,
    swiggy: true,
    blinkit: true,
    zepto: true,
    uber: true,
    ola: false,
  });

  const PARTNERS = [
    { id: 'zomato', name: 'Zomato', category: 'Food Delivery', icon: Truck, color: '#E23744', bg: '#FEE2E2' },
    { id: 'swiggy', name: 'Swiggy', category: 'Food & Instamart', icon: ShoppingBag, color: '#FC8019', bg: '#FFEDD5' },
    { id: 'blinkit', name: 'Blinkit', category: '10-Min Groceries', icon: Zap, color: '#EAB308', bg: '#FEF9C3' },
    { id: 'zepto', name: 'Zepto', category: 'Quick Commerce', icon: Package, color: '#8B5CF6', bg: '#F5F3FF' },
    { id: 'uber', name: 'Uber Cab', category: 'Ride Hailing', icon: Car, color: '#1E293B', bg: '#F1F5F9' },
    { id: 'ola', name: 'Ola Cabs', category: 'Auto & Cabs', icon: Car, color: '#0284C7', bg: '#E0F2FE' },
  ];

  const toggle = (id: string) => {
    setAutoApprove(prev => {
      const next = !prev[id];
      showToast(`${id.toUpperCase()} auto-approval ${next ? 'enabled' : 'disabled'}`);
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="space-y-4">
      {/* Pending Entry Card */}
      <div className="bg-white rounded-2xl border-2 border-amber-300 p-4 shadow-sm space-y-3 relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 font-black flex items-center justify-center">
              <Package size={20} />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded">
                At Gate 1
              </span>
              <h4 className="text-xs font-black text-gray-900 mt-0.5">Blinkit Delivery Executive</h4>
              <p className="text-[11px] text-gray-500 font-medium">Rider: Rajesh (Bag #48)</p>
            </div>
          </div>
          <span className="text-[10px] font-bold text-gray-400">1 min ago</span>
        </div>

        <div className="flex items-center gap-2 pt-1 border-t border-gray-100">
          <button
            onClick={() => showToast("Allowed Blinkit delivery entry! Gate barrier lifted.")}
            className="flex-1 h-8 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-xs active:scale-95 cursor-pointer flex items-center justify-center gap-1"
          >
            <Check size={14} strokeWidth={3} />
            <span>Allow Entry</span>
          </button>
          <button
            onClick={() => showToast("Leave with Gate 1 guard selected.")}
            className="h-8 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl active:scale-95 cursor-pointer"
          >
            Leave with Guard
          </button>
        </div>
      </div>

      {/* 1-Tap Partner Auto-Approval Settings */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs space-y-3">
        <div>
          <h4 className="text-xs font-black text-gray-900">Partner 1-Tap Auto Approval</h4>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Automatically authorize trusted delivery executives to avoid gate calls
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {PARTNERS.map(p => {
            const isApproved = autoApprove[p.id];
            return (
              <div
                key={p.id}
                onClick={() => toggle(p.id)}
                className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  isApproved
                    ? 'border-emerald-300 bg-emerald-50/50 shadow-2xs'
                    : 'border-gray-100 bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: p.bg, color: p.color }}
                  >
                    <p.icon size={14} strokeWidth={2.4} />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-black text-gray-900 leading-tight">{p.name}</h5>
                    <p className="text-[9px] text-gray-400 leading-tight">{isApproved ? 'Auto-Allow' : 'Ask Each'}</p>
                  </div>
                </div>

                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  isApproved ? 'bg-emerald-600 text-white' : 'border border-gray-300 bg-white'
                }`}>
                  {isApproved && <Check size={10} strokeWidth={3} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// 1.3 Daily Help & Domestic Staff
// ──────────────────────────────────────────────────────────────────────────────
const StaffView: React.FC<ToolProps> = ({ showToast }) => {
  const [staffList] = useState([
    { id: '1', name: 'Lakshmi Devi', role: 'Maid', rating: 4.8, status: 'INSIDE', inTime: '7:45 AM', verified: true, phone: '+91 98453 45678' },
    { id: '2', name: 'Ramesh Kumar', role: 'Car Cleaner', rating: 4.9, status: 'INSIDE', inTime: '6:30 AM', verified: true, phone: '+91 98453 11223' },
    { id: '3', name: 'Anita Rao', role: 'Cook', rating: 4.6, status: 'OUT', inTime: 'Yesterday', verified: true, phone: '+91 98453 99887' },
  ]);

  return (
    <div className="space-y-4">
      {/* Summary Banner */}
      <div className="bg-white rounded-2xl border border-gray-100 p-3.5 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            <Users size={20} />
          </div>
          <div>
            <h4 className="text-xs font-black text-gray-900">3 Staff Registered</h4>
            <p className="text-[11px] text-emerald-700 font-bold">2 Checked In Inside Society</p>
          </div>
        </div>
        <button
          onClick={() => showToast("Staff directory opened")}
          className="text-xs font-black text-[#7A5AF8] hover:underline cursor-pointer"
        >
          + Hire Help
        </button>
      </div>

      {/* Staff Cards */}
      <div className="space-y-2.5">
        {staffList.map(st => (
          <div
            key={st.id}
            className="bg-white rounded-2xl border border-gray-100 p-3.5 shadow-xs flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center font-black text-sm">
                {st.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h5 className="text-xs font-black text-gray-900">{st.name}</h5>
                  {st.verified && (
                    <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">
                      ✓ Verified
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-0.5">
                  <span>{st.role}</span>
                  <span>·</span>
                  <span className="text-amber-600 font-bold">★ {st.rating}</span>
                  <span>·</span>
                  <span>{st.inTime}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-[9.5px] font-black uppercase px-2 py-0.5 rounded-full ${
                st.status === 'INSIDE'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-gray-100 text-gray-500'
              }`}>
                {st.status}
              </span>
              <button
                onClick={() => showToast(`Calling ${st.name} (${st.phone})...`)}
                className="w-8 h-8 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 flex items-center justify-center cursor-pointer"
              >
                <Phone size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// 1.4 Kid Gate Pass
// ──────────────────────────────────────────────────────────────────────────────
const KidPassView: React.FC<ToolProps> = ({ showToast }) => {
  const [kids, setKids] = useState([
    { id: '1', name: 'Aarav (Age 9)', school: 'Delhi Public School', exitAllowed: false, bus: 'Bus #14' },
    { id: '2', name: 'Diya (Age 6)', school: 'EuroKids Nursery', exitAllowed: false, bus: 'Parent Escort' },
  ]);

  const toggleKid = (id: string) => {
    setKids(prev =>
      prev.map(k => {
        if (k.id === id) {
          const next = !k.exitAllowed;
          showToast(`${k.name} gate exit ${next ? 'authorized for school bus' : 'locked at gate'}`);
          return { ...k, exitAllowed: next };
        }
        return k;
      })
    );
  };

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-start gap-2.5">
        <Lock size={18} className="text-amber-700 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-black text-amber-950">Active Child Gate Authorization</h4>
          <p className="text-[11px] text-amber-800 mt-0.5 leading-relaxed">
            Security guards will deny gate exit to unattended children unless authorization is unlocked below.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {kids.map(kid => (
          <div key={kid.id} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h5 className="text-xs font-black text-gray-900">{kid.name}</h5>
                <p className="text-[11px] text-gray-500 mt-0.5">{kid.school} · {kid.bus}</p>
              </div>

              <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${
                kid.exitAllowed
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-800'
              }`}>
                {kid.exitAllowed ? 'Exit Allowed' : 'Locked at Gate'}
              </span>
            </div>

            <button
              onClick={() => toggleKid(kid.id)}
              className={`w-full h-9 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                kid.exitAllowed
                  ? 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                  : 'bg-[#067647] hover:bg-[#05603A] text-white shadow-xs'
              }`}
            >
              {kid.exitAllowed ? <Lock size={14} /> : <Unlock size={14} />}
              <span>{kid.exitAllowed ? 'Revoke Exit Authorization' : 'Authorize Exit for School Bus'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// 1.5 Digital Intercom
// ──────────────────────────────────────────────────────────────────────────────
const IntercomView: React.FC<ToolProps> = ({ showToast }) => {
  const [callingGuard, setCallingGuard] = useState<string | null>(null);

  const GUARDS = [
    { id: '1', name: 'Ramesh Singh', post: 'Main Gate 1', shift: 'Morning Shift', online: true },
    { id: '2', name: 'Sanjay Rawat', post: 'Tower B Lobby', shift: 'Day Shift', online: true },
    { id: '3', name: 'Abdul Kalam', post: 'Back Gate 2', shift: 'Night Shift', online: false },
  ];

  return (
    <div className="space-y-4">
      {callingGuard && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-900 text-white rounded-2xl p-5 text-center space-y-3"
        >
          <div className="w-12 h-12 bg-emerald-500 rounded-full mx-auto flex items-center justify-center animate-bounce">
            <PhoneCall size={24} className="text-white" />
          </div>
          <div>
            <h4 className="text-sm font-black text-white">Calling Gate Intercom...</h4>
            <p className="text-xs text-slate-300 mt-0.5">{callingGuard} · HD Voice Connected</p>
          </div>
          <button
            onClick={() => setCallingGuard(null)}
            className="px-6 h-9 bg-rose-600 text-white font-black text-xs rounded-xl shadow-md cursor-pointer hover:bg-rose-700"
          >
            End Intercom Call
          </button>
        </motion.div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-xs space-y-3">
        <div>
          <h4 className="text-xs font-black text-gray-900">Direct Guard Intercom</h4>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Zero landline wiring needed · Crystal clear direct app audio/video call
          </p>
        </div>

        <div className="space-y-2">
          {GUARDS.map(g => (
            <div
              key={g.id}
              className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <h5 className="text-xs font-black text-gray-900">{g.name}</h5>
                  <span className={`w-2 h-2 rounded-full ${g.online ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                </div>
                <p className="text-[10px] text-gray-500 mt-0.5">{g.post} · {g.shift}</p>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    setCallingGuard(`${g.name} (${g.post})`);
                    showToast(`Connected to ${g.name} at ${g.post}`);
                  }}
                  disabled={!g.online}
                  className="h-8 px-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-xs rounded-lg flex items-center gap-1 shadow-2xs cursor-pointer"
                >
                  <Phone size={12} />
                  <span>Call</span>
                </button>

                <button
                  onClick={() => showToast(`Starting live video feed with ${g.name}...`)}
                  disabled={!g.online}
                  className="h-8 px-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white font-bold text-xs rounded-lg flex items-center gap-1 shadow-2xs cursor-pointer"
                >
                  <Video size={12} />
                  <span>Video</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// 1.6 Overstay Alerts
// ──────────────────────────────────────────────────────────────────────────────
const OverstayView: React.FC<ToolProps> = ({ showToast }) => {
  const [alerts, setAlerts] = useState([
    { id: '1', name: 'Uber Cab (KA 05 AB 1234)', overstay: '45 mins over limit', entryTime: '1:15 PM · Gate 1', type: 'Cab Overstay' },
    { id: '2', name: 'Unknown Visitor (DL 01 ZZ 9999)', overstay: '1h 10m unauthorized', entryTime: '12:40 PM', type: 'Unregistered' },
    { id: '3', name: 'Amazon Delivery Van', overstay: '30 mins over limit', entryTime: '2:00 PM', type: 'Delivery Overstay' },
  ]);

  const handleEscort = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    showToast("Guard dispatched from Gate 1 to escort vehicle out.");
  };

  return (
    <div className="space-y-4">
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3.5 flex items-start gap-2.5">
        <AlertTriangle size={18} className="text-rose-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-black text-rose-950">Real-Time Overstay Enforcement</h4>
          <p className="text-[11px] text-rose-800 mt-0.5">
            Automatic tracking alerts when any cab, delivery, or visitor exceeds approved duration.
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {alerts.map(al => (
          <div key={al.id} className="bg-white rounded-2xl border border-gray-100 p-3.5 shadow-xs space-y-2.5">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[9px] font-black uppercase text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded">
                  {al.type}
                </span>
                <h5 className="text-xs font-black text-gray-900 mt-1">{al.name}</h5>
                <p className="text-[11px] text-rose-700 font-bold mt-0.5">{al.overstay}</p>
              </div>
              <span className="text-[10px] text-gray-400 font-medium">{al.entryTime}</span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
              <button
                onClick={() => showToast("Visitor permit extended by 30 mins.")}
                className="px-3 h-7.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-lg cursor-pointer"
              >
                +30m Extend
              </button>
              <button
                onClick={() => handleEscort(al.id)}
                className="px-3 h-7.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg shadow-2xs cursor-pointer"
              >
                Escort Out via Guard
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// MAIN GATE SECURITY SCREEN (Zero Horizontal Scroll Layout)
// ──────────────────────────────────────────────────────────────────────────────
export const GateSecurityScreen: React.FC = () => {
  const navigate = useNavigate();
  const [activeTool, setActiveTool] = useState('preapprove');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const renderContent = () => {
    switch (activeTool) {
      case 'preapprove': return <PreApproveView showToast={showToast} />;
      case 'delivery':   return <DeliveryPassView showToast={showToast} />;
      case 'staff':      return <StaffView showToast={showToast} />;
      case 'kids':       return <KidPassView showToast={showToast} />;
      case 'intercom':   return <IntercomView showToast={showToast} />;
      case 'overstay':   return <OverstayView showToast={showToast} />;
      default:           return <PreApproveView showToast={showToast} />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F4FAF8] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      {/* App Header */}
      <HoodHeader
        title="Gate & Security"
        subtitle="Visitor Passes, Deliveries & Intercom Hub"
        backRoute="/hunthood"
      />

      {/* ======================================================== */}
      {/* 2x3 FEATURE SELECTOR GRID (ZERO HORIZONTAL SCROLL)       */}
      {/* ======================================================== */}
      <div className="px-4 pt-3 pb-2 shrink-0 bg-white border-b border-emerald-100/60 shadow-2xs">
        <div className="grid grid-cols-3 gap-2">
          {TOOLS.map((tool) => {
            const isSelected = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => {
                  triggerHaptic('selection');
                  setActiveTool(tool.id);
                }}
                className={`p-2.5 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                  isSelected
                    ? 'bg-white border-[#00C058] shadow-xs ring-2 ring-[#00C058]/20'
                    : 'bg-slate-50/70 hover:bg-white border-slate-100 hover:border-slate-200'
                }`}
                style={{ height: '78px' }}
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className="w-7 h-7 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
                    style={{ background: tool.bg, color: tool.color }}
                  >
                    <tool.icon size={15} strokeWidth={2.4} />
                  </div>

                  <span className={`text-[8.5px] font-black uppercase px-1.5 py-0.2 rounded-md ${
                    isSelected ? 'bg-[#00C058] text-white' : 'bg-slate-200/70 text-slate-600'
                  }`}>
                    {tool.badge}
                  </span>
                </div>

                <div>
                  <h4 className="text-[11px] font-black text-slate-900 leading-tight">
                    {tool.title}
                  </h4>
                  <p className="text-[9px] text-slate-400 font-medium truncate mt-0.5">
                    {tool.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visitors Log Shortcut Strip */}
      <div className="px-4 pt-2.5 shrink-0">
        <button
          onClick={() => navigate('/hunthood/visitors')}
          className="w-full p-2.5 px-3 bg-white border border-emerald-100/80 rounded-2xl flex items-center justify-between text-xs font-black text-emerald-950 cursor-pointer shadow-2xs hover:shadow-xs transition-shadow"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00C058] animate-pulse" />
            <span className="text-[11px]">View All Visitors & Daily Gate Log (14 Entries)</span>
          </div>
          <ChevronRight size={14} className="text-[#00C058]" />
        </button>
      </div>

      {/* ======================================================== */}
      {/* SCROLLABLE VIEWPORT FOR ACTIVE TOOL                      */}
      {/* ======================================================== */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-3 pb-28" style={{ scrollbarWidth: 'none' }}>
        {renderContent()}
      </main>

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
