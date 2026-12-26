import { useEffect, useState } from "react";
import { Coffee, ShoppingBag, Search, Minus, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import API_BASE_URL from "../config/api";

function MenuPage() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Access shared cart functionality.
  const { cartItems, addToCart, updateQuantity } = useCart();

  // Fetch products from the backend.
  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/menu`);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load menu.");
        }

        setMenuItems(result.data);
      } catch (error) {
        setError(error.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItems();
  }, []);

  // Filter products by category and search term.
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const searchText = searchTerm.trim().toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  // Find the quantity of a particular product in the cart.
  const getItemQuantity = (productId) => {
    const cartItem = cartItems.find((item) => item._id === productId);
    return cartItem ? cartItem.quantity : 0;
  };

  const categories = ["All", "Hot Coffee", "Cold Coffee"];

  return (
    <main className="menu-page">
      <section className="menu-hero">
        <span className="eyebrow">EXPLORE OUR COLLECTION</span>
        <h1>
          Crafted to <span>Perfection.</span>
        </h1>
        <p>
          From comforting classics to refreshing creations, find your perfect
          cup at Coffee Haven.
        </p>
      </section>

      <section className="menu-listing">
        <div className="menu-heading">
          <div>
            <span className="eyebrow">OUR SELECTION</span>
            <h2>Our Coffee Menu</h2>
          </div>

          <span className="menu-count">
            {loading
              ? "Loading..."
              : `${filteredItems.length} Delicious Choices`}
          </span>
        </div>

        {/* Search menu products */}
        <div className="menu-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search your favourite coffee..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        {/* Category filters */}
        <div className="menu-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`menu-filter-btn ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="menu-note">Loading our delicious menu...</p>
        ) : error ? (
          <p className="menu-note">{error}</p>
        ) : filteredItems.length === 0 ? (
          <p className="menu-note">
            No matching coffee found. Try another search.
          </p>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => {
              const quantity = getItemQuantity(item._id);

              return (
                <article className="menu-card" key={item._id}>
                  <div className="menu-card-image">
                    <img src={item.image} alt={item.name} />
                    <span className="menu-category">{item.category}</span>
                  </div>

                  <div className="menu-card-info">
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>

                    <div className="menu-card-bottom">
                      <strong>₹{item.price}</strong>

                      {quantity === 0 ? (
                        <button
                          className="menu-add-btn"
                          type="button"
                          aria-label={`Add ${item.name} to cart`}
                          onClick={() => addToCart(item)}
                        >
                          <ShoppingBag size={17} />
                        </button>
                      ) : (
                        <div className="menu-quantity">
                          <button
                            type="button"
                            aria-label={`Decrease ${item.name} quantity`}
                            onClick={() =>
                              updateQuantity(item._id, quantity - 1)
                            }
                          >
                            <Minus size={15} />
                          </button>

                          <span>{quantity}</span>

                          <button
                            type="button"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() =>
                              updateQuantity(item._id, quantity + 1)
                            }
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="menu-note">
          <Coffee size={22} />
          <p>
            Every cup is freshly prepared with carefully selected coffee beans.
          </p>
        </div>
      </section>
    </main>
  );
}

export default MenuPage;
