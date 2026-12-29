import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";

function ScrollToSection() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return null;
}

export default function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("miniCart") || "[]"));

  useEffect(() => {
    localStorage.setItem("miniCart", JSON.stringify(cart));
  }, [cart]);

  function addProduct(product) {
    setCart([...cart, product]);
  }

  function removeProduct(index) {
    setCart(cart.filter((item, position) => position !== index));
  }

  return (
    <BrowserRouter>
      <ScrollToSection />
      <Navbar cart={cart} addProduct={addProduct} removeProduct={removeProduct} />
      <Routes>
        <Route path="/" element={<Home addProduct={addProduct} />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Newsletter />
      <Footer />
    </BrowserRouter>
  );
}
