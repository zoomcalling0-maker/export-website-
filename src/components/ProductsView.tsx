import React, { useState, useEffect } from "react";
import { CATEGORIES, PRODUCTS } from "../data/products";
import { Product } from "../types";
import { Filter, SlidersHorizontal, Search, ArrowUpDown, ChevronRight, Hash, Layers, X, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { getProxyImageUrl } from "../utils/imageProxy";

interface ProductsViewProps {
  initialCategorySlug?: string;
  onSelectProduct: (productSlug: string) => void;
}

export default function ProductsView({ initialCategorySlug, onSelectProduct }: ProductsViewProps) {
  // State for filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategorySlug || "all");
  const [maxMoq, setMaxMoq] = useState(150);
  const [selectedFabric, setSelectedFabric] = useState("all");
  const [sortBy, setSortBy] = useState<"popular" | "moq-asc" | "moq-desc" | "name-asc">("popular");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync state if category changes from outer navigation (e.g. mega menu clicks)
  useEffect(() => {
    if (initialCategorySlug) {
      setSelectedCategory(initialCategorySlug);
    }
  }, [initialCategorySlug]);

  // Available Fabrics extracted dynamically or hardcoded for simple premium categorization
  const fabricTypes = ["all", "Polyester", "Cotton", "Nylon", "Spandex"];

  // Filter products logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Search Query
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // 2. Category selection
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;

    // 3. MOQ Threshold
    const matchesMoq = product.moq <= maxMoq;

    // 4. Fabric Blend matches
    const matchesFabric = selectedFabric === "all" || 
                          product.fabricBlend.toLowerCase().includes(selectedFabric.toLowerCase());

    return matchesSearch && matchesCategory && matchesMoq && matchesFabric;
  });

  // Sort products logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "moq-asc":
        return a.moq - b.moq;
      case "moq-desc":
        return b.moq - a.moq;
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "popular":
      default:
        // sort popular first, then name
        const aPop = a.isPopular ? 1 : 0;
        const bPop = b.isPopular ? 1 : 0;
        if (bPop !== aPop) return bPop - aPop;
        return a.name.localeCompare(b.name);
    }
  });

  const activeCategoryDetail = CATEGORIES.find(c => c.slug === selectedCategory);

  const activeFiltersCount = 
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedFabric !== "all" ? 1 : 0) +
    (maxMoq !== 150 ? 1 : 0) +
    (searchQuery !== "" ? 1 : 0);

  const renderFiltersBlock = (isMobile: boolean) => {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-150 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-950 flex items-center gap-1.5 font-display">
            <SlidersHorizontal className="h-4 w-4 text-zinc-700" />
            Filters
          </span>
          {(searchQuery !== "" || selectedCategory !== "all" || maxMoq !== 150 || selectedFabric !== "all") && (
            <button
              id={isMobile ? "filter-clear-btn-mobile" : "filter-clear-btn"}
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setMaxMoq(150);
                setSelectedFabric("all");
                setSortBy("popular");
              }}
              className="text-[10px] uppercase font-bold text-emerald-600 hover:text-emerald-700 transition-colors font-mono"
            >
              Clear All
            </button>
          )}
        </div>

        {/* A. Search Input */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block font-display">Search Products</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product name, fabric..."
              className="w-full text-xs text-zinc-805 border border-zinc-200 rounded-lg p-2.5 pl-9 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-900 focus:border-zinc-900 font-medium"
            />
          </div>
        </div>

        {/* B. Category Filter Links list */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block font-display">Filter by Category</label>
          <div className="space-y-1">
            <button
              id={isMobile ? "cat-filter-all-btn-mobile" : "cat-filter-all-btn"}
              onClick={() => {
                setSelectedCategory("all");
                if (isMobile) setIsMobileFilterOpen(false);
              }}
              className={`w-full text-left text-xs font-medium py-1.5 px-2.5 rounded-lg transition-all flex items-center justify-between ${
                selectedCategory === "all" 
                  ? "bg-zinc-900 text-white font-semibold" 
                  : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
              }`}
            >
              <span>All Products</span>
              <span className={`text-[10px] font-mono ${selectedCategory === "all" ? "text-zinc-350" : "text-zinc-400"}`}>
                {PRODUCTS.length}
              </span>
            </button>
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter(p => p.category === cat.slug).length;
              return (
                <button
                  key={cat.id}
                  id={isMobile ? `cat-filter-${cat.slug}-btn-mobile` : `cat-filter-${cat.slug}-btn`}
                  onClick={() => {
                    setSelectedCategory(cat.slug);
                    if (isMobile) setIsMobileFilterOpen(false);
                  }}
                  className={`w-full text-left text-xs font-medium py-1.5 px-2.5 rounded-lg transition-all flex items-center justify-between ${
                    selectedCategory === cat.slug 
                      ? "bg-zinc-900 text-white font-semibold" 
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                  }`}
                >
                  <span className="truncate pr-2">{cat.name}</span>
                  <span className={`text-[10px] font-mono ${selectedCategory === cat.slug ? "text-zinc-350" : "text-zinc-400"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* C. MOQ Threshold Slider */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block font-display">Min Order Qty (MOQ)</label>
            <span className="text-xs font-mono text-zinc-800 font-bold bg-zinc-100 px-2 py-0.5 rounded">{maxMoq} Pcs</span>
          </div>
          <input
            type="range"
            min="20"
            max="150"
            step="5"
            value={maxMoq}
            onChange={(e) => setMaxMoq(parseInt(e.target.value))}
            className="w-full h-1.5 bg-zinc-150 rounded-lg appearance-none cursor-pointer accent-zinc-950"
          />
          <div className="flex justify-between text-[8px] text-zinc-400 font-mono">
            <span>20 Units low moq</span>
            <span>150 Units max</span>
          </div>
        </div>

        {/* D. Fabric selection */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block font-display">Fabric Material</label>
          <div className="flex flex-wrap gap-1.5">
            {fabricTypes.map((fab) => (
              <button
                key={fab}
                id={isMobile ? `fabric-filter-${fab.toLowerCase()}-btn-mobile` : `fabric-filter-${fab.toLowerCase()}-btn`}
                onClick={() => setSelectedFabric(fab)}
                className={`rounded-full px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider border transition-colors ${
                  selectedFabric === fab
                    ? "bg-zinc-900 text-white border-zinc-950"
                    : "bg-white text-zinc-500 border-zinc-200 hover:border-zinc-300"
                }`}
              >
                {fab === "all" ? "Any Fabric" : fab}
              </button>
            ))}
          </div>
        </div>

        {/* E. Sorting */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block font-display">Sort By</label>
          <div className="relative">
            <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full text-xs text-zinc-700 border border-zinc-200 rounded-lg p-2.5 pl-9 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950 cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="moq-asc">Min Order: Low to High</option>
              <option value="moq-desc">Min Order: High to Low</option>
              <option value="name-asc">Alphabetical: A-Z</option>
            </select>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white text-zinc-900 min-h-screen">
      
      {/* 2A. Mobile Slide-out Left Sidebar Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 lg:hidden"
            />

            {/* Left sliding sheet */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 shadow-2xl lg:hidden flex flex-col"
            >
              <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 font-mono">Catalog Navigator</span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 font-display">Contract Filters</h3>
                </div>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="rounded-full hover:bg-zinc-100 p-2 text-zinc-500 hover:text-zinc-900 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {renderFiltersBlock(true)}
              </div>

              <div className="p-4 border-t border-zinc-100 bg-zinc-50/50">
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-xs font-bold uppercase tracking-wider text-center transition-colors"
                >
                  View {sortedProducts.length} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 1. Header Banner */}
      <section className="border-b border-zinc-150/60 bg-zinc-50/30 py-12 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-xl">
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 font-mono">Premium Wholesale Shop</span>
            <h1 className="text-3xl font-black tracking-tight text-zinc-900 mt-2 uppercase font-display sm:text-4xl">
              {selectedCategory === "all" ? "Explore Our activewear catalog" : activeCategoryDetail?.name}
            </h1>
            <p className="mt-2 text-xs text-zinc-500 leading-relaxed font-sans">
              {selectedCategory === "all" 
                ? "Browse our range of technical performance activewear available for bulk manufacturing and custom ODM branding. Fast worldwide delivery."
                : activeCategoryDetail?.description}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Catalog Area */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* A. Sticky Left Sidebar Filters for Desktop */}
          <aside className="hidden lg:block lg:col-span-1 lg:sticky lg:top-24 h-fit bg-zinc-50/35 border border-zinc-200/60 rounded-2xl p-6 self-start space-y-6">
            {renderFiltersBlock(false)}
          </aside>

          {/* B. Product Grid Area - taking 3 cols on desktop */}
          <main className="lg:col-span-3">
            
            {/* Top Stat Summary & Mobile Filter trigger bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-100 pb-3 mb-6 gap-3">
              <div className="text-xs text-zinc-400 font-mono tracking-tight uppercase">
                Showing <strong className="text-zinc-800">{sortedProducts.length}</strong> of <strong className="text-zinc-600">{PRODUCTS.length}</strong> luxurious styles
              </div>
              
              <div className="flex items-center gap-2">
                {/* Mobile Filter Trigger Button */}
                <button
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 border border-zinc-205 hover:border-zinc-900 text-zinc-800 hover:text-zinc-950 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors bg-white shadow-xs"
                >
                  <Filter className="h-3 w-3 text-zinc-500" />
                  <span>Filters</span>
                  {activeFiltersCount > 0 && (
                    <span className="flex items-center justify-center w-4 h-4 bg-zinc-900 text-white text-[8px] font-bold rounded-full font-mono">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>

                {selectedFabric !== "all" && (
                  <div className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest bg-emerald-50 border border-emerald-150 px-2.5 py-0.5 rounded-full text-emerald-600 font-mono">
                    Fabric: {selectedFabric}
                  </div>
                )}
              </div>
            </div>

            {sortedProducts.length === 0 ? (
              <div className="py-20 text-center border border-dashed border-zinc-200 rounded-2xl bg-zinc-50/20">
                <Layers className="h-8 w-8 text-zinc-300 mx-auto mb-2" />
                <h3 className="text-sm font-bold text-zinc-805 uppercase">No Apparel Match Found</h3>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto mt-1 leading-normal">
                  No products met the filter combination. Try clearing some filters or dragging the MOQ limit slider upwards.
                </p>
                <button
                  id="reset-filter-full-btn"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setMaxMoq(250);
                    setSelectedFabric("all");
                    setSortBy("popular");
                  }}
                  className="mt-4 rounded-lg bg-zinc-900 px-6 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-zinc-800 transition-colors"
                >
                  View All Styles
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {sortedProducts.map((prod) => {
                    const lowestPriceBreak = prod.priceTiers[prod.priceTiers.length - 1].pricePerUnit;
                    const highestPriceBreak = prod.priceTiers[0].pricePerUnit;
                    
                    // Simple deterministic review score based on product name length for natural feel
                    const fakeReviews = (prod.name.length * 3) % 25 + 15;
                    const ratingStar = 5;

                    return (
                      <motion.div
                        key={prod.id}
                        layout
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="group border border-zinc-150/70 rounded-xl bg-white overflow-hidden p-3.5 cursor-pointer hover:border-zinc-400 hover:shadow-xl hover:shadow-zinc-100/40 transition-all flex flex-col justify-between"
                        onClick={() => onSelectProduct(prod.slug)}
                      >
                        <div>
                          {/* Card Image */}
                          <div className="aspect-[4/5] relative overflow-hidden rounded-lg bg-zinc-50 select-none">
                            <img 
                              src={getProxyImageUrl(prod.images[0])} 
                              alt={prod.name} 
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                            />
                            
                            {/* MOQ Badge top-left */}
                            <div className="absolute top-2.5 left-2.5 bg-white border border-zinc-200/85 rounded-full px-2.5 py-1 text-[9px] font-bold text-zinc-900 uppercase font-mono shadow-xs">
                              Min. Order: {prod.moq} pcs
                            </div>

                            {/* Popular Ribbon if true */}
                            {prod.isPopular && (
                              <div className="absolute top-2.5 right-2.5 bg-emerald-500 rounded-full px-2.5 py-1 text-[9px] font-bold text-white uppercase tracking-wider shadow-xs animate-pulse">
                                Best Seller
                              </div>
                            )}

                            {/* Quick view button overlay on hover */}
                            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <span className="bg-white/95 text-zinc-900 text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-full shadow-lg border border-zinc-105">
                                View Details
                              </span>
                            </div>
                          </div>

                          {/* Card Meta Content */}
                          <div className="mt-4">
                            <div className="flex items-center gap-1 text-[10px] text-amber-500 font-semibold mb-1">
                              <div className="flex gap-0.5">
                                {[...Array(ratingStar)].map((_, i) => (
                                  <Star key={i} className="h-3 w-3 fill-current text-amber-400" />
                                ))}
                              </div>
                              <span className="text-zinc-500 text-[10px] ml-0.5">({fakeReviews} reviews)</span>
                            </div>

                            <span className="text-[10px] text-zinc-400 uppercase tracking-widest block font-mono font-bold">
                              {prod.fabricBlend.split('/')[0]}
                            </span>
                            
                            <h3 className="text-sm font-bold text-zinc-900 transition-colors mt-0.5 line-clamp-1 font-display uppercase tracking-tight">
                              {prod.name}
                            </h3>
                            
                            <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed font-sans">
                              {prod.description}
                            </p>
                          </div>
                        </div>

                        {/* Interactive Color swatch previews directly on card */}
                        <div className="mt-3 flex items-center gap-1.5">
                          {prod.colors.slice(0, 4).map((color, cIdx) => (
                            <span 
                              key={cIdx} 
                              className="h-3 w-3 rounded-full border border-zinc-300 block shadow-xs" 
                              style={{ backgroundColor: color.hex }}
                              title={color.name}
                            />
                          ))}
                          {prod.colors.length > 4 && (
                            <span className="text-[9px] text-zinc-450 font-mono font-bold">
                              +{prod.colors.length - 4} colors
                            </span>
                          )}
                        </div>

                        {/* Card pricing and details action strip */}
                        <div className="mt-4 pt-3.5 border-t border-zinc-100 flex items-end justify-between">
                          <div>
                            <span className="text-[9px] text-zinc-400 uppercase tracking-widest block font-mono font-bold">Wholesale Price</span>
                            <span className="text-sm font-black font-mono text-zinc-900">
                              ${lowestPriceBreak.toFixed(2)} - ${highestPriceBreak.toFixed(2)}
                            </span>
                            <span className="text-[9px] text-zinc-400 block">per unit</span>
                          </div>
                          
                          <span className="text-[10px] uppercase font-bold text-emerald-600 group-hover:text-emerald-700 transition-all flex items-center gap-1 font-display">
                            Customize <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>

                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

            {/* Quick trust strip below catalog */}
            <div className="mt-16 bg-zinc-50 border border-zinc-150 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans">
              <div className="text-zinc-500 tracking-tight leading-normal max-w-xl">
                ✨ <strong>Need custom fabric blends or specific GSM weights?</strong> We provide dynamic custom production runs and pattern design starting at 500 pieces. Let us help build your collection!
              </div>
              <button
                id="catalog-footer-contact"
                onClick={() => onSelectProduct("aerofleece-heavyweight-hoodie")}
                className="rounded-lg bg-zinc-900 px-4 py-2 font-bold text-[10px] uppercase text-white hover:bg-zinc-800 tracking-wider shrink-0 transition-colors"
              >
                Request Free Fabric Samples
              </button>
            </div>

          </main>

        </div>
      </div>

    </div>
  );
}
