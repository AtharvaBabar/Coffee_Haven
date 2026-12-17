import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ShoppingBag, Coffee } from "lucide-react";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  return (
    <nav className="navbar">
      {/* Coffee Haven branding */}
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        <span className="nav-logo-icon">
          <Coffee size={25} />
        </span>

        <span className="nav-logo-text">
          Coffee <strong>Haven</strong>
        </span>
      </Link>

      {/* Navigation links */}
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <NavLink to="/" onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/about" onClick={closeMenu}>
          About
        </NavLink>

        <NavLink to="/menu" onClick={closeMenu}>
          Menu
        </NavLink>

        <NavLink to="/contact" onClick={closeMenu}>
          Contact
        </NavLink>

        {!isAuthenticated ? (
          <>
            <NavLink to="/login" onClick={closeMenu}>
              Login
            </NavLink>

            <Link
              to="/register"
              className="nav-register-link"
              onClick={closeMenu}
            >
              Create Account
            </Link>
          </>
        ) : (
          <div className="nav-user-actions">
            {/* Show dashboard link only to administrators */}
            {user?.role === "admin" && (
              <NavLink to="/admin" onClick={closeMenu}>
                Admin Dashboard
              </NavLink>
            )}

            <NavLink to="/my-orders" onClick={closeMenu}>
              My Orders
            </NavLink>

            <NavLink to="/profile" onClick={closeMenu}>
              My Profile
            </NavLink>

            <span className="nav-user-greeting">Hi, {user.name}</span>

            <button
              type="button"
              className="nav-logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Cart and mobile menu */}
      <div className="nav-actions">
        <Link
          to="/cart"
          className="nav-cart"
          aria-label={`Shopping cart with ${cartCount} items`}
          onClick={closeMenu}
        >
          <ShoppingBag size={21} />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>

        <button
          className="mobile-menu-btn"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
