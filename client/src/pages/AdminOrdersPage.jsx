import { useCallback, useEffect, useState } from "react";
import { Package, RefreshCw, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import API_BASE_URL from "../config/api";

const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

function AdminOrdersPage() {
  const { token } = useAuth();

  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingOrder, setUpdatingOrder] = useState("");

  // Fetch all customer orders
  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/admin/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch orders.");
      }

      // Ensure the API response contains a valid orders array.
      setOrders(Array.isArray(data.orders) ? data.orders : []);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (!token) return;

    const loadOrders = async () => {
      await fetchOrders();
    };

    loadOrders();
  }, [token, fetchOrders]);

  // Update an order's status
  const handleStatusChange = async (orderId, status) => {
    setUpdatingOrder(orderId);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/admin/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update order.");
      }

      // Update the displayed order after successful response
      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order._id === orderId
            ? { ...order, status: data.order.status }
            : order,
        ),
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setUpdatingOrder("");
    }
  };

  return (
    <main className="admin-orders-page">
      <div className="admin-orders-header">
        <div>
          <p className="admin-eyebrow">ORDER MANAGEMENT</p>
          <h1>Customer Orders</h1>
          <p>View and manage all Coffee Haven orders.</p>
        </div>

        <button
          type="button"
          className="admin-refresh-btn"
          onClick={fetchOrders}
          disabled={isLoading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="admin-error">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {isLoading ? (
        <p className="admin-message">Loading customer orders...</p>
      ) : orders.length === 0 ? (
        <div className="admin-orders-empty">
          <Package size={35} />
          <h2>No orders found</h2>
          <p>Customer orders will appear here.</p>
        </div>
      ) : (
        <div className="admin-orders-list">
          {orders.map((order) => (
            <article className="admin-order-card" key={order._id}>
              <div className="admin-order-top">
                <div>
                  <span className="admin-order-label">ORDER ID</span>
                  <h3>#{order._id.slice(-8).toUpperCase()}</h3>
                </div>

                <span
                  className={`admin-order-status status-${order.status
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {order.status}
                </span>
              </div>

              {/* Customer details from the order document */}
              <div className="admin-order-details">
                <p>
                  <span>Customer:</span>
                  <strong>{order.customerName || "Not provided"}</strong>
                </p>

                <p>
                  <span>Email:</span>
                  <strong>{order.customerEmail || "Not provided"}</strong>
                </p>

                <p>
                  <span>Phone:</span>
                  <strong>{order.customerPhone || "Not provided"}</strong>
                </p>

                <p>
                  <span>Address:</span>
                  <strong>{order.customerAddress || "Not provided"}</strong>
                </p>

                <p>
                  <span>Order Date:</span>
                  <strong>
                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                  </strong>
                </p>
              </div>

              <div className="admin-order-items">
                <h4>Ordered Items</h4>

                {order.items.map((item, index) => (
                  <div
                    className="admin-order-item"
                    key={item._id || item.productId || index}
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <strong>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="admin-order-bottom">
                <div className="admin-order-total">
                  <span>Total Amount:</span>
                  <strong>
                    ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                  </strong>
                </div>

                <label className="admin-status-control">
                  Update Status
                  <select
                    className="admin-order-status-select"
                    value={order.status}
                    onChange={(event) =>
                      handleStatusChange(order._id, event.target.value)
                    }
                    disabled={updatingOrder === order._id}
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  {updatingOrder === order._id && <small>Updating...</small>}
                </label>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default AdminOrdersPage;
