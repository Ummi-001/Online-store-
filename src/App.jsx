import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";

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
      <Navbar cart={cart} addProduct={addProduct} removeProduct={removeProduct} />
      <Routes>
        <Route path="/" element={<Home addProduct={addProduct} />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
