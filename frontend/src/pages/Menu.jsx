import { useEffect, useState } from "react";
import DishCard from "../components/DishCards";


const CATEGORY_ORDER = ["Starters", "Mains", "Sides", "Desserts", "Drinks"];

function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [vegOnly, setVegOnly] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/menu")
      .then((response) => response.json())
      .then((data) => setMenu(data))
      .catch(() => setError("Could not load the menu. Please try again later."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading menu…</p>;
  if (error) return <p className="error">{error}</p>;

  const visibleDishes = vegOnly ? menu.filter((item) => item.vegetarian) : menu;

  return (
    <section>
      <div className="menu-top">
        <h1>Our menu</h1>
        <label className="veg-filter">
          <input type="checkbox" checked={vegOnly} onChange={(event) => setVegOnly(event.target.checked)} />
          Vegetarian only
        </label>
      </div>

      {CATEGORY_ORDER.map((category) => {
        const dishes = visibleDishes.filter((item) => item.category === category);
        if (dishes.length === 0) return null;

        return (
          <div key={category} className="menu-category">
            <h2>{category}</h2>
            <div className="menu-grid">
              {dishes.map((item) => (
               <DishCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default Menu;