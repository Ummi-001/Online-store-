import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Search from "./Search";
import Cart from "./Cart";
import logo from "../assets/logo.png";
import search from "../assets/icons/search.svg";
import bag from "../assets/icons/cart.svg";
import user from "../assets/icons/user.svg";
import "./Navbar.css";

export default function Navbar({ cart, addProduct, removeProduct }) {
  const [panel, setPanel] = useState("");
  const [name, setName] = useState("");

  function closePanel() {
    setPanel("");
  }

  return (
    <header id="top" className="store-header">
      <Link to="/" onClick={closePanel}>
        <img src={logo} alt="MiniStore" className="logo" />
      </Link>

      <nav>
        <NavLink to="/" onClick={closePanel}>Home</NavLink>
        <NavLink to="/about" onClick={closePanel}>About Us</NavLink>
      </nav>

      <div className="tools">
        <button onClick={() => setPanel("Search")}>
          <img src={search} alt="Search" />
        </button>
        <button onClick={() => setPanel("Profile")}>
          <img src={user} alt="Profile" />
        </button>
        <button onClick={() => setPanel("Cart")}>
          <img src={bag} alt="Cart" />
          <span aria-live="polite">({cart.length})</span>
        </button>
      </div>

      {panel !== "" && (
        <section className="panel">
          <button className="close" onClick={closePanel} aria-label="Close">&times;</button>
          <h2>{panel}</h2>

          {panel === "Search" && <Search addProduct={addProduct} />}
          {panel === "Cart" && <Cart cart={cart} removeProduct={removeProduct} />}

          {panel === "Profile" && (
            <div>
              <label htmlFor="name">Your name</label>
              <input id="name" value={name} onChange={event => setName(event.target.value)} />
              {name !== "" && <p>Hello, {name}!</p>}
            </div>
          )}
        </section>
      )}
    </header>
  );
}
