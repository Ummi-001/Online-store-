export default function Newsletter() {
  return (
    <section className="newsletter wrap">
      <div>
        <h2>Subscribe for updates</h2>
        <p>Get the latest product news and offers.</p>
      </div>
      <div className="email-box">
        <input disabled type="email" placeholder="Your email address" aria-label="Email address" />
        <button disabled>Subscribe</button>
      </div>
    </section>
  );
}
