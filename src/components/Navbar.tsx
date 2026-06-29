import React, { useState } from "react";
import { ShoppingBag, Search, Menu, X, Sparkle, Settings } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  onChangeTab: (tab: string, arg?: any) => void;
  onSearch: (term: string) => void;
  creatorMode: boolean;
  showAdminEntry?: boolean;
}

export default function Navbar({ currentTab, onChangeTab, onSearch, creatorMode, showAdminEntry }: NavbarProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
    onChangeTab("categories");
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "categories", label: "Browse Categories" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact Us" }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-100 shadow-sm transition-all duration-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div 
          onClick={() => onChangeTab("home")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="bg-red-500 text-white p-2 rounded-xl group-hover:bg-red-600 transition-colors shadow-sm">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-slate-900">
            Helpy<span className="text-red-500 font-bold group-hover:text-red-600 transition-colors">Hands</span>
            <span className="text-[10px] uppercase tracking-wider font-mono bg-zinc-100 text-zinc-600 px-1.5 py-0.5 rounded ml-1.5 font-bold">
              Affiliate
            </span>
          </span>
        </div>

        {/* Global Search Bar (Desktop) */}
        <form 
          onSubmit={handleSearchSubmit}
          className="hidden md:flex items-center relative max-w-sm w-full"
        >
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search deals, models, tools..."
            className="w-full bg-zinc-50 hover:bg-zinc-100 focus:bg-white border border-zinc-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-xl px-4 py-2 pl-10 text-xs text-zinc-800 transition-all outline-none"
          />
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5" />
          {searchTerm && (
            <button 
              type="button" 
              onClick={() => { setSearchTerm(""); onSearch(""); }}
              className="text-[10px] bg-zinc-200 text-zinc-600 rounded px-1.5 absolute right-2.5 font-sans font-medium"
            >
              clear
            </button>
          )}
        </form>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onChangeTab(item.id)}
                className={`text-xs font-semibold uppercase tracking-wider transition-all relative py-1 ${
                  currentTab === item.id 
                    ? "text-red-500" 
                    : "text-zinc-600 hover:text-black"
                }`}
              >
                {item.label}
                {currentTab === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {showAdminEntry && (
            <button
              onClick={() => onChangeTab("admin")}
              className={`flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                currentTab === "admin"
                  ? "bg-purple-600 border-purple-600 text-white shadow-md shadow-purple-500/25"
                  : creatorMode
                  ? "bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700"
                  : "bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-650"
              }`}
            >
              <Settings className={`w-3.5 h-3.5 ${creatorMode ? "text-purple-600" : "text-zinc-500"}`} />
              <span>Creator Panel</span>
              {creatorMode && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse ml-0.5" />
              )}
            </button>
          )}


          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden hover:bg-zinc-100 p-2 rounded-xl text-zinc-600 active:scale-95 transition-all"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-zinc-100 px-4 py-4 space-y-4 animate-fadeIn transition-all">
          <form onSubmit={handleSearchSubmit} className="flex relative w-full">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search trending tech and home..."
              className="w-full bg-zinc-50 border border-zinc-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-xl px-4 py-2.5 pl-10 text-xs"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
          </form>

          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    onChangeTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left font-bold text-sm px-3 py-2.5 rounded-xl transition-all ${
                    currentTab === item.id 
                      ? "bg-red-50 text-red-600" 
                      : "text-zinc-700 hover:bg-zinc-50"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
            {showAdminEntry && (
              <li className="border-t border-zinc-100 pt-2 mt-2">
                <button
                  onClick={() => {
                    onChangeTab("admin");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left font-bold text-sm px-3 py-2.5 rounded-xl transition-all flex items-center justify-between ${
                    currentTab === "admin"
                      ? "bg-purple-600 text-white font-extrabold"
                      : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>⚙️ Creator Panel</span>
                    {creatorMode && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    )}
                  </span>
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-purple-500 bg-purple-50/50 border border-purple-100/50 px-2 py-0.5 rounded">
                    {creatorMode ? "Live" : "Secure"}
                  </span>
                </button>
              </li>
            )}

          </ul>
        </div>
      )}
    </header>
  );
}
