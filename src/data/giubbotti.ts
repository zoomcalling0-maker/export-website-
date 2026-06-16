import { Product } from "../types";

// Reusable Color Swatches for the Archive Bomber Jacket
const SWATCHES_ARCHIVE_BOMBER = [
  { name: "Bordeaux", hex: "#800020" },
  { name: "Green", hex: "#1E3F2E" },
  { name: "Black", hex: "#18181B" }
];

// Helper to generate bulk pricing tiers from a retail price base
function createPricingTiers(retailPrice: number) {
  const baseWholesale = Math.round(retailPrice * 0.5 * 100) / 100;
  return [
    { minQty: 100, maxQty: 249, pricePerUnit: baseWholesale },
    { minQty: 250, maxQty: 499, pricePerUnit: Math.round(baseWholesale * 0.9 * 100) / 100 },
    { minQty: 500, maxQty: 999, pricePerUnit: Math.round(baseWholesale * 0.8 * 100) / 100 },
    { minQty: 1000, maxQty: "unlimited" as number | "unlimited", pricePerUnit: Math.round(baseWholesale * 0.7 * 100) / 100 }
  ];
}

const RAW_GIUBBOTTI_METADATA = [
  {
    id: "prod-giubbotti-1",
    name: "Australian Archive Bomber Jacket (Bordeaux)",
    slug: "archive-bomber-jacket-1",
    retail: 229.00,
    colorName: "Bordeaux",
    colorHex: "#800020",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGB0002-104-3.jpg?v=1769522793&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUGB0002-104-7.jpg?v=1762180778&width=4000"
    ],
    swatches: SWATCHES_ARCHIVE_BOMBER
  },
  {
    id: "prod-giubbotti-2",
    name: "Australian Archive Bomber Jacket (Green)",
    slug: "archive-bomber-jacket-2",
    retail: 229.00,
    colorName: "Green",
    colorHex: "#1E3F2E",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGB0002-690-2.jpg?v=1774965189&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUGB0002-690-7.jpg?v=1762182103&width=4000"
    ],
    swatches: SWATCHES_ARCHIVE_BOMBER
  },
  {
    id: "prod-giubbotti-3",
    name: "Australian Archive Bomber Jacket (Black)",
    slug: "archive-bomber-jacket",
    retail: 229.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUGB0002-003-3_8cc323db-8540-4a06-a108-54885521682a.jpg?v=1762862381&width=2000",
      "https://australian-brand.com/cdn/shop/files/ARUGB0002-003-8_2ee8d2e1-7d43-4e26-9b1a-b643415d638b.jpg?v=1762862395&width=2000"
    ],
    swatches: SWATCHES_ARCHIVE_BOMBER
  }
];

export const GIUBBOTTI_PRODUCTS: Product[] = RAW_GIUBBOTTI_METADATA.map((p) => {
  const genericDesc = `Heavyweather-proof insulation bomber jacket from the classic archive sportswear collection. Finished with iconic brand embroidery.`;
  const genericLongDesc = `A masterpiece of outer protection, the ${p.name} represents high-end durability and retro subculture styling. Made in Italy with specialized heavy-weight windbreaker fabrics, premium dense interior padding, and a comfort satin lining, it ensures superb thermal retention and robust weather resistance. The cuffs, collar, and hem are completed with high-tension elasticated ribbing. Dual exterior snap pockets and one zip sleeve chamber offer secure storage options during everyday action.`;

  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: "giubbotti",
    description: genericDesc,
    longDescription: genericLongDesc,
    moq: 100,
    priceTiers: createPricingTiers(p.retail),
    images: p.images,
    colors: p.swatches,
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "100% Polycarbonate High-Density Nylon Shell / 100% Thick Micro-Fiber Thermal Padding",
    weightGsm: 420,
    features: [
      "Genuine collection premium chest brand embroidery",
      "Thick thermal insulation lining ideal for extreme cold climates",
      "Dual snap pockets with robust utility flight sleeve pocket",
      "High-tension heavy stretch rib collar, hem, and cuffs for shape retention"
    ],
    isPopular: true
  };
});
