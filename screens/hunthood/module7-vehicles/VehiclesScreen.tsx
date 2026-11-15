// VehiclesScreen.tsx — Module 7: Vehicles & Parking (2026 High-Fidelity UI/UX)
// 7.1 Vehicle Registry & RFID Fastag, 7.2 Parking Spot & EV Charging Hub, 7.3 Wrong Parking Report
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Car,
  Zap,
  AlertTriangle,
  Tag,
  ShieldCheck,
  Camera,
  CheckCircle2,
  Clock,
  BatteryCharging,
  Plus,
  ChevronRight,
  Check,
  Radio,
  X,
  Upload,
  Sparkles,
  MapPin,
  Trash2,
  Share2
} from 'lucide-react';
import { HoodStatusBar } from '../design-system/HoodStatusBar';
import { HoodHeader } from '../design-system/HoodHeader';
import { HoodBottomNav } from '../design-system/HoodBottomNav';
import { triggerHaptic } from '../design-system/HoodTokens';

interface VehicleItem {
  id: string;
  name: string;
  plate: string;
  type: string;
  rfid: string;
  slot: string;
  isPrimary?: boolean;
}

const TOOLS = [
  { id: 'registry', num: '7.1', title: 'My Vehicles', subtitle: 'RFID Fastag & slots', icon: Car, color: '#00C058', bg: '#E8F8EE', badge: '2 Cars' },
  { id: 'parking', num: '7.2', title: 'Parking & EV', subtitle: 'Charger live status', icon: Zap, color: '#2563EB', bg: '#EFF6FF', badge: '7.4 kW' },
  { id: 'alerts', num: '7.3', title: 'Wrong Parking', subtitle: 'Tow & guard report', icon: AlertTriangle, color: '#EF4444', bg: '#FEE2E2', badge: 'Report' },
];

export const VehiclesScreen: React.FC = () => {
  const [activeTool, setActiveTool] = useState('registry');
  const [isCharging, setIsCharging] = useState(false);
  const [reportedSpot, setReportedSpot] = useState('Bay P2 - 104');
  const [plateNumber, setPlateNumber] = useState('');
  const [alertSubmitted, setAlertSubmitted] = useState(false);
  const [hasSnappedPhoto, setHasSnappedPhoto] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Add Vehicle Drawer Modal State
  const [showAddVehicleModal, setShowAddVehicleModal] = useState(false);
  const [newVehicleName, setNewVehicleName] = useState('');
  const [newPlateNumber, setNewPlateNumber] = useState('');
  const [newVehicleType, setNewVehicleType] = useState('4-Wheeler Car');

  const [vehicles, setVehicles] = useState<VehicleItem[]>([
    { id: '1', name: 'Hyundai Creta (White)', plate: 'KA 05 MN 4821', type: '4-Wheeler SUV', rfid: 'Active', slot: 'Bay P2 - 104', isPrimary: true },
    { id: '2', name: 'Ather 450X (Grey)', plate: 'KA 05 EV 9120', type: '2-Wheeler EV', rfid: 'Active', slot: 'Bay B1 - 22' },
  ]);

  const showToast = (msg: string) => {
    triggerHaptic('light'); // 15ms tactile tap
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVehicleName.trim() || !newPlateNumber.trim()) return;

    triggerHaptic('success');
    const newVehicle: VehicleItem = {
      id: Date.now().toString(),
      name: newVehicleName.trim(),
      plate: newPlateNumber.trim().toUpperCase(),
      type: newVehicleType,
      rfid: 'Active',
      slot: `Bay P2 - ${Math.floor(100 + Math.random() * 900)}`,
    };

    setVehicles([...vehicles, newVehicle]);
    setShowAddVehicleModal(false);
    setNewVehicleName('');
    setNewPlateNumber('');
    showToast('New vehicle registered & RFID Fastag synced with barrier gates!');
  };

  const handleDeleteVehicle = (id: string) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
    showToast('Vehicle removed from flat registry.');
  };

  return (
    <div className="flex flex-col h-full bg-[#F4FAF8] select-none overflow-hidden relative font-sans">
      <HoodStatusBar />

      <HoodHeader
        title="Vehicles & Parking"
        subtitle="RFID Fastag, EV Charging & Bay Allocation"
        backRoute="/hunthood"
      />

      {/* 3-Tool Selector Grid (Zero Horizontal Scroll) */}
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
                className={`p-2.5 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-white border-[#00C058] shadow-xs ring-2 ring-[#00C058]/20'
                    : 'bg-slate-50/70 hover:bg-white border-slate-100 hover:border-slate-200'
                }`}
                style={{ height: '76px' }}
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className="w-7 h-7 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
                    style={{ background: tool.bg, color: tool.color }}
                  >
                    <tool.icon size={15} strokeWidth={2.4} />
                  </div>
                  <span className={`text-[8px] font-black px-1.5 py-0.2 rounded-md ${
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

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4 pb-28" style={{ scrollbarWidth: 'none' }}>
        
        {/* ============================================================ */}
        {/* 7.1 VEHICLE REGISTRY                                         */}
        {/* ============================================================ */}
        {activeTool === 'registry' && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between px-0.5">
              <h4 className="text-xs font-black text-slate-900">Registered Vehicles (Unit B-402)</h4>
              <button
                onClick={() => setShowAddVehicleModal(true)}
                className="text-xs font-black text-[#00C058] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} />
                <span>Add Vehicle</span>
              </button>
            </div>

            {/* RFID Gate Sync Live Banner */}
            <div className="bg-emerald-50/70 border border-emerald-100 p-3.5 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-[#00C058] flex items-center justify-center">
                  <Radio size={16} className="animate-pulse" />
                </div>
                <div>
                  <h5 className="text-xs font-black text-emerald-950">Boom Barrier Auto-Lift Sync</h5>
                  <p className="text-[10px] text-emerald-700">Gate 1 & Gate 2 RFID antenna active</p>
                </div>
              </div>
              <span className="text-[9px] font-black uppercase bg-emerald-500 text-white px-2 py-0.5 rounded-full">
                0.8s Sync
              </span>
            </div>

            <div className="space-y-3">
              {vehicles.map(v => (
                <div key={v.id} className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#00C058] flex items-center justify-center font-bold">
                        <Car size={22} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="text-xs font-black text-slate-900">{v.name}</h5>
                          {v.isPrimary && (
                            <span className="text-[8px] font-black uppercase bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded">
                              Primary
                            </span>
                          )}
                        </div>
                        <div className="inline-block bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md text-[11px] font-mono font-black text-slate-800 tracking-wider mt-1">
                          {v.plate}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-black uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                        ✓ RFID {v.rfid}
                      </span>
                      <button
                        onClick={() => handleDeleteVehicle(v.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 rounded-md cursor-pointer ml-1"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>Covered Bay: <strong className="text-slate-900">{v.slot}</strong></span>
                    <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                      Automated Entry
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 7.2 PARKING & EV CHARGING HUB                                */}
        {/* ============================================================ */}
        {activeTool === 'parking' && (
          <div className="space-y-3.5">
            {/* Parking Spot Card */}
            <div className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Allotted Covered Parking</span>
                <h4 className="text-xl font-black font-mono text-slate-900 mt-0.5">Bay P2 - 104</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Basement 2 · Near Lift Lobby D · 24x7 CCTV Monitored</p>
              </div>

              <div className="w-12 h-12 bg-emerald-50 text-[#00C058] rounded-2xl flex items-center justify-center font-black text-base border border-emerald-100">
                <MapPin size={24} />
              </div>
            </div>

            {/* EV Charger Card */}
            <div className="bg-white rounded-3xl border border-emerald-100 p-4 shadow-xs space-y-3.5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#00C058] flex items-center justify-center">
                    <Zap size={18} />
                  </div>
                  <div>
                    <h5 className="text-xs font-black text-slate-900">EV Station #03 (Tower B)</h5>
                    <p className="text-[10px] text-slate-500">7.4 kW Fast AC Charger · ₹8.50/kWh</p>
                  </div>
                </div>

                <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                  isCharging ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {isCharging ? 'Charging Active' : 'Ready to Connect'}
                </span>
              </div>

              {isCharging ? (
                <div className="p-3.5 bg-slate-50 rounded-2xl space-y-2.5 border border-slate-100">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 font-medium">Session Progress</span>
                    <span className="font-mono font-bold text-emerald-700">68% · 4.2 kWh</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#00C058] to-[#009643] rounded-full transition-all duration-500" style={{ width: '68%' }} />
                  </div>

                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Est: 35 mins remaining</span>
                    <span>Cost Accrued: ₹35.70</span>
                  </div>

                  <button
                    onClick={() => {
                      setIsCharging(false);
                      showToast('Charging session stopped. Total billed: ₹35.70 to electricity prepaid meter.');
                    }}
                    className="w-full h-9 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl mt-1 cursor-pointer transition-all active:scale-98"
                  >
                    Stop Charging Session
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsCharging(true);
                    showToast('EV Charger cable locked. Charging session started at 7.4 kW.');
                  }}
                  className="w-full h-11 bg-gradient-to-r from-[#00C058] to-[#009643] hover:from-[#00B050] hover:to-[#00883C] text-white font-black text-xs rounded-2xl shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
                >
                  <BatteryCharging size={16} />
                  <span>Connect Cable & Start Charging</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 7.3 WRONG PARKING REPORT                                     */}
        {/* ============================================================ */}
        {activeTool === 'alerts' && (
          <div className="space-y-4">
            {alertSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl border border-rose-200 p-6 text-center space-y-3.5 shadow-sm"
              >
                <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-2xl mx-auto flex items-center justify-center ring-4 ring-rose-50">
                  <AlertTriangle size={30} />
                </div>
                <div>
                  <span className="text-[9px] font-black uppercase tracking-wider bg-rose-100 text-rose-800 px-2.5 py-0.5 rounded-full">
                    Ticket #WRG-8492
                  </span>
                  <h4 className="text-base font-black text-slate-900 mt-2">Wrong Parking Alert Broadcasted</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Security guard patrolling Basement 2 dispatched. Vehicle owner of <strong>{plateNumber}</strong> notified via SMS and push notification.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setAlertSubmitted(false);
                    setPlateNumber('');
                    setHasSnappedPhoto(false);
                  }}
                  className="w-full h-10 bg-slate-900 hover:bg-black text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Report Resolved
                </button>
              </motion.div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-3.5">
                <div>
                  <h4 className="text-xs font-black text-slate-900">Report Unauthorized Vehicle in Your Slot</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Security will immediately issue parking fine & dispatch guard to move car
                  </p>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Your Assigned Bay</label>
                  <input
                    type="text"
                    value={reportedSpot}
                    onChange={e => setReportedSpot(e.target.value)}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Offending Vehicle Plate Number *</label>
                  <input
                    type="text"
                    placeholder="e.g. KA 01 MJ 4920"
                    value={plateNumber}
                    onChange={e => setPlateNumber(e.target.value.toUpperCase())}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono uppercase focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Photo Upload Simulator */}
                <div
                  onClick={() => {
                    setHasSnappedPhoto(!hasSnappedPhoto);
                    showToast(hasSnappedPhoto ? 'Photo removed' : 'Photo attached: vehicle_proof.jpg');
                  }}
                  className={`border border-dashed rounded-2xl p-3.5 text-center cursor-pointer transition-all ${
                    hasSnappedPhoto
                      ? 'border-[#00C058] bg-emerald-50/50'
                      : 'border-slate-300 bg-slate-50/60 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 text-xs font-bold">
                    <Camera size={16} className={hasSnappedPhoto ? 'text-[#00C058]' : 'text-slate-500'} />
                    <span className={hasSnappedPhoto ? 'text-emerald-900' : 'text-slate-600'}>
                      {hasSnappedPhoto ? '✓ Photo of Car Attached (Tap to change)' : 'Snap Photo of Offending Car'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => plateNumber && setAlertSubmitted(true)}
                  disabled={!plateNumber}
                  className="w-full h-11 bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white font-black text-xs rounded-2xl shadow-md cursor-pointer flex items-center justify-center gap-1.5 transition-all active:scale-98"
                >
                  <AlertTriangle size={15} />
                  <span>Dispatch Tow & Guard Notice</span>
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* ============================================================ */}
      {/* ADD VEHICLE MODAL DRAWER                                     */}
      {/* ============================================================ */}
      <AnimatePresence>
        {showAddVehicleModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddVehicleModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 space-y-4 max-w-sm w-full relative z-10 shadow-2xl border border-slate-100"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Car size={18} className="text-[#00C058]" />
                  <h4 className="text-sm font-black text-slate-900">Add New Resident Vehicle</h4>
                </div>
                <button
                  onClick={() => setShowAddVehicleModal(false)}
                  className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAddVehicle} className="space-y-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Vehicle Model / Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Honda City (Silver)"
                    value={newVehicleName}
                    onChange={e => setNewVehicleName(e.target.value)}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Registration Plate Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. KA 05 MB 9901"
                    value={newPlateNumber}
                    onChange={e => setNewPlateNumber(e.target.value.toUpperCase())}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono uppercase focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Vehicle Category</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['4-Wheeler Car', '2-Wheeler Bike', 'EV 4-Wheeler', 'EV 2-Wheeler'].map(cat => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewVehicleType(cat)}
                        className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          newVehicleType === cat
                            ? 'border-[#00C058] bg-emerald-50 text-emerald-950 shadow-2xs'
                            : 'border-slate-100 bg-slate-50 text-slate-600'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full h-11 bg-gradient-to-r from-[#00C058] to-[#009643] text-white font-black text-xs rounded-xl shadow-xs cursor-pointer hover:brightness-105 active:scale-98"
                  >
                    Sync RFID Fastag & Save
                  </button>
                </div>
              </form>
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
