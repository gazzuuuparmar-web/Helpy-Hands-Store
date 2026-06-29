import React, { useState, useMemo } from "react";
import { Product } from "../types";
import {
  Plus,
  Trash2,
  Edit,
  Save,
  CheckCircle,
  Info,
  Tag,
  IndianRupee,
  BarChart3,
  Settings,
  Eye,
  Globe,
  Search,
  Filter,
  ArrowUpDown,
  Sparkles,
  Image as ImageIcon,
  Check,
  Star,
  RefreshCw,
  Flame,
  ExternalLink,
  Lock
} from "lucide-react";

interface AdminPortalProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateProduct: (product: Product) => void;
  affiliateTag: string;
  onSaveAffiliateTag: (tag: string) => void;
  onResetToDefaults: () => void;
}

// Visual preset options with curated beautiful mock photos and detailed values to help the admin
const QUICK_PRESETS = [
  {
    title: "Wanbo T2 Max Smart Full HD Projector",
    price: "₹14,990",
    category: "Gadgets",
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&q=80&w=400",
    link: "https://amazon.in",
    desc: "A stellar mini native 1080p home theater companion. Perfect for cozy movie nights, sports broadcasts, and casual gaming with built-in stereo audio speakers.",
    features: ["Native 1080p Resolution", "Fully Sealed Optical Engine", "Android Smart System Integration", "Dual 3W Surround Speakers"]
  },
  {
    title: "Philips Air Purifier Series 1000i",
    price: "₹9,299",
    category: "Home Essentials",
    image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&q=80&w=400",
    link: "https://amazon.in",
    desc: "Breathe purified pure air in minutes. Efficiently removes 99.97% of airborne pollen, allergens, lint, and micro dust so your family enjoys deep rest.",
    features: ["HEPA NanoProtect filtration Filter", "Real-time PM2.5 monitoring feedback", "Whisper-quiet sleep nocturnal state", "Smart app wifi control panel"]
  },
  {
    title: "De'Longhi Dedica Espresso Coffee Machine",
    price: "₹22,490",
    category: "Kitchen Products",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400",
    link: "https://amazon.in",
    desc: "Craft barista-grade Italian espresso drinks at home. Sleek, ultra-narrow 15cm metal design with professional adjustable steam wand for silky microfoam milk.",
    features: ["Professional 15-bar dynamic pressure", "Metal body with premium brushed chrome", "Adjustable manual milk frothing wand", "Thermoblock rapid-heat system"]
  },
  {
    title: "Minimalist SPF 50 Multi-Vitamin Sunscreen",
    price: "₹399",
    category: "Beauty Products",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400",
    link: "https://amazon.in",
    desc: "Lightweight, non-comedogenic sunscreen loaded with Vitamin B3, F, and E. Offers robust broad spectrum defense with a highly satisfying satin moisturized finish.",
    features: ["Broad Spectrum SPF 50 PA++++", "Ultra lightweight zero-cast feel", "Infused with skin-restoring vitamins", "Fragrance-free safe formula"]
  }
];

// Easy high-res photo picker category-grouped presets
const PHOTO_PRESETS_BY_CAT: Record<string, { label: string; url: string }[]> = {
  Gadgets: [
    { label: "Pro Watch", url: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=400" },
    { label: "Studio Headphones", url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400" },
    { label: "Ergonomic Mouse", url: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400" },
    { label: "LED Keyboard", url: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=400" }
  ],
  Electronics: [
    { label: "Tablet Air", url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400" },
    { label: "HD Monitor", url: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400" },
    { label: "Wireless Mic", url: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400" }
  ],
  "Kitchen Products": [
    { label: "Coffee Press", url: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400" },
    { label: "Smart Cooker", url: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=400" },
    { label: "Blender Max", url: "https://images.unsplash.com/photo-1578643463396-0997cb5328c1?auto=format&fit=crop&q=80&w=400" }
  ],
  "Home Essentials": [
    { label: "Stick Vacuum", url: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=400" },
    { label: "Air Purifier", url: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&q=80&w=400" },
    { label: "Stainless Carafe", url: "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&q=80&w=400" }
  ],
  "Beauty Products": [
    { label: "Vitamin Serum", url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400" },
    { label: "Lip therapy", url: "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&q=80&w=400" },
    { label: "Clay Mask", url: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=400" }
  ]
};

export default function AdminPortal({
  products,
  onAddProduct,
  onDeleteProduct,
  onUpdateProduct,
  affiliateTag,
  onSaveAffiliateTag,
  onResetToDefaults
}: AdminPortalProps) {
  // New Product state
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Gadgets");
  const [image, setImage] = useState("");
  const [desc, setDesc] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [link, setLink] = useState("");

  const [localTag, setLocalTag] = useState(affiliateTag);
  const [showTagSuccess, setShowTagSuccess] = useState(false);
  const [showProductSuccess, setShowProductSuccess] = useState(false);
  const [copiedPublic, setCopiedPublic] = useState(false);
  const [copiedAdmin, setCopiedAdmin] = useState(false);

  // Active Listings Interactive Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCatFilter, setSelectedCatFilter] = useState("All");
  const [selectedFeaturedFilter, setSelectedFeaturedFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest"); // "newest" | "price-asc" | "price-desc" | "alphabetical"

  // Edit inline fields
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  
  // Security passcode variables
  const [confirmCurrentPass, setConfirmCurrentPass] = useState("");
  const [newSecurityPass, setNewSecurityPass] = useState("");
  const [passError, setPassError] = useState("");
  const [passSuccess, setPassSuccess] = useState("");

  const handleUpdatePasscode = (e: React.FormEvent) => {
    e.preventDefault();
    setPassError("");
    setPassSuccess("");

    const currentPin = localStorage.getItem("helpyhand_creator_pin") || "";
    // If somehow no PIN exists, we allow customizing it anyway
    if (currentPin && confirmCurrentPass !== currentPin) {
      setPassError("Wrong current security passcode. Try again!");
      return;
    }

    if (newSecurityPass.trim().length < 4) {
      setPassError("New passcode must be at least 4 characters long.");
      return;
    }

    localStorage.setItem("helpyhand_creator_pin", newSecurityPass.trim());
    setPassSuccess("PIN / Passcode successfully updated!");
    setConfirmCurrentPass("");
    setNewSecurityPass("");
  };
  const [editPrice, setEditPrice] = useState("");
  const [editLink, setEditLink] = useState("");
  const [editImage, setEditImage] = useState("");
  const [editCategory, setEditCategory] = useState("");

  const handleSaveTag = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAffiliateTag(localTag);
    setShowTagSuccess(true);
    setTimeout(() => setShowTagSuccess(false), 3000);
  };

  // Pre-fill creator input with beautiful sample data
  const handleApplyPreset = (preset: typeof QUICK_PRESETS[0]) => {
    setTitle(preset.title);
    setPrice(preset.price);
    setCategory(preset.category);
    setImage(preset.image);
    setDesc(preset.desc);
    setFeaturesText(preset.features.join("\n"));
    setLink(preset.link);
  };

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price.trim() || !desc.trim()) return;

    // Convert comma text features to array
    const featuresList = featuresText
      .split("\n")
      .map(f => f.trim())
      .filter(f => f.length > 0);

    const defaultFeatures = [
      "Vetted by expert panels",
      "Features dynamic parameters and build quality details",
      "Marketplace active lowest price drop"
    ];

    // Format clean Rupee price
    let finalPrice = price.trim();
    if (!finalPrice.startsWith("₹")) {
      finalPrice = `₹${finalPrice}`;
    }

    const np = parseFloat(price.replace(/[^0-9.]/g, "")) || 0;

    const added: Product = {
      id: `custom_${Date.now()}`,
      title: title.trim(),
      price: finalPrice,
      numericPrice: np,
      category,
      rating: 4.5, // Standard placeholder rating
      reviewCount: 42,
      image: image.trim() || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400",
      link: link.trim() || "https://amazon.in",
      desc: desc.trim(),
      features: featuresList.length > 0 ? featuresList : defaultFeatures,
      dateAdded: new Date().toISOString().split("T")[0],
      featured: false,
      isHot: false
    };

    onAddProduct(added);
    setShowProductSuccess(true);
    setTimeout(() => setShowProductSuccess(false), 3000);

    // Clear form
    setTitle("");
    setPrice("");
    setCategory("Gadgets");
    setImage("");
    setDesc("");
    setFeaturesText("");
    setLink("");
  };

  const handleStartEdit = (p: Product) => {
    setEditingId(p.id);
    setEditTitle(p.title);
    setEditPrice(p.price);
    setEditLink(p.link);
    setEditImage(p.image);
    setEditCategory(p.category);
  };

  const handleSaveInline = (p: Product) => {
    const np = parseFloat(editPrice.replace(/[^0-9.]/g, "")) || 0;
    
    let formattedEditPrice = editPrice.trim();
    if (!formattedEditPrice.startsWith("₹")) {
      formattedEditPrice = `₹${formattedEditPrice}`;
    }

    const updated: Product = {
      ...p,
      title: editTitle.trim(),
      price: formattedEditPrice,
      numericPrice: np,
      link: editLink.trim(),
      image: editImage.trim(),
      category: editCategory
    };
    onUpdateProduct(updated);
    setEditingId(null);
  };

  // Toggle quick switches directly in the catalog lists (No need to edit form!)
  const handleToggleState = (p: Product, key: "featured" | "isHot") => {
    const updated: Product = {
      ...p,
      [key]: !p[key]
    };
    onUpdateProduct(updated);
  };

  // Perform client-side filter / sort calculation
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p => 
          p.title.toLowerCase().includes(q) || 
          p.category.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCatFilter !== "All") {
      result = result.filter(p => p.category === selectedCatFilter);
    }

    // Featured / Hot filter
    if (selectedFeaturedFilter === "featured") {
      result = result.filter(p => p.featured);
    } else if (selectedFeaturedFilter === "isHot") {
      result = result.filter(p => p.isHot);
    }

    // Sort criteria
    if (sortBy === "newest") {
      // Custom IDs sorted primarily
      result.sort((a, b) => {
        const aId = String(a.id || "");
        const bId = String(b.id || "");
        if (aId.startsWith("custom_") && !bId.startsWith("custom_")) return -1;
        if (!aId.startsWith("custom_") && bId.startsWith("custom_")) return 1;
        return bId.localeCompare(aId);
      });
    } else if (sortBy === "price-asc") {
      result.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.numericPrice - a.numericPrice);
    } else if (sortBy === "alphabetical") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [products, searchQuery, selectedCatFilter, selectedFeaturedFilter, sortBy]);

  // Dynamic placeholders for mock Unsplash pickers based on the active state category choice
  const activeCategoryPhotoPresets = useMemo(() => {
    return PHOTO_PRESETS_BY_CAT[category] || PHOTO_PRESETS_BY_CAT["Gadgets"];
  }, [category]);

  return (
    <div className="bg-zinc-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header banner */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 space-y-2">
            <div className="flex items-center gap-1.5">
              <span className="bg-purple-600 text-white text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-lg font-mono font-bold">
                Affiliate Creator Slate
              </span>
              <span className="bg-red-500 text-white text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-lg font-mono font-bold flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> Enhanced v2
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
              Interactive Creator Hub & Catalog Manager
            </h1>
            <p className="text-slate-400 text-xs max-w-2xl">
              Publish rich premium products, select custom Unsplash images with 1-click, toggle homepage featuring or hot deal tags dynamically, and customize your passive tracking parameters immediately.
            </p>
          </div>
          {showResetConfirm ? (
            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-slate-800/80 border border-red-500/30 p-2.5 rounded-2xl animate-scaleUp">
              <span className="text-[10px] text-red-205 font-black font-mono px-2 py-1 select-none">
                Erase custom listings?
              </span>
              <div className="flex gap-1.5 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onResetToDefaults();
                    setShowResetConfirm(false);
                  }}
                  className="bg-red-500 hover:bg-red-650 text-white px-3 py-2 rounded-xl text-[10px] font-black font-mono uppercase tracking-wider transition-all cursor-pointer"
                >
                  Yes, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="bg-slate-700 hover:bg-slate-650 border border-slate-600 text-zinc-200 px-3 py-2 rounded-xl text-[10px] font-black font-mono uppercase tracking-wider transition-all cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => {
                setShowResetConfirm(true);
              }}
              className="relative z-10 bg-transparent hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-zinc-300 hover:text-white px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all inline-flex items-center gap-1.5 shadow-sm shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Catalog Defaults
            </button>
          )}
        </div>

        {/* Dynamic statistics row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Active Deals Curated", val: `${products.length} Products`, desc: "Live in local web cache", icon: <Globe className="w-5 h-5 text-blue-500" /> },
            { label: "Simulated Click-Through (CTR)", val: "18.4%", desc: "Average conversion score", icon: <Eye className="w-5 h-5 text-emerald-500" /> },
            { label: "Passive Clickthroughs", val: "1,248 Clicks", desc: "Estimated redirection count", icon: <BarChart3 className="w-5 h-5 text-pink-500" /> },
            { label: "Earnings Stream (Simulated)", val: "₹28,500 INR", desc: "Commission generated", icon: <IndianRupee className="w-5 h-5 text-amber-500" /> }
          ].map((stat, i) => (
            <div key={i} className="bg-white border border-zinc-150/80 rounded-2xl p-5 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="p-3 bg-zinc-50 border border-zinc-100 rounded-xl flex items-center justify-center shrink-0">
                {stat.icon}
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] uppercase font-bold text-zinc-400 font-mono tracking-wider">{stat.label}</p>
                <p className="text-lg font-black text-slate-900 leading-snug">{stat.val}</p>
                <p className="text-[10px] text-zinc-500 font-medium">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Affiliate Tag Form - Full Width Banner Row */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-150/80 shadow-sm space-y-4 relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5 leading-tight">
                <Settings className="w-4.5 h-4.5 text-purple-600" />
                Affiliate Referral Tracker Hook Settings
              </h3>
              <p className="text-[11px] text-zinc-500 leading-normal">
                Input your global affiliate identification tag (e.g. <code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-700 font-mono">helpyhands-20</code>). The system automatically appends this parameter onto every outbound marketplace button, routing commissions directly to you!
              </p>
            </div>
            
            <form onSubmit={handleSaveTag} className="flex gap-2 w-full md:w-auto shrink-0">
              <input
                type="text"
                required
                value={localTag}
                onChange={(e) => setLocalTag(e.target.value)}
                placeholder="e.g. yourtag-21"
                className="bg-zinc-50 hover:bg-zinc-100/50 focus:bg-white text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 flex-1 md:w-64 text-zinc-800 font-mono font-bold"
              />
              <button
                type="submit"
                className="bg-red-500 hover:bg-red-600 active:scale-95 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all shadow-sm shrink-0 cursor-pointer"
              >
                Save Tag Hook
              </button>
            </form>
          </div>

          {showTagSuccess && (
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 animate-scaleUp">
              <CheckCircle className="w-4 h-4" />
              Awesome! Affiliate referral tracking parameters deployed onto outbound routes.
            </div>
          )}
        </div>

        {/* Dynamic Link Generator & Safe Sharing Suite */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-150/80 shadow-sm space-y-5 relative overflow-hidden text-left">
          <div className="space-y-1">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5 leading-tight">
              <Globe className="w-4.5 h-4.5 text-blue-500" />
              Dynamic Live Link Sharing & Deployment Center
            </h3>
            <p className="text-[11px] text-zinc-500 leading-normal">
              Deploy your curations safely. Generate customer links that completely hide any Creator Dashboard entries, keeping your settings secure from visitors while permitting full shopping capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Safe Customer Portal Link */}
            <div className="bg-zinc-50/50 border border-zinc-200/80 rounded-2xl p-4 space-y-3 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="bg-emerald-50 text-emerald-700 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md font-mono font-bold inline-block">
                  🔒 Verified Clean Shopping URL (For Everyone)
                </span>
                <h4 className="text-xs font-bold text-slate-800">Public Customer Link</h4>
                <p className="text-[10px] text-zinc-400">
                  Share this to friends, social media, or customers. It has absolutely flat query tracking and <strong>removes all references to the Creator Panel</strong> for complete shopper invisibility.
                </p>
              </div>
              <div className="space-y-2">
                <div className="bg-white border border-zinc-200 rounded-xl px-3 py-2 text-[10px] font-mono text-zinc-650 break-all select-all flex items-center justify-between gap-1.5">
                  <span className="truncate">{window.location.origin}</span>
                  <button 
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.origin);
                      setCopiedPublic(true);
                      setTimeout(() => setCopiedPublic(false), 2000);
                    }}
                    className="text-[9px] uppercase font-bold text-red-500 font-mono tracking-wider shrink-0 hover:underline cursor-pointer"
                  >
                    {copiedPublic ? "Copied!" : "Copy Link"}
                  </button>
                </div>
              </div>
            </div>

            {/* Private Owner Access Link */}
            <div className="bg-zinc-50/50 border border-zinc-200/80 rounded-2xl p-4 space-y-3 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="bg-purple-50 text-purple-700 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md font-mono font-bold inline-block">
                  🔑 Owner Private Management Hook
                </span>
                <h4 className="text-xs font-bold text-slate-800">Creator Activation Link</h4>
                <p className="text-[10px] text-zinc-400">
                  Open this link on any of your own devices to instantly <strong>unhide and activate the Creator Panel</strong> buttons in the Navbar and Footer.
                </p>
              </div>
              <div className="space-y-2">
                <div className="bg-white border border-zinc-200 rounded-xl px-3 py-2 text-[10px] font-mono text-zinc-650 break-all select-all flex items-center justify-between gap-1.5">
                  <span className="truncate">{window.location.origin}?creator=true</span>
                  <button 
                    type="button"
                    onClick={() => {
                      const adminUrl = `${window.location.origin}?creator=true`;
                      navigator.clipboard.writeText(adminUrl);
                      setCopiedAdmin(true);
                      setTimeout(() => setCopiedAdmin(false), 2000);
                    }}
                    className="text-[9px] uppercase font-bold text-purple-600 font-mono tracking-wider shrink-0 hover:underline cursor-pointer"
                  >
                    {copiedAdmin ? "Copied!" : "Copy Link"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Creator Security Passcode Parameters - Dynamic Settings Box */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-150/80 shadow-sm space-y-4 relative overflow-hidden text-left">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5 leading-tight">
                <Lock className="w-4.5 h-4.5 text-red-500" />
                Creator Security Lock Parameters (PIN / Passcode)
              </h3>
              <p className="text-[11px] text-zinc-500 leading-normal">
                Reinforce locking parameters of your administrative console. Updating this PIN instantly secures catalogs and referral tags. To set or change passcode, specify your current passcode verification and define a new secret key.
              </p>
            </div>

            <form onSubmit={handleUpdatePasscode} className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full lg:w-auto shrink-0 md:items-end">
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-zinc-400 font-mono tracking-wider block">Verify Current Passcode</label>
                <input
                  type="password"
                  required
                  value={confirmCurrentPass}
                  onChange={(e) => {
                    setConfirmCurrentPass(e.target.value);
                    setPassError("");
                    setPassSuccess("");
                  }}
                  placeholder="Existing PIN"
                  className="bg-zinc-50 hover:bg-zinc-100/50 focus:bg-white text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 outline-none focus:border-red-500 w-full md:w-36 text-zinc-805 font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-zinc-400 font-mono tracking-wider block">New Secret Passcode</label>
                <input
                  type="password"
                  required
                  value={newSecurityPass}
                  onChange={(e) => {
                    setNewSecurityPass(e.target.value);
                    setPassError("");
                    setPassSuccess("");
                  }}
                  placeholder="Type new code"
                  className="bg-zinc-50 hover:bg-zinc-100/50 focus:bg-white text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 outline-none focus:border-red-500 w-full md:w-44 text-zinc-805 font-mono"
                />
              </div>
              <button
                type="submit"
                className="bg-slate-900 hover:bg-slate-850 active:scale-95 text-white text-[10.5px] font-bold uppercase tracking-wider py-2.5 px-4 h-10 rounded-xl transition-all shadow-sm shrink-0 cursor-pointer w-full md:w-auto"
              >
                Change Passcode
              </button>
            </form>
          </div>

          {passError && (
            <div className="bg-red-50 border border-red-105 text-red-650 px-4 py-2.5 rounded-xl text-xs font-bold animate-scaleUp">
              {passError}
            </div>
          )}

          {passSuccess && (
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 animate-scaleUp">
              <CheckCircle className="w-4 h-4" />
              {passSuccess}
            </div>
          )}
        </div>

        {/* Two Column Layout Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: Add Listing with Realtime Live Preview & Quick-Fills */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Presets chip selector */}
            <div className="bg-white rounded-3xl p-5 border border-zinc-150/80 shadow-sm space-y-3">
              <div className="flex items-center gap-1.5 text-slate-900 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>1-Click Test Presets</span>
                <span className="text-[9px] bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full font-normal">Fast Demo Fill</span>
              </div>
              <p className="text-[10px] text-zinc-500">
                To test the affiliate catalog features instantly, click any chip below to pre-populate the comprehensive product list form!
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PRESETS.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyPreset(p)}
                    className="bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-350 text-[10px] font-semibold text-slate-850 px-2.5 py-1.5 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3 text-red-500" /> {p.title.split(" ").slice(0, 3).join(" ")}...
                  </button>
                ))}
              </div>
            </div>

            {/* Create product form */}
            <div className="bg-white rounded-3xl p-6 border border-zinc-150/80 shadow-sm space-y-4">
              
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5 leading-tight">
                  <Plus className="w-4.5 h-4.5 text-purple-600" />
                  List a Brand New Curated Deal
                </h3>
                <p className="text-[11px] text-zinc-500 leading-normal">
                  Publish a trendy product to the local catalog database. It instantly becomes searchable with responsive layout matching.
                </p>
              </div>

              {showProductSuccess && (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 p-3 rounded-xl text-xs font-bold leading-normal animate-scaleUp">
                  Outstanding! The curated product deal has been successfully injected into the local registries.
                </div>
              )}

              <form onSubmit={handleAddProductSubmit} className="space-y-4 text-left">
                
                {/* Product Title */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] uppercase font-bold text-zinc-500 font-mono tracking-wider block">Product Title</label>
                    {title.length > 0 && <span className="text-[9px] text-zinc-400 font-mono">{title.length} chars</span>}
                  </div>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Cosmic Byte Mechanical Keyboard"
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500 text-zinc-805 font-medium"
                  />
                </div>

                {/* Price and Category Selection */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-zinc-500 font-mono tracking-wider block">Outbound Price</label>
                    <input
                      type="text"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="e.g. ₹2,199"
                      className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500 font-mono font-bold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-zinc-500 font-mono tracking-wider block">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500 text-slate-800 font-semibold"
                    >
                      <option value="Gadgets">Gadgets</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Kitchen Products">Kitchen Products</option>
                      <option value="Home Essentials">Home Essentials</option>
                      <option value="Beauty Products">Beauty Products</option>
                      <option value="Mobile Accessories">Mobile Accessories</option>
                      <option value="Fashion">Fashion</option>
                    </select>
                  </div>
                </div>

                {/* Photo Image Selection with interactive Quick Photo Grid Picker */}
                <div className="space-y-2">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-zinc-500 font-mono tracking-wider block flex items-center justify-between">
                      <span>Product Image URL</span>
                      <span className="text-[8px] text-purple-600 font-sans font-bold uppercase tracking-normal">Premium Unsplash links</span>
                    </label>
                    <input
                      type="url"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      placeholder="e.g. https://images.unsplash.com/your-image..."
                      className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500 font-mono"
                    />
                  </div>

                  {/* Dynamic picker matching selected category */}
                  <div className="bg-zinc-50 border border-zinc-150/80 p-2.5 rounded-xl space-y-1.5 text-left">
                    <p className="text-[9px] font-semibold text-zinc-500 tracking-tight flex items-center gap-1">
                      <ImageIcon className="w-3 h-3 text-purple-500" />
                      <span>Suggested {category} Stock Photos (Tap to use):</span>
                    </p>
                    <div className="grid grid-cols-4 gap-1.5">
                      {activeCategoryPhotoPresets.map((photo, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setImage(photo.url)}
                          className={`relative aspect-[4/3] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                            image === photo.url ? "border-purple-600 ring-1 ring-purple-600" : "border-zinc-200 hover:border-zinc-300"
                          }`}
                          title={photo.label}
                        >
                          <img src={photo.url} className="w-full h-full object-cover" alt="" />
                          <div className="absolute inset-x-0 bottom-0 bg-slate-900/40 text-[8px] text-white text-center font-mono py-0.5 truncate">
                            {photo.label}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Marketplace Link */}
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-zinc-500 font-mono tracking-wider block">Marketplace Affiliate Destination Hook URL</label>
                  <input
                    type="url"
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    placeholder="e.g. https://amazon.in/dp/B00XP..."
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500 font-mono"
                  />
                </div>

                {/* Curation Overview */}
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-zinc-500 font-mono tracking-wider block">Curation Review / Overview Summary (Highly Detailed)</label>
                  <textarea
                    required
                    rows={3}
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Summarize rating reviews, key value statement details, and why shoppers should check this deal out..."
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500 resize-none text-zinc-808 font-normal leading-relaxed"
                  />
                </div>

                {/* Key Bullet Features */}
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-zinc-500 font-mono tracking-wider block">Key Specs/Bullets (One per line)</label>
                  <textarea
                    rows={3}
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    placeholder="Smart App Control System&#10;Waterproof IPX7 casing&#10;Warranty covered by authorized reseller"
                    className="w-full bg-zinc-50 border border-zinc-200 text-xs p-2.5 rounded-xl outline-none focus:border-red-500 resize-none text-zinc-808 font-mono leading-relaxed"
                  />
                </div>

                {/* Submit Block */}
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3 rounded-xl uppercase tracking-wider transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Deploy Listing Curated
                </button>
              </form>
            </div>

            {/* Interactive Live Preview Card Block */}
            <div className="bg-gradient-to-tr from-slate-900 to-zinc-900 text-white rounded-3xl p-6 border border-zinc-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[9px] uppercase font-mono font-bold tracking-wider text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Real-Time Live Simulator Card Preview
                </span>
                <span className="text-[9px] font-mono text-zinc-400">Card Layout</span>
              </div>
              <div className="bg-white border rounded-2xl overflow-hidden shadow-sm flex flex-col text-slate-900 select-none pointer-events-none">
                <div className="aspect-[4/3] bg-zinc-100 flex items-center justify-center p-4 relative">
                  <img
                    src={image.trim() || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400"}
                    alt="Simulator preview img"
                    className="max-h-full max-w-full object-contain"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-red-500 text-white text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded">
                    HOT DROPPED MKT
                  </div>
                </div>
                <div className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-wider">
                    <span>{category}</span>
                    <span className="text-amber-500 flex items-center gap-0.5">4.5 ★</span>
                  </div>
                  <h4 className="font-extrabold text-[13px] text-slate-900 truncate leading-snug">
                    {title.trim() || "Dyson Purifier Cool Fan (Mock)"}
                  </h4>
                  <p className="text-[10px] text-zinc-500 line-clamp-1 leading-normal">
                    {desc.trim() || "Create clean custom mock statements directly inside the creator parameters panel."}
                  </p>
                  <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] text-zinc-400 uppercase font-mono leading-none">Deal price</p>
                      <p className="font-black text-slate-900 text-sm">{price.trim() || "₹2,199"}</p>
                    </div>
                    <div className="bg-red-500 text-white text-[10px] uppercase tracking-wider font-black px-3.5 py-2 rounded-xl flex items-center gap-1 shadow-sm">
                      <span>View Deal</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Block: Active Listings List with Interactive Filter Search System */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-zinc-150/80 shadow-sm space-y-5">
            
            {/* Title & Info */}
            <div className="space-y-1">
              <h3 className="font-bold text-sm text-slate-900 leading-tight">Manage Active Catalog Listings</h3>
              <p className="text-[11px] text-zinc-500 leading-normal">
                Review, modify prices/outbound links, or adjust homepage layout weights using quick toggles. Persists instantly.
              </p>
            </div>

            {/* Filter controls panel */}
            <div className="bg-zinc-50 p-4 border border-zinc-150/85 rounded-2xl space-y-3">
              
              {/* Search text input */}
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Query search keywords, categories, descriptions..."
                  className="w-full bg-white border border-zinc-200 text-xs pl-9 pr-4 py-2.5 rounded-xl outline-none focus:border-red-500 font-medium text-zinc-800 shadow-sm placeholder-zinc-450"
                />
              </div>

              {/* Tag Dropdowns rows */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                
                {/* Category select */}
                <div className="space-y-1">
                  <label className="text-[8px] font-bold text-zinc-400 uppercase font-mono tracking-wider flex items-center gap-1">
                    <Filter className="w-2.5 h-2.5" /> Filter Category
                  </label>
                  <select
                    value={selectedCatFilter}
                    onChange={(e) => setSelectedCatFilter(e.target.value)}
                    className="w-full bg-white border border-zinc-200 text-xs p-2 rounded-xl outline-none focus:border-red-500 text-slate-800"
                  >
                    <option value="All">All Categories</option>
                    <option value="Gadgets">Gadgets</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Kitchen Products">Kitchen Products</option>
                    <option value="Home Essentials">Home Essentials</option>
                    <option value="Beauty Products">Beauty Products</option>
                    <option value="Mobile Accessories">Mobile Accessories</option>
                    <option value="Fashion">Fashion</option>
                  </select>
                </div>

                {/* Homepage Weight State filter */}
                <div className="space-y-1">
                  <label className="text-[8px] font-bold text-zinc-400 uppercase font-mono tracking-wider flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" /> Homepage Weight
                  </label>
                  <select
                    value={selectedFeaturedFilter}
                    onChange={(e) => setSelectedFeaturedFilter(e.target.value)}
                    className="w-full bg-white border border-zinc-200 text-xs p-2 rounded-xl outline-none focus:border-red-500 text-slate-800"
                  >
                    <option value="All">All Listings</option>
                    <option value="featured">Featured On Main Grid</option>
                    <option value="isHot">Active Hot Price Drops</option>
                  </select>
                </div>

                {/* Sort Order */}
                <div className="space-y-1">
                  <label className="text-[8px] font-bold text-zinc-400 uppercase font-mono tracking-wider flex items-center gap-1">
                    <ArrowUpDown className="w-2.5 h-2.5" /> Sort Criteria
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-white border border-zinc-200 text-xs p-2 rounded-xl outline-none focus:border-red-500 text-slate-800 font-medium"
                  >
                    <option value="newest">Latest Deployed (Custom First)</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="alphabetical">Title Alphabetical</option>
                  </select>
                </div>

              </div>

            </div>

            {/* List block */}
            <div className="space-y-3.5 max-h-[850px] overflow-y-auto pr-1">
              
              <div className="flex justify-between items-center text-[10px] text-zinc-550 font-semibold px-1">
                <span>Result list: ({filteredProducts.length} curated matches)</span>
                {searchQuery || selectedCatFilter !== "All" || selectedFeaturedFilter !== "All" ? (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCatFilter("All");
                      setSelectedFeaturedFilter("All");
                    }}
                    className="text-red-500 hover:text-red-650 cursor-pointer text-[10px]"
                  >
                    Clear Filters
                  </button>
                ) : null}
              </div>

              {filteredProducts.length === 0 ? (
                <div className="border border-dashed p-10 rounded-2xl text-center text-zinc-400 space-y-2">
                  <Info className="w-8 h-8 text-zinc-300 mx-auto" />
                  <p className="text-xs font-mono">No matching curated catalog items discovered.</p>
                  <p className="text-[10px]">Create an item or clear search parameter query strings.</p>
                </div>
              ) : (
                filteredProducts.map((p) => {
                  const isEditing = editingId === p.id;
                  
                  return (
                    <div
                      key={p.id}
                      className={`border rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-start justify-between transition-all duration-300 ${
                        String(p.id || "").startsWith("custom_")
                          ? "bg-purple-50/25 border-purple-100/75 hover:bg-purple-50/40"
                          : "bg-zinc-50/30 border-zinc-100 hover:bg-zinc-50/70"
                      }`}
                    >
                      {/* Left thumbnail image & general details */}
                      <div className="flex gap-4 items-start flex-1 min-w-0 w-full">
                        <img 
                          src={p.image || undefined} 
                          className="w-14 h-14 rounded-xl object-contain bg-white border border-zinc-100 shadow-sm shrink-0 flex-start"
                          alt=""
                          referrerPolicy="no-referrer"
                        />

                        {/* Middle attributes */}
                        <div className="flex-1 space-y-1 w-full min-w-0 text-left">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[8px] bg-slate-900/10 text-slate-800 font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                              {p.category}
                            </span>
                            {String(p.id || "").startsWith("custom_") && (
                              <span className="text-[8px] bg-purple-500 text-white font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                                Custom List
                              </span>
                            )}
                          </div>

                          {isEditing ? (
                            <div className="space-y-3 pt-2 w-full text-left bg-zinc-50 border border-zinc-200/50 p-3 rounded-xl mt-1">
                              <div>
                                <label className="text-[8px] uppercase font-bold text-zinc-400 font-mono block mb-0.5">Product Title</label>
                                <input
                                  type="text"
                                  value={editTitle}
                                  onChange={(e) => setEditTitle(e.target.value)}
                                  className="bg-white border text-xs p-1.5 rounded-xl outline-none w-full text-zinc-900 font-semibold"
                                  placeholder="Title"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[8px] uppercase font-bold text-zinc-400 font-mono block mb-0.5">Price (INR)</label>
                                  <input
                                    type="text"
                                    value={editPrice}
                                    onChange={(e) => setEditPrice(e.target.value)}
                                    className="bg-white border text-xs p-1.5 rounded-xl outline-none w-full font-mono text-zinc-900 font-bold"
                                    placeholder="Price"
                                  />
                                </div>
                                <div>
                                  <label className="text-[8px] uppercase font-bold text-zinc-400 font-mono block mb-0.5">Category</label>
                                  <select
                                    value={editCategory}
                                    onChange={(e) => setEditCategory(e.target.value)}
                                    className="bg-white border text-xs p-1 rounded-xl outline-none w-full text-zinc-800 font-semibold"
                                  >
                                    <option value="Gadgets">Gadgets</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Kitchen Products">Kitchen Products</option>
                                    <option value="Home Essentials">Home Essentials</option>
                                    <option value="Beauty Products">Beauty Products</option>
                                    <option value="Mobile Accessories">Mobile Accessories</option>
                                    <option value="Fashion">Fashion</option>
                                  </select>
                                </div>
                              </div>
                              <div>
                                <label className="text-[8px] uppercase font-bold text-zinc-400 font-mono block mb-0.5">Target Affiliate URL</label>
                                <input
                                  type="text"
                                  value={editLink}
                                  onChange={(e) => setEditLink(e.target.value)}
                                  className="bg-white border text-[11px] p-1.5 rounded-xl outline-none w-full text-zinc-850 font-mono"
                                  placeholder="Outbound Link"
                                />
                              </div>
                              <div>
                                <label className="text-[8px] uppercase font-bold text-zinc-400 font-mono block mb-0.5">Photo Image Link</label>
                                <input
                                  type="text"
                                  value={editImage}
                                  onChange={(e) => setEditImage(e.target.value)}
                                  className="bg-white border text-[11px] p-1.5 rounded-xl outline-none w-full text-zinc-850 font-mono"
                                  placeholder="Photo Image Link"
                                />
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-1">
                              <h4 className="font-bold text-slate-950 text-xs leading-snug">{p.title}</h4>
                              <div className="flex flex-col gap-0.5 text-[10px] text-zinc-500 font-mono mt-1">
                                <p className="font-bold text-slate-900 flex items-center gap-1">
                                  <span>Price: {p.price}</span>
                                  <span className="text-[9px] text-zinc-450 normal-case">• Equivalent format value: INR MKT</span>
                                </p>
                                <p className="truncate text-[10.5px]">Outbound URL: <span className="text-purple-600 underline">{p.link}</span></p>
                              </div>
                            </div>
                          )}

                          {/* Quick attributes switch state row (Satisfying toggles) */}
                          {!isEditing && (
                            <div className="flex items-center gap-2 pt-2 text-[10px]">
                              {/* Toggle Featured */}
                              <button
                                onClick={() => handleToggleState(p, "featured")}
                                className={`px-2.5 py-1 rounded-lg border font-mono font-bold transition-all flex items-center gap-1 cursor-pointer select-none active:scale-95 ${
                                  p.featured
                                    ? "bg-amber-500 text-white border-amber-500"
                                    : "bg-white text-zinc-400 border-zinc-200 hover:text-zinc-600 hover:bg-zinc-100"
                                }`}
                              >
                                <Star className={`w-3 h-3 ${p.featured ? "fill-current" : ""}`} />
                                <span>Featured: {p.featured ? "ON MAIN" : "OFF"}</span>
                              </button>

                              {/* Toggle Hot deal drop */}
                              <button
                                onClick={() => handleToggleState(p, "isHot")}
                                className={`px-2.5 py-1 rounded-lg border font-mono font-bold transition-all flex items-center gap-1 cursor-pointer select-none active:scale-95 ${
                                  p.isHot
                                    ? "bg-red-500 text-white border-red-500"
                                    : "bg-white text-zinc-400 border-zinc-200 hover:text-zinc-650 hover:bg-zinc-100"
                                }`}
                              >
                                <Flame className={`w-3 h-3 ${p.isHot ? "fill-current text-white animate-pulse" : ""}`} />
                                <span>Hot Deal: {p.isHot ? "ACTIVE" : "OFF"}</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right action control column */}
                      <div className="flex items-center md:flex-col gap-1.5 mt-3 md:mt-0 w-full md:w-auto shrink-0 justify-end">
                        {isEditing ? (
                          <button
                            onClick={() => handleSaveInline(p)}
                            className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl flex items-center gap-1 shadow-sm cursor-pointer border border-emerald-500"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>Save Listing</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleStartEdit(p)}
                            className="bg-zinc-100 hover:bg-zinc-200 text-slate-800 text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl flex items-center gap-1 cursor-pointer border border-zinc-200"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>Modify</span>
                          </button>
                        )}

                        {deletingId === p.id ? (
                          <div className="flex items-center gap-1 md:flex-col w-full min-w-[90px] animate-scaleUp">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteProduct(p.id);
                                setDeletingId(null);
                              }}
                              className="bg-red-650 hover:bg-red-700 active:scale-95 text-white text-[9px] font-black uppercase tracking-wider px-2 py-1.5 rounded-xl flex items-center justify-center gap-1 border border-red-650 cursor-pointer w-full transition-all"
                            >
                              <Check className="w-3 h-3" />
                              <span>Confirm</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingId(null)}
                              className="bg-zinc-100 hover:bg-zinc-200 text-slate-800 text-[9px] font-black uppercase tracking-wider px-2 py-1.5 rounded-xl flex items-center justify-center border border-zinc-200 cursor-pointer w-full transition-all"
                            >
                              <span>Cancel</span>
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setDeletingId(p.id);
                            }}
                            className="bg-red-55 hover:bg-red-100 text-red-600 text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl flex items-center gap-1 border border-red-100 cursor-pointer transition-all"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>

                    </div>
                  );
                })
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
