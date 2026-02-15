"use client";

import { SearchIcon, HomeIcon } from "./Icons";

interface HeaderProps {
  resultCount: number;
}

export default function Header({ resultCount }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-border flex items-center px-4 lg:px-6 z-50 relative">
      <div className="flex items-center gap-3 mr-6">
        <div className="w-9 h-9 bg-text-primary rounded-xl flex items-center justify-center">
          <HomeIcon className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight hidden sm:block">
          RentScout
        </span>
      </div>

      <div className="flex-1 max-w-xl">
        <div className="relative">
          <SearchIcon className="w-4.5 h-4.5 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Los Angeles, CA"
            className="w-full pl-10 pr-4 py-2.5 bg-surface-muted rounded-xl text-sm font-medium placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:bg-white transition-all"
            readOnly
          />
        </div>
      </div>

      <div className="ml-4 flex items-center gap-3">
        <span className="text-sm text-text-secondary font-medium hidden md:block">
          <span className="font-bold text-text-primary">{resultCount}</span>{" "}
          rentals
        </span>
      </div>
    </header>
  );
}
