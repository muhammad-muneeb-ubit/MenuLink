// // Noorani Restaurant & Pakwan Center
// // No images: the menu falls back to its built-in emoji + colored placeholder.

// // Expands a sized item (Large / Medium / Small) into separate priced entries.
// const sized = (name, [large, medium, small]) =>
//   [
//     ["Large", large],
//     ["Medium", medium],
//     ["Small", small],
//   ]
//     .filter(([, price]) => price != null)
//     .map(([size, price]) => ({ name: `${name} (${size})`, price }));

// export default {
//   name: "Noorani Restaurant & Pakwan Center",
//   tagline: ["Pakwan · Fast Food · Dine-in · Takeaway"],
//   whatsapp: "923001234567", // TODO: replace with real number
//   phoneDisplay: "0300 1234567", // TODO: replace with real number
//   address: "Karachi, Pakistan", // TODO: replace with real address
//   theme: {
//     primary: "#0e6b50",
//     primaryDark: "#0a5240",
//     background: "#f4f7f5",
//   },
//   menu: [
//     {
//       category: "Special",
//       items: [
//         { name: "Shami Kabab", price: 80 },
//         { name: "Qeema Kabab", price: 90 },
//         { name: "Qeema Fry", price: 400 },
//         { name: "Cholay", price: 150 },
//         { name: "Halwa", price: 100 },
//         { name: "Paratha", price: 50 },
//         { name: "Poori Paratha", price: 50 },
//         { name: "Chapati", price: 20 },
//         { name: "Chutney", price: 10 },
//         { name: "Raita", price: 50 },
//         { name: "Salad", price: 50 },
//         { name: "Pyaz (Onion)", price: 10 },
//       ],
//     },
//     {
//       category: "Half Time",
//       items: [
//         { name: "Chicken Boti Half", price: 250 },
//         { name: "Beef Boti Half", price: 250 },
//         { name: "Chicken Malai Boti Half", price: 300 },
//         { name: "Gola Kabab Half", price: 250 },
//         { name: "Turkish Kabab Half", price: 250 },
//         { name: "Chalman Kabab Half", price: 250 },
//         { name: "Drum Stick (1 piece)", price: 150 },
//       ],
//     },
//     {
//       category: "Biryani",
//       items: [
//         { name: "Beef Biryani (Pao)", price: 180 },
//         { name: "Beef Pulao (Pao)", price: 180 },
//         { name: "Plain Biryani (Pao)", price: 100 },
//       ],
//     },
//     {
//       category: "Fry",
//       items: [
//         { name: "Chicken Fry", price: 450 },
//         { name: "White Chicken", price: 550 },
//         { name: "Beef Fry", price: 500 },
//         { name: "White Beef", price: 550 },
//         { name: "Maghz Fry", price: 550 },
//         { name: "Kaleji Fry", price: 350 },
//         { name: "Daal Fry", price: 250 },
//         { name: "Kata Kat", price: 480 },
//         { name: "Daal Ghotala", price: 280 },
//         { name: "Anda Ghotala", price: 220 },
//         { name: "Kabab Ghotala", price: 300 },
//       ],
//     },
//     {
//       category: "BBQ",
//       items: [
//         { name: "Turkish Kabab", price: 500 },
//         { name: "Chalman Kabab", price: 500 },
//         { name: "Gola Kabab", price: 500 },
//         { name: "Chicken Tikka Chest", price: 480 },
//         { name: "Chicken Tikka Leg", price: 400 },
//         { name: "Balochi Tikka", price: 550 },
//         { name: "Malai Tikka", price: 530 },
//         { name: "Chicken Malai Boti", price: 600 },
//         { name: "Chicken Boti", price: 500 },
//         { name: "Beef Boti", price: 500 },
//         { name: "Drum Stick", price: 750 },
//       ],
//     },
//     {
//       category: "Burgers",
//       items: [
//         { name: "Zinger Burger", price: 300 },
//         { name: "Mini Zinger Burger", price: 200 },
//         { name: "Chicken Burger", price: 300 },
//         { name: "Beef Burger", price: 300 },
//         { name: "Tandoori Burger", price: 400 },
//         { name: "Extra Cheese", price: 50 },
//       ],
//     },
//     {
//       category: "Sandwiches",
//       items: [
//         { name: "Zinger Sandwich", price: 500 },
//         { name: "Club Sandwich", price: 400 },
//         { name: "Super Club Sandwich", price: 500 },
//         { name: "Tandoori Sandwich", price: 500 },
//         { name: "Chicken Sandwich", price: 370 },
//         { name: "Beef Sandwich", price: 500 },
//         { name: "Egg Sandwich", price: 250 },
//         { name: "Mexican Sandwich", price: 600 },
//       ],
//     },
//     {
//       category: "Rolls",
//       items: [
//         { name: "Zinger Roll", price: 200 },
//         { name: "Chicken Roll", price: 150 },
//         { name: "Malai Boti Roll", price: 200 },
//         { name: "Beef Roll", price: 180 },
//         { name: "Chicken Garlic Roll", price: 200 },
//         { name: "Shami Roll", price: 130 },
//         { name: "Qeema Kabab Roll", price: 140 },
//         { name: "Gola Kabab Roll", price: 180 },
//       ],
//     },
//     {
//       category: "Broast",
//       items: [
//         { name: "Broast Quarter Chest", price: 500 },
//         { name: "Extra Bun", price: 50 },
//         { name: "Fries", price: 150 },
//         { name: "Corn Salad", price: 50 },
//       ],
//     },
//     {
//       category: "Pizza",
//       items: [
//         ...sized("Noorani Supremo Pizza", [800, 550, 350]),
//         ...sized("Pure Cheese Pizza", [700, 500, 300]),
//         ...sized("Malai Boti Pizza", [800, 550, 350]),
//         ...sized("Vegetable Pizza", [600, 450, 250]),
//         ...sized("Pizza Fries", [400, 250, null]),
//         ...sized("Lava Pizza", [800, 550, 350]),
//         ...sized("Supremo Pizza", [800, 500, 350]),
//         ...sized("Kebabish Pizza", [800, 600, 400]),
//         ...sized("Tandoori Pizza", [700, 500, 400]),
//         ...sized("Fajita Pizza", [700, 500, 300]),
//         ...sized("Chicken Tikka Pizza", [700, 500, 300]),
//       ],
//     },
//     {
//       category: "Pasta & Lasagna",
//       items: [
//         ...sized("Lasagna", [450, 300, null]),
//         ...sized("Lasagna + Curry", [550, 450, null]),
//         ...sized("Cream Pasta", [500, 400, null]),
//         ...sized("Regular Pasta", [400, 250, null]),
//         ...sized("Special Chili Pasta", [400, 250, null]),
//       ],
//     },
//     {
//       category: "Drinks",
//       items: [
//         { name: "Mineral Water (Large)", price: 100 },
//         { name: "Mineral Water (Small)", price: 50 },
//         { name: "Cold Drink (String)", price: 80 },
//         { name: "Cold Drink (Regular)", price: 70 },
//         { name: "Cold Drink (1 L)", price: 170 },
//         { name: "Cold Drink (1.5 L)", price: 210 },
//         { name: "Cold Drink (Jumbo)", price: 260 },
//       ],
//     },
//   ],
// };

// Noorani Restaurant & Pakwan Center
// No images: the menu falls back to its built-in emoji + colored placeholder.

// One card with size buttons (Large / Medium / Small). Sizes with null are skipped.
const sized = (name, [large, medium, small]) => [
  {
    name,
    variants: [
      { label: "Large", price: large },
      { label: "Medium", price: medium },
      { label: "Small", price: small },
    ].filter((v) => v.price != null),
  },
];

export default {
  name: "Noorani Restaurant & Pakwan Center",
  layout: "list", // text-only menu (no image cards)
  tagline: ["Pakwan · Fast Food · Dine-in · Takeaway"],
  whatsapp: "923402199488", // TODO: replace with real number
  phoneDisplay: "0340 2199488", // TODO: replace with real number
  address: "Karachi, Pakistan", // TODO: replace with real address
  theme: {
    primary: "#0e6b50",
    primaryDark: "#0a5240",
    background: "#f4f7f5",
  },
  menu: [
    {
      category: "Special Items",
      items: [
        { name: "Shami Kabab", price: 80 },
        { name: "Qeema Kabab", price: 90 },
        { name: "Qeema Fry", price: 400 },
        { name: "Cholay", price: 150 },
        { name: "Halwa", price: 100 },
        { name: "Paratha", price: 50 },
        { name: "Poori Paratha", price: 50 },
        { name: "Chapati", price: 20 },
        { name: "Chutney", price: 10 },
        { name: "Raita", price: 50 },
        { name: "Salad", price: 50 },
        { name: "Pyaz (Onion)", price: 10 },
      ],
    },
    {
      category: "Half Items",
      items: [
        { name: "Chicken Boti Half", price: 250 },
        { name: "Beef Boti Half", price: 250 },
        { name: "Chicken Malai Boti Half", price: 300 },
        { name: "Gola Kabab Half", price: 250 },
        { name: "Turkish Kabab Half", price: 250 },
        { name: "Chalman Kabab Half", price: 250 },
        { name: "Drum Stick (1 piece)", price: 150 },
      ],
    },
    {
      category: "Biryani",
      items: [
        { name: "Beef Biryani (Pao)", price: 180 },
        { name: "Beef Pulao (Pao)", price: 180 },
        { name: "Plain Biryani (Pao)", price: 100 },
      ],
    },
    {
      category: "Fry",
      items: [
        { name: "Chicken Fry", price: 450 },
        { name: "White Chicken", price: 550 },
        { name: "Beef Fry", price: 500 },
        { name: "White Beef", price: 550 },
        { name: "Maghz Fry", price: 550 },
        { name: "Kaleji Fry", price: 350 },
        { name: "Daal Fry", price: 250 },
        { name: "Kata Kat", price: 480 },
        { name: "Daal Ghotala", price: 280 },
        { name: "Anda Ghotala", price: 220 },
        { name: "Kabab Ghotala", price: 300 },
      ],
    },
    {
      category: "BBQ",
      items: [
        { name: "Turkish Kabab", price: 500 },
        { name: "Chalman Kabab", price: 500 },
        { name: "Gola Kabab", price: 500 },
        { name: "Chicken Tikka Chest", price: 480 },
        { name: "Chicken Tikka Leg", price: 400 },
        { name: "Balochi Tikka", price: 550 },
        { name: "Malai Tikka Chest", price: 530 },
        { name: "Chicken Malai Boti", price: 600 },
        { name: "Chicken Boti", price: 500 },
        { name: "Beef Boti", price: 500 },
        { name: "Drum Stick", price: 750 },
      ],
    },
    {
      category: "Burgers",
      items: [
        { name: "Zinger Burger", price: 300 },
        { name: "Mini Zinger Burger", price: 200 },
        { name: "Chicken Burger", price: 300 },
        { name: "Beef Burger", price: 300 },
        { name: "Tandoori Burger", price: 400 },
        { name: "Extra Cheese", price: 50 },
      ],
    },
    {
      category: "Sandwiches",
      items: [
        { name: "Zinger Sandwich", price: 500 },
        { name: "Club Sandwich", price: 400 },
        { name: "Super Club Sandwich", price: 500 },
        { name: "Tandoori Sandwich", price: 500 },
        { name: "Chicken Sandwich", price: 370 },
        { name: "Beef Sandwich", price: 500 },
        { name: "Egg Sandwich", price: 250 },
        { name: "Mexican Sandwich", price: 600 },
      ],
    },
    {
      category: "Rolls",
      items: [
        { name: "Zinger Roll", price: 200 },
        { name: "Chicken Roll", price: 150 },
        { name: "Malai Boti Roll", price: 200 },
        { name: "Beef Roll", price: 180 },
        { name: "Chicken Garlic Roll", price: 200 },
        { name: "Shami Roll", price: 130 },
        { name: "Qeema Kabab Roll", price: 140 },
        { name: "Gola Kabab Roll", price: 180 },
      ],
    },
    {
      category: "Broast",
      items: [
        { name: "Broast Quarter Chest", price: 500 },
        { name: "Extra Bun", price: 50 },
        { name: "Fries", price: 150 },
        { name: "Corn Salad", price: 50 },
      ],
    },
    {
      category: "Pizza",
      items: [
        ...sized("Noorani Supremo Pizza", [800, 550, 350]),
        ...sized("Pure Cheese Pizza", [700, 500, 300]),
        ...sized("Malai Boti Pizza", [800, 550, 350]),
        ...sized("Vegetable Pizza", [600, 450, 250]),
        ...sized("Pizza Fries", [400, 250, null]),
        ...sized("Lava Pizza", [800, 550, 350]),
        ...sized("Supremo Pizza", [800, 500, 350]),
        ...sized("Kebabish Pizza", [800, 600, 400]),
        ...sized("Tandoori Pizza", [700, 500, 400]),
        ...sized("Fajita Pizza", [700, 500, 300]),
        ...sized("Chicken Tikka Pizza", [700, 500, 300]),
      ],
    },
    {
      category: "Pasta & Lasagna",
      items: [
        ...sized("Lasagna", [450, 300, null]),
        ...sized("Lasagna + Creamy", [550, 450, null]),
        ...sized("Cream Pasta", [500, 400, null]),
        ...sized("Regular Pasta", [400, 250, null]),
        ...sized("Special Chili Pasta", [400, 250, null]),
      ],
    },
    {
      category: "Drinks",
      items: [
        { name: "Mineral Water (Large)", price: 100 },
        { name: "Mineral Water (Small)", price: 50 },
        { name: "Cold Drink (String)", price: 80 },
        { name: "Cold Drink (Regular)", price: 70 },
        { name: "Cold Drink (1 L)", price: 170 },
        { name: "Cold Drink (1.5 L)", price: 210 },
        { name: "Cold Drink (Jumbo)", price: 260 },
      ],
    },
  ],
};