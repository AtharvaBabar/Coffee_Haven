import { useCallback, useEffect, useState } from "react";
import {
  Users,
  RefreshCw,
  AlertCircle,
  Search,
  Eye,
  X,
  ShoppingBag,
  IndianRupee,
  CalendarDays,
  Mail,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import API_BASE_URL from "../config/api";

function AdminCustomersPage() {
  const { token } = useAuth();

  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerOrders, setCustomerOrders] = useState([]);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  // Fetch registered customers from the backend
  const fetchCustomers = useCallback(
    async (searchTerm = "") => {
      try {
        setIsLoading(true);
        setError("");

        const query = searchTerm
          ? `?search=${encodeURIComponent(searchTerm)}`
          : "";

        const response = await fetch(
          `${API_BASE_URL}/admin/customers${query}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch customers.");
        }

        // Ensure the API response contains a valid customers array.
        setCustomers(Array.isArray(data.customers) ? data.customers : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    },
    [token],
  );

  // Load customers when the page opens
  useEffect(() => {
    const loadCustomers = async () => {
      await fetchCustomers();
    };

    loadCustomers();
  }, [fetchCustomers]);

  // Search customers by name or email
  const handleSearch = (event) => {
    event.preventDefault();
    fetchCustomers(search.trim());
  };

  // Fetch an individual customer's details and order history
  const handleViewCustomer = async (customerId) => {
    try {
      setIsLoadingDetails(true);
      setDetailsError("");
      setSelectedCustomer(null);
      setCustomerOrders([]);

      const response = await fetch(
        `${API_BASE_URL}/admin/customers/${customerId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch customer details.");
      }

      setSelectedCustomer(data.customer);
      // Ensure the API response contains a valid orders array.
      setCustomerOrders(Array.isArray(data.orders) ? data.orders : []);
    } catch (err) {
      setDetailsError(err.message);
    } finally {
      setIsLoadingDetails(false);
    }
  };

  // Close the customer details panel
  const handleCloseDetails = () => {
    setSelectedCustomer(null);
    setCustomerOrders([]);
    setDetailsError("");
  };

  // Format dates for display
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main className="admin-customers-page">
      {/* Page heading */}
      <div className="admin-customers-header">
        <div>
          <p className="section-eyebrow">ADMINISTRATION</p>
          <h1>Customer Management</h1>
          <p>View registered customers and their order history.</p>
        </div>

        <button
          type="button"
          className="admin-customers-refresh-btn"
          onClick={() => fetchCustomers(search.trim())}
          disabled={isLoading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Customer summary */}
      <div className="admin-customers-summary">
        <div className="admin-customers-summary-icon">
          <Users size={23} />
        </div>
        <div>
          <p>Total Registered Customers</p>
          <h2>{customers.length}</h2>
        </div>
      </div>

      {/* Customer search */}
      <form className="admin-customers-search" onSubmit={handleSearch}>
        <div className="admin-customers-search-input">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by customer name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <button type="submit" disabled={isLoading}>
          Search
        </button>
      </form>

      {/* Loading state */}
      {isLoading && (
        <div className="admin-customers-loading">
          <RefreshCw size={22} className="admin-customers-spinner" />
          <p>Loading customers...</p>
        </div>
      )}

      {/* Error state */}
      {!isLoading && error && (
        <div className="admin-customers-error">
          <AlertCircle size={20} />
          <p>{error}</p>
        </div>
      )}

      {/* Customer list */}
      {!isLoading && !error && (
        <div className="admin-customers-list">
          {customers.length === 0 ? (
            <div className="admin-customers-empty">
              <Users size={35} />
              <h3>No customers found</h3>
              <p>Try another search term or refresh the list.</p>
            </div>
          ) : (
            customers.map((customer) => (
              <article className="admin-customer-card" key={customer._id}>
                <div className="admin-customer-main">
                  <div className="admin-customer-avatar">
                    {customer.name?.charAt(0).toUpperCase() || "C"}
                  </div>

                  <div className="admin-customer-info">
                    <h3>{customer.name}</h3>
                    <p>
                      <Mail size={14} />
                      {customer.email}
                    </p>
                    <span>
                      <CalendarDays size={14} />
                      Joined {formatDate(customer.createdAt)}
                    </span>
                  </div>
                </div>

                <div className="admin-customer-stats">
                  <div>
                    <ShoppingBag size={16} />
                    <strong>{customer.totalOrders}</strong>
                    <span>Orders</span>
                  </div>

                  <div>
                    <IndianRupee size={16} />
                    <strong>
                      {Number(customer.totalSpent).toLocaleString("en-IN")}
                    </strong>
                    <span>Total Spent</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="admin-customer-view-btn"
                  onClick={() => handleViewCustomer(customer._id)}
                  disabled={isLoadingDetails}
                >
                  <Eye size={16} />
                  View Details
                </button>
              </article>
            ))
          )}
        </div>
      )}

      {/* Customer details modal */}
      {(selectedCustomer || isLoadingDetails || detailsError) && (
        <div
          className="admin-customer-modal-overlay"
          onClick={handleCloseDetails}
        >
          <section
            className="admin-customer-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-customer-modal-header">
              <div>
                <p className="section-eyebrow">CUSTOMER PROFILE</p>
                <h2>Customer Details</h2>
              </div>

              <button
                type="button"
                onClick={handleCloseDetails}
                aria-label="Close customer details"
              >
                <X size={21} />
              </button>
            </div>

            {isLoadingDetails && (
              <div className="admin-customers-loading">
                <RefreshCw size={22} className="admin-customers-spinner" />
                <p>Loading customer details...</p>
              </div>
            )}

            {detailsError && (
              <div className="admin-customers-error">
                <AlertCircle size={20} />
                <p>{detailsError}</p>
              </div>
            )}

            {selectedCustomer && (
              <>
                <div className="admin-customer-profile">
                  <div className="admin-customer-avatar">
                    {selectedCustomer.name?.charAt(0).toUpperCase() || "C"}
                  </div>

                  <div>
                    <h3>{selectedCustomer.name}</h3>
                    <p>{selectedCustomer.email}</p>
                    <span>
                      Member since {formatDate(selectedCustomer.createdAt)}
                    </span>
                  </div>
                </div>

                <div className="admin-customer-order-heading">
                  <h3>Order History</h3>
                  <span>{customerOrders.length} orders</span>
                </div>

                {customerOrders.length === 0 ? (
                  <div className="admin-customers-empty">
                    <ShoppingBag size={30} />
                    <p>This customer has not placed any orders yet.</p>
                  </div>
                ) : (
                  <div className="admin-customer-order-list">
                    {customerOrders.map((order) => (
                      <div
                        className="admin-customer-order-card"
                        key={order._id}
                      >
                        <div>
                          <strong>
                            Order #{order._id.slice(-6).toUpperCase()}
                          </strong>
                          <span>{formatDate(order.createdAt)}</span>
                        </div>

                        <div>
                          <strong>
                            ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                          </strong>
                          <span
                            className={`status-${order.status
                              .toLowerCase()
                              .replaceAll(" ", "-")}`}
                          >
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

export default AdminCustomersPage;
