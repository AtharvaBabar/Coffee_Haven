import { createContext, useContext, useEffect, useState } from "react";

// Create a context to share cart data across the application.
const CartContext = createContext();

// Custom hook to access cart functionality.
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  // Restore previously saved cart items from localStorage.
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("coffee-haven-cart")) || [];
    } catch {
      return [];
    }
  });

  // Save cart changes automatically.
  useEffect(() => {
    localStorage.setItem("coffee-haven-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add a product or increase its quantity.
  const addToCart = (product) => {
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

      return [...currentItems, { ...product, quantity: 1 }];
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
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item._id === productId ? { ...item, quantity } : item,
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
