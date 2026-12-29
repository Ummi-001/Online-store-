import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="wrap">
      <div>
        <img className="logo" src={logo} alt="MiniStore" />
        <p>Shop phones and smart watches for everyday use.</p>
      </div>
      <div>
        <h3>Quick links</h3>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
      </div>
      <div>
        <h3>Shop</h3>
        <p>Mobile phones</p>
        <p>Smart watches</p>
      </div>
      <div>
        <h3>Stay updated</h3>
        <p>Join our newsletter</p>
      </div>
      <small>&copy; MiniStore. Design by TemplatesJungle</small>
    </footer>
  );
}
