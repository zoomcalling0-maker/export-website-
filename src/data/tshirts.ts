import { Product } from "../types";

// Reusable Color Swatches for modular data compaction
const SWATCHES_CLASSIC_PRO = [
  { name: "Azzurro Pastello", hex: "#A1CAF1" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Liberty Blu", hex: "#4A6984" }
];

const SWATCHES_TAPE_POCKET = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#18181B" },
  { name: "Ferro", hex: "#708090" }
];

const SWATCHES_ABSINTH = [
  { name: "Arancio Acceso", hex: "#FF6F00" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_BLUE_TAPE = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Blu Capri", hex: "#00A6D6" },
  { name: "Blu Navy", hex: "#1D2A44" }
];

const SWATCHES_POISON = [
  { name: "Blu Cosmo", hex: "#1C3B57" },
  { name: "Black", hex: "#18181B" },
  { name: "Sabbia", hex: "#D2B48C" },
  { name: "Verde Aneto", hex: "#2F5233" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_DORIC_COTTON = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#18181B" },
  { name: "Ferro", hex: "#708090" }
];

const SWATCHES_FLOWLINE = [
  { name: "Blu Cosmo", hex: "#1C3B57" },
  { name: "Sabbia", hex: "#D2B48C" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Latte", hex: "#EDE8DB" }
];

const SWATCHES_POCKET_TSHIRT = [
  { name: "Blu Capri", hex: "#00A6D6" },
  { name: "Blu Navy", hex: "#1D2A44" }
];

const SWATCHES_ARCHIVE_COTTON = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Lava", hex: "#E2583E" },
  { name: "Black", hex: "#18181B" }
];

const SWATCHES_GEMINI = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Eclipse Blue", hex: "#1E293B" }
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

const RAW_TSHIRT_METADATA = [
  {
    id: "prod-t-1",
    name: "Australian Mirage Soccer T-shirt (Black)",
    slug: "mirage-soccer-t-shirt",
    subBrand: "ARCHIVE",
    retail: 79.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0015-MIRA01-003-2_a9479519-8b55-4c71-b196-9147ed4da39e.jpg?v=1770823323&width=800",
      "https://australian-brand.com/cdn/shop/files/ARUTS0015-MIRA01-003-5_630688d6-c9ba-4d3d-89e1-d693ee74aa60.jpg?v=1770823323&width=800"
    ],
    swatches: [{ name: "Black", hex: "#18181B" }]
  },
  {
    id: "prod-t-2",
    name: "Australian Classic Pro T-shirt",
    slug: "classic-pro-t-shirt-1",
    subBrand: "TENNIS",
    retail: 49.90,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUTS0090-002A-1_14f010f6-21e4-48a0-bf0d-7ac830a21bad.jpg?v=1772461737&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUTS0090-002A-5_70f62156-cb2c-4138-8220-0037c3f331e0.jpg?v=1772461736&width=4000"
    ],
    swatches: SWATCHES_CLASSIC_PRO
  },
  {
    id: "prod-t-3",
    name: "Australian Goran Pink Printed T-shirt",
    slug: "goran-pink-printed-t-shirt",
    subBrand: "ARCHIVE",
    retail: 69.00,
    colorName: "Bright Red",
    colorHex: "#FF003F",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0012-GORA01-2.jpg?v=1773915726&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUTS0012-GORA01-5.jpg?v=1770644024&width=4000"
    ],
    swatches: [{ name: "Bright Red", hex: "#FF003F" }]
  },
  {
    id: "prod-t-4",
    name: "Australian Tape Pocket T-shirt (Black)",
    slug: "tape-pocket-t-shirt-1",
    subBrand: "ARCHIVE",
    retail: 59.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0014-LUX01-003-1_16337d5d-1d35-4da7-9e9e-63f5b467b58f.jpg?v=1770816757&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUTS0014-LUX01-003-5_d7d24840-623c-47ff-81b8-c3815ae2238a.jpg?v=1770816757&width=4000"
    ],
    swatches: SWATCHES_TAPE_POCKET
  },
  {
    id: "prod-t-5",
    name: "Australian Absinth T-shirt (White)",
    slug: "absinth-t-shirt",
    subBrand: "TENNIS",
    retail: 54.90,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUTS0089-002-2_8dfcd893-7ba6-4a3b-9808-e27f2b5cc184.jpg?v=1768210181&width=1800",
      "https://australian-brand.com/cdn/shop/files/TEUTS0089-002-5_aab84d30-e466-4302-aede-42a1369ddcde.jpg?v=1767966760&width=1800"
    ],
    swatches: SWATCHES_ABSINTH
  },
  {
    id: "prod-t-6",
    name: "Australian Blue Tape T-shirt (White)",
    slug: "blue-tape-t-shirt",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0080-002-1_8318a9c6-6871-4bfc-8a3e-4bfc76909f71.jpg?v=1774873898&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0080-002-5_1b276694-9648-4faa-898b-edf7ab0e595d.jpg?v=1774873898&width=4000"
    ],
    swatches: SWATCHES_BLUE_TAPE
  },
  {
    id: "prod-t-7",
    name: "Australian Pocket T-shirt (Blu Navy)",
    slug: "pocket-t-shirt-3",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "Blu Navy",
    colorHex: "#1D2A44",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0074-200-1_0e330457-fec6-480e-9326-7fe8bcfa6d86.jpg?v=1776941424&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0074-200-6_1205acb6-e398-4ce4-9001-d571dc8d8aa9.jpg?v=1776941423&width=4000"
    ],
    swatches: SWATCHES_POCKET_TSHIRT
  },
  {
    id: "prod-t-8",
    name: "Australian League Cotton T-shirt",
    slug: "league-cotton-t-shirt-6",
    subBrand: "TENNIS",
    retail: 39.00,
    colorName: "Azzurro Pastello",
    colorHex: "#A1CAF1",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUTS0084-002-2_0cd12558-5252-40a3-bf06-28f8bf0323f4.jpg?v=1773062577&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUTS0084-002-5.jpg?v=1768902122&width=4000"
    ],
    swatches: [{ name: "Azzurro Pastello", hex: "#A1CAF1" }]
  },
  {
    id: "prod-t-9",
    name: "Australian Blue Tape T-shirt (Blu Capri)",
    slug: "blue-tape-t-shirt-2",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "Blu Capri",
    colorHex: "#00A6D6",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0080-626-1_ad0907e3-4833-4588-8fc5-e18195bd7811.jpg?v=1778246141&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0080-626-5_cd49fda6-699b-4b6c-8fcb-91e602b9c021.jpg?v=1778246141&width=4000"
    ],
    swatches: SWATCHES_BLUE_TAPE
  },
  {
    id: "prod-t-10",
    name: "Australian Blue Tape T-shirt (Blu Navy)",
    slug: "blue-tape-t-shirt-1",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "Blu Navy",
    colorHex: "#1D2A44",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0080-200-2_0061c3b5-0694-4679-b88c-7f94b5ec1f6e.jpg?v=1774949623&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0080-200-5_1e778cc5-847c-472f-a035-1896d80abbb6.jpg?v=1774949623&width=4000"
    ],
    swatches: SWATCHES_BLUE_TAPE
  },
  {
    id: "prod-t-11",
    name: "Australian Poison T-shirt (Blu Cosmo)",
    slug: "poison-t-shirt-6",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "Blu Cosmo",
    colorHex: "#1C3B57",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-842-1_54cd7415-9544-4369-bf49-0722b074c47a.jpg?v=1776941522&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-842-6_5d0c260b-0ce7-4d77-9cef-c6e64f18afb9.jpg?v=1776941521&width=4000"
    ],
    swatches: SWATCHES_POISON
  },
  {
    id: "prod-t-12",
    name: "Australian Poison T-shirt (Light Purple)",
    slug: "poison-t-shirt-5",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "Light Purple",
    colorHex: "#D6CADD",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-552-2_1140c79d-90cc-4338-9a7e-82e654309109.jpg?v=1773064872&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-552-6_acf60a4a-34c9-43df-8b13-8d391c7d7391.jpg?v=1772199567&width=4000"
    ],
    swatches: SWATCHES_POISON
  },
  {
    id: "prod-t-13",
    name: "Australian Poison T-shirt (White Latte)",
    slug: "poison-t-shirt-4",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "White Latte",
    colorHex: "#ECECE6",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-3001-1_cd56f9a0-054f-45fd-8048-c832b5853b57.jpg?v=1776941507&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-3001-6_c4426c3c-c9dd-4355-affb-bd9e166b301f.jpg?v=1776941507&width=4000"
    ],
    swatches: SWATCHES_POISON
  },
  {
    id: "prod-t-14",
    name: "Australian Poison T-shirt (Sabbia)",
    slug: "poison-t-shirt-3",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "Sabbia",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-240-1_a9edf4e0-297b-4084-b1fb-3a026724f7ec.jpg?v=1778246117&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-240-6_1c8faa3d-8f9d-42df-aba3-271696c5e38d.jpg?v=1778246117&width=4000"
    ],
    swatches: SWATCHES_POISON
  },
  {
    id: "prod-t-15",
    name: "Australian Poison T-shirt (Eclipse Blue)",
    slug: "poison-t-shirt-2",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-194-1_21ba04af-9c77-4c76-a576-98252a687b95.jpg?v=1778246104&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-194-5_9c8dba13-5da7-4086-9fa7-8511fef80a92.jpg?v=1778246103&width=4000"
    ],
    swatches: SWATCHES_POISON
  },
  {
    id: "prod-t-16",
    name: "Australian Poison T-shirt (Verde Aneto)",
    slug: "poison-t-shirt-1",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "Verde Aneto",
    colorHex: "#2F5233",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-104-1_f8b2bef7-63f1-4f79-9402-55d7a4933675.jpg?v=1776941494&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-104-6_7d14dba0-8295-45ef-8749-e17121e778d3.jpg?v=1776941494&width=4000"
    ],
    swatches: SWATCHES_POISON
  },
  {
    id: "prod-t-17",
    name: "Australian Poison T-shirt (Black Classic)",
    slug: "poison-t-shirt",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "Black Classic",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-003-1_807b16df-f524-461b-94db-7b7e2c9bd74a.jpg?v=1776941479&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0079-003-6_33a146b5-180e-42ff-9208-d3471da7b60c.jpg?v=1776941478&width=4000"
    ],
    swatches: SWATCHES_POISON
  },
  {
    id: "prod-t-18",
    name: "Australian Doric Cotton T-shirt (Ferro)",
    slug: "doric-cotton-t-shirt-2",
    subBrand: "SPORTSWEAR",
    retail: 45.00,
    colorName: "Ferro",
    colorHex: "#708090",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0078-006-1_1b82642c-cf0f-4a83-8956-9b2bc6597447.jpg?v=1774873843&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0078-006-5_1dd109cb-0067-4471-b9d4-8213ad3c4ab5.jpg?v=1774873843&width=4000"
    ],
    swatches: SWATCHES_DORIC_COTTON
  },
  {
    id: "prod-t-19",
    name: "Australian Doric Cotton T-shirt (Black)",
    slug: "doric-cotton-t-shirt-1",
    subBrand: "SPORTSWEAR",
    retail: 45.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0078-003-1_2c35a7a0-7a48-4efc-9ce8-02442765497a.jpg?v=1774873831&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0078-003-5_175e0cad-734c-47cc-9e66-002087b52659.jpg?v=1774873830&width=4000"
    ],
    swatches: SWATCHES_DORIC_COTTON
  },
  {
    id: "prod-t-20",
    name: "Australian Doric Cotton T-shirt (White)",
    slug: "doric-cotton-t-shirt",
    subBrand: "SPORTSWEAR",
    retail: 45.00,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0078-002-2_499fd957-8cc8-4cc7-8006-fdeb94e8f688.jpg?v=1772199554&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0078-002-5_5d210630-4c59-47b6-8f9c-aa54fc214d53.jpg?v=1772199553&width=4000"
    ],
    swatches: SWATCHES_DORIC_COTTON
  },
  {
    id: "prod-t-21",
    name: "Australian Flowline T-shirt (Blu Cosmo)",
    slug: "flowline-t-shirt-3",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Blu Cosmo",
    colorHex: "#1C3B57",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0077-842-1_ed3a8d89-82ae-4bde-9b31-cf76e09a461e.jpg?v=1776941464&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0077-842-6_1decff5e-0105-4043-9ffe-e49bdfab66b0.jpg?v=1776941464&width=4000"
    ],
    swatches: SWATCHES_FLOWLINE
  },
  {
    id: "prod-t-22",
    name: "Australian Flowline T-shirt (Latte)",
    slug: "flowline-t-shirt-2",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Latte",
    colorHex: "#EDE8DB",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0077-3001-2_ee24ab5a-30cf-43b5-b8ef-6d24971a9f2e.jpg?v=1773068978&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0077-3001-6_2eaf8e9e-6471-4c75-a27f-365fe207d1ba.jpg?v=1772199542&width=4000"
    ],
    swatches: SWATCHES_FLOWLINE
  },
  {
    id: "prod-t-23",
    name: "Australian Flowline T-shirt (Sabbia)",
    slug: "flowline-t-shirt-1",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Sabbia",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0077-240-1_18ec0ead-dd0f-401f-aa34-b157b82e11a1.jpg?v=1776941451&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0077-240-6_75afd1d6-e58f-4eaa-b0bc-f5718744816a.jpg?v=1776941451&width=4000"
    ],
    swatches: SWATCHES_FLOWLINE
  },
  {
    id: "prod-t-24",
    name: "Australian Flowline T-shirt (Eclipse Blue)",
    slug: "flowline-t-shirt",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0077-194-1_f13c0919-9985-49d7-adaf-1c20f9b5865f.jpg?v=1776941437&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0077-194-6_60ad122a-7047-4af4-8556-1fd9b3a2d339.jpg?v=1776941437&width=4000"
    ],
    swatches: SWATCHES_FLOWLINE
  },
  {
    id: "prod-t-25",
    name: "Australian Pocket T-shirt (Blu Capri)",
    slug: "pocket-t-shirt-4",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "Blu Capri",
    colorHex: "#00A6D6",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0074-626-1_0fa58dd9-5bc6-484f-a568-94e786a608af.jpg?v=1778246093&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0074-626-6_0d51138a-fdce-45a8-a044-500bb265cf47.jpg?v=1778246092&width=4000"
    ],
    swatches: SWATCHES_POCKET_TSHIRT
  },
  {
    id: "prod-t-26",
    name: "Australian Pocket T-shirt (White Classic)",
    slug: "pocket-t-shirt-2",
    subBrand: "SPORTSWEAR",
    retail: 49.50,
    colorName: "White Classic",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUTS0074-002A-2_75069d8c-c211-4264-947d-1207224f4081.jpg?v=1772814157&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUTS0074-002A-6_d8f51712-92de-4727-a854-4b8e01409237.jpg?v=1772199529&width=4000"
    ],
    swatches: SWATCHES_POCKET_TSHIRT
  },
  {
    id: "prod-t-27",
    name: "Australian New Ego Cotton T-shirt",
    slug: "signature-logo-cotton-t-shirt",
    subBrand: "ARCHIVE",
    retail: 69.99,
    colorName: "Smeraldo Gold",
    colorHex: "#E5A93C",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0012-NEWE01-720-1.jpg?v=1777477938&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUTS0012-NEWE01-720-5.jpg?v=1777477942&width=4000"
    ],
    swatches: [{ name: "Orange Gold", hex: "#E5A93C" }]
  },
  {
    id: "prod-t-28",
    name: "Australian Metaliq Soccer T-shirt",
    slug: "metaliq-soccer-t-shirt",
    subBrand: "ARCHIVE",
    retail: 79.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0015-META01-003-1_fbf10038-fc6f-47ef-8dad-ac47ce715aab.jpg?v=1770816781&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUTS0015-META01-003-6_351e05bc-f20e-4f49-885a-b3f10e85370b.jpg?v=1770816781&width=4000"
    ],
    swatches: [{ name: "Black", hex: "#18181B" }]
  },
  {
    id: "prod-t-29",
    name: "Australian Tape Pocket T-shirt (Ferro)",
    slug: "tape-pocket-t-shirt-2",
    subBrand: "ARCHIVE",
    retail: 59.00,
    colorName: "Ferro",
    colorHex: "#708090",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0014-LUX01-006-2_01bcc4a7-7380-40c5-9757-20d0fa548c25.jpg?v=1770822833&width=800",
      "https://australian-brand.com/cdn/shop/files/ARUTS0014-LUX01-006-5_7dfe13b3-5fbc-447e-971d-13db40282807.jpg?v=1770816764&width=800"
    ],
    swatches: SWATCHES_TAPE_POCKET
  },
  {
    id: "prod-t-30",
    name: "Australian Tape Pocket T-shirt (White Classic)",
    slug: "tape-pocket-t-shirt",
    subBrand: "ARCHIVE",
    retail: 59.00,
    colorName: "White Classic",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0014-LUX01-002-1_18220b4d-57ef-41e3-894c-3950bd7af0b0.jpg?v=1774948792&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUTS0014-LUX01-002-5_bc1d645d-e619-41f2-957b-8812ea102ca6.jpg?v=1770816743&width=4000"
    ],
    swatches: SWATCHES_TAPE_POCKET
  },
  {
    id: "prod-t-31",
    name: "Australian Mirage Cotton T-shirt",
    slug: "shardy-cotton-t-shirt",
    subBrand: "ARCHIVE",
    retail: 59.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0011-MIRA01-003-1.jpg?v=1774948735&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUTS0011-MIRA01-003-5.jpg?v=1772194680&width=4000"
    ],
    swatches: SWATCHES_ARCHIVE_COTTON
  },
  {
    id: "prod-t-32",
    name: "Australian Metaliq Cotton T-shirt",
    slug: "metaliq-cotton-t-shirt",
    subBrand: "ARCHIVE",
    retail: 59.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0011-META01-003-1_3243a92f-3aa4-46b6-a271-6e9df63db5e7.jpg?v=1770816714&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUTS0011-META01-003-5_175fc5e0-5ce5-4cee-ab8e-7a97404d89bb.jpg?v=1770816729&width=4000"
    ],
    swatches: SWATCHES_ARCHIVE_COTTON
  },
  {
    id: "prod-t-33",
    name: "Australian Brush Cotton T-shirt",
    slug: "brush-cotton-t-shirt",
    subBrand: "ARCHIVE",
    retail: 59.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0011-BRUS01-003-1_de689cda-93fe-4a3f-ac11-294761a68409.jpg?v=1770816699&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUTS0011-BRUS01-003-5_79143a41-10d4-4fe3-bc3e-20e1c6fdf79c.jpg?v=1770816699&width=4000"
    ],
    swatches: SWATCHES_ARCHIVE_COTTON
  },
  {
    id: "prod-t-34",
    name: "Australian Goran Pink Cotton T-shirt",
    slug: "goran-pink-cotton-t-shirt",
    subBrand: "ARCHIVE",
    retail: 59.00,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0011-GORA01-002A-1_7524c175-e08b-4b45-b813-04f663359c53.jpg?v=1770816686&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUTS0011-GORA01-002A-5_22b1d88e-a1bf-4233-858c-b2a0ac249ad2.jpg?v=1770816685&width=4000"
    ],
    swatches: SWATCHES_ARCHIVE_COTTON
  },
  {
    id: "prod-t-35",
    name: "Australian Shardy T-shirt",
    slug: "shardy-t-shirt",
    subBrand: "ARCHIVE",
    retail: 59.00,
    colorName: "Bright Print",
    colorHex: "#FF4500",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUTS0013-SHAR01-2.jpg?v=1770644053&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUTS0013-SHAR01-5.jpg?v=1770644042&width=4000"
    ],
    swatches: [{ name: "Bright Print", hex: "#FF4500" }]
  },
  {
    id: "prod-t-36",
    name: "Australian Gemini T-shirt (White)",
    slug: "gemini-t-shirt-4",
    subBrand: "PADEL",
    retail: 39.00,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/PAUTS0024-002-2_02b70a4a-51da-482e-8258-c278537ecc47.jpg?v=1772202112&width=1800",
      "https://australian-brand.com/cdn/shop/files/PAUTS0024-002-5_b3668f68-b7a5-44e9-bca6-0d9aea201478.jpg?v=1772202112&width=1800"
    ],
    swatches: SWATCHES_GEMINI
  },
  {
    id: "prod-t-37",
    name: "Australian Re_Lines T-shirt",
    slug: "re_lines-t-shirt",
    subBrand: "PADEL",
    retail: 49.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/PAUTS0025-194-2_d4a790b5-8d74-4198-b7d3-b4435c446405.jpg?v=1772202179&width=1800",
      "https://australian-brand.com/cdn/shop/files/PAUTS0025-194-5_0ef7cd68-a7f8-484f-9a32-6f759a36d10f.jpg?v=1769166245&width=1800"
    ],
    swatches: [{ name: "Eclipse Blue", hex: "#1E293B" }]
  },
  {
    id: "prod-t-38",
    name: "Australian Gemini T-shirt (Eclipse Blue)",
    slug: "gemini-t-shirt-3",
    subBrand: "PADEL",
    retail: 39.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/PAUTS0024-194A-1_af34357e-1404-401a-be7c-042d4cb25f52.jpg?v=1774873428&width=4000",
      "https://australian-brand.com/cdn/shop/files/PAUTS0024-194A-5_01fc3307-a92f-43ea-9dba-b857ee39fd5f.jpg?v=1774873427&width=4000"
    ],
    swatches: SWATCHES_GEMINI
  }
];

export const TSHIRT_PRODUCTS: Product[] = RAW_TSHIRT_METADATA.map((p) => {
  const genericDesc = `Authentic Italian wholesale jersey crewneck from the ${p.subBrand} collection. Highly breathable premium cotton fiber engineered for dynamic matchplay and comfort.`;
  const genericLongDesc = `Designed specifically for professional athletic clubs and fashion-forward sportswear retailers, the ${p.name} combines classic tennis-inspired shapes with modern functional engineering. Cut from long-staple ringspun organic combed cotton and soft high-breathability technical yarns, it maintains structural integrity and holds high-contrast pigments over extreme use. Styled with clean shoulder paneling, flexible flatlock seams, and comfortable ribbing.`;

  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: "t-shirts",
    description: genericDesc,
    longDescription: genericLongDesc,
    moq: 100,
    priceTiers: createPricingTiers(p.retail),
    images: p.images,
    colors: p.swatches,
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: "100% Ringspun Combed Cotton Sport Jersey",
    weightGsm: 180,
    features: [
      `Authentic ${p.subBrand} collection printed logo`,
      "Ribbed collar band with shape memory reinforcement",
      "Soft activewear moisture control treatment",
      "Pre-shrunk fibers to ensure dynamic size retention"
    ],
    isPopular: p.retail >= 55
  };
});
