import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  // ---- Cleanse ----
  {
    name: "Gentle Foaming Cleanser",
    slug: "gentle-foaming-cleanser",
    description:
      "A low-pH daily cleanser that lifts away sunscreen and grime without stripping the skin barrier.",
    category: "cleanse",
    price: 349,
    stock: 40,
    image: "/products/gentle-foaming-cleanser.svg",
    skinType: ["oily", "combination", "all"],
    rating: 4.6,
    numReviews: 312,
    featured: true,
  },
  {
    name: "Micellar Cleansing Water",
    slug: "micellar-cleansing-water",
    description:
      "No-rinse micellar water that removes makeup and SPF in one swipe. Gentle enough for the eye area.",
    category: "cleanse",
    price: 399,
    stock: 45,
    image: "/products/micellar-cleansing-water.svg",
    skinType: ["sensitive", "all"],
    rating: 4.4,
    numReviews: 189,
    featured: false,
  },
  {
    name: "Charcoal Deep Pore Cleanser",
    slug: "charcoal-deep-pore-cleanser",
    description:
      "Activated charcoal and clay draw out excess oil and buildup for a genuinely deep clean.",
    category: "cleanse",
    price: 429,
    stock: 22,
    image: "/products/charcoal-deep-pore-cleanser.svg",
    skinType: ["oily", "combination"],
    rating: 4.3,
    numReviews: 97,
    featured: false,
  },
  {
    name: "Milk Cleansing Balm",
    slug: "milk-cleansing-balm",
    description:
      "A balm-to-milk first cleanse that melts away sunscreen and makeup while feeding the skin barrier.",
    category: "cleanse",
    price: 599,
    stock: 15,
    image: "/products/milk-cleansing-balm.svg",
    skinType: ["dry", "sensitive", "all"],
    rating: 4.7,
    numReviews: 64,
    featured: false,
  },

  // ---- Treat ----
  {
    name: "Salicylic Acid 2% Serum",
    slug: "salicylic-acid-2-serum",
    description:
      "A leave-on BHA exfoliant that clears congested pores and smooths texture. Use every other night.",
    category: "treat",
    price: 549,
    stock: 25,
    image: "/products/salicylic-acid-2-serum.svg",
    skinType: ["oily", "acne-prone"],
    rating: 4.5,
    numReviews: 421,
    featured: true,
  },
  {
    name: "Vitamin C Brightening Serum",
    slug: "vitamin-c-brightening-serum",
    description:
      "10% stabilized vitamin C to fade dark spots and even out tone. Best applied in the morning under SPF.",
    category: "treat",
    price: 699,
    stock: 30,
    image: "/products/vitamin-c-brightening-serum.svg",
    skinType: ["all"],
    rating: 4.6,
    numReviews: 358,
    featured: true,
  },
  {
    name: "Niacinamide 10% Serum",
    slug: "niacinamide-10-serum",
    description: "Controls excess oil and minimizes the look of pores over consistent use.",
    category: "treat",
    price: 449,
    stock: 20,
    image: "/products/niacinamide-10-serum.svg",
    skinType: ["oily", "combination"],
    rating: 4.4,
    numReviews: 276,
    featured: false,
  },
  {
    name: "Retinol 0.3% Night Serum",
    slug: "retinol-03-night-serum",
    description:
      "An entry-level retinol that smooths fine lines and evens texture overnight. Start twice a week.",
    category: "treat",
    price: 799,
    stock: 12,
    image: "/products/retinol-03-night-serum.svg",
    skinType: ["all"],
    rating: 4.5,
    numReviews: 143,
    featured: false,
  },
  {
    name: "Hyaluronic Acid Serum",
    slug: "hyaluronic-acid-serum",
    description:
      "Multi-weight hyaluronic acid that plumps skin with lasting hydration, not just a surface feel.",
    category: "treat",
    price: 499,
    stock: 28,
    image: "/products/hyaluronic-acid-serum.svg",
    skinType: ["dry", "all"],
    rating: 4.7,
    numReviews: 205,
    featured: false,
  },
  {
    name: "AHA 7% Exfoliating Toner",
    slug: "aha-7-exfoliating-toner",
    description:
      "A glycolic-lactic blend that resurfaces dull, flaky skin and helps fade shallow marks.",
    category: "treat",
    price: 599,
    stock: 18,
    image: "/products/aha-7-exfoliating-toner.svg",
    skinType: ["combination", "oily"],
    rating: 4.2,
    numReviews: 88,
    featured: false,
  },

  // ---- Moisturize ----
  {
    name: "Sepicalm Barrier Moisturizer",
    slug: "sepicalm-barrier-moisturizer",
    description:
      "A lightweight, fragrance-free moisturizer that calms redness and locks in hydration.",
    category: "moisturize",
    price: 599,
    stock: 35,
    image: "/products/sepicalm-barrier-moisturizer.svg",
    skinType: ["sensitive", "acne-prone", "all"],
    rating: 4.8,
    numReviews: 267,
    featured: true,
  },
  {
    name: "Ceramide Repair Night Cream",
    slug: "ceramide-repair-night-cream",
    description: "A richer overnight cream that rebuilds the moisture barrier while you sleep.",
    category: "moisturize",
    price: 799,
    stock: 18,
    image: "/products/ceramide-repair-night-cream.svg",
    skinType: ["dry", "sensitive"],
    rating: 4.6,
    numReviews: 152,
    featured: false,
  },
  {
    name: "Oil-Free Gel Moisturizer",
    slug: "oil-free-gel-moisturizer",
    description:
      "A water-based gel that hydrates without adding shine — built for humid climates and oily skin.",
    category: "moisturize",
    price: 449,
    stock: 32,
    image: "/products/oil-free-gel-moisturizer.svg",
    skinType: ["oily", "combination"],
    rating: 4.3,
    numReviews: 134,
    featured: false,
  },
  {
    name: "Squalane Facial Oil",
    slug: "squalane-facial-oil",
    description:
      "A lightweight, non-comedogenic oil that seals in moisture as the last step of a routine.",
    category: "moisturize",
    price: 649,
    stock: 20,
    image: "/products/squalane-facial-oil.svg",
    skinType: ["dry", "all"],
    rating: 4.5,
    numReviews: 91,
    featured: false,
  },

  // ---- Protect ----
  {
    name: "SPF 50 PA++++ Sunscreen",
    slug: "spf-50-sunscreen",
    description: "A non-greasy, no-white-cast daily sunscreen — the single most important step.",
    category: "protect",
    price: 449,
    stock: 50,
    image: "/products/spf-50-sunscreen.svg",
    skinType: ["all"],
    rating: 4.7,
    numReviews: 512,
    featured: true,
  },
  {
    name: "Tinted Mineral Sunscreen SPF 30",
    slug: "tinted-mineral-sunscreen-spf-30",
    description:
      "A zinc-based mineral sunscreen with a soft tint that doubles as light coverage.",
    category: "protect",
    price: 599,
    stock: 24,
    image: "/products/tinted-mineral-sunscreen-spf-30.svg",
    skinType: ["sensitive", "all"],
    rating: 4.4,
    numReviews: 176,
    featured: false,
  },
  {
    name: "Lip Balm SPF 15",
    slug: "lip-balm-spf-15",
    description: "A pocket-sized balm that keeps lips protected and non-chapped through the day.",
    category: "protect",
    price: 199,
    stock: 60,
    image: "/products/lip-balm-spf-15.svg",
    skinType: ["all"],
    rating: 4.5,
    numReviews: 233,
    featured: false,
  },

  // ---- Tools ----
  {
    name: "Silicone Facial Cleansing Brush",
    slug: "silicone-cleansing-brush",
    description: "A soft-bristle silicone tool that improves cleanser reach without irritation.",
    category: "tools",
    price: 299,
    stock: 60,
    image: "/products/silicone-cleansing-brush.svg",
    skinType: ["all"],
    rating: 4.2,
    numReviews: 118,
    featured: false,
  },
  {
    name: "Jade Facial Roller",
    slug: "jade-facial-roller",
    description:
      "A cooling jade roller that helps de-puff and improves how products settle into skin.",
    category: "tools",
    price: 399,
    stock: 26,
    image: "/products/jade-facial-roller.svg",
    skinType: ["all"],
    rating: 4.1,
    numReviews: 76,
    featured: false,
  },
  {
    name: "Konjac Sponge",
    slug: "konjac-sponge",
    description:
      "A naturally fibrous, ultra-gentle sponge for a soft daily cleanse — safe even on sensitive skin.",
    category: "tools",
    price: 249,
    stock: 55,
    image: "/products/konjac-sponge.svg",
    skinType: ["sensitive", "all"],
    rating: 4.3,
    numReviews: 102,
    featured: false,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    await Product.deleteMany({});
    console.log("Existing products cleared.");

    const inserted = await Product.insertMany(products);
    console.log(`Seeded ${inserted.length} products.`);

    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err.message);
    process.exit(1);
  }
};

seedDB();
