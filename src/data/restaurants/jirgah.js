import { localImages } from "../../utils/images";
import { legacyMenu } from "../../utils/legacyMenu";

const img = localImages("jirgah"); // photos go in public/images/jirgah/

// Menu copied from the old Jirgah page (same [name, description, price] format).
// Rows named "Fries (S)", "Fries (M)", "Fries (L)" are merged into one card with S / M / L buttons.
// helper: expands one item into size variants
const sz = (n, d, prices, labels) => prices.map((p, i) => [`${n} (${labels[i]})`, d, p]);
const SML = ["S", "M", "L"], SM = ["S", "M"], ML = ["M", "L"];
const FR = [150, 200, 250];
const SPECIAL_PIZZA = [900, 1100], TRAD_PIZZA = [300, 550, 800];
const MENU = {
  "Bar B Q": [
    ["Tikka Chest", "", 400],
    ["Tikka Leg", "", 350],
    ["Tikka Malai Chest", "", 400],
    ["Chicken Boti Plate", "", 400],
    ["Chicken Boti Single", "", 200],
    ["Beef Boti Plate", "", 400],
    ["Beef Boti Single", "", 200],
    ["Malai Boti Plate", "", 400],
    ["Malai Boti Single", "", 200],
    ["Seekh Kabab Plate", "", 350],
    ["Seekh Kabab Single", "", 200],
    ["Golan Kabab Plate", "", 400]
  ],
  "Rolls": [
    ["Chicken Roll", "", 200],
    ["Chicken Mayo Roll", "", 200],
    ["Chicken Cheese Roll", "", 250],
    ["Chicken Malai Boti Roll", "", 200],
    ["Beef Roll", "", 200],
    ["Beef Mayo Roll", "", 200],
    ["Beef Cheese Roll", "", 250],
    ["Seekh Kabab Roll", "", 200],
    ["Seekh Kabab Mayo Roll", "", 200],
    ["Seekh Kabab Cheese Roll", "", 250],
    ["Malai Boti Cheese Roll", "", 250],
    ["Crispy Zinger Roll", "", 200],
    ["Crispy Zinger Cheese Roll", "", 250],
    ["Crispy Zinger Spicy Roll", "", 180],
    ["Crispy Mayo Garlic Roll", "", 220],
    ["Jirgah Jumbo Roll", "", 400],
    ["Jirgah Special Roll", "", 230],
    ["Jalapeno Roll with Cheese", "", 270]
  ],
  "Broasts": [
    ["Crispy Chicken Broast (Chest)", "", 420],
    ["Crispy Chicken Broast Injected", "New", 500],
    ["Cheesy Broast", "", 480]
  ],
  "Sandwiches": [
    ["Mexican Sandwich", "Mayo, fajita chicken, capsicum & cheese", 450],
    ["Crispy Club Sandwich", "", 370],
    ["Club Sandwich", "", 370],
    ["Club with Cheese", "", 420]
  ],
  "Burgers": [
    ["Zinger Burger", "", 370],
    ["Zinger Burger with Cheese", "", 420],
    ["Crispy Chicken Jalapeno Burger", "", 380],
    ["Crispy Chicken Jalapeno Burger with Cheese", "", 450],
    ["Chicken Burger", "", 300],
    ["Chicken Burger with Cheese", "", 350],
    ["Beef Burger", "", 300],
    ["Beef Burger with Cheese", "", 350],
    ["Beef Jalapeno Burger", "", 350],
    ["Beef Double Cheese Double Patty Burger", "", 600]
  ],
  "Parathas": [
    ["Alu Paratha", "", 180],
    ["Pizza Paratha", "", 300],
    ["Chicken Cheese Paratha", "", 300],
    ["BBQ Paratha", "", 300],
    ["Qeema Cheese Paratha", "", 300],
    ["Malai Botti Paratha", "", 300],
    ["Alu Cheese Paratha", "", 230]
  ],
  "Flavoured Fries": [
    ...sz("Masala Fries", "", FR, SML),
    ...sz("Plain Fries", "", FR, SML),
    ...sz("BBQ Fries", "", FR, SML),
    ...sz("Cheese Flavored Fries", "", FR, SML),
    ...sz("Blackpepper Fries", "", FR, SML),
    ...sz("Lemon Achar Fries", "", FR, SML),
    ...sz("Chicken Masala Fries", "", FR, SML),
    ...sz("Green Chilli Fries", "", FR, SML),
    ...sz("Jalapeno Fries", "", FR, SML),
    ...sz("Hot & Sweet Fries", "", FR, SML)
  ],
  "Mayonatic Fries": [
    ...sz("Pizza Fries", "", [280, 420], SM),
    ...sz("Pizza Fries Loaded", "", [330, 480], SM),
    ...sz("Chipotle Fries", "", [280, 420], SM),
    ...sz("Chipotle Fries Loaded", "", [330, 480], SM),
    ...sz("Honey Mustard Fries", "New", [330, 480], SM),
    ...sz("Chicken Malai Botti Fries", "New", [330, 480], SM),
    ...sz("Chicken BBQ Tikka Fries", "New", [330, 480], SM),
    ...sz("Beef Jalapeno Cheese Fries", "New", [300, 450], SM),
    ...sz("Jirgah Special Fries", "", [330, 480], SM),
    ...sz("Cheese Fries", "", [280, 420], SM)
  ],
  "Pizza": [
    ...sz("Jirgah Special Pizza", "Combination of 3 flavours, onion, capsicum, cheese, olive, special white sauce", SPECIAL_PIZZA, ML),
    ...sz("Kebab Crust Pizza", "Edges filled with kebab; topped with cheese, mushroom, olive & onion", SPECIAL_PIZZA, ML),
    ...sz("Crown Crust Pizza", "Grilled chicken, onion, cheese, mushrooms, capsicum & olive", SPECIAL_PIZZA, ML),
    ...sz("Behari Kebab Pizza", "Behari kebab, onion, cheese, mushrooms, olives & capsicum", SPECIAL_PIZZA, ML),
    ...sz("Cheese Crust Pizza", "Edges filled with cheese, onion, olives & capsicum", SPECIAL_PIZZA, ML),
    ...sz("Chicken Tikka Pizza", "", TRAD_PIZZA, SML),
    ...sz("Chicken Fajita Pizza", "Fajita chicken, onions & olives", TRAD_PIZZA, SML),
    ...sz("Creamy Cheesy Chicken Pizza", "Fajita, tikka, onion & jalapeno", TRAD_PIZZA, SML),
    ...sz("Veggie Lover Pizza", "Onion, capsicum, jalapenos, cheese & olives", TRAD_PIZZA, SML),
    ...sz("Chicken Malai Boti Pizza", "Malai boti chicken with onion & capsicum", TRAD_PIZZA, SML),
    ...sz("Chicken Afghani Feast Pizza", "Afghani chicken with onion & jalapeno", TRAD_PIZZA, SML),
    ...sz("Italian Spicy Pizza", "Italian chicken with onions & olives", TRAD_PIZZA, SML),
    ["Special 16 Inch Pizza (Two Flavour)", "New", 1650],
    ["Kebab Pro Max", "New", 1500]
  ],
  "Oven Baked Pasta": [
    ...sz("Crunchy Pasta", "Baked with mayo sauce, fajita chicken, capsicum & cheese", [400, 550], SM),
    ...sz("Special Pasta", "Baked with mayo sauce, fajita chicken, capsicum & cheese", [500, 650], SM)
  ],
  "Extra": [
    ["Chapati", "", 20],
    ["Paratha", "", 50],
    ["Raita", "", 50],
    ["Sauce", "", 50],
    ["Cheese Sauce", "", 80]
  ]
};

export default {
  name: "Jirgah Restaurent",
  tagline: ["Authentic taste · Dine-in · Takeaway"],
  whatsapp: "923402199488", // 0340 2199488
  phoneDisplay: "0340 2199488",
  address: "Karachi, Sindh, Pakistan",
  links: { maps: "https://maps.app.goo.gl/Ln8zsF5yEmd7urry6" },
  // red buttons, teal header/banners and a cream background, like the old Jirgah page
  theme: { primary: "#8c1d2c", primaryDark: "#6b1522", hero: "#1f6b73", background: "#f5ead2" },
  menu: legacyMenu(MENU, img, { groupSizes: true }),
};
