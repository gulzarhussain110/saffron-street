import { useEffect, useState } from "react";

function Menu() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/menu")
      .then((response) => response.json())
      .then((data) => setMenu(data));
  }, []);

  return (
    <section>
      <h1>Our menu</h1>
      <ul>
        {menu.map((item) => (
          <li key={item.id}>
            {item.name} – €{item.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Menu;