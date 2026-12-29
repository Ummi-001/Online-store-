import { HashLink } from "react-router-hash-link";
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
        <HashLink to="/#top">Home</HashLink>
        <HashLink to="/about#top">About Us</HashLink>
      </div>
      <div>
        <h3>Shop</h3>
        <HashLink to="/#phones">Mobile phones</HashLink>
        <HashLink to="/#watches">Smart watches</HashLink>
      </div>
      <div>
        <h3>Stay updated</h3>
        <a href="#newsletter">Join our newsletter</a>
      </div>
      <small>&copy; MiniStore. Design by <a href="https://templatesjungle.com/">TemplatesJungle</a></small>
    </footer>
  );
}
