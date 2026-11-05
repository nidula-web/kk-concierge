'use client';

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';

export interface KKExcursion {
  id: string;
  emoji: string;
  name: string;
  category: 'Sister Property' | 'Lake & Wildlife' | 'Culture & Heritage' | 'Tea Heritage' | 'Ocean & Surf' | 'Home Base';
  time: string;
  distance: string;
  coords: [number, number]; // [lat, lng]
  desc: string;
  token: string;
  highlights: string[];
}

export const KK_EXCURSIONS: KKExcursion[] = [
  {
    id: 'kk-home',
    emoji: '🏡',
    name: 'Kahanda Kanda (You Are Here)',
    category: 'Home Base',
    time: 'On Site',
    distance: '0 km',
    coords: [6.0076, 80.3444],
    desc: 'Boutique 12-acre hill-perched working tea estate overlooking Koggala Lake. Sanctuary of tranquility and refined dining.',
    token: 'KK-HOME-BASE',
    highlights: ['Living Pavilion Dining', '20m Infinity Lap Pool', 'Ayurvedic Spa Sanctuary'],
  },
  {
    id: 'kk-beach',
    emoji: '🏖️',
    name: 'KK Beach & Ocean Club',
    category: 'Sister Property',
    time: '15 mins drive',
    distance: '8.4 km',
    coords: [5.9922, 80.3015],
    desc: 'Complimentary private transfer to our sister beachfront retreat in Habaraduwa for ocean swimming, daybeds, and fresh seafood.',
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

// Helper to center on selected excursion
function MapRecenter({ coords }: { coords: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.flyTo(coords, 14, { duration: 1.2 });
    }
  }, [coords, map]);
  return null;
}

interface KKCoastMapProps {
  selectedId: string | null;
  onSelectExcursion: (item: KKExcursion) => void;
}

export default function KKCoastMap({ selectedId, onSelectExcursion }: KKCoastMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const selectedItem = KK_EXCURSIONS.find((e) => e.id === selectedId);

  const createExcursionIcon = (item: KKExcursion, isSelected: boolean) => {
    const isHome = item.id === 'kk-home';
    const borderColor = isHome ? '#C5A880' : '#88A878';

    const html = `
      <div class="relative flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-125" style="transform: translate(-50%, -50%);">
        ${
          isSelected
            ? `<div class="absolute w-14 h-14 rounded-full border-2 border-white marker-ring-anim"></div>`
            : ''
        }
        <div class="w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-2xl backdrop-blur-md transition-all duration-300 ${
          isSelected
            ? 'bg-[#1A231C] ring-4 ring-[#88A878] scale-110 shadow-[0_0_25px_rgba(136,168,120,0.9)]'
            : isHome
            ? 'bg-[#1A231C] ring-2 ring-[#C5A880]'
            : 'bg-[#1A231C]/90 hover:bg-[#253328]'
        }" style="border: 2px solid ${borderColor};">
          <span>${item.emoji}</span>
        </div>
        <div class="absolute -bottom-6 whitespace-nowrap px-2.5 py-0.5 rounded-full text-[11px] font-sans font-medium bg-[#1A231C]/95 backdrop-blur-md border border-white/20 text-[#F3F4F1] shadow-xl pointer-events-none">
          ${item.name.replace(/ \(.*?\)/, '')}
        </div>
      </div>
    `;

    return L.divIcon({
      className: 'custom-coast-pin',
      html,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });
  };

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#1A231C] text-[#88A878]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-[#88A878] border-t-transparent rounded-full animate-spin" />
          <span className="font-serif tracking-widest text-sm text-[#E5D5B8]">LOADING SOUTH COAST GPS MAP...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#1A231C] overflow-hidden">
      <MapContainer
        center={[6.0100, 80.2900]}
        zoom={12}
        minZoom={10}
        maxZoom={16}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        zoomControl={false}
      >
        {/* Esri Dark Gray Base Layer (Free, no key needed) */}
        <TileLayer
          attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
          maxZoom={16}
        />

        {/* Esri Dark Gray Reference Layer (Roads, Town Names & Labels) */}
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}"
          maxZoom={16}
          pane="tilePane"
        />

        <MapRecenter coords={selectedItem ? selectedItem.coords : null} />

        {KK_EXCURSIONS.map((item) => (
          <Marker
            key={item.id}
            position={item.coords}
            icon={createExcursionIcon(item, selectedId === item.id)}
            eventHandlers={{
              click: () => onSelectExcursion(item),
            }}
          >
            <Tooltip direction="top" offset={[0, -20]} opacity={0.95}>
              <div className="p-1 text-center">
                <p className="font-serif font-bold text-xs text-[#1A231C]">{item.emoji} {item.name}</p>
                <p className="text-[10px] text-[#4A5D4E]">{item.time} • {item.distance}</p>
              </div>
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
