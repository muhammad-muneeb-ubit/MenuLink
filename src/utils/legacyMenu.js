// Converts the old single-page format  { "Category": [["Name", "Description", price], ...] }
// into the format RestaurantMenu uses:
//  - pulls spice / serving badges out of the description
//  - a description that is just "New" becomes a "New" tag
//  - with { groupSizes: true }, rows named "Fries (S)", "Fries (M)", "Fries (L)" become ONE card
//    with S / M / L buttons
function parse(desc) {
  let d = desc, spice = "", serves = "", m;
  if ((m = d.match(/^(?:🌶\uFE0F? )?(Non spicy|Spicy|Light spicy|Normal spicy|Hot sweet|Cold sweet)(?: · )?/i))) {
    spice = m[1]; d = d.slice(m[0].length);
  }
  if ((m = d.match(/^(\d+(?:–\d+)?) persons?(?: serving)?(?: · )?/))) {
    serves = m[1]; d = d.slice(m[0].length);
  } else if ((m = d.match(/(?: · )?(\d+(?:–\d+)?) persons?(?: serving)?$/))) {
    serves = m[1]; d = d.slice(0, m.index);
  }
  return [spice, serves, d];
}

export function legacyMenu(menuObject, img, { groupSizes = false } = {}) {
  return Object.entries(menuObject).map(([category, rows]) => {
    const items = [];
    rows.forEach(([name, desc = "", price]) => {
      let tag = "";
      if (desc.trim().toLowerCase() === "new") { tag = "New"; desc = ""; }
      const [spice, serves, text] = parse(desc);
      const extra = { ...(spice && { spice }), ...(serves && { serves }), ...(text && { desc: text }), ...(tag && { tag }) };

      const sz = groupSizes && name.match(/^(.*) \(([SML])\)$/);
      if (sz) {
        const [, base, label] = sz;
        const prev = items.find((x) => x.name === base && x.variants && x.desc === extra.desc);
        if (prev) { prev.variants.push({ label, price }); return; }
        items.push({ name: base, price, variants: [{ label, price }], ...extra, image: img(base) });
        return;
      }
      items.push({ name, price, ...extra, image: img(name) });
    });
    return { category, image: img(`cat-${category}`), items };
  });
}
