"use client";

import { useState, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import { Property, MapBounds, Filters, SortOption } from "@/types/property";
import { properties as allProperties } from "@/data/properties";
import {
  filterProperties,
  sortProperties,
  DEFAULT_FILTERS,
} from "@/lib/utils";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import ListingSidebar from "@/components/ListingSidebar";
import PropertyDetail from "@/components/PropertyDetail";
import NeighborhoodPills from "@/components/NeighborhoodPills";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-surface-muted flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-3 border-border border-t-text-primary rounded-full animate-spin" />
        <p className="text-sm text-text-muted font-medium">Loading map...</p>
      </div>
    </div>
  ),
});

export default function HomePage() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortOption>("newest");
  const [mapBounds, setMapBounds] = useState<MapBounds | null>(null);
  const [searchOnMove, setSearchOnMove] = useState(true);
  const [hoveredPropertyId, setHoveredPropertyId] = useState<string | null>(
    null
  );
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null
  );
  const [flyToProperty, setFlyToProperty] = useState<Property | null>(null);
  const [flyToLocation, setFlyToLocation] = useState<{
    lat: number;
    lng: number;
    zoom: number;
  } | null>(null);
  const [showMobileList, setShowMobileList] = useState(false);

  const filteredProperties = useMemo(() => {
    const filtered = filterProperties(
      allProperties,
      filters,
      searchOnMove ? mapBounds : null
    );
    return sortProperties(filtered, sort);
  }, [filters, sort, mapBounds, searchOnMove]);

  const allFilteredProperties = useMemo(() => {
    const filtered = filterProperties(allProperties, filters, null);
    return sortProperties(filtered, sort);
  }, [filters, sort]);

  const handleBoundsChange = useCallback((bounds: MapBounds) => {
    setMapBounds(bounds);
  }, []);

  const handlePropertyClick = useCallback((property: Property) => {
    setSelectedProperty(property);
  }, []);

  const handlePropertyHover = useCallback((id: string | null) => {
    setHoveredPropertyId(id);
  }, []);

  const handleCardClick = useCallback((property: Property) => {
    setSelectedProperty(property);
    setFlyToProperty(property);
    setTimeout(() => setFlyToProperty(null), 1000);
  }, []);

  const handleNeighborhoodSelect = useCallback(
    (lat: number, lng: number, zoom: number) => {
      setFlyToLocation({ lat, lng, zoom });
      setTimeout(() => setFlyToLocation(null), 1500);
    },
    []
  );

  return (
    <div className="h-screen flex flex-col">
      <Header resultCount={filteredProperties.length} />
      <FilterBar
        filters={filters}
        onFilterChange={setFilters}
        sort={sort}
        onSortChange={setSort}
        resultCount={filteredProperties.length}
      />

      <div className="flex-1 flex overflow-hidden relative">
        {/* Sidebar - desktop */}
        <div className="hidden lg:block w-[420px] xl:w-[460px] border-r border-border flex-shrink-0 overflow-hidden">
          <div className="h-full flex flex-col">
            <div className="px-4 py-2.5 border-b border-border bg-white flex items-center justify-between">
              <p className="text-xs text-text-muted font-medium">
                <span className="font-bold text-text-primary">
                  {filteredProperties.length}
                </span>{" "}
                {searchOnMove ? "results in map area" : "total results"}
              </p>
            </div>
            <div className="flex-1 overflow-hidden">
              <ListingSidebar
                properties={filteredProperties}
                hoveredPropertyId={hoveredPropertyId}
                onHoverProperty={handlePropertyHover}
                onSelectProperty={handleCardClick}
                isLoading={false}
              />
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="flex-1 relative">
          <MapView
            properties={allFilteredProperties}
            hoveredPropertyId={hoveredPropertyId}
            selectedPropertyId={selectedProperty?.id ?? null}
            onBoundsChange={handleBoundsChange}
            onPropertyClick={handlePropertyClick}
            onPropertyHover={handlePropertyHover}
            flyToProperty={flyToProperty}
            flyToLocation={flyToLocation}
          />

          {/* Search as I move toggle */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[400]">
            <button
              onClick={() => setSearchOnMove(!searchOnMove)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold shadow-lg transition-all flex items-center gap-2 border ${
                searchOnMove
                  ? "bg-white text-text-primary border-border hover:shadow-xl"
                  : "bg-text-primary text-white border-text-primary hover:bg-gray-800"
              }`}
            >
              <div
                className={`w-8 h-[18px] rounded-full relative transition-colors ${
                  searchOnMove ? "bg-text-primary" : "bg-gray-400"
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full bg-white absolute top-[2px] transition-transform ${
                    searchOnMove ? "translate-x-[16px]" : "translate-x-[2px]"
                  }`}
                />
              </div>
              Search as I move the map
            </button>
          </div>

          {/* Neighborhood quick-jump */}
          <NeighborhoodPills onSelect={handleNeighborhoodSelect} />

          {/* Mobile toggle */}
          <div className="lg:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-[400]">
            <button
              onClick={() => setShowMobileList(!showMobileList)}
              className="px-5 py-3 bg-text-primary text-white rounded-full text-sm font-bold shadow-xl hover:bg-gray-800 transition-colors flex items-center gap-2"
            >
              {showMobileList ? (
                <>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 6.75V15m0 0l-3-3m3 3l3-3"
                    />
                  </svg>
                  Show Map
                </>
              ) : (
                <>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                    />
                  </svg>
                  List ({filteredProperties.length})
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile list overlay */}
        {showMobileList && (
          <div className="lg:hidden absolute inset-0 bg-white z-[300] overflow-hidden flex flex-col animate-slide-up">
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
              <p className="text-sm font-bold">
                {filteredProperties.length} rentals
              </p>
              <button
                onClick={() => setShowMobileList(false)}
                className="text-sm text-primary-600 font-semibold"
              >
                Map
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <ListingSidebar
                properties={filteredProperties}
                hoveredPropertyId={hoveredPropertyId}
                onHoverProperty={handlePropertyHover}
                onSelectProperty={handleCardClick}
                isLoading={false}
              />
            </div>
          </div>
        )}
      </div>

      {/* Property detail modal */}
      {selectedProperty && (
        <PropertyDetail
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          similarProperties={allFilteredProperties
            .filter(
              (p) =>
                p.id !== selectedProperty.id &&
                (p.neighborhood === selectedProperty.neighborhood ||
                  Math.abs(p.price - selectedProperty.price) < 1000)
            )
            .slice(0, 4)}
          onSelectSimilar={(p) => {
            setSelectedProperty(p);
            setFlyToProperty(p);
            setTimeout(() => setFlyToProperty(null), 1000);
          }}
        />
      )}
    </div>
  );
}
