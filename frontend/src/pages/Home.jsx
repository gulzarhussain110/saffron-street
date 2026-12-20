import { useEffect, useState } from "react";
import { Link } from "react-router";

import DishCard from "../components/DishCards";

function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/menu")
      .then((response) => response.json())
      .then((data) => setFeatured(data.slice(0, 3)))
      .catch(() => setFeatured([]));
  }, []);

  return (
    <>
      <section className="hero">
        <h1>Saffron Street</h1>
        <p>Karachi street food, cooked fresh in Cottbus.</p>
        <div className="hero-buttons">
          <Link to="/reservations" className="btn btn-primary">Book a table</Link>
          <span > </span><Link to="/menu" className="btn btn-secondary">See the menu</Link>
        </div>
      </section>

      {featured.length > 0 && (
        <section>
          <h2>Guest favourites</h2>
          <div className="menu-grid">
            {featured.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      <section className="info-grid">
        <div className="info-box">
          <h3>Opening hours</h3>
          <p>
            Tuesday – Sunday: 12:00 – 22:00
            <br />
            Monday: closed
          </p>
        </div>
        <div className="info-box">
          <h3>Find us</h3>
          <p>
            Saffron Street (fictional restaurant)
            <br />
            Cottbus, Germany
          </p>
        </div>
      </section>
    </>
  );
}

export default Home;