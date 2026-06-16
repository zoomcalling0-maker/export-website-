import React, { useState } from "react";
import { CATEGORIES, PRODUCTS } from "../data/products";
import { ArrowUpRight, Scale, ShieldCheck, Zap, Factory, Award, ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, Star, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HomeViewProps {
  onNavigate: (view: string, params?: { category?: string; product?: string }) => void;
  onOpenGeneralInquiry: () => void;
}

export default function HomeView({ onNavigate, onOpenGeneralInquiry }: HomeViewProps) {
  // Slider calculation state for the "Interactive Wholesale Price Estimator"
  const [estimateQty, setEstimateQty] = useState(75);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>("tracksuits");
  const [selectedProductId, setSelectedProductId] = useState<string>("");

  // Get products filtered by selected category
  const filteredProducts = React.useMemo(() => {
    return PRODUCTS.filter(p => p.category === selectedCategorySlug);
  }, [selectedCategorySlug]);

  // Sync selected product state
  React.useEffect(() => {
    if (filteredProducts.length > 0) {
      const exists = filteredProducts.some(p => p.id === selectedProductId);
      if (!exists) {
        setSelectedProductId(filteredProducts[0].id);
      }
    }
  }, [filteredProducts, selectedProductId]);

  const selectedProduct = React.useMemo(() => {
    return PRODUCTS.find(p => p.id === selectedProductId) || filteredProducts[0] || PRODUCTS[0];
  }, [selectedProductId, filteredProducts]);

  // Video player section states
  const [activeVideoTab, setActiveVideoTab] = useState<'knitting' | 'tailoring' | 'pattern'>('knitting');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Category carousel states & ref
  const [isHovered, setIsHovered] = useState(false);
  const [visibleItems, setVisibleItems] = useState(4);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleItems(1);
      } else if (window.innerWidth < 768) {
        setVisibleItems(2);
      } else if (window.innerWidth < 1024) {
        setVisibleItems(3);
      } else {
        setVisibleItems(4);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleScroll = (direction: 'next' | 'prev') => {
    const container = scrollRef.current;
    if (!container) return;
    
    const cardWidth = container.clientWidth / visibleItems;
    const scrollAmount = direction === 'next' ? cardWidth : -cardWidth;
    
    // Check boundaries for wraparound
    const isAtEnd = Math.ceil(container.scrollLeft + container.clientWidth) >= container.scrollWidth - 10;
    const isAtStart = container.scrollLeft <= 10;
    
    if (direction === 'next' && isAtEnd) {
      container.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === 'prev' && isAtStart) {
      container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Auto-scrolling from right to left every 4 seconds
  React.useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      const container = scrollRef.current;
      if (!container) return;
      
      const cardWidth = container.clientWidth / visibleItems;
      const isAtEnd = Math.ceil(container.scrollLeft + container.clientWidth) >= container.scrollWidth - 10;
      
      if (isAtEnd) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: cardWidth, behavior: 'smooth' });
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [isHovered, visibleItems]);

  // Multiplier or cost estimates based on quantities
  const getSimulatedPricing = () => {
    if (!selectedProduct) {
      return {
        unitPrice: "0.00",
        totalCost: "0",
        setupSaves: "$150 Setup Fee Applied",
        shipSaves: "Standard Freight/Sea"
      };
    }

    const tier = selectedProduct.priceTiers.find((t) => {
      if (t.maxQty === "unlimited") {
        return estimateQty >= t.minQty;
      }
      return estimateQty >= t.minQty && estimateQty <= t.maxQty;
    }) || selectedProduct.priceTiers[0];

    const targetPrice = tier ? tier.pricePerUnit : 0;
    const totalCost = targetPrice * estimateQty;
    const setupSaves = estimateQty >= 100 ? "Free Screen-Print Setup" : "$150 Setup Fee Applied";
    const shipSaves = estimateQty >= 250 ? "Free Air Freight" : "Standard Freight Shipping";

    return {
      unitPrice: targetPrice.toFixed(2),
      totalCost: totalCost.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 }),
      setupSaves,
      shipSaves
    };
  };

  const pricingResult = getSimulatedPricing();

  // Animations variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const itemFade = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="bg-white text-zinc-900">
      
      {/* 1. Hero Section - Massive Elegant Whitespace, Ultra High-Contrast Typography */}
      <section className="relative px-6 py-20 lg:px-8 lg:py-32 overflow-hidden border-b border-zinc-100">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-500 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                OEM/ODM Sportswear Plant No. 4
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl font-black tracking-tighter text-zinc-900 sm:text-6xl uppercase leading-none font-display"
            >
              High-Grade Activewear. <br />
              <span className="text-zinc-400 font-light lowercase font-serif italic">manufactured for</span> elite labels.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-base leading-relaxed text-zinc-500 max-w-xl"
            >
              We are a certified sportswear wholesale manufacturer with a multi-national footprint. From yarn-dyeing and customizable 4-way stretch compression blends to laser-guided sewing lines, we produce activewear matching strict technical specs.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <button
                id="hero-btn-explore"
                onClick={() => onNavigate("products")}
                className="group flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-zinc-800 transition-all cursor-pointer"
              >
                Browse Collections
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              
              <button
                id="hero-btn-consultation"
                onClick={onOpenGeneralInquiry}
                className="rounded-full border border-zinc-200 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-zinc-700 hover:border-zinc-900 hover:text-zinc-900 transition-all cursor-pointer"
              >
                Inquire Production Slots
              </button>
            </motion.div>
          </div>
        </div>

        {/* Floating Minimalist Geometric Wireframe Design Accent */}
        <div className="absolute right-0 bottom-0 top-0 hidden lg:flex items-center justify-center w-1/2 select-none pointer-events-none opacity-[0.03]">
          <span className="font-mono text-[24rem] font-black tracking-tighter">VERTEX</span>
        </div>
      </section>

      {/* Video Tour & Factory Vision Section */}
      <section className="bg-zinc-950 text-white py-24 px-6 lg:px-8 border-b border-zinc-900 relative">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
        <div className="mx-auto max-w-7xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hand Card: High Impact Copy Block */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 border border-zinc-800 px-3 py-1 text-[10px] uppercase font-bold tracking-widest text-emerald-400 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Operational Video Tour
              </span>
              <h2 className="text-3xl font-black uppercase text-white font-display tracking-tight sm:text-4xl leading-none">
                Who we are <br/> & <span className="text-zinc-500 font-light lowercase font-serif italic">what we construct</span>
              </h2>
            </div>

            {/* Right Hand Card: The Video Player */}
            <div className="lg:col-span-7">
              
              {/* The Video Display Frame container */}
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-zinc-800 bg-black/40 group shadow-2xl">
                
                {/* Embedded HTML5 Video */}
                {isPlaying ? (
                  <video
                    key="factory-tour-video"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="w-full h-full object-cover transition-all duration-500 scale-[1.02] group-hover:scale-100"
                  >
                    <source
                      src="https://assets.mixkit.co/videos/preview/mixkit-sewing-machine-stitching-fabric-close-up-41270-large.mp4"
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/40 backdrop-blur-xs">
                    <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono">Stream Paused</span>
                  </div>
                )}

                {/* Ambient Visual overlay: Dark gradients */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-transparent to-transparent h-20 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/60 via-transparent to-transparent h-12 pointer-events-none" />

                {/* Subtitle Caption Track */}
                <div className="absolute bottom-12 left-0 right-0 text-center px-4">
                  <span className="inline-block bg-black/75 shadow-lg backdrop-blur-md text-white text-[11px] font-medium font-sans px-3.5 py-1.5 rounded-lg border border-zinc-800/80">
                    “Strict Flatlock stitch density verification ensuring seamless durability...”
                  </span>
                </div>

                {/* Left Live Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-zinc-800/40 text-[9px] font-black uppercase text-emerald-400 tracking-wider">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  Plant No. 4 stream
                </div>

                {/* Right Quality Badge */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md border border-zinc-800/40 text-[9px] font-mono font-bold text-zinc-300">
                  HD 1080p
                </div>

                {/* Control bar bottom deck */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white md:bg-zinc-950/80 md:backdrop-blur-md md:rounded-lg md:p-2 md:px-3.5 border border-zinc-900/50">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      id="video-play-pause-btn"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="hover:text-emerald-400 transition-colors cursor-pointer bg-zinc-900 p-1.5 rounded-md"
                      title={isPlaying ? "Pause Video" : "Play Video"}
                    >
                      {isPlaying ? (
                        <Pause className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-current" />
                      )}
                    </button>

                    <button
                      type="button"
                      id="video-mute-toggle-btn"
                      onClick={() => setIsMuted(!isMuted)}
                      className="hover:text-emerald-400 transition-colors cursor-pointer bg-zinc-905 p-1.5 rounded-md"
                      title={isMuted ? "Unmute Sound" : "Mute Sound"}
                    >
                      {isMuted ? (
                        <VolumeX className="h-3.5 w-3.5" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <div className="hidden md:flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">
                      <span className="h-1 w-1 bg-zinc-500 rounded-full"></span>
                      <span>Audio track ({isMuted ? "Muted" : "Active"})</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-zinc-400 tracking-tight">Active loop</span>
                    <span className="h-1.5 w-20 bg-zinc-800 rounded-full overflow-hidden relative">
                      <span className="absolute top-0 left-0 h-full bg-emerald-500 w-2/3 animate-pulse"></span>
                    </span>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 2. Brand Credentials Strip - Minimal Clean Gray Indicators */}
      <section className="bg-zinc-50 py-12 px-6 lg:px-8 border-b border-zinc-100">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col">
              <span className="font-mono text-xl font-bold tracking-tight text-zinc-900">500,000+</span>
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 mt-1">Monthly Unit Capacity</span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xl font-bold tracking-tight text-zinc-900">12 Days</span>
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 mt-1">Prototype Sampling Cycle</span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xl font-bold tracking-tight text-zinc-900">Zero-Waste</span>
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 mt-1">OEKO-TEX Certified Fab</span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xl font-bold tracking-tight text-zinc-900">100 - 150</span>
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 mt-1">Low-Risk Direct MOQs</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sportswear Apparel Category Carousel */}
      <section className="px-6 py-24 lg:px-8 max-w-7xl mx-auto font-sans">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">Apparel Specialties</span>
            <h2 className="text-2xl font-black uppercase tracking-tight text-zinc-900 mt-1 font-display sm:text-3xl">Featured Sportswear Lines</h2>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-6">
            <button
              id="home-btn-view-all-cats"
              onClick={() => onNavigate("products")}
              className="flex items-center gap-1.5 text-xs font-bold text-zinc-900 hover:underline cursor-pointer"
            >
              Explore all lines <ArrowUpRight className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              <button
                id="carousel-prev"
                onClick={() => handleScroll("prev")}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-300 transition-all shadow-sm active:scale-95"
                title="Previous Category"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                id="carousel-next"
                onClick={() => handleScroll("next")}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-300 transition-all shadow-sm active:scale-95"
                title="Next Category"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div 
          className="relative overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 pt-2 px-1 select-none scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="w-[85%] sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] shrink-0 snap-start group border border-zinc-100 rounded-xl bg-white overflow-hidden p-4 cursor-pointer transition-all duration-300 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-100/50"
                onClick={() => onNavigate("products", { category: cat.slug })}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-zinc-100 mb-4 select-none">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                </div>
                <h3 className="text-sm font-bold tracking-tight text-zinc-900 group-hover:text-zinc-600 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-zinc-400 line-clamp-2 mt-1.5 leading-relaxed h-8">
                  {cat.description}
                </p>
                <div className="mt-4 flex items-center justify-between text-[11px] font-semibold text-zinc-500 border-t border-zinc-50 pt-3">
                  <span className="uppercase tracking-wider">Configure Line</span>
                  <ChevronRight className="h-3 w-3 shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Partner With Us / Industrial Standards */}
      <section className="bg-zinc-50 py-24 px-6 lg:px-8 border-t border-b border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <div className="lg:pr-8">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">Direct Mill Standards</span>
              <h2 className="text-3xl font-black uppercase text-zinc-900 mt-1 font-display tracking-tight sm:text-4xl">B2B Manufacturing Infrastructure</h2>
              <p className="text-xs text-zinc-500 mt-4 leading-relaxed">
                As a direct specialized OEM factory, we eliminate traditional agency margins. Our clients contract directly with our plant specialists to monitor dye batches, yarn weaving counts, and sewing pattern density.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-white p-2 border border-zinc-100 text-zinc-700 shrink-0">
                    <Factory className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-800 uppercase tracking-wider">Smart Machine Knitting</h4>
                    <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">Computerized circular knitting machines guarantee seamless, durable weaves.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-white p-2 border border-zinc-100 text-zinc-700 shrink-0">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-800 uppercase tracking-wider">Zero-Slipping Stitching</h4>
                    <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">ISO-standard flatlock stitching ensures total resilience during vigorous athletic expansion.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive MOQ Slider Estimator Block - Unique premium widget for wholesale */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-100 p-6 sm:p-8 shadow-sm">
              <div className="mb-6">
                <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full font-mono">
                  Wholesale Volume Calculator
                </span>
                <h3 className="text-xl font-bold tracking-tight text-zinc-900 mt-2 font-display">Estimate Unit Target Pricing</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-normal">
                  Our wholesale prices slide automatically depending on raw fabric purchase tiers. Adjust quantity below to estimate your rate:
                </p>
              </div>

              {/* Category and Product Selectors for the entire product lines */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-zinc-400 mb-1.5 font-mono">
                    Sportswear Category
                  </label>
                  <select
                    id="calc-category-select"
                    value={selectedCategorySlug}
                    onChange={(e) => setSelectedCategorySlug(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-semibold text-zinc-800 transition-all focus:border-zinc-950 focus:bg-white focus:outline-none cursor-pointer"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-zinc-400 mb-1.5 font-mono">
                    Apparel Spec / Model
                  </label>
                  <select
                    id="calc-product-select"
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-semibold text-zinc-800 transition-all focus:border-zinc-950 focus:bg-white focus:outline-none cursor-pointer"
                    disabled={filteredProducts.length === 0}
                  >
                    {filteredProducts.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Specs Info Panel HUD */}
              {selectedProduct && (
                <div className="mb-6 rounded-xl bg-zinc-50 p-4 border border-zinc-150 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-zinc-400 font-mono block">Selected Material Specifications</span>
                    <span className="text-[11px] font-semibold text-zinc-700 block mt-0.5 font-sans">
                      {selectedProduct.fabricBlend || "Premium Cotton/Poly Blend"}
                    </span>
                  </div>
                  <div className="flex gap-4 border-t md:border-t-0 border-zinc-200 pt-3 md:pt-0 shrink-0">
                    <div className="text-right">
                      <span className="text-[8px] uppercase tracking-wider font-semibold text-zinc-400 font-mono block font-mono">Weight rating</span>
                      <span className="text-xs font-bold font-mono text-zinc-700">{selectedProduct.weightGsm || 240} GSM</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[8px] uppercase tracking-wider font-semibold text-zinc-400 font-mono block font-mono">Sialkot Base MOQ</span>
                      <span className="text-xs font-bold font-mono text-emerald-600">20 Pcs</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Quantity Slider */}
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-zinc-500 uppercase tracking-wider">Custom Production Run:</span>
                  <span className="text-zinc-900 text-sm font-mono">{estimateQty} Units</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="1000"
                  step="5"
                  value={estimateQty}
                  onChange={(e) => setEstimateQty(parseInt(e.target.value))}
                  className="w-full accent-zinc-900 cursor-ew-resize py-1"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                  <span>20 Units (Min order)</span>
                  <span>100 (Volume rate)</span>
                  <span>250+ (Max discount rate)</span>
                </div>
              </div>

              {/* Calculated Outputs Preview */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-b border-zinc-100 py-6 mb-6">
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest block">Est. Unit price</span>
                  <span className="text-xl font-bold font-mono text-zinc-900">${pricingResult.unitPrice}</span>
                  <span className="text-[9px] text-zinc-400 block font-mono">US Dollar FOB</span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest block">Total Quoted FOB</span>
                  <span className="text-xl font-bold font-mono text-zinc-900">${pricingResult.totalCost}</span>
                  <span className="text-[9px] text-zinc-400 block font-mono">Excluding freight tax</span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest block">Dye Plate Setup</span>
                  <span className="text-xs font-semibold text-zinc-800 block mt-1">{pricingResult.setupSaves}</span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest block">Freight Option</span>
                  <span className="text-xs font-semibold text-zinc-800 block mt-1">{pricingResult.shipSaves}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-[11px] text-zinc-500 leading-normal">
                  💡 <strong>Custom label woven tags, neck transfers, and packing custom inserts</strong> are included free on matching orders of 100+ units.
                </div>
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto shrink-0">
                  {selectedProduct && (
                    <button
                      id="calc-view-product-btn"
                      onClick={() => onNavigate("product-detail", { product: selectedProduct.slug })}
                      className="w-full sm:w-auto rounded-lg border border-zinc-200 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50 transition-colors cursor-pointer"
                    >
                      View Product Specs
                    </button>
                  )}
                  <button
                    id="calc-cta-btn"
                    onClick={onOpenGeneralInquiry}
                    className="w-full sm:w-auto rounded-lg bg-zinc-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-zinc-800 transition-colors cursor-pointer font-sans"
                  >
                    Reserve Pricing Lot
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 5. Production Flow Stage Map */}
      <section className="px-6 py-24 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 font-mono">Strict Quality Assurance</span>
          <h2 className="text-2xl font-black uppercase tracking-tight text-zinc-900 mt-1 font-display sm:text-3xl">Our Wholesale Pipeline Process</h2>
          <p className="text-xs text-zinc-400 mt-2">
            How we translate your activewear visions into global consumer ready apparel product drops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="relative border border-zinc-100 p-6 rounded-xl bg-white shadow-sm">
            <span className="font-mono text-xs font-bold text-zinc-300">STAGE 01</span>
            <h3 className="text-xs font-bold uppercase text-zinc-900 mt-2 tracking-wider">Yarn Selection & Sampling</h3>
            <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
              Define the blend ratio (Nylon, organic cotton, Tactel, Bamboo fiber). We construct custom digital and physical sample strike-offs within 7-12 days for your clearance.
            </p>
          </div>
          <div className="relative border border-zinc-100 p-6 rounded-xl bg-white shadow-sm">
            <span className="font-mono text-xs font-bold text-zinc-300">STAGE 02</span>
            <h3 className="text-xs font-bold uppercase text-zinc-900 mt-2 tracking-wider">Bulk Mill Dyeing</h3>
            <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
              We precisely match target Pantone values in our industrial dye kitchen. Water used is continuously recycled under local eco protocols.
            </p>
          </div>
          <div className="relative border border-zinc-100 p-6 rounded-xl bg-white shadow-sm">
            <span className="font-mono text-xs font-bold text-zinc-300">STAGE 03</span>
            <h3 className="text-xs font-bold uppercase text-zinc-900 mt-2 tracking-wider">Laser CNC Cutting</h3>
            <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
              A computer-guided laser array cuts fabric rolls to strict digitized CAD measurements. This reduces material scrap by up to 18%.
            </p>
          </div>
          <div className="relative border border-zinc-100 p-6 rounded-xl bg-white shadow-sm">
            <span className="font-mono text-xs font-bold text-zinc-300">STAGE 04</span>
            <h3 className="text-xs font-bold uppercase text-zinc-900 mt-2 tracking-wider">QC & Sea/Air Freight</h3>
            <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
              Every single output item undergoes double-stage metal needle detection and stitch stress testing before compressed flat pack boxing.
            </p>
          </div>
        </div>
      </section>

      {/* 5B. Testimonials Section - Luxury B2B Proofing */}
      <section className="bg-zinc-50 border-t border-b border-zinc-150/65 py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 font-mono">Industry Endorsements</span>
            <h2 className="text-2xl font-black uppercase tracking-tight text-zinc-900 mt-1 font-display sm:text-3xl">Trusted by Premium Athleisure Labels</h2>
            <p className="text-xs text-zinc-500 mt-2 font-sans">
              See how modern activewear startups and established sports brands optimize their inventory margins by contracting directly with our plant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Testimonial 1 */}
            <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative group hover:border-zinc-300 transition-all">
              <span className="absolute top-6 right-8 text-zinc-100 text-6xl font-serif select-none pointer-events-none group-hover:text-emerald-50 transition-colors">“</span>
              <div className="space-y-4">
                {/* 5-star rating */}
                <div className="flex gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed italic font-sans relative z-10">
                  "The custom GSM weighting has been absolutely flawless. Vertex Sportswear replicated our exact 4-way compression blend for our premium leggings line. We successfully released our highest volume capsule drop with zero defect complaints."
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-zinc-100 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-white text-xs text-center font-display shadow-xs">
                  MV
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 uppercase">Marcus Vance</h4>
                  <span className="text-[9px] text-zinc-400 uppercase tracking-wider block font-mono font-bold">Production VP, Apex Athletics</span>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative group hover:border-zinc-300 transition-all">
              <span className="absolute top-6 right-8 text-zinc-100 text-6xl font-serif select-none pointer-events-none group-hover:text-emerald-50 transition-colors">“</span>
              <div className="space-y-4">
                {/* 5-star rating */}
                <div className="flex gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current text-white fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed italic font-sans relative z-10">
                  "Sourcing custom fabrics usually takes weeks. Vertex Sportswear streamlined the initial yarn and color prototyping phase, cutting our sampling loop from 4 weeks down to only 12 days. Ordering low MOQs allowed us to de-risk our launch."
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-zinc-100 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-zinc-900 flex items-center justify-center font-bold text-white text-xs text-center font-display shadow-xs">
                  SK
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 uppercase">Sienna Kim</h4>
                  <span className="text-[9px] text-zinc-400 uppercase tracking-wider block font-mono font-bold">Founder & Creative, Onyx Activewear</span>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative group hover:border-zinc-300 transition-all">
              <span className="absolute top-6 right-8 text-zinc-100 text-6xl font-serif select-none pointer-events-none group-hover:text-emerald-50 transition-colors">“</span>
              <div className="space-y-4">
                {/* 5-star rating */}
                <div className="flex gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed italic font-sans relative z-10">
                  "Operating on direct B2B dockets with the Vertex Sportswear plant engineers removes the traditional agency margins and miscommunications. We have precise visibility on fiber components, stitch patterns, and air shipping stages."
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-zinc-100 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-white text-xs text-center font-display shadow-xs">
                  JD
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 uppercase">Julian Diaz</h4>
                  <span className="text-[9px] text-zinc-400 uppercase tracking-wider block font-mono font-bold">Lead Procurement, Velo Team Wear</span>
                </div>
              </div>
            </div>

          </div>
          
          {/* Trust badges row to support the testimonials */}
          <div className="mt-16 flex flex-wrap justify-center items-center gap-y-4 gap-x-12 opacity-50 filter grayscale shrink-0">
            <span className="font-sans text-xs font-black uppercase text-zinc-400 font-mono tracking-wider">★ OEKO-TEX Standard 100</span>
            <span className="font-sans text-xs font-black uppercase text-zinc-400 font-mono tracking-wider">★ WRAP Gold Certified Group</span>
            <span className="font-sans text-xs font-black uppercase text-zinc-400 font-mono tracking-wider">★ ISO 9001 quality assurance</span>
            <span className="font-sans text-xs font-black uppercase text-zinc-400 font-mono tracking-wider">★ SGS Laboratory Certified</span>
          </div>
        </div>
      </section>

      {/* 6. Contact Banner CTA */}
      <section className="bg-zinc-900 text-white px-6 py-20 lg:px-8 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold uppercase tracking-tight text-white">Let's build your activewear collection.</h2>
            <p className="text-zinc-400 text-xs mt-2 max-w-xl leading-relaxed">
              Partner with a reliable manufacturer that respects delivery deadlines and gives transparent price-break visibility. Let's arrange a customized product quote.
            </p>
          </div>
          <div className="flex gap-3 shrink-0 w-full md:w-auto">
            <button
              id="cta-footer-home-btn"
              onClick={onOpenGeneralInquiry}
              className="w-full md:w-auto rounded-full bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              Contact Sports Mill Now
            </button>
          </div>
        </div>
      </section>
      
    </div>
  );
}
