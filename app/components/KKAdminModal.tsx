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
  Car,
  ShieldCheck,
  Coffee,
  Bell,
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
  isCalibrating,
  onToggleCalibration,
}: KKAdminModalProps) {
  const [activeTab, setActiveTab] = useState<'commission' | 'queue' | 'pins'>('commission');
  const [copied, setCopied] = useState(false);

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
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[88vh] flex flex-col bg-[#111512] border border-[#F5F2EB]/12 rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden text-[#F5F2EB]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#F5F2EB]/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg border border-[#C8B08A]/30 bg-[#C8B08A]/10 flex items-center justify-center text-[#C8B08A]">
              <ShieldCheck className="w-4 h-4 stroke-[1.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-serif font-normal tracking-wide text-[#F5F2EB]">
                  Kahanda Kanda
                </h2>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#C8B08A] border-l border-[#F5F2EB]/15 pl-2.5">
                  Operations Console
                </span>
              </div>
              <p className="text-[11px] text-[#F5F2EB]/50 font-sans mt-0.5">
                Excursion Commissions, Buggy Dispatch & Masterplan Calibration
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#F5F2EB]/60 hover:text-[#F5F2EB] hover:bg-[#F5F2EB]/10 transition-colors"
            aria-label="Close Operations Console"
          >
            <X className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#F5F2EB]/10 bg-[#141916] px-6 gap-6 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('commission')}
            className={`py-3 text-xs font-sans flex items-center gap-2 border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'commission'
                ? 'border-[#C8B08A] text-[#F5F2EB] font-medium'
                : 'border-transparent text-[#F5F2EB]/50 hover:text-[#F5F2EB]/85'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5 stroke-[1.5]" />
            Commission Yield
          </button>
          <button
            onClick={() => setActiveTab('queue')}
            className={`py-3 text-xs font-sans flex items-center gap-2 border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'queue'
                ? 'border-[#C8B08A] text-[#F5F2EB] font-medium'
                : 'border-transparent text-[#F5F2EB]/50 hover:text-[#F5F2EB]/85'
            }`}
          >
            <Car className="w-3.5 h-3.5 stroke-[1.5]" />
            Buggy & Service Queue
            <span className="px-1.5 py-0.5 rounded bg-[#C8B08A]/20 text-[#C8B08A] text-[10px] font-sans tabular-nums">
              {queue.filter((q) => q.status === 'Pending').length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('pins')}
            className={`py-3 text-xs font-sans flex items-center gap-2 border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'pins'
                ? 'border-[#C8B08A] text-[#F5F2EB] font-medium'
                : 'border-transparent text-[#F5F2EB]/50 hover:text-[#F5F2EB]/85'
            }`}
          >
            <Compass className="w-3.5 h-3.5 stroke-[1.5]" />
            Pin Calibration
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'commission' && (
            <div className="space-y-6">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-[#151A17] border border-[#F5F2EB]/10">
                  <div className="flex items-center justify-between text-[#F5F2EB]/50 mb-1.5">
                    <span className="text-[11px] font-sans">Captured Revenue</span>
                    <DollarSign className="w-3.5 h-3.5 text-[#C8B08A]" />
                  </div>
                  <div className="text-xl font-serif font-medium tabular-nums text-[#F5F2EB]">
                    $1,640 <span className="text-xs font-sans text-[#F5F2EB]/40">USD</span>
                  </div>
                  <span className="text-[10px] text-[#88A878] font-sans mt-1 block">
                    +22% vs prior month
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#151A17] border border-[#F5F2EB]/10">
                  <div className="flex items-center justify-between text-[#F5F2EB]/50 mb-1.5">
                    <span className="text-[11px] font-sans">Concierge Bookings</span>
                    <CalendarCheck className="w-3.5 h-3.5 text-[#C8B08A]" />
                  </div>
                  <div className="text-xl font-serif font-medium tabular-nums text-[#F5F2EB]">
                    28 <span className="text-xs font-sans text-[#F5F2EB]/40">excursions</span>
                  </div>
                  <span className="text-[10px] text-[#F5F2EB]/45 font-sans mt-1 block">
                    Tracked via WhatsApp Ref
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#151A17] border border-[#F5F2EB]/10">
                  <div className="flex items-center justify-between text-[#F5F2EB]/50 mb-1.5">
                    <span className="text-[11px] font-sans">Average Margin</span>
                    <TrendingUp className="w-3.5 h-3.5 text-[#C8B08A]" />
                  </div>
                  <div className="text-xl font-serif font-medium tabular-nums text-[#C8B08A]">
                    18.5%
                  </div>
                  <span className="text-[10px] text-[#F5F2EB]/45 font-sans mt-1 block">
                    Net estate commission
                  </span>
                </div>
              </div>

              {/* Ledger Table */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-[11px] font-sans tracking-[0.16em] uppercase text-[#F5F2EB]/65">
                    Commission Audit Ledger
                  </h3>
                  <span className="text-[11px] text-[#F5F2EB]/40 font-sans">
                    Auto-attributed
                  </span>
                </div>
                <div className="rounded-xl border border-[#F5F2EB]/10 overflow-x-auto bg-[#151A17]">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#F5F2EB]/10 text-[#F5F2EB]/45 text-[10px] uppercase tracking-wider font-sans">
                      <tr>
                        <th className="py-3 px-4 font-medium">Excursion</th>
                        <th className="py-3 px-4 font-medium">Villa / Guest</th>
                        <th className="py-3 px-4 font-medium">Ref Code</th>
                        <th className="py-3 px-4 font-medium text-right">Commission</th>
                        <th className="py-3 px-4 font-medium text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F5F2EB]/6">
                      {ledger.map((item) => (
                        <tr key={item.id} className="hover:bg-[#F5F2EB]/[0.02] transition-colors">
                          <td className="py-3 px-4">
                            <div className="font-medium text-[#F5F2EB]">{item.tourName}</div>
                            <div className="text-[11px] text-[#F5F2EB]/40 tabular-nums">{item.value} gross</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-[#F5F2EB]/85">{item.villa}</div>
                            <div className="text-[11px] text-[#F5F2EB]/40">{item.guestName}</div>
                          </td>
                          <td className="py-3 px-4 font-mono text-[11px] text-[#C8B08A]">
                            {item.ref}
                          </td>
                          <td className="py-3 px-4 text-right font-sans font-medium tabular-nums text-[#F5F2EB]">
                            +{item.commission}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-sans bg-[#88A878]/15 text-[#A6C498] border border-[#88A878]/30">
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

          {activeTab === 'queue' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-serif font-medium text-[#F5F2EB]">
                    Active Guest Dispatch Queue
                  </h3>
                  <p className="text-xs text-[#F5F2EB]/50">
                    Select a status badge to advance dispatch stage
                  </p>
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
                  className="px-3 py-1.5 rounded-lg border border-[#F5F2EB]/15 hover:border-[#C8B08A] text-[#F5F2EB]/85 hover:text-[#C8B08A] text-xs font-sans transition-colors"
                >
                  + Simulate Request
                </button>
              </div>

              <div className="divide-y divide-[#F5F2EB]/8 rounded-xl border border-[#F5F2EB]/10 bg-[#151A17] overflow-hidden">
                {queue.map((req) => (
                  <div
                    key={req.id}
                    className="p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-8 h-8 rounded-lg bg-[#111512] border border-[#F5F2EB]/10 flex items-center justify-center text-[#C8B08A] shrink-0">
                        {req.category === 'Buggy' ? (
                          <Car className="w-4 h-4 stroke-[1.5]" />
                        ) : req.category === 'Pavilion' ? (
                          <Coffee className="w-4 h-4 stroke-[1.5]" />
                        ) : (
                          <Bell className="w-4 h-4 stroke-[1.5]" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-serif font-medium text-[#F5F2EB] text-sm">
                            {req.villa}
                          </span>
                          <span className="text-[11px] text-[#F5F2EB]/40 flex items-center gap-1 font-sans">
                            <Clock className="w-3 h-3" />
                            {req.timeAgo}
                          </span>
                        </div>
                        <p className="text-xs text-[#F5F2EB]/65 mt-0.5">{req.request}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => advanceStatus(req.id)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-sans font-medium border transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                        req.status === 'Pending'
                          ? 'bg-[#C8B08A]/15 text-[#E5D5B8] border-[#C8B08A]/40 hover:bg-[#C8B08A]/25'
                          : req.status === 'Dispatched'
                          ? 'bg-[#88A878]/15 text-[#A6C498] border-[#88A878]/40 hover:bg-[#88A878]/25'
                          : 'bg-[#F5F2EB]/5 text-[#F5F2EB]/50 border-[#F5F2EB]/10'
                      }`}
                    >
                      {req.status === 'Pending' && <Send className="w-3 h-3" />}
                      {req.status === 'Dispatched' && <Clock className="w-3 h-3" />}
                      {req.status === 'Completed' && <CheckCircle2 className="w-3 h-3" />}
                      {req.status === 'Pending'
                        ? 'Mark Dispatched'
                        : req.status === 'Dispatched'
                        ? 'Complete'
                        : 'Completed'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pins' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#151A17] border border-[#F5F2EB]/10 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-serif font-medium text-[#F5F2EB]">
                    Masterplan Pin Calibration Mode
                  </h4>
                  <p className="text-[11px] text-[#F5F2EB]/55 mt-0.5">
                    Click anywhere on the Estate Map to log [Y, X] coordinates to the console.
                  </p>
                </div>
                <button
                  onClick={onToggleCalibration}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium border transition-colors shrink-0 ${
                    isCalibrating
                      ? 'bg-rose-500/20 text-rose-200 border-rose-400/40'
                      : 'border-[#F5F2EB]/20 text-[#F5F2EB] hover:border-[#C8B08A]'
                  }`}
                >
                  {isCalibrating ? 'Exit Calibration' : 'Enable Calibration'}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-[#F5F2EB]/55">
                  Configured Locations ({pins.length})
                </span>
                <button
                  onClick={copyPinsJson}
                  className="px-3 py-1.5 rounded-lg border border-[#F5F2EB]/15 hover:border-[#C8B08A] text-[#F5F2EB] text-xs flex items-center gap-1.5 transition-colors font-sans"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#88A878]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copied ? 'Copied' : 'Copy Config'}
                </button>
              </div>

              <div className="max-h-56 overflow-y-auto rounded-xl border border-[#F5F2EB]/10 bg-[#151A17] divide-y divide-[#F5F2EB]/6">
                {pins.map((pin) => (
                  <div
                    key={pin.id}
                    className="px-4 py-2.5 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded border border-[#F5F2EB]/15 text-[#F5F2EB]/70 flex items-center justify-center font-sans tabular-nums text-[10px]">
                        {pin.num || pin.number || '•'}
                      </span>
                      <span className="font-serif text-[#F5F2EB]">
                        {pin.title || pin.name}
                      </span>
                      <span className="text-[10px] text-[#C8B08A] font-sans">
                        {pin.tag}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#F5F2EB]/50 tabular-nums">
                      [{pin.coords[0]}, {pin.coords[1]}]
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#F5F2EB]/10 bg-[#0E120F] flex items-center justify-between text-[11px] text-[#F5F2EB]/40">
          <span>Kahanda Kanda • Galle</span>
          <span>
            Shortcut:{' '}
            <kbd className="px-1.5 py-0.5 rounded border border-[#F5F2EB]/15 font-mono text-[#F5F2EB]/70">
              E
            </kbd>
          </span>
        </div>
      </div>
    </div>
  );
}
