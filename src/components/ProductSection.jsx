export default function ProductSection({ title, products }) {
  return (
    <section className="products wrap">
      <div className="section-heading">
        <h2>{title}</h2>
        <button disabled>View all</button>
      </div>

      <div className="product-grid">
        {products.slice(0, 4).map(product => (
          <article key={product.name}>
            <div className="photo">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="caption">
              <h3>{product.name}</h3>
              <span>${product.price}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
