import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingBag,
  Coffee,
  UserCircle,
  ChevronDown,
  Package,
  LayoutDashboard,
  LogOut,
  User,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const { cartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  const closeMenu = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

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

      {/* Main navigation links */}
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

        {/* Account options for logged-out visitors */}
        {!isAuthenticated ? (
          <div className="nav-guest-actions">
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
          </div>
        ) : (
          /* Account dropdown for logged-in users */
          <div className="nav-account">
            <button
              type="button"
              className="nav-account-btn"
              onClick={() => setAccountOpen(!accountOpen)}
              aria-expanded={accountOpen}
              aria-label="Open account menu"
            >
              <UserCircle size={21} />
              <span className="nav-account-name">{user?.name}</span>
              <ChevronDown size={16} />
            </button>

            {accountOpen && (
              <div className="nav-account-dropdown">
                <div className="nav-account-heading">
                  <strong>{user?.name}</strong>
                  <span>{user?.email}</span>
                </div>

                {/* Admin-only dashboard link */}
                {user?.role === "admin" && (
                  <NavLink to="/admin" onClick={closeMenu}>
                    <LayoutDashboard size={17} />
                    Admin Dashboard
                  </NavLink>
                )}

                <NavLink to="/my-orders" onClick={closeMenu}>
                  <Package size={17} />
                  My Orders
                </NavLink>

                <NavLink to="/profile" onClick={closeMenu}>
                  <User size={17} />
                  My Profile
                </NavLink>

                <button
                  type="button"
                  className="nav-account-logout"
                  onClick={handleLogout}
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Cart and mobile navigation controls */}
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
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
