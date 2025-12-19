import "./navbar.css";

export default function Navbar() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      {/* Left: Logo */}
      <div className="navbar-left">
        <img
          src="https://cdn.prod.website-files.com/67ac6107a20267663269af6d/67ac6107a20267663269b40a_Leucine%20_%20Logo%20black.svg"
          alt="Leucine Logo"
          className="logo"
        />
      </div>

      {/* Right: Menu */}
      <div className="navbar-right">
        <button onClick={() => scrollToSection("tracker")}>
          CLEEN Tracker
        </button>
        <button onClick={() => scrollToSection("about")}>
          About Us
        </button>
      </div>
    </nav>
  );
}
