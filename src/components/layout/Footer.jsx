function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <span>© {year} — Servicios Informáticos</span>
        <span>Villa Constitución, Santa Fe</span>
      </div>
    </footer>
  );
}

export default Footer;
