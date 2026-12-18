import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">Saffron Street</span>
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/reservations">Reservations</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;