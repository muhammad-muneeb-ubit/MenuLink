import { useEffect, useState } from "react";
import { site } from "../config/site";
import "./FloatingContact.css";

const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" />
  </svg>
);

// position: "right" | "left"      defaultOpen: true to show the card open on load
export default function FloatingContact({ position = "right", defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

if (!site.email && !site.whatsapp && !site.phoneDisplay) return null;

  const waLink = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi! I'd like to get my restaurant menu online.")}`
    : "";

  return (
    <aside className={`fc fc-${position}`} aria-label="Contact">
      {open && (
        <div className="fc-card" role="dialog" aria-label="Contact details">
          <button className="fc-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
          <p className="fc-eyebrow">GET IN TOUCH</p>
          <h3>Let's talk about your menu.</h3>
                    {site.whatsapp && (
            <a className="fc-wa" href={waLink} target="_blank" rel="noopener noreferrer">
              <WaIcon /> WhatsApp
            </a>
          )}
          {site.phoneDisplay && (
            <a className="fc-call" href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`}>
              📞 Call {site.phoneDisplay}
            </a>
          )}
          {site.email && (
            <a className="fc-mail" href={`mailto:${site.email}`}>
              ✉ {site.email}
            </a>
          )}
        </div>
      )}
      <button className="fc-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{open ? "Close" : "Get in touch"}</span>
        <b>{open ? "×" : "↗"}</b>
      </button>
    </aside>
  );
}