import { Product } from "../types";

// Reusable Color Swatches for modular data compaction
const SWATCHES_COURT_POLO = [
  { name: "Pastel Blue", hex: "#A1CAF1" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_HERITAGE_POLO = [
  { name: "Pastel Blue", hex: "#A1CAF1" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Cosmos Blue", hex: "#1C3B57" },
  { name: "Navy Blue", hex: "#1D2A44" },
  { name: "Bordeaux", hex: "#800020" }
];

const SWATCHES_ABSINTH_POLO = [
  { name: "Bright Orange", hex: "#FF6F00" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_ESSENTIAL_POLO = [
  { name: "Laurel", hex: "#4F7942" },
  { name: "Pastel Blue", hex: "#A1CAF1" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Cosmos Blue", hex: "#1C3B57" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_FLOW_POLO = [
  { name: "Blu Cosmo", hex: "#1C3B57" },
  { name: "Sabbia", hex: "#D2B48C" },
  { name: "Verde Aneto", hex: "#2F5233" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Latte", hex: "#EDE8DB" }
];

const SWATCHES_STYLE_POLO = [
  { name: "Pastel Blue", hex: "#A1CAF1" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Blu Cosmo", hex: "#1C3B57" },
  { name: "Blu Navy", hex: "#1D2A44" }
];

const SWATCHES_STRIPES_POLO = [
  { name: "Laurel", hex: "#4F7942" },
  { name: "Pastel Blue", hex: "#A1CAF1" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Blu Cosmo", hex: "#1C3B57" },
  { name: "Blu Navy", hex: "#1D2A44" }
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

const RAW_POLO_METADATA = [
  {
    id: "prod-polo-1",
    name: "Australian Court Polo Shirt (Eclipse Blue)",
    slug: "court-polo-shirt-4",
    subBrand: "TENNIS",
    retail: 49.90,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUPO0039-194-1_3921e513-1b22-423f-ba1c-be9c3855fe88.jpg?v=1774873320&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUPO0039-194-5_e58d881f-8433-4565-81ef-39752d5b7b67.jpg?v=1774873320&width=4000"
    ],
    swatches: SWATCHES_COURT_POLO
  },
  {
    id: "prod-polo-2",
    name: "Australian Heritage Stretch Piquet Polo (Pastel Blue)",
    slug: "heritage-stretch-piquet-polo-16",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Pastel Blue",
    colorHex: "#A1CAF1",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-918-1.jpg?v=1780560239&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-918-5.jpg?v=1780560238&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-3",
    name: "Australian Heritage Stretch Piquet Polo (Cosmos Blue)",
    slug: "heritage-stretch-piquet-polo-14",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Cosmos Blue",
    colorHex: "#1C3B57",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-842-1.jpg?v=1780560393&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-842-5.jpg?v=1780560394&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-4",
    name: "Australian Heritage Stretch Piquet Polo (Black)",
    slug: "heritage-stretch-piquet-polo-1",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-003-1_21dc22d0-61b0-49bd-a501-4bed1a98440b.jpg?v=1778246212&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-003-5_5ddadf5f-a108-41c7-8d72-093236dad4e9.jpg?v=1778246212&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-5",
    name: "Australian Absinth Polo Shirt (Eclipse Blue)",
    slug: "absinth-polo-shirt-2",
    subBrand: "TENNIS",
    retail: 69.90,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUPO0037-194-1_76a583c8-bb9c-491a-a01b-442a8d9a5bb0.jpg?v=1770645618&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUPO0037-194-5_580d2188-0a3d-4e84-ab9f-941903b5c632.jpg?v=1770645618&width=4000"
    ],
    swatches: SWATCHES_ABSINTH_POLO
  },
  {
    id: "prod-polo-6",
    name: "Australian Court Polo Shirt (White)",
    slug: "court-polo-shirt",
    subBrand: "TENNIS",
    retail: 49.90,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUPO0039-002-2_ded124e5-544b-471d-b0fc-8dfea3ae468e.jpg?v=1773062548&width=1800",
      "https://australian-brand.com/cdn/shop/files/TEUPO0039-002-5_a61787f8-901a-499e-89c5-a4585b9c3375.jpg?v=1772461961&width=1800"
    ],
    swatches: SWATCHES_COURT_POLO
  },
  {
    id: "prod-polo-7",
    name: "Australian Heritage Stretch Piquet Polo (Cream)",
    slug: "heritage-stretch-piquet-polo-17",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Cream",
    colorHex: "#FDF5E6",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-972-1.jpg?v=1780560185&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-972-5.jpg?v=1780560184&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-8",
    name: "Australian Heritage Stretch Piquet Polo (Misty Sage)",
    slug: "heritage-stretch-piquet-polo-15",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Misty Sage",
    colorHex: "#9EAF9F",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-858-1.jpg?v=1780560333&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-858-5.jpg?v=1780560332&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-9",
    name: "Australian Heritage Stretch Piquet Polo (Verde Dior)",
    slug: "heritage-stretch-piquet-polo-13",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Verde Dior",
    colorHex: "#355E50",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-734-1.jpg?v=1780560424&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-734-5.jpg?v=1780560423&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-10",
    name: "Australian Heritage Stretch Piquet Polo (Sabbia)",
    slug: "heritage-stretch-piquet-polo-12",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Sabbia",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-720-1.jpg?v=1780560456&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-720-5.jpg?v=1780560455&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-11",
    name: "Australian Heritage Stretch Piquet Polo (Clay)",
    slug: "heritage-stretch-piquet-polo-11",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Clay",
    colorHex: "#C2B280",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-718-1.jpg?v=1780560490&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-718-5.jpg?v=1780560489&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-12",
    name: "Australian Heritage Stretch Piquet Polo (Turquoise)",
    slug: "heritage-stretch-piquet-polo-10",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Turquoise",
    colorHex: "#30D5C8",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-510-1_8391ea9b-ab19-42b8-8155-dd41fe9eea9f.jpg?v=1778246398&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-510-5_21fcbaba-916e-4f0e-8f39-ccdd8c7aeb96.jpg?v=1778246399&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-13",
    name: "Australian Heritage Stretch Piquet Polo (Mustard)",
    slug: "heritage-stretch-piquet-polo-9",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Mustard",
    colorHex: "#FFDB58",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-440-1.jpg?v=1780560524&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-440-5.jpg?v=1780560526&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-14",
    name: "Australian Heritage Stretch Piquet Polo (Blu Capri)",
    slug: "heritage-stretch-piquet-polo-8",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Blu Capri",
    colorHex: "#00A6D6",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-329-1.jpg?v=1780560572&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-329-5.jpg?v=1780560572&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-15",
    name: "Australian Heritage Stretch Piquet Polo (Anemone)",
    slug: "heritage-stretch-piquet-polo-7",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Anemone",
    colorHex: "#8B008B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-292-1.jpg?v=1780560643&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-292-5.jpg?v=1780560643&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-16",
    name: "Australian Heritage Stretch Piquet Polo (Sabbia Oak)",
    slug: "heritage-stretch-piquet-polo-6",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Sabbia Oak",
    colorHex: "#C5B358",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-240-1_c8737b6f-2c66-4896-a1d9-9ef6eac9230d.jpg?v=1778246286&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-240-5_8061de3b-a821-4a0a-b10c-c9906f973b45.jpg?v=1778246285&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-17",
    name: "Australian Heritage Stretch Piquet Polo (Blu Navy Classic)",
    slug: "heritage-stretch-piquet-polo-5",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Blu Navy Classic",
    colorHex: "#1D2A44",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-200-1_baae7b82-16c0-420f-ae05-bddc3c78bbc9.jpg?v=1778246228&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-200-5_b41d6257-6fa9-4a78-a5f3-79175325215c.jpg?v=1778246228&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-18",
    name: "Australian Heritage Stretch Piquet Polo (Sneraldo)",
    slug: "heritage-stretch-piquet-polo-3",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Sneraldo",
    colorHex: "#00A86B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-081-1.jpg?v=1780560689&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-081-5.jpg?v=1780560689&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-19",
    name: "Australian Heritage Stretch Piquet Polo (Vino Bordeaux)",
    slug: "heritage-stretch-piquet-polo-2",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "Vino Bordeaux",
    colorHex: "#5C0617",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-031-1.jpg?v=1780560750&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-031-5.jpg?v=1780560749&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-20",
    name: "Australian Heritage Stretch Piquet Polo (White Classic)",
    slug: "heritage-stretch-piquet-polo",
    subBrand: "SPORTSWEAR",
    retail: 75.00,
    colorName: "White Classic",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-002-2_8ebf7e6f-8699-4b58-9403-e4c0e5239051.jpg?v=1772201644&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0033-002-5_692651a1-ce0a-4aee-aa3f-1234c4b7ecc9.jpg?v=1772199843&width=4000"
    ],
    swatches: SWATCHES_HERITAGE_POLO
  },
  {
    id: "prod-polo-21",
    name: "Australian Essential Polo Shirt (Eclipse Blue)",
    slug: "essential-polo-shirt-16",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-B54-1_609d2d5c-720d-4333-9d8d-d5b306e81aef.jpg?v=1776941680&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-B54-5_95ce6942-6749-434c-aa1d-c1f5a8e7a530.jpg?v=1776941680&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-22",
    name: "Australian Essential Polo Shirt (Pastel Blue)",
    slug: "essential-polo-shirt-15",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Pastel Blue",
    colorHex: "#A1CAF1",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-918-1_364033f2-15dd-4e66-8b95-4bb003873278.jpg?v=1776941667&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-918-5_18c57d91-a134-41c2-a378-03d59c1b996d.jpg?v=1776941666&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-23",
    name: "Australian Essential Polo Shirt (Cosmos Blue)",
    slug: "essential-polo-shirt-14",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Cosmos Blue",
    colorHex: "#1C3B57",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-842-1_a83ff548-c920-4b9b-b025-180785f8972d.jpg?v=1776941654&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-842-5_8e0c2cbf-8255-461e-a8e8-dfe93a3b0543.jpg?v=1776941654&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-24",
    name: "Australian Essential Polo Shirt (Mustard)",
    slug: "essential-polo-shirt-13",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Mustard",
    colorHex: "#FFDB58",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-440-1_9420643b-b3a6-473d-a076-40b549b65dcb.jpg?v=1776941640&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-440-5_71038ccd-83ec-454b-857c-49be5f435e1f.jpg?v=1776941640&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-25",
    name: "Australian Essential Polo Shirt (Sage Accent)",
    slug: "essential-polo-shirt-12",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Sage Accent",
    colorHex: "#7A8B7B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-335-1_ab551409-9e00-4cd6-9eaa-507509eb0342.jpg?v=1776941627&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-335-5_ed1d7e78-98a5-4e82-a1ec-f2fce3df1ee6.jpg?v=1776941627&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-26",
    name: "Australian Essential Polo Shirt (Laurel Dark)",
    slug: "essential-polo-shirt-11",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Laurel Dark",
    colorHex: "#2E5618",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-328-1_23f0bc9a-e7aa-4491-9ce1-73de69518d3e.jpg?v=1776941613&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-328-5_5496640a-9e3a-4cfb-a32f-e16f2fe23011.jpg?v=1776941613&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-27",
    name: "Australian Essential Polo Shirt (Sabbia Tan)",
    slug: "essential-polo-shirt-10",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Sabbia Tan",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-240-2_fbb5c988-cd33-4b7e-83ab-edc39e4d791f.jpg?v=1773068840&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-240-5_3bcfa08b-fb2d-4e1d-8399-50e8cb6813c8.jpg?v=1772199643&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-28",
    name: "Australian Essential Polo Shirt (Navy Blue Deep)",
    slug: "essential-polo-shirt-9",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Navy Blue Deep",
    colorHex: "#1B2E3C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-200-1_ab7884fd-b0f1-47fb-b43c-05ed44f95bc7.jpg?v=1776941600&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-200-5_55a9add3-3ba0-46fa-855e-9d9f63924d59.jpg?v=1776941599&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-29",
    name: "Australian Essential Polo Shirt (Ferro Grey)",
    slug: "essential-polo-shirt-8",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Ferro Grey",
    colorHex: "#708090",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-104-1_5acc8e78-a437-4777-9a46-d46fe21d8dd1.jpg?v=1778246130&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-104-5_31613cb5-2a52-4ea9-bb7e-dcc9a78bde08.jpg?v=1778246129&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-30",
    name: "Australian Essential Polo Shirt (Black Charcoal)",
    slug: "essential-polo-shirt-7",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Black Charcoal",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-003-1_8622e9ed-8719-4e07-a1af-db7d55c8e3c6.jpg?v=1776941587&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-003-6_52367f04-59e0-4a9c-9e24-7e64da52494c.jpg?v=1776941587&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-31",
    name: "Australian Essential Polo Shirt (White Premium)",
    slug: "essential-polo-shirt-6",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "White Premium",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-002-1_ec025b33-d535-48f5-bdf1-aae1ca6beb46.jpg?v=1776941575&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0031-002-5_bd5f3611-df8f-4371-8f76-7546d3885921.jpg?v=1776941574&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL_POLO
  },
  {
    id: "prod-polo-32",
    name: "Australian Flow Polo Shirt (Blu Cosmo Accent)",
    slug: "flow-polo-shirt-4",
    subBrand: "SPORTSWEAR",
    retail: 69.00,
    colorName: "Blu Cosmo Accent",
    colorHex: "#1C3B57",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0029-842-1_f6893ede-e221-49ef-b959-f8f974079c02.jpg?v=1778245984&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0029-842-5_335d5acd-b1d8-4c52-be60-ddb444364511.jpg?v=1778245984&width=4000"
    ],
    swatches: SWATCHES_FLOW_POLO
  },
  {
    id: "prod-polo-33",
    name: "Australian Flow Polo Shirt (Latte Trim)",
    slug: "flow-polo-shirt-3",
    subBrand: "SPORTSWEAR",
    retail: 69.00,
    colorName: "Latte Trim",
    colorHex: "#EDE8DB",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0029-3001-2_1c583c89-66dd-464d-8268-fc6d4eca932d.jpg?v=1773413856&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0029-3001-5_7911ba4b-e42b-4a48-b068-e7b8e7d7a314.jpg?v=1772199226&width=4000"
    ],
    swatches: SWATCHES_FLOW_POLO
  },
  {
    id: "prod-polo-34",
    name: "Australian Flow Polo Shirt (Sabbia Tan)",
    slug: "flow-polo-shirt-2",
    subBrand: "SPORTSWEAR",
    retail: 69.00,
    colorName: "Sabbia Tan",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0029-240-1_0b52e15b-555c-4078-9d71-43937e15e2a8.jpg?v=1778245973&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0029-240-5_164b9b88-c18d-41b7-85c5-cd40dbf77670.jpg?v=1778245973&width=4000"
    ],
    swatches: SWATCHES_FLOW_POLO
  },
  {
    id: "prod-polo-35",
    name: "Australian Flow Polo Shirt (Eclipse Blue Trim)",
    slug: "flow-polo-shirt-1",
    subBrand: "SPORTSWEAR",
    retail: 69.00,
    colorName: "Eclipse Blue Trim",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0029-194-1_2adbd9f0-b8bb-47db-9a61-d154e4fc0aa6.jpg?v=1778245961&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0029-194-5_79546b51-57e0-438e-8c5e-0de292a811f5.jpg?v=1778245961&width=4000"
    ],
    swatches: SWATCHES_FLOW_POLO
  },
  {
    id: "prod-polo-36",
    name: "Australian Flow Polo Shirt (Verde Aneto)",
    slug: "flow-polo-shirt",
    subBrand: "SPORTSWEAR",
    retail: 69.00,
    colorName: "Verde Aneto",
    colorHex: "#2F5233",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0029-104-1_ca97c125-4a94-4cac-92eb-17197d65521b.jpg?v=1778245950&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0029-104-5_bda1fc7b-d7e3-446b-8e7c-b17a6691ba04.jpg?v=1778245951&width=4000"
    ],
    swatches: SWATCHES_FLOW_POLO
  },
  {
    id: "prod-polo-37",
    name: "Australian Style Polo Shirt (Blu Navy Dark)",
    slug: "style-polo-shirt-8",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Blu Navy Dark",
    colorHex: "#1D2A44",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0035-200-1_22c81bcf-2044-47e7-800f-f40a54933d84.jpg?v=1778245902&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0035-200-5_894b9e8c-fd46-46ca-a89d-b4c96bd693ff.jpg?v=1778245901&width=4000"
    ],
    swatches: SWATCHES_STYLE_POLO
  },
  {
    id: "prod-polo-38",
    name: "Australian 2 Stripes Polo Shirt (Eclipse Gold)",
    slug: "2-stripes-polo-shirt-24",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Eclipse Gold",
    colorHex: "#DAA520",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPO0034-B54-1_3bf5ac71-db22-43ac-bcea-ada8f25c64d7.jpg?v=1776941228&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPO0034-B54-5_cff4880d-6e17-4d83-a324-57d666918711.jpg?v=1776941228&width=4000"
    ],
    swatches: SWATCHES_STRIPES_POLO
  }
];

export const POLO_PRODUCTS: Product[] = RAW_POLO_METADATA.map((p) => {
  const isPiquet = p.name.includes("Piquet");
  const is2Stripes = p.name.includes("Stripes");
  const fabricStr = isPiquet ? "95% Combed Cotton / 5% Elastane Premium Stretch Piquet" : "100% Cotton Fine Waffle Pique";
  const featureStr = is2Stripes ? "Retro twin track coordinate piping trims" : "Classic flat-knit tennis collar band";

  const genericDesc = `Authentic Italian wholesale collared polo from the ${p.subBrand} collection. Premium waffle weave textured fabric engineered for pristine fit and active play.`;
  const genericLongDesc = `Tailored for elite private clubs, competitive tournaments, and premium country- club retailers, the ${p.name} bridges retro performance with contemporary Italian sportswear style. Formulated from premium long-combed organic piquet knit, it channels maximum airflow and superior sweat absorption while preserving structured elegance. Built with durable double-seam shoulders, standard 3-button plackets, and elasticized ribbed sleeve-bands.`;

  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: "polo-shirts",
    description: genericDesc,
    longDescription: genericLongDesc,
    moq: 100,
    priceTiers: createPricingTiers(p.retail),
    images: p.images,
    colors: p.swatches,
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: fabricStr,
    weightGsm: 210,
    features: [
      `Genuine ${p.subBrand} embroidered crest brandmark`,
      featureStr,
      "Reinforced three-button neckline placket structure",
      "Split drop tail seam hem to allow flexible body motion"
    ],
    isPopular: p.retail >= 75
  };
});
