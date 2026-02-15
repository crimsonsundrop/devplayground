"use client";

import { MapPinIcon } from "./Icons";

interface Neighborhood {
  name: string;
  lat: number;
  lng: number;
  zoom: number;
}

const neighborhoods: Neighborhood[] = [
  { name: "Downtown LA", lat: 34.0488, lng: -118.2518, zoom: 14 },
  { name: "Silver Lake", lat: 34.0869, lng: -118.2607, zoom: 14 },
  { name: "Venice", lat: 33.9925, lng: -118.4784, zoom: 14 },
  { name: "Highland Park", lat: 34.1117, lng: -118.1951, zoom: 14 },
  { name: "Santa Monica", lat: 34.0163, lng: -118.4943, zoom: 14 },
  { name: "Los Feliz", lat: 34.1065, lng: -118.2919, zoom: 14 },
  { name: "West Hollywood", lat: 34.0938, lng: -118.3814, zoom: 14 },
  { name: "All LA", lat: 34.0522, lng: -118.2437, zoom: 11 },
];

interface NeighborhoodPillsProps {
  onSelect: (lat: number, lng: number, zoom: number) => void;
}

export default function NeighborhoodPills({ onSelect }: NeighborhoodPillsProps) {
  return (
    <div className="absolute bottom-4 left-4 right-16 z-[400] hidden lg:block">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {neighborhoods.map((n) => (
          <button
            key={n.name}
            onClick={() => onSelect(n.lat, n.lng, n.zoom)}
            className="px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-[11px] font-semibold text-text-secondary border border-white/50 shadow-md hover:bg-white hover:shadow-lg transition-all flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <MapPinIcon className="w-3 h-3 text-text-muted" />
            {n.name}
          </button>
        ))}
      </div>
    </div>
  );
}
