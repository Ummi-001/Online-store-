import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";

export default function App() {
  const [cart, setCart] = useState([]);

  function addProduct(product) {
    setCart(cart.concat(product));
  }

  function removeProduct(index) {
    const remainingProducts = cart.filter((product, position) => position !== index);
    setCart(remainingProducts);
  }

  return (
    <BrowserRouter>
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
