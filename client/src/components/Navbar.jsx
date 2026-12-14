import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Coffee, ArrowRight, Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile navigation after selecting a page.
  const closeMenu = () => setMenuOpen(false);

  // Apply the active class to the current page link.
  const getLinkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <header className="navbar">
      <NavLink to="/" className="brand" onClick={closeMenu}>
        <Coffee size={27} strokeWidth={1.7} />
        <span>Coffee Haven</span>
      </NavLink>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <NavLink to="/" end className={getLinkClass} onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/menu" className={getLinkClass} onClick={closeMenu}>
          Menu
        </NavLink>
        <NavLink to="/about" className={getLinkClass} onClick={closeMenu}>
          About Us
        </NavLink>
        <NavLink to="/contact" className={getLinkClass} onClick={closeMenu}>
          Contact
        </NavLink>
      </nav>

      <NavLink to="/menu" className="nav-cta">
        Explore Menu <ArrowRight size={16} />
      </NavLink>

      <button
        className="mobile-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </header>
  );
}

export default Navbar;
