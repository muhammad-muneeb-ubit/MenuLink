import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24, background: "#f7f5ef", color: "#203329" }}>
      <div>
        <h1 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 500, fontSize: 48, margin: 0 }}>Page not found</h1>
        <p style={{ color: "#778078", margin: "12px 0 24px" }}>This menu page doesn’t exist, or it isn’t live yet.</p>
        <Link to="/" style={{ color: "#fff", background: "#203329", padding: "12px 20px", textDecoration: "none", fontSize: 13 }}>Back to home</Link>
      </div>
    </main>
  );
}
