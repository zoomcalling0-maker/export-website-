import React, { useState } from "react";
import { CATEGORIES } from "../data/products";
import { AlignRight, ChevronDown, PhoneCall, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, params?: { category?: string; product?: string }) => void;
}

export default function Navbar({ currentView, onNavigate }: NavbarProps) {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleCategoryClick = (categorySlug: string) => {
    setIsMegaMenuOpen(false);
    setIsMobileMenuOpen(false);
    onNavigate("products", { category: categorySlug });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        
        {/* Brand Logo - Minimalist Lettermark Styled */}
        <button 
          id="nav-logo-btn"
          onClick={() => onNavigate("home")} 
          className="group flex flex-col items-start focus:outline-none"
        >
          <span className="font-mono text-xl font-bold tracking-[0.25em] text-zinc-900 transition-colors group-hover:text-zinc-600">
            V E R T E X
          </span>
          <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-zinc-400">
            Sportswear Wholesale
          </span>
        </button>

        {/* Desktop Navigation Links Container */}
        <nav className="hidden md:flex items-center space-x-10">
          <button
            id="nav-home-btn"
            onClick={() => {
              setIsMegaMenuOpen(false);
              onNavigate("home");
            }}
            className={`cursor-pointer text-sm font-medium tracking-wide transition-colors hover:text-zinc-900 ${
              currentView === "home" ? "text-zinc-900 font-semibold" : "text-zinc-500"
            }`}
          >
            Home
          </button>
          
          <button
            id="nav-about-btn"
            onClick={() => {
              setIsMegaMenuOpen(false);
              onNavigate("about");
            }}
            className={`cursor-pointer text-sm font-medium tracking-wide transition-colors hover:text-zinc-900 ${
              currentView === "about" ? "text-zinc-900 font-semibold" : "text-zinc-500"
            }`}
          >
            About Us
          </button>

          {/* Collections with Mega Menu Hover & Click options */}
          <div 
            className="relative"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
            onMouseLeave={() => setIsMegaMenuOpen(false)}
          >
            <button
              id="nav-collections-dropdown-btn"
              onClick={() => onNavigate("products")}
              className={`flex items-center gap-1 cursor-pointer text-sm font-medium tracking-wide transition-colors hover:text-zinc-900 ${
                currentView === "products" ? "text-zinc-900 font-semibold" : "text-zinc-500"
              }`}
            >
              Collections
              <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${isMegaMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Animate Mega Menu on Hover */}
            <AnimatePresence>
              {isMegaMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute left-1/2 top-full -translate-x-1/2 pt-5"
                >
                  <div className="w-[840px] overflow-hidden rounded-xl border border-zinc-100 bg-white p-8 shadow-2xl shadow-zinc-200/50">
                    <div className="mb-4 flex items-center justify-between border-b border-zinc-50 pb-3">
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">Sportswear Mill Catalogue</h4>
                        <p className="text-base font-bold text-zinc-900 mt-1 font-display tracking-tight">High-Performance Wholesale Apparel Categories</p>
                      </div>
                      <button 
                        id="nav-mega-view-all-btn"
                        onClick={() => {
                          setIsMegaMenuOpen(false);
                          onNavigate("products");
                        }}
                        className="flex items-center gap-1.5 text-xs font-bold text-zinc-900 hover:underline font-display tracking-wide"
                      >
                        View Full Range <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="grid grid-cols-5 gap-4">
                      {CATEGORIES.map((cat) => (
                        <div 
                          key={cat.id} 
                          className="group relative cursor-pointer overflow-hidden rounded-lg bg-zinc-50 p-3 transition-all hover:bg-zinc-100/70"
                          onClick={() => handleCategoryClick(cat.slug)}
                        >
                          <div className="aspect-square w-full overflow-hidden rounded-md bg-zinc-200 mb-2">
                            <img 
                              src={cat.image} 
                              alt={cat.name} 
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                            />
                          </div>
                          <h5 className="text-xs font-bold tracking-tight text-zinc-900 group-hover:text-zinc-700">
                            {cat.name}
                          </h5>
                          <p className="text-[10px] text-zinc-400 line-clamp-2 mt-1 leading-normal">
                            {cat.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-zinc-100 pt-4 text-xs">
                      <div className="text-zinc-400 flex items-center gap-2">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Minimum order quantities detailed per piece (MOQ: 100 - 200).
                      </div>
                      <div className="text-zinc-400 flex items-center gap-2 justify-end">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                        Bespoke labels & custom dyeing available.
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            id="nav-contact-btn"
            onClick={() => {
              setIsMegaMenuOpen(false);
              onNavigate("contact");
            }}
            className={`cursor-pointer text-sm font-medium tracking-wide transition-colors hover:text-zinc-900 ${
              currentView === "contact" ? "text-zinc-900 font-semibold" : "text-zinc-500"
            }`}
          >
            Contact Us
          </button>
        </nav>

        {/* Contact CTA Button - "Contact Now" */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            id="nav-cta-contact-btn"
            onClick={() => onNavigate("contact")}
            className="group flex items-center gap-2 rounded-full border border-zinc-900 bg-zinc-900 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-transparent hover:text-zinc-900"
          >
            <PhoneCall className="h-3 w-3" />
            Inquire Bulk
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center">
          <button
            id="nav-mobile-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-zinc-500 hover:text-zinc-900 focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <AlignRight className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-zinc-100 bg-white"
          >
            <div className="space-y-1 px-4 py-4 pb-6 shadow-lg">
              <button
                id="mob-nav-home-btn"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigate("home");
                }}
                className={`block w-full py-2.5 text-left text-base font-medium text-zinc-700 ${
                  currentView === "home" ? "text-zinc-900 font-bold border-l-4 border-zinc-900 pl-2" : ""
                }`}
              >
                Home
              </button>
              
              <button
                id="mob-nav-about-btn"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigate("about");
                }}
                className={`block w-full py-2.5 text-left text-base font-medium text-zinc-700 ${
                  currentView === "about" ? "text-zinc-900 font-bold border-l-4 border-zinc-900 pl-2" : ""
                }`}
              >
                About Us
              </button>

              <div className="py-2">
                <span className="block px-2 text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                  Collections By Category
                </span>
                <div className="grid grid-cols-2 gap-2 pl-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      id={`mob-nav-cat-${cat.slug}-btn`}
                      onClick={() => handleCategoryClick(cat.slug)}
                      className="block text-left py-1 text-sm text-zinc-600 hover:text-zinc-900 hover:font-medium"
                    >
                      {cat.name}
                    </button>
                  ))}
                  <button
                    id="mob-nav-cat-all-btn"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onNavigate("products");
                    }}
                    className="block text-left py-1 text-sm font-semibold text-zinc-900 underline"
                  >
                    View All Products
                  </button>
                </div>
              </div>

              <button
                id="mob-nav-contact-btn"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigate("contact");
                }}
                className={`block w-full py-2.5 text-left text-base font-medium text-zinc-700 ${
                  currentView === "contact" ? "text-zinc-900 font-bold border-l-4 border-zinc-900 pl-2" : ""
                }`}
              >
                Contact Us
              </button>

              <div className="mt-4 pt-4 border-t border-zinc-100">
                <button
                  id="mob-nav-cta-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onNavigate("contact");
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 py-3 text-sm font-medium text-white"
                >
                  <PhoneCall className="h-4 w-4" />
                  Inquire Bulk Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
