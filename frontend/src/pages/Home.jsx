import { Link } from "react-router";

function Home() {
  return (
    <section>
      <h1>Welcome to Saffron Street</h1>
      <p>Pakistani street food, made fresh every day.</p>
      <Link to="/menu">See our menu</Link> · <Link to="/reservations">Book a table</Link>
    </section>
  );
}

export default Home;