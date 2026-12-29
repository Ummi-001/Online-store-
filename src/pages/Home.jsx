import Services from "../components/Services";
import ProductSection from "../components/ProductSection";
import { phones, watches } from "../products";
import watch from "../assets/hero-watch.png";
import sale from "../assets/sale-phones.png";
import arrow from "../assets/icons/chevron-right.svg";
import "./Home.css";

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <button disabled aria-hidden="true">
          <img src={arrow} alt="" />
        </button>
        <div className="wrap banner">
          <div>
            <h1>Your products are great.</h1>
            <span className="dark-button">Shop now</span>
          </div>
          <img src={watch} alt="Smart watch" />
        </div>
        <button disabled aria-hidden="true">
          <img src={arrow} alt="" />
        </button>
      </section>

      <Services />

      <ProductSection title="Mobile products" products={phones} />
      <ProductSection title="Smart watches" products={watches} />

      <section className="sale">
        <div className="wrap banner">
          <div>
            <span>&mdash; 10% off</span>
            <h2>New year sale</h2>
            <span className="dark-button">Shop sale</span>
          </div>
          <img src={sale} alt="Phones on sale" />
        </div>
      </section>
    </main>
  );
}
