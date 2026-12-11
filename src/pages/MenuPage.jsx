import { useEffect, useState } from "react";
import RestaurantMenu from "../components/RestaurantMenu.jsx";
import RestaurantMenuList from "../components/RestaurantMenuList.jsx";  // same folder as RestaurantMenu.jsx


// Loads one restaurant's data file on demand, then shows its menu.
export default function MenuPage({ restaurant }) {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setData(null);
    setFailed(false);
    restaurant.load().then(
      (m) => alive && setData(m.default),
      () => alive && setFailed(true)
    );
    return () => { alive = false; };
  }, [restaurant]);

  if (failed) return <p style={{ textAlign: "center", padding: "80px 20px" }}>Could not load the menu. Please refresh.</p>;
  if (!data) return <p style={{ textAlign: "center", padding: "80px 20px", color: "#777" }}>Loading menu…</p>;
  return data.layout === "list"
  ? <RestaurantMenuList data={data} />
  : <RestaurantMenu data={data} />;
}
