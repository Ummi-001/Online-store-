import { useState } from "react";
import { phones, watches } from "../products";

export default function Search({ addProduct }) {
  const [query, setQuery] = useState("");
  const products = phones.concat(watches);

  const results = products.filter(product => {
    return product.name.toLowerCase().includes(query.toLowerCase().trim());
  });

  return (
    <div>
      <input
        type="search"
        placeholder="Search phones and watches"
        aria-label="Search products"
        value={query}
        onChange={event => setQuery(event.target.value)}
      />

      {results.length === 0 && <p>No products found.</p>}

      {results.map(product => (
        <div className="item" key={product.name}>
          <img src={product.image} alt="" />
          <span>{product.name} - ${product.price}</span>
          <button onClick={() => addProduct(product)}>Add</button>
        </div>
      ))}
    </div>
  );
}
