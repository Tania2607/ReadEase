import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import ShopContext from "../context/ShopContext";
import axios from "axios";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";

const BookDetails = () => {
  const { id } = useParams();
  const { addToCart, addToWishlist } = useContext(ShopContext);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`http://localhost:5173/api/products/${id}`);
        setBook(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load book details.");
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <p className="text-center mt-20">Loading...</p>;
  if (error) return <p className="text-center mt-20 text-red-500">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto my-10 p-5 flex flex-col md:flex-row gap-10">
      {/* Book Image */}
      <motion.div
        className="flex-1 bg-gray-100 rounded-2xl overflow-hidden shadow-lg"
        whileHover={{ scale: 1.03 }}
      >
        <img
          src={book.thumbnail}
          alt={book.title}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Book Info */}
      <div className="flex-1 flex flex-col gap-5">
        <h1 className="text-3xl font-bold">{book.title}</h1>
        <p className="text-gray-600 text-lg">By: {book.authors?.join(", ")}</p>
        <p className="text-primary font-semibold text-2xl mt-2">₹{book.price || 499}</p>
        <p className="text-gray-700 mt-4">{book.description}</p>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => addToCart(book)}
            className="flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-lg shadow hover:bg-blue-600 transition"
          >
            <FaShoppingCart /> Add to Cart
          </button>

          <button
            onClick={() => addToWishlist(book)}
            className="flex items-center gap-2 bg-white text-gray-800 px-5 py-3 rounded-lg shadow hover:bg-red-50 hover:text-red-500 transition"
          >
            <FaHeart /> Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
