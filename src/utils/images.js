export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Photos live in  public/images/<folder>/<dish-name-slug>.webp
// and are served from /images/<folder>/<dish-name-slug>.webp
// Example: localImages("sheikh-al-mandi")("Chicken Mandi") -> /images/sheikh-al-mandi/chicken-mandi.webp
// Missing photos are fine: the card shows its tan placeholder instead.
export const localImages = (folder, ext = "webp") => (name) =>
  `${import.meta.env.BASE_URL}images/${folder}/${slug(name)}.${ext}`;
