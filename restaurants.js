// ── Your NYC Restaurants List ──────────────────────────────────────────────
// Add, edit, or remove entries here. Fields:
//   name        (required) — restaurant name
//   cuisine     (required) — e.g. "Italian", "Japanese", "Thai"
//   neighborhood(required) — e.g. "West Village", "Flushing", "Williamsburg"
//   rating      (optional) — number 1–5, shown as ★ stars
//   note        (optional) — short personal note / what to order
//   tags        (optional) — array of labels, e.g. ["brunch", "BYOB", "outdoor"]
//   url         (optional) — link to menu or website
// ──────────────────────────────────────────────────────────────────────────

const RESTAURANTS = [
  {
    name: "Lucali",
    cuisine: "Pizza",
    neighborhood: "Carroll Gardens",
    rating: 5,
    note: "Cash only. Arrive early — they don't take reservations.",
    tags: ["cash only", "dinner only", "iconic"],
  },
  {
    name: "Xi'an Famous Foods",
    cuisine: "Chinese",
    neighborhood: "Flushing",
    rating: 4,
    note: "Spicy cumin lamb face riang is a must.",
    tags: ["quick", "cheap eats"],
  },
  {
    name: "Superiority Burger",
    cuisine: "Vegetarian",
    neighborhood: "East Village",
    rating: 4,
    note: "Best veggie burger in the city. Get the sloppy dave.",
    tags: ["vegetarian", "casual"],
  },
  {
    name: "Katz's Delicatessen",
    cuisine: "Deli",
    neighborhood: "Lower East Side",
    rating: 4,
    note: "The pastrami on rye is legendary. Keep your ticket!",
    tags: ["cash", "iconic", "touristy"],
  },
  {
    name: "Russ & Daughters Cafe",
    cuisine: "Jewish Deli",
    neighborhood: "Lower East Side",
    rating: 5,
    note: "The classic board with all the smoked fish. Expect a wait.",
    tags: ["brunch", "iconic"],
  },
  {
    name: "Ugly Baby",
    cuisine: "Thai",
    neighborhood: "Carroll Gardens",
    rating: 5,
    note: "Genuinely spicy, authentic Thai. Cha Om omelette.",
    tags: ["spicy", "dinner only"],
  },
  {
    name: "Lilia",
    cuisine: "Italian",
    neighborhood: "Williamsburg",
    rating: 5,
    note: "Mafaldini with pink peppercorns. Book weeks in advance.",
    tags: ["reservation needed", "pasta"],
  },
  {
    name: "Roberta's",
    cuisine: "Pizza",
    neighborhood: "Bushwick",
    rating: 4,
    note: "Bee Sting pizza. Long waits on weekends.",
    tags: ["outdoor", "bar", "brooklyn"],
  },
];

// Last updated date (shown in footer)
const LAST_UPDATED = "May 2026";
