import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import AuthContext from "./AuthContext";
import Toast from "../components/Toast";

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState(null);

  // Load user cart + wishlist on login
  useEffect(() => {
    if (user) {
      setCart(user.cart || []);
      setWishlist(user.wishlist || []);
    } else {
      setCart([]);
      setWishlist([]);
    }
  }, [user]);

  // Show toast notification
  const showToast = (type, message) => {
    setToast({ type, message });
  };

  // Normalize Google Book data for backend storage
  const normalizeBook = (book) => {
    // If book is already normalized (from cart), return as is
    if (book.productId && book.title && book.author) {
      return {
        productId: book.productId || book.id,
        title: book.title,
        author: book.author,
        image: book.image || book.thumbnail,
        price: book.price,
        description: book.description
      };
    }

    // Otherwise normalize from Google Books API format
    return {
      productId: book.id,
      title: book.title || book.volumeInfo?.title || "Untitled",
      author: (book.authors || book.volumeInfo?.authors || ["Unknown"]).join(", "),
      image: book.thumbnail || book.volumeInfo?.imageLinks?.thumbnail || "/placeholder.png",
      price: book.price || 499,
      description: book.description || book.volumeInfo?.description || "No description",
    };
  };

  // --------------------------
  // Add to Cart
  // --------------------------
  const addToCart = async (book, qty = 1) => {
    if (!user) {
      showToast("warning", "Please login to add to cart");
      return;
    }

    const product = normalizeBook(book);

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };

      // Check if item already exists in cart
      const existingItem = cart.find(item => item.productId === product.productId);

      console.log('🛒 addToCart called with', { productId: product.productId, qty });
      const { data } = await axios.post(
        "http://localhost:5000/api/users/cart",
        { product, qty },
        config
      );
      setCart(data);

      // If book is being added from wishlist, remove it from wishlist
      const isInWishlist = wishlist.some(item => item.productId === product.productId);
      if (isInWishlist) {
        await removeFromWishlist(product.productId);
      }

      // Show appropriate message based on whether it's an update or new addition
      if (existingItem) {
        showToast("success", "Cart updated successfully!");
      } else {
        showToast("success", "Added to cart successfully!");
      }
      console.log("✅ Cart updated:", product.title);
    } catch (error) {
      console.error("Cart Add Error:", error.response?.data || error.message);
      showToast("error", error.response?.data?.message || "Failed to update cart");
    }
  };

  // --------------------------
  // Remove from Cart
  // --------------------------
  const removeFromCart = async (productId) => {
    if (!user) {
      showToast("warning", "Please login first");
      return;
    }

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.delete(
        `http://localhost:5000/api/users/cart/${productId}`,
        config
      );
      setCart(data);
      showToast("success", "Removed from cart");
      console.log("🗑 Removed from cart:", productId);
    } catch (error) {
      console.error("Cart Remove Error:", error.response?.data || error.message);
      showToast("error", "Failed to remove from cart");
    }
  };

  // --------------------------
  // Add to Wishlist
  // --------------------------
  const addToWishlist = async (book) => {
    if (!user) {
      showToast("warning", "Please login to add to wishlist");
      return;
    }

    const product = normalizeBook(book);

    // Check if already in wishlist
    const alreadyInWishlist = wishlist.some(item => item.productId === product.productId);
    if (alreadyInWishlist) {
      showToast("info", "Already in wishlist!");
      return;
    }

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post(
        "http://localhost:5000/api/users/wishlist",
        { product },
        config
      );
      setWishlist(data);
      showToast("success", "Added to wishlist!");
      console.log("💖 Added to wishlist:", product.title);
    } catch (error) {
      console.error("Wishlist Add Error:", error.response?.data || error.message);
      showToast("error", "Failed to add to wishlist");
    }
  };

  // --------------------------
  // Clear Cart (after successful payment)
  // --------------------------
  const clearCart = async () => {
    if (!user) {
      return;
    }

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      // Call backend to clear cart after payment
      await axios.delete(
        "http://localhost:5000/api/users/cart/clear",
        config
      );
      setCart([]);
      console.log("🧹 Cart cleared after payment");
    } catch (error) {
      console.error("Cart Clear Error:", error.response?.data || error.message);
      // Still clear locally even if API call fails
      setCart([]);
    }
  };

  // --------------------------
  // Remove from Wishlist
  // --------------------------
  const removeFromWishlist = async (productId) => {
    if (!user) {
      showToast("warning", "Please login first");
      return;
    }

    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.delete(
        `http://localhost:5000/api/users/wishlist/${productId}`,
        config
      );
      setWishlist(data);
      showToast("success", "Removed from wishlist");
      console.log("💔 Removed from wishlist:", productId);
    } catch (error) {
      console.error("Wishlist Remove Error:", error.response?.data || error.message);
      showToast("error", "Failed to remove from wishlist");
    }
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        setCart,
        wishlist,
        addToCart,
        removeFromCart,
        addToWishlist,
        removeFromWishlist,
        clearCart,
      }}
    >
      {children}
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </ShopContext.Provider>
  );
};

export default ShopContext;
