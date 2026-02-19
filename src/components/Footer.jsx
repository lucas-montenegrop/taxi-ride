export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footerInner">
        <p>© {year} Book_A_Taxi. All rights reserved.</p>
        <p className="muted">Fast pickups • Transparent pricing • 24/7 support</p>
      </div>
    </footer>
  );
}
