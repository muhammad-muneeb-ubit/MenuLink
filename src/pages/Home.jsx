import { Link } from "react-router-dom";
import { restaurants } from "../data/restaurants";
import { site, PLACEHOLDER_EMAIL } from "../config/site";
import "./Home.css";
import FloatingContact from "../components/FloatingContact.jsx";
export default function Home() {
  return (
    <main className="home-page">
      <header className="home-nav">
        <Link className="home-brand" to="/" aria-label="MenuLink home">
          <span className="home-brand-icon">M</span>
          <span>MenuLink</span>
        </Link>
        <nav>
          <a href="#how-it-works">How it works</a>
          <a href="#restaurants">Menus</a>
          <a className="nav-contact" href="#contact">Get in touch</a>
        </nav>
      </header>

      <section className="home-hero">
        <div className="hero-copy">
          <p className="home-eyebrow"><span /> DIGITAL MENUS FOR RESTAURANTS</p>
          <h1>Your menu,<br /><em>one scan</em> away.</h1>
          <p className="home-intro">
            We turn your restaurant menu into a clean, mobile-friendly webpage
            and create a QR code your customers can scan to view it instantly.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#contact">Get your menu online <span>↗</span></a>
            <a className="secondary-action" href="#how-it-works">See how it works <span>↓</span></a>
          </div>
          <div className="hero-proof">
            <span className="proof-check">✓</span>
            No app to install
            <span className="proof-divider">·</span>
            Scan and view
            <span className="proof-divider">·</span>
            Works on mobile
          </div>
        </div>

        <div className="hero-visual" aria-label="Illustration of a customer scanning a restaurant menu QR code">
          <div className="visual-glow" />
          <div className="visual-card menu-paper">
            <div className="paper-top"><span className="paper-monogram">S&S</span><span>EST. 2024</span></div>
            <p className="paper-kicker">FRESH FROM OUR KITCHEN</p>
            <h2>Today's<br /><i>Menu</i></h2>
            <div className="paper-line"><span>Grilled chicken</span><b>Rs. 1,850</b></div>
            <div className="paper-line"><span>Classic pasta</span><b>Rs. 1,650</b></div>
            <div className="paper-line"><span>Garden salad</span><b>Rs. 950</b></div>
            <div className="paper-footer">MADE WITH CARE · SERVED WITH LOVE</div>
          </div>
          <div className="scan-card">
            <div className="fake-qr" aria-hidden="true">
              <span className="qr-corner tl" /><span className="qr-corner tr" /><span className="qr-corner bl" />
              <span className="qr-dots">▦</span>
            </div>
            <div><strong>Scan to view menu</strong><small>Opens directly in your browser</small></div>
          </div>
          <span className="visual-spark spark-one">✳</span>
          <span className="visual-spark spark-two">✳</span>
        </div>
        <div className="hero-bottom-note"><span>01 / SIMPLE FOR RESTAURANTS</span><span>02 / EASY FOR CUSTOMERS</span></div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="home-section-heading">
          <p className="home-eyebrow">STRAIGHTFORWARD BY DESIGN</p>
          <h2>From printed menu<br />to <em>digital in 3 steps.</em></h2>
          <p>We take care of putting your menu online and giving you a QR code to share with customers.</p>
        </div>
        <div className="steps-grid">
          <article className="step-card">
            <span className="step-number">01</span>
            <div className="step-icon">▤</div>
            <h3>Share your menu</h3>
            <p>Send us your existing menu and the restaurant details you want customers to see.</p>
          </article>
          <article className="step-card">
            <span className="step-number">02</span>
            <div className="step-icon">⌘</div>
            <h3>We make it a webpage</h3>
            <p>We turn your menu into a dedicated, mobile-friendly page with its own web address.</p>
          </article>
          <article className="step-card">
            <span className="step-number">03</span>
            <div className="step-icon">▦</div>
            <h3>Get your QR code</h3>
            <p>Customers scan the QR code using their phone camera and open your menu in a browser.</p>
          </article>
        </div>
      </section>

      <section className="menus-section" id="restaurants">
        <div className="menus-heading">
          <div>
            <p className="home-eyebrow">A LOOK AT THE MENUS</p>
            <h2>Explore restaurant<br /><em>menus.</em></h2>
          </div>
          <p>Each restaurant gets its own dedicated menu page and QR code.</p>
        </div>
        <div className="restaurant-cards">
          {restaurants.map((restaurant, index) => (
            <article className="restaurant-card" key={restaurant.slug}>
              <div className={`restaurant-card-art art-${(index % 3) + 1}`}>
                <span className="restaurant-initials">{restaurant.initials}</span>
                <span className="art-label">DIGITAL MENU</span>
              </div>
              <div className="restaurant-card-info">
                <div><span>{restaurant.type}</span><h3>{restaurant.name}</h3></div>
                {restaurant.comingSoon ? (
                  <span className="coming-soon">COMING SOON</span>
                ) : (
                  <Link to={restaurant.slug} aria-label={`View ${restaurant.name} menu`}>VIEW MENU ↗</Link>
                )}
              </div>
              <p className="restaurant-card-description">{restaurant.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="home-eyebrow">LET'S PUT YOUR MENU ONLINE</p>
          <h2>Ready to make<br />your menu <em>scan-ready?</em></h2>
          <p>Have a restaurant? Get in touch and let's turn your menu into a webpage with its own QR code.</p>
        </div>
        <div className="contact-panel">
          <span className="contact-panel-icon">↗</span>
          <h3>Let's talk about your menu.</h3>
          <p>{site.contactNote}</p>
          {site.whatsapp && (
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
              WhatsApp{site.phoneDisplay ? `: ${site.phoneDisplay}` : ""}
            </a>
          )}
          {site.phoneDisplay && <a href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`}>Call {site.phoneDisplay}</a>}
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {site.email === PLACEHOLDER_EMAIL && <small>Replace this placeholder in src/config/site.js.</small>}
        </div>
      </section>

      <footer className="home-footer">
        <Link className="home-brand" to="/"><span className="home-brand-icon">M</span><span>MenuLink</span></Link>
        <p>Restaurant menus, made simple.</p>
        <span>© {new Date().getFullYear()} MenuLink. All rights reserved.</span>
      </footer>
      <FloatingContact />
    </main>
  );
}
