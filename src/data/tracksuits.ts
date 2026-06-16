import { Product } from "../types";

export const TRACKSUIT_PRODUCTS: Product[] = [
  {
    id: "prod-16",
    name: "Australian Posh Prime Tracksuit (Classic Black)",
    slug: "posh-prime-tracksuit-black",
    category: "tracksuits",
    description: "Premium coordinated high-gloss tracktop and matching athletics trousers with customized stripe coordinates and gold embroidery.",
    longDescription: "Step into the ultimate legacy of Italian athletic luxury. Designed with a structured, durable weave and fully-lined interior, the Posh Prime Tracksuit features direct color block detailing and dual contrast pipings. A heavyweight zip-fastener lock, secure zipped ventilation pockets, and custom-tension elasticized cuffs offer peerless comfort and peak elite gabber aesthetic.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 69.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0160-003-1_69391b83-4ab1-4de8-bccd-183a7aa5ef7f.jpg?v=1774873641&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0160-003-8_7c9fe65c-159e-4952-87cf-5a53c9d39bed.jpg?v=1774873642&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyester Classic Italian Blend",
    weightGsm: 260,
    features: [
      "High-luster retro sheen texture",
      "Authentic embroidered signature Gold Kangaroo logo",
      "Tailored fit with ribbed stand-up high collar",
      "Manufactured in restricted premium batch runs"
    ],
    isPopular: true
  },
  {
    id: "prod-17",
    name: "Australian Blue Tape Tracksuit (Heritage White)",
    slug: "blue-tape-tracksuit-white",
    category: "tracksuits",
    description: "Iconic sportswear set utilizing a bespoke jacquard dual-stripe blue sleeve lettering tape overlay.",
    longDescription: "The absolute embodiment of court excellence and classic streetwear. Highlighted by our legacy contrast coordinate jacquard taping sewn flat down the sleeves and pants, the Blue Tape Tracksuit represents a flawless bridge between tennis heritage and subculture identity. Milled from elite non-shrink polyamide yarns with a soft, breathable cotton-jersey inner weave.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 179.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 164.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 149.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 135.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0154-002-1_5b98cf0c-5b85-49b2-8765-8ccd0a8be112.jpg?v=1774874229&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0154-002-9_5a1321ad-7c18-4d4f-90e1-4bdaa8b51ea7.jpg?v=1774874229&width=4000"
    ],
    colors: [
      { name: "Court White", hex: "#FFFFFF" },
      { name: "Blu Capri", hex: "#0082C4" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    fabricBlend: "50% Combed Cotton / 50% High-Performance Polyamide Micro-Knit",
    weightGsm: 280,
    features: [
      "Deluxe custom-woven Blue Jacquard sleeve and leg tape",
      "Extremely comfortable organic cotton inner lining fabric",
      "Gold zipper heads shaped like the Kangaroo hallmark",
      "Heavyweight ribbing at cuffs and tailored hemline"
    ],
    isPopular: true
  },
  {
    id: "prod-18",
    name: "Australian Doric Move Tracksuit (Stealth Black)",
    slug: "doric-move-tracksuit-black",
    category: "tracksuits",
    description: "Anatomically engineered panels crafted for fluid motion, sporting deep contrast stripes and modern cuffs.",
    longDescription: "Unrestricted agility meets retro geometry. The Doric Move Tracksuit has been configured from technical fibers with flexible joints, specialized back ventilation slits, and low-drag trouser bottoms. Its bold, high-contrast block framing pays homage to classic vintage tournament outerwear while keeping you optimized for present-day action.",
    moq: 120,
    priceTiers: [
      { minQty: 120, maxQty: 299, pricePerUnit: 169.00 },
      { minQty: 300, maxQty: 599, pricePerUnit: 154.00 },
      { minQty: 600, maxQty: 999, pricePerUnit: 139.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 125.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0144-003-1_6b0f8c80-c68a-4cdc-9c03-44092d7a2c28.jpg?v=1772199673&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0144-003-8_443e8de6-0595-4bda-8905-ee15dd769f7f.jpg?v=1772199673&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Polyester / 30% Tech Elastised Cotton",
    weightGsm: 250,
    features: [
      "Flexible back shoulders panel layout",
      "Contrast structural block insert layout",
      "Reinforced zipper pulls with Gold detail",
      "Durable moisture-guard dry treatment"
    ]
  },
  {
    id: "prod-19",
    name: "Australian Stone Tracksuit (Sabbia Sand)",
    slug: "stone-tracksuit-sabbia",
    category: "tracksuits",
    description: "Earthy luxury, featuring beautiful sabbia melange coloring, classic pocketing, and protective wear surfaces.",
    longDescription: "A sophisticated addition designed for lifestyle and resort sportswear launches. The Stone Tracksuit offers an earth-toned sand base with modern contrasting slate piping. Constructed using heavy-combed cotton blended with a robust weather-resistant finish, ensuring a durable outerwear shell that transitions flawlessly from cool weather tracks to premium off-duty lounges.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 169.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 154.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 139.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 125.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0147-110-1_d16cc6c0-3ce0-4a2c-8b0a-4c0aeeb5d1b1.jpg?v=1774873967&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0147-110-8_f5fc5867-494e-4838-9c32-a530fda5820f.jpg?v=1774873966&width=4000"
    ],
    colors: [
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Jeans Melange", hex: "#5F7D95" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "60% Organic Combed Cotton / 40% Weather-Tex Micro Polyester",
    weightGsm: 270,
    features: [
      "Elegant Sabbia melange premium shade",
      "Water-repellent barrier finish on outer surfaces",
      "Plush micro-fleece internal texture",
      "Zipped storm-guards behind core jacket zipper"
    ]
  },
  {
    id: "prod-20",
    name: "Australian Heritage Tracksuit (Blu Capri Edition)",
    slug: "heritage-tracksuit-blu-capri",
    category: "tracksuits",
    description: "Vibrant bright-blue coordinates detailed with legacy color piping and gold bullion thread kangaroo badges.",
    longDescription: "The absolute icon of vintage court tracksuits. Inspired by historical high-intensity tournament matches, the Heritage Tracksuit showcases a spectacular rich Blu Capri tone flanked by contrast white and deep ruby bordeaux trims. Hand-finished with double-stitch piping and fitted with an original vintage zipper pull, this set guarantees a highly distinctive appearance for any athletic team.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 109.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 99.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 89.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 79.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0156D-031-1_adb7c2e5-822d-4d3d-9bf9-a10d1e0dd8cb.jpg?v=1772199017&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0156D-031-8_a941a467-d9d5-4bdf-8d1f-a83690111ae5.jpg?v=1772199018&width=4000"
    ],
    colors: [
      { name: "Blu Capri", hex: "#0082C4" },
      { name: "Bordeaux Wine", hex: "#800020" },
      { name: "Sabbia Sand", hex: "#D2B48C" },
      { name: "Verde Dior", hex: "#2A483E" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Vintage Sheen",
    weightGsm: 250,
    features: [
      "Classic bright-blue court luxury vibe",
      "Thick contrast side-leg and sleeve piping strips",
      "Embossed rear gold kangaroo insignia lettering",
      "High-torsion ankle elastic cords"
    ]
  },
  {
    id: "prod-21",
    name: "Australian Posh Prime Tracksuit (Verde Dior Classic)",
    slug: "posh-prime-tracksuit-verde-dior",
    category: "tracksuits",
    description: "Premium coordinated tracktop and pants styled in an elegant deep forest Verde Dior shade.",
    longDescription: "Unify sophistication with performance. The Verde Dior variant of the Posh Prime tracksuit provides a rich, dark-green luxury tone contrasted by brilliant gold accents. Crafted in limited quantities using our finest Italian triacetate blend, this coordinated set guarantees both exceptional style and lifetime wear durability.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 69.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0160-194-1_53231184-b75d-41d9-b0ec-84ae30866f6a.jpg?v=1774873673&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0160-194-8_4fd4e33a-f84c-4f78-b21c-5e314469e227.jpg?v=1774873673&width=4000"
    ],
    colors: [
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyester Classic Italian Blend",
    weightGsm: 260,
    features: [
      "Unique premium dark-emerald sheen",
      "High density embroidered gold Kangaroo emblem",
      "Moisture-wicking, flexible inner mesh panels",
      "Secure custom B2B pocket fittings"
    ]
  },
  {
    id: "prod-22",
    name: "Australian Posh Prime Tracksuit (Eclipse Blue Edition)",
    slug: "posh-prime-tracksuit-eclipse-blue",
    category: "tracksuits",
    description: "Deep starlight midnight stever with high-shine dual coordinate pipings and heavy-tension zippers.",
    longDescription: "The absolute command of evening class. Our Eclipse Blue set showcases a premium deep midnight blue backdrop optimized with reflective gold embroideries. The triacetate fiber weave bounces light elegantly, giving dynamic color-depth under stadium lighting or industrial flash exposures.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 69.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0160-560-1_fda379ce-6d19-407f-8150-b6bd70758947.jpg?v=1774873706&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0160-560-8_83a18a8f-983e-4655-adf0-eadd67bea893.jpg?v=1774873707&width=4000"
    ],
    colors: [
      { name: "Eclipse Blue", hex: "#1E293B" },
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Verde Dior", hex: "#2A483E" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyester Classic Italian Blend",
    weightGsm: 260,
    features: [
      "Stately Midnight Eclipse primary tone",
      "Double contrast pipings down sleeves & legs",
      "Italian custom heavy duty elastic rib linings",
      "Moisture release interior structural lining"
    ]
  },
  {
    id: "prod-23",
    name: "Australian Posh Prime Tracksuit (Antwerp Gray Edition)",
    slug: "posh-prime-tracksuit-antwerp-gray",
    category: "tracksuits",
    description: "A gorgeous luxury monochrome coordinate with high-contrast matte white stripe inserts.",
    longDescription: "Architectural, sleek and minimal. The Antwerp Gray edition of the legendary Posh Prime lines trades vibrant court tones for high-fashion industrial luxury. Features structured twin zipper linings, high collar wrap, and elegant side stripe alignments.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 69.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0160-003A-1_1505367b-5bbf-40fd-8a12-9494f62bbe0f.jpg?v=1774873656&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0160-003A-8_8bb89ba2-4068-4cae-85d0-c77e34f9f3e4.jpg?v=1774873656&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyester Classic Italian Blend",
    weightGsm: 260,
    features: [
      "Stunning monochrome gray finish",
      "Highly resilient triacetate knit density",
      "Custom metal branding plates on drawstring cords",
      "Grated mesh hand inserts"
    ]
  },
  {
    id: "prod-24",
    name: "Australian Blue Tape Tracksuit (Blu Capri Edition)",
    slug: "blue-tape-tracksuit-blu-capri",
    category: "tracksuits",
    description: "Specialized dynamic blue version of our premium jacquard stripe heritage set.",
    longDescription: "The absolute rave standard. Blending high-saturation royal blue aesthetics with custom knitted jacquard logo side tapes, this series is engineered specifically for premium lifestyle drops. The dense fabric structure offers heavy-weight posture with responsive physical stretch.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 179.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 164.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 149.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 135.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0154-626-1_4ce41584-c326-4f3c-a0e0-7f9f5fdb897c.jpg?v=1773763729&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0154-626-8_48ce25d0-0b04-4773-816e-2f20237ed7fa.jpg?v=1773763729&width=4000"
    ],
    colors: [
      { name: "WHITE", hex: "#FFFFFF" },
      { name: "BLU CAPRI", hex: "#0082C4" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    fabricBlend: "50% Combed Cotton / 50% High-Performance Polyamide Micro-Knit",
    weightGsm: 280,
    features: [
      "High strength jacquard blue taping",
      "Intense color retention fabric technology",
      "Laser-carved pocket ventilation pores",
      "Solid rib cuffs with stay-put technology"
    ]
  },
  {
    id: "prod-25",
    name: "Australian Blue Tape Tracksuit (Eclipse Blue Edition)",
    slug: "blue-tape-tracksuit-eclipse-blue",
    category: "tracksuits",
    description: "Deep dark blue variant of the luxury jacquard-tape collection, providing subtle, premium branding.",
    longDescription: "Refined, athletic, understated. Featuring the starlight colorway with contrasting dual-accent side jacquard branding, the Eclipse Blue Tape Tracksuit provides a sleek, technical appearance to help sports team ensembles stand out with silent confidence.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 179.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 164.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 149.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 135.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0154-194-1_e6b67941-e3b5-4dcc-afcc-2e129eff9574.jpg?v=1776941145&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0154-194-8_135fd7c4-df49-480e-a538-d350fa5fb88b.jpg?v=1776941145&width=4000"
    ],
    colors: [
      { name: "WHITE", hex: "#FFFFFF" },
      { name: "BLU CAPRI", hex: "#0082C4" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    fabricBlend: "50% Combed Cotton / 50% High-Performance Polyamide Micro-Knit",
    weightGsm: 280,
    features: [
      "Sleek Eclipse Blue primary color profiles",
      "Double contrast jacquard stripe accents",
      "High density Kangaroo metal zip elements",
      "Pre-shrunk organic loop threads"
    ]
  },
  {
    id: "prod-26",
    name: "Australian Poison Hoodie Tracksuit (Verde Dior)",
    slug: "poison-hoodie-tracksuit-verde-dior",
    category: "tracksuits",
    description: "High-comfort hooded athletic coordinates with custom graphic detailing in sharp dark green.",
    longDescription: "Re-engineering vintage subcultures. The Poison Hoodie Tracksuit integrates active-cut thermal hoods with aggressive color block panel graphics. Detailed with premium chest pipings and robust kangaroo pouch structures, it provides maximum off-duty aesthetic and insulation.",
    moq: 110,
    priceTiers: [
      { minQty: 110, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0150-560-1_9d4f511f-b52f-4082-8176-9c7bcb7f60a3.jpg?v=1772199862&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0150-560-8_28cc8c7e-81cf-473f-8c42-82b02bf4ae9d.jpg?v=1772199863&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "80% Dense Cotton Fleece / 20% Technical Poly Core",
    weightGsm: 320,
    features: [
      "Heavyweight active crossover hood",
      "Vibrant high-contrast poison chest pattern",
      "Dual elastic zip pockets on trousers",
      "Soft brushed fleece inside linings"
    ],
    isPopular: true
  },
  {
    id: "prod-27",
    name: "Australian Poison Hoodie Tracksuit (Eclipse Blue)",
    slug: "poison-hoodie-tracksuit-eclipse-blue",
    category: "tracksuits",
    description: "Deep starlight variant of the hooded athletic set, combining heavy insulation and custom graphics.",
    longDescription: "The dusk champion. Features the poison-green contrast strike down the deep Eclipse Blue sleeves, paired with identical pants graphics. Milled from a rich thermal fleece that promises to maintain posture and color vividness through hundreds of aggressive training cycles.",
    moq: 110,
    priceTiers: [
      { minQty: 110, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0150-194-1_65d197a1-eef6-4082-9746-6074a227cc6a.jpg?v=1774874080&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0150-194-8_7ccb3ac6-25b0-4f1d-ab0a-0adcf425badf.jpg?v=1774874080&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Verde Dior", hex: "#2A483E" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "80% Dense Cotton Fleece / 20% Technical Poly Core",
    weightGsm: 320,
    features: [
      "Eye-catching contrast poison accents",
      "Thick lined storm hoods with drawstrings",
      "Garantuee non-pilling flat threads",
      "Secure utility zipper compartments"
    ]
  },
  {
    id: "prod-28",
    name: "Australian Poison Hoodie Tracksuit (Stealth Black Classic)",
    slug: "poison-hoodie-tracksuit-black",
    category: "tracksuits",
    description: "Monochrome hooded athletic wear with absolute pitch stealth black presentation.",
    longDescription: "A minimalist masterpiece built for absolute streetwear focus. Embellished with subtle contrast details, luxury gold Kangaroo hardware, and specialized waist loops, this full suit provides unmatched comfort and a bold structural outline.",
    moq: 110,
    priceTiers: [
      { minQty: 110, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0150-003-1_1cc52a3e-f7b0-418a-ab69-46d2a6e00cc7.jpg?v=1774874063&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0150-003-8_2b827623-9241-454f-8314-8a8160755208.jpg?v=1774874063&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "80% Dense Cotton Fleece / 20% Technical Poly Core",
    weightGsm: 320,
    features: [
      "Ultimate deep black monochrome presentation",
      "Unmatched warm brushed loop interior",
      "BSCI certified sustainable cotton yarn",
      "Tapered trouser cut with heavy custom cuffs"
    ]
  },
  {
    id: "prod-29",
    name: "Australian Poison Tracksuit (Blu Capri Edition)",
    slug: "poison-tracksuit-blu-capri",
    category: "tracksuits",
    description: "Classic high-shine sportswear coordinates styled with bright contrast graphics and ankle zips.",
    longDescription: "High-impact tournament aesthetics. Built with high-gloss Italian tricot and distinct contrast framing panels down the side of both the athletic jacket and training pants. Designed with lateral ankle zippers for easy shoe removal and micro-vents to optimize temperature control.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0149-626-1_47fedbe9-b864-4f62-b322-3a3099a837e4.jpg?v=1775834025&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0149-626-8_6e40688a-f32d-4311-9b87-ec5473a24a3f.jpg?v=1775834025&width=4000"
    ],
    colors: [
      { name: "BLU CAPRI", hex: "#0082C4" },
      { name: "VERDE DIOR", hex: "#2A483E" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Tricot Weave",
    weightGsm: 260,
    features: [
      "Bright saturated Blu Capri luster",
      "Double zip pocket alignment on pants and jacket",
      "Signature embroidered chest Kangaroo insignia",
      "Side calves color block stripe inserts"
    ]
  },
  {
    id: "prod-30",
    name: "Australian Poison Tracksuit (Verde Dior Edition)",
    slug: "poison-tracksuit-verde-dior",
    category: "tracksuits",
    description: "Deep green high-gloss performance sportswear with athletic graphic inserts and stand collars.",
    longDescription: "Elevate team branding with sophisticated contrast geometries. In an iconic forest green, this coordinated suit stands out for its structural styling and high-luster Italian triacetate blend, perfect for winter athletics or upscale streetwear capsules.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0149-560-1_3f5a2daf-5625-47ce-a87d-33bb4b467d0e.jpg?v=1774874030&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0149-560-8_f8bc6cbd-58ec-4600-b897-bf6f6dfbc342.jpg?v=1774874030&width=4000"
    ],
    colors: [
      { name: "BLU CAPRI", hex: "#0082C4" },
      { name: "VERDE DIOR", hex: "#2A483E" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Tricot Weave",
    weightGsm: 260,
    features: [
      "Rich deep forest verde gloss",
      "Contrast structural chevron detailing",
      "Premium knit ribbing collar structures",
      "Lateral zippered vent pockets"
    ]
  },
  {
    id: "prod-31",
    name: "Australian Poison Tracksuit (Eclipse Blue Edition)",
    slug: "poison-tracksuit-eclipse-blue",
    category: "tracksuits",
    description: "Deep starlight midnight color coordinates detailed with custom side graphic blocks.",
    longDescription: "Understated nighttime royalty. This Eclipse Blue suit integrates elegant contrasting geometries on sleeves and legs. Milled for direct coordination, the jacket features high stands and robust elastic locks to secure coordinates safely.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 189.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 174.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 159.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 145.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0149-194-1_84fe12a5-79a9-4a51-91fa-fa7d6f2566be.jpg?v=1774874014&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0149-194-8_5b71a75e-b3f9-48c5-8867-6d5cca3cda04.jpg?v=1774874014&width=4000"
    ],
    colors: [
      { name: "BLU CAPRI", hex: "#0082C4" },
      { name: "VERDE DIOR", hex: "#2A483E" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Tricot Weave",
    weightGsm: 260,
    features: [
      "Beautiful starlight glossy deep blue",
      "Engineered flexible panels for performance",
      "Laser engraved golden branding details",
      "Tear-resistant flat embroidery accents"
    ]
  },
  {
    id: "prod-32",
    name: "Australian Stone Tracksuit (Stealth Black Edition)",
    slug: "stone-tracksuit-black",
    category: "tracksuits",
    description: "Textured weave coordinates stylized with Sabbia contrast overlays and custom zipper tabs.",
    longDescription: "A gorgeous, high-contrast streetwear combination. This variant of the Stone series integrates a dark, black canvas detailed with sand-colored pipings. Crafted with fine organic combed cotton and technical moisture shields for exceptional B2B sports value.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 169.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 154.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 139.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 125.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0147-240-1_41891667-e920-443d-90a3-3f0785c93e0b.jpg?v=1774873999&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0147-240-8_39551591-be4b-4f21-8c9e-75ada68c476e.jpg?v=1774873999&width=4000"
    ],
    colors: [
      { name: "SABBIA", hex: "#D2B48C" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" },
      { name: "JEANS MELANGE", hex: "#5F7D95" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "60% Combed Cotton / 40% Weather-Tex Polyester",
    weightGsm: 270,
    features: [
      "Ultra-modern Stealth Black and Sabbia contrast",
      "Premium elastic custom drawstring ties",
      "Secure ventilation zippered chambers",
      "Reinforced knee fabrics to limit abrasion"
    ]
  },
  {
    id: "prod-33",
    name: "Australian Stone Tracksuit (Jeans Melange Edition)",
    slug: "stone-tracksuit-jeans-melange",
    category: "tracksuits",
    description: "Premium casual slate-blue melange styled with Sabbia pipings and double-layered lining.",
    longDescription: "The absolute pinnacle of relaxed athletic styling. Featuring a dynamic slate melange weave, this tracksuit looks extraordinary in premium retail environments. Fully customized with heavy rib fittings and the iconic gold Kangaroo bullion chest logo, it offers a distinct aesthetic that bridges active sportswear with casual luxury.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 169.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 154.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 139.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 125.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0147-194-1_cf55b56f-6820-41c5-bbaa-4de461950ff2.jpg?v=1774873982&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0147-194-8_4c1443e5-c8a3-4699-9b12-eb77d624f0a6.jpg?v=1774873982&width=4000"
    ],
    colors: [
      { name: "SABBIA", hex: "#D2B48C" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" },
      { name: "JEANS MELANGE", hex: "#5F7D95" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "60% Combed Cotton / 40% Weather-Tex Polyester",
    weightGsm: 270,
    features: [
      "Unique casual slate Jeans Melange colorway",
      "Thick contrast piping highlights",
      "Soft brushed loop cotton backing",
      "High strength hardware lock systems"
    ]
  },
  {
    id: "prod-34",
    name: "Australian Victory Tracksuit (Blu Zaffiro Classic)",
    slug: "victory-tracksuit-blu-zaffiro",
    category: "tracksuits",
    description: "A gorgeous retro masterpiece featuring custom chevron geometric blocks and contrast linings.",
    longDescription: "The crown jewel of court triumph. Engineered with dramatic classic chevron panel work colored in vivid blue, forest green, and classic red. Detailed with custom stand collars, lightweight breathable internal mesh screens, and highly durable triacetate outer gloss coatings.",
    moq: 80,
    priceTiers: [
      { minQty: 80, maxQty: 249, pricePerUnit: 149.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 135.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 120.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 105.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0146-809-1_f21fac53-2d16-4325-a8a0-8ece3c94da74.jpg?v=1772199781&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0146-809-8_fe776ddc-9efd-49ae-a277-4f73612884e4.jpg?v=1772199781&width=4000"
    ],
    colors: [
      { name: "BLU ZAFFIRO", hex: "#1B4F72" },
      { name: "SABBIA", hex: "#D2B48C" },
      { name: "VERDE DIOR", hex: "#2A483E" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Luxury Blend",
    weightGsm: 260,
    features: [
      "Intricate multi-color patchwork details",
      "Embroidered premium golden Kangaroo on chest",
      "Adjustable zippered ankle cuffs with protective fabric backing",
      "Highly breathable core internal mesh layout"
    ]
  },
  {
    id: "prod-35",
    name: "Australian Victory Tracksuit (Verde Dior Classic)",
    slug: "victory-tracksuit-verde-dior",
    category: "tracksuits",
    description: "Deep forest elements styled into an active chevron coordinate set with coordinate piping.",
    longDescription: "Stand out with athletic legacy. The Verde Dior variant of our champion Victory collection matches a stately olive-forest green base with dynamic color blocks. Equipped with gold-grade dynamic zippers and robust wind-deflecting outer barriers.",
    moq: 80,
    priceTiers: [
      { minQty: 80, maxQty: 249, pricePerUnit: 149.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 135.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 120.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 105.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0146-560-1_6ca21803-ee1c-4491-b479-24761639e1ca.jpg?v=1772199763&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0146-560-8_b65ac39b-7353-4363-8af7-05a0f4e76e0e.jpg?v=1772199763&width=4000"
    ],
    colors: [
      { name: "BLU ZAFFIRO", hex: "#1B4F72" },
      { name: "SABBIA", hex: "#D2B48C" },
      { name: "VERDE DIOR", hex: "#2A483E" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Luxury Blend",
    weightGsm: 260,
    features: [
      "Vivid green and navy dynamic panel work",
      "High luster Italian retro shell",
      "Double reinforced athletic seams",
      "Custom ventilation slot integrations"
    ]
  },
  {
    id: "prod-36",
    name: "Australian Victory Tracksuit (Sabbia Edition)",
    slug: "victory-tracksuit-sabbia",
    category: "tracksuits",
    description: "Earth-toned luxury tournament wear styled with classic multi-stitch stripe detailing.",
    longDescription: "Elegant, distinctive, historic. Combining the prestigious Sabbia sand base with contrast block details, this series is engineered specifically for lifestyle labels and tennis organizations seeking a truly high-end visual presence.",
    moq: 80,
    priceTiers: [
      { minQty: 80, maxQty: 249, pricePerUnit: 149.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 135.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 120.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 105.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0146-240-1_3b280d75-f186-4d79-88fb-99d2d2bdea45.jpg?v=1774873949&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0146-240-8_17136540-03df-4bf1-a560-60b8d6053fc9.jpg?v=1774873950&width=4000"
    ],
    colors: [
      { name: "BLU ZAFFIRO", hex: "#1B4F72" },
      { name: "SABBIA", hex: "#D2B48C" },
      { name: "VERDE DIOR", hex: "#2A483E" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Luxury Blend",
    weightGsm: 260,
    features: [
      "Beautiful sand-toned earth framing",
      "High precision graphic contrast piping",
      "Heavy duty double-slider zipper system",
      "Quick dry internal tricot knit layering"
    ]
  },
  {
    id: "prod-37",
    name: "Australian Victory Tracksuit (Eclipse Blue Edition)",
    slug: "victory-tracksuit-eclipse-blue",
    category: "tracksuits",
    description: "Deep starlight variant of the iconic chevron set, boasting gold bullion breast branding.",
    longDescription: "The ultimate representation of retro sport luxury. This Eclipse Blue suit integrates elegant contrasting white, red and gold geometries on sleeves and chests, creating a pristine tailored silhouette optimized for maximum brand prominence.",
    moq: 80,
    priceTiers: [
      { minQty: 80, maxQty: 249, pricePerUnit: 149.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 135.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 120.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 105.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0146-194-1_14cda6a1-7bbf-402d-8b20-460d5209790a.jpg?v=1775834075&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0146-194-8_465155a5-02ef-4f2a-8a82-ec4fe6cd9226.jpg?v=1775834075&width=4000"
    ],
    colors: [
      { name: "BLU ZAFFIRO", hex: "#1B4F72" },
      { name: "SABBIA", hex: "#D2B48C" },
      { name: "VERDE DIOR", hex: "#2A483E" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Luxury Blend",
    weightGsm: 260,
    features: [
      "Pristine dark blue base visual",
      "High gloss luxury shine reflection",
      "Custom secure puller tags in gold",
      "Highly resilient flat embroidery accents"
    ]
  },
  {
    id: "prod-38",
    name: "Australian Victory Tracksuit (Rosso Racing Edition)",
    slug: "victory-tracksuit-rosso-racing",
    category: "tracksuits",
    description: "High-intensity cherry red performance set with contrast retro panels.",
    longDescription: "Ignite the court. The Rosso Racing edition features a glorious cherry red body structured with contrasting blue and sand chevron blocks. Features dynamic elasticated closures and the elite gold Kangaroo emblem.",
    moq: 80,
    priceTiers: [
      { minQty: 80, maxQty: 249, pricePerUnit: 149.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 135.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 120.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 105.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0146-030-1_a5017f4b-6b27-492c-8a51-6dd1d411ad24.jpg?v=1772199729&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0146-030-8_3019868d-6ce9-4115-9caf-d309d1cbd547.jpg?v=1772199729&width=4000"
    ],
    colors: [
      { name: "BLU ZAFFIRO", hex: "#1B4F72" },
      { name: "SABBIA", hex: "#D2B48C" },
      { name: "VERDE DIOR", hex: "#2A483E" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Luxury Blend",
    weightGsm: 260,
    features: [
      "Dazzling cherry red premium body colorway",
      "Heavy duty double-slider zipper system",
      "Flexible side panels for maximum movement",
      "BSCI certified sustainable Italian weave"
    ]
  },
  {
    id: "prod-39",
    name: "Australian Doric Printed Tracksuit (Sabbia Edition)",
    slug: "doric-printed-tracksuit-sabbia",
    category: "tracksuits",
    description: "Limited series utilizing high-contrast retro geometric prints and a sabbia color frame.",
    longDescription: "A glorious collectors' piece. The Doric Printed Tracksuit coordinates a warm sandy sabbia shell with dense historic geometric and chevron prints down the sleeves and lateral leg panels, making it the perfect statement kit for premium lifestyle capsules.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 179.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 164.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 149.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 135.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0145-240-1_e1f9b75e-5d61-4ed2-95d0-25cd426ab3fe.jpg?v=1772199711&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0145-240-8_5cc14590-a1c1-4fce-8e57-0b7fc5cf50b2.jpg?v=1772199711&width=4000"
    ],
    colors: [
      { name: "SABBIA", hex: "#D2B48C" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Triacetate / 30% Polyamide Performance Blend",
    weightGsm: 260,
    features: [
      "Unique vintage digital prints on lateral panels",
      "Authentic signature Kangaroo chest badge",
      "Tailored fit with highly elastic ankle hems",
      "Double stitched storage zip compartments"
    ]
  },
  {
    id: "prod-40",
    name: "Australian Doric Move Tracksuit (Eclipse Blue Edition)",
    slug: "doric-move-tracksuit-eclipse-blue",
    category: "tracksuits",
    description: "Deep midnight starlight panels crafted for fluid motion and modern ribbed elastic collar.",
    longDescription: "Anatomically engineered to support fluid motion while preserving timeless vintage geometries. Boasts starlight midnight panel contrast blocks, premium metal kangaroo tags, and high-tension flexible shoulder joints for maximum mobility on and off court.",
    moq: 120,
    priceTiers: [
      { minQty: 120, maxQty: 299, pricePerUnit: 169.00 },
      { minQty: 300, maxQty: 599, pricePerUnit: 154.00 },
      { minQty: 600, maxQty: 999, pricePerUnit: 139.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 125.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0144-194-1_b295738a-9fe4-4d21-a112-be5ae9f30c19.jpg?v=1772199692&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0144-194-8_b1c600c6-7427-4cd0-bfa9-bd50b7c2b1ee.jpg?v=1772199691&width=4000"
    ],
    colors: [
      { name: "Stealth Black", hex: "#18181B" },
      { name: "Eclipse Blue", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Premium Polyester / 30% Tech Elastised Cotton",
    weightGsm: 250,
    features: [
      "Highly elastic underarm joints",
      "Elegant Eclipse midnight base alignment",
      "Gold Kangaroo zipper head embellishments",
      "Anatomical knee panels to prevent wear deformation"
    ]
  },
  {
    id: "prod-41",
    name: "Australian Doric Tracksuit (Thymo Green Edition)",
    slug: "doric-tracksuit-thymo",
    category: "tracksuits",
    description: "Unique Thymo sage-green primary coordinates detailing high-contrast sleeve blocks.",
    longDescription: "Crafted specifically for boutique launches. The Thymo Green edition features a unique sage tone detailed with navy panels. Heavyweight tricot weave gives perfect luxury weight and structure.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 199.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 184.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 169.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 154.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0143-417-1_5a3c6f7a-177b-434f-9848-81caa419e796.jpg?v=1774873933&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0143-417-8_4a926725-5c77-4489-9fd2-0acb736477e2.jpg?v=1774873933&width=4000"
    ],
    colors: [
      { name: "THYMO", hex: "#7E8F7C" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Italian Gabardine",
    weightGsm: 270,
    features: [
      "Exclusive Thymo sage green shade",
      "Extended stand-up ribbed mock neck",
      "Robust double piping sleeve detailing",
      "Zipped storm-guards on pocket enclosures"
    ]
  },
  {
    id: "prod-42",
    name: "Australian Doric Tracksuit (Eclipse Blue Edition)",
    slug: "doric-tracksuit-eclipse-blue",
    category: "tracksuits",
    description: "Deep starlight variant of our premium Doric suit, providing a tailored high-collar structure.",
    longDescription: "Understated vintage excellence. Features starlight midnight triacetate weave contrasted with sage highlights down the sleeves. Equipped with signature gold kangaroo badge and custom zippered ankles.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 199.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 184.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 169.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 154.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0143-194-1_f5fb5f2b-ba29-41ae-b4bd-84feeb3e6839.jpg?v=1774873916&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0143-194-8_c58bc795-0914-43d6-9bf2-4da31700becb.jpg?v=1774873916&width=4000"
    ],
    colors: [
      { name: "THYMO", hex: "#7E8F7C" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "66% Triacetate / 34% Polyamide Italian Gabardine",
    weightGsm: 270,
    features: [
      "Dignified starlight midnight blue core",
      "Premium contrast panel overlays",
      "High density ankle zip elements",
      "Breathable moisture-release tricot loop back"
    ]
  },
  {
    id: "prod-43",
    name: "Australian Mycon Piquet Tracksuit (Bright White)",
    slug: "mycon-tracksuit-white",
    category: "tracksuits",
    description: "Classic honeycomb-piquet knit track jacket and trousers, boasting contrasting stripe piping.",
    longDescription: "Crafted directly in our tennis heritage piquet construct. Heavy cotton honeycomb weave is integrated with technical polyamide fibers for shape memory and incredible drape, detailed with bold navy and tango-red stripe overlays down the sleeves and waistband.",
    moq: 90,
    priceTiers: [
      { minQty: 90, maxQty: 249, pricePerUnit: 169.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 154.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 139.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 125.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0151-002-1_8f090d02-9e51-49fc-916c-9816a3b26656.jpg?v=1774873859&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0151-002-8_d8c55e81-bbbc-4911-8b76-215ca4b960ad.jpg?v=1774873859&width=4000"
    ],
    colors: [
      { name: "WHITE", hex: "#FFFFFF" },
      { name: "BLU NAVY", hex: "#1E293B" },
      { name: "TANGO RED", hex: "#B22222" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Organic Piquet Cotton / 30% Non-Stretch Polyamide Weave",
    weightGsm: 290,
    features: [
      "Unique dense honeycomb piquet knit texture",
      "Heavy rib collar block detailing",
      "GOTS organic cotton fibers",
      "Lateral storage pockets with gold zips"
    ]
  },
  {
    id: "prod-44",
    name: "Australian Mycon Piquet Tracksuit (Tango Red Edition)",
    slug: "mycon-tracksuit-tango-red",
    category: "tracksuits",
    description: "Fierce tango-red honeycomb-piquet tennis court set, finished with custom stripe ribbing.",
    longDescription: "The absolute fire of the tennis court. The Mycon Tango Red is constructed using heavyweight piquet with contrasting white accents, delivering incredible retro charm and perfect athletic insulation.",
    moq: 90,
    priceTiers: [
      { minQty: 90, maxQty: 249, pricePerUnit: 169.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 154.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 139.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 125.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0151-930-1_7f1275f9-5eab-4dfe-a3e0-7c3e66968a94.jpg?v=1772199603&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0151-930-8_89c8f099-9f8e-4ab9-8d5c-0feef042ddaf.jpg?v=1772199603&width=4000"
    ],
    colors: [
      { name: "WHITE", hex: "#FFFFFF" },
      { name: "BLU NAVY", hex: "#1E293B" },
      { name: "TANGO RED", hex: "#B22222" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Organic Piquet Cotton / 30% Non-Stretch Polyamide Weave",
    weightGsm: 290,
    features: [
      "Stunning saturated Tango Red knit",
      "Distinct stripe tape sleeves overlays",
      "Highly durable shape lock weave",
      "Kangaroo emblem and vintage pull metal head"
    ]
  },
  {
    id: "prod-45",
    name: "Australian Mycon Piquet Tracksuit (Blu Navy Edition)",
    slug: "mycon-tracksuit-blu-navy",
    category: "tracksuits",
    description: "Sophisticated dark-navy tennis coordinates built from dense piquet combed cotton.",
    longDescription: "Classic yacht and yacht club luxury. Combines executive deep navy honeycomb cotton piquet with crisp white and red border pipings, giving an extremely polished tournament silhouette.",
    moq: 90,
    priceTiers: [
      { minQty: 90, maxQty: 249, pricePerUnit: 169.00 },
      { minQty: 250, maxQty: 499, pricePerUnit: 154.00 },
      { minQty: 500, maxQty: 999, pricePerUnit: 139.00 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 125.00 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0151-200-1_64fc0e1a-a6ac-4518-8bf9-55ec84fdc7bd.jpg?v=1772199585&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0151-200-8_e43fdd30-3578-46b2-8e97-fbfd6210f027.jpg?v=1772199585&width=4000"
    ],
    colors: [
      { name: "WHITE", hex: "#FFFFFF" },
      { name: "BLU NAVY", hex: "#1E293B" },
      { name: "TANGO RED", hex: "#B22222" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Organic Piquet Cotton / 30% Non-Stretch Polyamide Weave",
    weightGsm: 290,
    features: [
      "Deep dignified Blu Navy honeycomb knit",
      "High tension custom stripe cuffs",
      "Zipped front closures with golden elements",
      "Flexible ankle alignment loops"
    ]
  },
  {
    id: "prod-46",
    name: "Australian Posh Prime Tracksuit (Monochrome Edition)",
    slug: "posh-prime-tracksuit-monochrome",
    category: "tracksuits",
    description: "Sleek retro triacetate tracksuit with clean white and charcoal gray colorway panels.",
    longDescription: "The absolute definition of urban and rave athletics coordination. Fully lined, dynamic triacetate micro weave bouncing colors perfectly under natural and indoor illumination, accented with real gold kangaroo breast embroidery.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 99.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 89.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 79.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 69.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0160-194A-1_429b4406-25df-4b88-92f2-cd30c0ab62d5.jpg?v=1774873689&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0160-194A-8_f5c0564e-a5f0-4fa0-9127-bceda27a65a9.jpg?v=1774873690&width=4000"
    ],
    colors: [
      { name: "BLACK", hex: "#18181B" },
      { name: "VERDE DIOR", hex: "#2A483E" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "66% Triacetate / 34% Polyester Classic Italian Blend",
    weightGsm: 260,
    features: [
      "Contemporary charcoal and monochrome contrast",
      "Laser carved zipper vents",
      "Custom flat knit elastic waistband",
      "Pre-conditioned shape lock weave"
    ]
  },
  {
    id: "prod-47",
    name: "Australian Contemporary Tracksuit (Blu Capri)",
    slug: "contemporary-tracksuit-blu-capri",
    category: "tracksuits",
    description: "A gorgeous, modern-cut leisure suit detailed with minimal piping and zipped pocket systems.",
    longDescription: "Crafted for current activewear collections. Combines a modern tapered athletic cut with subtle vintage coordinate pipes. Features breathable micro-mesh backing and exceptionally comfortable non-restrictive joints.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 119.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 109.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 99.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 89.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0159-626-1_e21bb886-56de-4598-b931-4dc7747eb890.jpg?v=1772199415&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0159-626-8_27e6ad85-5888-4a0c-87b0-ab6f43cbf9a4.jpg?v=1772199415&width=4000"
    ],
    colors: [
      { name: "BLU CAPRI", hex: "#0082C4" },
      { name: "BLACK", hex: "#18181B" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Soft Polycombed Fiber / 30% Combed Cotton Tricot",
    weightGsm: 250,
    features: [
      "Tailored modern streamlined silhouette",
      "Concealed security pocket structures",
      "Extremely robust zipper enclosures",
      "Anti-sweat cooling surface treatment"
    ],
    isPopular: true
  },
  {
    id: "prod-48",
    name: "Australian Contemporary Tracksuit (Stealth Black)",
    slug: "contemporary-tracksuit-black",
    category: "tracksuits",
    description: "Sleek pitch-black modern athletic suit detailed with subtle contrast coordinate piping.",
    longDescription: "The absolute clean focus coordinate. Pitch black tricot fabric matches high durability sports zippers, modern narrow ankles, and signature gold thread breast Kangaroo badges.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 119.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 109.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 99.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 89.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0159-194-1_721797f6-f28e-4171-a8b9-49cdaa1c13db.jpg?v=1772199397&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0159-194-8_2d0ad4ba-5265-4d5a-bf55-a077d7fe3ee8.jpg?v=1772199397&width=4000"
    ],
    colors: [
      { name: "BLU CAPRI", hex: "#0082C4" },
      { name: "BLACK", hex: "#18181B" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Soft Polycombed Fiber / 30% Combed Cotton Tricot",
    weightGsm: 250,
    features: [
      "Total body stealth framing",
      "Premium contrast collar rib linings",
      "Highly resilient non-abrasion knee weaves",
      "Deep mesh hand warmer pockets"
    ]
  },
  {
    id: "prod-49",
    name: "Australian Contemporary Tracksuit (Eclipse Blue)",
    slug: "contemporary-tracksuit-eclipse-blue",
    category: "tracksuits",
    description: "Dignified dark-blue variant of the Contemporary series, optimized with flexible joints.",
    longDescription: "A sophisticated nighttime athletic coordinate. Combines a dark Eclipse Blue shade with white coordinate chest stripes, tailored mock stand necks, and comfortable mesh interior lining for elite comfort sessions.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 119.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 109.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 99.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 89.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0159-003-1_472e31cd-7af7-45eb-99d0-183364bc2cc0.jpg?v=1772199379&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0159-003-8_34efd0f0-ea4f-48bb-9680-0c7e0063594f.jpg?v=1772199379&width=4000"
    ],
    colors: [
      { name: "BLU CAPRI", hex: "#0082C4" },
      { name: "BLACK", hex: "#18181B" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "70% Soft Polycombed Fiber / 30% Combed Cotton Tricot",
    weightGsm: 250,
    features: [
      "Refined starlight midnight base coloring",
      "Contrast structural chevron detailing",
      "Laser carved coordinate pocket ports",
      "Double stitched durability bindings"
    ]
  },
  {
    id: "prod-50",
    name: "Australian Essential Line Tracksuit (Grigio Melange)",
    slug: "essential-line-tracksuit-grigio-melange",
    category: "tracksuits",
    description: "Heavy lightweight cotton-fleece essential sets with clean double piping side strips.",
    longDescription: "The absolute standard of day-to-day tennis practice and luxury athletics training. Engineered directly down the classic athletic tracks, the Essential Line balances absolute cotton soft comfort with high elastic polyamide resilience.",
    moq: 110,
    priceTiers: [
      { minQty: 110, maxQty: 249, pricePerUnit: 109.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 99.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 89.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 79.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0158E-194-1_f7eb1612-2602-4a21-bb5d-5798171ac310.jpg?v=1772199361&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0158E-194-8_b7b0dce8-ca7a-42f9-8419-29d98d3b3d9c.jpg?v=1772199361&width=4000"
    ],
    colors: [
      { name: "GRIGIO MELANGE", hex: "#BEBEBE" },
      { name: "BLACK", hex: "#18181B" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "75% Combed Organic Cotton / 25% Polyester Loopback Fleece",
    weightGsm: 300,
    features: [
      "Vivid Grigio heathered aesthetic finish",
      "Double athletic contrast side pipe columns",
      "Plush loop backing for absolute skin safety",
      "Adjustable high-stretch ankle cuffs"
    ]
  },
  {
    id: "prod-51",
    name: "Australian Essential Line Tracksuit (Stealth Black)",
    slug: "essential-line-tracksuit-black",
    category: "tracksuits",
    description: "Durable pitch-black fleece coordinates detailed with dual white contrast leg pipings.",
    longDescription: "Perfect athletic posture. Crafted using high density loopback fleece, with classic stand collars, deep storage front pouches, and embroidered Gold Kangaroo breast badges.",
    moq: 110,
    priceTiers: [
      { minQty: 110, maxQty: 249, pricePerUnit: 109.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 99.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 89.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 79.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0158E-101-1_96bf7f27-8381-49f9-8eb0-ae3d017ba875.jpg?v=1772199344&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0158E-101-8_b233e06b-aef9-477a-9ec4-e01883a637b6.jpg?v=1772199344&width=4000"
    ],
    colors: [
      { name: "GRIGIO MELANGE", hex: "#BEBEBE" },
      { name: "BLACK", hex: "#18181B" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "75% Combed Organic Cotton / 25% Polyester Loopback Fleece",
    weightGsm: 300,
    features: [
      "Intensely dark Stealth black primary surface",
      "Double sewn high precision stripe pipings",
      "Robust custom waist loops with cord clamps",
      "Highly durable daily athletic wash ratings"
    ]
  },
  {
    id: "prod-52",
    name: "Australian Essential Line Tracksuit (Eclipse Blue)",
    slug: "essential-line-tracksuit-eclipse-blue",
    category: "tracksuits",
    description: "Deep starlight midnight fleece coordinates with modern cuffs and pocket storm flaps.",
    longDescription: "A glorious, rich starlight stever fleece kit. Features double starlight stripe overlays flat-sewed along outer sleeves and trousers, detailed with robust Kangaroo badges.",
    moq: 110,
    priceTiers: [
      { minQty: 110, maxQty: 249, pricePerUnit: 109.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 99.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 89.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 79.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0158E-003-1_08667086-224b-40ff-8ea2-8bf6da6668d5.jpg?v=1772199325&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0158E-003-8_7967abea-a40c-45f5-b33f-1f39642ecef2.jpg?v=1772199325&width=4000"
    ],
    colors: [
      { name: "GRIGIO MELANGE", hex: "#BEBEBE" },
      { name: "BLACK", hex: "#18181B" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "75% Combed Organic Cotton / 25% Polyester Loopback Fleece",
    weightGsm: 300,
    features: [
      "Deep stately dusk blue backdrop",
      "Tailorable mock wrap stand-up high neck",
      "Highly versatile comfort waistband elastic",
      "Secure utility zipper compartments"
    ]
  },
  {
    id: "prod-53",
    name: "Australian Theory Tracksuit (Blu Zaffiro Edition)",
    slug: "theory-tracksuit-blu-zaffiro",
    category: "tracksuits",
    description: "Elite warm weather court coordinates featuring highly intricate geometric sleeve piping setups.",
    longDescription: "A futuristic athletic concept built with elite tennis heritage. The Theory Tracksuit coordinates high brightness sapphire body framing with specialized multi-stripe piping sleeves and high-tension hardware accessories.",
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 109.90 },
      { minQty: 250, maxQty: 499, pricePerUnit: 99.90 },
      { minQty: 500, maxQty: 999, pricePerUnit: 89.90 },
      { minQty: 1000, maxQty: 'unlimited', pricePerUnit: 79.90 }
    ],
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTU0157C-809-1_ee06acbb-da82-4c1d-8399-d70f185663df.jpg?v=1772199215&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTU0157C-809-8_40e56061-565d-41b0-8bc5-76df03e0a776.jpg?v=1772199215&width=4000"
    ],
    colors: [
      { name: "BLU ZAFFIRO", hex: "#1B4F72" },
      { name: "SABBIA", hex: "#D2B48C" },
      { name: "VERDE DIOR", hex: "#2A483E" },
      { name: "ECLIPSE BLUE", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabricBlend: "55% Cotton / 45% Polyester Performance Interlock",
    weightGsm: 280,
    features: [
      "Intricate sleeve geometric piping work",
      "Custom brand embossed drawcord endpoints",
      "Embroidered signature chest Kangaroo insignia",
      "Pre-shrunk dynamic loop fibers"
    ]
  }
];
