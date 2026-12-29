import { HashLink } from "react-router-hash-link";
import Services from "../components/Services";
import photo from "../assets/about.jpg";
import "./About.css";

export default function About() {
  return (
    <main className="about">
      <section className="about-banner">
        <h1>About Us</h1>
        <p><HashLink to="/#top">Home</HashLink> &gt; <span>About Us</span></p>
      </section>

      <Services />

      <section className="story wrap">
        <img src={photo} alt="A smart watch, phone and laptop on a desk" />
        <div>
          <h2>How did MiniStore start?</h2>
          <p>We started MiniStore with a simple idea. Choosing a new phone or watch should be easy, even if you don't follow every new release.</p>
          <p>We bring a small selection of phones and smart watches together in one place. You can browse the collection, compare prices and add your favourites to your cart.</p>
          <HashLink to="/#phones" className="dark-button">Shop our store</HashLink>
        </div>
      </section>
    </main>
  );
}
