import { Product } from "../types";

// Reusable Color Swatches for modular data compaction
const SWATCHES_ACETATO = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Blu Navy", hex: "#1D2A44" },
  { name: "Bordeaux", hex: "#6B1724" },
  { name: "Fiordaliso", hex: "#6495ED" },
  { name: "Fuxia", hex: "#FF007F" }
];

const SWATCHES_GORAN = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#18181B" }
];

const SWATCHES_ESSENTIAL = [
  { name: "Blu Navy", hex: "#1D2A44" },
  { name: "Sabbia", hex: "#D2B48C" },
  { name: "Verde Dior", hex: "#355E50" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Cannella", hex: "#A0522D" }
];

const SWATCHES_EASY_MOVE = [
  { name: "Black", hex: "#18181B" },
  { name: "Verde Dior", hex: "#355E50" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Talpa", hex: "#8B8589" }
];

const SWATCHES_POISON = [
  { name: "Black", hex: "#18181B" },
  { name: "Verde Dior", hex: "#355E50" },
  { name: "Eclipse Blue", hex: "#1E293B" }
];

const SWATCHES_STATEMENT = [
  { name: "Blu Capri", hex: "#00A6D6" },
  { name: "Blu Navy", hex: "#1D2A44" },
  { name: "Sabbia", hex: "#D2B48C" },
  { name: "Verde Dior", hex: "#355E50" },
  { name: "Cannella", hex: "#A0522D" }
];

const SWATCHES_DREAM = [
  { name: "Black", hex: "#18181B" },
  { name: "Sabbia", hex: "#D2B48C" },
  { name: "Thymo", hex: "#556B2F" },
  { name: "Eclipse Blue", hex: "#1E293B" },
  { name: "Castagna", hex: "#5C4033" }
];

const SWATCHES_DORIC = [
  { name: "Thymo", hex: "#556B2F" },
  { name: "Kaki", hex: "#8FBC8F" },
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

const RAW_PANTS_METADATA = [
  {
    id: "prod-pant-1",
    name: "Australian Acetate Track Pants (Bordeaux)",
    slug: "acetate-track-pants-2",
    subBrand: "ACETATO",
    retail: 119.95,
    colorName: "Bordeaux",
    colorHex: "#6B1724",
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-031-1.jpg?v=1778244354&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-031-7.jpg?v=1778245078&width=4000"
    ],
    swatches: SWATCHES_ACETATO
  },
  {
    id: "prod-pant-2",
    name: "Australian Goran Bumper Track Pant (Black)",
    slug: "goran-bumper-track-pant-8",
    subBrand: "ARCHIVE",
    retail: 119.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUPA0015-003E-1_abc0a7d5-cf3d-48b7-9bc8-985d87143a5f.jpg?v=1770816440&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUPA0015-003E-5_a677aa9d-3aa5-4006-8e44-4c72fd99ffa4.jpg?v=1770894386&width=4000"
    ],
    swatches: SWATCHES_GORAN
  },
  {
    id: "prod-pant-3",
    name: "Australian Essential Track Pant (Sabbia)",
    slug: "essential-track-pant-2",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Sabbia",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0108-240-1_8c14c8c1-9d78-478e-a689-7c8375b454a0.jpg?v=1774873746&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0108-240-6_a66d7f56-f71f-4969-8c42-4a8038d34855.jpg?v=1774873746&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL
  },
  {
    id: "prod-pant-4",
    name: "Australian Essential Track Pant (Eclipse Blue)",
    slug: "essential-track-pant-1",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0108-194-1_c12099fa-f5db-4979-a045-14b294311be2.jpg?v=1774873732&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0108-194-6_f2ad764b-9aa1-4237-a68c-a1a14a7a2fa6.jpg?v=1774873732&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL
  },
  {
    id: "prod-pant-5",
    name: "Australian New Ego Track Pant (Black)",
    slug: "signature-logo-track-pant",
    subBrand: "ARCHIVE",
    retail: 109.99,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUPA0026-NEWE01-003-1.jpg?v=1777478017&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUPA0026-NEWE01-003-6.jpg?v=1777478035&width=4000"
    ],
    swatches: [{ name: "Black", hex: "#18181B" }]
  },
  {
    id: "prod-pant-6",
    name: "Australian Brush V Track Pants (Black)",
    slug: "brush-v-track-pants",
    subBrand: "ARCHIVE",
    retail: 109.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/ARUPA0018-BRUS01-003-1_5c9b7fe3-3e48-4307-b1c7-ab3ef7279ac3.jpg?v=1774344286&width=4000",
      "https://australian-brand.com/cdn/shop/files/ARUPA0018-BRUS01-003-5_5cacdf45-994e-4665-aa7a-8f116541e7a3.jpg?v=1770894804&width=4000"
    ],
    swatches: [{ name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#18181B" }]
  },
  {
    id: "prod-pant-7",
    name: "Australian Easy Move Track Pant (Black)",
    slug: "easy-move-track-pant-3",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0106-003-1_6ae6ec87-ec8c-49c9-8fd5-7edeff28f3a6.jpg?v=1772198777&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0106-003-6_fe6d058a-089d-4d86-9c67-a57226bd3079.jpg?v=1772198777&width=4000"
    ],
    swatches: SWATCHES_EASY_MOVE
  },
  {
    id: "prod-pant-8",
    name: "Australian Essential Track Pant (Cannella)",
    slug: "essential-track-pant-4",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Cannella",
    colorHex: "#A0522D",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0108-760-1_862e94c4-aaa5-4c5c-a3dd-3ebfa683d417.jpg?v=1775647099&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0108-760-6_b91e2318-4850-4cc7-9497-bad909fa4b48.jpg?v=1775647099&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL
  },
  {
    id: "prod-pant-9",
    name: "Australian Poison Track Pant (Verde Dior)",
    slug: "poison-track-pant-2",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Verde Dior",
    colorHex: "#355E50",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0114-560-2_e7d034eb-28f2-4368-a3c7-058ff4b03377.jpg?v=1772199630&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0114-560-5_680ce7c2-7e33-4ea4-b2fc-f857d6c4d711.jpg?v=1773046372&width=4000"
    ],
    swatches: SWATCHES_POISON
  },
  {
    id: "prod-pant-10",
    name: "Australian Poison Track Pant (Eclipse Blue)",
    slug: "poison-track-pant-1",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0114-194-1_bca43277-8bcf-41db-b631-52d66386f9bc.jpg?v=1774949782&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0114-194-6_1f790614-1b17-4769-96b7-3c21fce21ad1.jpg?v=1774873886&width=4000"
    ],
    swatches: SWATCHES_POISON
  },
  {
    id: "prod-pant-11",
    name: "Australian Poison Track Pant (Black)",
    slug: "poison-track-pant",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0114-003-1_0173d0fd-07a9-4286-be17-7fa43906b7c8.jpg?v=1774873873&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0114-003-6_22e4c247-ce4b-4e21-b483-dcc34b5c23dc.jpg?v=1774873872&width=4000"
    ],
    swatches: SWATCHES_POISON
  },
  {
    id: "prod-pant-12",
    name: "Australian Statement Logo Track Pant (Cannella)",
    slug: "statement-logo-track-pant-4",
    subBrand: "SPORTSWEAR",
    retail: 69.90,
    colorName: "Cannella",
    colorHex: "#A0522D",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0113-760-1_2ca62515-da27-4fca-83a7-2a72f2780991.jpg?v=1774873818&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0113-760-6_a4f4e2f9-23fb-411c-aa47-4177cff12311.jpg?v=1774873817&width=4000"
    ],
    swatches: SWATCHES_STATEMENT
  },
  {
    id: "prod-pant-13",
    name: "Australian Statement Logo Track Pant (Blu Capri)",
    slug: "statement-logo-track-pant-3",
    subBrand: "SPORTSWEAR",
    retail: 69.90,
    colorName: "Blu Capri",
    colorHex: "#00A6D6",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0113-626-1_33e2ed15-6dc1-4fc7-b11a-db62ac04048e.jpg?v=1774873804&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0113-626-6_0006fed3-5368-44ea-9528-9c5913ab58b8.jpg?v=1774873804&width=4000"
    ],
    swatches: SWATCHES_STATEMENT
  },
  {
    id: "prod-pant-14",
    name: "Australian Statement Logo Track Pant (Verde Dior)",
    slug: "statement-logo-track-pant-2",
    subBrand: "SPORTSWEAR",
    retail: 69.90,
    colorName: "Verde Dior",
    colorHex: "#355E50",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0113-560-1_f6a85f74-5e88-4513-9028-3082dbb24f90.jpg?v=1774873790&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0113-560-6_a2315f1c-0983-4ed7-bf4b-e289c1532f7d.jpg?v=1774873790&width=4000"
    ],
    swatches: SWATCHES_STATEMENT
  },
  {
    id: "prod-pant-15",
    name: "Australian Statement Logo Track Pant (Sabbia)",
    slug: "statement-logo-track-pant-1",
    subBrand: "SPORTSWEAR",
    retail: 69.90,
    colorName: "Sabbia",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0113-240-1_f1cba5d4-7a4b-4e54-aadc-8cc9625c858c.jpg?v=1774873775&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0113-240-6_a63886cc-b6b1-47fa-8eda-a7732f832faf.jpg?v=1774873776&width=4000"
    ],
    swatches: SWATCHES_STATEMENT
  },
  {
    id: "prod-pant-16",
    name: "Australian Statement Logo Track Pant (Blu Navy)",
    slug: "statement-logo-track-pant",
    subBrand: "SPORTSWEAR",
    retail: 69.90,
    colorName: "Blu Navy",
    colorHex: "#1D2A44",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0113-200-2_5a42caf5-77b1-4f47-9233-168bc359b8d3.jpg?v=1773070238&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0113-200-6_c99d5f19-bb23-4da2-8b67-02baf74fa777.jpg?v=1773070238&width=4000"
    ],
    swatches: SWATCHES_STATEMENT
  },
  {
    id: "prod-pant-17",
    name: "Australian Essential Track Pant (Verde Dior)",
    slug: "essential-track-pant-3",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Verde Dior",
    colorHex: "#355E50",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0108-560-2_d11a86e2-2b82-49fa-a32e-b41011acbb65.jpg?v=1773306684&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0108-560-5_108975d1-0b9c-4998-ad76-099b1ce5f517.jpg?v=1773652670&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL
  },
  {
    id: "prod-pant-18",
    name: "Australian Essential Track Pant (Blu Navy)",
    slug: "essential-track-pant",
    subBrand: "SPORTSWEAR",
    retail: 59.50,
    colorName: "Blu Navy",
    colorHex: "#1D2A44",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0108-200-1_5ef44ca8-241f-4c7c-b8a5-9e450f15420c.jpg?v=1774873719&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0108-200-6_c20fa044-fd2a-48cc-8206-d913524f1bad.jpg?v=1774873719&width=4000"
    ],
    swatches: SWATCHES_ESSENTIAL
  },
  {
    id: "prod-pant-19",
    name: "Australian Easy Move Track Pant (Verde Dior)",
    slug: "easy-move-track-pant-2",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Verde Dior",
    colorHex: "#355E50",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0106-560-1_cbee32ea-1541-4a6c-95cd-da7cff3f38d3.jpg?v=1772199453&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0106-560-2_a9b4367c-158a-4195-8afe-61f5e86615d3.jpg?v=1772199453&width=4000"
    ],
    swatches: SWATCHES_EASY_MOVE
  },
  {
    id: "prod-pant-20",
    name: "Australian Easy Move Track Pant (Eclipse Blue)",
    slug: "easy-move-track-pant-1",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0106-194-1_b48e1ebf-263d-4a98-84be-913947bae4fa.jpg?v=1772199445&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0106-194-6_52dbd8e9-f94c-4523-b534-22c343c2477b.jpg?v=1772199445&width=4000"
    ],
    swatches: SWATCHES_EASY_MOVE
  },
  {
    id: "prod-pant-21",
    name: "Australian Easy Move Track Pant (Talpa)",
    slug: "easy-move-track-pant",
    subBrand: "SPORTSWEAR",
    retail: 79.00,
    colorName: "Talpa",
    colorHex: "#8B8589",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0106-030-1_438e2a9b-5e2b-4c10-9ba8-4d584a621dcc.jpg?v=1772199429&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0106-030-6_967ef0c6-7ff5-4f8c-b228-654eec7743aa.jpg?v=1772199428&width=4000"
    ],
    swatches: SWATCHES_EASY_MOVE
  },
  {
    id: "prod-pant-22",
    name: "Australian Dream Track Pant (Thymo)",
    slug: "dream-track-pant-4",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Thymo",
    colorHex: "#556B2F",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0103-417-1_1b93a613-e9e3-430b-bb2d-97e78afa46ad.jpg?v=1778246000&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0103-417-7_9ee62299-aaff-4d56-ba52-73bcbdf75864.jpg?v=1778246000&width=4000"
    ],
    swatches: SWATCHES_DREAM
  },
  {
    id: "prod-pant-23",
    name: "Australian Dream Track Pant (Sabbia)",
    slug: "dream-track-pant-3",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Sabbia",
    colorHex: "#D2B48C",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0103-240-1_e9fe17e2-1b1c-4ec7-8a71-2a33c5080215.jpg?v=1776941286&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0103-240-5_fa6dfe4a-66e2-4c03-a3ec-50f03da5e5c4.jpg?v=1776941287&width=4000"
    ],
    swatches: SWATCHES_DREAM
  },
  {
    id: "prod-pant-24",
    name: "Australian Dream Track Pant (Eclipse Blue)",
    slug: "dream-track-pant-2",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0103-194-1_c0909d8e-7454-4f5f-b2f1-f9fda6fd76ee.jpg?v=1774873624&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0103-194-7_a8193744-5e26-4c17-bd80-7ea944f77e74.jpg?v=1774873625&width=4000"
    ],
    swatches: SWATCHES_DREAM
  },
  {
    id: "prod-pant-25",
    name: "Australian Dream Track Pant (Castagna)",
    slug: "dream-track-pant-1",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Castagna",
    colorHex: "#5C4033",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0103-174-2_97215e03-6811-4ec1-bc4b-854624f02038.jpg?v=1775833605&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0103-174-6_36efd827-dc28-4f61-9e21-e00607d1f58c.jpg?v=1775833605&width=4000"
    ],
    swatches: SWATCHES_DREAM
  },
  {
    id: "prod-pant-26",
    name: "Australian Dream Track Pant (Black)",
    slug: "dream-track-pant",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0103-003-1_58fda233-4e5c-46e3-80ec-7d37b3f14512.jpg?v=1774873610&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0103-003-7_75b81cb5-29e0-4da2-8c1f-8603aa8cbe1a.jpg?v=1774873610&width=4000"
    ],
    swatches: SWATCHES_DREAM
  },
  {
    id: "prod-pant-27",
    name: "Australian Doric Track Pant (Thymo)",
    slug: "doric-track-pant-2",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Thymo",
    colorHex: "#556B2F",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0101-417-1_862af8cc-78f3-4579-9892-f2b5338615f7.jpg?v=1776941272&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0101-417-7_a04ae9db-e73c-4202-b132-0aa04c52f0f8.jpg?v=1776941272&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-pant-28",
    name: "Australian Doric Track Pant (Eclipse Blue)",
    slug: "doric-track-pant-1",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Eclipse Blue",
    colorHex: "#1E293B",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0101-194-1_24758da6-5c77-470a-92a4-c813c273adec.jpg?v=1774873595&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0101-194-7_a28076ce-d6d1-4509-bec2-7ebffad9a8c7.jpg?v=1774873595&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-pant-29",
    name: "Australian Doric Track Pant (Kaki)",
    slug: "doric-track-pant",
    subBrand: "SPORTSWEAR",
    retail: 89.00,
    colorName: "Kaki",
    colorHex: "#8D7E65",
    images: [
      "https://australian-brand.com/cdn/shop/files/SWUPA0101-020-2_9e2a4d9f-1f5b-4f37-ac46-0c73b66b1e09.jpg?v=1772626634&width=4000",
      "https://australian-brand.com/cdn/shop/files/SWUPA0101-020-6_a9e02bea-1fa6-49e1-b0cf-41c45ac5c94f.jpg?v=1772626634&width=4000"
    ],
    swatches: SWATCHES_DORIC
  },
  {
    id: "prod-pant-30",
    name: "Australian Black Tape Track Pants (Black)",
    slug: "black-tape-track-pants",
    subBrand: "ACETATO",
    retail: 159.90,
    colorName: "Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUPA0016-BLACK-003-1_8acc0085-7410-42c2-8d9b-e9c483aba4b8.jpg?v=1774877052&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUPA0016-BLACK-003-6_bc4c95ea-f251-48a6-a5c4-cc66e24c4243.jpg?v=1774877052&width=4000"
    ],
    swatches: [{ name: "Black", hex: "#18181B" }]
  },
  {
    id: "prod-pant-31",
    name: "Australian Acetate Track Pants (Orange Gold)",
    slug: "acetate-track-pants-9",
    subBrand: "ACETATO",
    retail: 119.95,
    colorName: "Orange Gold",
    colorHex: "#E5A93C",
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-720-1.jpg?v=1778244338&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-720-7.jpg?v=1778245100&width=4000"
    ],
    swatches: SWATCHES_ACETATO
  },
  {
    id: "prod-pant-32",
    name: "Australian Acetate Track Pants (Fiordaliso)",
    slug: "acetate-track-pants-8",
    subBrand: "ACETATO",
    retail: 119.95,
    colorName: "Fiordaliso",
    colorHex: "#6495ED",
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-600-1.jpg?v=1778244391&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-600-7.jpg?v=1778245150&width=4000"
    ],
    swatches: SWATCHES_ACETATO
  },
  {
    id: "prod-pant-33",
    name: "Australian Acetate Track Pants (Smeraldo)",
    slug: "acetate-track-pants-7",
    subBrand: "ACETATO",
    retail: 119.95,
    colorName: "Smeraldo",
    colorHex: "#005F56",
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-585-1.jpg?v=1778244353&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-585-7.jpg?v=1778245137&width=4000"
    ],
    swatches: SWATCHES_ACETATO
  },
  {
    id: "prod-pant-34",
    name: "Australian Acetate Track Pants (Azzurro Mirtillo)",
    slug: "acetate-track-pants-6",
    subBrand: "ACETATO",
    retail: 119.95,
    colorName: "Azzurro Mirtillo",
    colorHex: "#4169E1",
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-4906-1.jpg?v=1778244339&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-4906-7.jpg?v=1778245145&width=4000"
    ],
    swatches: SWATCHES_ACETATO
  },
  {
    id: "prod-pant-35",
    name: "Australian Acetate Track Pants (Blu Navy)",
    slug: "acetate-track-pants-4",
    subBrand: "ACETATO",
    retail: 119.95,
    colorName: "Blu Navy",
    colorHex: "#1D2A44",
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-200-1_4e5b52fc-a6f0-4f37-b3c7-7142e44b0242.jpg?v=1774877005&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-200-7_9df7e595-b9a5-4241-9423-32221191b1b6.jpg?v=1774877005&width=4000"
    ],
    swatches: SWATCHES_ACETATO
  },
  {
    id: "prod-pant-36",
    name: "Australian Acetate Track Pants (Antracite)",
    slug: "acetate-track-pants-3",
    subBrand: "ACETATO",
    retail: 119.95,
    colorName: "Antracite",
    colorHex: "#4A4A4A",
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-091-1_c8b0cec6-8e00-4bd0-8121-77ffe484f899.jpg?v=1774948500&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-091-7_0ee90c19-9bc3-45e0-b54a-ed59f1335c67.jpg?v=1774876989&width=4000"
    ],
    swatches: SWATCHES_ACETATO
  },
  {
    id: "prod-pant-37",
    name: "Australian Acetate Track Pants (Classic Black)",
    slug: "acetate-track-pants-1",
    subBrand: "ACETATO",
    retail: 119.95,
    colorName: "Classic Black",
    colorHex: "#18181B",
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-003-1_c86b024a-d21c-4e51-992c-8cffc4b20c92.jpg?v=1774876974&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-003-7_c27587ea-0115-4130-850f-df9a5373e9e5.jpg?v=1774876973&width=4000"
    ],
    swatches: SWATCHES_ACETATO
  },
  {
    id: "prod-pant-38",
    name: "Australian Acetate Track Pants (Classic White)",
    slug: "acetate-track-pants",
    subBrand: "ACETATO",
    retail: 119.95,
    colorName: "Classic White",
    colorHex: "#FFFFFF",
    images: [
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-002-1_d91e0a87-5a36-4dcb-8bbd-f2f353d117b2.jpg?v=1774876958&width=4000",
      "https://australian-brand.com/cdn/shop/files/OLUPA0014-BLACK-002-7_d170370f-3bf1-4db6-96da-f907013282db.jpg?v=1774876956&width=4000"
    ],
    swatches: SWATCHES_ACETATO
  }
];

export const PANTS_PRODUCTS: Product[] = RAW_PANTS_METADATA.map((p) => {
  const genericDesc = `The ultimate wholesale choice from the ${p.subBrand} collection. Highly durable, perfectly styled track trousers engineered in Italy for supreme daily comfort and athletic prestige.`;
  const genericLongDesc = `Designed for elite athletic activities and high-concept streetwear, the ${p.name} represents premium subculture excellence. This classic model provides anatomical paneled shaping, custom-tension elastic ankles, zippered hand pockets, and breathable interior ventilation. Made from high-luster performance triacetate or luxury spun fabrics to retain structural integrity and intense color pigments.`;
  
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: "pants",
    description: genericDesc,
    longDescription: genericLongDesc,
    moq: 100,
    priceTiers: createPricingTiers(p.retail),
    images: p.images,
    colors: p.swatches,
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    fabricBlend: p.subBrand === "ACETATO" 
      ? "66% Triacetate / 34% Polyester Classic Italian Blend" 
      : "50% Premium Cotton / 50% Technical Polyester Sport Weave",
    weightGsm: p.subBrand === "ACETATO" ? 220 : 250,
    features: [
      `Genuine ${p.subBrand} core collection branding logo`,
      "Two zippered slide pockets for secure equipment storage",
      "Elasticated waistband with customized internal drawstring",
      "Precision double-needle structural seam enforcement"
    ],
    isPopular: p.retail >= 100
  };
});
