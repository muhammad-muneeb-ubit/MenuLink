import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import MenuPage from "./pages/MenuPage.jsx";
import NotFound from "./pages/NotFound.jsx";
import { restaurants } from "./data/restaurants";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* one route per restaurant that has a menu, generated from the registry */}
        {restaurants
          .filter((r) => r.load)
          .map((r) => (
            <Route key={r.slug} path={r.slug} element={<MenuPage restaurant={r} />} />
          ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
