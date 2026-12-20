import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Coffee } from "lucide-react";

import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import MyOrdersPage from "./pages/MyOrdersPage";
import ProfilePage from "./pages/ProfilePage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminRoute from "./components/AdminRoute";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import AdminProductsPage from "./pages/AdminProductsPage";
import AdminMessagesPage from "./pages/AdminMessagesPage";
import AdminCustomersPage from "./pages/AdminCustomersPage";

// Initial loading screen for the first application visit.
function InitialLoader() {
  return (
    <div
      className="initial-loader"
      role="status"
      aria-label="Loading Coffee Haven"
    >
      <div className="loader-content">
        {/* Animated coffee cup */}
        <div className="loader-coffee">
          <span className="coffee-steam steam-one"></span>
          <span className="coffee-steam steam-two"></span>
          <span className="coffee-steam steam-three"></span>

          <Coffee size={58} strokeWidth={1.4} />
        </div>

        <h2 className="loader-logo">
          Coffee <strong>Haven</strong>
        </h2>

        <p className="loader-message">Brewing your experience...</p>

        {/* Animated loading indicator */}
        <div className="loader-progress">
          <span></span>
        </div>
      </div>
    </div>
  );
}

// Scroll to top whenever the page changes.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [fadeLoader, setFadeLoader] = useState(false);
  const [showApp, setShowApp] = useState(false);

  // Show the splash screen only on the initial application mount.
  useEffect(() => {
    // Begin the transition after 0.8 seconds.
const fadeTimer = setTimeout(() => {
  setFadeLoader(true);
  setShowApp(true);
}, 800);

// Remove the loader after 1.2 seconds.
const removeTimer = setTimeout(() => {
  setShowLoader(false);
}, 1200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
      {/* Initial branded loading animation */}
      {showLoader && (
        <div className={fadeLoader ? "loader-exit" : ""}>
          <InitialLoader />
        </div>
      )}

      {/* Main application entrance animation */}
      <div className={`app-content ${showApp ? "app-content-visible" : ""}`}>
        <BrowserRouter>
          <ScrollToTop />

          <Navbar />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />

            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-success" element={<OrderSuccessPage />} />

            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/my-orders" element={<MyOrdersPage />} />
            <Route path="/profile" element={<ProfilePage />} />

            {/* Protected admin pages */}
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboardPage />
                </AdminRoute>
              }
            />

            <Route
              path="/admin/orders"
              element={
                <AdminRoute>
                  <AdminOrdersPage />
                </AdminRoute>
              }
            />

            <Route
              path="/admin/products"
              element={
                <AdminRoute>
                  <AdminProductsPage />
                </AdminRoute>
              }
            />

            <Route
              path="/admin/messages"
              element={
                <AdminRoute>
                  <AdminMessagesPage />
                </AdminRoute>
              }
            />

            <Route
              path="/admin/customers"
              element={
                <AdminRoute>
                  <AdminCustomersPage />
                </AdminRoute>
              }
            />
          </Routes>

          <Footer />

          {/* Floating Back to Top button */}
          <BackToTop />
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
