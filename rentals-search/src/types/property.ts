export interface Property {
  id: string;
  title: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  zip: string;
  lat: number;
  lng: number;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  propertyType: PropertyType;
  images: string[];
  description: string;
  amenities: string[];
  petFriendly: boolean;
  parking: ParkingType;
  laundry: LaundryType;
  availableDate: string;
  listed: string;
  contactName: string;
  contactPhone: string;
}

export type PropertyType = "apartment" | "house" | "condo" | "townhouse" | "studio";

export type ParkingType = "garage" | "street" | "driveway" | "none";

export type LaundryType = "in-unit" | "in-building" | "none";

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface Filters {
  minPrice: number;
  maxPrice: number;
  bedrooms: number | null;
  bathrooms: number | null;
  propertyType: PropertyType | "all";
  petFriendly: boolean | null;
  parking: ParkingType | "any";
  laundry: LaundryType | "any";
}

export type SortOption = "price-asc" | "price-desc" | "newest" | "sqft";
