// One entry per restaurant. The URL (slug) and the home-page card come from here.
// - `load` points to the menu data file (lazy-loaded, so the home page stays light).
// - Entries without `load` show as "Coming soon" on the home page.
// WARNING: once a QR code is printed, never change that restaurant's slug.
export const restaurants = [
  {
    slug: "/saffron-stone",
    name: "Saffron & Stone",
    type: "Sample restaurant menu",
    initials: "S&S",
    description: "A sample of how a restaurant menu can look on a phone.",
    load: () => import("./saffron-stone.js"),
  },
  {
    slug: "/sheikh-al-mandi",
    name: "Sheikh Al Mandi",
    type: "Restaurant menu",
    initials: "SM",
    description: "A dedicated online menu page for Sheikh Al Mandi.",
    load: () => import("./sheikh-al-mandi.js"),
  },
  {
    slug: "/jirgah-menu",
    name: "Jirgah",
    type: "Restaurant menu",
    initials: "J",
    description: "A dedicated online menu page for Jirgah.",
    load: () => import("./jirgah.js"),
  },
  {
    slug: "/a1-menu",
    name: "A1 Restaurant",
    type: "Restaurant menu",
    initials: "A1",
    description: "A dedicated online menu page for A1 Restaurant.",
    comingSoon: true,
  },
  {
    slug: "/noorani-menu",
    name: "Noorani Restaurant & Pakwan Center",
    type: "Restaurant menu",
    initials: "NP",
    description: "A dedicated online menu page for Noorani Restaurant & Pakwan Center.",
    load: () => import("./noorani.js"),
  },
];
