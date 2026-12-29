export default function Cart({ cart, removeProduct }) {
  let total = 0;

  cart.forEach(product => {
    total = total + product.price;
  });

  if (cart.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  return (
    <div>
      {cart.map((product, index) => (
        <div className="item" key={index}>
          <img src={product.image} alt="" />
          <span>{product.name} - ${product.price}</span>
          <button onClick={() => removeProduct(index)}>Remove</button>
        </div>
      ))}
      <strong>Total: ${total}</strong>
    </div>
  );
}
