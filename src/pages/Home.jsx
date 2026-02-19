import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="card">
      <h1>Book a taxi in minutes.</h1>
      <p className="lead">
        Reliable rides across the city—choose a service, enter pickup & drop-off, and you’re set.
      </p>

      <div className="ctaRow">
        <Link className="btn" to="/book">Book a Ride</Link>
        <Link className="btn secondary" to="/services">View Services</Link>
      </div>

      <div className="grid">
        <div className="miniCard">
          <h3>Quick booking</h3>
          <p>Simple form + instant confirmation UI.</p>
        </div>
        <div className="miniCard">
          <h3>Multiple services</h3>
          <p>Standard, XL, Luxury, Airport, and Package delivery.</p>
        </div>
        <div className="miniCard">
          <h3>Secure contact</h3>
          <p>Contact page ready for future backend integration.</p>
        </div>
      </div>
    </section>
  );
}
