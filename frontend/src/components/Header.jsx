import "./header.css";

export default function Header() {
  return (
    <header className="hero" id="home">
      <div className="hero-content">
        <h1>
          Experience the future <br />
          of Pharma Manufacturing.
        </h1>

        <p>
          Plan, execute, and optimize every batch. Deliver On Time In Full
          with AI-powered pharma manufacturing & compliance intelligence.
        </p>

        {/* <button className="hero-btn" onClick={() => scrollToSection("tracker")}>
         CLEEN TRACKER
        </button> */}
      </div>
    </header>
  );
}
