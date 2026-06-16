import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import AboutView from "./components/AboutView";
import ContactView from "./components/ContactView";
import ProductsView from "./components/ProductsView";
import ProductDetailView from "./components/ProductDetailView";
import InquiryModal from "./components/InquiryModal";
import { Product } from "./types";

export default function App() {
  const [view, setView] = useState<"home" | "about" | "contact" | "products" | "product-detail">("home");
  const [viewParams, setViewParams] = useState<{ category?: string; product?: string }>({});
  
  // Custom Inquiry Modal states
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [inquirySelectedProduct, setInquirySelectedProduct] = useState<Product | null>(null);

  // Scroll to top automatically when view changes - crucial for top-tier SPA feel
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view, viewParams]);

  const handleNavigate = (
    newView: string, 
    params?: { category?: string; product?: string }
  ) => {
    setView(newView as any);
    setViewParams(params || {});
  };

  const handleSelectProduct = (productSlug: string) => {
    setView("product-detail");
    setViewParams({ product: productSlug });
  };

  const handleBackToProducts = () => {
    setView("products");
    setViewParams({});
  };

  const handleOpenGeneralInquiry = () => {
    setInquirySelectedProduct(null);
    setIsInquiryModalOpen(true);
  };

  const handleOpenInquiryModal = (product: Product) => {
    setInquirySelectedProduct(product);
    setIsInquiryModalOpen(true);
  };

  const renderActiveView = () => {
    switch (view) {
      case "about":
        return <AboutView />;
      case "contact":
        return <ContactView />;
      case "products":
        return (
          <ProductsView 
            initialCategorySlug={viewParams.category} 
            onSelectProduct={handleSelectProduct} 
          />
        );
      case "product-detail":
        return (
          <ProductDetailView 
            productSlug={viewParams.product || ""} 
            onBack={handleBackToProducts} 
            onOpenInquiry={handleOpenInquiryModal}
          />
        );
      case "home":
      default:
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onOpenGeneralInquiry={handleOpenGeneralInquiry} 
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
      
      {/* Prime Header Navigation */}
      <Navbar currentView={view} onNavigate={handleNavigate} />

      {/* Main viewport Container */}
      <main className="flex-1">
        {renderActiveView()}
      </main>

      {/* Structured Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Shared Bulk / Factory Inquiry Floating Pop-over */}
      <InquiryModal 
        isOpen={isInquiryModalOpen} 
        onClose={() => setIsInquiryModalOpen(false)} 
        selectedProduct={inquirySelectedProduct}
      />

    </div>
  );
}
