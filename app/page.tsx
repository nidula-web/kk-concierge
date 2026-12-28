'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';
import {
  Compass,
  MapPin,
  Navigation,
  MessageSquare,
  X,
  Settings,
  UtensilsCrossed,
  ArrowUpRight,
} from 'lucide-react';
import type { KKPin } from './data/kkPins';
import { KK_DEFAULT_PINS } from './data/kkPins';
import type { KKExcursion } from './components/KKCoastMap';
import KKAdminModal from './components/KKAdminModal';
import InVillaDining from './components/InVillaDining';

function MapLoader({ text }: { text: string }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#111512] text-[#C8B08A]">
      <div className="w-8 h-8 border border-[#C8B08A]/60 border-t-transparent rounded-full animate-spin mb-3" />
      <span className="font-serif tracking-[0.2em] text-[11px] text-[#F5F2EB]/70 uppercase">
        {text}
      </span>
    </div>
  );
}

// Dynamic Imports with SSR disabled to prevent Leaflet window errors
const KKMapViewer = dynamic(() => import('./components/KKMapViewer'), {
  ssr: false,
  loading: () => <MapLoader text="Loading Estate Masterplan" />,
});

const KKCoastMap = dynamic(() => import('./components/KKCoastMap'), {
  ssr: false,
  loading: () => <MapLoader text="Loading South Coast Map" />,
});

const EXCURSIONS_LIST: KKExcursion[] = [
  {
    id: 'kk-beach',
    emoji: '🏖️',
    name: 'KK Beach & Ocean Club',
    category: 'Sister Property',
    time: '15 mins drive',
    distance: '8.4 km',
    coords: [5.9922, 80.3015],
    desc: 'Complimentary private transfer to our sister beachfront retreat for ocean swimming, daybeds, and fresh seafood.',
    token: 'KK-BEACH-VIP',
    highlights: ['Reserved Beach Daybeds', 'Oceanfront Dining', 'Complimentary Estate Shuttle'],
  },
  {
    id: 'koggala-lake',
    emoji: '⛵',
    name: 'Koggala Lake Catamaran Safari',
    category: 'Lake & Wildlife',
    time: '8 mins drive',
    distance: '4.2 km',
    coords: [6.0028, 80.3312],
    desc: 'Private wooden boat cruise across Sri Lanka’s largest natural lake. Visit Cinnamon Island and secluded monasteries.',
    token: 'KK-LAKE-BOAT',
    highlights: ['Cinnamon Harvesting Demo', 'Bird & Wildlife Watching', 'Temple Island Visit'],
  },
  {
    id: 'galle-fort',
    emoji: '🏛️',
    name: 'UNESCO Galle Fort Walk',
    category: 'Culture & Heritage',
    time: '25 mins drive',
    distance: '17 km',
    coords: [6.0270, 80.2170],
    desc: 'Curated walking tour of 17th-century Dutch ramparts, gemstone boutiques, and colonial heritage cafes.',
    token: 'KK-GALLE-WALK',
    highlights: ['17th-Century Lighthouse', 'Pedlar Street Boutiques', 'Private Historian Guide'],
  },
  {
    id: 'handunugoda-tea',
    emoji: '🍵',
    name: 'Handunugoda Virgin White Tea',
    category: 'Tea Heritage',
    time: '10 mins drive',
    distance: '5.1 km',
    coords: [6.0090, 80.3620],
    desc: 'Tour the estate renowned for Virgin White Tea, plucked using golden scissors without human skin contact.',
    token: 'KK-TEA-TOUR',
    highlights: ['Virgin White Tea Tasting', 'Heritage Factory Tour', 'Private Tea Pairing'],
  },
  {
    id: 'kabalana-surf',
    emoji: '🏄‍♂️',
    name: 'Kabalana "The Rock" Surf Point',
    category: 'Ocean & Surf',
    time: '18 mins drive',
    distance: '9.6 km',
    coords: [5.9754, 80.3542],
    desc: 'Sri Lanka’s premier A-frame reef break, with private board rental and certified local coaching.',
    token: 'KK-SURF-KAB',
    highlights: ['A-Frame Reef Break', 'ISA Certified Coaches', 'Beachside Refreshments'],
  },
];

function HomeContent() {
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState<'estate' | 'excursions'>('estate');
  const [estatePins, setEstatePins] = useState<KKPin[]>(KK_DEFAULT_PINS);
  const [selectedEstatePin, setSelectedEstatePin] = useState<KKPin | null>(
    KK_DEFAULT_PINS[18] || KK_DEFAULT_PINS[0]
  );
  const [selectedExcursion, setSelectedExcursion] = useState<KKExcursion | null>(EXCURSIONS_LIST[0]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');

  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [isDiningOpen, setIsDiningOpen] = useState(false);

  useEffect(() => {
    if (searchParams?.get('admin') === 'true') {
      setIsAdminModalOpen(true);
    }
  }, [searchParams]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'e' || e.key === 'E') {
        setIsAdminModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleUpdatePinCoords = (pinId: string, coords: [number, number]) => {
    setEstatePins((prev) =>
      prev.map((p) => (p.id === pinId ? { ...p, coords } : p))
    );
  };

  const handleCoordinateClick = (coords: [number, number]) => {
    console.log(`[KK Masterplan Click]: [${coords[0]}, ${coords[1]}]`);
  };

  const whatsappBuggyUrl = useMemo(() => {
    const loc = selectedEstatePin ? selectedEstatePin.title || selectedEstatePin.name : 'Estate';
    const text = encodeURIComponent(
      `Hello Kahanda Kanda Concierge, I am at ${loc} and would like to request assistance / service.`
    );
    return `https://wa.me/94770000000?text=${text}`;
  }, [selectedEstatePin]);

  const whatsappExcursionUrl = useMemo(() => {
    if (!selectedExcursion) return 'https://wa.me/94770000000';
    const text = encodeURIComponent(
      `Hi Concierge, I am staying at Kahanda Kanda and would like to book the ${selectedExcursion.name} (Ref: ${selectedExcursion.token}). Please arrange details and private transfer.`
    );
    return `https://wa.me/94770000000?text=${text}`;
  }, [selectedExcursion]);

  const googleMapsDirectionsUrl = useMemo(() => {
    if (!selectedExcursion) return '#';
    return `https://www.google.com/maps/dir/?api=1&destination=${selectedExcursion.coords[0]},${selectedExcursion.coords[1]}`;
  }, [selectedExcursion]);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#111512] text-[#F5F2EB] font-sans">
      {/* ================= TOP ARCHITECTURAL HEADER ================= */}
      <header className="absolute top-4 left-4 right-4 z-[1000] pointer-events-none flex flex-col md:flex-row items-center justify-between gap-2.5">
        {/* Brand Crest */}
        <div className="pointer-events-auto px-4 py-2.5 rounded-xl bg-[#111512]/90 backdrop-blur-xl border border-[#F5F2EB]/12 shadow-[0_12px_32px_rgba(0,0,0,0.45)] flex items-center gap-3.5">
          <div className="w-8 h-8 rounded-lg border border-[#C8B08A]/40 bg-[#C8B08A]/10 flex items-center justify-center text-[#C8B08A] font-serif text-sm tracking-wider">
            KK
          </div>
          <div>
            <h1 className="text-sm md:text-base font-serif tracking-[0.22em] font-normal text-[#F5F2EB] uppercase leading-tight">
              Kahanda Kanda
            </h1>
            <p className="text-[10px] font-sans tracking-[0.16em] text-[#C8B08A] uppercase mt-0.5">
              Galle • Boutique Tea Estate
            </p>
          </div>
        </div>

        {/* Navigation Control */}
        <nav className="pointer-events-auto p-1 rounded-xl bg-[#111512]/90 backdrop-blur-xl border border-[#F5F2EB]/12 shadow-[0_12px_32px_rgba(0,0,0,0.45)] flex items-center gap-1 max-w-full overflow-x-auto no-scrollbar">
          <button
            onClick={() => {
              setActiveTab('estate');
              setIsDrawerOpen(true);
            }}
            className={`px-3.5 sm:px-4 py-2 rounded-lg text-[11px] font-sans font-medium tracking-[0.08em] uppercase transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'estate'
                ? 'bg-[#F5F2EB] text-[#111512]'
                : 'text-[#F5F2EB]/65 hover:text-[#F5F2EB] hover:bg-[#F5F2EB]/5'
            }`}
          >
            <Compass className="w-3.5 h-3.5 stroke-[1.5]" />
            Estate Map
          </button>
          <button
            onClick={() => {
              setActiveTab('excursions');
              setIsDrawerOpen(true);
            }}
            className={`px-3.5 sm:px-4 py-2 rounded-lg text-[11px] font-sans font-medium tracking-[0.08em] uppercase transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'excursions'
                ? 'bg-[#F5F2EB] text-[#111512]'
                : 'text-[#F5F2EB]/65 hover:text-[#F5F2EB] hover:bg-[#F5F2EB]/5'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 stroke-[1.5]" />
            Excursions
          </button>
          <div className="w-px h-4 bg-[#F5F2EB]/12 mx-0.5 shrink-0" />
          <button
            onClick={() => setIsDiningOpen(true)}
            className="px-3.5 sm:px-4 py-2 rounded-lg text-[11px] font-sans font-medium tracking-[0.08em] uppercase transition-colors flex items-center gap-1.5 whitespace-nowrap text-[#C8B08A] hover:bg-[#C8B08A]/10"
          >
            <UtensilsCrossed className="w-3.5 h-3.5 stroke-[1.5]" />
            In-Villa Dining
          </button>
        </nav>
      </header>

      {/* ================= MAIN INTERACTIVE MAP CANVAS ================= */}
      <div className="w-full h-full">
        {activeTab === 'estate' ? (
          <KKMapViewer
            pins={estatePins}
            selectedPinId={selectedEstatePin ? selectedEstatePin.id : null}
            onSelectPin={(pin) => {
              setSelectedEstatePin(pin);
              setIsDrawerOpen(true);
            }}
            isCalibrating={isCalibrating}
            onCoordinateClick={handleCoordinateClick}
            activeFilter={activeCategoryFilter}
          />
        ) : (
          <KKCoastMap
            selectedId={selectedExcursion ? selectedExcursion.id : null}
            onSelectExcursion={(item) => {
              setSelectedExcursion(item);
              setIsDrawerOpen(true);
            }}
          />
        )}
      </div>

      {/* ================= SUBTLE FILTER BAR ================= */}
      <div className="absolute top-[116px] md:top-[76px] left-4 right-4 z-[900] pointer-events-none flex justify-center">
        {activeTab === 'estate' ? (
          <div className="pointer-events-auto flex items-center gap-1 overflow-x-auto py-1 px-1.5 rounded-lg bg-[#111512]/85 backdrop-blur-md border border-[#F5F2EB]/10 max-w-full no-scrollbar">
            {[
              { label: 'All (20)', val: 'All' },
              { label: 'Suites', val: 'Suites' },
              { label: 'Dining', val: 'Dining' },
              { label: 'Wellness', val: 'Wellness' },
              { label: 'Services', val: 'Service' },
            ].map((cat) => (
              <button
                key={cat.val}
                onClick={() => setActiveCategoryFilter(cat.val)}
                className={`px-3 py-1 rounded-md text-[11px] font-sans whitespace-nowrap transition-colors ${
                  activeCategoryFilter === cat.val
                    ? 'bg-[#C8B08A]/20 text-[#C8B08A] font-medium'
                    : 'text-[#F5F2EB]/60 hover:text-[#F5F2EB]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="pointer-events-auto flex items-center gap-1 overflow-x-auto py-1 px-1.5 rounded-lg bg-[#111512]/85 backdrop-blur-md border border-[#F5F2EB]/10 max-w-full no-scrollbar">
            {EXCURSIONS_LIST.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedExcursion(item);
                  setIsDrawerOpen(true);
                }}
                className={`px-3 py-1 rounded-md text-[11px] font-sans whitespace-nowrap flex items-center gap-1.5 transition-colors ${
                  selectedExcursion?.id === item.id
                    ? 'bg-[#C8B08A]/20 text-[#C8B08A] font-medium'
                    : 'text-[#F5F2EB]/60 hover:text-[#F5F2EB]'
                }`}
              >
                <span>{item.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ================= EDITORIAL BOTTOM SHEET DRAWER ================= */}
      {isDrawerOpen && (
        <div className="absolute bottom-5 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[580px] z-[1000] pointer-events-auto animate-in slide-in-from-bottom duration-200">
          <div className="relative rounded-2xl bg-[#111512]/94 backdrop-blur-xl border border-[#F5F2EB]/12 p-5 md:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)] text-[#F5F2EB]">
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center text-[#F5F2EB]/50 hover:text-[#F5F2EB] hover:bg-[#F5F2EB]/10 transition-colors"
              aria-label="Close detail sheet"
            >
              <X className="w-4 h-4 stroke-[1.5]" />
            </button>

            {activeTab === 'estate' && selectedEstatePin && (
              <div className="space-y-3.5">
                <div className="flex items-start gap-3.5 pr-8">
                  <div className="w-9 h-9 rounded-lg border border-[#C8B08A]/40 bg-[#C8B08A]/10 flex items-center justify-center font-serif text-sm text-[#C8B08A] shrink-0 tabular-nums">
                    {selectedEstatePin.num || selectedEstatePin.number || '•'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-[#C8B08A]">
                      <span>{selectedEstatePin.tag}</span>
                      <span className="text-[#F5F2EB]/30">•</span>
                      <span className="text-[#F5F2EB]/50">
                        Location {selectedEstatePin.num || selectedEstatePin.number}
                      </span>
                    </div>
                    <h2 className="text-xl font-serif font-normal text-[#F5F2EB] mt-0.5">
                      {selectedEstatePin.title || selectedEstatePin.name}
                    </h2>
                  </div>
                </div>

                <p className="text-xs text-[#F5F2EB]/70 font-sans leading-relaxed">
                  {selectedEstatePin.desc}
                </p>

                {selectedEstatePin.highlights && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[11px] text-[#F5F2EB]/55 font-sans">
                    {selectedEstatePin.highlights.map((h, i) => (
                      <span key={i} className="flex items-center gap-1.5">
                        {i > 0 && <span className="text-[#C8B08A]/50">•</span>}
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                  <a
                    href={whatsappBuggyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-[#F5F2EB] hover:bg-[#E8E2D5] text-[#111512] font-sans font-medium text-xs tracking-[0.12em] uppercase flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 stroke-[1.75]" />
                    Request Buggy / Pavilion Service
                  </a>
                </div>
              </div>
            )}

            {activeTab === 'excursions' && selectedExcursion && (
              <div className="space-y-3.5">
                <div className="flex items-start gap-3.5 pr-8">
                  <div className="w-10 h-10 rounded-lg border border-[#F5F2EB]/15 bg-[#181E1A] flex items-center justify-center text-xl shrink-0">
                    {selectedExcursion.emoji}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-[#C8B08A]">
                      <span>{selectedExcursion.category}</span>
                      <span className="text-[#F5F2EB]/30">•</span>
                      <span className="text-[#F5F2EB]/55">
                        {selectedExcursion.time} ({selectedExcursion.distance})
                      </span>
                    </div>
                    <h2 className="text-xl font-serif font-normal text-[#F5F2EB] mt-0.5">
                      {selectedExcursion.name}
                    </h2>
                  </div>
                </div>

                <p className="text-xs text-[#F5F2EB]/70 font-sans leading-relaxed">
                  {selectedExcursion.desc}
                </p>

                {selectedExcursion.highlights && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[11px] text-[#F5F2EB]/55 font-sans">
                    {selectedExcursion.highlights.map((h, i) => (
                      <span key={i} className="flex items-center gap-1.5">
                        {i > 0 && <span className="text-[#C8B08A]/50">•</span>}
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  <a
                    href={googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl border border-[#F5F2EB]/20 hover:border-[#C8B08A] text-[#F5F2EB] font-sans font-medium text-[11px] tracking-[0.12em] uppercase flex items-center justify-center gap-2 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#C8B08A] stroke-[1.5]" />
                    Directions
                    <ArrowUpRight className="w-3 h-3 text-[#F5F2EB]/50" />
                  </a>

                  <a
                    href={whatsappExcursionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-[#F5F2EB] hover:bg-[#E8E2D5] text-[#111512] font-sans font-medium text-[11px] tracking-[0.12em] uppercase flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 stroke-[1.75]" />
                    Book via Concierge
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= DISCREET GM PORTAL TRIGGER ================= */}
      <div className="absolute bottom-5 right-5 z-[1100]">
        <button
          onClick={() => setIsAdminModalOpen(true)}
          className="px-3 py-1.5 rounded-lg bg-[#111512]/85 hover:bg-[#111512] text-[#F5F2EB]/70 hover:text-[#F5F2EB] text-[11px] font-sans border border-[#F5F2EB]/12 backdrop-blur-md shadow-lg flex items-center gap-1.5 transition-colors"
          title="Open Operations Console (Shortcut: 'E' or ?admin=true)"
        >
          <Settings className="w-3 h-3 text-[#C8B08A]" />
          <span>GM Portal</span>
        </button>
      </div>

      {/* ================= MODALS ================= */}
      <KKAdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        pins={estatePins}
        onUpdatePinCoords={handleUpdatePinCoords}
        isCalibrating={isCalibrating}
        onToggleCalibration={() => setIsCalibrating((prev) => !prev)}
      />

      <InVillaDining
        isOpen={isDiningOpen}
        onClose={() => setIsDiningOpen(false)}
      />
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<MapLoader text="Initializing Kahanda Kanda" />}>
      <HomeContent />
    </Suspense>
  );
}
