import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);

  function subscribe(event) {
    event.preventDefault();
    localStorage.setItem("miniEmail", email);
    setEmail("");
    setSaved(true);
  }

  return (
    <section id="newsletter" className="newsletter wrap">
      <div>
        <h2>Subscribe for updates</h2>
        <p role="status">{saved ? "Email saved on this device. Demo only." : "Get the latest product news and offers."}</p>
      </div>
      <form onSubmit={subscribe}>
        <input type="email" required aria-label="Email address" placeholder="Your email address"
          value={email} onChange={event => setEmail(event.target.value)} />
        <button>Subscribe</button>
      </form>
    </section>
  );
}
