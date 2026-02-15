import { Property, Filters, MapBounds, SortOption } from "@/types/property";

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (days < 0) return "Available now";
  if (days === 0) return "Available today";
  if (days === 1) return "Available tomorrow";
  if (days <= 7) return `Available in ${days} days`;

  return `Available ${date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })}`;
}

export function daysAgo(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "Listed today";
  if (days === 1) return "Listed yesterday";
  return `Listed ${days} days ago`;
}

export function bedroomLabel(bedrooms: number): string {
  if (bedrooms === 0) return "Studio";
  if (bedrooms === 1) return "1 Bed";
  return `${bedrooms} Beds`;
}

export function bathroomLabel(bathrooms: number): string {
  if (bathrooms === 1) return "1 Bath";
  return `${bathrooms} Baths`;
}

export function filterProperties(
  properties: Property[],
  filters: Filters,
  bounds: MapBounds | null
): Property[] {
  return properties.filter((p) => {
    if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
    if (filters.bedrooms !== null && p.bedrooms !== filters.bedrooms)
      return false;
    if (filters.bathrooms !== null && p.bathrooms < filters.bathrooms)
      return false;
    if (
      filters.propertyType !== "all" &&
      p.propertyType !== filters.propertyType
    )
      return false;
    if (filters.petFriendly === true && !p.petFriendly) return false;
    if (filters.parking !== "any" && p.parking !== filters.parking) return false;
    if (filters.laundry !== "any" && p.laundry !== filters.laundry) return false;

    if (bounds) {
      if (
        p.lat < bounds.south ||
        p.lat > bounds.north ||
        p.lng < bounds.west ||
        p.lng > bounds.east
      )
        return false;
    }

    return true;
  });
}

export function sortProperties(
  properties: Property[],
  sort: SortOption
): Property[] {
  const sorted = [...properties];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "newest":
      return sorted.sort(
        (a, b) =>
          new Date(b.listed).getTime() - new Date(a.listed).getTime()
      );
    case "sqft":
      return sorted.sort((a, b) => b.sqft - a.sqft);
    default:
      return sorted;
  }
}

export const DEFAULT_FILTERS: Filters = {
  minPrice: 0,
  maxPrice: 10000,
  bedrooms: null,
  bathrooms: null,
  propertyType: "all",
  petFriendly: null,
  parking: "any",
  laundry: "any",
};

export const LA_CENTER = { lat: 34.0522, lng: -118.2437 };
export const DEFAULT_ZOOM = 11;
