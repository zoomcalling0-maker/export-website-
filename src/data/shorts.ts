import { Product } from "../types";

// Reusable Color Swatches for shorts collection
const SWATCHES_MATCH_SHORT = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Cosmos Blue", hex: "#1C3B57" },
  { name: "Navy Blue", hex: "#1D2A44" },
  { name: "Titanium Grey", hex: "#708090" },
  { name: "Black", hex: "#18181B" }
];

const SWATCHES_SHARDY_PRINTED_SHORT = [
  { name: "Periwinkle", hex: "#CCCCFF" }
];

const SWATCHES_GORAN_SHORT = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#18181B" }
];

const SWATCHES_MIRAGE_SHORT = [
  { name: "Black", hex: "#18181B" }
];

const SWATCHES_SHARDY_SHORT = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#18181B" }
];

const SWATCHES_BLUE_TAPE_SHORT = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_STROKE_SHORT = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Titanium Grey", hex: "#708090" },
  { name: "Liberty Blue", hex: "#4169E1" }
];

const SWATCHES_ABSINTH_SHORT = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_ABSINTH_PRINTED_SHORT = [
  { name: "Bright Orange", hex: "#FF6F00" }
];

const SWATCHES_ACE_SHORT = [
  { name: "Bright Orange", hex: "#FF6F00" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Capri Blue", hex: "#00A6D6" },
  { name: "Cosmos Blue", hex: "#1C3B57" },
  { name: "Pastel Blue", hex: "#A1CAF1" },
  { name: "Titanium Grey", hex: "#708090" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Liberty Blue", hex: "#4169E1" }
];

const SWATCHES_SIGNATURE_LOGO_SHORT = [
  { name: "Capri Blue", hex: "#00A6D6" },
  { name: "Navy Blue", hex: "#1D2A44" },
  { name: "Sand", hex: "#C2B280" },
  { name: "Dior Green", hex: "#355E50" },
  { name: "Cinnamon", hex: "#D2691E" }
];

const SWATCHES_POISON_SHORT = [
  { name: "Black", hex: "#18181B" },
  { name: "Thymo", hex: "#4E5D4C" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Chestnut", hex: "#8B4513" }
];

const SWATCHES_STONE_SHORT = [
  { name: "Melange Jeans", hex: "#627E9F" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_CITY_SLAM_SHORT = [
  { name: "Black", hex: "#18181B" },
  { name: "Dior Green", hex: "#355E50" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Mole", hex: "#8B8680" }
];

const SWATCHES_DORIC_LIGHT_SHORT = [
  { name: "Green Dill", hex: "#63775C" },
  { name: "Khaki", hex: "#C2B280" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Cocoa", hex: "#5C4033" }
];

const SWATCHES_SLATE_SHORT = [
  { name: "Black", hex: "#18181B" },
  { name: "Sand", hex: "#C2B280" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_DORIC_COMFORT_SHORT = [
  { name: "Black", hex: "#18181B" },
  { name: "Sand", hex: "#C2B280" },
  { name: "Thymo", hex: "#4E5D4C" },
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

const RAW_SHORTS_METADATA = [
  {
    id: "prod-short-1",
    name: "Australian Match Short (White)",
    slug: "match-short",
    subBrand: "TENNIS",
    retail: 49.90,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUSH0036-002A-2_cbf35f51-3b14-4f6f-9393-655ad99fd76b.jpg?v=1768293374&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUSH0036-002A-6_73dda66e-c51b-4e0c-9ed9-2db42d32da80.jpg?v=1768293374&width=1800"
    ],
    swatches: SWATCHES_MATCH_SHORT
  },
  {
    id: "prod-short-2",
    name: "Australian Ace Shardy Printed Short (Periwinkle)",
    slug: "shardy-printed-short",
    subBrand: "ARCHIVE",
    retail: 79.00,
    colorName: "Periwinkle",
    colorHex: "#CCCCFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUSH0014-SHAR01-302-2_52a45e2b-6442-490f-9af2-008e64267de9.jpg?v=1770893879&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUSH0014-SHAR01-302-5_1d3cf899-de93-4a5f-96a6-211440425993.jpg?v=1770893879&width=4000"
    ],
    swatches: SWATCHES_SHARDY_PRINTED_SHORT
  },
  {
    id: "prod-short-3",
    name: "Australian Goran Short (White)",
    slug: "goran-short",
    subBrand: "ARCHIVE",
    retail: 85.00,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUSH0009-002A-1_90dc4940-503b-4d93-871f-da7a9fbd71f4.jpg?v=1775833877&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUSH0009-002A-5_72bebfd4-2859-4672-b352-0a40cd20ff2e.jpg?v=1775833877&width=4000"
    ],
    swatches: SWATCHES_GORAN_SHORT
  },
  {
    id: "prod-short-4",
    name: "Australian Mirage Short (Black)",
    slug: "mirage-short",
    subBrand: "ARCHIVE",
    retail: 75.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUSH0011-003-2_3d8fc736-cadc-4736-8fd4-f79a64b2374b.jpg?v=1770894023&width=800",
      "https://australian-brand.com/cdn/shop/files/ARUSH0011-003-5_d22417cc-1916-4855-968d-dc56171fc134.jpg?v=1770894023&width=800"
    ],
    swatches: SWATCHES_MIRAGE_SHORT
  },
  {
    id: "prod-short-5",
    name: "Australian Shardy Short (White)",
    slug: "shardy-short",
    subBrand: "ARCHIVE",
    retail: 75.00,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUSH0013-SHAR01-003-5_7c80ffa0-8abd-4282-86e6-6d826f6757ef.jpg?v=1774948820&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUSH0013-SHAR01-003-6_c02473d7-176c-4b0e-8cc6-dd3e9aac2fd4.jpg?v=1774948820&width=4000"
    ],
    swatches: SWATCHES_SHARDY_SHORT
  },
  {
    id: "prod-short-6",
    name: "Australian Blue Tape Short (White)",
    slug: "blue-tape-short",
    subBrand: "SPORTSWEAR",
    retail: 69.90,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0049-002-1_0b9754be-0d22-461b-9800-5d90f2fa4f1c.jpg?v=1778245811&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0049-002-6_730249f7-027b-4529-b08a-8d84ff094887.jpg?v=1778245811&width=4000"
    ],
    swatches: SWATCHES_BLUE_TAPE_SHORT
  },
  {
    id: "prod-short-7",
    name: "Australian Short Stroke (Liberty Blue)",
    slug: "stroke-short-2",
    subBrand: "TENNIS",
    retail: 59.90,
    colorName: "Liberty Blue",
    colorHex: "#4169E1",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUSH0059-193-1_7797bf68-4657-41de-8011-e0d9809d5b2d.jpg?v=1772461711&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUSH0059-193-6_99d11bed-da75-4c34-ae25-f260f7b68a80.jpg?v=1772461711&width=4000"
    ],
    swatches: SWATCHES_STROKE_SHORT
  },
  {
    id: "prod-short-8",
    name: "Australian Absinth Short (Eclipse Blue)",
    slug: "absinth-short-1",
    subBrand: "TENNIS",
    retail: 59.90,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUSH0057-194-2_0b44956d-b07c-4745-b36d-f4388cef1f6d.jpg?v=1768210017&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUSH0057-194-6_2349d32a-62af-4d54-a29f-3e7c8c1a7b34.jpg?v=1767966750&width=1800"
    ],
    swatches: SWATCHES_ABSINTH_SHORT
  },
  {
    id: "prod-short-9",
    name: "Australian Absinth Printed Short (Bright Orange)",
    slug: "absinth-printed-short",
    subBrand: "TENNIS",
    retail: 59.90,
    colorName: "Bright Orange",
    colorHex: "#FF6F00",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUSH0055-155-2_4fd0455e-768d-49ff-9fa3-7b276efc8c57.jpg?v=1768209939&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUSH0055-155-6_ad3414a0-964c-49a3-807e-3fa4de4cb8a9.jpg?v=1767966630&width=1800"
    ],
    swatches: SWATCHES_ABSINTH_PRINTED_SHORT
  },
  {
    id: "prod-short-10",
    name: "Australian Ace Short (White)",
    slug: "short-ace-australian-tennis",
    subBrand: "TENNIS",
    retail: 47.00,
    colorName: "White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUSH0005-002-2_f7cd951d-80d8-4b93-b188-c82ce7d85a2b.jpg?v=1753872475&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUSH0005-002-5_f8c0e781-c910-4f00-b1c2-7b90ab0dc5d5.jpg?v=1753872475&width=4000"
    ],
    swatches: SWATCHES_ACE_SHORT
  },
  {
    id: "prod-short-11",
    name: "Australian Match Short (Cosmos Blue)",
    slug: "match-short-8",
    subBrand: "TENNIS",
    retail: 49.90,
    colorName: "Cosmos Blue",
    colorHex: "#1C3B57",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUSH0036-193-1_4b363342-62b5-4b9e-ace7-094966b0073a.jpg?v=1770645647&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUSH0036-193-6_6783da1d-9bc6-4561-b166-f31a540ef010.jpg?v=1770645647&width=4000"
    ],
    swatches: SWATCHES_MATCH_SHORT
  },
  {
    id: "prod-short-12",
    name: "Australian Ace Short (Eclipse Blue)",
    slug: "ace-short-3",
    subBrand: "TENNIS",
    retail: 47.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUSH0005-194-1_e6182450-12ee-4ac1-8939-f17eff88f907.jpg?v=1772461895&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUSH0005-194-5_d4a7f9d7-3908-4ec7-9033-59e8a2b342cf.jpg?v=1772461895&width=4000"
    ],
    swatches: SWATCHES_ACE_SHORT
  },
  {
    id: "prod-short-13",
    name: "Australian Ace Short (Bright Orange)",
    slug: "serve-short-australian-tennis-1",
    subBrand: "TENNIS",
    retail: 47.00,
    colorName: "Bright Orange",
    colorHex: "#FF6F00",
    images: [
      "https://australian-brand.com/cdn/shop/files/TEUSH0005-155-1.jpg?v=1771250519&width=4000",
      "https://australian-brand.com/cdn/shop/files/TEUSH0005-155-5_a2ce278b-bf66-4919-9d44-f90d5f19ba40.jpg?v=1771250519&width=4000"
    ],
    swatches: SWATCHES_ACE_SHORT
  },
  {
    id: "prod-short-14",
    name: "Australian Blue Tape Short (Eclipse Blue)",
    slug: "blue-tape-short-1",
    subBrand: "SPORTSWEAR",
    retail: 69.90,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0049-194-1_9557c502-f8ca-4797-aa43-61ab63b83ec4.jpg?v=1778245825&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0049-194-6_480db411-8723-4aeb-ae13-851002ff7653.jpg?v=1778245825&width=4000"
    ],
    swatches: SWATCHES_BLUE_TAPE_SHORT
  },
  {
    id: "prod-short-15",
    name: "Australian Signature Logo Short (Cinnamon)",
    slug: "signature-logo-short-4",
    subBrand: "SPORTSWEAR",
    retail: 64.00,
    colorName: "Cinnamon",
    colorHex: "#D2691E",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0047-760-1_83868944-68fd-4012-9b35-41d4773ed177.jpg?v=1778246079&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0047-760-6_974d10fe-ba06-49b0-bc9d-44cd22644ed0.jpg?v=1778246078&width=4000"
    ],
    swatches: SWATCHES_SIGNATURE_LOGO_SHORT
  },
  {
    id: "prod-short-16",
    name: "Australian Signature Logo Short (Capri Blue)",
    slug: "signature-logo-short-3",
    subBrand: "SPORTSWEAR",
    retail: 64.00,
    colorName: "Capri Blue",
    colorHex: "#00A6D6",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0047-626-1_0b0e887d-7182-4a22-8d79-9efe8d2ec73c.jpg?v=1776941408&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0047-626-6_e92797b9-a221-4e49-ae21-befcabe7056e.jpg?v=1776941409&width=4000"
    ],
    swatches: SWATCHES_SIGNATURE_LOGO_SHORT
  },
  {
    id: "prod-short-17",
    name: "Australian Signature Logo Short (Dior Green)",
    slug: "signature-logo-short-2",
    subBrand: "SPORTSWEAR",
    retail: 64.00,
    colorName: "Dior Green",
    colorHex: "#355E50",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0047-560-1_ab1054ef-10a9-41b0-929e-d97bec846305.jpg?v=1778246065&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0047-560-6_e6e4eade-f8ee-441d-8b69-287684eeff35.jpg?v=1778246064&width=4000"
    ],
    swatches: SWATCHES_SIGNATURE_LOGO_SHORT
  },
  {
    id: "prod-short-18",
    name: "Australian Signature Logo Short (Sand)",
    slug: "signature-logo-short-1",
    subBrand: "SPORTSWEAR",
    retail: 64.00,
    colorName: "Sand",
    colorHex: "#C2B280",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0047-240-1_b8edbf29-1b06-4c0b-a36b-bad0761cefa6.jpg?v=1778246050&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0047-240-6_b44351eb-83be-437a-a4a1-59ddde2c056e.jpg?v=1778246050&width=4000"
    ],
    swatches: SWATCHES_SIGNATURE_LOGO_SHORT
  },
  {
    id: "prod-short-19",
    name: "Australian Signature Logo Short (Navy Blue)",
    slug: "signature-logo-short",
    subBrand: "SPORTSWEAR",
    retail: 64.00,
    colorName: "Navy Blue",
    colorHex: "#1D2A44",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0047-200-2_a1a26bf5-bf9a-40bb-babb-1f3ea230e5fa.jpg?v=1772199516&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0047-200-6_e7d3b793-78d9-4dd9-8d50-79a80c60f6fc.jpg?v=1772199515&width=4000"
    ],
    swatches: SWATCHES_SIGNATURE_LOGO_SHORT
  },
  {
    id: "prod-short-20",
    name: "Australian Poison Short (Thymo)",
    slug: "poison-short-3",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Thymo",
    colorHex: "#4E5D4C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0046-417-2_7812f71c-9da3-42e7-998c-203f1453418c.jpg?v=1775833933&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0046-417-5_e6fbb032-05f5-4d20-8e78-15206d1810c0.jpg?v=1775833933&width=4000"
    ],
    swatches: SWATCHES_POISON_SHORT
  },
  {
    id: "prod-short-21",
    name: "Australian Poison Short (Eclipse Blue)",
    slug: "poison-short-2",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0046-194-1_bc43ad3c-a7bf-466d-9b24-1cfbc69ec298.jpg?v=1776941395&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0046-194-7_bcd78b7d-5416-477a-acd4-02f203e80b78.jpg?v=1776941394&width=4000"
    ],
    swatches: SWATCHES_POISON_SHORT
  },
  {
    id: "prod-short-22",
    name: "Australian Poison Short (Chestnut)",
    slug: "poison-short-1",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Chestnut",
    colorHex: "#8B4513",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0046-174-1_fff7c92e-d12d-49a3-9674-b1f60df806c1.jpg?v=1776941379&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0046-174-6_1c0c5b65-b815-42b0-93e6-b31dbde0d00a.jpg?v=1776941379&width=4000"
    ],
    swatches: SWATCHES_POISON_SHORT
  },
  {
    id: "prod-short-23",
    name: "Australian Poison Short (Black)",
    slug: "poison-short",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0046-003-1_3a6a7851-9ed9-4b04-b48d-8cb1e9dd2f59.jpg?v=1776941365&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0046-003-7_48c398a3-bd71-478d-a70a-cfeeaed535f2.jpg?v=1776941365&width=4000"
    ],
    swatches: SWATCHES_POISON_SHORT
  },
  {
    id: "prod-short-24",
    name: "Australian Stone Short (Eclipse Blue)",
    slug: "stone-short-1",
    subBrand: "SPORTSWEAR",
    retail: 69.90,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0045-194-1_5bef3e2a-9e94-437d-90db-b5d8ea0ccbc7.jpg?v=1776941351&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0045-194-7_ffd87a59-1fc2-4587-a708-1c359810b7c6.jpg?v=1776941350&width=4000"
    ],
    swatches: SWATCHES_STONE_SHORT
  },
  {
    id: "prod-short-25",
    name: "Australian Stone Short (Melange Jeans)",
    slug: "stone-short",
    subBrand: "SPORTSWEAR",
    retail: 69.90,
    colorName: "Melange Jeans",
    colorHex: "#627E9F",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0045-110-2_719edbab-a686-44a5-a15e-bff819d866af.jpg?v=1773070197&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0045-110-6_1c911af9-7fff-44c2-86be-c0537fbdcee3.jpg?v=1773070197&width=4000"
    ],
    swatches: SWATCHES_STONE_SHORT
  },
  {
    id: "prod-short-26",
    name: "Australian City Slam Short (Dior Green)",
    slug: "city-slam-short-3",
    subBrand: "SPORTSWEAR",
    retail: 84.00,
    colorName: "Dior Green",
    colorHex: "#355E50",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0043-560-1_e3a366bb-c1fa-4154-9001-a425aab1b05b.jpg?v=1778246037&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0043-560-6_1bc938b7-a1d1-4463-a5fa-b0fd4509cd74.jpg?v=1778246037&width=4000"
    ],
    swatches: SWATCHES_CITY_SLAM_SHORT
  },
  {
    id: "prod-short-27",
    name: "Australian City Slam Short (Eclipse Blue)",
    slug: "city-slam-short-2",
    subBrand: "SPORTSWEAR",
    retail: 84.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0043-194-2_b7d32354-baf6-4845-84ec-1b036759304f.jpg?v=1772199291&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0043-194-5_de6c623c-652e-47cc-ac81-d6300d03642c.jpg?v=1773070197&width=4000"
    ],
    swatches: SWATCHES_CITY_SLAM_SHORT
  },
  {
    id: "prod-short-28",
    name: "Australian City Slam Short (Mole)",
    slug: "city-slam-short-1",
    subBrand: "SPORTSWEAR",
    retail: 84.00,
    colorName: "Mole",
    colorHex: "#8B8680",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0043-030-1_0022e223-3f7f-4a49-8405-13f8d6bd77f5.jpg?v=1778246025&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0043-030-6_56dedac1-026d-4a4a-9a6b-45d05651e417.jpg?v=1778246025&width=4000"
    ],
    swatches: SWATCHES_CITY_SLAM_SHORT
  },
  {
    id: "prod-short-29",
    name: "Australian City Slam Short (Black)",
    slug: "city-slam-short",
    subBrand: "SPORTSWEAR",
    retail: 84.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0043-003-1_370977de-7500-4397-875c-e82c5c6fd97d.jpg?v=1778246012&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0043-003-6_249eb15b-538b-4f0f-bb7c-bfca35116687.jpg?v=1778246012&width=4000"
    ],
    swatches: SWATCHES_CITY_SLAM_SHORT
  },
  {
    id: "prod-short-30",
    name: "Australian Doric Light Short (Cocoa)",
    slug: "doric-light-short-3",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Cocoa",
    colorHex: "#5C4033",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0041-510-1_c1f50f25-aa48-4f10-8ab3-57fb0c932735.jpg?v=1776941335&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0041-510-7_e9727ab3-ac0d-4175-b4d1-058e3f460021.jpg?v=1776941335&width=4000"
    ],
    swatches: SWATCHES_DORIC_LIGHT_SHORT
  },
  {
    id: "prod-short-31",
    name: "Australian Doric Light Short (Eclipse Blue)",
    slug: "doric-light-short-2",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0041-194-1_2b2651e7-7d5b-440c-8c23-905ab112c58c.jpg?v=1776941319&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0041-194-7_1e336342-1eea-418d-8766-7d19a0cf8800.jpg?v=1776941319&width=4000"
    ],
    swatches: SWATCHES_DORIC_LIGHT_SHORT
  },
  {
    id: "prod-short-32",
    name: "Australian Doric Light Short (Green Dill)",
    slug: "doric-light-short-1",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Green Dill",
    colorHex: "#63775C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0041-104-1_d6abd828-56aa-45b2-959b-e6b48fd2d363.jpg?v=1776941303&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0041-104-7_a327ab7d-8779-4bca-af59-292590aafbc6.jpg?v=1776941303&width=4000"
    ],
    swatches: SWATCHES_DORIC_LIGHT_SHORT
  },
  {
    id: "prod-short-33",
    name: "Australian Doric Light Short (Khaki)",
    slug: "doric-light-short",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Khaki",
    colorHex: "#C2B280",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0041-020-2_58c689f8-88f2-416c-9617-db2fefe3a3db.jpg?v=1773331295&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0041-020-6_437ef744-636f-45cf-a2f6-5394a73be554.jpg?v=1773331295&width=4000"
    ],
    swatches: SWATCHES_DORIC_LIGHT_SHORT
  },
  {
    id: "prod-short-34",
    name: "Australian Slate Short (Cinnamon Black)",
    slug: "slate-short-3",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Cinnamon Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0040-790-1_f9beb3eb-6f4f-486b-a872-2326414fb8e2.jpg?v=1778245940&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0040-790-6_fc25491e-4eb6-444d-9535-f654b2e21472.jpg?v=1778245940&width=4000"
    ],
    swatches: SWATCHES_SLATE_SHORT
  },
  {
    id: "prod-short-35",
    name: "Australian Slate Short (Sand)",
    slug: "slate-short-2",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Sand",
    colorHex: "#C2B280",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0040-240-1_c6ba74f6-a29d-4e7a-a907-071b8aa84a1e.jpg?v=1778245927&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0040-240-6_39a65d07-4915-4590-bbdb-219dc42cb60e.jpg?v=1778245927&width=4000"
    ],
    swatches: SWATCHES_SLATE_SHORT
  },
  {
    id: "prod-short-36",
    name: "Australian Slate Short (Eclipse Blue)",
    slug: "slate-short-1",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0040-194-2_5e2f9833-c51a-4813-b49b-025af79f4f81.jpg?v=1773417568&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0040-194-5_41339d22-d728-434c-b294-53617a4120f0.jpg?v=1773417568&width=4000"
    ],
    swatches: SWATCHES_SLATE_SHORT
  },
  {
    id: "prod-short-37",
    name: "Australian Slate Short (Classic Black)",
    slug: "slate-short",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Classic Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0040-003-1_9e8c37cb-6be1-4a2f-a413-879ccbb42e87.jpg?v=1778245914&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0040-003-6_fa4b305d-6388-48e8-8b0b-740e9f64c1a4.jpg?v=1778245913&width=4000"
    ],
    swatches: SWATCHES_SLATE_SHORT
  },
  {
    id: "prod-short-38",
    name: "Australian Doric Comfort Short (Thymo)",
    slug: "doric-comfort-short-3",
    subBrand: "SPORTSWEAR",
    retail: 69.90,
    colorName: "Thymo",
    colorHex: "#4E5D4C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUSH0039-417-1_919d374e-184d-4545-9ba4-6d8d0ad785fc.jpg?v=1774873579&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUSH0039-417-8_f9a429ff-e905-43b4-a9a0-590804fd402f.jpg?v=1774873579&width=4000"
    ],
    swatches: SWATCHES_DORIC_COMFORT_SHORT
  }
];

export const SHORTS_PRODUCTS: Product[] = RAW_SHORTS_METADATA.map((p) => {
  const isTennis = p.subBrand === "TENNIS";
  const isArchive = p.subBrand === "ARCHIVE";
  const fabricStr = isTennis ? "100% Breathable High-Density Polyester Tennis Knit" : "100% Premium Technical Cotton-Fleece Stretch Blend";
  
  const desc = `Authentic Italian wholesale athletic shorts from the ${p.subBrand} collection. Completed with premium comfortable elasticated band waistband.`;
  const longDesc = `Engineered to withstand intense motion on and off the court, the ${p.name} combines classic heritage sportswear paneling with supreme sweat-wicking materials. Finished with dual side-slit pockets, high-definition embroidery branding, and secure drawstring cords for adjustable fit. Made in Italy with specialized comfort fabrics.`;

  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: "shorts",
    description: desc,
    longDescription: longDesc,
    moq: 100,
    priceTiers: createPricingTiers(p.retail),
    images: p.images,
    colors: p.swatches,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    fabricBlend: fabricStr,
    weightGsm: isTennis ? 165 : 185,
    features: [
      `Genuine high-luster custom ${p.subBrand} embroidery`,
      "Integrated elasticized waistband pairing adjustable premium drawcords",
      "Deep dual side-slit pockets for athletic ball/phone storage",
      "Ergonomic side split hem to maximize flexible lateral motion"
    ],
    isPopular: p.retail >= 65
  };
});
