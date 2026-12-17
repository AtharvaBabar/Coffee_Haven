import { Link, useLocation, Navigate } from "react-router-dom";
import { CheckCircle, Coffee, Package } from "lucide-react";

function OrderSuccessPage() {
  const location = useLocation();
  const order = location.state?.order;

  // Prevent direct access without a successfully placed order
  if (!order) {
    return <Navigate to="/menu" replace />;
  }

  // Support the current flat order structure and older order records
  const customerName = order.customerName || order.customer?.name || "";
  const customerEmail = order.customerEmail || order.customer?.email || "";
  const customerPhone = order.customerPhone || order.customer?.phone || "";
  const customerAddress =
    order.customerAddress || order.customer?.address || "";

  return (
    <main className="order-success-page">
      <div className="order-success-card">
        <div className="order-success-icon">
          <CheckCircle size={65} />
        </div>

        <h1>Order Placed Successfully!</h1>

        <p className="order-success-message">
          Thank you for choosing Coffee Haven. Your coffee journey is officially
          underway!
        </p>

        <div className="order-success-number">
          <span>Order ID</span>
          <strong>{order._id}</strong>
        </div>

        <div className="order-success-details">
          <div className="order-success-section-heading">
            <Package size={21} />
            <h2>Order Details</h2>
          </div>

          {order.items.map((item, index) => (
            <div
              className="order-success-item"
              key={item._id || item.productId || index}
            >
              <div>
                <h3>{item.name}</h3>
                <p>Quantity: {item.quantity}</p>
              </div>

              <strong>₹{(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}

          <div className="order-success-total">
            <span>Total Amount</span>
            <strong>₹{Number(order.totalAmount).toFixed(2)}</strong>
          </div>

          <div className="order-success-status">
            <span>Order Status</span>
            <strong>{order.status}</strong>
          </div>
        </div>

        <div className="order-success-customer">
          <h2>Delivery Information</h2>
          <p>{customerName}</p>
          <p>{customerEmail}</p>
          <p>{customerPhone}</p>
          <p>{customerAddress}</p>
        </div>

        <Link to="/menu" className="order-success-btn">
          <Coffee size={18} />
          Continue Exploring
        </Link>
      </div>
    </main>
  );
}

export default OrderSuccessPage;
