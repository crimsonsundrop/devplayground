"use client";

import { Property } from "@/types/property";
import { formatPrice, bedroomLabel, bathroomLabel } from "@/lib/utils";

interface MapPopupProps {
  property: Property;
}

export default function MapPopup({ property }: MapPopupProps) {
  const propertyTypeLabel =
    property.propertyType.charAt(0).toUpperCase() +
    property.propertyType.slice(1);

  return (
    <div className="w-[280px] cursor-pointer">
      <div className="relative">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-[160px] object-cover"
        />
        <div className="absolute top-2 left-2">
          <span className="px-2 py-0.5 bg-white/90 backdrop-blur-sm rounded-md text-[10px] font-bold uppercase tracking-wider">
            {propertyTypeLabel}
          </span>
        </div>
      </div>
      <div className="p-3">
        <div className="font-bold text-base mb-0.5">
          {formatPrice(property.price)}
          <span className="text-gray-400 font-medium text-xs">/mo</span>
        </div>
        <p className="text-xs text-gray-500 mb-1.5 truncate">
          {property.address}, {property.neighborhood}
        </p>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="font-semibold">{bedroomLabel(property.bedrooms)}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span className="font-semibold">{bathroomLabel(property.bathrooms)}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span className="font-semibold">{property.sqft.toLocaleString()} sqft</span>
        </div>
      </div>
    </div>
  );
}
