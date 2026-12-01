# MenuLink

One React app:
- `/` – your branding + contact page
- `/sheikh-al-mandi`, `/jirgah-menu`, `/saffron-stone` – one static menu page per restaurant, each with its own theme
- No backend, no database. Orders open WhatsApp with the order already written.

## Run it
```
npm i
npm run dev        # http://localhost:5173
npm run build      # outputs /dist
```

## 1. Your branding and contact details
Edit `src/config/site.js` (email, phone, WhatsApp). The page design is in `src/pages/Home.jsx` and `Home.css`.

## 2. Add a restaurant
1. Copy `src/data/restaurants/_template.js` to `my-restaurant.js` and fill it in (menu, prices, WhatsApp number, theme colours).
2. Add one entry in `src/data/restaurants/index.js`:
   `{ slug: "/my-restaurant", name: "...", type: "Restaurant menu", initials: "MR", description: "...", load: () => import("./my-restaurant.js") }`
3. Done: the route and the card on the home page appear automatically. Remove `comingSoon: true` to make a card clickable.

Theme per restaurant (in its data file):
`theme: { primary, primaryDark, background, hero }`
(`hero` = header and category banner colour, optional.)

Size options (S/M/L) are supported through `legacyMenu(..., { groupSizes: true })` – see `jirgah.js`.

## 3. Photos
Put `.webp` files (about 600x600, under 60 KB) in `public/images/<restaurant>/`, named after the dish.
Each folder has a `README.txt` with the exact file names. A missing photo shows a placeholder.
(Or set `image: "https://..."` on a dish.)

## 4. Deploy
Any static host. It must send every URL to `index.html`:
- Netlify: `public/_redirects` does it
- Vercel: `vercel.json` does it
- Cloudflare Pages: nothing needed
Do not change a restaurant's slug after printing its QR code.
