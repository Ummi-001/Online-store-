import { useState } from "react";
import Services from "../components/Services";
import ProductSection from "../components/ProductSection";
import { phones, watches } from "../products";
import watch from "../assets/hero-watch.png";
import sale from "../assets/sale-phones.png";
import arrow from "../assets/icons/chevron-right.svg";
import "./Home.css";

export default function Home({ addProduct }) {
  const [showPhones, setShowPhones] = useState(false);

  return (
    <main className="home">
      <section className="hero">
        <button aria-label="Previous slide" onClick={() => setShowPhones(!showPhones)}>
          <img src={arrow} alt="" />
        </button>
        <div className="wrap banner">
          <div>
            <h1>{showPhones ? "Mobile products" : "Your products are great."}</h1>
            <a className="dark-button" href={showPhones ? "#phones" : "#watches"}>Shop now</a>
          </div>
          <img src={showPhones ? sale : watch} alt={showPhones ? "Phones" : "Smart watch"} />
        </div>
        <button aria-label="Next slide" onClick={() => setShowPhones(!showPhones)}>
          <img src={arrow} alt="" />
        </button>
      </section>

      <Services />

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
    </main>
  );
}
