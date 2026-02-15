"use client";

import { useEffect, useRef, useCallback } from "react";
import L from "leaflet";
import { Property, MapBounds } from "@/types/property";
import {
  formatPrice,
  bedroomLabel,
  bathroomLabel,
  LA_CENTER,
  DEFAULT_ZOOM,
} from "@/lib/utils";

interface MapViewProps {
  properties: Property[];
  hoveredPropertyId: string | null;
  selectedPropertyId: string | null;
  onBoundsChange: (bounds: MapBounds) => void;
  onPropertyClick: (property: Property) => void;
  onPropertyHover: (id: string | null) => void;
  flyToProperty: Property | null;
  flyToLocation: { lat: number; lng: number; zoom: number } | null;
}

function buildPopupHTML(property: Property): string {
  const typeLabel =
    property.propertyType.charAt(0).toUpperCase() +
    property.propertyType.slice(1);
  return `
    <div style="width:280px;cursor:pointer;font-family:Inter,-apple-system,sans-serif;" data-popup-id="${property.id}">
      <div style="position:relative;">
        <img src="${property.images[0]}" alt="${property.title}" style="width:100%;height:160px;object-fit:cover;display:block;" />
        <div style="position:absolute;top:8px;left:8px;">
          <span style="padding:3px 8px;background:rgba(255,255,255,0.9);border-radius:6px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">${typeLabel}</span>
        </div>
      </div>
      <div style="padding:12px;">
        <div style="font-weight:700;font-size:16px;margin-bottom:2px;">
          ${formatPrice(property.price)}<span style="color:#94a3b8;font-weight:500;font-size:12px;">/mo</span>
        </div>
        <p style="font-size:12px;color:#64748b;margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
          ${property.address}, ${property.neighborhood}
        </p>
        <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#64748b;">
          <span style="font-weight:600;">${bedroomLabel(property.bedrooms)}</span>
          <span style="width:4px;height:4px;border-radius:50%;background:#cbd5e1;display:inline-block;"></span>
          <span style="font-weight:600;">${bathroomLabel(property.bathrooms)}</span>
          <span style="width:4px;height:4px;border-radius:50%;background:#cbd5e1;display:inline-block;"></span>
          <span style="font-weight:600;">${property.sqft.toLocaleString()} sqft</span>
        </div>
      </div>
    </div>
  `;
}

export default function MapView({
  properties,
  hoveredPropertyId,
  selectedPropertyId,
  onBoundsChange,
  onPropertyClick,
  onPropertyHover,
  flyToProperty,
  flyToLocation,
}: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const propertiesMapRef = useRef<Map<string, Property>>(new Map());
  const boundsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const emitBounds = useCallback(
    (map: L.Map) => {
      if (boundsTimeoutRef.current) clearTimeout(boundsTimeoutRef.current);
      boundsTimeoutRef.current = setTimeout(() => {
        const b = map.getBounds();
        onBoundsChange({
          north: b.getNorth(),
          south: b.getSouth(),
          east: b.getEast(),
          west: b.getWest(),
        });
      }, 200);
    },
    [onBoundsChange]
  );

  // Initialize map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [LA_CENTER.lat, LA_CENTER.lng],
      zoom: DEFAULT_ZOOM,
      zoomControl: false,
      attributionControl: false,
    });

    // Zoom control positioned top-right
    L.control.zoom({ position: "topright" }).addTo(map);

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      {
        maxZoom: 19,
        subdomains: "abcd",
      }
    ).addTo(map);

    L.control
      .attribution({ position: "bottomright", prefix: false })
      .addAttribution(
        '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
      )
      .addTo(map);

    map.on("moveend", () => emitBounds(map));
    map.on("zoomend", () => emitBounds(map));

    emitBounds(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [emitBounds]);

  // Keep properties ref up to date
  useEffect(() => {
    const pMap = new Map<string, Property>();
    properties.forEach((p) => pMap.set(p.id, p));
    propertiesMapRef.current = pMap;
  }, [properties]);

  // Manage markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const currentIds = new Set(properties.map((p) => p.id));
    const existing = markersRef.current;

    existing.forEach((marker, id) => {
      if (!currentIds.has(id)) {
        marker.remove();
        existing.delete(id);
      }
    });

    properties.forEach((property) => {
      if (existing.has(property.id)) return;

      const icon = L.divIcon({
        className: "",
        html: `<div class="price-marker" data-id="${property.id}">${formatPrice(
          property.price
        )}</div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const popup = L.popup({
        closeButton: false,
        maxWidth: 300,
        minWidth: 280,
        offset: [0, -8],
        className: "property-popup",
      }).setContent(buildPopupHTML(property));

      const marker = L.marker([property.lat, property.lng], { icon })
        .addTo(map)
        .bindPopup(popup);

      marker.on("click", () => {
        map.setView([property.lat, property.lng], map.getZoom(), {
          animate: true,
        });
      });

      marker.on("popupopen", () => {
        const popupEl = popup.getElement();
        if (popupEl) {
          const clickable = popupEl.querySelector(`[data-popup-id="${property.id}"]`);
          if (clickable) {
            clickable.addEventListener("click", () => {
              map.closePopup();
              onPropertyClick(property);
            });
          }
        }
      });

      const el = marker.getElement();
      if (el) {
        el.addEventListener("mouseenter", () => onPropertyHover(property.id));
        el.addEventListener("mouseleave", () => onPropertyHover(null));
      }

      existing.set(property.id, marker);
    });
  }, [properties, onPropertyClick, onPropertyHover]);

  // Highlight marker on hover
  useEffect(() => {
    markersRef.current.forEach((marker, id) => {
      const el = marker.getElement();
      if (!el) return;
      const priceEl = el.querySelector(".price-marker");
      if (!priceEl) return;

      if (id === hoveredPropertyId || id === selectedPropertyId) {
        priceEl.classList.add("active");
        el.style.zIndex = "1000";
      } else {
        priceEl.classList.remove("active");
        el.style.zIndex = "";
      }
    });
  }, [hoveredPropertyId, selectedPropertyId]);

  // Fly to property
  useEffect(() => {
    if (!flyToProperty || !mapRef.current) return;
    mapRef.current.flyTo([flyToProperty.lat, flyToProperty.lng], 15, {
      duration: 0.8,
    });
  }, [flyToProperty]);

  // Fly to location (for neighborhood quick jumps)
  useEffect(() => {
    if (!flyToLocation || !mapRef.current) return;
    mapRef.current.flyTo(
      [flyToLocation.lat, flyToLocation.lng],
      flyToLocation.zoom,
      { duration: 1 }
    );
  }, [flyToLocation]);

  return <div ref={containerRef} className="w-full h-full" />;
}
