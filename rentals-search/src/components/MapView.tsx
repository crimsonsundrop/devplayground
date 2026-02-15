"use client";

import { useEffect, useRef, useCallback, useMemo } from "react";
import L from "leaflet";
import { Property, MapBounds } from "@/types/property";
import { formatPrice, LA_CENTER, DEFAULT_ZOOM } from "@/lib/utils";

interface MapViewProps {
  properties: Property[];
  hoveredPropertyId: string | null;
  selectedPropertyId: string | null;
  onBoundsChange: (bounds: MapBounds) => void;
  onPropertyClick: (property: Property) => void;
  onPropertyHover: (id: string | null) => void;
  flyToProperty: Property | null;
}

export default function MapView({
  properties,
  hoveredPropertyId,
  selectedPropertyId,
  onBoundsChange,
  onPropertyClick,
  onPropertyHover,
  flyToProperty,
}: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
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
      zoomControl: true,
      attributionControl: false,
    });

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

    // Emit initial bounds
    emitBounds(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [emitBounds]);

  // Manage markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const currentIds = new Set(properties.map((p) => p.id));
    const existing = markersRef.current;

    // Remove markers for properties no longer displayed
    existing.forEach((marker, id) => {
      if (!currentIds.has(id)) {
        marker.remove();
        existing.delete(id);
      }
    });

    // Add or update markers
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

      const marker = L.marker([property.lat, property.lng], { icon })
        .addTo(map)
        .on("click", () => onPropertyClick(property));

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
        if (marker.getElement()) {
          marker.getElement()!.style.zIndex = "1000";
        }
      } else {
        priceEl.classList.remove("active");
        if (marker.getElement()) {
          marker.getElement()!.style.zIndex = "";
        }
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

  return (
    <div ref={containerRef} className="w-full h-full" />
  );
}
