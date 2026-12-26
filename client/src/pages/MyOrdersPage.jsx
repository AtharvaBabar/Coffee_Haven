import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import API_BASE_URL from "../config/api";

function MyOrdersPage() {
  const { token } = useAuth();

  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch orders belonging to the logged-in customer
  useEffect(() => {
    if (!token) return;

    const fetchOrders = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/orders/my-orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to fetch your orders.");
        }

        setOrders(Array.isArray(result.data) ? result.data : []);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  // Format order date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Handle customers who are not logged in
  if (!token) {
    return (
      <main className="my-orders-page">
        <div className="my-orders-message">
          <p>Please log in to view your orders.</p>
          <Link to="/login">Login</Link>
        </div>
      </main>
    );
  }

  if (isLoading) {
    return (
      <main className="my-orders-page">
        <p>Loading your orders...</p>
      </main>
    );
  }

  return (
    <main className="my-orders-page">
      <div className="my-orders-container">
        <div className="my-orders-heading">
          <Package size={30} />
          <h1>My Orders</h1>
          <p>Keep track of your Coffee Haven orders.</p>
        </div>

        {error ? (
          <div className="my-orders-message">
            <p>{error}</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="my-orders-empty">
            <ShoppingBag size={55} />
            <h2>No orders yet</h2>
            <p>Your coffee adventures will appear here.</p>
            <Link to="/menu">Explore Our Menu</Link>
          </div>
        ) : (
          <div className="my-orders-list">
            {orders.map((order) => (
              <article className="my-order-card" key={order._id}>
                <div className="my-order-header">
                  <div>
                    <span>Order ID</span>
                    <strong>{order._id}</strong>
                  </div>

                  <span className="my-order-status">{order.status}</span>
                </div>

                <div className="my-order-date">
                  Placed on {formatDate(order.createdAt)}
                </div>

                <div className="my-order-items">
                  {order.items.map((item, index) => (
                    <div className="my-order-item" key={item._id || index}>
                      <span>
                        {item.name} × {item.quantity}
                      </span>

                      <strong>
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="my-order-total">
                  <span>Total Amount</span>
                  <strong>₹{Number(order.totalAmount).toFixed(2)}</strong>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyOrdersPage;
