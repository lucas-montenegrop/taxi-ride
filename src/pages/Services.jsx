import { Link } from "react-router-dom";

const services = [
  { name: "Standard", desc: "Everyday rides for 1–3 passengers." },
  { name: "XL", desc: "More space for 4–6 passengers." },
  { name: "Luxury", desc: "Premium vehicles for special occasions." },
  { name: "Airport", desc: "Scheduled pickups with flight-friendly timing." },
  { name: "Package", desc: "Send small packages across town quickly." },
];

export default function Services() {
  return (
    <section className="card">
      <h1>Services</h1>
      <p className="lead">Choose the ride that matches your needs.</p>

      <div className="grid">
        {services.map((s) => (
          <div className="miniCard" key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
            <Link className="textLink" to="/book">Book {s.name} →</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
