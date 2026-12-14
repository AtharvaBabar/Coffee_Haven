import { Coffee, ShoppingBag } from "lucide-react";

function MenuPage() {
  const menuItems = [
    {
      name: "Classic Cappuccino",
      description: "Rich espresso topped with smooth, velvety milk foam.",
      price: 180,
      category: "Hot Coffee",
      image:
        "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80",
    },
    {
      name: "Signature Espresso",
      description: "Bold, aromatic espresso with a rich and lasting finish.",
      price: 140,
      category: "Hot Coffee",
      image:
        "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=80",
    },
    {
      name: "Caffè Latte",
      description: "A balanced blend of espresso and steamed milk.",
      price: 190,
      category: "Hot Coffee",
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80",
    },
    {
      name: "Iced Caramel Latte",
      description: "Chilled espresso, creamy milk and caramel sweetness.",
      price: 220,
      category: "Cold Coffee",
      image:
        "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=80",
    },
    {
      name: "Classic Cold Coffee",
      description: "A refreshing, creamy coffee served over ice.",
      price: 200,
      category: "Cold Coffee",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    },
    {
      name: "Mocha Frappe",
      description: "A chilled chocolate and coffee blend.",
      price: 240,
      category: "Cold Coffee",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    },
  ];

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
            {menuItems.length} Delicious Choices
          </span>
        </div>

        <div className="menu-grid">
          {menuItems.map((item) => (
            <article className="menu-card" key={item.name}>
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
                  <button
                    className="menu-add-btn"
                    type="button"
                    aria-label={`Add ${item.name} to cart`}
                    disabled
                    title="Cart functionality coming soon"
                  >
                    <ShoppingBag size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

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
