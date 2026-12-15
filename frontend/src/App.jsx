import { useEffect, useState } from "react";

function App() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/menu")
      .then((response) => response.json())
      .then((data) => setMenu(data));
  }, []);

  return (
    <div>
      <h1>Saffron Street</h1>
      <h2>Our menu</h2>
      <ul>
        {menu.map((item) => (
          <li key={item.id}>
            {item.name} – €{item.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;