import { ph } from "../../utils/ph";

// COPY this file, rename it (e.g. my-restaurant.js) and fill it in.
// Then add one entry for it in ./index.js — that is all that is needed.
export default {
  name: "Restaurant Name",
  tagline: ["First line", "Second line (optional)"],
  whatsapp: "923001234567", // international format, no + or spaces. Leave "" to turn ordering off.
  phoneDisplay: "0300 1234567",
  address: "Area, City",
  links: { website: "", maps: "", facebook: "", instagram: "" }, // empty ones are hidden
  theme: { primary: "#b08d62", primaryDark: "#8f6f48", background: "#f5f5f3" },
  menu: [
    {
      category: "Category name",
      image: ph("Category name", 300), // round photo in the banner
      items: [
        // spice and serves are optional badges; desc is optional
        { name: "Dish name", price: 500, spice: "Spicy", serves: "2", desc: "Short description", image: ph("Dish name") },
      ],
    },
  ],
};
