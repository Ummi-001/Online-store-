import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { phones, watches } from "../products";
import logo from "../assets/logo.png";
import search from "../assets/icons/search.svg";
import bag from "../assets/icons/cart.svg";
import user from "../assets/icons/user.svg";
import "./Navbar.css";

export default function Navbar({ cart, addProduct, removeProduct }) {
  const dialog = useRef(null);
  const [panel, setPanel] = useState("");
  const [query, setQuery] = useState("");
  const [name, setName] = useState(localStorage.getItem("miniName") || "");
  const results = [...phones, ...watches].filter(product =>
    product.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  function openPanel(title) {
    setPanel(title);
    dialog.current.showModal();
  }

  function saveName(event) {
    event.preventDefault();
    localStorage.setItem("miniName", name.trim());
    dialog.current.close();
  }

  return (
    <header id="top" className="store-header">
      <Link to="/"><img src={logo} alt="MiniStore" className="logo" /></Link>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
      </nav>
      <div className="tools">
        <button onClick={() => openPanel("Search")}><img src={search} alt="Search" /></button>
        <button onClick={() => openPanel("Profile")}><img src={user} alt="Profile" /></button>
        <button onClick={() => openPanel("Cart")}>
          <img src={bag} alt="Cart" />
          <span aria-live="polite">({cart.length})</span>
        </button>
      </div>

      <dialog ref={dialog} aria-labelledby="panel-title">
        <button className="close" aria-label="Close" onClick={() => dialog.current.close()}>&times;</button>
        <h2 id="panel-title">{panel}</h2>
        {panel === "Profile" && (
          <form onSubmit={saveName}>
            <label>Display name on this device
              <input value={name} onChange={event => setName(event.target.value)} />
            </label>
            <button className="dark-button">Save</button>
          </form>
        )}
        {panel === "Search" && (
          <input type="search" aria-label="Search products" placeholder="Search phones and watches"
            value={query} onChange={event => setQuery(event.target.value)} />
        )}
        {panel !== "Profile" && (panel === "Cart" ? cart : results).map((item, index) => (
          <div className="item" key={index}>
            <img src={item.image} alt="" />
            <span>{item.name} &middot; ${item.price}</span>
            {panel === "Cart" ?
              <button onClick={() => removeProduct(index)}>Remove</button> :
              <button onClick={() => addProduct(item)}>Add ({cart.filter(p => p.name === item.name).length})</button>}
          </div>
        ))}
        {panel === "Search" && results.length === 0 && <p>No products found.</p>}
        {panel === "Cart" && (cart.length === 0 ?
          <p>Your cart is empty.</p> :
          <strong>Total: ${cart.reduce((total, item) => total + item.price, 0)}</strong>)}
      </dialog>
    </header>
  );
}
