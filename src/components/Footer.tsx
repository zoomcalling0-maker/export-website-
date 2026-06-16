import React from "react";
import { Mail, Phone, ShieldCheck, HelpCircle } from "lucide-react";

interface FooterProps {
  onNavigate: (view: string, params?: { category?: string; product?: string }) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-100 text-zinc-650 text-xs">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          
          {/* Brand Lettermark */}
          <div className="space-y-4">
            <button 
              id="footer-logo-btn"
              onClick={() => onNavigate("home")} 
              className="flex flex-col items-start focus:outline-none text-left"
            >
              <span className="font-mono text-xl font-bold tracking-[0.25em] text-zinc-950">V E R T E X</span>
              <span className="font-sans text-[8px] uppercase tracking-[0.4em] text-zinc-400">Sportswear Wholesale manufacturer</span>
            </button>
            <p className="text-[11px] text-zinc-400 max-w-xs leading-relaxed">
              Premium OEM/ODM sportswear manufacturing plants. Delivering high-tension, breathable athletic solutions for premium activewear labels worldwide.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>GOTS Organic & BSCI Audited Mills</span>
            </div>
          </div>

          {/* Nav Links columns */}
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900">Apparel Specialties</h3>
                <ul className="mt-4 space-y-2 text-[11px]">
                  <li>
                    <button id="footer-link-tracksuits" onClick={() => onNavigate("products", { category: "tracksuits" })} className="hover:text-zinc-900 transition-colors">
                      Team Tracksuits Set
                    </button>
                  </li>
                  <li>
                    <button id="footer-link-jackets" onClick={() => onNavigate("products", { category: "track-jackets" })} className="hover:text-zinc-900 transition-colors">
                      High-Gloss Track Jackets
                    </button>
                  </li>
                  <li>
                    <button id="footer-link-felpe" onClick={() => onNavigate("products", { category: "felpe" })} className="hover:text-zinc-900 transition-colors">
                      Premium Sweatshirts & Hoodies
                    </button>
                  </li>
                  <li>
                    <button id="footer-link-pants" onClick={() => onNavigate("products", { category: "pants" })} className="hover:text-zinc-900 transition-colors">
                      High-Performance Pants & Leggings
                    </button>
                  </li>
                </ul>
              </div>

              <div className="mt-10 md:mt-0">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900">Corporate</h3>
                <ul className="mt-4 space-y-2 text-[11px]">
                  <li>
                    <button id="footer-link-nav-home" onClick={() => onNavigate("home")} className="hover:text-zinc-900 transition-colors">
                      Home Page
                    </button>
                  </li>
                  <li>
                    <button id="footer-link-nav-about" onClick={() => onNavigate("about")} className="hover:text-zinc-900 transition-colors">
                      About Our Factories
                    </button>
                  </li>
                  <li>
                    <button id="footer-link-nav-contact" onClick={() => onNavigate("contact")} className="hover:text-zinc-900 transition-colors">
                      Contact Sales Office
                    </button>
                  </li>
                  <li>
                    <button id="footer-link-nav-catalog" onClick={() => onNavigate("products")} className="hover:text-zinc-900 transition-colors">
                      Browse Full Catalog
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Direct Plant Support Column */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900">Mill Coordination Desk</h3>
              <p className="mt-4 text-[11px] text-zinc-400 leading-relaxed">
                Connect directly for volume contract rates of over 1,000 units.
              </p>
              <div className="mt-4 space-y-2 text-[11px]">
                <div className="flex items-center gap-1.5 text-zinc-500">
                  <Mail className="h-4 w-4 text-zinc-400" />
                  <span>officialahmedsocials@gmail.com</span>
                </div>
                <div className="flex items-center gap-1.5 text-zinc-500">
                  <Phone className="h-4 w-4 text-zinc-400" />
                  <span>+923085708793</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="mt-12 border-t border-zinc-200/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-400">
          <p>© 2026 Vertex Sportswear Inc. All rights reserved. Direct Factory Contract manufacturer.</p>
          <div className="flex gap-4">
            <span className="hover:text-zinc-950 cursor-pointer">Security Protocol Policy</span>
            <span className="hover:text-zinc-950 cursor-pointer">Sourcing Code of Conduct</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
