import { Link } from "react-router-dom";
import photo from "../assets/sale-phones.png";
import cart from "../assets/icons/cart-outline.svg";
import quality from "../assets/icons/quality.svg";
import tag from "../assets/icons/price-tag.svg";
import shield from "../assets/icons/shield-plus.svg";
import "./About.css";

const services = [
  { icon: cart, title: "Free delivery", text: "Consectetur adipi elit lorem ipsum dolor sit amet." },
  { icon: quality, title: "Quality guarantee", text: "Dolor sit amet orem ipsu mcons ectetur adipi elit." },
  { icon: tag, title: "Daily offers", text: "Amet consectetur adipi elit loreme ipsum dolor sit." },
  { icon: shield, title: "100% secure payment", text: "Rem Lopsum dolor sit amet, consectetur adipi elit." },
];

export default function About() {
  return (
    <main className="about">
      <section className="about-banner">
        <h1>About Us</h1>
        <p><Link to="/">Home</Link> &gt; <span>About Us</span></p>
      </section>

      <section className="about-services about-wrap">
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

      <section className="story about-wrap">
        <div className="story-photo">
          <img src={photo} alt="Phones" />
          <button aria-label="Play video">&#9654;</button>
        </div>
        <div>
          <h2>How was MiniStore found?</h2>
          <p>Risus augue curabitur diam senectus congue velit et. Sed vitae metus nibh sit era. Nulla adipiscing pharetra pellentesque maecenas odio eros at. Et libero vulputate amet duis erat volutpat vitae eget.</p>
          <p>Sed vitae metus nibh sit era. Nulla adipiscing pharetra pellentesque maecenas odio eros at. Quam libero etiam et in ac at quis.</p>
          <Link to="/" className="dark-button">Shop our store</Link>
        </div>
      </section>
    </main>
  );
}
