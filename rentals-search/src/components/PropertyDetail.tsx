"use client";

import { useState, useCallback } from "react";
import { Property } from "@/types/property";
import {
  formatPrice,
  bedroomLabel,
  bathroomLabel,
  formatDate,
  daysAgo,
} from "@/lib/utils";
import {
  XIcon,
  HeartIcon,
  HeartFilledIcon,
  ShareIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PhoneIcon,
  CalendarIcon,
  MapPinIcon,
  PetIcon,
  ParkingIcon,
} from "./Icons";

interface PropertyDetailProps {
  property: Property;
  onClose: () => void;
  similarProperties?: Property[];
  onSelectSimilar?: (property: Property) => void;
}

export default function PropertyDetail({
  property,
  onClose,
  similarProperties = [],
  onSelectSimilar,
}: PropertyDetailProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  const nextImage = useCallback(() => {
    setImageIndex((i) => (i + 1) % property.images.length);
  }, [property.images.length]);

  const prevImage = useCallback(() => {
    setImageIndex(
      (i) => (i - 1 + property.images.length) % property.images.length
    );
  }, [property.images.length]);

  const propertyTypeLabel =
    property.propertyType.charAt(0).toUpperCase() +
    property.propertyType.slice(1);

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-slide-up mx-4">
        {/* Header */}
        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
          >
            <XIcon className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFavorited((f) => !f)}
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
            >
              {isFavorited ? (
                <HeartFilledIcon className="w-5 h-5 text-red-500" />
              ) : (
                <HeartIcon className="w-5 h-5 text-text-secondary" />
              )}
            </button>
            <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg">
              <ShareIcon className="w-5 h-5 text-text-secondary" />
            </button>
          </div>
        </div>

        {/* Image gallery */}
        <div className="relative aspect-[16/9] bg-surface-muted">
          <img
            src={property.images[imageIndex]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Image counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full text-white text-xs font-semibold">
            {imageIndex + 1} / {property.images.length}
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[50vh] custom-scrollbar">
          <div className="p-6">
            {/* Price and title */}
            <div className="flex items-start justify-between mb-1">
              <div>
                <h2 className="text-2xl font-bold">
                  {formatPrice(property.price)}
                  <span className="text-text-muted font-medium text-base">
                    /mo
                  </span>
                </h2>
              </div>
              <span className="px-3 py-1 bg-surface-muted rounded-lg text-xs font-bold uppercase tracking-wider text-text-secondary">
                {propertyTypeLabel}
              </span>
            </div>

            <h3 className="text-lg font-semibold mb-1">{property.title}</h3>

            <div className="flex items-center gap-1.5 text-sm text-text-secondary mb-4">
              <MapPinIcon className="w-4 h-4 text-text-muted" />
              {property.address}, {property.neighborhood}, {property.city},{" "}
              {property.state} {property.zip}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-surface-muted rounded-xl">
                <div className="text-lg font-bold">
                  {bedroomLabel(property.bedrooms)}
                </div>
                <div className="text-[11px] text-text-muted font-medium">
                  Bedrooms
                </div>
              </div>
              <div className="text-center p-3 bg-surface-muted rounded-xl">
                <div className="text-lg font-bold">
                  {bathroomLabel(property.bathrooms)}
                </div>
                <div className="text-[11px] text-text-muted font-medium">
                  Bathrooms
                </div>
              </div>
              <div className="text-center p-3 bg-surface-muted rounded-xl">
                <div className="text-lg font-bold">
                  {property.sqft.toLocaleString()}
                </div>
                <div className="text-[11px] text-text-muted font-medium">
                  Sq Ft
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h4 className="text-sm font-bold mb-2">About this place</h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="mb-6">
              <h4 className="text-sm font-bold mb-3">Amenities</h4>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="px-3 py-1.5 bg-surface-muted rounded-lg text-xs font-semibold text-text-secondary"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="flex items-center gap-2.5 p-3 bg-surface-muted rounded-xl">
                <PetIcon
                  className={`w-5 h-5 ${
                    property.petFriendly
                      ? "text-emerald-600"
                      : "text-text-muted"
                  }`}
                />
                <div>
                  <div className="text-xs font-semibold">
                    {property.petFriendly ? "Pet Friendly" : "No Pets"}
                  </div>
                  <div className="text-[10px] text-text-muted">Pet Policy</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 bg-surface-muted rounded-xl">
                <ParkingIcon className="w-5 h-5 text-text-secondary" />
                <div>
                  <div className="text-xs font-semibold capitalize">
                    {property.parking === "none"
                      ? "No Parking"
                      : property.parking}
                  </div>
                  <div className="text-[10px] text-text-muted">Parking</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 bg-surface-muted rounded-xl">
                <CalendarIcon className="w-5 h-5 text-text-secondary" />
                <div>
                  <div className="text-xs font-semibold">
                    {formatDate(property.availableDate)}
                  </div>
                  <div className="text-[10px] text-text-muted">Move-in</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 bg-surface-muted rounded-xl">
                <svg
                  className="w-5 h-5 text-text-secondary"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
                  />
                </svg>
                <div>
                  <div className="text-xs font-semibold capitalize">
                    {property.laundry === "none"
                      ? "No Laundry"
                      : property.laundry.replace("-", " ")}
                  </div>
                  <div className="text-[10px] text-text-muted">Laundry</div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="border-t border-border pt-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold">{property.contactName}</div>
                  <div className="text-xs text-text-muted">
                    {daysAgo(property.listed)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${property.contactPhone}`}
                    className="flex items-center gap-2 px-5 py-2.5 bg-text-primary text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors"
                  >
                    <PhoneIcon className="w-4 h-4" />
                    Contact
                  </a>
                </div>
              </div>
            </div>

            {/* Similar listings */}
            {similarProperties.length > 0 && (
              <div className="border-t border-border pt-5 mt-5">
                <h4 className="text-sm font-bold mb-3">Similar Listings Nearby</h4>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                  {similarProperties.map((sim) => (
                    <button
                      key={sim.id}
                      onClick={() => onSelectSimilar?.(sim)}
                      className="flex-shrink-0 w-[200px] rounded-xl border border-border overflow-hidden hover:shadow-md transition-shadow text-left"
                    >
                      <img
                        src={sim.images[0]}
                        alt={sim.title}
                        className="w-full h-[110px] object-cover"
                      />
                      <div className="p-2.5">
                        <div className="font-bold text-sm">
                          {formatPrice(sim.price)}
                          <span className="text-text-muted font-medium text-[10px]">
                            /mo
                          </span>
                        </div>
                        <p className="text-[11px] text-text-secondary truncate">
                          {sim.neighborhood}
                        </p>
                        <div className="flex items-center gap-1.5 text-[10px] text-text-muted mt-1">
                          <span>{bedroomLabel(sim.bedrooms)}</span>
                          <span className="w-0.5 h-0.5 rounded-full bg-border-strong" />
                          <span>{bathroomLabel(sim.bathrooms)}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
