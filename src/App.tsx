import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import CategoryPage from "./components/CategoryPage";
import ProductDetailPage from "./components/ProductDetailPage";
import AdminPortal from "./components/AdminPortal";
import AdminSecurityGate from "./components/AdminSecurityGate";
import AIHelper from "./components/AIHelper";
import CompareDrawer from "./components/CompareDrawer";
import { 
  AboutPage, 
  ContactPage, 
  PrivacyPolicyPage, 
  DisclaimerPage, 
  TermsPage 
} from "./components/TextPages";
import { Product } from "./types";
import { INITIAL_PRODUCTS } from "./data";
import { ArrowUp, Award, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Helper to safely append or replace a query parameter in a URL string without constructing URL objects
function safeAppendParam(url: string, key: string, value: string): string {
  if (!url) return "";
  const cleanKey = key.trim();
  const cleanValue = value.trim();
  if (!cleanKey) return url;

  // Find index of '?'
  const qIndex = url.indexOf('?');
  if (qIndex === -1) {
    return `${url}?${cleanKey}=${encodeURIComponent(cleanValue)}`;
  }
  
  const base = url.substring(0, qIndex);
  const search = url.substring(qIndex + 1);
  const params = search ? search.split('&') : [];
  
  let keyFound = false;
  const updatedParams = params.map(p => {
    const parts = p.split('=');
    const paramKey = decodeURIComponent(parts[0] || '').trim();
    if (paramKey === cleanKey) {
      keyFound = true;
      return `${parts[0]}=${encodeURIComponent(cleanValue)}`;
    }
    return p;
  });

  if (!keyFound) {
    updatedParams.push(`${encodeURIComponent(cleanKey)}=${encodeURIComponent(cleanValue)}`);
  }

  const newSearch = updatedParams.join('&');
  return newSearch ? `${base}?${newSearch}` : base;
}

// Helper to safely extract search parameter from location.search without URLSearchParams
function safeGetQueryParam(search: string, paramName: string): string | null {
  const query = search.startsWith('?') ? search.substring(1) : search;
  if (!query) return null;
  const pairs = query.split('&');
  for (const pair of pairs) {
    const [key, val] = pair.split('=');
    if (decodeURIComponent(key || '').trim() === paramName) {
      return decodeURIComponent(val || '');
    }
  }
  return null;
}

export default function App() {
  // Primary States
  const [tab, setTab] = useState<string>("home");
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Filtering parameters
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Comparison & Fav Tray States
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [favoriteList, setFavoriteList] = useState<Product[]>([]);

  // Creator Mode State
  const [creatorMode, setCreatorMode] = useState<boolean>(false);
  const [isCreatorAuthenticated, setIsCreatorAuthenticated] = useState<boolean>(false);
  const [affiliateTag, setAffiliateTag] = useState<string>("helpyhands-20");
  const [showAdminEntry, setShowAdminEntry] = useState<boolean>(() => {
    return localStorage.getItem("helpyhand_show_creator_portal") === "true";
  });

  const [scrolled, setScrolled] = useState(false);

  // Re-load cache products on mount
  useEffect(() => {
    const cachedProducts = localStorage.getItem("helpyhand_products");
    let currentProductsList = INITIAL_PRODUCTS;
    if (cachedProducts) {
      try {
        currentProductsList = JSON.parse(cachedProducts);
        setProducts(currentProductsList);
      } catch (e) {
        setProducts(INITIAL_PRODUCTS);
        localStorage.setItem("helpyhand_products", JSON.stringify(INITIAL_PRODUCTS));
      }
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem("helpyhand_products", JSON.stringify(INITIAL_PRODUCTS));
    }

    const cachedTag = localStorage.getItem("helpyhand_tag");
    if (cachedTag) {
      setAffiliateTag(cachedTag);
    }

    // Extract retro static HTML URL routes or parameters for seamless SPA transition
    const pathname = window.location.pathname.toLowerCase();
    const searchString = window.location.search;

    // Check query params to toggle the visibility of the Creator Portal button
    const isCreatorQuery = safeGetQueryParam(searchString, "creator") === "true" || 
                           safeGetQueryParam(searchString, "admin") === "true" ||
                           safeGetQueryParam(searchString, "portal") === "true";
    const isCustomerQuery = safeGetQueryParam(searchString, "customer") === "true" || 
                             safeGetQueryParam(searchString, "shopper") === "true";

    if (isCreatorQuery) {
      setShowAdminEntry(true);
      localStorage.setItem("helpyhand_show_creator_portal", "true");
    } else if (isCustomerQuery) {
      setShowAdminEntry(false);
      localStorage.removeItem("helpyhand_show_creator_portal");
    }

    if (pathname.includes("categories") || pathname.includes("categories.html")) {
      setTab("categories");
      const catParam = safeGetQueryParam(searchString, "cat");
      if (catParam) {
        setSelectedCategory(catParam);
      }
    } else if (pathname.includes("product") || pathname.includes("product.html")) {
      const idParam = safeGetQueryParam(searchString, "id");
      if (idParam) {
        const found = currentProductsList.find(p => String(p.id) === String(idParam));
        if (found) {
          // Re-embed affiliate tag if set
          let finalLink = found.link || "https://amazon.com";
          const currentTag = cachedTag || affiliateTag;
          if (currentTag.trim()) {
            finalLink = safeAppendParam(finalLink, "tag", currentTag);
          }
          setSelectedProduct({ ...found, link: finalLink });
          setTab("product");
        } else {
          setTab("categories");
        }
      } else {
        setTab("categories");
      }
    } else if (pathname.includes("about") || pathname.includes("about.html")) {
      setTab("about");
    } else if (pathname.includes("contact") || pathname.includes("contact.html")) {
      setTab("contact");
    } else if (pathname.includes("privacy-policy") || pathname.includes("privacy-policy.html") || pathname.includes("privacy")) {
      setTab("privacy");
    } else if (pathname.includes("disclaimer") || pathname.includes("disclaimer.html")) {
      setTab("disclaimer");
    } else if (pathname.includes("terms") || pathname.includes("terms.html")) {
      setTab("terms");
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update listings database
  const saveProductsToStorage = (updatedList: Product[]) => {
    setProducts(updatedList);
    localStorage.setItem("helpyhand_products", JSON.stringify(updatedList));
  };

  const handleAddProduct = (newP: Product) => {
    const list = [newP, ...products];
    saveProductsToStorage(list);
  };

  const handleDeleteProduct = (id: string) => {
    const list = products.filter(p => p.id !== id);
    saveProductsToStorage(list);
    // clean trays
    setCompareList(prev => prev.filter(p => p.id !== id));
    setFavoriteList(prev => prev.filter(p => p.id !== id));
  };

  const handleUpdateProduct = (updatedP: Product) => {
    const list = products.map(p => p.id === updatedP.id ? updatedP : p);
    saveProductsToStorage(list);
  };

  const handleSaveAffiliateTag = (tag: string) => {
    setAffiliateTag(tag);
    localStorage.setItem("helpyhand_tag", tag);
  };

  const handleResetToDefaults = () => {
    saveProductsToStorage(INITIAL_PRODUCTS);
    setAffiliateTag("helpyhands-20");
    localStorage.removeItem("helpyhand_tag");
  };

  // Compare toggling (Limit of up to 3 items for grid design)
  const handleToggleCompare = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    if (compareList.some(item => item.id === product.id)) {
      setCompareList(prev => prev.filter(item => item.id !== product.id));
    } else {
      if (compareList.length >= 3) {
        alert("Comparison grid is locked on maximum limit of 3 products. Please release a slot first.");
        return;
      }
      setCompareList(prev => [...prev, product]);
    }
  };

  // Favorite Toggling
  const handleToggleFavorite = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favoriteList.some(item => item.id === product.id)) {
      setFavoriteList(prev => prev.filter(item => item.id !== product.id));
    } else {
      setFavoriteList(prev => [...prev, product]);
    }
  };

  // Dynamically append passive affiliate tag parameters during runtime
  const getMappedProducts = (): Product[] => {
    return products.map(p => {
      const originalUrl = p.link || "https://amazon.com";
      if (!affiliateTag.trim()) return p;
      return { ...p, link: safeAppendParam(originalUrl, "tag", affiliateTag) };
    });
  };

  const mappedProducts = getMappedProducts();

  const handleSelectProductFromCard = (p: Product) => {
    // Re-bind to mapped values with tracking tag
    const mapped = mappedProducts.find(item => item.id === p.id) || p;
    setSelectedProduct(mapped);
    setTab("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectCategoryFromWidget = (category: string) => {
    setSelectedCategory(category);
    setTab("categories");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTabTransition = (targetTab: string) => {
    setTab(targetTab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Render correct page
  const renderViewContent = () => {
    switch (tab) {
      case "home":
        return (
          <HomePage
            products={mappedProducts}
            onSelectProduct={handleSelectProductFromCard}
            onSelectCategory={handleSelectCategoryFromWidget}
            onToggleCompare={handleToggleCompare}
            compareList={compareList}
            onToggleFavorite={handleToggleFavorite}
            favoriteList={favoriteList}
          />
        );
      case "categories":
        return (
          <CategoryPage
            products={mappedProducts}
            onSelectProduct={handleSelectProductFromCard}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onToggleCompare={handleToggleCompare}
            compareList={compareList}
            onToggleFavorite={handleToggleFavorite}
            favoriteList={favoriteList}
          />
        );
      case "product":
        if (!selectedProduct) {
          return (
            <div className="py-20 text-center text-xs text-zinc-500 font-mono">
              Error: No focus product target listed. Select another card from catalogs.
            </div>
          );
        }
        return (
          <ProductDetailPage
            product={selectedProduct}
            allProducts={mappedProducts}
            onBack={() => handleTabTransition("categories")}
            onSelectProduct={handleSelectProductFromCard}
            onToggleCompare={handleToggleCompare}
            compareList={compareList}
            onToggleFavorite={handleToggleFavorite}
            favoriteList={favoriteList}
          />
        );
      case "about":
        return <AboutPage />;
      case "contact":
        return <ContactPage onBack={() => handleTabTransition("home")} />;
      case "privacy":
        return <PrivacyPolicyPage />;
      case "disclaimer":
        return <DisclaimerPage />;
      case "terms":
        return <TermsPage />;
      case "admin":
        if (!showAdminEntry) {
          return (
            <div className="py-20 text-center font-mono text-xs text-zinc-500">
              Viewing route unrecognized.
            </div>
          );
        }
        if (!isCreatorAuthenticated) {
          return (
            <AdminSecurityGate
              onUnlock={() => {
                setIsCreatorAuthenticated(true);
                setCreatorMode(true);
              }}
              onCancel={() => handleTabTransition("home")}
            />
          );
        }
        return (
          <AdminPortal
            products={products}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            onUpdateProduct={handleUpdateProduct}
            affiliateTag={affiliateTag}
            onSaveAffiliateTag={handleSaveAffiliateTag}
            onResetToDefaults={handleResetToDefaults}
          />
        );
      default:
        return (
          <div className="py-20 text-center font-mono text-xs">
            Viewing route unrecognized.
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans select-none overflow-x-hidden">
      
      {/* Sticky responsive Navbar */}
      <Navbar
        currentTab={tab}
        onChangeTab={handleTabTransition}
        onSearch={setSearchTerm}
        creatorMode={creatorMode}
        showAdminEntry={showAdminEntry}
      />

      {/* Floating Favorites List Indicator */}
      {favoriteList.length > 0 && tab !== "admin" && (
        <div className="fixed top-20 right-6 z-30 bg-white border border-rose-100 rounded-2xl px-3.5 py-2.5 shadow-lg flex items-center gap-2.5 animate-fadeIn">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping inline-block" />
          <span className="text-[11px] font-bold text-slate-800">
            Saved Favorites ({favoriteList.length})
          </span>
          <button 
            onClick={() => {
              // Easily query categories with saved items
              setSearchTerm("");
              setProducts(products.filter(p => favoriteList.some(item => item.id === p.id)));
              setTab("categories");
            }}
            className="text-[10px] uppercase font-bold text-rose-500 font-mono hover:underline"
          >
            Show Items
          </button>
          <button 
            onClick={() => setFavoriteList([])}
            className="text-[10px] text-zinc-400 hover:text-black hover:underline ml-1 font-mono"
          >
            Clear
          </button>
        </div>
      )}

      {/* Main Core View Area with slide animation */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab + (selectedProduct?.id || "")}
            initial={{ opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -7 }}
            transition={{ duration: 0.2 }}
          >
            {renderViewContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Slide-up Comparison Bar Drawer */}
      <CompareDrawer
        compareList={compareList}
        onRemove={(p) => setCompareList(prev => prev.filter(item => item.id !== p.id))}
        onClear={() => setCompareList([])}
      />

      {/* Floating Action Button (FAB) and Chatbox Slider */}
      <AIHelper
        products={mappedProducts}
        onSelectProduct={handleSelectProductFromCard}
      />

      {/* Rich polished Slate Footer */}
      <Footer
        onChangeTab={handleTabTransition}
        creatorMode={creatorMode}
        showAdminEntry={showAdminEntry}
        onToggleCreatorMode={() => {
          if (creatorMode) {
            setCreatorMode(false);
            setIsCreatorAuthenticated(false);
            handleTabTransition("home");
          } else {
            handleTabTransition("admin");
          }
        }}
      />

      {/* Scroll to top */}
      {scrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-6 bg-slate-900/90 text-white p-3.5 hover:bg-slate-950 rounded-full shadow-lg border border-slate-800/50 z-30 transition-all hover:scale-105"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

    </div>
  );
}
