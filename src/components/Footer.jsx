import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="wrap">
      <div>
        <Link to="/"><img className="logo" src={logo} alt="MiniStore" /></Link>
        <p>Shop phones and smart watches for everyday use.</p>
      </div>
      <div>
        <h3>Quick links</h3>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
      </div>
      <div>
        <h3>Shop</h3>
        <Link to="/#phones">Mobile phones</Link>
        <Link to="/#watches">Smart watches</Link>
      </div>
      <div>
        <h3>Stay updated</h3>
        <a href="#newsletter">Join our newsletter</a>
      </div>
      <small>&copy; MiniStore. Design by <a href="https://templatesjungle.com/">TemplatesJungle</a></small>
    </footer>
  );
}
