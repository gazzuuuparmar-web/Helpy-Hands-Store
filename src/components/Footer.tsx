import React from "react";
import { ShoppingBag, ChevronRight, Key, Shield, HelpCircle, Heart } from "lucide-react";

interface FooterProps {
  onChangeTab: (tab: string) => void;
  creatorMode: boolean;
  onToggleCreatorMode: () => void;
  showAdminEntry?: boolean;
}

export default function Footer({ onChangeTab, creatorMode, onToggleCreatorMode, showAdminEntry }: FooterProps) {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-zinc-300 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white cursor-pointer" onClick={() => onChangeTab("home")}>
            <div className="bg-red-500 p-2 rounded-xl text-white">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-lg tracking-tight">
              Helpy<span className="text-red-500 font-bold">Hands</span>
            </span>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
            We curate the highest-rated product reviews and verify customer specs to find active deals on major marketplaces, helping you save hours of shopping research.
          </p>
          <div className="pt-2 text-[11px] text-zinc-500 font-mono flex items-center gap-1.5 bg-slate-950/40 p-2 rounded-lg border border-slate-800/60 max-w-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
            Active Marketplaces: Amazon & more
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Quick Exploration</h4>
          <ul className="space-y-3 text-xs">
            {["home", "categories", "about"].map((tab) => (
              <li key={tab}>
                <button 
                  onClick={() => onChangeTab(tab)}
                  className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-all hover:translate-x-1"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-red-500" />
                  <span className="capitalize">{tab === "categories" ? "Browse Categories" : tab === "home" ? "Home Marketplace" : tab}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Support & Legal Columns */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Trust & Policies</h4>
          <ul className="space-y-3 text-xs">
            {[
              { id: "privacy", label: "Privacy Policy" },
              { id: "disclaimer", label: "Affiliate Disclaimer" },
              { id: "terms", label: "Terms of Service" }
            ].map((page) => (
              <li key={page.id}>
                <button 
                  onClick={() => onChangeTab(page.id)}
                  className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-all hover:translate-x-1"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-red-500" />
                  <span>{page.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Creator Hub Column, or Support/Trusted Badges block */}
        {showAdminEntry ? (
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Creator Hub</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Are you the owner? Toggle Creator Dashboard mode to manage your affiliate tags, edit products, update pricing, or view dashboard traffic stats.
            </p>
            <div className="pt-2">
              <button
                onClick={onToggleCreatorMode}
                className={`flex items-center justify-center gap-2 w-full text-xs font-bold py-2.5 px-4 rounded-xl border transition-all ${
                  creatorMode 
                    ? "bg-purple-600/10 border-purple-500/30 text-purple-400 hover:bg-purple-600/20" 
                    : "bg-slate-800 border-slate-700 text-zinc-300 hover:bg-slate-700"
                }`}
              >
                <Key className="w-3.5 h-3.5" />
                {creatorMode ? "Deactivate Creator Mode" : "Activate Creator Portal"}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Trusted Spec Curation</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Helpy Hands is a premium shopper companion. Our curation relies completely on independent specification tables and certified buyer review ratings.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-emerald-400 bg-slate-950/40 border border-slate-800/60 p-3 rounded-xl">
              <Shield className="w-4 h-4 shrink-0 text-emerald-500" />
              <span>100% Secure Outbound Links</span>
            </div>
          </div>
        )}

      </div>

      {/* Footer Bottom bar */}
      <div className="max-w-7xl mx-auto border-t border-slate-800/80 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p>© 2026 Helpy Hands Store. Built for elite content curation & customer savings.</p>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> in Portland
          </span>
          <span>•</span>
          <span className="text-[10px] bg-slate-950 text-emerald-400 font-mono px-2 py-0.5 rounded border border-slate-800">
            SSL SECURE 256-bit
          </span>
        </div>
      </div>
    </footer>
  );
}
