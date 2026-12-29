import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import search from "../assets/icons/search.svg";
import bag from "../assets/icons/cart.svg";
import user from "../assets/icons/user.svg";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header id="top" className="store-header">
      <img src={logo} alt="MiniStore" className="logo" />

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
      </nav>

      <div className="tools">
        <img src={search} alt="" />
        <img src={user} alt="" />
        <img src={bag} alt="" />
      </div>
    </header>
  );
}
