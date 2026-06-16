import { Product } from "../types";

// Reusable Color Swatches for modular data compaction
const SWATCHES_DORIC_CLUB = [
  { name: "Black", hex: "#18181B" },
  { name: "Sabbia", hex: "#D2B48C" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_TAPE_HOODIE = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Blu Navy", hex: "#1D2A44" }
];

const SWATCHES_STATEMENT_CREWNECK = [
  { name: "Blu Capri", hex: "#00A6D6" },
  { name: "Blu Navy", hex: "#1D2A44" },
  { name: "Sabbia", hex: "#D2B48C" },
  { name: "Verde Dior", hex: "#355E50" },
  { name: "Cannella", hex: "#A0522D" }
];

const SWATCHES_EASY_CREWNECK = [
  { name: "Sabbia", hex: "#D2B48C" },
  { name: "Verde Dior", hex: "#355E50" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Latte", hex: "#EDE8DB" }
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

const RAW_FELPE_METADATA = [
  {
    id: "prod-felpe-1",
    name: "Australian Doric Club Track Jacket (Sabbia)",
    slug: "doric-club-track-jacket-2",
    retail: 99.90,
    colorName: "Sabbia",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-240-2_97a7da9f-3c26-49cf-b06f-14ff06a582e5.jpg?v=1772201381&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-240-6_d947e1be-04ad-4ca0-983b-9265cd5d85fd.jpg?v=1772198749&width=4000"
    ],
    swatches: SWATCHES_DORIC_CLUB
  },
  {
    id: "prod-felpe-2",
    name: "Australian Doric Club Track Jacket (Eclipse Blue)",
    slug: "doric-club-track-jacket-1",
    retail: 99.90,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-194-1_01c0455f-5f59-4cfa-86b3-e58bab211a43.jpg?v=1775032025&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-194-6_6645058b-1e43-4293-a4ca-6708db308a86.jpg?v=1774874197&width=4000"
    ],
    swatches: SWATCHES_DORIC_CLUB
  },
  {
    id: "prod-felpe-3",
    name: "Australian Doric Club Track Jacket (Black)",
    slug: "doric-club-track-jacket",
    retail: 99.90,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-003-1_f09b0220-d580-475b-a3de-dff56ca8613b.jpg?v=1774874183&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUGC0081-003-6_9ef599be-0858-451b-bfcc-51ac47eed854.jpg?v=1774874183&width=4000"
    ],
    swatches: SWATCHES_DORIC_CLUB
  },
  {
    id: "prod-felpe-4",
    name: "Australian Tape Hoodie (Blu Navy)",
    slug: "tape-hoodie-1",
    retail: 89.00,
    colorName: "Blu Navy",
    colorHex: "#1D2A44",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0067-200-2_b4a1c345-5bf9-448b-a718-70c9b36d4e89.jpg?v=1772201434&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0067-200-6_ebd5d038-ae6a-4da0-84a8-448551466f8b.jpg?v=1772198733&width=4000"
    ],
    swatches: SWATCHES_TAPE_HOODIE
  },
  {
    id: "prod-felpe-5",
    name: "Australian Tape Hoodie (White)",
    slug: "tape-hoodie",
    retail: 89.00,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0067-002-1.jpg?v=1777019161&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0067-002-6.jpg?v=1777019161&width=4000"
    ],
    swatches: SWATCHES_TAPE_HOODIE
  },
  {
    id: "prod-felpe-6",
    name: "Australian Statement Logo Crewneck (Cannella)",
    slug: "statement-logo-crewneck-4",
    retail: 75.00,
    colorName: "Cannella",
    colorHex: "#A0522D",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0066-760-1_178a0a76-d952-4d2f-9fa8-81a794632502.jpg?v=1774874169&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0066-760-5_28843aa9-bdfa-432f-87d5-84f0bc796f9b.jpg?v=1774874169&width=4000"
    ],
    swatches: SWATCHES_STATEMENT_CREWNECK
  },
  {
    id: "prod-felpe-7",
    name: "Australian Statement Logo Crewneck (Blu Capri)",
    slug: "statement-logo-crewneck-3",
    retail: 75.00,
    colorName: "Blu Capri",
    colorHex: "#00A6D6",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0066-626-2_c3b14a00-4547-4756-918c-4a4e85578975.jpg?v=1772201434&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0066-626-5_c66a5a9b-0af9-4199-b2b8-bd0ea251b626.jpg?v=1772198717&width=4000"
    ],
    swatches: SWATCHES_STATEMENT_CREWNECK
  },
  {
    id: "prod-felpe-8",
    name: "Australian Statement Logo Crewneck (Verde Dior)",
    slug: "statement-logo-crewneck-2",
    retail: 75.00,
    colorName: "Verde Dior",
    colorHex: "#355E50",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0066-560-1_af433076-d641-42c9-9847-20db07e7934b.jpg?v=1774874156&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0066-560-5_fe97023e-1341-47f5-ae4a-08c0ee602b38.jpg?v=1774874155&width=4000"
    ],
    swatches: SWATCHES_STATEMENT_CREWNECK
  },
  {
    id: "prod-felpe-9",
    name: "Australian Statement Logo Crewneck (Sabbia)",
    slug: "statement-logo-crewneck-1",
    retail: 75.00,
    colorName: "Sabbia",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0066-240-1_f889a1e3-599a-4869-b027-f3d08b3d4e08.jpg?v=1774874143&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0066-240-5_f1ba27d5-d9a6-4eba-bbc6-b163928bdf8e.jpg?v=1774874143&width=4000"
    ],
    swatches: SWATCHES_STATEMENT_CREWNECK
  },
  {
    id: "prod-felpe-10",
    name: "Australian Statement Logo Crewneck (Blu Navy)",
    slug: "statement-logo-crewneck",
    retail: 75.00,
    colorName: "Blu Navy",
    colorHex: "#1D2A44",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0066-200-1_44b991a0-2fc8-4fde-8049-bc1f672ca984.jpg?v=1774874130&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0066-200-5_2e58258c-a76d-4981-93c8-43fd1e75b2bc.jpg?v=1774874130&width=4000"
    ],
    swatches: SWATCHES_STATEMENT_CREWNECK
  },
  {
    id: "prod-felpe-11",
    name: "Australian Easy Crewneck (Verde Dior)",
    slug: "easy-crewneck-3",
    retail: 69.00,
    colorName: "Verde Dior",
    colorHex: "#355E50",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0065-560-2_76c0b3cd-011a-4d9f-8101-e62bf4c941c7.jpg?v=1772201451&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0065-560-6_bdf152cc-6d9b-4d81-b945-ab24ab3df9cc.jpg?v=1772199877&width=4000"
    ],
    swatches: SWATCHES_EASY_CREWNECK
  },
  {
    id: "prod-felpe-12",
    name: "Australian Easy Crewneck (Latte)",
    slug: "easy-crewneck-2",
    retail: 69.00,
    colorName: "Latte",
    colorHex: "#EDE8DB",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0065-3001-1_a1a5c789-e6d5-4b76-bb02-6a0809d948aa.jpg?v=1774874118&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0065-3001-5_cdbe58fb-f9fa-4078-8688-d02cbdd55afe.jpg?v=1774874118&width=4000"
    ],
    swatches: SWATCHES_EASY_CREWNECK
  },
  {
    id: "prod-felpe-13",
    name: "Australian Easy Crewneck (Sabbia)",
    slug: "easy-crewneck-1",
    retail: 69.00,
    colorName: "Sabbia",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0065-240-1_d6632992-b8c4-474c-8994-af5602ecbebb.jpg?v=1774874105&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0065-240-5_4e49b64a-ef47-480d-a5fa-3fe92eaf6810.jpg?v=1774874105&width=4000"
    ],
    swatches: SWATCHES_EASY_CREWNECK
  },
  {
    id: "prod-felpe-14",
    name: "Australian Easy Crewneck (Eclipse Blue)",
    slug: "easy-crewneck",
    retail: 69.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUFE0065-194-1_2166490a-5de3-48ca-a5d2-98bcad9b3071.jpg?v=1775226772&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUFE0065-194-5_c30380b5-0195-4f6a-8168-aa084fde13d2.jpg?v=1774874093&width=4000"
    ],
    swatches: SWATCHES_EASY_CREWNECK
  }
];

export const FELPE_PRODUCTS: Product[] = RAW_FELPE_METADATA.map((p) => {
  const isJacket = p.name.includes("Jacket");
  const isHoodie = p.name.includes("Hoodie");
  const productType = isJacket ? "Track Jacket" : (isHoodie ? "Hoodie" : "Crewneck Sweatshirt");

  const genericDesc = `Modern wholesale ${productType.toLowerCase()} designed in Italy. Superior structural integrity with double-knit fibers for lasting professional sportswear and premium streetwear.`;
  const genericLongDesc = `Designed for subculture athletes, sports clubs, and premium loungewear retailers, this ${productType} represents the finest in functional design. Knit from luxury high-density ringspun cotton and performance tech fibers, it holds color pigment flawlessly and maintains its silhouette through intensive use. Complete with detailed double-stitched reinforcements, custom ribbed cuffs, and soft-brushed interior loopback feel.`;

  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: "felpe",
    description: genericDesc,
    longDescription: genericLongDesc,
    moq: 100,
    priceTiers: createPricingTiers(p.retail),
    images: p.images,
    colors: p.swatches,
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: isJacket 
      ? "66% Triacetate / 34% Polyester Classic Italian Blend"
      : "80% Organic Combed Cotton / 20% Tech Polyester Fleece",
    weightGsm: isJacket ? 220 : 340,
    features: [
      `Genuine brand signature performance embroidery`,
      "Ribbed collar, cuffs, and drop waistband with shape retention",
      "Premium soft-brushed interior for luxury comfort",
      "Double-needle flatlock construction on all active stress seams"
    ],
    isPopular: p.retail >= 80
  };
});
