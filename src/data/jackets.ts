import { Product } from "../types";

export const JACKET_PRODUCTS: Product[] = [
  {
    id: "prod-201",
    name: "Australian Archive Brush Track Jacket (Overseas Green)",
    slug: "archive-brush-track-jacket-green",
    category: "track-jackets",
    description: "Legendary Archive-class Italian tricot windbreaker detailed with a bold chest graphic and retro zipped collar.",
    longDescription: "Experience vintage Italian sportswear perfection. Part of our exclusive Archive line, the Brush Track Jacket features high-tension ribbed cuffs, dual side-entry zippered hand pockets, and a classic mid-rise stand collar. Milled from a high-luster, abrasion-resistant triacetate blend with a breathable cotton-jersey inner lining.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 169.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 154.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 139.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 125.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGC0002-BRUS01-913-2_7aeb094d-14d1-42e0-9cc7-fedae3d6f749.jpg?v=1770823995&width=800",
      "https://australian-brand.com/cdn/shop/files/ARUGC0002-BRUS01-913-6_b967884a-913c-4395-8e9f-20bab866515c.jpg?v=1770816819&width=800"
    ],
    colors: [
      { name: "Green Overseas", hex: "#2C5E43" },
      { name: "Pervinca Blue", hex: "#6F88AF" },
      { name: "Bright Red", hex: "#DC2626" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyester Classic Italian Blend",
    weightGsm: 260,
    features: [
      "Embroidered signature Gold Kangaroo breast emblem",
      "Bold chest horizontal graphic block motif",
      "High-shine retro outer finish with soft cotton backing",
      "Heavy-weight premium metal zipper tags"
    ],
    isPopular: true
  },
  {
    id: "prod-202",
    name: "Australian Archive Shardy Track Jacket (Pervinca Blue)",
    slug: "archive-shardy-track-jacket-blue",
    category: "track-jackets",
    description: "Distinguished court aesthetics featuring sharp shattered geometric graphics across chest panels, finished with metallic brand zips.",
    longDescription: "The Shardy Track Jacket combines high-intensity tournament vibes with Milan fashion sensibilities. Boasting deep shattered-effect color blocks down the sleeves and chest and finished with a robust wind-blocking stand-up collar, this premium piece guarantees a brilliant court-side performance.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 169.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 154.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 139.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 125.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGC0002-SHAR01-302-2_b9794edc-3b1e-4356-bff9-9577a983b4f9.jpg?v=1770823995&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUGC0002-SHAR01-302-6_21999c32-6cbc-4c95-9a2a-15bc740c0cfc.jpg?v=1770816836&width=4000"
    ],
    colors: [
      { name: "Pervinca Blue", hex: "#6F88AF" },
      { name: "Green Overseas", hex: "#2C5E43" },
      { name: "Bright Red", hex: "#DC2626" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide High-Gloss Blend",
    weightGsm: 265,
    features: [
      "High-definition geometric shutter print layout",
      "Gold bullion-stitched kangaroo hallmark on breast",
      "Tear-resistant double flat-felled seams",
      "BSCI certified sustainable Italian weave"
    ],
    isPopular: true
  },
  {
    id: "prod-203",
    name: "Australian Archive New Ego Track Jacket (Midnight Gold)",
    slug: "archive-new-ego-track-jacket",
    category: "track-jackets",
    description: "Uncompromising premium release presenting an oversized golden-outlined heritage logo flat-embroidered on a heavyweight dark core.",
    longDescription: "The New Ego Track Jacket is the ultimate representation of luxury subculture streetwear. Highlighting an oversized, glorious gold-bullion signature embroidery on the rear panel and standard kangaroo badge on the front, this thick, high-luster acetate edition is crafted in limited numbers for true connoisseurs.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 179.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 164.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 149.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 135.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGC0021-NEWE01-720-1.jpg?v=1777477856&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUGC0021-NEWE01-720-6.jpg?v=1777477861&width=4000"
    ],
    colors: [
      { name: "Midnight Gold", hex: "#1A1D20" }
    ],
    sizes: ["M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "70% Triacetate / 30% Polyamide Premium Luster",
    weightGsm: 280,
    features: [
      "Oversized gold signature embroidery on rear profile",
      "Heavy-weight custom Kangaroo shape metal zipper pulls",
      "Thick, high-torsion supportive ribbing",
      "Custom zipped interior stash pocketing"
    ],
    isPopular: true
  },
  {
    id: "prod-204",
    name: "Australian Archive Metaliq Track Jacket (Violet)",
    slug: "archive-metaliq-track-jacket-violet",
    category: "track-jackets",
    description: "Stunning metallic-finish technical shell displaying a deep iridescent purple hue that shifts dynamically in direct light.",
    longDescription: "Elevate your outerwear statement. The Metaliq Track Jacket incorporates specialized microscopic metallic thread overlays into our premium triacetate weave, achieving an incredibly deep, shifting iridescent violet tone. Trimmed with custom deep black bindings and durable moisture-defending finishes.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 174.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 159.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 144.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 129.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGC0030-META01-585-2_bf9f4500-e432-4e26-817e-f2500d48d486.jpg?v=1775226478&width=800",
      "https://australian-brand.com/cdn/shop/files/ARUGC0030-META01-585-6_3b751a9e-12a5-4b96-b462-b82c6777380c.jpg?v=1770816851&width=800"
    ],
    colors: [
      { name: "Violet", hex: "#593382" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "60% Triacetate / 30% Polyamide / 10% Metallic Sheen Yarn",
    weightGsm: 270,
    features: [
      "Unique iridescent metallic shifting yarn weave",
      "Laser-carved mesh side panels for temperature regulation",
      "Minimalist high-neck zip layout",
      "Highly durable, abrasion-resistant design core"
    ]
  },
  {
    id: "prod-205",
    name: "Australian Acetato Duo Track Jacket (Classic White)",
    slug: "duo-track-jacket-white",
    category: "track-jackets",
    description: "Prestige Italian acetate jacket combining pristine crisp white fibers with bold twin contrast sleeve stripes.",
    longDescription: "The absolute pinnacle of classic European court fashion. Milled from elite Acetato weave with an ultra-smooth, lightweight exterior, the Duo features bold dual contrast bands on sleeves and high-tension ribbed cuffs for standard shape retention.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-002-6_a5a006bb-c1ce-4b07-8c8d-82c28d4964ed.jpg?v=1775226395&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-002-3_77573ae7-1d3d-4c38-8861-bb1dec98761b.jpg?v=1775226395&width=4000"
    ],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Blu Navy", hex: "#1E293B" },
      { name: "Bordeaux", hex: "#800020" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Acetose Knit",
    weightGsm: 250,
    features: [
      "High-gloss legacy court presentation",
      "Twin lateral stripe bands layout",
      "Kangaroo emblem zipper pull in shiny gold",
      "Breathable moisture-release tricot inner face"
    ]
  },
  {
    id: "prod-206",
    name: "Australian Acetato Duo Track Jacket (Blu Navy)",
    slug: "duo-track-jacket-navy",
    category: "track-jackets",
    description: "Prestige yacht-club navy blue setup accented with beautiful clean white stripes and signature gold badge.",
    longDescription: "Elegance meets action. Carrying the same smooth, premium Acetato tricot core, the Blu Navy Variant delivers a regal, high-contrast streetwear stance flanked with pristine white alignments down both shoulders.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-200-6_51b1e3ea-0f02-45ef-b79f-cf5165672098.jpg?v=1774877067&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-200-3_62e1e312-6f58-4ec3-a493-cae1d820921a.jpg?v=1774877067&width=4000"
    ],
    colors: [
      { name: "Blu Navy", hex: "#1E293B" },
      { name: "White", hex: "#FFFFFF" },
      { name: "Fiordaliso", hex: "#5C93C4" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Acetose Knit",
    weightGsm: 250,
    features: [
      "Vivid military-grade deep navy colors",
      "Embroidered premium golden thread kangaroo",
      "Flexible side seam panel architecture",
      "Solid rib cuffs with stay-put technology"
    ]
  },
  {
    id: "prod-207",
    name: "Australian Acetato Duo Track Jacket (Bordeaux Wine)",
    slug: "duo-track-jacket-bordeaux",
    category: "track-jackets",
    description: "Deep cherry bordeaux layout offset by sleek white detailing and golden zip sliders.",
    longDescription: "Rich color intensity for upscale sports lines. Highlighted by our legacy twin bands flat-sewn down the sleeves, the Bordeaux Duo represents a rich, luxury bridge between heritage sports tracks and contemporary casual lounges.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-031-1.jpg?v=1778244433&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-031-6.jpg?v=1778245122"
    ],
    colors: [
      { name: "Bordeaux", hex: "#800020" },
      { name: "White", hex: "#FFFFFF" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Acetose Knit",
    weightGsm: 250,
    features: [
      "Elegant deep vintage-red luster",
      "Laser-etched side pocket zip compartments",
      "High density Kangaroo metal zip elements",
      "Soft-brushed interior loops backing"
    ]
  },
  {
    id: "prod-208",
    name: "Australian Acetato Duo Track Jacket (Fiordaliso Blue)",
    slug: "duo-track-jacket-fiordaliso",
    category: "track-jackets",
    description: "A gorgeous Cornflower blue edition highlighted by bold sleeve bands and dynamic gold contrast piping.",
    longDescription: "Understated tournament luxury. The Fiordaliso (Cornflower) Blue variant is a limited collection slice sporting rich, vibrant court color tones. Extremely comfortable and tailored with structured high-collars.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-600-1.jpg?v=1778244460&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-600-6.jpg?v=1778245155"
    ],
    colors: [
      { name: "Fiordaliso", hex: "#5C93C4" },
      { name: "White", hex: "#FFFFFF" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Acetose Knit",
    weightGsm: 250,
    features: [
      "Unique mid-blue high-saturation level",
      "Stitched dual-layer shoulder inserts",
      "Gold Kangaroo zipper element heads",
      "Pre-shrunk organic loop threads"
    ]
  },
  {
    id: "prod-209",
    name: "Australian Acetato Duo Track Jacket (Fuxia Pink)",
    slug: "duo-track-jacket-fuxia",
    category: "track-jackets",
    description: "Hyper-vibrant fuxia hot pink, modeled for high-impact streetwear alignment with crisp white trim details.",
    longDescription: "Make a peerless, high-impact statement. The Fuxia Pink Duo combines retro hard rave-culture appeal with Italian performance tailoring, generating a bold visual profile perfect for boutique activewear labels.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-227-6_bdc95312-e4bf-4ebf-82ba-ee866d94cb62.jpg?v=1774876940&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-227-2_3c31653a-9a31-470d-ac20-80691780d987.jpg?v=1775226372&width=4000"
    ],
    colors: [
      { name: "Fuxia", hex: "#D9148F" },
      { name: "White", hex: "#FFFFFF" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Acetose Knit",
    weightGsm: 250,
    features: [
      "Saturated Fuxia electric pink",
      "Double contrast stripe inserts",
      "Highly resilient zipper locks",
      "Double lateral storage chambers"
    ]
  },
  {
    id: "prod-210",
    name: "Australian Acetato Duo Track Jacket (Titanium Gray)",
    slug: "duo-track-jacket-titanio",
    category: "track-jackets",
    description: "Sleek industrial gray core contrasted with crisp matte white borders for a modern design look.",
    longDescription: "Sophisticated, minimalist, and sleek. The Titanium Grey variant of the Duo series is ideal for premium sport clubs desiring high-end monochrome presentations. Fabricated with high-return elastic thread bindings.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-091-6_e4499829-fb1a-496b-a68f-969b465d4102.jpg?v=1774876925&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-091-2_3141cd2a-92ba-4350-a0c3-d74cd2301f96.jpg?v=1774876925&width=4000"
    ],
    colors: [
      { name: "Grigio Titanio", hex: "#8A9597" },
      { name: "White", hex: "#FFFFFF" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Acetose Knit",
    weightGsm: 250,
    features: [
      "Monochromatic metallic gray sheen",
      "Brushed organic loop internal mesh face",
      "Dual structural elastic rib finishes",
      "Rust-proof premium gold zipper locks"
    ]
  },
  {
    id: "prod-211",
    name: "Australian Acetato Duo Track Jacket (Violet Purple)",
    slug: "duo-track-jacket-violet-purple",
    category: "track-jackets",
    description: "Sophisticated purple sheen styled with clean white arm coordinates.",
    longDescription: "Deeply saturated shade designed for lifestyle drops. Shimmers dynamically under venue flashes and artificial pitch lighting, while the dense weave blocks heavy wind chill effortlessly.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-585-1.jpg?v=1778244419&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-585-6.jpg?v=1778245134"
    ],
    colors: [
      { name: "Violet", hex: "#593382" },
      { name: "White", hex: "#FFFFFF" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Acetose Knit",
    weightGsm: 250,
    features: [
      "Sophisticated rich royal purple gloss",
      "Extended ribbed wind-blocking stand neck",
      "Kangaroo emblem chest detailing in gold",
      "High strength double-stitch hems"
    ]
  },
  {
    id: "prod-212",
    name: "Australian Acetato Duo Track Jacket (Emerald Green)",
    slug: "duo-track-jacket-emerald",
    category: "track-jackets",
    description: "Earthy deep pine green coordinates offset by clean lateral stripes.",
    longDescription: "Sophisticated athletic forest tones. Employs advanced triacetate crossweaving to provide an incredible drape, flat collar structures, and high moisture dissipation capability.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-4906-1.jpg?v=1778244481&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-4906-6.jpg?v=1778245145"
    ],
    colors: [
      { name: "Emerald Green", hex: "#1E4E37" },
      { name: "White", hex: "#FFFFFF" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Acetose Knit",
    weightGsm: 250,
    features: [
      "Beautiful organic Pine Green base",
      "Premium custom double arm piping stripes",
      "Secure side-entry storm chambers with Zips",
      "High elastomeric recovery collar mapping"
    ]
  },
  {
    id: "prod-213",
    name: "Australian Acetato Duo Track Jacket (Golden Yellow)",
    slug: "duo-track-jacket-golden-yellow",
    category: "track-jackets",
    description: "Eye-catching vibrant sport-yellow backdrop detailed with pitch-black sleeve trims.",
    longDescription: "The crown jewel of absolute tournament triumph. Perfect for high-visibility sportswear lines, featuring heavy rib fittings and the prestigious signature gold Kangaroo chest hallmark.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-720-1.jpg?v=1778244416&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUGC0019-BLACK-720-6.jpg?v=1778245127"
    ],
    colors: [
      { name: "Golden Yellow", hex: "#E9B31E" },
      { name: "Stealth Black", hex: "#1A1D20" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Acetose Knit",
    weightGsm: 250,
    features: [
      "High strength vibrant yellow profile",
      "Solid contrast sleeve coordinate stripes",
      "Durable moisture-guard dry treatment",
      "Tailored luxury fit and feel"
    ]
  },
  {
    id: "prod-214",
    name: "Australian Archive Mirage Print Track Jacket (Heatwave Black)",
    slug: "archive-mirage-print-track-jacket",
    category: "track-jackets",
    description: "Captivating optical graphic track jacket showcasing an organic heatwave print across high-density stretch tricot.",
    longDescription: "Classic elegance paired with digital subversion. The Mirage Print Track Jacket sports a dense optical layout highlighting abstract heatwave distortion patterns printed flat on deep black performance tricot. Soft-touch fleece inner lining gives exceptional comfort while retaining sharp streetwear structure.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 174.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 159.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 144.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 129.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGC0029-MIRA01-003-2_e381f6c1-c198-46b4-a696-ed00153e8aba.jpg?v=1770824094&width=800",
      "https://australian-brand.com/cdn/shop/files/ARUGC0029-MIRA01-003-6_1dbaaaaf-6a0a-4f43-aa3d-7c6d8fcb74dc.jpg?v=1770816843&width=800"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Brushed Cotton Fleece Face",
    weightGsm: 275,
    features: [
      "Optical heatwave fade print patterns",
      "Thick, windproof mock double zip block collar",
      "Highly resilient flat-stumble side seams",
      "Signature gold Kangaroo embroidery details"
    ]
  },
  {
    id: "prod-215",
    name: "Australian Doric City Track Jacket (Thymo Green)",
    slug: "doric-city-track-jacket-thymo",
    category: "track-jackets",
    description: "Sleek metropolitan wind jacket modeled for active performance, carrying deep side stripe blocks, sage Thymo hues, and modern cuffs.",
    longDescription: "Unrestricted agility meets retro geometry. Engineered from technical fibers with flexible joints, back ventilation slits, and low-drag elastic bottoms. Its beautiful, high-contrast block framing pays homage to classic vintage tournament outerwear.",
    moq: 120,
    priceTiers: [
      { minQty: 120, maxQty: 299, pricePerUnit: 129.00 },
      { minQty: 300, maxQty: 599, pricePerUnit: 119.00 },
      { minQty: 600, maxQty: 999, pricePerUnit: 109.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 99.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0083-417-1_fa32b8b8-0d98-4bcb-82ee-2de2887b352e.jpg?v=1778245799&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0083-417-6_83f23722-8a71-4ca3-aa55-679e72d4e955.jpg?v=1778245799&width=4000"
    ],
    colors: [
      { name: "Thymo Sage", hex: "#7E8F7C" },
      { name: "Kaki Sand", hex: "#C2B295" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Performance Polyester / 30% Tech Stretch Cotton",
    weightGsm: 240,
    features: [
      "Flexible back shoulder panels layout",
      "Unique sage Thymo aesthetic coloring",
      "Gold Kangaroo zipper element locks",
      "Moisture-guard quick-dry tricot backing"
    ]
  },
  {
    id: "prod-216",
    name: "Australian Doric City Track Jacket (Eclipse Blue)",
    slug: "doric-city-track-jacket-eclipse",
    category: "track-jackets",
    description: "Sleek metropolitan wind jacket modeled in deep starlight midnight Eclipse Blue with premium zippers.",
    longDescription: "Engineered specifically for active urban commuting. Features a heavy-weight structural silhouette with double arm contrast piping inserts and a highly breathable inner tricot mesh layer.",
    moq: 120,
    priceTiers: [
      { minQty: 120, maxQty: 299, pricePerUnit: 129.00 },
      { minQty: 300, maxQty: 599, pricePerUnit: 119.00 },
      { minQty: 600, maxQty: 999, pricePerUnit: 109.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 99.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0083-194-1_6d91a589-6b91-48e7-a68f-e3ffc32c3460.jpg?v=1774874211&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0083-194-6_48a065e3-c29a-4fa9-b90d-1c8a42544280.jpg?v=1774874210&width=4000"
    ],
    colors: [
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Thymo Sage", hex: "#7E8F7C" },
      { name: "Kaki Sand", hex: "#C2B295" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Performance Polyester / 30% Tech Stretch Cotton",
    weightGsm: 240,
    features: [
      "Deep midnight starlight finish",
      "Structured windbreak high mock collar",
      "Two deep vertical side-slit zip pockets",
      "Extended lifespan shape-lock weave"
    ]
  },
  {
    id: "prod-217",
    name: "Australian Doric City Track Jacket (Kaki Sand)",
    slug: "doric-city-track-jacket-kaki",
    category: "track-jackets",
    description: "Sleek metropolitan wind jacket styled in elegant earth-toned Kaki sand with contrasting sleeve segments.",
    longDescription: "Elegant lifestyle aesthetic combined with rigorous wear protection. The Kaki edition incorporates micro-vent elements to dissipate heat while ensuring complete defense against light storm winds.",
    moq: 120,
    priceTiers: [
      { minQty: 120, maxQty: 299, pricePerUnit: 129.00 },
      { minQty: 300, maxQty: 599, pricePerUnit: 119.00 },
      { minQty: 600, maxQty: 999, pricePerUnit: 109.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 99.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0083-020-3_db077929-5f04-48e1-9aa1-dbc47693efe4.jpg?v=1772201381&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0083-020-6_f95b86b7-3202-4af7-98b8-834688bd4680.jpg?v=1772198764&width=4000"
    ],
    colors: [
      { name: "Kaki Sand", hex: "#C2B295" },
      { name: "Thymo Sage", hex: "#7E8F7C" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Performance Polyester / 30% Tech Stretch Cotton",
    weightGsm: 240,
    features: [
      "Tactical desert kaki color profile",
      "Storm-flap protected front zip entry",
      "High-elastic wrap cuffs with comfort lining",
      "Unmatched retro subculture flair"
    ]
  },
  {
    id: "prod-218",
    name: "Australian Doric Club Track Jacket (Sabbia Sand)",
    slug: "doric-club-track-jacket-sabbia",
    category: "track-jackets",
    description: "Timeless athletic club warm-up jacket featuring contrast color panels down the sleeves, Sabbia sand backdrop, and breathable liner.",
    longDescription: "Step onto the court with historical poise. Milled from durable performance triacetate-poly weave with contrasting slate sleeves and detailed with our iconic gold kangaroo embroidery details, it is perfect for premium club branding.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.90 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-240-2_97a7da9f-3c26-49cf-b06f-14ff06a582e5.jpg?v=1772201381&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-240-6_d947e1be-04ad-4ca0-983b-9265cd5d85fd.jpg?v=1772198749&width=4000"
    ],
    colors: [
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Performance Blend",
    weightGsm: 250,
    features: [
      "Highly breathable interior core mesh panels",
      "Thick contrast side-leg and arm coordinate piping",
      "Premium custom-tension neck ribbing",
      "Embossed golden hallmark branding"
    ],
    isPopular: true
  },
  {
    id: "prod-219",
    name: "Australian Doric Club Track Jacket (Eclipse Blue)",
    slug: "doric-club-track-jacket-eclipse",
    category: "track-jackets",
    description: "Timeless athletic club warm-up jacket styled in deep midnight Eclipse Blue, equipped with premium white-accent zips.",
    longDescription: "Flawless retro elegance. Incorporates deep, windproof triacetate panels down the side and complete interior mesh alignment to secure comfortable airflow during high-intensity training heats.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.90 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-194-1_01c0455f-5f59-4cfa-86b3-e58bab211a43.jpg?v=1775032025&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-194-6_6645058b-1e43-4293-a4ca-6708db308a86.jpg?v=1774874197&width=4000"
    ],
    colors: [
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Performance Blend",
    weightGsm: 250,
    features: [
      "Sleek rich dark-blue sheen",
      "Highly breathing tricot back structure",
      "Gold Kangaroo zipper closure pull",
      "Heavy duty wear resistance seams"
    ]
  },
  {
    id: "prod-220",
    name: "Australian Doric Club Track Jacket (Stealth Black)",
    slug: "doric-club-track-jacket-black",
    category: "track-jackets",
    description: "Timeless athletic club warm-up jacket styled in deep pitch-black stealth shade, outlined with gold embroidery.",
    longDescription: "The absolute standard of streetwear focus. Embellished with specialized arm panels, classic dual zipped pockets and custom heavy metal elements.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.90 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-003-1_f09b0220-d580-475b-a3de-dff56ca8613b.jpg?v=1774874183&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-003-6_9ef599be-0858-451b-bfcc-51ac47eed854.jpg?v=1774874183&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Performance Blend",
    weightGsm: 250,
    features: [
      "Stealth pitch black primary aesthetic",
      "Dual deep-side storage zipped compartments",
      "Custom high-collar mock neck cover",
      "Highly breathable structure"
    ]
  },
  {
    id: "prod-221",
    name: "Australian Poison Track Jacket (Verde Dior)",
    slug: "poison-track-jacket-verde-dior",
    category: "track-jackets",
    description: "Aggressive geometric panel work tracktop with stand collar, customized chest slash lines in sharp forest green.",
    longDescription: "Re-engineering vintage Court cultures. The Poison Track Jacket integrates active-cut thermal collars with aggressive chest contrast panel graphics. Detailed with premium side zipper compartments and robust custom drawcords.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 139.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 124.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 112.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 99.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0091-560-2_89936e1d-e575-401b-ade4-23f38742bb68.jpg?v=1773046575&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0091-560-6_5520b78a-4211-42bd-8e75-6582c4cb5f38.jpg?v=1772199099&width=4000"
    ],
    colors: [
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide High-Gloss Tricot",
    weightGsm: 260,
    features: [
      "Stunning forest Verde Dior luster",
      "Vibrant high-contrast poison chest pattern",
      "Double reinforced seam constructions",
      "Soft brushed micro-trice inside backing"
    ],
    isPopular: true
  },
  {
    id: "prod-222",
    name: "Australian Poison Track Jacket (Eclipse Blue)",
    slug: "poison-track-jacket-eclipse",
    category: "track-jackets",
    description: "Aggressive geometric panel work tracktop presenting starlight midnight Eclipse blue accented with golden seams.",
    longDescription: "Understated nighttime royalty. This Poison edition integrates custom neon-contrast chevron details over a rich midnight outline, promising lifetime color retention across multiple high-heat active wash cycles.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 139.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 124.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 112.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 99.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0091-194-1_8ce01a2d-1475-48c7-9074-5c0356f39953.jpg?v=1774873520&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0091-194-6_4e40c96e-a256-40ce-8ae5-7482965da121.jpg?v=1774873518&width=4000"
    ],
    colors: [
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide High-Gloss Tricot",
    weightGsm: 260,
    features: [
      "Midnight Eclipse primary shade depth",
      "Sharp contrast geometric panel inserts",
      "Wind-repelling high stand mockup zip collar",
      "Flexible side seam arm layout"
    ]
  },
  {
    id: "prod-223",
    name: "Australian Poison Track Jacket (Stealth Black Classic)",
    slug: "poison-track-jacket-black",
    category: "track-jackets",
    description: "Aggressive geometric panel work tracktop presented in absolute deep pitch stealth black with gold badge.",
    longDescription: "Minimalism meets vintage aggression. Designed specifically for boutique lifestyle collections. The core fabric boasts rich, smooth triacetate layers and highly intensive shape memory cuffs.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 139.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 124.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 112.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 99.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0091-003-1_d559db51-922a-4e65-ab0e-9dc4a4692054.jpg?v=1775226317&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0091-003-6_ae318c6a-2906-4129-b982-c424c8357c33.jpg?v=1774873503&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide High-Gloss Tricot",
    weightGsm: 260,
    features: [
      "Jet black monochromatic profile",
      "Solid rib cuffs with high-return bounce",
      "Gold Kangaroo hallmark zip detail",
      "Side mesh moisture-vent ports"
    ]
  },
  {
    id: "prod-224",
    name: "Australian Slate Track Jacket (Talpa Sage)",
    slug: "slate-track-jacket-talpa",
    category: "track-jackets",
    description: "Classic lightweight field track jacket, equipped with retro piping lines and custom Talpa sage melange colors.",
    longDescription: "Sophisticated retro windbreaker. Crafted with premium long-staple combed cotton and technical active moisture barriers, providing a clean drape and soft touch ideal for courts and upscale retail.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0085-790-1_b98c138f-73bd-4682-99bf-2a3d974f183a.jpg?v=1778245890&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0085-790-6_0ea17816-247a-4097-a158-b5780b5152d5.jpg?v=1778245890&width=4000"
    ],
    colors: [
      { name: "Talpa Sage", hex: "#7D8C84" },
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "60% Organic Long-Staple Cotton / 40% Weather-Tex Micro Polyester",
    weightGsm: 255,
    features: [
      "Unique mid-green earth tone shade",
      "Elegant lateral white coordinate contrast pipings",
      "Two front zip lock utility vents",
      "Highly flexible joint mappings"
    ]
  },
  {
    id: "prod-225",
    name: "Australian Slate Track Jacket (Sabbia Sand)",
    slug: "slate-track-jacket-sabbia",
    category: "track-jackets",
    description: "Classic lightweight field track jacket, styled in highly sought Sabbia melange sand with sleek contrast borders.",
    longDescription: "Elegant lifestyle aesthetic combined with complete wear security. Combines sand-colored primary threads with deep slate bindings, giving an extremely polished tournament posture.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0085-240-1_1210354e-1a86-4f04-8f04-5bf8a141645e.jpg?v=1778245876&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0085-240-6_0d0d4125-24d1-4ada-b2f5-8f36c5ede6cf.jpg?v=1778245875&width=4000"
    ],
    colors: [
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Talpa Sage", hex: "#7D8C84" },
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "60% Organic Long-Staple Cotton / 40% Weather-Tex Micro Polyester",
    weightGsm: 255,
    features: [
      "Prestigious Sabbia sand hue",
      "Moisture-defending weave technology",
      "Durable non-shrink shape lock fibers",
      "Embroidered signature chest Kangaroo badge"
    ]
  },
  {
    id: "prod-226",
    name: "Australian Slate Track Jacket (Eclipse Blue)",
    slug: "slate-track-jacket-eclipse",
    category: "track-jackets",
    description: "Classic lightweight field track jacket, presented in executive deep midnight blue with crisp white border pipes.",
    longDescription: "The absolute icon of Court luxury. Inspired by vintage tournament tracks, of high warmth level, and fitted with robust, wind-blocking mock collar structures.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0085-194-2_e6411fb2-ba37-40cc-9cad-998f892b20b9.jpg?v=1772208568&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0085-194-6_8c66c755-6f85-435b-8b50-44d012ea297c.jpg?v=1772199083&width=4000"
    ],
    colors: [
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Talpa Sage", hex: "#7D8C84" },
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "60% Organic Long-Staple Cotton / 40% Weather-Tex Micro Polyester",
    weightGsm: 255,
    features: [
      "Clean midnight eclipse tone profile",
      "Stitched twin contrast lateral pipings",
      "Plush organic loop inner backing",
      "High chin defensive stand wrap"
    ]
  },
  {
    id: "prod-227",
    name: "Australian Slate Track Jacket (Stealth Black)",
    slug: "slate-track-jacket-black",
    category: "track-jackets",
    description: "Classic lightweight field track jacket, presented in deep pitch stealth black with gold bullion branding details.",
    longDescription: "Understated excellence for technical teams. Features advanced shape lock threads that prevent sagging or posture deformation across long-run cycles.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0085-003-1_62f8597e-c049-4cff-aa3b-fc3c2c90245f.jpg?v=1778245863&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0085-003-6_c18e74db-813d-424f-a258-1bea066ea73f.jpg?v=1778245863&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "60% Organic Long-Staple Cotton / 40% Weather-Tex Micro Polyester",
    weightGsm: 255,
    features: [
      "Sleek rich solid black finish",
      "Gold Kangaroo zipper puller tags",
      "Soft brushed face cotton lining",
      "Supportive custom ribbed cuffs"
    ]
  },
  {
    id: "prod-228",
    name: "Australian Doric Track Jacket (Verde Dior)",
    slug: "doric-track-jacket-verde-dior",
    category: "track-jackets",
    description: "Our foundational active training jacket, sporting dual sleeve coordinates, stand collar, and sage Verde Dior styling.",
    longDescription: "The absolute workhorse of classic European training yards. Styled specifically with rich forest-green triacetate fabric blends and highly supportive high necklines to block strong winds.",
    moq: 120,
    priceTiers: [
      { minQty: 120, maxQty: 299, pricePerUnit: 99.00 },
      { minQty: 300, maxQty: 599, pricePerUnit: 89.00 },
      { minQty: 600, maxQty: 999, pricePerUnit: 79.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0084-560-1_c7e18058-1d33-4220-ae28-47b30943184c.jpg?v=1774873452&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0084-560-6_cdaf263e-5143-458e-beca-02ee689359e4.jpg?v=1774873452&width=4000"
    ],
    colors: [
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Talpa Sage", hex: "#7D8C84" },
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Polyester / 30% Active Stretch Cotton",
    weightGsm: 250,
    features: [
      "Rich deep-green tournament colorway",
      "Distinct twin stripe sleeve borders",
      "Rear ventilation ports for thermal dispersion",
      "Embroidered signature Kangaroo chest logo"
    ],
    isPopular: true
  },
  {
    id: "prod-229",
    name: "Australian Doric Track Jacket (Sabbia Sand)",
    slug: "doric-track-jacket-sabbia",
    category: "track-jackets",
    description: "Our foundational active training jacket, styled in magnificent sand Sabbia melange with dark contrast borders.",
    longDescription: "Elegant and highly distinctive. Features advanced moisture wicking fabric treatments to guarantee pristine comfort on court tracks and lifestyle arenas.",
    moq: 120,
    priceTiers: [
      { minQty: 120, maxQty: 299, pricePerUnit: 99.00 },
      { minQty: 300, maxQty: 599, pricePerUnit: 89.00 },
      { minQty: 600, maxQty: 999, pricePerUnit: 79.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0084-240-2_9f817702-7e5a-4515-b5fb-958d72c9c974.jpg?v=1772442542&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0084-240-6_b65392d9-4478-47a0-83f0-f7f96c2a3d2a.jpg?v=1772198846&width=4000"
    ],
    colors: [
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Talpa Sage", hex: "#7D8C84" },
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Polyester / 30% Active Stretch Cotton",
    weightGsm: 250,
    features: [
      "Warm sand luxury base profile",
      "Wind-deflecting stand mock collar layout",
      "Highly breathing mesh panels alignment",
      "Custom premium gold-grade zippers"
    ]
  },
  {
    id: "prod-230",
    name: "Australian Doric Track Jacket (Eclipse Blue)",
    slug: "doric-track-jacket-eclipse",
    category: "track-jackets",
    description: "Our foundational active training jacket, styled in deep, starlight midnight Eclipse blue with contrast trims.",
    longDescription: "Engineered specifically for active team sports. The Eclipse blue core triacetate shell responds elegantly, bouncing stadium lights while securing full physical stretch joint mobility.",
    moq: 120,
    priceTiers: [
      { minQty: 120, maxQty: 299, pricePerUnit: 99.00 },
      { minQty: 300, maxQty: 599, pricePerUnit: 89.00 },
      { minQty: 600, maxQty: 999, pricePerUnit: 79.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0084-194-1_40a40ee7-da3c-4d6f-ab90-ac6d03eb5f0a.jpg?v=1772198833&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0084-194-6_fbcda3cf-593d-4f76-8a09-1083f885ee04.jpg?v=1772198833&width=4000"
    ],
    colors: [
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Talpa Sage", hex: "#7D8C84" },
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Polyester / 30% Active Stretch Cotton",
    weightGsm: 250,
    features: [
      "Stately midnight base coloration",
      "Stretched flexible joints mapping",
      "Gold Kangaroo zipper element heads",
      "Supportive elastic wrist bands"
    ]
  },
  {
    id: "prod-231",
    name: "Australian Doric Track Jacket (Talpa Taupe)",
    slug: "doric-track-jacket-talpa",
    category: "track-jackets",
    description: "Our foundational active training jacket, carrying earthy taupe-sage color blocks on high-shine performance fabric.",
    longDescription: "Understated elegance. Combines sage Talpa blocks with dark borders down outer vectors, guaranteeing highly premium visual weight ideal for boutique launches.",
    moq: 120,
    priceTiers: [
      { minQty: 120, maxQty: 299, pricePerUnit: 99.00 },
      { minQty: 300, maxQty: 599, pricePerUnit: 89.00 },
      { minQty: 600, maxQty: 999, pricePerUnit: 79.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0084-030-1_eae4d328-2a5f-4dc1-8147-170eb90c0c3e.jpg?v=1775226317&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0084-030-6_482c9a63-5884-4335-aba9-48e5c509d13b.jpg?v=1772198819&width=4000"
    ],
    colors: [
      { name: "Talpa Sage", hex: "#7D8C84" },
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Polyester / 30% Active Stretch Cotton",
    weightGsm: 250,
    features: [
      "Unique mineral sage-taupe primary shade",
      "Rear ventilation core grids",
      "Gold Kangaroo zipper slider tags",
      "Moisture-disbursing comfort backing"
    ]
  },
  {
    id: "prod-232",
    name: "Australian Doric Track Jacket (Stealth Black Classic)",
    slug: "doric-track-jacket-black",
    category: "track-jackets",
    description: "Our foundational active training jacket, presented in deep solid stealth black with standard contrast linings.",
    longDescription: "Clean, robust, and completely focused. Engineered with intensive shape lock memory fibers and classic zippered pocket chambers to secure coordinates easily.",
    moq: 120,
    priceTiers: [
      { minQty: 120, maxQty: 299, pricePerUnit: 99.00 },
      { minQty: 300, maxQty: 599, pricePerUnit: 89.00 },
      { minQty: 600, maxQty: 999, pricePerUnit: 79.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 69.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0084-003-1_cf089cfc-148c-4837-8c14-7f082ec13373.jpg?v=1772198803&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0084-003-6_5439da13-038b-42ce-95c7-a78ff83fe2c9.jpg?v=1772198803&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Polyester / 30% Active Stretch Cotton",
    weightGsm: 250,
    features: [
      "Jet black monochromatic presentation",
      "Standard double-stretch arm pipings",
      "Breathable moisture release tricot loopback",
      "Highly protective mock collared wraps"
    ]
  },
  {
    id: "prod-233",
    name: "Australian Archive Black Tape Track Jacket (Stealth Black)",
    slug: "archive-black-tape-track-jacket-black",
    category: "track-jackets",
    description: "Subversive high-luster black tracktop with heavy custom tape trims sewn down sleeves, finished with gold bullion detail.",
    longDescription: "The absolute standard of classic underground nightlife. Merging premium high-luster Italian acetate with customized side tape branding, this item possesses robust posture, thick support ribbing, and luxury double-slider golden zippers.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 199.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 184.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 169.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 154.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUGC0017-BLACK-003-6_b29f7952-751d-4f53-8d2e-a0d64a1efe5c.jpg?v=1774877036&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUGC0017-BLACK-003-1_f68b4772-9161-4887-a410-ba766085cf72.jpg?v=1774877036&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "75% Triacetate / 25% Polyester High-Luster Acetate",
    weightGsm: 285,
    features: [
      "Contrast side-sleeve brand logo tape details",
      "Embossed rear gold kangaroo signature hallmark",
      "Extended stand collar design with storm lapels",
      "Two front zip pockets fitted with high strength locks"
    ]
  },
  {
    id: "prod-234",
    name: "Australian Archive Tape Track Jacket (Caramello Sand)",
    slug: "archive-tape-track-jacket-caramello",
    category: "track-jackets",
    description: "Ultra-luxury retro warm-up jacket boasting coordinate heavy braid side tape overlays and custom caramello-sand shades.",
    longDescription: "A sophisticated court classic. The deluxe custom-braided logo side tape is sewn down sleeves to deliver true premium active style, highlighted by custom gold-tipped zip pulls.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 229.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 214.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 199.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 179.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGC0035-LUX01-463-3_427806ba-97bd-4f8e-8c88-9084462aa9e4.jpg?v=1775226478&width=800",
      "https://australian-brand.com/cdn/shop/files/ARUGC0035-LUX01-463-7_9f159e05-6f23-4389-93f2-020925e08bf4.jpg?v=1770816886&width=800"
    ],
    colors: [
      { name: "Caramello", hex: "#C68E5A" },
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "50% Combed Cotton / 50% High-Performance Polyamide Micro-Knit",
    weightGsm: 290,
    features: [
      "Luxurious heavy custom-woven sleeve and arm braids",
      "Moisture repellent outer shielding finish",
      "Elegant warm Caramello melange backdrop",
      "Embossed rear gold signature lettering elements"
    ]
  },
  {
    id: "prod-235",
    name: "Australian Archive Tape Track Jacket (Stealth Black)",
    slug: "archive-tape-track-jacket-black",
    category: "track-jackets",
    description: "Ultra-luxury retro warm-up jacket boasting coordinate heavy braid side tape overlays on a deep black base.",
    longDescription: "Uncompromising lifestyle and streetwear heritage. Thick combed poly-cotton keeps you warmth-insulated while reflecting light beautifully.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 229.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 214.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 199.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 179.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGC0035-LUX01-003-1.jpg?v=1772194943&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUGC0035-LUX01-003-7.jpg?v=1772194891&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Caramello", hex: "#C68E5A" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "50% Combed Cotton / 50% High-Performance Polyamide Micro-Knit",
    weightGsm: 290,
    features: [
      "Luxurious custom-woven black tape sleeve overlays",
      "Double reinforced athletic stitching",
      "Extended stand ribbed mock collar structures",
      "Quick dry internal loop backing knit"
    ]
  },
  {
    id: "prod-236",
    name: "Australian Archive Shardy Panel Track Jacket (Jet Black)",
    slug: "archive-shardy-panel-jacket-black",
    category: "track-jackets",
    description: "Striking color-block panels aligning bold geometrical contrast sections down the sleeves and chest.",
    longDescription: "Express bold confidence. Part of our prestige panel arrays, the Shardy Panel Track Jacket merges dark jet black base fibers with shattered structural blocks down the outer arms. Soft-faced premium lining limits chafing during high-tension sessions.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 174.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 159.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 144.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 129.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGC0033-SHAR01-003-1.jpg?v=1775226478&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUGC0033-SHAR01-003-6.jpg?v=1772194913&width=4000"
    ],
    colors: [
      { name: "Jet Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Premium Weave",
    weightGsm: 265,
    features: [
      "Vibrant sleeve segment print details",
      "Thick-bound windproof high mock collar",
      "Robust dual vertical pocketing",
      "Polished double-slider gold zip closure"
    ]
  },
  {
    id: "prod-237",
    name: "Australian Archive Metaliq Panel Track Jacket (Blu Capri)",
    slug: "archive-metaliq-panel-jacket-blue-capri",
    category: "track-jackets",
    description: "Spectacular bright royal blue panel athletic warm-up top accented with custom knit details.",
    longDescription: "Unify speed and status. Highlighting high-contrast navy outer linings against a vivid royal Blu Capri backdrop, the Metaliq Panel Tracktop brings exceptional light reflection and bold athletic posture to the pitch or court.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 174.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 159.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 144.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 129.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGC0033-META01-626-2_bc5c7656-8614-46fa-89c2-5d8ae59f4847.jpg?v=1770825136&width=800",
      "https://australian-brand.com/cdn/shop/files/ARUGC0033-META01-626-6_5bfbf79b-16dd-4436-aaa7-0964dcfaad7f.jpg?v=1770816878&width=4000"
    ],
    colors: [
      { name: "Blu Capri", hex: "#0082C4" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "60% Triacetate / 30% Polyamide / 10% Lurex Threads",
    weightGsm: 270,
    features: [
      "Iridescent electric blue tricot panels",
      "Rear embroidered historic kangaroo graphics",
      "Ribbed wrist bands with stay-put technology",
      "Ventilation ports on core side walls"
    ]
  },
  {
    id: "prod-238",
    name: "Australian Archive Brush Panel Track Jacket (Jet Black)",
    slug: "archive-brush-panel-jacket-black",
    category: "track-jackets",
    description: "High-contrast architectural panels showcasing hand-brushed color streaks across a stealth black backdrop.",
    longDescription: "The absolute embodiment of post-industrial court style. Beautiful horizontal print overlays match a robust jet-black core. Highly durable and fitted with the vintage gold zipper hallmark.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 174.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 159.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 144.00 },
      { minQty: 1000, maxQty: "unlimited", pricePerUnit: 129.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGC0033-BRUS01-003-1.jpg?v=1775226670&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUGC0033-BRUS01-003-6.jpg?v=1775226670&width=4000"
    ],
    colors: [
      { name: "Jet Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Polyester Classic Italian Blend",
    weightGsm: 260,
    features: [
      "Rich hand-brushed color sleeve stripes",
      "Heavy double stitched zip pockets",
      "High-density signature chest badge",
      "Ribbed elastic hems with high return strength"
    ]
  }
];
