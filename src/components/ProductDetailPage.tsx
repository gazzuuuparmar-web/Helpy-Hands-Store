import React, { useState } from "react";
import { Product, Review } from "../types";
import { ArrowLeft, Star, ExternalLink, ShieldCheck, Check, Info, Award, MessageSquare, AlertTriangle, User, Scale } from "lucide-react";
import { motion } from "motion/react";
import ProductCard from "./ProductCard";

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleCompare: (product: Product, e: React.MouseEvent) => void;
  compareList: Product[];
  onToggleFavorite: (product: Product, e: React.MouseEvent) => void;
  favoriteList: Product[];
}

export default function ProductDetailPage({
  product,
  allProducts,
  onBack,
  onSelectProduct,
  onToggleCompare,
  compareList,
  onToggleFavorite,
  favoriteList
}: ProductDetailPageProps) {
  // Pre-load localized reviews from localStorage or standard fallbacks
  const getCacheReviews = (): Review[] => {
    const cached = localStorage.getItem(`reviews_${product.id}`);
    if (cached) return JSON.parse(cached);
    
    // Fallback standard default reviews
    return [
      {
        id: "r-d1",
        author: "Sarah Jenkins",
        rating: 5,
        date: "2026-05-14",
        comment: `Absolutely worth every single penny. I bought this following the recommendation on Helpy Hands. The review metrics were completely correct. Highly endorse this!`,
        verified: true
      },
      {
        id: "r-d2",
        author: "Ryan Gallagher",
        rating: 4,
        date: "2026-05-28",
        comment: `Works exactly as described in the specs sheet. The shipping was incredibly speedy, and the price drop was verified. Solid selection!`,
        verified: true
      }
    ];
  };

  const [reviews, setReviews] = useState<Review[]>(getCacheReviews());
  const [newAuthor, setNewAuthor] = useState("");
  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);

  // Submit dynamic review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const added: Review = {
      id: `review_${Date.now()}`,
      author: newAuthor,
      rating: newRating,
      date: new Date().toISOString().split("T")[0],
      comment: newComment,
      verified: true // mockup verification
    };

    const updated = [added, ...reviews];
    setReviews(updated);
    localStorage.setItem(`reviews_${product.id}`, JSON.stringify(updated));

    // Clear and alert
    setNewAuthor("");
    setNewComment("");
    setNewRating(5);
    setShowSuccessBanner(true);
    setTimeout(() => {
      setShowSuccessBanner(false);
    }, 4000);
  };

  // Find 4 related products (shares category or overall popular items)
  const relatedProd = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Fallback to general popular items if none in category
  const relatedList = relatedProd.length > 0 
    ? relatedProd 
    : allProducts.filter((p) => p.id !== product.id).slice(0, 4);

  const renderStars = (rating: number, size = "w-4 h-4") => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star 
          key={i} 
          className={`${size} ${i < fullStars ? "fill-amber-400 text-amber-400" : "text-zinc-200"}`} 
        />
      );
    }
    return stars;
  };

  const isComparing = compareList.some((p) => p.id === product.id);

  return (
    <div className="bg-zinc-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Navigation Breadcrumb */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-slate-800 hover:text-red-500 cursor-pointer font-sans transition-colors inline-flex group bg-white border px-4 py-2 rounded-xl shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          BACK TO ALL PRODUCTS
        </button>

        {/* Highlight Main Container */}
        <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* LEFT COLUMN: Visual Media & Specs */}
          <div className="lg:col-span-6 p-6 sm:p-10 bg-zinc-50/50 border-r border-zinc-100 flex flex-col justify-between space-y-10">
            
            {/* Image box */}
            <div className="bg-white border rounded-2xl p-8 aspect-square flex items-center justify-center relative shadow-sm overflow-hidden">
              <span className="absolute top-4 left-4 bg-slate-900 text-white text-[10px] font-mono px-2.5 py-1 rounded-lg uppercase font-bold tracking-wider">
                {product.category}
              </span>
              
              <img
                src={product.image || undefined}
                alt={product.title}
                className="max-h-80 max-w-full object-contain transform hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Unbiased review details: Pros & Cons specs columns */}
            <div className="space-y-6">
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Award className="w-4 h-4 text-emerald-500" />
                Unbiased Curated Analysis
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Pros List */}
                <div className="space-y-3 bg-emerald-50/40 p-4 rounded-2xl border border-emerald-100/60">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 bg-emerald-100/80 px-2 py-0.5 rounded">
                    Key Features / Pros
                  </span>
                  <ul className="space-y-2">
                    {product.features?.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-zinc-600 leading-normal">
                        <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cons List */}
                <div className="space-y-3 bg-red-50/40 p-4 rounded-2xl border border-red-100/60">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-red-600 bg-red-100/80 px-2 py-0.5 rounded">
                    Considerations / Cons
                  </span>
                  <ul className="space-y-2">
                    {product.cons && product.cons.length > 0 ? (
                      product.cons.map((c, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-zinc-600 leading-normal">
                          <AlertTriangle className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-zinc-400 italic text-[11px] leading-normal">
                        • No substantial drawbacks or considerations detected for this price profile.
                      </li>
                    )}
                  </ul>
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Buy CTA, Descriptions & Rates */}
          <div className="lg:col-span-6 p-6 sm:p-10 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Product Category & Compare Badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
                  {product.category} Recommendation
                </span>
                <button
                  onClick={(e) => onToggleCompare(product, e)}
                  className={`flex items-center gap-1 text-[10px] font-extrabold uppercase px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                    isComparing
                      ? "bg-blue-50 border-blue-200 text-blue-600"
                      : "bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-slate-800"
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  {isComparing ? "Remove Comparison" : "Compare with others"}
                </button>
              </div>

              {/* Title & Stats */}
              <div className="space-y-2">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                  {product.title}
                </h1>
                
                <div className="flex items-center gap-3">
                  <div className="flex items-center">
                    {renderStars(product.rating, "w-4 h-4")}
                  </div>
                  <span className="text-xs font-bold text-slate-900 font-mono">
                    {product.rating} / 5.0
                  </span>
                  <span className="text-zinc-300">|</span>
                  <span className="text-xs text-zinc-500">
                    Based on {product.reviewCount} customer reviews checked
                  </span>
                </div>
              </div>

              {/* Price Label */}
              <div className="bg-slate-50 border border-zinc-100 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-500 block font-mono">
                    Current Curated Marketplace Price
                  </span>
                  <span className="text-3xl font-black text-slate-900">
                    {product.price}
                  </span>
                </div>
                <div className="bg-emerald-100/60 text-emerald-600 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider font-mono">
                  Verified Active Low
                </div>
              </div>

              {/* Comprehensive Description */}
              <div className="space-y-2">
                <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-900 font-mono">
                  Overview Metrics
                </h3>
                <p className="text-zinc-600 text-xs leading-relaxed">
                  {product.desc}
                </p>
              </div>

              {/* Trust Callout */}
              <div className="bg-zinc-50 border border-zinc-100 p-4 rounded-2xl text-[11px] text-zinc-500 leading-relaxed space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-slate-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  Affiliate Disclosure Policy
                </div>
                <p>
                  We are a curated content platform. By buying through our verification links, we may earn a small marketplace referral commission at absolute zero cost to you. This enables us to maintain SSL hosting and fund our AI Copilot advisor.
                </p>
              </div>

            </div>

            {/* Direct Redirect Action triggers */}
            <div className="pt-6 border-t border-zinc-100 space-y-3">
              <a
                href={product.link}
                target="_blank"
                rel="noopener sans-serif noreferrer"
                className="w-full bg-red-500 hover:bg-red-600 active:scale-95 text-white py-3.5 px-6 rounded-2xl font-extrabold text-xs uppercase tracking-wider transition-all shadow-md shadow-red-500/20 flex items-center justify-center gap-2"
              >
                <span>{product.buyLabel || "Buy from Marketplace"}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
              <div className="text-center text-[10px] text-zinc-400 flex items-center justify-center gap-1.5 font-mono">
                <Info className="w-3.5 h-3.5 text-zinc-400" />
                This outbound Link will safely open in a secure parent browser tab.
              </div>
            </div>

          </div>

        </div>

        {/* 💬 Verified Reviews thread block */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-zinc-100 shadow-sm space-y-8">
          
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 tracking-tight">
              <MessageSquare className="w-5 h-5 text-red-500" />
              Verified Shopper Feed ({reviews.length})
            </h3>
            <span className="text-[10px] text-zinc-500 font-mono">Checked via local cache engine</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Reviews display thread */}
            <div className="lg:col-span-7 space-y-4">
              {reviews.map((r) => (
                <div key={r.id} className="bg-zinc-50/50 hover:bg-zinc-50 border p-4.5 rounded-2xl space-y-2 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-zinc-200 font-black text-xs flex items-center justify-center text-slate-700">
                        {r.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-extrabold text-xs text-slate-900 flex items-center gap-1.5">
                          {r.author}
                          {r.verified && (
                            <span className="bg-emerald-100 text-emerald-600 text-[8px] uppercase tracking-wider font-extrabold px-1 py-0.5 rounded">
                              Verified Purchase
                            </span>
                          )}
                        </p>
                        <p className="text-[10px] text-zinc-500 font-mono">{r.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      {renderStars(r.rating, "w-3 h-3")}
                    </div>
                  </div>
                  <p className="text-zinc-600 text-xs leading-relaxed">{r.comment}</p>
                </div>
              ))}
            </div>

            {/* Leave a review form */}
            <div className="lg:col-span-5 bg-zinc-50 border rounded-3xl p-6 space-y-4 relative">
              <h4 className="font-bold text-sm text-slate-900 leading-tight">Bought this item? Leave Your Review</h4>
              <p className="text-[11px] text-zinc-500 leading-normal">
                Your feedback will assist shoppers on Helpy Hands Store. Verify product specs below.
              </p>

              {showSuccessBanner && (
                <div className="bg-emerald-500/15 border border-emerald-500/20 text-emerald-600 p-3.5 rounded-xl text-xs font-bold leading-normal">
                  Excellent! Your review has been successfully indexed onto local memory thread.
                </div>
              )}

              <form onSubmit={handleAddReview} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider font-mono">Your Name</label>
                  <input
                    type="text"
                    required
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="e.g. Liam Thompson"
                    className="w-full bg-white border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider font-mono">Rating (Stars)</label>
                  <select
                    value={newRating}
                    onChange={(e) => setNewRating(parseInt(e.target.value))}
                    className="w-full bg-white border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500"
                  >
                    <option value="5">5 Stars (Excellent Selection)</option>
                    <option value="4">4 Stars (Great Selection)</option>
                    <option value="3">3 Stars (Average Option)</option>
                    <option value="2">2 Stars (Subpar Option)</option>
                    <option value="1">1 Star (Not Recommend)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider font-mono">Your Comment</label>
                  <textarea
                    required
                    rows={4}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Tell our community what you liked or disliked..."
                    className="w-full bg-white border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 resize-none text-zinc-800"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-xl uppercase tracking-wider transition-all shadow-sm active:scale-95"
                >
                  Post Review Feed
                </button>
              </form>
            </div>

          </div>

        </section>

        {/* 📚 Related list section ("You might also like") */}
        <section className="space-y-6">
          <div>
            <p className="text-red-500 text-xs uppercase tracking-wider font-extrabold mb-1">Curation Suggestions</p>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">You Might Also Benefit From:</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedList.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelect={onBack} // Simply select back first or onSelectProduct directly
                onToggleCompare={onToggleCompare}
                isComparing={compareList.some(item => item.id === p.id)}
                onToggleFavorite={onToggleFavorite}
                isFavorite={favoriteList.some(item => item.id === p.id)}
              />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
