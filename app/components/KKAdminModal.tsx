'use client';

import React, { useState } from 'react';
import {
  X,
  TrendingUp,
  DollarSign,
  CalendarCheck,
  Send,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Check,
  Sliders,
  Car,
  ShieldCheck,
} from 'lucide-react';
import { KKPin } from '../data/kkPins';

interface KKAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  pins: KKPin[];
  onUpdatePinCoords: (pinId: string, coords: [number, number]) => void;
  isCalibrating: boolean;
  onToggleCalibration: () => void;
}

interface ServiceRequest {
  id: string;
  villa: string;
  request: string;
  timeAgo: string;
  status: 'Pending' | 'Dispatched' | 'Completed';
  category: 'Buggy' | 'Pavilion' | 'Housekeeping';
}

interface CommissionLedger {
  id: string;
  tourName: string;
  ref: string;
  villa: string;
  guestName: string;
  value: string;
  commission: string;
  date: string;
  status: 'Captured' | 'Pending Payout';
}

export default function KKAdminModal({
  isOpen,
  onClose,
  pins,
  onUpdatePinCoords,
  isCalibrating,
  onToggleCalibration,
}: KKAdminModalProps) {
  const [activeTab, setActiveTab] = useState<'commission' | 'queue' | 'pins'>('commission');
  const [copied, setCopied] = useState(false);

  // Live Buggy & Dispatch Queue State
  const [queue, setQueue] = useState<ServiceRequest[]>([
    {
      id: 'req-1',
      villa: 'Dubu Suite',
      request: 'Buggy requested to Living Pavilion for Dinner',
      timeAgo: '2 mins ago',
      status: 'Pending',
      category: 'Buggy',
    },
    {
      id: 'req-2',
      villa: 'Nelum Suite',
      request: 'Extra plunge pool towels & herbal tea infusion',
      timeAgo: '8 mins ago',
      status: 'Dispatched',
      category: 'Housekeeping',
    },
    {
      id: 'req-3',
      villa: 'Kadju Suite',
      request: 'Buggy requested to KK Spa Sanctuary',
      timeAgo: '14 mins ago',
      status: 'Completed',
      category: 'Buggy',
    },
    {
      id: 'req-4',
      villa: 'Tamarind Suite',
      request: 'Fresh young coconut & high tea service on verandah',
      timeAgo: '22 mins ago',
      status: 'Completed',
      category: 'Pavilion',
    },
  ]);

  // Commission Ledger Data
  const [ledger] = useState<CommissionLedger[]>([
    {
      id: 'led-1',
      tourName: 'KK Beach Day Pass & Lunch',
      ref: 'KK-BEACH-VIP',
      villa: 'Dubu Suite',
      guestName: 'Mr. & Mrs. Sterling',
      value: '$240 USD',
      commission: '$45.00',
      date: 'Today, 11:30 AM',
      status: 'Captured',
    },
    {
      id: 'led-2',
      tourName: 'Koggala Lake Catamaran Safari',
      ref: 'KK-LAKE-BOAT',
      villa: 'Nelum Suite',
      guestName: 'Elena Rostova',
      value: '$190 USD',
      commission: '$38.00',
      date: 'Today, 09:15 AM',
      status: 'Captured',
    },
    {
      id: 'led-3',
      tourName: 'UNESCO Galle Fort Architectural Tour',
      ref: 'KK-GALLE-WALK',
      villa: 'Kadju Suite',
      guestName: 'Lord & Lady Harrington',
      value: '$160 USD',
      commission: '$30.00',
      date: 'Yesterday',
      status: 'Captured',
    },
    {
      id: 'led-4',
      tourName: 'Handunugoda Virgin White Tea Tour',
      ref: 'KK-TEA-TOUR',
      villa: 'Tamarind Suite',
      guestName: 'Christian Vane',
      value: '$120 USD',
      commission: '$25.00',
      date: 'Yesterday',
      status: 'Captured',
    },
  ]);

  const advanceStatus = (id: string) => {
    setQueue((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextStatus =
            item.status === 'Pending'
              ? 'Dispatched'
              : item.status === 'Dispatched'
              ? 'Completed'
              : 'Pending';
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  const copyPinsJson = () => {
    const formatted = `export const KK_DEFAULT_PINS: KKPin[] = ${JSON.stringify(
      pins,
      null,
      2
    )};`;
    navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[88vh] flex flex-col bg-[#141B15]/95 border border-white/15 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-2xl text-[#F3F4F1]">
        
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#88A878]/20 border border-[#88A878]/40 flex items-center justify-center text-[#A6C498]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-serif font-bold tracking-wider text-white">
                  KAHANDA KANDA
                </h2>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-[#88A878]/20 text-[#A6C498] border border-[#88A878]/30">
                  GM Operations Console
                </span>
              </div>
              <p className="text-xs text-[#88A878]/80 font-sans mt-0.5">
                Live Operations, Excursion Commissions & Masterplan Calibration
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/10 bg-white/5 px-6 pt-2">
          <button
            onClick={() => setActiveTab('commission')}
            className={`pb-3 px-3 text-xs font-medium font-sans flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'commission'
                ? 'border-[#88A878] text-[#A6C498]'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Excursion Commission Yield
          </button>
          <button
            onClick={() => setActiveTab('queue')}
            className={`pb-3 px-3 text-xs font-medium font-sans flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'queue'
                ? 'border-[#88A878] text-[#A6C498]'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Car className="w-3.5 h-3.5" />
            Live Buggy & Service Queue
            <span className="w-4 h-4 rounded-full bg-[#88A878] text-black text-[10px] font-bold flex items-center justify-center">
              {queue.filter((q) => q.status === 'Pending').length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('pins')}
            className={`pb-3 px-3 text-xs font-medium font-sans flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'pins'
                ? 'border-[#88A878] text-[#A6C498]'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Pin Calibration
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* TAB 1: COMMISSION LEDGER */}
          {activeTab === 'commission' && (
            <div className="space-y-6">
              {/* KPI Stat Cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between text-white/60 mb-1">
                    <span className="text-[11px] font-sans">Captured Revenue</span>
                    <DollarSign className="w-3.5 h-3.5 text-[#88A878]" />
                  </div>
                  <div className="text-xl font-bold font-serif text-white">$1,640 <span className="text-xs font-normal text-white/50">USD</span></div>
                  <span className="text-[10px] text-[#A6C498] flex items-center gap-1 mt-1 font-mono">
                    ↑ +22% vs last month
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between text-white/60 mb-1">
                    <span className="text-[11px] font-sans">Concierge Bookings</span>
                    <CalendarCheck className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                  <div className="text-xl font-bold font-serif text-white">28 <span className="text-xs font-normal text-white/50">trips</span></div>
                  <span className="text-[10px] text-sky-300 font-mono">100% via WhatsApp Portal</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between text-white/60 mb-1">
                    <span className="text-[11px] font-sans">Avg Commission Yield</span>
                    <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <div className="text-xl font-bold font-serif text-[#E5D5B8]">18.5%</div>
                  <span className="text-[10px] text-amber-300 font-mono">Guaranteed hotel margin</span>
                </div>
              </div>

              {/* Recent Commission Ledger Table */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-serif tracking-wider uppercase text-white/80">
                    Live Commission Audit Log
                  </h3>
                  <span className="text-[10px] text-[#88A878] font-mono">Auto-Tracked via Ref Codes</span>
                </div>
                <div className="rounded-xl border border-white/10 overflow-hidden bg-black/30">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-white/5 border-b border-white/10 text-white/50 text-[10px] uppercase font-mono">
                      <tr>
                        <th className="py-2.5 px-3">Tour & Partner</th>
                        <th className="py-2.5 px-3">Villa / Guest</th>
                        <th className="py-2.5 px-3">Ref Code</th>
                        <th className="py-2.5 px-3 text-right">Commission</th>
                        <th className="py-2.5 px-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {ledger.map((item) => (
                        <tr key={item.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-2.5 px-3">
                            <div className="font-medium text-white">{item.tourName}</div>
                            <div className="text-[10px] text-white/40">{item.value} gross</div>
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="text-white/90">{item.villa}</div>
                            <div className="text-[10px] text-white/40">{item.guestName}</div>
                          </td>
                          <td className="py-2.5 px-3 font-mono text-[11px] text-[#A6C498]">
                            {item.ref}
                          </td>
                          <td className="py-2.5 px-3 text-right font-serif font-bold text-[#E5D5B8]">
                            +{item.commission}
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LIVE BUGGY QUEUE */}
          {activeTab === 'queue' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-serif font-bold text-white">Active Guest Dispatch Queue</h3>
                  <p className="text-xs text-white/50">Click status to transition dispatch stages</p>
                </div>
                <button
                  onClick={() =>
                    setQueue((prev) => [
                      {
                        id: `req-${Date.now()}`,
                        villa: 'Dubu Suite',
                        request: 'Buggy requested to Sunset Pavilion',
                        timeAgo: 'Just now',
                        status: 'Pending',
                        category: 'Buggy',
                      },
                      ...prev,
                    ])
                  }
                  className="px-2.5 py-1 rounded-lg bg-[#88A878]/20 border border-[#88A878]/40 text-[#A6C498] text-xs hover:bg-[#88A878]/30 transition-all font-sans"
                >
                  + Simulate Request
                </button>
              </div>

              <div className="space-y-2">
                {queue.map((req) => (
                  <div
                    key={req.id}
                    className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-4 hover:border-white/20 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#1A231C] border border-white/15 flex items-center justify-center text-sm">
                        {req.category === 'Buggy' ? '🛺' : req.category === 'Pavilion' ? '☕' : '🛎️'}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-white text-sm">{req.villa}</span>
                          <span className="text-[10px] text-white/40 flex items-center gap-1 font-mono">
                            <Clock className="w-2.5 h-2.5" />
                            {req.timeAgo}
                          </span>
                        </div>
                        <p className="text-xs text-white/70 mt-0.5">{req.request}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => advanceStatus(req.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all flex items-center gap-1.5 whitespace-nowrap ${
                        req.status === 'Pending'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30 animate-pulse'
                          : req.status === 'Dispatched'
                          ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 hover:bg-sky-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 opacity-70'
                      }`}
                    >
                      {req.status === 'Pending' && <Send className="w-3 h-3" />}
                      {req.status === 'Dispatched' && <Clock className="w-3 h-3 animate-spin" />}
                      {req.status === 'Completed' && <CheckCircle2 className="w-3 h-3" />}
                      {req.status === 'Pending'
                        ? 'Mark Dispatched'
                        : req.status === 'Dispatched'
                        ? 'In Transit → Complete'
                        : 'Completed'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PIN CALIBRATION */}
          {activeTab === 'pins' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-[#88A878]/15 border border-[#88A878]/30 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-serif font-bold text-[#E5D5B8]">Masterplan Pin Calibration Mode</h4>
                  <p className="text-[11px] text-white/70 mt-0.5">
                    Click anywhere on the Estate Map to capture exact [Y, X] pixel coordinates.
                  </p>
                </div>
                <button
                  onClick={onToggleCalibration}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all ${
                    isCalibrating
                      ? 'bg-red-500/30 text-red-200 border-red-500/50'
                      : 'bg-white/10 text-white hover:bg-white/20 border-white/20'
                  }`}
                >
                  {isCalibrating ? 'Exit Calibration' : 'Enable Calibration'}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-white/60">Configured Locations ({pins.length})</span>
                <button
                  onClick={copyPinsJson}
                  className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs flex items-center gap-1.5 transition-all font-mono"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied to Clipboard!' : 'Copy Config'}
                </button>
              </div>

              <div className="max-h-56 overflow-y-auto rounded-xl border border-white/10 bg-black/30 divide-y divide-white/5">
                {pins.map((pin) => (
                  <div key={pin.id} className="p-2.5 flex items-center justify-between text-xs hover:bg-white/5">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-white/10 text-white/80 flex items-center justify-center font-mono text-[10px]">
                        {pin.num || pin.number || '•'}
                      </span>
                      <span className="font-serif font-medium text-white">{pin.title || pin.name}</span>
                      <span className="text-[10px] text-[#A6C498] bg-[#88A878]/20 px-1.5 py-0.5 rounded">
                        {pin.tag}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-white/60">
                      <span>[{pin.coords[0]}, {pin.coords[1]}]</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-white/10 bg-black/40 flex items-center justify-between text-[11px] text-white/40">
          <span>Kahanda Kanda Galle • Confidential Hotel Operations</span>
          <span>Shortcut: Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-white/80">E</kbd> to toggle</span>
        </div>

      </div>
    </div>
  );
}
