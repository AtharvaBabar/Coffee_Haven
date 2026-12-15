import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

function CartPage() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <main className="cart-page">
      <section className="cart-hero">
        <span className="eyebrow">YOUR SELECTION</span>
        <h1>
          Your Shopping <span>Cart.</span>
        </h1>
        <p>Review your favourite coffee selections before checkout.</p>
      </section>

      <section className="cart-content">
        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={48} />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any coffee yet.</p>
            <Link to="/menu" className="cart-shop-btn">
              Explore Our Menu
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-section">
              <div className="cart-heading">
                <h2>Your Items ({cartCount})</h2>

                <button
                  type="button"
                  className="cart-clear-btn"
                  onClick={clearCart}
                >
                  Clear Cart
                </button>
              </div>

              <div className="cart-items">
                {cartItems.map((item) => (
                  <article className="cart-item" key={item._id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-info">
                      <span className="eyebrow">{item.category}</span>
                      <h3>{item.name}</h3>
                      <strong>₹{item.price}</strong>

                      <div className="cart-quantity">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() =>
                            updateQuantity(item._id, item.quantity - 1)
                          }
                        >
                          <Minus size={15} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() =>
                            updateQuantity(item._id, item.quantity + 1)
                          }
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-actions">
                      <strong>₹{item.price * item.quantity}</strong>

                      <button
                        type="button"
                        className="cart-remove-btn"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeFromCart(item._id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <Link to="/menu" className="cart-continue-link">
                ← Continue Shopping
              </Link>
            </div>

            <aside className="cart-summary">
              <h2>Order Summary</h2>

              <div className="cart-summary-row">
                <span>Total Items</span>
                <span>{cartCount}</span>
              </div>

              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>

              <div className="cart-summary-row">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="cart-summary-total">
                <span>Total</span>
                <strong>₹{cartTotal}</strong>
              </div>

              <button
                type="button"
                className="cart-checkout-btn"
                disabled
                title="Checkout functionality coming soon"
              >
                Proceed to Checkout
              </button>

              <p>Freshly prepared, just for you.</p>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

export default CartPage;
