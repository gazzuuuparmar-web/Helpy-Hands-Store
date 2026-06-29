import React, { useState } from "react";
import { Product, Category } from "../types";
import ProductCard from "./ProductCard";
import { Tv, Smartphone, ChefHat, Home, Sparkles, Cpu, Shirt, ArrowRight, ShieldCheck, Tag, Zap, Mail, CheckCircle, Quote, Star } from "lucide-react";
import { motion } from "motion/react";
import { CATEGORIES } from "../data";

interface HomePageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (catName: string) => void;
  onToggleCompare: (product: Product, e: React.MouseEvent) => void;
  compareList: Product[];
  onToggleFavorite: (product: Product, e: React.MouseEvent) => void;
  favoriteList: Product[];
}

export default function HomePage({
  products,
  onSelectProduct,
  onSelectCategory,
  onToggleCompare,
  compareList,
  onToggleFavorite,
  favoriteList
}: HomePageProps) {
  const [emailSubbed, setEmailSubbed] = useState(false);
  const [emailValue, setEmailValue] = useState("");

  const featured = products.filter((p) => p.featured).slice(0, 3);
  const hotDeals = products.filter((p) => p.isHot).slice(0, 4);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailValue.trim()) {
      setEmailSubbed(true);
      setEmailValue("");
    }
  };

  // Convert categories tags to icon components dynamically
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Tv": return <Tv className="w-6 h-6" />;
      case "Smartphone": return <Smartphone className="w-6 h-6" />;
      case "ChefHat": return <ChefHat className="w-6 h-6 text-amber-500" />;
      case "Home": return <Home className="w-6 h-6" />;
      case "Sparkles": return <Sparkles className="w-6 h-6" />;
      case "Cpu": return <Cpu className="w-6 h-6 text-red-500" />;
      case "Shirt": return <Shirt className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <div className="bg-white">
      
      {/* 🚀 Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-zinc-50 via-white to-red-50/20 py-20 px-4 sm:px-6 lg:px-8 border-b border-zinc-100">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-100/30 rounded-full blur-3xl rounded-bl-none pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-50/20 rounded-full blur-2xl rounded-tr-none pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Verified & Handpicked Marketplace Deals
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-none"
            >
              Smart Choices for <br />
              <span className="text-red-500 bg-clip-text">Modern Living</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-zinc-600 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              We scour major retail marketplaces to find premium electronics, kitchen essentials, and beauty gadgets. Check our metrics, read AI-powered reviews, and skip the guesswork.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                onClick={() => onSelectCategory("All")}
                className="bg-red-500 hover:bg-red-600 active:scale-95 text-white text-xs font-extrabold uppercase tracking-wider px-6 py-3 rounded-xl transition-all shadow-md shadow-red-500/20 flex items-center gap-1.5"
              >
                Explore Catalog
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#featured"
                className="bg-zinc-100 hover:bg-zinc-200 active:scale-95 text-slate-800 text-xs font-extrabold uppercase tracking-wider px-6 py-3 rounded-xl transition-all"
              >
                Featured Deals
              </a>
            </motion.div>
          </div>

          {/* Hero Visual Column (Bento Cards preview) */}
          <div className="lg:col-span-5 hidden lg:grid grid-cols-2 gap-4 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-red-200/50 to-blue-200/50 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-4">
              <div className="bg-white/80 hover:bg-white backdrop-blur-sm border border-zinc-100 rounded-3xl p-5 shadow-sm transform hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 bg-red-100 text-red-500 rounded-xl flex items-center justify-center font-bold mb-3">★</div>
                <h4 className="font-extrabold text-sm text-slate-900 mb-1">Sony ANC</h4>
                <p className="text-[11px] text-zinc-500">Premium dual noise sensors rated 4.9★</p>
              </div>
              <div className="bg-slate-900 text-white rounded-3xl p-5 shadow-sm transform translate-y-4 hover:translate-y-3 transition-all duration-300">
                <span className="text-[9px] bg-red-500 text-white font-mono px-1.5 py-0.5 rounded font-bold uppercase">HOT SPOT</span>
                <h4 className="font-extrabold text-sm text-white mt-2 mb-1">Weekly Picks</h4>
                <p className="text-[11px] text-zinc-400">Save up to 40% off marketplace values.</p>
              </div>
            </div>
            
            <div className="space-y-4 pt-6">
              <div className="bg-white/80 hover:bg-white backdrop-blur-sm border border-zinc-100 rounded-3xl p-5 shadow-sm transform hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-500 rounded-xl flex items-center justify-center font-bold mb-3">✔</div>
                <h4 className="font-extrabold text-sm text-slate-900 mb-1">Verified</h4>
                <p className="text-[11px] text-zinc-500">Each product vetted with actual reviews.</p>
              </div>
              <div className="bg-white/80 hover:bg-white backdrop-blur-sm border border-zinc-100 rounded-3xl p-5 shadow-sm transform hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 bg-blue-100 text-blue-500 rounded-xl flex items-center justify-center font-bold mb-3 font-mono">AI</div>
                <h4 className="font-extrabold text-sm text-slate-900 mb-1">AI Assistant</h4>
                <p className="text-[11px] text-zinc-500">Real-time chat answers comparison queries instantly.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 🏷️ Browse Categories Row */}
      <section className="py-16 bg-white border-b border-zinc-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-red-500 text-xs uppercase tracking-wider font-extrabold mb-1">Product Directories</p>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Browse Curated Categories</h2>
            </div>
            <button 
              onClick={() => onSelectCategory("All")}
              className="text-xs font-bold text-red-500 hover:text-red-600 flex items-center gap-1 group font-mono"
            >
              VIEW ALL PRODUCTS <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`border rounded-2xl p-4 text-center cursor-pointer transition-all duration-200 outline-none flex flex-col items-center justify-center gap-2.5 shadow-sm ${cat.color}`}
              >
                <div className="p-2.5 rounded-xl bg-white/80 border border-zinc-200/50 flex items-center justify-center">
                  {getCategoryIcon(cat.icon)}
                </div>
                <span className="font-extrabold text-[11px] leading-tight text-slate-900 tracking-tight">
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⭐ Featured Products Grid */}
      <section id="featured" className="py-16 bg-zinc-50 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="bg-red-50 text-red-600 border border-red-100 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider inline-block">
              Editor's Selection
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-3 tracking-tight">Featured Hot Recommendations</h2>
            <p className="text-zinc-500 text-xs mt-1.5">
              These products secure top scores for performance, customer reviews, and stellar discount margins.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onToggleCompare={onToggleCompare}
                isComparing={compareList.some(item => item.id === product.id)}
                onToggleFavorite={onToggleFavorite}
                isFavorite={favoriteList.some(item => item.id === product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 🛡️ Why Choose Us section */}
      <section className="py-16 bg-white border-b border-zinc-100 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Callout block */}
            <div className="lg:col-span-4 bg-slate-950 text-white rounded-3xl p-8 relative overflow-hidden shadow-xl min-h-[300px] flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-36 h-36 bg-red-500/20 rounded-full blur-2xl" />
              <div>
                <span className="bg-red-500 text-white px-2 py-0.5 rounded text-[10px] uppercase font-mono font-bold tracking-wider">Unbiased</span>
                <h3 className="text-2xl font-black text-white mt-3 leading-snug">Saving You Time & Mind</h3>
              </div>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Rather than listing millions of items, we only publish top-tested options supported by certified reviews.
              </p>
              <div className="border-t border-zinc-800 pt-4 flex items-center justify-between text-xs text-zinc-400">
                <span>Vetted by actual buyers</span>
                <span className="text-red-500 font-mono font-bold">100% Free</span>
              </div>
            </div>

            {/* Feature descriptions */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              <div className="bg-zinc-50 hover:bg-zinc-100/50 transition-colors p-6 rounded-3xl border border-zinc-100 flex flex-col justify-between gap-4">
                <div className="w-12 h-12 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center font-bold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 mb-1 leading-snug">Verified Picks Only</h4>
                  <p className="text-zinc-500 text-xs leading-relaxed">
                    Every listed product undergoes a robust meta-review screening. No sponsored fake products.
                  </p>
                </div>
              </div>

              <div className="bg-zinc-50 hover:bg-zinc-100/50 transition-colors p-6 rounded-3xl border border-zinc-100 flex flex-col justify-between gap-4">
                <div className="w-12 h-12 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center font-bold">
                  <Tag className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 mb-1 leading-snug">Best Active Prices</h4>
                  <p className="text-zinc-500 text-xs leading-relaxed">
                    We constantly monitor deals manually and highlight genuine active sales, saving you money.
                  </p>
                </div>
              </div>

              <div className="bg-zinc-50 hover:bg-zinc-100/50 transition-colors p-6 rounded-3xl border border-zinc-100 flex flex-col justify-between gap-4">
                <div className="w-12 h-12 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center font-bold">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 mb-1 leading-snug">Instant Marketplace Access</h4>
                  <p className="text-zinc-500 text-xs leading-relaxed">
                    Zero redirection noise or survey screens. Click direct buy links to access verified seller stores instantly.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 🔥 Active Hot Deals Grid */}
      <section className="py-16 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
            <div>
              <p className="text-red-500 text-xs uppercase tracking-wider font-extrabold mb-1">Sizzling Price Drops</p>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Active Weekly Hot Deals</h2>
            </div>
            <div className="text-xs text-zinc-500 font-mono">Updated today with newest metrics</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hotDeals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onToggleCompare={onToggleCompare}
                isComparing={compareList.some(item => item.id === product.id)}
                onToggleFavorite={onToggleFavorite}
                isFavorite={favoriteList.some(item => item.id === product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 🗣️ Customer Proof (Social Slider / Grid) */}
      <section className="py-16 bg-zinc-50 border-t border-zinc-100 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-xl mx-auto text-center mb-12">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">What the Community Says</h3>
            <p className="text-zinc-500 text-xs mt-1">Real shoppers who found their perfect electronics & kitchen models here.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                text: "I was looking for smart watches and kept getting hit with generic dropshipped ads. Helpy Hands directed me straight to the Noise Pulse 2 Max which was exactly what I wanted for 30 bucks.",
                author: "Danielle Peterson",
                title: "Tech Geek Enthusiast",
                rating: 5
              },
              {
                text: "The comparison tool was very useful. I compared parameters of the Sony Headphones and Apple AirPods side by side. Proceeded to buy on Amazon. Appreciate the simplicity of this site!",
                author: "Marcus Tuan",
                title: "Certified Professional Buyer",
                rating: 5
              },
              {
                text: "We bought the Dyson cordless stick and the Instant Pot using recommended deals. Kept thinking they were mock URLs, but they are real active links. AI Copilot recommended exact settings too.",
                author: "Gregory Hicks",
                title: "Modern Homemaker",
                rating: 5
              }
            ].map((q, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-zinc-100/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-0.5 text-amber-400 mb-4">
                    {Array.from({ length: q.rating }).map((_, starIndex) => (
                      <Star key={starIndex} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-zinc-600 text-xs leading-relaxed italic mb-6">
                    "{q.text}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-zinc-100">
                  <div>
                    <p className="font-extrabold text-xs text-slate-900">{q.author}</p>
                    <p className="text-[10px] text-zinc-500 font-mono">{q.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✉️ Newsletter section */}
      <section className="py-16 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-tr from-slate-900 to-zinc-900 text-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-xl text-left space-y-4">
              <div className="inline-flex items-center gap-1 bg-red-500 text-white px-2.5 py-1 rounded text-[10px] uppercase font-mono font-bold tracking-wider">
                <Mail className="w-3 h-3" />
                Active Pricing alerts
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">
                Subscribe to Daily Price Drop Alerts
              </h3>
              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                Join our roster of 14,000+ smart shoppers. We send absolute low price drops, limited flash deals, and newly approved listings directly to your inbox. Zero spam.
              </p>

              {emailSubbed ? (
                <div className="bg-emerald-500/25 border border-emerald-500/35 text-emerald-400 p-4 rounded-xl flex items-center gap-3 mt-4 animate-scaleUp">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-xs font-bold leading-normal">
                    Outstanding! Daily curated marketplace price drops are now bound to your inbox alerts.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <input
                    type="email"
                    required
                    value={emailValue}
                    onChange={(e) => setEmailValue(e.target.value)}
                    placeholder="Enter your personal email..."
                    className="bg-slate-850 hover:bg-slate-800/80 focus:bg-slate-800 text-white text-xs px-4 py-3 rounded-xl border border-zinc-700 outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 flex-1"
                  />
                  <button
                    type="submit"
                    className="bg-red-500 hover:bg-red-600 active:scale-95 transition-all text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl shadow-md"
                  >
                    Join Members List
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
