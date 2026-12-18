import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  IndianRupee,
  Users,
  Coffee,
  AlertCircle,
  ClipboardList,
  Package,
  Mail,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function AdminDashboardPage() {
  const { token } = useAuth();

  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    totalProducts: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard statistics from the admin API
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/admin/stats", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load dashboard statistics.",
          );
        }

        setStats(data.stats);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (token) {
      fetchStats();
    }
  }, [token]);

  // Dashboard statistics cards
  const statCards = [
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingBag,
    },
    {
      title: "Total Revenue",
      value: `₹${stats.totalRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
    },
    {
      title: "Total Customers",
      value: stats.totalCustomers,
      icon: Users,
    },
    {
      title: "Menu Products",
      value: stats.totalProducts,
      icon: Coffee,
    },
  ];

  return (
    <main className="admin-dashboard">
      <div className="admin-dashboard-header">
        <div>
          <p className="admin-eyebrow">ADMINISTRATION</p>
          <h1>Dashboard</h1>
          <p>Welcome to your Coffee Haven management panel.</p>
        </div>
      </div>

      {/* Dashboard statistics */}
      {isLoading ? (
        <p className="admin-message">Loading dashboard...</p>
      ) : error ? (
        <div className="admin-error">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      ) : (
        <div className="admin-stats-grid">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div className="admin-stat-card" key={card.title}>
                <div className="admin-stat-icon">
                  <Icon size={22} />
                </div>

                <div>
                  <p>{card.title}</p>
                  <h2>{card.value}</h2>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Admin management navigation */}
      <section className="admin-management-section">
        <div className="admin-management-heading">
          <p className="admin-eyebrow">MANAGE YOUR STORE</p>
          <h2>Admin Management</h2>
          <p>
            Manage orders, products, customer messages and registered customers.
          </p>
        </div>

        {/* Management navigation cards */}
        <div className="admin-management-cards">
          {/* Order Management */}
          <Link to="/admin/orders" className="admin-management-card">
            <div className="admin-management-icon">
              <ClipboardList size={25} />
            </div>

            <div className="admin-management-content">
              <h3>Order Management</h3>
              <p>View customer orders and update their order statuses.</p>
            </div>

            <ArrowRight className="admin-management-arrow" size={21} />
          </Link>

          {/* Product Management */}
          <Link to="/admin/products" className="admin-management-card">
            <div className="admin-management-icon">
              <Package size={25} />
            </div>

            <div className="admin-management-content">
              <h3>Product Management</h3>
              <p>Add, edit, delete and manage your coffee menu products.</p>
            </div>

            <ArrowRight className="admin-management-arrow" size={21} />
          </Link>

          {/* Customer Messages */}
          <Link to="/admin/messages" className="admin-management-card">
            <div className="admin-management-icon">
              <Mail size={25} />
            </div>

            <div className="admin-management-content">
              <h3>Customer Messages</h3>
              <p>View customer inquiries and manage read messages.</p>
            </div>

            <ArrowRight className="admin-management-arrow" size={21} />
          </Link>

          {/* Customer Management */}
          <Link to="/admin/customers" className="admin-management-card">
            <div className="admin-management-icon">
              <Users size={25} />
            </div>

            <div className="admin-management-content">
              <h3>Customer Management</h3>
              <p>View registered customers and their order history.</p>
            </div>

            <ArrowRight className="admin-management-arrow" size={21} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default AdminDashboardPage;
