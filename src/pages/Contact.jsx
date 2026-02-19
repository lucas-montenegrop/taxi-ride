export default function Contact() {
  return (
    <section className="card">
      <h1>Contact</h1>
      <p className="lead">Questions, feedback, or support? Reach us here.</p>

      <div className="grid">
        <div className="miniCard">
          <h3>Customer Support</h3>
          <p>Email: support@bookataxi.com</p>
          <p>Phone: (555) 555-5555</p>
        </div>
        <div className="miniCard">
          <h3>Business Inquiries</h3>
          <p>Email: partnerships@bookataxi.com</p>
          <p>Hours: Mon–Fri, 9am–6pm</p>
        </div>
        <div className="miniCard">
          <h3>Head Office</h3>
          <p>123 Main Street</p>
          <p>New York, NY</p>
        </div>
      </div>

      <p className="muted">
        (This is a front-end starter. You can later connect this page to a backend or a form service.)
      </p>
    </section>
  );
}
