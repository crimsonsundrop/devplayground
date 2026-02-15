"use client";

import { useState, useRef, useEffect } from "react";
import { Filters, PropertyType, SortOption } from "@/types/property";
import { formatPrice, DEFAULT_FILTERS } from "@/lib/utils";
import { FilterIcon, XIcon, SortIcon, CheckIcon } from "./Icons";

interface FilterBarProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  resultCount: number;
}

export default function FilterBar({
  filters,
  onFilterChange,
  sort,
  onSortChange,
  resultCount,
}: FilterBarProps) {
  const [showPriceDropdown, setShowPriceDropdown] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const priceRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (priceRef.current && !priceRef.current.contains(e.target as Node))
        setShowPriceDropdown(false);
      if (moreRef.current && !moreRef.current.contains(e.target as Node))
        setShowMoreFilters(false);
      if (sortRef.current && !sortRef.current.contains(e.target as Node))
        setShowSortDropdown(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeFilterCount = [
    filters.minPrice > 0 || filters.maxPrice < 10000,
    filters.bedrooms !== null,
    filters.bathrooms !== null,
    filters.propertyType !== "all",
    filters.petFriendly === true,
    filters.parking !== "any",
    filters.laundry !== "any",
  ].filter(Boolean).length;

  const bedroomOptions = [
    { label: "Any", value: null },
    { label: "Studio", value: 0 },
    { label: "1", value: 1 },
    { label: "2", value: 2 },
    { label: "3+", value: 3 },
  ];

  const bathroomOptions = [
    { label: "Any", value: null },
    { label: "1+", value: 1 },
    { label: "2+", value: 2 },
  ];

  const typeOptions: { label: string; value: PropertyType | "all" }[] = [
    { label: "All", value: "all" },
    { label: "Apartment", value: "apartment" },
    { label: "House", value: "house" },
    { label: "Condo", value: "condo" },
    { label: "Townhouse", value: "townhouse" },
    { label: "Studio", value: "studio" },
  ];

  const sortOptions: { label: string; value: SortOption }[] = [
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
    { label: "Newest Listed", value: "newest" },
    { label: "Largest", value: "sqft" },
  ];

  const priceLabel =
    filters.minPrice > 0 || filters.maxPrice < 10000
      ? `${formatPrice(filters.minPrice)} - ${formatPrice(filters.maxPrice)}`
      : "Price";

  const bedLabel =
    filters.bedrooms !== null
      ? filters.bedrooms === 0
        ? "Studio"
        : `${filters.bedrooms}+ Beds`
      : "Beds";

  return (
    <div className="flex items-center gap-2 px-4 lg:px-5 py-3 bg-white border-b border-border overflow-x-auto no-scrollbar">
      {/* Beds pills */}
      <div className="flex items-center gap-1.5 shrink-0">
        {bedroomOptions.map((opt) => (
          <button
            key={opt.label}
            onClick={() =>
              onFilterChange({ ...filters, bedrooms: opt.value })
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              filters.bedrooms === opt.value
                ? "bg-text-primary text-white border-text-primary"
                : "bg-white text-text-secondary border-border hover:border-border-strong"
            }`}
          >
            {opt.label === "Any" ? "Any Beds" : opt.label === "Studio" ? "Studio" : `${opt.value} Bed${opt.value !== 1 ? "s" : ""}`}
          </button>
        ))}
      </div>

      <div className="w-px h-6 bg-border shrink-0 mx-1" />

      {/* Price dropdown */}
      <div className="relative shrink-0" ref={priceRef}>
        <button
          onClick={() => setShowPriceDropdown(!showPriceDropdown)}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
            filters.minPrice > 0 || filters.maxPrice < 10000
              ? "bg-text-primary text-white border-text-primary"
              : "bg-white text-text-secondary border-border hover:border-border-strong"
          }`}
        >
          {priceLabel}
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={3}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 8.25l-7.5 7.5-7.5-7.5"
            />
          </svg>
        </button>
        {showPriceDropdown && (
          <div className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-xl border border-border p-5 z-50 w-72 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold">Price Range</span>
              <button
                onClick={() => {
                  onFilterChange({
                    ...filters,
                    minPrice: DEFAULT_FILTERS.minPrice,
                    maxPrice: DEFAULT_FILTERS.maxPrice,
                  });
                }}
                className="text-xs text-primary-600 font-semibold hover:text-primary-700"
              >
                Reset
              </button>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1">
                <label className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-1 block">
                  Min
                </label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      minPrice: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  step={100}
                  min={0}
                />
              </div>
              <span className="text-text-muted mt-5">—</span>
              <div className="flex-1">
                <label className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-1 block">
                  Max
                </label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      maxPrice: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  step={100}
                  min={0}
                />
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={10000}
              step={100}
              value={filters.maxPrice}
              onChange={(e) =>
                onFilterChange({
                  ...filters,
                  maxPrice: Number(e.target.value),
                })
              }
              className="w-full"
            />
            <div className="flex justify-between mt-1 text-[10px] text-text-muted font-medium">
              <span>$0</span>
              <span>$10,000</span>
            </div>
          </div>
        )}
      </div>

      {/* Property type pills */}
      <div className="relative shrink-0">
        <div className="flex items-center gap-1.5">
          {typeOptions.slice(0, 4).map((opt) => (
            <button
              key={opt.value}
              onClick={() =>
                onFilterChange({ ...filters, propertyType: opt.value })
              }
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all whitespace-nowrap ${
                filters.propertyType === opt.value
                  ? "bg-text-primary text-white border-text-primary"
                  : "bg-white text-text-secondary border-border hover:border-border-strong"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="w-px h-6 bg-border shrink-0 mx-1" />

      {/* More filters */}
      <div className="relative shrink-0" ref={moreRef}>
        <button
          onClick={() => setShowMoreFilters(!showMoreFilters)}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
            filters.petFriendly || filters.parking !== "any" || filters.laundry !== "any"
              ? "bg-text-primary text-white border-text-primary"
              : "bg-white text-text-secondary border-border hover:border-border-strong"
          }`}
        >
          <FilterIcon className="w-3.5 h-3.5" />
          More
          {activeFilterCount > 0 && (
            <span className="ml-0.5 w-4.5 h-4.5 rounded-full bg-primary-500 text-white text-[10px] font-bold flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>
        {showMoreFilters && (
          <div className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-xl border border-border p-5 z-50 w-72 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold">More Filters</span>
              <button
                onClick={() => {
                  onFilterChange({
                    ...filters,
                    petFriendly: null,
                    parking: "any",
                    laundry: "any",
                    bathrooms: null,
                  });
                }}
                className="text-xs text-primary-600 font-semibold hover:text-primary-700"
              >
                Reset
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-2 block">
                  Bathrooms
                </label>
                <div className="flex gap-1.5">
                  {bathroomOptions.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() =>
                        onFilterChange({ ...filters, bathrooms: opt.value })
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                        filters.bathrooms === opt.value
                          ? "bg-text-primary text-white border-text-primary"
                          : "bg-white text-text-secondary border-border hover:border-border-strong"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-2 block">
                  Pet Friendly
                </label>
                <button
                  onClick={() =>
                    onFilterChange({
                      ...filters,
                      petFriendly: filters.petFriendly ? null : true,
                    })
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                    filters.petFriendly
                      ? "bg-text-primary text-white border-text-primary"
                      : "bg-white text-text-secondary border-border hover:border-border-strong"
                  }`}
                >
                  {filters.petFriendly && <CheckIcon className="w-3 h-3" />}
                  Pets Allowed
                </button>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-2 block">
                  Laundry
                </label>
                <div className="flex gap-1.5 flex-wrap">
                  {(
                    [
                      { label: "Any", value: "any" },
                      { label: "In-Unit", value: "in-unit" },
                      { label: "In-Building", value: "in-building" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() =>
                        onFilterChange({ ...filters, laundry: opt.value })
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                        filters.laundry === opt.value
                          ? "bg-text-primary text-white border-text-primary"
                          : "bg-white text-text-secondary border-border hover:border-border-strong"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Clear all */}
      {activeFilterCount > 0 && (
        <button
          onClick={() => onFilterChange(DEFAULT_FILTERS)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 hover:text-red-600 hover:bg-red-50 transition-all flex items-center gap-1 shrink-0"
        >
          <XIcon className="w-3 h-3" />
          Clear
        </button>
      )}

      <div className="flex-1" />

      {/* Sort */}
      <div className="relative shrink-0" ref={sortRef}>
        <button
          onClick={() => setShowSortDropdown(!showSortDropdown)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-border text-text-secondary hover:border-border-strong transition-all flex items-center gap-1.5"
        >
          <SortIcon className="w-3.5 h-3.5" />
          Sort
        </button>
        {showSortDropdown && (
          <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-xl border border-border py-1.5 z-50 w-48 animate-fade-in">
            {sortOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  onSortChange(opt.value);
                  setShowSortDropdown(false);
                }}
                className={`w-full px-4 py-2 text-left text-xs font-medium hover:bg-surface-muted transition-colors flex items-center justify-between ${
                  sort === opt.value
                    ? "text-primary-600"
                    : "text-text-secondary"
                }`}
              >
                {opt.label}
                {sort === opt.value && <CheckIcon className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
