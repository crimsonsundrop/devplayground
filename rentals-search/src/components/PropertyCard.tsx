"use client";

import { useState, useCallback } from "react";
import { Property } from "@/types/property";
import {
  formatPrice,
  bedroomLabel,
  bathroomLabel,
  daysAgo,
  formatDate,
} from "@/lib/utils";
import {
  HeartIcon,
  HeartFilledIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CalendarIcon,
} from "./Icons";

interface PropertyCardProps {
  property: Property;
  isHighlighted: boolean;
  onHover: (id: string | null) => void;
  onClick: (property: Property) => void;
}

export default function PropertyCard({
  property,
  isHighlighted,
  onHover,
  onClick,
}: PropertyCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  const nextImage = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setImageIndex((i) => (i + 1) % property.images.length);
    },
    [property.images.length]
  );

  const prevImage = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setImageIndex(
        (i) => (i - 1 + property.images.length) % property.images.length
      );
    },
    [property.images.length]
  );

  const toggleFavorite = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorited((f) => !f);
  }, []);

  const propertyTypeLabel =
    property.propertyType.charAt(0).toUpperCase() +
    property.propertyType.slice(1);

  return (
    <div
      className={`group cursor-pointer card-hover rounded-2xl overflow-hidden border transition-all ${
        isHighlighted
          ? "border-text-primary shadow-lg ring-1 ring-text-primary/10"
          : "border-border hover:border-border-strong"
      }`}
      onMouseEnter={() => onHover(property.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(property)}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
        <img
          src={property.images[imageIndex]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Navigation arrows */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white shadow-sm"
            >
              <ChevronLeftIcon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white shadow-sm"
            >
              <ChevronRightIcon className="w-3.5 h-3.5" />
            </button>
          </>
        )}

        {/* Image dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1">
            {property.images.map((_, i) => (
              <div
                key={i}
                className={`gallery-dot ${i === imageIndex ? "active" : ""}`}
              />
            ))}
          </div>
        )}

        {/* Favorite button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm"
        >
          {isFavorited ? (
            <HeartFilledIcon className="w-4 h-4 text-red-500" />
          ) : (
            <HeartIcon className="w-4 h-4 text-text-secondary" />
          )}
        </button>

        {/* Type badge */}
        <div className="absolute top-2.5 left-2.5">
          <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[10px] font-bold uppercase tracking-wider text-text-primary shadow-sm">
            {propertyTypeLabel}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-base leading-tight line-clamp-1">
            {formatPrice(property.price)}
            <span className="text-text-muted font-medium text-xs">/mo</span>
          </h3>
        </div>

        <p className="text-xs text-text-secondary font-medium mb-2 line-clamp-1">
          {property.address}, {property.neighborhood}
        </p>

        <div className="flex items-center gap-3 text-xs text-text-secondary mb-2.5">
          <span className="font-semibold">
            {bedroomLabel(property.bedrooms)}
          </span>
          <span className="w-1 h-1 rounded-full bg-border-strong" />
          <span className="font-semibold">
            {bathroomLabel(property.bathrooms)}
          </span>
          <span className="w-1 h-1 rounded-full bg-border-strong" />
          <span className="font-semibold">{property.sqft.toLocaleString()} sqft</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-text-muted">
            <CalendarIcon className="w-3 h-3" />
            {formatDate(property.availableDate)}
          </div>
          <span className="text-[10px] text-text-muted font-medium">
            {daysAgo(property.listed)}
          </span>
        </div>

        {/* Quick amenity tags */}
        {(property.petFriendly || property.laundry === "in-unit") && (
          <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
            {property.petFriendly && (
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md text-[10px] font-semibold">
                Pet Friendly
              </span>
            )}
            {property.laundry === "in-unit" && (
              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md text-[10px] font-semibold">
                In-Unit Laundry
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
