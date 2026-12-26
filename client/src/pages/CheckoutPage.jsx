import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Coffee, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import API_BASE_URL from "../config/api";

function CheckoutPage() {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useCart();
  const { token, user } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Update customer form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  // Submit the order to the backend
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    // Validate the Indian mobile number before placing the order
    const phoneNumber = formData.phone.replace(/\D/g, "");

    if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare request headers
      const headers = {
        "Content-Type": "application/json",
      };

      // Attach the token only when the customer is logged in
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          customerName: formData.name,
          customerEmail: formData.email,
          customerPhone: phoneNumber,
          customerAddress: formData.address,
          items: cartItems.map((item) => ({
            productId: item._id,
            quantity: item.quantity,
          })),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to place your order.");
      }

      // Clear the cart only after successful order creation
      clearCart();

      // Pass the saved order to the confirmation page
      navigate("/order-success", {
        state: { order: result.data },
      });
    } catch (error) {
      setError(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Prevent checkout when the cart is empty
  if (cartItems.length === 0) {
    return (
      <section className="checkout-empty">
        <ShoppingBag size={48} />
        <h2>Your cart is empty</h2>
        <p>Add some delicious coffee before checking out.</p>
        <Link to="/menu" className="checkout-back-btn">
          Explore Menu
        </Link>
      </section>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <Link to="/cart" className="checkout-back-link">
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        <div className="checkout-heading">
          <Coffee size={30} />
          <h1>Checkout</h1>
          <p>Just a few details before your coffee arrives.</p>
        </div>

        <div className="checkout-layout">
          {/* Customer information form */}
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Delivery Information</h2>

            <div className="checkout-field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your 10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                maxLength="10"
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="address">Delivery Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="Enter your complete delivery address"
                value={formData.address}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>

            {error && (
              <p className="checkout-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="checkout-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </button>
          </form>

          {/* Order summary */}
          <aside className="checkout-summary">
            <h2>Your Order</h2>

            <div className="checkout-summary-items">
              {cartItems.map((item) => (
                <div className="checkout-summary-item" key={item._id}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>Qty: {item.quantity}</p>
                  </div>

                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="checkout-total">
              <span>Total Amount</span>
              <strong>₹{cartTotal.toFixed(2)}</strong>
            </div>

            <p className="checkout-payment-note">
              Payment will be handled separately. No online payment is collected
              at this stage.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default CheckoutPage;
