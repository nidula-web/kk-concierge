'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { MapContainer, ImageOverlay, Marker, Tooltip, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { KKPin, KKTag, KK_DEFAULT_PINS } from '../data/kkPins';
export type { KKPin, KKTag };
export { KK_DEFAULT_PINS };

export const TAG_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'Master Suite': { bg: 'bg-[#C5A880]/20', text: 'text-[#E5D5B8]', border: 'border-[#C5A880]/50' },
  'Pool Suite': { bg: 'bg-[#88A878]/25', text: 'text-[#C5DCBA]', border: 'border-[#88A878]/50' },
  'Private Pool': { bg: 'bg-teal-500/20', text: 'text-teal-200', border: 'border-teal-500/50' },
  'Tea Suite': { bg: 'bg-emerald-600/25', text: 'text-emerald-200', border: 'border-emerald-500/50' },
  'Dining': { bg: 'bg-amber-500/20', text: 'text-amber-200', border: 'border-amber-500/50' },
  'Relax': { bg: 'bg-sky-500/20', text: 'text-sky-200', border: 'border-sky-500/50' },
  'Wellness': { bg: 'bg-rose-500/20', text: 'text-rose-200', border: 'border-rose-500/50' },
  'Cocktails': { bg: 'bg-purple-500/20', text: 'text-purple-200', border: 'border-purple-500/50' },
  'Service': { bg: 'bg-slate-500/20', text: 'text-slate-200', border: 'border-slate-500/50' },
  'Estate': { bg: 'bg-lime-600/20', text: 'text-lime-200', border: 'border-lime-500/50' },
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

  // Filter pins based on category or tag
  const displayedPins = useMemo(() => {
    if (!activeFilter || activeFilter === 'All') return pins;
    return pins.filter(
      (p) => p.category === activeFilter || p.tag === activeFilter
    );
  }, [pins, activeFilter]);

  // Create custom HTML icons with elegant numbered badges matching resort map legend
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
          <span class="text-xs font-serif font-bold tracking-tight">${pin.num || pin.number || '•'}</span>
        </div>
        <div class="absolute -bottom-5 whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-sans font-medium bg-[#1A231C]/90 backdrop-blur-md border border-white/20 text-[#F3F4F1] shadow-lg pointer-events-none">
          ${pin.title || pin.name}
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
                <p className="font-serif font-semibold text-xs text-[#1A231C]">{pin.num}. {pin.title || pin.name}</p>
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
