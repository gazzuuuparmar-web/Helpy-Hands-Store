import React from "react";
import { Product } from "../types";
import { Star, ExternalLink, Sparkles, Scale, Heart } from "lucide-react";
import { motion } from "motion/react";

interface ProductCardProps {
  key?: string;
  product: Product;
  onSelect: (product: Product) => void;
  onToggleCompare: (product: Product, e: React.MouseEvent) => void;
  isComparing: boolean;
  onToggleFavorite: (product: Product, e: React.MouseEvent) => void;
  isFavorite: boolean;
}

export default function ProductCard({ 
  product, 
  onSelect, 
  onToggleCompare, 
  isComparing,
  onToggleFavorite,
  isFavorite 
}: ProductCardProps) {
  // Render clean rating stars
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />);
      } else if (i === fullStars && hasHalf) {
        stars.push(<Star key={i} className="w-3.5 h-3.5 fill-amber-200 text-amber-400" />);
      } else {
        stars.push(<Star key={i} className="w-3.5 h-3.5 text-zinc-200" />);
      }
    }
    return stars;
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="bg-white rounded-3xl border border-zinc-100 hover:border-red-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group relative"
    >
      {/* Dynamic badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        <span className="text-[10px] tracking-wider uppercase bg-slate-900/90 text-white font-mono px-2 py-1 rounded-xl font-bold backdrop-blur-sm">
          {product.category}
        </span>
        {product.isHot && (
          <span className="text-[10px] tracking-wider uppercase bg-red-500 text-white font-bold px-2 py-1 rounded-xl flex items-center gap-1 shadow-sm">
            <Sparkles className="w-3 h-3 fill-current shrink-0" />
            Hot Deal
          </span>
        )}
      </div>

      {/* Heart Favorite / Compare Controls Overlay */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
        <button
          onClick={(e) => onToggleFavorite(product, e)}
          className={`p-2 rounded-xl border backdrop-blur-sm transition-all shadow-sm active:scale-90 ${
            isFavorite
              ? "bg-rose-50 border-rose-200 text-rose-500"
              : "bg-white/80 hover:bg-white border-zinc-200/80 text-zinc-500 hover:text-rose-500"
          }`}
          title="Save to favorites"
        >
          <Heart className={`w-3.5 h-3.5 ${isFavorite ? "fill-current" : ""}`} />
        </button>

        <button
          onClick={(e) => onToggleCompare(product, e)}
          className={`p-2 rounded-xl border backdrop-blur-sm transition-all shadow-sm active:scale-90 ${
            isComparing
              ? "bg-blue-50 border-blue-200 text-blue-600 font-bold"
              : "bg-white/80 hover:bg-white border-zinc-200/80 text-zinc-500 hover:text-blue-600"
          }`}
          title={isComparing ? "Remove from comparison list" : "Add to comparison list"}
        >
          <Scale className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main image - Zoom hover transition */}
      <div 
        onClick={() => onSelect(product)}
        className="w-full aspect-[4/3] bg-zinc-50 flex items-center justify-center p-6 relative overflow-hidden group-hover:bg-zinc-100/50 transition-colors cursor-pointer"
      >
        <img
          src={product.image || undefined}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Info context */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Stars & Count */}
          <div className="flex items-center gap-1.5 mb-2.5">
            <div className="flex items-center">
              {renderStars(product.rating)}
            </div>
            <span className="text-[10px] text-zinc-500 font-bold">
              ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onSelect(product)}
            className="font-bold text-slate-900 group-hover:text-red-500 transition-colors text-sm tracking-tight cursor-pointer leading-snug line-clamp-2 min-h-[40px] mb-2.5"
          >
            {product.title}
          </h3>

          {/* Short description */}
          <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2 mb-4">
            {product.desc}
          </p>
        </div>

        <div>
          {/* Price Tag */}
          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-xl font-extrabold text-slate-900 font-sans">
              {product.price}
            </span>
            <span className="text-[10px] text-zinc-500 font-semibold font-mono">
              INR MKT
            </span>
          </div>

          {/* Action trigger row */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onSelect(product)}
              className="bg-zinc-100 hover:bg-zinc-200 text-slate-800 text-[11px] font-bold py-2.5 px-3.5 rounded-xl transition-all text-center leading-normal whitespace-nowrap outline-none"
            >
              Verify Details
            </button>
            <a
              href={product.link}
              target="_blank"
              rel="noopener sans-serif noreferrer"
              className="bg-red-500 hover:bg-red-600 text-white text-[11px] font-bold py-2.5 px-3.5 rounded-xl transition-all flex items-center justify-center gap-1 shadow-sm leading-normal whitespace-nowrap outline-none"
            >
              <span>{product.buyLabel || "Buy Now"}</span>
              <ExternalLink className="w-3 h-3 break-keep shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
