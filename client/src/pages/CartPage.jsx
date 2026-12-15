import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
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
      <div className="cart-container">
        <div className="cart-heading">
          <h1>Your Shopping Cart</h1>
          <p>{cartCount} items in your cart</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={55} />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any coffee yet.</p>

            <Link to="/menu" className="cart-continue-btn">
              Explore Our Menu
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Cart products */}
            <section className="cart-items">
              <div className="cart-items-heading">
                <h2>Cart Items</h2>

                <button
                  type="button"
                  className="cart-clear-btn"
                  onClick={clearCart}
                >
                  <Trash2 size={16} />
                  Clear Cart
                </button>
              </div>

              {cartItems.map((item) => (
                <article className="cart-item" key={item._id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>₹{item.price.toFixed(2)}</p>

                    <div className="cart-item-controls">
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

                  <div className="cart-item-right">
                    <strong>₹{(item.price * item.quantity).toFixed(2)}</strong>

                    <button
                      type="button"
                      className="cart-remove-btn"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCart(item._id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}

              <Link to="/menu" className="cart-continue-link">
                <ArrowLeft size={16} />
                Continue Shopping
              </Link>
            </section>

            {/* Order summary */}
            <aside className="cart-summary">
              <h2>Order Summary</h2>

              <div className="cart-summary-row">
                <span>Total Items</span>
                <span>{cartCount}</span>
              </div>

              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>

              <div className="cart-summary-total">
                <span>Total Amount</span>
                <strong>₹{cartTotal.toFixed(2)}</strong>
              </div>

              <Link to="/checkout" className="cart-checkout-btn">
                Proceed to Checkout
              </Link>

              <p className="cart-summary-note">
                Payment details will be handled separately.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default CartPage;
