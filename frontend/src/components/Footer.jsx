import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <h3>CLEEN</h3>
          <p>
            Modern equipment tracking for pharmaceutical manufacturing.
          </p>
        </div>

        <div className="footer-right">
          <a href="#tracker">CLEEN Tracker</a>
          <a href="#about">About Us</a>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} CLEEN. All rights reserved.
      </div>
    </footer>
  );
}
