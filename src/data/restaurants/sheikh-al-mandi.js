import { localImages } from "../../utils/images";

const img = localImages("sheikh-al-mandi"); // photos go in public/images/sheikh-al-mandi/

// Everything for this restaurant lives in this one file.
export default {
  name: "Sheikh Al Mandi",
  tagline: ["Authentic Arabic Mandi · Karachi", "From the golden days of the 80s to today’s table"],
  whatsapp: "923402199488", // international format, no + or spaces
  phoneDisplay: "0340 2199488",
  address: "Karachi, Sindh, Pakistan",
  links: {
    website: "http://sheikhalmandi.com.pk",
    maps: "https://www.google.com/maps/search/?api=1&query=24.8403,67.1342",
    facebook: "https://www.facebook.com/sheikhalmandi.pk/",
    instagram: "https://www.instagram.com/sheikhalmandi.pk/",
  },
  theme: { primary: "#b08d62", primaryDark: "#8f6f48", background: "#f5f5f3" },
  menu: [
  {
    category: "Mandi",
    image: img("cat-Mandi"),
    items: [
      { name: "Chicken Mandi", price: 1900, spice: "Non spicy", serves: "2", desc: "Steam half chicken, mandi rice, red tomato sauce, raita, salad, grilled", image: img("Chicken Mandi") },
      { name: "Chicken Madhbi", price: 2000, spice: "Spicy", serves: "2", desc: "Grilled half chicken, mandi rice, red tomato sauce, raita, salad", image: img("Chicken Madhbi") },
      { name: "Dajaj Khabsa", price: 2000, spice: "Spicy", serves: "2", desc: "Grilled half chicken, mandi rice, red tomato sauce, raita, salad", image: img("Dajaj Khabsa") },
      { name: "Mutton Mandi", price: 3050, spice: "Light spicy", serves: "2", desc: "Steam mutton 450 g, mandi rice, red tomato sauce, raita, salad, grilled vegetables", image: img("Mutton Mandi") },
      { name: "Mutton Madhbi", price: 3240, spice: "Spicy", serves: "2", desc: "Grilled mutton ribs over broth-infused mandi rice, sauce, raita, grilled vegetables, salad", image: img("Mutton Madhbi") },
      { name: "Mutton Ribs Mandi", price: 4500, spice: "Spicy", serves: "2", desc: "Grilled mutton ribs over aromatic rice, sauce, raita, grilled vegetables, salad", image: img("Mutton Ribs Mandi") },
      { name: "Spicy Mutton Leg", price: 4800, spice: "Spicy", serves: "3", desc: "Grilled mutton 900 g, mandi rice, red tomato sauce, raita, salad", image: img("Spicy Mutton Leg") },
      { name: "Rice", price: 380, serves: "1", desc: "Plain mandi rice, 450 g", image: img("Rice") }
    ],
  },
  {
    category: "Deals",
    image: img("cat-Deals"),
    items: [
      { name: "Deal 1 – Family Special", price: 6000, serves: "7–8", desc: "Mandi rice (4 persons), beef kabab, chicken gola kabab, chicken tandoori boti, chicken namkeen boti, chicken handi, 1 kunafa, 1 litre Pepsi, sauces, raita, salad", image: img("Deal 1 – Family Special") },
      { name: "Deal 2 – Friends Special", price: 2900, serves: "4–5", desc: "Mandi rice (2 persons), chicken tikka, chicken kabab, chicken gola kabab, chicken burger, 1 litre Pepsi, red tomato sauce, raita, salad, grilled vegetables", image: img("Deal 2 – Friends Special") },
      { name: "Deal 3 – Gen Z Special", price: 2350, serves: "4", desc: "2 chicken burgers, 2 beef burgers, loaded fries, onion fries, 1 litre Pepsi", image: img("Deal 3 – Gen Z Special") },
      { name: "Deal 4 – Couple Deal", price: 1600, serves: "2", desc: "Mandi rice, chicken gola kabab, chicken tandoori boti, chicken burger, 300 ml soft drink, red tomato sauce, raita, salad, grilled vegetables", image: img("Deal 4 – Couple Deal") }
    ],
  },
  {
    category: "Platters",
    image: img("cat-Platters"),
    items: [
      { name: "Mix Meshwi", price: 1150, serves: "1", desc: "1 beef kabab, 3 chicken tandoori boti, mandi rice, sauce, raita, salad, grilled veg", image: img("Mix Meshwi") },
      { name: "Riz Ala Dajaj", price: 2350, serves: "2–3", desc: "1 beef kabab, 1 chicken kabab, 3 tandoori boti, 3 malai boti, 3 namkeen boti, mandi rice, sauce, raita, salad, grilled veg", image: img("Riz Ala Dajaj") },
      { name: "Mix Grill", price: 4150, serves: "4–5", desc: "2 beef kabab, 2 chicken kabab, 4 tandoori boti, 4 malai boti, 4 namkeen boti, mandi rice, sauce, raita, salad, grilled veg", image: img("Mix Grill") },
      { name: "Family Platter", price: 7100, serves: "7–8", desc: "4 beef kabab, 4 chicken kabab, 6 tandoori boti, 6 malai boti, 6 namkeen boti, mandi rice, sauce, raita, salad, grilled veg", image: img("Family Platter") },
      { name: "Arabic Platter", price: 4900, serves: "3", desc: "Chicken mandi, 450 g mutton madhbi, 3 beef gola kabab, mandi rice, sauce, raita, salad, grilled veg", image: img("Arabic Platter") }
    ],
  },
  {
    category: "BBQ Grill",
    image: img("cat-BBQ Grill"),
    items: [
      { name: "Chicken Boti (Tandoori)", price: 850, spice: "Spicy", serves: "1", desc: "4–5 boti with special sauces and salad", image: img("Chicken Boti (Tandoori)") },
      { name: "Special Sizzling Kabab", price: 1140, serves: "1", desc: "Chicken kabab, vegetables with gravy", image: img("Special Sizzling Kabab") },
      { name: "Chicken Turkish Kabab", price: 890, serves: "1", desc: "2 seekh with special sauces and salad", image: img("Chicken Turkish Kabab") },
      { name: "Chicken Reshmi Kabab", price: 830, serves: "1", desc: "2 seekh with special sauces and salad", image: img("Chicken Reshmi Kabab") },
      { name: "Chicken Namkeen", price: 940, serves: "1", desc: "4–5 boti with special sauces and salad", image: img("Chicken Namkeen") },
      { name: "Chicken Namkeen (Regular)", price: 870, serves: "1", desc: "4–5 boti with special sauces and salad", image: img("Chicken Namkeen (Regular)") },
      { name: "Chicken Malai Boti", price: 870, serves: "1", desc: "4–5 boti with special sauces and salad", image: img("Chicken Malai Boti") },
      { name: "Beef Hunzai Kabab", price: 920, spice: "Light spicy", serves: "1", desc: "2 seekh with special sauces and salad", image: img("Beef Hunzai Kabab") },
      { name: "Beef Bihari Boti", price: 940, spice: "Spicy", serves: "1", desc: "4–5 boti with special sauces and salad", image: img("Beef Bihari Boti") },
      { name: "Beef Seekh Kabab", price: 920, serves: "1", desc: "2 seekh with special sauces and salad", image: img("Beef Seekh Kabab") },
      { name: "Beef Afghani Boti", price: 1040, serves: "1", desc: "8–9 boti with special sauces and salad", image: img("Beef Afghani Boti") }
    ],
  },
  {
    category: "Mutton Karahi",
    image: img("cat-Mutton Karahi"),
    items: [
      { name: "Mutton Peshawari Full Karahi", price: 4390, spice: "Spicy", serves: "4", desc: "Mutton 800 g", image: img("Mutton Peshawari Full Karahi") },
      { name: "Mutton Peshawari Half Karahi", price: 2390, spice: "Spicy", serves: "2", desc: "Mutton 400 g", image: img("Mutton Peshawari Half Karahi") },
      { name: "Mutton Shinwari Full Karahi", price: 4390, spice: "Normal spicy", serves: "4", desc: "Mutton 800 g", image: img("Mutton Shinwari Full Karahi") },
      { name: "Mutton Shinwari Half Karahi", price: 2390, spice: "Normal spicy", serves: "2", desc: "Mutton 400 g", image: img("Mutton Shinwari Half Karahi") }
    ],
  },
  {
    category: "Chicken Karahi",
    image: img("cat-Chicken Karahi"),
    items: [
      { name: "Chicken Peshawari Full Karahi", price: 2590, spice: "Spicy", serves: "4", desc: "Chicken 800 g", image: img("Chicken Peshawari Full Karahi") },
      { name: "Chicken Peshawari Half Karahi", price: 1590, spice: "Spicy", serves: "2", desc: "Chicken 400 g", image: img("Chicken Peshawari Half Karahi") },
      { name: "Chicken Shinwari Full Karahi", price: 2590, spice: "Normal spicy", serves: "4", desc: "Chicken 800 g", image: img("Chicken Shinwari Full Karahi") },
      { name: "Chicken Shinwari Half Karahi", price: 1590, spice: "Normal spicy", serves: "2", desc: "Chicken 400 g", image: img("Chicken Shinwari Half Karahi") },
      { name: "Balochi Karahi", price: 2150, spice: "Spicy", serves: "2", desc: "Dry, non gravy", image: img("Balochi Karahi") },
      { name: "Prawn Karahi", price: 2150, spice: "Spicy", serves: "2", desc: "Fresh prawn 400 g", image: img("Prawn Karahi") }
    ],
  },
  {
    category: "Chicken Handi",
    image: img("cat-Chicken Handi"),
    items: [
      { name: "Makhni Handi Full", price: 2590, spice: "Spicy", serves: "4", desc: "Slow simmered in rich tomato, butter and spice gravy", image: img("Makhni Handi Full") },
      { name: "Makhni Handi Half", price: 1590, spice: "Spicy", serves: "2", desc: "Slow simmered in rich tomato, butter and spice gravy", image: img("Makhni Handi Half") },
      { name: "Reshmi Handi Full", price: 2590, spice: "Light spicy", serves: "4", desc: "Tender chicken in silky yogurt and cashew cream base", image: img("Reshmi Handi Full") },
      { name: "Reshmi Handi Half", price: 1590, spice: "Light spicy", serves: "2", desc: "Tender chicken in silky yogurt and cashew cream base", image: img("Reshmi Handi Half") },
      { name: "Malai Kofta Handi Full", price: 2590, spice: "Spicy", serves: "4", desc: "Tender koftas in silky white malai gravy", image: img("Malai Kofta Handi Full") },
      { name: "Malai Kofta Handi Half", price: 1590, spice: "Spicy", serves: "2", desc: "Tender koftas in silky white malai gravy", image: img("Malai Kofta Handi Half") }
    ],
  },
  {
    category: "Starters",
    image: img("cat-Starters"),
    items: [
      { name: "Chicken Dynamite", price: 600, desc: "Chicken pieces deep fried with special sauces", image: img("Chicken Dynamite") },
      { name: "Hummus", price: 540, desc: "Chickpeas, tahini, lemon juice, garlic. Served with garlic naan", image: img("Hummus") },
      { name: "Nuggets", price: 540, desc: "5 pieces nuggets, served with fries", image: img("Nuggets") },
      { name: "Fries", price: 350, image: img("Fries") },
      { name: "Masala Fries", price: 440, image: img("Masala Fries") },
      { name: "Loaded Fries", price: 550, image: img("Loaded Fries") },
      { name: "Fresh Salad", price: 220, image: img("Fresh Salad") },
      { name: "Raita", price: 160, image: img("Raita") },
      { name: "Red Tomato Sauce", price: 160, image: img("Red Tomato Sauce") }
    ],
  },
  {
    category: "Burgers",
    image: img("cat-Burgers"),
    items: [
      { name: "Chicken Burger", price: 590, desc: "Chicken patty, bun, toppings, mayo, fries, coleslaw", image: img("Chicken Burger") },
      { name: "Beef Burger", price: 590, desc: "Beef patty, bun, toppings, mayo, fries, coleslaw", image: img("Beef Burger") },
      { name: "Zinger Burger", price: 590, desc: "Chicken fillet, bun, toppings, mayo, fries, coleslaw", image: img("Zinger Burger") },
      { name: "Chief Special Burger", price: 650, desc: "Beef patty, toppings, mayo, cheese, fries, onion rings, coleslaw", image: img("Chief Special Burger") },
      { name: "Grill Chicken Burger", price: 550, desc: "Chicken patty, toppings, mayo, cheese, fries, coleslaw", image: img("Grill Chicken Burger") }
    ],
  },
  {
    category: "Roti / Paratha",
    image: img("cat-Roti / Paratha"),
    items: [
      { name: "Chapati", price: 60, image: img("Chapati") },
      { name: "Paratha", price: 140, image: img("Paratha") },
      { name: "Naan", price: 70, image: img("Naan") },
      { name: "Qandhari Naan", price: 140, image: img("Qandhari Naan") },
      { name: "Roghni Naan", price: 110, image: img("Roghni Naan") },
      { name: "Garlic Naan", price: 120, image: img("Garlic Naan") }
    ],
  },
  {
    category: "Desserts",
    image: img("cat-Desserts"),
    items: [
      { name: "Kunafa", price: 890, spice: "Hot sweet", desc: "Vermicelli, butter, cream, cheese, sugar syrup", image: img("Kunafa") },
      { name: "Kulfi", price: 250, spice: "Cold sweet", desc: "Khoya kulfi", image: img("Kulfi") },
      { name: "Chocolate Kunafa", price: 1090, spice: "Hot sweet", desc: "Vermicelli, butter, chocolate, cheese, sugar syrup", image: img("Chocolate Kunafa") }
    ],
  },
  {
    category: "Mocktails",
    image: img("cat-Mocktails"),
    items: [
      { name: "Mint Lemonade", price: 430, image: img("Mint Lemonade") },
      { name: "Blue Lagoon", price: 430, image: img("Blue Lagoon") },
      { name: "Strawberry Margarita", price: 430, image: img("Strawberry Margarita") },
      { name: "Passion Fruit", price: 430, image: img("Passion Fruit") },
      { name: "Apple Cocktail", price: 699, serves: "3", image: img("Apple Cocktail") },
      { name: "Milkshake (Seasonal)", price: 450, image: img("Milkshake (Seasonal)") },
      { name: "Boba Blast Blue Berry", price: 450, image: img("Boba Blast Blue Berry") },
      { name: "Boba Blast Passion Fruit", price: 450, image: img("Boba Blast Passion Fruit") },
      { name: "Peach Ice Tea", price: 450, image: img("Peach Ice Tea") }
    ],
  },
  {
    category: "Beverages",
    image: img("cat-Beverages"),
    items: [
      { name: "Small Mineral Water", price: 80, image: img("Small Mineral Water") },
      { name: "Large Mineral Water", price: 125, image: img("Large Mineral Water") },
      { name: "Soft Drink", price: 110, image: img("Soft Drink") },
      { name: "Sting", price: 150, image: img("Sting") },
      { name: "Next Cola", price: 130, image: img("Next Cola") },
      { name: "Doodh Patti Tea", price: 180, image: img("Doodh Patti Tea") },
      { name: "Coffee", price: 380, image: img("Coffee") },
      { name: "Green Tea / Qahwa", price: 150, image: img("Green Tea / Qahwa") }
    ],
  },
],
};
