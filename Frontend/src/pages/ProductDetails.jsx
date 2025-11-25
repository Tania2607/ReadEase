import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import ShopContext from "../context/ShopContext";
import { FaShoppingCart, FaHeart, FaArrowLeft, FaStar, FaBook, FaCalendar, FaLanguage, FaBarcode, FaCheckCircle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "../components/Loader";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, addToWishlist } = useContext(ShopContext);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedTab, setSelectedTab] = useState("description");

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(
        `https://www.googleapis.com/books/v1/volumes/${id}`
      );
      setBook(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load book details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 font-semibold text-xl">{error}</p>
      </div>
    );
  if (!book)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">No book found.</p>
      </div>
    );

  const info = book.volumeInfo;
  const rating = info.averageRating || 4.2;
  const ratingsCount = info.ratingsCount || 156;
  const price = Math.floor(Math.random() * 800) + 199;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary font-semibold transition-colors group"
          >
            <FaArrowLeft className="transform group-hover:-translate-x-1 transition-transform" />
            Back to Browse
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Book Cover & Quick Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="sticky top-8">
              {/* Book Cover Card */}
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 overflow-hidden">
                {/* Background Gradient */}
                <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-br from-primary/10 to-purple-500/10 blur-3xl"></div>

                {/* Bestseller Badge */}
                {rating >= 4 && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="absolute top-6 right-6 z-10"
                  >
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                      <FaStar className="text-white" />
                      Bestseller
                    </div>
                  </motion.div>
                )}

                {/* Book Image */}
                <div className="relative z-10 flex justify-center mb-8">
                  <motion.img
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    src={info.imageLinks?.thumbnail?.replace('http:', 'https:') || "/placeholder.png"}
                    alt={info.title}
                    className="w-64 h-96 object-cover rounded-2xl shadow-2xl"
                  />
                </div>

                {/* Quick Stats */}
                <div className="relative z-10 grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-2xl">
                  <div className="text-center">
                    <div className="flex items-center justify-center text-yellow-500 mb-1">
                      <FaStar className="text-2xl" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{rating.toFixed(1)}</p>
                    <p className="text-xs text-gray-500">Rating</p>
                  </div>
                  <div className="text-center border-x border-gray-200">
                    <div className="flex items-center justify-center text-primary mb-1">
                      <FaBook className="text-2xl" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{info.pageCount || "N/A"}</p>
                    <p className="text-xs text-gray-500">Pages</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center text-green-500 mb-1">
                      <FaCheckCircle className="text-2xl" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{ratingsCount}</p>
                    <p className="text-xs text-gray-500">Reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Book Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Title & Author */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl font-serif font-bold text-gray-900 mb-4 leading-tight"
              >
                {info.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-600 mb-2"
              >
                by <span className="font-semibold text-primary">{info.authors?.join(", ") || "Unknown Author"}</span>
              </motion.p>

              {/* Categories */}
              {info.categories && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {info.categories.map((cat, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Rating Stars */}
            <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-md">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                  >
                    <FaStar
                      className={`text-2xl ${i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
                        }`}
                    />
                  </motion.div>
                ))}
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{rating.toFixed(1)} out of 5</p>
                <p className="text-sm text-gray-500">{ratingsCount} customer ratings</p>
              </div>
            </div>

            {/* Price & Stock */}
            <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90 mb-1">Special Price</p>
                  <p className="text-5xl font-bold">₹{price}</p>
                  <p className="text-sm opacity-75 line-through mt-1">₹{price + 200}</p>
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="font-semibold">In Stock</span>
                  </div>
                  <p className="text-sm opacity-75 mt-2">Fast Delivery Available</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  addToCart({
                    id: book.id,
                    title: info.title,
                    authors: info.authors,
                    thumbnail: info.imageLinks?.thumbnail,
                    price: price,
                  })
                }
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-blue-600 text-white font-bold py-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
              >
                <FaShoppingCart className="text-xl" />
                Add to Cart
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  addToWishlist({
                    id: book.id,
                    title: info.title,
                    authors: info.authors,
                    thumbnail: info.imageLinks?.thumbnail,
                    price: price,
                  })
                }
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
              >
                <FaHeart className="text-xl" />
                Wishlist
              </motion.button>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Tab Headers */}
              <div className="flex border-b border-gray-200">
                {["description", "details"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`flex-1 py-4 px-6 font-semibold transition-all ${selectedTab === tab
                        ? "text-primary border-b-2 border-primary bg-blue-50"
                        : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                      }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="p-6"
                >
                  {selectedTab === "description" ? (
                    <div
                      className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: info.description || "No description available for this book.",
                      }}
                    />
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <FaCalendar className="text-primary text-xl" />
                        <div>
                          <p className="text-sm text-gray-500">Published</p>
                          <p className="font-semibold text-gray-900">{info.publishedDate || "N/A"}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <FaLanguage className="text-primary text-xl" />
                        <div>
                          <p className="text-sm text-gray-500">Language</p>
                          <p className="font-semibold text-gray-900">{info.language?.toUpperCase() || "English"}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <FaBook className="text-primary text-xl" />
                        <div>
                          <p className="text-sm text-gray-500">Publisher</p>
                          <p className="font-semibold text-gray-900">{info.publisher || "N/A"}</p>
                        </div>
                      </div>
                      {info.industryIdentifiers && (
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                          <FaBarcode className="text-primary text-xl" />
                          <div>
                            <p className="text-sm text-gray-500">ISBN</p>
                            <p className="font-semibold text-gray-900">
                              {info.industryIdentifiers[0]?.identifier || "N/A"}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
