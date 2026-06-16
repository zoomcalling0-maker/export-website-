import { Category, Product } from "../types";
import { TRACKSUIT_PRODUCTS } from "./tracksuits";
import { JACKET_PRODUCTS } from "./jackets";
import { PANTS_PRODUCTS } from "./pants";
import { FELPE_PRODUCTS } from "./felpe";
import { TSHIRT_PRODUCTS } from "./tshirts";
import { GIUBBOTTI_PRODUCTS } from "./giubbotti";
import { POLO_PRODUCTS } from "./poloshirts";
import { SHORTS_PRODUCTS } from "./shorts";
import { SHIRTS_PRODUCTS } from "./shirts";

export const CATEGORIES: Category[] = [
  {
    id: "cat-1",
    name: "Tracksuits",
    slug: "tracksuits",
    description: "Iconic matching athletic coordinates offering peak utility, warmth, and retro high-luster style profiles.",
    image: "https://australian-brand.com/cdn/shop/files/SWUTU0154-002-1_5b98cf0c-5b85-49b2-8765-8ccd0a8be112.jpg?v=1774874229&width=1000"
  },
  {
    id: "cat-2",
    name: "Track Jackets",
    slug: "track-jackets",
    description: "Classic high-shine acetate windbreakers and performance zipups with structured sport piping details.",
    image: "https://australian-brand.com/cdn/shop/files/ARUGC0002-BRUS01-913-2_7aeb094d-14d1-42e0-9cc7-fedae3d6f749.jpg?v=1770823995&width=1000"
  },
  {
    id: "cat-3",
    name: "Pants",
    slug: "pants",
    description: "Anatomically engineered trackpants, luxury lounge joggers, and secure-pocket compression training leggings.",
    image: "https://australian-brand.com/cdn/shop/files/ARUPA0015-003E-1_abc0a7d5-cf3d-48b7-9bc8-985d87143a5f.jpg?v=1770816440&width=1000"
  },
  {
    id: "cat-4",
    name: "Sweatshirts & Hoodies",
    slug: "felpe",
    description: "Premium double-knit Italian loopback cotton and high-density technical fleece hoodies and sweatshirts.",
    image: "https://australian-brand.com/cdn/shop/files/SWUFE0067-200-2_b4a1c345-5bf9-448b-a718-70c9b36d4e89.jpg?v=1772201434&width=1000"
  },
  {
    id: "cat-5",
    name: "T-shirts",
    slug: "t-shirts",
    description: "Ultra-ventilated, moisture-disbursing organic cotton and technical fiber jerseys, tees, and performance tanks.",
    image: "https://australian-brand.com/cdn/shop/files/TEUTS0090-002A-1_14f010f6-21e4-48a0-bf0d-7ac830a21bad.jpg?v=1772461737&width=1000"
  },
  {
    id: "cat-6",
    name: "Jackets & Coats",
    slug: "giubbotti",
    description: "Heavyweather-proof technical jackets, warm windbreakers, and insulated padded coats for outdoor athletics.",
    image: "https://australian-brand.com/cdn/shop/files/ARUGB0002-104-3.jpg?v=1769522793&width=1000"
  },
  {
    id: "cat-7",
    name: "Polo shirts",
    slug: "polo-shirts",
    description: "Fine waffle pique combed organic cotton tennis collars accented with timeless athletic twin track stripes.",
    image: "https://australian-brand.com/cdn/shop/files/SWUPO0033-002-2_8ebf7e6f-8699-4b58-9403-e4c0e5239051.jpg?v=1772201644&width=1000"
  },
  {
    id: "cat-8",
    name: "Shirts",
    slug: "shirts",
    description: "Anatomical performance stretch woven shirts, lifestyle active button-downs, and tailored paddock shirts.",
    image: "https://australian-brand.com/cdn/shop/files/SWUCM0005-020-1_a93d6b9d-7b66-45f6-9e56-554af0327835.jpg?v=1776941102&width=1000"
  },
  {
    id: "cat-9",
    name: "Shorts",
    slug: "shorts",
    description: "Lined and unlined lightweight running shorts, training hybrids, and heavy cotton tennis shorts.",
    image: "https://australian-brand.com/cdn/shop/files/TEUSH0036-002A-2_cbf35f51-3b14-4f6f-9393-655ad99fd76b.jpg?v=1768293374&width=1000"
  }
];

function transformToSialkotWholesale(p: Product): Product {
  const cat = (p.category || "").toLowerCase();
  const name = (p.name || "").toLowerCase();
  const gsm = p.weightGsm || 150;

  let factoryCost = 3.00; // baseline USD Sialkot factory production cost

  if (cat === "t-shirts" || cat === "t-shirt" || cat === "tshirts" || cat === "t_shirts") {
    if (name.includes("tank") || name.includes("vest")) {
      factoryCost = 2.20; // tank tops
    } else if (gsm >= 220) {
      factoryCost = 3.40; // heavyweight luxury tee
    } else {
      factoryCost = 2.70; // premium combed cotton jersey
    }
  } else if (cat === "polo-shirts" || cat === "polo" || cat === "poloshirts") {
    factoryCost = gsm >= 220 ? 4.10 : 3.50; // pique cotton polo
  } else if (cat === "shirts") {
    factoryCost = name.includes("dress") ? 5.60 : 4.90; // woven shirts
  } else if (cat === "felpe" || cat === "sweatshirts" || cat === "hoodies") {
    if (gsm >= 350) {
      factoryCost = 8.80; // heavy fleece hoodie
    } else {
      factoryCost = 7.50; // cotton crewneck jumper
    }
  } else if (cat === "pants") {
    if (name.includes("legging") || name.includes("compression")) {
      factoryCost = 5.20; // dynamic spandex compression / leggings
    } else if (name.includes("acetate") || name.includes("trackpant")) {
      factoryCost = 6.45; // original Italian acetate trackpants
    } else {
      factoryCost = 5.60; // loopback joggers
    }
  } else if (cat === "shorts") {
    factoryCost = name.includes("hybrid") || name.includes("liner") ? 3.80 : 3.00; // performance shorts
  } else if (cat === "giubbotti" || cat === "jackets" || cat === "track-jackets" || cat === "track_jackets") {
    if (name.includes("wind") || name.includes("ripstop")) {
      factoryCost = 9.50; // lightweight ripstop windbreakers
    } else if (name.includes("acetate") || name.includes("track") || cat === "track-jackets") {
      factoryCost = 10.90; // original acetate sports track jacket
    } else if (name.includes("padded") || name.includes("coat") || gsm >= 300) {
      factoryCost = 13.80; // thick weather-insulated puffers / parka coats
    } else {
      factoryCost = 10.20; // multi-use performance outer shells
    }
  } else if (cat === "tracksuits" || cat === "tracksuit") {
    factoryCost = name.includes("acetate") || name.includes("set") ? 16.50 : 14.20; // Complete matching jacket + pants sets
  }

  // Merchant Wholesale profit margins based on Sialkot local manufacture cost:
  // Tier 1: 20-49 Pcs -> Scaled 2.2x factoryCost (Highest Margin tier)
  // Tier 2: 50-99 Pcs -> Scaled 1.9x factoryCost
  // Tier 3: 100-249 Pcs -> Scaled 1.65x factoryCost
  // Tier 4: 250+ Pcs -> Scaled 1.40x factoryCost (Competitive high volume export)

  const p1 = Math.round((factoryCost * 2.20) * 10) / 10 + 0.90;
  const p2 = Math.round((factoryCost * 1.90) * 10) / 10 + 0.90;
  const p3 = Math.round((factoryCost * 1.65) * 10) / 10 + 0.90;
  const p4 = Math.round((factoryCost * 1.40) * 10) / 10 + 0.90;

  return {
    ...p,
    moq: 20,
    priceTiers: [
      { minQty: 20, maxQty: 49, pricePerUnit: p1 },
      { minQty: 50, maxQty: 99, pricePerUnit: p2 },
      { minQty: 100, maxQty: 249, pricePerUnit: p3 },
      { minQty: 250, maxQty: "unlimited", pricePerUnit: p4 }
    ]
  };
}

const RAW_PRODUCTS: Product[] = [
  ...TRACKSUIT_PRODUCTS,
  ...JACKET_PRODUCTS,
  ...PANTS_PRODUCTS,
  ...FELPE_PRODUCTS,
  ...TSHIRT_PRODUCTS,
  ...GIUBBOTTI_PRODUCTS,
  ...POLO_PRODUCTS,
  ...SHORTS_PRODUCTS,
  ...SHIRTS_PRODUCTS
];

export const PRODUCTS: Product[] = RAW_PRODUCTS.map(transformToSialkotWholesale);
