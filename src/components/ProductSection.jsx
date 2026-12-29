import { useState } from "react";

export default function ProductSection({ id, title, products, addProduct }) {
  const [page, setPage] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? products : products.slice(page, page + 4);

  return (
    <section className="products wrap" id={id}>
      <div className="section-heading">
        <h2>{title}</h2>
        <button onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show less" : "View all"}
        </button>
      </div>
      <div className="product-grid">
        {visible.map(product => (
          <article key={product.name}>
            <div className="photo">
              <img src={product.image} alt={product.name} />
              <button className="dark-button" onClick={() => addProduct(product)}>
                Add to cart
              </button>
            </div>
            <div className="caption">
              <h3>{product.name}</h3>
              <span>${product.price}</span>
            </div>
          </article>
        ))}
      </div>
      {!showAll && (
        <div className="dots">
          {[0, 1].map(number => (
            <button key={number} aria-label={title + " page " + (number + 1)}
              aria-pressed={page === number} onClick={() => setPage(number)} />
          ))}
        </div>
      )}
    </section>
  );
}
