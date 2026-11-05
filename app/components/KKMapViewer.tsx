'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { MapContainer, ImageOverlay, Marker, Tooltip, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

export interface KKPin {
  id: string;
  number?: number;
  name: string;
  tag: 'Master Suite' | 'Pool Suite' | 'Private Pool' | 'Tea Suite' | 'Dining' | 'Relax' | 'Wellness' | 'Cocktails' | 'Estate';
  coords: [number, number]; // [Y, X] in Leaflet CRS.Simple (0 to 7086, 0 to 9803)
  desc: string;
  highlights?: string[];
  specs?: string;
  image?: string;
}

export const KK_DEFAULT_PINS: KKPin[] = [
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
  // Additional key points around estate
  {
    id: 'tea-plantation',
    number: 9,
    name: 'Organic Tea Plantation',
    tag: 'Estate',
    coords: [2800, 3200],
    desc: '12 rolling acres of hand-plucked low-grown Ceylon tea with peaceful guided walking trails.',
    specs: '12 Rolling Acres • Low-Country Ceylon Camellia Sinensis',
    highlights: ['Morning harvesting experience', 'Plucking basket demonstration'],
  },
  {
    id: 'peacock-suite',
    number: 10,
    name: 'Peacock Suite',
    tag: 'Master Suite',
    coords: [3900, 4700],
    desc: 'Secluded luxury suite overlooking the natural peacock haven and bamboo groves.',
    specs: 'Private Verandah • Peacock Reserve View',
    highlights: ['Floor-to-ceiling glass doors', 'Freestanding copper tub'],
  },
  {
    id: 'mango-house',
    number: 11,
    name: 'Mango House',
    tag: 'Pool Suite',
    coords: [3300, 5300],
    desc: 'Two-bedroom family villa framed by mature mango trees with private plunge garden.',
    specs: '2 Bedrooms • Family Villa • Plunge Garden',
    highlights: ['Large family lounge', 'Shaded mango grove dining'],
  },
  {
    id: 'arrival-pavilion',
    number: 12,
    name: 'Arrival Courtyard & Concierge',
    tag: 'Estate',
    coords: [2000, 4600],
    desc: 'Welcoming courtyard with cold scented towels, king coconut water, and guest valet.',
    specs: '24/7 Concierge Desk • Buggy Station • Valet',
    highlights: ['Cold lemongrass towel greeting', 'Private buggy dispatch'],
  },
];

export const TAG_COLORS: Record<KKPin['tag'], { bg: string; text: string; border: string }> = {
  'Master Suite': { bg: 'bg-[#C5A880]/20', text: 'text-[#E5D5B8]', border: 'border-[#C5A880]/40' },
  'Pool Suite': { bg: 'bg-[#88A878]/25', text: 'text-[#C5DCBA]', border: 'border-[#88A878]/50' },
  'Private Pool': { bg: 'bg-teal-500/20', text: 'text-teal-200', border: 'border-teal-500/40' },
  'Tea Suite': { bg: 'bg-emerald-600/25', text: 'text-emerald-200', border: 'border-emerald-500/40' },
  'Dining': { bg: 'bg-amber-500/20', text: 'text-amber-200', border: 'border-amber-500/40' },
  'Relax': { bg: 'bg-sky-500/20', text: 'text-sky-200', border: 'border-sky-500/40' },
  'Wellness': { bg: 'bg-rose-500/20', text: 'text-rose-200', border: 'border-rose-500/40' },
  'Cocktails': { bg: 'bg-purple-500/20', text: 'text-purple-200', border: 'border-purple-500/40' },
  'Estate': { bg: 'bg-lime-600/20', text: 'text-lime-200', border: 'border-lime-500/40' },
};

// Map click listener for calibration mode
function MapCalibrationHandler({
  isCalibrating,
  onCoordinateClick,
}: {
  isCalibrating: boolean;
  onCoordinateClick: (coords: [number, number]) => void;
}) {
  useMapEvents({
    click(e) {
      if (isCalibrating) {
        const y = Math.round(e.latlng.lat);
        const x = Math.round(e.latlng.lng);
        console.log(`[KK Map Calibration] Clicked Coords: [${y}, ${x}]`);
        onCoordinateClick([y, x]);
      }
    },
  });
  return null;
}

interface KKMapViewerProps {
  pins?: KKPin[];
  selectedPinId: string | null;
  onSelectPin: (pin: KKPin) => void;
  isCalibrating: boolean;
  onCoordinateClick?: (coords: [number, number]) => void;
  activeFilter?: string | null;
}

export default function KKMapViewer({
  pins = KK_DEFAULT_PINS,
  selectedPinId,
  onSelectPin,
  isCalibrating,
  onCoordinateClick = () => {},
  activeFilter = null,
}: KKMapViewerProps) {
  // Native dimensions of the high-res map
  const imageWidth = 9803;
  const imageHeight = 7086;
  const bounds: [[number, number], [number, number]] = useMemo(
    () => [[0, 0], [imageHeight, imageWidth]],
    [imageHeight, imageWidth]
  );

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter pins if category selected
  const displayedPins = useMemo(() => {
    if (!activeFilter || activeFilter === 'All') return pins;
    return pins.filter(p => p.tag === activeFilter);
  }, [pins, activeFilter]);

  // Create custom HTML icons with elegant green tea estate styling
  const createCustomIcon = (pin: KKPin, isSelected: boolean) => {
    const isSpecial = pin.tag === 'Master Suite' || pin.tag === 'Private Pool';
    const baseColor = isSpecial ? '#C5A880' : '#88A878';
    const tagBorder = isSelected ? '#FFFFFF' : baseColor;

    const html = `
      <div class="relative flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-125" style="transform: translate(-50%, -50%);">
        ${
          isSelected
            ? `<div class="absolute w-12 h-12 rounded-full border-2 border-white marker-ring-anim"></div>`
            : ''
        }
        <div class="w-8 h-8 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-md transition-all duration-300 ${
          isSelected
            ? 'bg-[#1A231C] text-white ring-4 ring-[#88A878] scale-110 shadow-[0_0_20px_rgba(136,168,120,0.8)]'
            : 'bg-[#1A231C]/90 text-[#E5D5B8] hover:bg-[#253328]'
        }" style="border: 2px solid ${tagBorder};">
          <span class="text-xs font-serif font-bold tracking-tight">${pin.number || '•'}</span>
        </div>
        <div class="absolute -bottom-5 whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-sans font-medium bg-[#1A231C]/90 backdrop-blur-md border border-white/20 text-[#F3F4F1] shadow-lg pointer-events-none">
          ${pin.name}
        </div>
      </div>
    `;

    return L.divIcon({
      className: 'custom-kk-pin',
      html,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
  };

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#1A231C] text-[#88A878]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-[#88A878] border-t-transparent rounded-full animate-spin" />
          <span className="font-serif tracking-widest text-sm text-[#E5D5B8]">LOADING ESTATE MASTERPLAN...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#1A231C] overflow-hidden">
      <MapContainer
        crs={L.CRS.Simple}
        bounds={bounds}
        maxBounds={bounds}
        maxBoundsViscosity={1.0}
        minZoom={-3.0}
        maxZoom={1.5}
        zoomSnap={0.25}
        center={[imageHeight / 2, imageWidth / 2]}
        zoom={-1.5}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        zoomControl={false}
      >
        <ImageOverlay url="/map.jpg" bounds={bounds} />

        <MapCalibrationHandler
          isCalibrating={isCalibrating}
          onCoordinateClick={onCoordinateClick}
        />

        {displayedPins.map((pin) => (
          <Marker
            key={pin.id}
            position={pin.coords}
            icon={createCustomIcon(pin, selectedPinId === pin.id)}
            eventHandlers={{
              click: () => onSelectPin(pin),
            }}
          >
            <Tooltip
              direction="top"
              offset={[0, -20]}
              opacity={0.95}
              className="kk-tooltip"
            >
              <div className="p-1">
                <p className="font-serif font-semibold text-xs text-[#1A231C]">{pin.name}</p>
                <p className="text-[10px] text-[#4A5D4E]">{pin.tag}</p>
              </div>
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>

      {/* Calibration Mode HUD */}
      {isCalibrating && (
        <div className="absolute top-20 left-4 z-[1000] px-4 py-2.5 rounded-xl bg-amber-500/90 text-black font-mono text-xs shadow-2xl backdrop-blur-md flex items-center gap-2 border border-amber-300 animate-pulse">
          <div className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
          <span>CALIBRATION MODE ACTIVE — Click anywhere on masterplan to capture [Y, X]</span>
        </div>
      )}
    </div>
  );
}
