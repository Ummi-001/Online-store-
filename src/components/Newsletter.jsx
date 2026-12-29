import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("Get the latest product news and offers.");

  function subscribe(event) {
    event.preventDefault();
    setMessage("Thanks for your interest! This demo does not send emails.");
    setEmail("");
  }

  return (
    <section id="newsletter" className="newsletter wrap">
      <div>
        <h2>Subscribe for updates</h2>
        <p role="status">{message}</p>
      </div>
      <form onSubmit={subscribe}>
        <input
          type="email"
          required
          aria-label="Email address"
          placeholder="Your email address"
          value={email}
          onChange={event => setEmail(event.target.value)}
        />
        <button>Subscribe</button>
      </form>
    </section>
  );
}
