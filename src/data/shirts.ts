import { Product } from "../types";

// Reusable Color Swatches for shirts collection
const SWATCHES_MIRAGE_GORAN = [
  { name: "Black", hex: "#18181B" },
  { name: "Bright Red", hex: "#DC2626" }
];

const SWATCHES_DORIC = [
  { name: "Green Dill", hex: "#63775C" },
  { name: "Khaki", hex: "#C2B280" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Milk", hex: "#F3EFE9" }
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

const RAW_SHIRTS_METADATA = [
  {
    id: "prod-shirt-1",
    name: "Australian Mirage Shirt (Black)",
    slug: "mirage-shirt",
    subBrand: "ARCHIVE",
    retail: 99.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUCM0002-MIRA01-003-2_956d225d-4374-4f1a-a6bf-d700ae1def0d.jpg?v=1770823662&width=800",
      "https://australian-brand.com/cdn/shop/files/ARUCM0002-MIRA01-003-5_57904a99-da2c-4da9-a670-e5824596af4a.jpg?v=1770816796&width=800"
    ],
    swatches: SWATCHES_MIRAGE_GORAN
  },
  {
    id: "prod-shirt-2",
    name: "Australian Doric Long Sleeve Shirt (Milk)",
    slug: "doric-long-sleeve-shirt-3",
    subBrand: "SPORTSWEAR",
    retail: 99.00,
    colorName: "Milk",
    colorHex: "#F3EFE9",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUCM0005-3001-2_b4cf039f-adb5-4866-9e35-745e718d9cc1.jpg?v=1772201381&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUCM0005-3001-5_c5a3ef10-9aa2-4e12-9992-f4fff45a820d.jpg?v=1772198790&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-shirt-3",
    name: "Australian Doric Long Sleeve Shirt (Eclipse Blue)",
    slug: "doric-long-sleeve-shirt-2",
    subBrand: "SPORTSWEAR",
    retail: 99.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUCM0005-194-1_098aaa27-eeda-4ab0-9036-616c6d9865f7.jpg?v=1776941128&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUCM0005-194-5_87928ed7-8383-4400-bc93-d932e3de1ca8.jpg?v=1776941128&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-shirt-4",
    name: "Australian Doric Long Sleeve Shirt (Khaki)",
    slug: "doric-long-sleeve-shirt-1",
    subBrand: "SPORTSWEAR",
    retail: 99.00,
    colorName: "Khaki",
    colorHex: "#C2B280",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUCM0005-104-1_26e42669-1b91-43f6-a2f7-bb7463a8004a.jpg?v=1776941115&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUCM0005-104-5_2e2dd878-a464-4b4e-aeea-b9ad48871fb7.jpg?v=1776941116&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-shirt-5",
    name: "Australian Doric Long Sleeve Shirt (Green Dill)",
    slug: "doric-long-sleeve-shirt",
    subBrand: "SPORTSWEAR",
    retail: 99.00,
    colorName: "Green Dill",
    colorHex: "#63775C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUCM0005-020-1_a93d6b9d-7b66-45f6-9e56-554af0327835.jpg?v=1776941102&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUCM0005-020-5_29edd8fc-28df-49ac-b49b-9e1ac925d1c1.jpg?v=1776941102&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-shirt-6",
    name: "Australian Doric Shirt (Milk)",
    slug: "doric-shirt-3",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Milk",
    colorHex: "#F3EFE9",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUCM0003-3001-1_23882e52-757e-49b1-b62b-18d2fe9ab253.jpg?v=1776941562&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUCM0003-3001-5_6b1c92ad-9555-4858-8668-102d55a0b8f1.jpg?v=1776941561&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-shirt-7",
    name: "Australian Doric Shirt (Eclipse Blue)",
    slug: "doric-shirt-2",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUCM0003-194-1_d64fb9ee-1723-427a-991a-53cef6bed8d7.jpg?v=1776941549&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUCM0003-194-5_feb0d117-8ce9-4dca-9dda-ef325ffc24c2.jpg?v=1776941549&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-shirt-8",
    name: "Australian Doric Shirt (Khaki)",
    slug: "doric-shirt-1",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Khaki",
    colorHex: "#C2B280",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUCM0003-104-1_79c22b7f-23fb-42fd-a265-0fad41158cf8.jpg?v=1776941538&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUCM0003-104-5_d4451fdb-69eb-461d-89f7-ad983b91a2ed.jpg?v=1776941537&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-shirt-9",
    name: "Australian Doric Shirt (Green Dill)",
    slug: "doric-shirt",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Green Dill",
    colorHex: "#63775C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUCM0003-020-2_09a1cf93-2d72-4a19-a26b-60be64925315.jpg?v=1773068840&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUCM0003-020-5_8ded0cdb-70ac-40df-9a1d-23b9798a4409.jpg?v=1772199617&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-shirt-10",
    name: "Australian Goran Shirt (Bright Red)",
    slug: "goran-shirt",
    subBrand: "ARCHIVE",
    retail: 99.00,
    colorName: "Bright Red",
    colorHex: "#DC2626",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUCM0002-GORA01-720-1.jpg?v=1772194936&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUCM0002-GORA01-720-5.jpg?v=1772194874&width=4000"
    ],
    swatches: SWATCHES_MIRAGE_GORAN
  }
];

export const SHIRTS_PRODUCTS: Product[] = RAW_SHIRTS_METADATA.map((p) => {
  const isArchive = p.subBrand === "ARCHIVE";
  const fabricStr = isArchive ? "100% Cotton Comfort Twill woven in Italy" : "97% Combed Poplin Cotton / 3% Elastane stretch poplin weave";
  const weightVal = isArchive ? 145 : 125;
  const cuffStyle = p.name.includes("Long Sleeve") ? "double button-barrel mitered cuffs" : "single-button soft mitered cuffs";

  const desc = `Authentic wholesale woven shirt from the Italian-designed ${p.subBrand} collection. Crafted with a premium lightweight finish and premium details.`;
  const longDesc = `Tailored with absolute precision, the ${p.name} represents high-end B2B sportswear design. Features dynamic comfort panels, customized tonal button selection, and direct kangaroo embroidery insignia. Perfect for upscale retailers and professional padel/tennis federation setups demanding a luxurious modern look.`;

  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: "shirts",
    description: desc,
    longDescription: longDesc,
    moq: 100,
    priceTiers: createPricingTiers(p.retail),
    images: p.images,
    colors: p.swatches,
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: fabricStr,
    weightGsm: weightVal,
    features: [
      "Custom premium mother-of-pearl buttons with tonal stitch accents",
      "Reinforced classic sportswear collar structure with custom internal tape",
      `Signature ${p.subBrand} kangaroo high-definition embroidery branding`,
      `Classic curved tail hemline with reinforced gusset panels and ${cuffStyle}`
    ],
    isPopular: p.retail >= 95
  };
});
