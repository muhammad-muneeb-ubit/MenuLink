import { ph } from "../../utils/ph";

const G = "2f4a3a"; // placeholder colour for this sample

// SAMPLE menu used on the home page. `whatsapp` is empty, so ordering is switched off.
export default {
  name: "Saffron & Stone",
  tagline: ["A sample menu", "Shows how a restaurant menu looks on a phone"],
  whatsapp: "",
  theme: { primary: "#2f4a3a", primaryDark: "#203329", background: "#f7f5ef" },
  menu: [
    {
      category: "Starters",
      image: ph("Starters", 300, G),
      items: [
        { name: "Garden Salad", price: 950, serves: "1", desc: "Fresh greens, cherry tomatoes and house dressing", image: ph("Garden Salad", 600, G) },
        { name: "Tomato Soup", price: 650, serves: "1", desc: "Slow-cooked tomato, basil and cream", image: ph("Tomato Soup", 600, G) },
        { name: "Garlic Bread", price: 550, serves: "2", desc: "Toasted with herb butter", image: ph("Garlic Bread", 600, G) }
      ],
    },
    {
      category: "Mains",
      image: ph("Mains", 300, G),
      items: [
        { name: "Grilled Chicken", price: 1850, spice: "Light spicy", serves: "1", desc: "Herb-marinated chicken with roasted vegetables", image: ph("Grilled Chicken", 600, G) },
        { name: "Classic Pasta", price: 1650, serves: "1", desc: "Creamy mushroom pasta with parmesan", image: ph("Classic Pasta", 600, G) },
        { name: "Beef Steak", price: 2950, serves: "1", desc: "Pan-seared with pepper sauce and fries", image: ph("Beef Steak", 600, G) },
        { name: "Margherita Pizza", price: 1750, serves: "2", desc: "Mozzarella, tomato sauce and basil", image: ph("Margherita Pizza", 600, G) }
      ],
    },
    {
      category: "Desserts",
      image: ph("Desserts", 300, G),
      items: [
        { name: "Chocolate Brownie", price: 750, serves: "1", desc: "Warm brownie with vanilla ice cream", image: ph("Chocolate Brownie", 600, G) },
        { name: "Cheesecake", price: 850, serves: "1", desc: "New York style with berry sauce", image: ph("Cheesecake", 600, G) }
      ],
    },
    {
      category: "Drinks",
      image: ph("Drinks", 300, G),
      items: [
        { name: "Fresh Lemonade", price: 400, image: ph("Fresh Lemonade", 600, G) },
        { name: "Iced Tea", price: 450, image: ph("Iced Tea", 600, G) },
        { name: "Cold Coffee", price: 650, image: ph("Cold Coffee", 600, G) }
      ],
    },
  ],
};
