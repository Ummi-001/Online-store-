import { useState } from "react";
import { Link } from "react-router-dom";
import ProductSection from "../components/ProductSection";
import { phones, watches } from "../products";
import logo from "../assets/logo.png";
import watch from "../assets/hero-watch.png";
import sale from "../assets/sale-phones.png";
import arrow from "../assets/icons/chevron-right.svg";
import cart from "../assets/icons/cart-outline.svg";
import quality from "../assets/icons/quality.svg";
import tag from "../assets/icons/price-tag.svg";
import shield from "../assets/icons/shield-plus.svg";
import "./Home.css";

const services = [
  { icon: cart, title: "Free delivery", text: "No delivery fees on your order." },
  { icon: quality, title: "Quality guarantee", text: "Every device is checked before shipping." },
  { icon: tag, title: "Daily offers", text: "Find new deals on phones and watches." },
  { icon: shield, title: "100% secure payment", text: "Your payment details stay private." },
];

export default function Home({ addProduct }) {
  const [showPhones, setShowPhones] = useState(false);
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);

  function subscribe(event) {
    event.preventDefault();
    localStorage.setItem("miniEmail", email);
    setEmail("");
    setSaved(true);
  }

  return (
    <main className="home">
      <section className="hero">
        <button aria-label="Previous slide" onClick={() => setShowPhones(!showPhones)}>
          <img src={arrow} alt="" />
        </button>
        <div className="wrap banner">
          <div>
            <h1>{showPhones ? "Mobile products" : "Your products are great."}</h1>
            <a className="dark-button" href={showPhones ? "#phones" : "#watches"}>Shop product</a>
          </div>
          <img src={showPhones ? sale : watch} alt={showPhones ? "Phones" : "Smart watch"} />
        </div>
        <button aria-label="Next slide" onClick={() => setShowPhones(!showPhones)}>
          <img src={arrow} alt="" />
        </button>
      </section>

      <section className="services wrap">
        {services.map(service => (
          <div key={service.title}>
            <img src={service.icon} alt="" />
            <div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          </div>
        ))}
      </section>

      <ProductSection id="phones" title="Mobile products" products={phones} addProduct={addProduct} />
      <ProductSection id="watches" title="Smart watches" products={watches} addProduct={addProduct} />

      <section className="sale">
        <div className="wrap banner">
          <div>
            <span>&mdash; 10% off</span>
            <h2>New year sale</h2>
            <a href="#phones" className="dark-button">Shop sale</a>
          </div>
          <img src={sale} alt="Phones on sale" />
        </div>
      </section>

      <section className="newsletter wrap">
        <div>
          <h2>Subscribe us now</h2>
          <p role="status">{saved ? "Email saved on this device. Demo only." : "Get updates on new products and offers."}</p>
        </div>
        <form onSubmit={subscribe}>
          <input type="email" required aria-label="Email address" placeholder="Your email address"
            value={email} onChange={event => setEmail(event.target.value)} />
          <button>Subscribe</button>
        </form>
      </section>

      <footer className="wrap">
        <Link to="/"><img className="logo" src={logo} alt="MiniStore" /></Link>
        <div>
          <h3>Quick links</h3>
          <a href="#top">Home</a>
          <Link to="/about">About Us</Link>
        </div>
        <div>
          <h3>Shop</h3>
          <a href="#phones">Mobile products</a>
          <a href="#watches">Smart watches</a>
        </div>
        <small>&copy; MiniStore. Design by <a href="https://templatesjungle.com/">TemplatesJungle</a></small>
      </footer>
    </main>
  );
}
