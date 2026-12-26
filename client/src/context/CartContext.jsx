import { createContext, useContext, useEffect, useState } from "react";

// Create a context to share cart data across the application.
const CartContext = createContext(null);

// Custom hook to access cart functionality.
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);

// Restore only valid cart items from localStorage.
function getSavedCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem("coffee-haven-cart"));

    if (!Array.isArray(savedCart)) return [];

    return savedCart
      .filter(
        (item) =>
          item &&
          typeof item._id === "string" &&
          Number.isFinite(Number(item.price)) &&
          Number(item.price) >= 0 &&
          Number.isInteger(Number(item.quantity)) &&
          Number(item.quantity) > 0,
      )
      .map((item) => ({
        ...item,
        price: Number(item.price),
        quantity: Number(item.quantity),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  // Restore previously saved cart items from localStorage.
  const [cartItems, setCartItems] = useState(getSavedCart);

  // Save cart changes automatically.
  useEffect(() => {
    try {
      localStorage.setItem("coffee-haven-cart", JSON.stringify(cartItems));
    } catch {
      // Keep the cart usable if browser storage is unavailable.
    }
  }, [cartItems]);

  // Add a valid product or increase its quantity.
  const addToCart = (product) => {
    if (
      !product ||
      typeof product._id !== "string" ||
      !Number.isFinite(Number(product.price)) ||
      Number(product.price) < 0
    ) {
      return;
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item._id === product._id,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...currentItems,
        { ...product, price: Number(product.price), quantity: 1 },
      ];
    });
  };

  // Remove a product completely from the cart.
  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item._id !== productId),
    );
  };

  // Update the quantity of a cart product.
  const updateQuantity = (productId, quantity) => {
    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity)) return;

    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item._id === productId ? { ...item, quantity: newQuantity } : item,
      ),
    );
  };

  // Empty the entire cart.
  const clearCart = () => setCartItems([]);

  // Calculate total number of products and cart price.
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
