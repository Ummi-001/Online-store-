import cart from "../assets/icons/cart-outline.svg";
import quality from "../assets/icons/quality.svg";
import tag from "../assets/icons/price-tag.svg";
import shield from "../assets/icons/shield-plus.svg";

const services = [
  { icon: cart, title: "Free delivery", text: "No delivery fees on your order." },
  { icon: quality, title: "Quality guarantee", text: "Every device is checked before shipping." },
  { icon: tag, title: "Daily offers", text: "Find new deals on phones and watches." },
  { icon: shield, title: "100% secure payment", text: "Your payment details stay private." },
];

export default function Services() {
  return (
    <section className="services wrap">
      {services.map(service => (
        <div key={service.title}>
          <img src={service.icon} alt="" />
          <div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
