import { useCallback, useEffect, useState } from "react";
import {
  Package,
  RefreshCw,
  AlertCircle,
  Plus,
  X,
  Pencil,
  Trash2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import API_BASE_URL from "../config/api";

function AdminProductsPage() {
  const { token } = useAuth();

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Controls the product form visibility
  const [showForm, setShowForm] = useState(false);

  // Stores the ID of the product being edited
  const [editingProductId, setEditingProductId] = useState(null);

  // Tracks form submission and deletion states
  const [isSaving, setIsSaving] = useState(false);
  const [deletingProductId, setDeletingProductId] = useState(null);

  // Stores product form details
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Hot Coffee",
    image: "",
  });

  // Fetch all products from the admin API
  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await fetch(`${API_BASE_URL}/admin/products`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch products.");
      }

      // Ensure the API response contains a valid products array.
      setProducts(Array.isArray(data.products) ? data.products : []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (!token) return;

    // Fetch products asynchronously after the effect runs
    const loadProducts = async () => {
      await fetchProducts();
    };

    loadProducts();
  }, [token, fetchProducts]);

  // Update form fields whenever the user types
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Reset and close the product form
  const closeForm = () => {
    setShowForm(false);
    setEditingProductId(null);
    setError("");

    setFormData({
      name: "",
      description: "",
      price: "",
      category: "Hot Coffee",
      image: "",
    });
  };

  // Open the form with an existing product's details
  const handleEditProduct = (product) => {
    setError("");
    setEditingProductId(product._id);

    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
    });

    setShowForm(true);
  };

  // Add a new product or update an existing product
  const handleSubmitProduct = async (e) => {
    e.preventDefault();

    try {
      setIsSaving(true);
      setError("");

      const isEditing = Boolean(editingProductId);

      const url = isEditing
        ? `${API_BASE_URL}/admin/products/${editingProductId}`
        : `${API_BASE_URL}/admin/products`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            (isEditing
              ? "Failed to update product."
              : "Failed to add product."),
        );
      }

      // Refresh products after successful addition or update
      await fetchProducts();

      closeForm();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsSaving(false);
    }
  };

  // Delete a product after confirmation
  const handleDeleteProduct = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`,
    );

    if (!confirmed) return;

    try {
      setDeletingProductId(product._id);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/admin/products/${product._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete product.");
      }

      // Refresh products after successful deletion
      await fetchProducts();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setDeletingProductId(null);
    }
  };

  return (
    <main className="admin-products-page">
      <div className="admin-products-header">
        <div>
          <span className="admin-section-label">ADMINISTRATION</span>
          <h1>Product Management</h1>
          <p>Manage your Coffee Haven menu products.</p>
        </div>

        <div className="admin-products-actions">
          <button
            type="button"
            className="admin-refresh-btn"
            onClick={fetchProducts}
            disabled={isLoading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            type="button"
            className="admin-add-product-btn"
            onClick={() => {
              closeForm();
              setShowForm(true);
            }}
          >
            <Plus size={18} />
            Add Product
          </button>
        </div>
      </div>

      {error && (
        <div className="admin-products-error">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* Add or Edit Product Form */}
      {showForm && (
        <section className="admin-product-form-section">
          <div className="admin-product-form-header">
            <h2>{editingProductId ? "Edit Product" : "Add New Product"}</h2>

            <button
              type="button"
              className="admin-product-close-btn"
              onClick={closeForm}
              disabled={isSaving}
              aria-label="Close form"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmitProduct}>
            <div className="admin-product-form-grid">
              <div className="admin-product-form-group">
                <label htmlFor="product-name">Product Name</label>
                <input
                  id="product-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Vanilla Latte"
                  maxLength={100}
                  required
                />
              </div>

              <div className="admin-product-form-group">
                <label htmlFor="product-price">Price (₹)</label>
                <input
                  id="product-price"
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="e.g. 210"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div className="admin-product-form-group">
                <label htmlFor="product-category">Category</label>
                <select
                  id="product-category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                >
                  <option value="Hot Coffee">Hot Coffee</option>
                  <option value="Cold Coffee">Cold Coffee</option>
                </select>
              </div>

              <div className="admin-product-form-group">
                <label htmlFor="product-image">Image URL</label>
                <input
                  id="product-image"
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/coffee.jpg"
                  maxLength={500}
                  required
                />
              </div>

              <div className="admin-product-form-group admin-product-description-group">
                <label htmlFor="product-description">Description</label>
                <textarea
                  id="product-description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the coffee product..."
                  rows="4"
                  maxLength={500}
                  required
                />
              </div>
            </div>

            <div className="admin-product-form-actions">
              <button
                type="button"
                className="admin-product-cancel-btn"
                onClick={closeForm}
                disabled={isSaving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="admin-product-save-btn"
                disabled={isSaving}
              >
                {isSaving
                  ? editingProductId
                    ? "Updating Product..."
                    : "Adding Product..."
                  : editingProductId
                    ? "Update Product"
                    : "Add Product"}
              </button>
            </div>
          </form>
        </section>
      )}

      {isLoading ? (
        <p className="admin-products-message">Loading products...</p>
      ) : (
        <>
          <div className="admin-products-summary">
            <Package size={22} />
            <div>
              <strong>{products.length}</strong>
              <span>Total Products</span>
            </div>
          </div>

          <div className="admin-products-list">
            {products.length === 0 ? (
              <p>No products found.</p>
            ) : (
              products.map((product) => (
                <article className="admin-product-card" key={product._id}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="admin-product-image"
                  />

                  <div className="admin-product-info">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>

                    {/* Keep category and price aligned in one row */}
                    <div className="admin-product-meta">
                      <span>{product.category}</span>

                      <strong className="admin-product-price">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>

                  <div className="admin-product-actions">
                    <button
                      type="button"
                      className="admin-product-edit-btn"
                      onClick={() => handleEditProduct(product)}
                      disabled={isSaving || deletingProductId !== null}
                      aria-label={`Edit ${product.name}`}
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="admin-product-delete-btn"
                      onClick={() => handleDeleteProduct(product)}
                      disabled={deletingProductId !== null || isSaving}
                      aria-label={`Delete ${product.name}`}
                    >
                      <Trash2 size={16} />
                      {deletingProductId === product._id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </>
      )}
    </main>
  );
}

export default AdminProductsPage;
