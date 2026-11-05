'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';
import {
  Compass,
  MapPin,
  Navigation,
  MessageSquare,
  Sparkles,
  ChevronUp,
  X,
  Phone,
  Clock,
  Layers,
  Settings,
  Shield,
  Coffee,
  CheckCircle,
} from 'lucide-react';
import type { KKPin } from './components/KKMapViewer';
import type { KKExcursion } from './components/KKCoastMap';
import KKAdminModal from './components/KKAdminModal';

// Loading fallback component
function MapLoader({ text }: { text: string }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#1A231C] text-[#88A878]">
      <div className="w-10 h-10 border-2 border-[#88A878] border-t-transparent rounded-full animate-spin mb-3" />
      <span className="font-serif tracking-widest text-xs text-[#E5D5B8] uppercase">{text}</span>
    </div>
  );
}

// Dynamic Imports with SSR disabled to prevent Leaflet window errors
const KKMapViewer = dynamic(() => import('./components/KKMapViewer'), {
  ssr: false,
  loading: () => <MapLoader text="Loading Estate Masterplan..." />,
});

const KKCoastMap = dynamic(() => import('./components/KKCoastMap'), {
  ssr: false,
  loading: () => <MapLoader text="Loading South Coast Regional Map..." />,
});

// Default Estate Pins
const INITIAL_PINS: KKPin[] = [
  {
    id: 'dubu-suite',
    number: 1,
    name: 'Dubu Suite',
    tag: 'Master Suite',
    coords: [3500, 4800],
    desc: '100-year-old antique Javanese Joglo house nestled in lush tea fields with private garden.',
    specs: 'Joglo Architecture • Private Garden • Antique Teak Verandah',
    highlights: ['Outdoor stone bathtub', 'Hand-carved Javanese timber', 'Valley tea view'],
  },
  {
    id: 'kadju-suite',
    number: 2,
    name: 'Kadju Suite',
    tag: 'Pool Suite',
    coords: [3800, 4200],
    desc: 'Cashew suite surrounded by tropical vegetation with private outdoor bathroom.',
    specs: 'Tropical Cashew Grove • Open-sky Garden Bath • Private Terrace',
    highlights: ['Outdoor rainforest shower', 'Private sun loungers', 'Lush botanical garden'],
  },
  {
    id: 'nelum-suite',
    number: 3,
    name: 'Nelum Suite',
    tag: 'Private Pool',
    coords: [4200, 5200],
    desc: 'Lotus suite featuring a private 30ft plunge pool overlooking the jungle canopy.',
    specs: '30ft Private Pool • Jungle Canopy Vistas • King Pavilion Bed',
    highlights: ['Infinity plunge pool', 'Panoramic forest outlook', 'Dedicated butler bell'],
  },
  {
    id: 'tamarind-suite',
    number: 4,
    name: 'Tamarind Suite',
    tag: 'Tea Suite',
    coords: [3100, 3600],
    desc: 'Spacious colonial-inspired suite secluded inside lush tea bushes.',
    specs: 'Colonial Plantation Vibe • Wraparound Verandah • Tea Bush Border',
    highlights: ['British colonial arches', 'Four-poster king bed', 'Direct tea trail access'],
  },
  {
    id: 'living-pavilion',
    number: 5,
    name: 'The Living Pavilion & Dining',
    tag: 'Dining',
    coords: [3000, 4500],
    desc: 'Central open-air pavilion for farm-to-table breakfast, dining, and afternoon tea.',
    specs: 'Open-Air Heritage Dining • Ceylon High Tea • Executive Chef',
    highlights: ['Organic tea estate vegetables', 'Fresh Koggala seafood', 'Cinnamon-infused cocktails'],
  },
  {
    id: 'lap-pool',
    number: 6,
    name: '20m Lap Pool',
    tag: 'Relax',
    coords: [2600, 4900],
    desc: 'Iconic 20-metre freshwater infinity lap pool hanging over the tea valley.',
    specs: '20m Infinity Length • Sun Loungers • Poolside Service',
    highlights: ['Hanging valley edge', 'Complimentary afternoon popsicles', 'Fresh coconut service'],
  },
  {
    id: 'kk-spa',
    number: 7,
    name: 'The KK Spa Sanctuary',
    tag: 'Wellness',
    coords: [2200, 3900],
    desc: 'Secluded wellness sanctuary offering signature Ayurvedic and herbal tea treatments.',
    specs: 'Ayurvedic Physicians • Herbal Steam Room • Tea Leaf Scrubs',
    highlights: ['Garden oil therapy', 'Organic Ceylon green tea wraps', 'Yoga pavilion'],
  },
  {
    id: 'sunset-pavilion',
    number: 8,
    name: 'Sunset Pavilion',
    tag: 'Cocktails',
    coords: [4600, 5800],
    desc: 'Elevated viewpoint for evening sundowners overlooking Koggala Lake and tea valley.',
    specs: 'High Elevation Terrace • Sundowner Bar • 360° Lake & Jungle',
    highlights: ['Golden hour cocktails', 'Birdwatching perch', 'Artisanal arrack tastings'],
  },
];

// Default Excursions
const EXCURSIONS_LIST: KKExcursion[] = [
  {
    id: 'kk-beach',
    emoji: '🏖️',
    name: 'KK Beach & Ocean Club',
    category: 'Sister Property',
    time: '15 mins drive',
    distance: '8.4 km',
    coords: [5.9922, 80.3015],
    desc: 'Complimentary private transfer to sister beachfront retreat for ocean swimming, daybeds, and fresh seafood.',
    token: 'KK-BEACH-VIP',
    highlights: ['Reserved VIP Beach Daybeds', 'Fresh Oceanfront Dining', 'Complimentary Estate Shuttle'],
  },
  {
    id: 'koggala-lake',
    emoji: '⛵',
    name: 'Koggala Lake Catamaran Safari',
    category: 'Lake & Wildlife',
    time: '8 mins drive',
    distance: '4.2 km',
    coords: [6.0028, 80.3312],
    desc: 'Private wooden boat cruise across Sri Lanka’s largest natural lake. Visit Cinnamon Island and hidden Buddhist monasteries.',
    token: 'KK-LAKE-BOAT',
    highlights: ['Cinnamon harvesting demonstration', 'Rare bird & water monitor watching', 'Temple Island blessing'],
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
    highlights: ['17th-century Dutch Lighthouse', 'Pedlar Street jewelers', 'Private historian guide available'],
  },
  {
    id: 'handunugoda-tea',
    emoji: '🍵',
    name: 'Handunugoda Virgin White Tea',
    category: 'Tea Heritage',
    time: '10 mins drive',
    distance: '5.1 km',
    coords: [6.0090, 80.3620],
    desc: 'Tour the estate famous for untouched Virgin White Tea, plucked using golden scissors without human skin contact.',
    token: 'KK-TEA-TOUR',
    highlights: ['World-renowned Virgin White Tea tasting', 'Working British-era factory tour', 'Exclusive tea pairing'],
  },
  {
    id: 'kabalana-surf',
    emoji: '🏄‍♂️',
    name: 'Kabalana "The Rock" Surf Point',
    category: 'Ocean & Surf',
    time: '18 mins drive',
    distance: '9.6 km',
    coords: [5.9754, 80.3542],
    desc: 'Sri Lanka’s premier A-frame reef break. Includes private board rental and certified local coach arrangement.',
    token: 'KK-SURF-KAB',
    highlights: ['Legendary A-frame reef break', 'ISA certified private coaches', 'Beachside sunset coconut stands'],
  },
];

function HomeContent() {
  const searchParams = useSearchParams();

  // Navigation State
  const [activeTab, setActiveTab] = useState<'estate' | 'excursions'>('estate');
  const [estatePins, setEstatePins] = useState<KKPin[]>(INITIAL_PINS);
  const [selectedEstatePin, setSelectedEstatePin] = useState<KKPin | null>(INITIAL_PINS[0]);
  const [selectedExcursion, setSelectedExcursion] = useState<KKExcursion | null>(EXCURSIONS_LIST[0]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');

  // Admin & Calibration State
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isCalibrating, setIsCalibrating] = useState(false);

  // Initialize search param triggers
  useEffect(() => {
    if (searchParams?.get('admin') === 'true') {
      setIsAdminModalOpen(true);
    }
  }, [searchParams]);

  // Keyboard shortcut: 'E' opens admin / calibration mode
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

  // Update pin coordinates callback
  const handleUpdatePinCoords = (pinId: string, coords: [number, number]) => {
    setEstatePins((prev) =>
      prev.map((p) => (p.id === pinId ? { ...p, coords } : p))
    );
  };

  const handleCoordinateClick = (coords: [number, number]) => {
    console.log(`[KK Masterplan Click]: [${coords[0]}, ${coords[1]}]`);
  };

  // WhatsApp concierge links
  const whatsappBuggyUrl = useMemo(() => {
    const loc = selectedEstatePin ? selectedEstatePin.name : 'Estate';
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
    <main className="relative w-screen h-screen overflow-hidden bg-[#1A231C] text-[#F3F4F1] font-sans">
      
      {/* ================= TOP PINNED BRANDED HEADER ================= */}
      <header className="absolute top-4 left-4 right-4 z-[1000] pointer-events-none flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand Plaque */}
        <div className="pointer-events-auto px-5 py-3 rounded-2xl bg-[#1A231C]/85 backdrop-blur-xl border border-white/15 shadow-2xl flex items-center gap-4 transition-all hover:border-[#88A878]/50">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#88A878]/30 to-[#1A231C] border border-[#88A878]/40 flex items-center justify-center text-[#E5D5B8] shadow-inner font-serif text-lg font-bold">
            KK
          </div>
          <div>
            <h1 className="text-lg font-serif tracking-[0.2em] font-bold text-white uppercase flex items-center gap-2">
              KAHANDA KANDA
              <span className="w-1.5 h-1.5 rounded-full bg-[#88A878]" />
            </h1>
            <p className="text-[11px] font-sans tracking-wider text-[#A6C498]/90 font-medium uppercase">
              Galle • Boutique Tea Estate
            </p>
          </div>
        </div>

        {/* Dual Tab Switcher */}
        <div className="pointer-events-auto p-1.5 rounded-2xl bg-[#1A231C]/90 backdrop-blur-xl border border-white/15 shadow-2xl flex items-center gap-1.5">
          <button
            onClick={() => {
              setActiveTab('estate');
              setIsDrawerOpen(true);
            }}
            className={`px-5 py-2 rounded-xl text-xs font-serif font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'estate'
                ? 'bg-[#88A878] text-[#1A231C] shadow-lg shadow-[#88A878]/30'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Estate Map
          </button>
          <button
            onClick={() => {
              setActiveTab('excursions');
              setIsDrawerOpen(true);
            }}
            className={`px-5 py-2 rounded-xl text-xs font-serif font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'excursions'
                ? 'bg-[#88A878] text-[#1A231C] shadow-lg shadow-[#88A878]/30'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            Excursions
          </button>
        </div>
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

      {/* ================= QUICK SELECTION TRAY (TOP-RIGHT / PILL CAROUSEL) ================= */}
      <div className="absolute top-24 left-4 right-4 z-[900] pointer-events-none flex justify-center">
        {activeTab === 'estate' ? (
          <div className="pointer-events-auto flex items-center gap-1.5 overflow-x-auto py-1 px-2 rounded-full bg-[#1A231C]/80 backdrop-blur-md border border-white/10 max-w-full">
            {['All', 'Master Suite', 'Pool Suite', 'Private Pool', 'Dining', 'Wellness', 'Relax'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`px-3 py-1 rounded-full text-[11px] font-sans whitespace-nowrap transition-all ${
                  activeCategoryFilter === cat
                    ? 'bg-[#88A878] text-black font-semibold shadow'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        ) : (
          <div className="pointer-events-auto flex items-center gap-2 overflow-x-auto py-1.5 px-3 rounded-full bg-[#1A231C]/85 backdrop-blur-md border border-white/10 max-w-full">
            {EXCURSIONS_LIST.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedExcursion(item);
                  setIsDrawerOpen(true);
                }}
                className={`px-3 py-1 rounded-full text-xs font-sans whitespace-nowrap flex items-center gap-1.5 transition-all ${
                  selectedExcursion?.id === item.id
                    ? 'bg-[#88A878] text-[#1A231C] font-semibold shadow'
                    : 'text-white/75 hover:text-white bg-white/5 hover:bg-white/10'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{item.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ================= FLOATING LUXURY BOTTOM DRAWER ================= */}
      {isDrawerOpen && (
        <div className="absolute bottom-6 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[620px] z-[1000] pointer-events-auto animate-in slide-in-from-bottom duration-300">
          <div className="relative rounded-3xl bg-[#141B15]/90 backdrop-blur-2xl border border-white/20 p-5 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-[#F3F4F1]">
            
            {/* Drawer Close / Minimize Handle */}
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            {/* TAB 1: ESTATE PIN DRAWER DETAILS */}
            {activeTab === 'estate' && selectedEstatePin && (
              <div className="space-y-4">
                <div className="flex items-start gap-3 pr-8">
                  <div className="w-10 h-10 rounded-2xl bg-[#88A878]/25 border border-[#88A878]/50 flex items-center justify-center font-serif text-lg font-bold text-[#E5D5B8] shrink-0">
                    {selectedEstatePin.number || '•'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-full bg-[#88A878]/20 text-[#A6C498] border border-[#88A878]/30">
                        {selectedEstatePin.tag}
                      </span>
                    </div>
                    <h2 className="text-xl font-serif font-bold text-white mt-1">
                      {selectedEstatePin.name}
                    </h2>
                  </div>
                </div>

                <p className="text-xs text-[#E5D5B8]/80 font-sans leading-relaxed">
                  {selectedEstatePin.desc}
                </p>

                {selectedEstatePin.specs && (
                  <div className="text-[11px] font-mono text-[#A6C498] bg-white/5 px-3 py-1.5 rounded-xl border border-white/5">
                    {selectedEstatePin.specs}
                  </div>
                )}

                {selectedEstatePin.highlights && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedEstatePin.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-sans px-2.5 py-1 rounded-lg bg-black/30 border border-white/10 text-white/70"
                      >
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                )}

                {/* WhatsApp Action Button */}
                <div className="pt-2">
                  <a
                    href={whatsappBuggyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#88A878] to-[#6C8E5E] text-[#1A231C] font-serif font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#88A878]/25 hover:brightness-110 active:scale-[0.99] transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Request Buggy / Pavilion Service
                  </a>
                </div>
              </div>
            )}

            {/* TAB 2: EXCURSION DRAWER DETAILS (WITH DUAL ACTION BUTTONS) */}
            {activeTab === 'excursions' && selectedExcursion && (
              <div className="space-y-4">
                <div className="flex items-start gap-3 pr-8">
                  <div className="w-11 h-11 rounded-2xl bg-[#88A878]/20 border border-[#88A878]/40 flex items-center justify-center text-2xl shrink-0">
                    {selectedExcursion.emoji}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-full bg-[#88A878]/20 text-[#A6C498] border border-[#88A878]/30">
                        {selectedExcursion.category}
                      </span>
                      <span className="text-[10px] font-mono text-white/60">
                        • {selectedExcursion.time} ({selectedExcursion.distance})
                      </span>
                    </div>
                    <h2 className="text-xl font-serif font-bold text-white mt-1">
                      {selectedExcursion.name}
                    </h2>
                  </div>
                </div>

                <p className="text-xs text-[#E5D5B8]/80 font-sans leading-relaxed">
                  {selectedExcursion.desc}
                </p>

                {selectedExcursion.highlights && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedExcursion.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-sans px-2.5 py-1 rounded-lg bg-black/30 border border-white/10 text-white/70"
                      >
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                )}

                {/* Dual Action Buttons: Directions + WhatsApp Concierge Booking */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2">
                  <a
                    href={googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-serif font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 border border-white/15 transition-all"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#88A878]" />
                    Directions (Google Maps)
                  </a>

                  <a
                    href={whatsappExcursionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-gradient-to-r from-[#88A878] to-[#6C8E5E] text-[#1A231C] font-serif font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#88A878]/25 hover:brightness-110 active:scale-[0.99] transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Book via Concierge WhatsApp
                  </a>
                </div>

                <div className="text-[10px] text-center font-mono text-white/40 pt-0.5">
                  Commission Ref Code: <span className="text-[#A6C498]">{selectedExcursion.token}</span>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ================= FLOATING GM PORTAL BADGE (BOTTOM-RIGHT) ================= */}
      <div className="absolute bottom-6 right-6 z-[1100]">
        <button
          onClick={() => setIsAdminModalOpen(true)}
          className="px-3.5 py-2 rounded-full bg-[#1A231C]/80 hover:bg-[#1A231C] text-white/80 hover:text-white text-xs font-mono border border-white/15 backdrop-blur-xl shadow-2xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
          title="Open GM Operations Console (Shortcut: 'E' or ?admin=true)"
        >
          <Settings className="w-3.5 h-3.5 text-[#88A878]" />
          <span>GM Portal</span>
        </button>
      </div>

      {/* ================= ADMIN & COMMISSION MODAL ================= */}
      <KKAdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        pins={estatePins}
        onUpdatePinCoords={handleUpdatePinCoords}
        isCalibrating={isCalibrating}
        onToggleCalibration={() => setIsCalibrating((prev) => !prev)}
      />

    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<MapLoader text="Initializing Kahanda Kanda..." />}>
      <HomeContent />
    </Suspense>
  );
}
