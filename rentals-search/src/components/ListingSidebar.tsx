"use client";

import { useRef, useEffect } from "react";
import { Property } from "@/types/property";
import PropertyCard from "./PropertyCard";

interface ListingSidebarProps {
  properties: Property[];
  hoveredPropertyId: string | null;
  onHoverProperty: (id: string | null) => void;
  onSelectProperty: (property: Property) => void;
  isLoading: boolean;
}

export default function ListingSidebar({
  properties,
  hoveredPropertyId,
  onHoverProperty,
  onSelectProperty,
  isLoading,
}: ListingSidebarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll highlighted card into view
  useEffect(() => {
    if (!hoveredPropertyId || !scrollRef.current) return;
    const card = scrollRef.current.querySelector(
      `[data-property-id="${hoveredPropertyId}"]`
    );
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [hoveredPropertyId]);

  if (isLoading) {
    return (
      <div className="p-4 space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-2xl overflow-hidden border border-border">
            <div className="aspect-[16/10] skeleton" />
            <div className="p-4 space-y-3">
              <div className="h-5 w-24 skeleton rounded" />
              <div className="h-3.5 w-48 skeleton rounded" />
              <div className="h-3 w-36 skeleton rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="w-16 h-16 bg-surface-muted rounded-2xl flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-text-muted"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
        </div>
        <h3 className="text-base font-bold mb-1">No rentals found</h3>
        <p className="text-sm text-text-muted max-w-[240px]">
          Try adjusting your filters or zooming out on the map to see more
          results.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      className="overflow-y-auto h-full custom-scrollbar p-4 space-y-3"
    >
      {properties.map((property) => (
        <div key={property.id} data-property-id={property.id}>
          <PropertyCard
            property={property}
            isHighlighted={hoveredPropertyId === property.id}
            onHover={onHoverProperty}
            onClick={onSelectProperty}
          />
        </div>
      ))}
    </div>
  );
}
