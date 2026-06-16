import React from "react";
import { ShieldCheck, Leaf, Users, Award, Hammer, HardHat, FileText, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export default function AboutView() {
  return (
    <div className="bg-white text-zinc-900 px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-5xl">
        
        {/* Header with abundant white space */}
        <div className="max-w-2xl mb-16">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">Our Heritage & Integrity</span>
          <h1 className="text-4xl font-black tracking-tight text-zinc-900 mt-2 uppercase sm:text-5xl font-display leading-none">
            SOCIALLY RESPONSIBLE SPORTSWEAR MILLS
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-500">
            For over two decades, Vertex Sportswear has manufactured premium performance clothing for global activewear startups, elite team clubs, and high-street sports labels. Our focus is structural excellence: fabric research, premium low-chafen stitching, and reliable wholesale manufacturing cycles.
          </p>
        </div>

        {/* Brand Mission Statement Segment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-b border-zinc-100 py-16 mb-20">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 font-mono">Our Manufacturing Oath</h3>
            <h2 className="text-xl font-black tracking-tight text-zinc-900 mt-2 uppercase font-display">Crafting High-Tension Performance Apparel Without Compromise</h2>
            <p className="text-xs text-zinc-500 mt-4 leading-relaxed">
              We operate on a direct, raw-to-consumer B2B dynamic. We source direct certified virgin cotton and recycled synthetic fibers to compile high-flex multi-channel fabrics. We understand that established brands cannot survive split seams, color bleeding, or delivery delays. Thus, we maintain 100% control of the weaving, tailoring, quality checks, and custom packaging.
            </p>
          </div>
          <div className="bg-zinc-50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="font-mono text-3xl font-bold text-zinc-300">20+</span>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 mt-2">Years of Athletic Innovation</h4>
              <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                Evolving from a small local circular knitting workshop into one of the region's preferred smart cutting apparel plants.
              </p>
            </div>
            <div className="mt-6 border-t border-zinc-200/50 pt-4 grid grid-cols-3 gap-2">
              <div>
                <span className="block text-xs font-bold font-mono text-zinc-800">100%</span>
                <span className="text-[9px] uppercase tracking-wider text-zinc-400 block mt-0.5">QC Cleared</span>
              </div>
              <div>
                <span className="block text-xs font-bold font-mono text-zinc-800">ISO 9001</span>
                <span className="text-[9px] uppercase tracking-wider text-zinc-400 block mt-0.5">Factory Rated</span>
              </div>
              <div>
                <span className="block text-xs font-bold font-mono text-zinc-800">GOTS</span>
                <span className="text-[9px] uppercase tracking-wider text-zinc-400 block mt-0.5">Eco Organic</span>
              </div>
            </div>
          </div>
        </div>

        {/* Factory Plant Capacities bento grid */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Technological Might</span>
            <h2 className="text-2xl font-bold uppercase text-zinc-900 mt-1">Mill Infrastructure & Capacity</h2>
            <p className="text-xs text-zinc-500 mt-2">
              We continuous invest in modern tooling to ensure high output velocities and strict environmental compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-zinc-100 p-6 rounded-xl bg-white shadow-sm hover:border-zinc-300 transition-all">
              <div className="rounded-full bg-zinc-50 p-3 text-zinc-800 w-fit mb-4">
                <Hammer className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold uppercase text-zinc-900 tracking-wider">Advanced Weaving Lines</h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                48 fully-automated high-gauge knitting heads operating continuously. This handles micro-fleece, heavy French Terry, interlock cooling, and custom mesh panel constructions.
              </p>
            </div>

            <div className="border border-zinc-100 p-6 rounded-xl bg-white shadow-sm hover:border-zinc-300 transition-all">
              <div className="rounded-full bg-zinc-50 p-3 text-zinc-800 w-fit mb-4">
                <Leaf className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold uppercase text-zinc-900 tracking-wider">Ecological Dye Plant</h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                A modern dye house using zero-sulfur, low-harm organic dyes. We maintain absolute shade alignment across production lots matching exact Pantone values.
              </p>
            </div>

            <div className="border border-zinc-100 p-6 rounded-xl bg-white shadow-sm hover:border-zinc-300 transition-all">
              <div className="rounded-full bg-zinc-50 p-3 text-zinc-800 w-fit mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold uppercase text-zinc-900 tracking-wider">Ergonomic Tailoring Lines</h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Computer-mapped cutting and elite sewing arrays featuring computerized flatlock, coverstitch, overlock, and bespoke tape-sealing for water resistance.
              </p>
            </div>
          </div>
        </div>

        {/* Global Compliance & Certification Badges */}
        <div className="bg-zinc-50 rounded-2xl p-6 sm:p-10">
          <h3 className="text-xs font-bold uppercase text-zinc-900 tracking-wider mb-6 text-center">Global Factory Compliance Certifications</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white p-4 rounded-xl border border-zinc-100 flex flex-col items-center">
              <CheckCircle className="h-6 w-6 text-emerald-600 mb-2" />
              <span className="text-xs font-bold text-zinc-800">ISO 9001</span>
              <span className="text-[10px] text-zinc-400 mt-1 block">Certified Quality Systems</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-zinc-100 flex flex-col items-center">
              <CheckCircle className="h-6 w-6 text-emerald-600 mb-2" />
              <span className="text-xs font-bold text-zinc-800">GOTS Organic</span>
              <span className="text-[10px] text-zinc-400 mt-1 block">Cotton Sourcing Registry</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-zinc-100 flex flex-col items-center">
              <CheckCircle className="h-6 w-6 text-emerald-600 mb-2" />
              <span className="text-xs font-bold text-zinc-800">OEKO-TEX 100</span>
              <span className="text-[10px] text-zinc-400 mt-1 block">Hazard-Free Fabrics</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-zinc-100 flex flex-col items-center">
              <CheckCircle className="h-6 w-6 text-emerald-600 mb-2" />
              <span className="text-xs font-bold text-zinc-800">BSCI Audited</span>
              <span className="text-[10px] text-zinc-400 mt-1 block">Socially Safe Fair Wages</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
