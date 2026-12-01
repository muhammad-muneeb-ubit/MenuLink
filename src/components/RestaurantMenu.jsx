import { useState, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import "./RestaurantMenu.css";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.1.5.1.6-.1l.9-1.100c.2-.3.4-.2.600-.1l1.800.9c.3.1.5.2.5.3.1.2.1.700-.1 1.300z" />
  </svg>
);

const PersonIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
  </svg>
);

/* Image that disappears (showing the placeholder background) if the link is broken */
function Img({ src, alt, ...rest }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (failed || !src) return null;
  return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} {...rest} />;
}

function Card({ item, ordering, qtyOf, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const [vi, setVi] = useState(0);
  const price = item.variants ? item.variants[vi].price : item.price;
  const qty = qtyOf(vi);
  return (
    <div className={`item${selected ? " sel" : ""}`}>
      <div className="thumb">
        <Img src={item.image} alt={item.name} width="600" height="600" />
        {item.spice && <span className="badge sp">{item.spice}</span>}
        {item.tag && <span className="badge tg">{item.tag}</span>}
        {item.serves && (
          <span className="badge sv">
            <PersonIcon />x{item.serves}
          </span>
        )}
      </div>
      <h3>{item.name}</h3>
      <p className={open ? "open" : ""} title="Tap to expand" onClick={() => setOpen(!open)}>
        {item.desc}
      </p>
      {item.variants && (
        <div className="vars">
          {item.variants.map((x, i) => (
            <button key={x.label} className={i === vi ? "on" : ""} onClick={() => setVi(i)}>{x.label}</button>
          ))}
        </div>
      )}
      <div className="price">Rs.{price.toLocaleString()}</div>
      {ordering && (
        <div className="qty">
          {qty ? (
            <>
              <button className="pm" onClick={() => onChange(-1)} aria-label="Remove one">−</button>
              <span>{qty}</span>
              <button className="pm" onClick={() => onChange(1)} aria-label="Add one">+</button>
            </>
          ) : (
            <button className="add" onClick={() => onChange(1)}>Add to Cart</button>
          )}
        </div>
      )}
    </div>
  );
}

export default function RestaurantMenu({ data }) {
  const { name: brand, tagline = [], whatsapp, phoneDisplay, address, links = {}, theme = {}, menu } = data;
  const ordering = Boolean(whatsapp);

  const [cart, setCart] = useState({});
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [addr, setAddr] = useState("");
  const [active, setActive] = useState(slug(menu[0].category));
  const [showTop, setShowTop] = useState(false);
  const rootRef = useRef(null);
  const barRef = useRef(null);

  const lines = Object.values(cart);
  const count = lines.reduce((s, x) => s + x.q, 0);
  const total = lines.reduce((s, x) => s + x.q * x.price, 0);
  const fieldsOk = name.trim() !== "" && addr.trim() !== "";
  const canOrder = count > 0 && fieldsOk;

  const themeVars = {};
  if (theme.primary) themeVars["--tan"] = theme.primary;
  if (theme.primaryDark) themeVars["--tan-d"] = theme.primaryDark;
  if (theme.background) themeVars["--bg"] = theme.background;
  if (theme.hero) themeVars["--hero"] = theme.hero; // optional: colour of the header and category banners

  const change = (base, item, d, vi = 0) =>
    setCart((c) => {
      const v = item.variants ? item.variants[vi] : null;
      const key = v ? `${base}-${vi}` : base;
      const q = (c[key]?.q || 0) + d;
      const next = { ...c };
      if (q <= 0) delete next[key];
      else next[key] = { name: v ? `${item.name} (${v.label})` : item.name, price: v ? v.price : item.price, q };
      return next;
    });

  const q = search.trim().toLowerCase();
  const sections = useMemo(
    () =>
      menu
        .map((c, ci) => ({
          ...c,
          ci,
          items: c.items.map((item, i) => ({ item, i })).filter(({ item }) => !q || item.name.toLowerCase().includes(q)),
        }))
        .filter((c) => c.items.length),
    [menu, q]
  );

  useEffect(() => {
    const prev = document.title;
    document.title = `${brand} – Menu`;
    return () => { document.title = prev; };
  }, [brand]);

  // keep floating buttons above the order bar
  useLayoutEffect(() => {
    const h = ordering && count > 0 && barRef.current ? barRef.current.offsetHeight : 0;
    rootRef.current?.style.setProperty("--barh", h + "px");
  });

  // active tab + back-to-top
  useEffect(() => {
    const onScroll = () => {
      let cur = slug(menu[0].category);
      menu.forEach((c) => {
        const el = document.getElementById(slug(c.category));
        if (el && el.offsetParent && el.getBoundingClientRect().top < 130) cur = slug(c.category);
      });
      setActive(cur);
      setShowTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [menu]);

  useEffect(() => {
    document.querySelector(`[data-tab="${active}"]`)?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [active]);

  const sendOrder = () => {
    if (!canOrder) return;
    const text = lines.map((x) => `• ${x.q} x ${x.name} = Rs ${(x.q * x.price).toLocaleString()}`).join("\n");
    const msg =
      `Assalam o Alaikum! I would like to order from ${brand}:\n\n${text}\n\n` +
      `Total: Rs ${total.toLocaleString()}\n\nName: ${name.trim()}\nAddress / Table no.: ${addr.trim()}`;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  const hasInfo = address || phoneDisplay || links.website || links.maps || links.facebook || links.instagram;

  return (
    <div className="rm" ref={rootRef} style={themeVars}>
      <header className="hero">
        <h1>{brand.toUpperCase()}</h1>
        <div className="orn">◆ ◆ ◆</div>
        <p>
          {tagline.map((t, i) => (
            <span key={i}>{i > 0 && <br />}{t}</span>
          ))}
        </p>
      </header>

      <div className="searchbar">
        <input type="search" placeholder="Search dishes…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <nav className="tabs">
        {menu.map((c) => {
          const id = slug(c.category);
          return (
            <button
              key={id}
              data-tab={id}
              className={active === id ? "on" : ""}
              onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              {c.category}
            </button>
          );
        })}
      </nav>

      <main>
        {sections.map((c) => (
          <section key={c.category} id={slug(c.category)}>
            <div className="cat">
              <h2>{c.category}</h2>
              <div className="cimg">
                <Img src={c.image} alt="" width="300" height="300" />
              </div>
            </div>
            <div className="grid">
              {c.items.map(({ item, i }) => {
                const base = `${c.ci}-${i}`;
                const qtyOf = (vi) => cart[item.variants ? `${base}-${vi}` : base]?.q || 0;
                const selected = item.variants ? item.variants.some((_, v) => cart[`${base}-${v}`]) : Boolean(cart[base]);
                return (
                  <Card key={base} item={item} ordering={ordering} qtyOf={qtyOf} selected={selected} onChange={(d, vi) => change(base, item, d, vi)} />
                );
              })}
            </div>
          </section>
        ))}
        {sections.length === 0 && <p style={{ textAlign: "center", margin: "40px 0" }}>No dishes found.</p>}
      </main>

      {hasInfo && (
        <div className="info">
          <div>
            <h2>Visit Us</h2>
            {address && <p>📍 {address}</p>}
            {phoneDisplay && <p>📞 <a href={`tel:${phoneDisplay.replace(/\s/g, "")}`}>{phoneDisplay}</a></p>}
            {links.website && (
              <p>🌐 <a href={links.website} target="_blank" rel="noopener noreferrer">{links.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a></p>
            )}
            <div className="links">
              {links.maps && <a href={links.maps} target="_blank" rel="noopener noreferrer">Directions</a>}
              {links.facebook && <a className="alt" href={links.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>}
              {links.instagram && <a className="alt" href={links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
            </div>
          </div>
        </div>
      )}
      <footer>© {brand}</footer>

      {ordering && (
        <a className="fab wa" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <WaIcon />
        </a>
      )}
      {showTop && (
        <button className="fab up" style={{ display: "flex" }} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          ↑
        </button>
      )}

      {ordering && (
        <div className={`bar${count > 0 ? " show" : ""}`} ref={barRef}>
          <div className="list">
            {lines.map((x) => (
              <div key={x.name}>
                <span>{x.q} × {x.name}</span>
                <span>Rs {(x.q * x.price).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="sum">
            <span>{count} {count === 1 ? "item" : "items"}</span>
            <span>Total: <b>Rs {total.toLocaleString()}</b></span>
          </div>
          <div className="fields">
            <input type="text" placeholder="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="text" placeholder="Address / Table no." autoComplete="street-address" value={addr} onChange={(e) => setAddr(e.target.value)} />
          </div>
          {!fieldsOk && <div className="hint">Enter your name and address / table no. to order</div>}
          <button className="wa-btn" disabled={!canOrder} onClick={sendOrder}>
            <WaIcon /> Complete Order on WhatsApp
          </button>
        </div>
      )}
    </div>
  );
}
