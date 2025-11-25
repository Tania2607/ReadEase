import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchBooks } from "../api/fetchBooks";
import BookCard from "../components/BookCard";
import Loader from "../components/Loader";
import PreferenceModal from "../components/PreferenceModal";
import { motion, AnimatePresence } from "framer-motion";
import { FaSliders, FaHeart } from "react-icons/fa6";

const ProductList = () => {
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showPreferenceModal, setShowPreferenceModal] = useState(false);
    const [userPreference, setUserPreference] = useState(null);

    // ⭐ SIMPLIFIED FILTERS STATE
    const [filters, setFilters] = useState({
        sort: "",
        category: "",
        minPrice: "",
        maxPrice: "",
    });

    // Get keywords and category from URL
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const keyword = searchParams.get("keyword") || "";
    const category = searchParams.get("category") || "";

    // Show preference modal every time on explore page
    useEffect(() => {
        if (!keyword && !category) {
            setShowPreferenceModal(true);
        }
    }, [keyword, category]);

    // Load books from Google Books
    useEffect(() => {
        async function loadBooks() {
            setLoading(true);
            let searchTerm = "bestseller";
            let maxResults = 40;

            if (keyword) {
                searchTerm = keyword;
            } else if (category) {
                searchTerm = `subject:${category}`;
                // Sync the filter dropdown with URL category
                setFilters(prev => ({ ...prev, category }));
            } else if (userPreference) {
                // Curated books based on preference
                searchTerm = `subject:${userPreference}`;
                maxResults = 20;
            }

            const results = await fetchBooks(searchTerm, maxResults);
            setBooks(results);
            setLoading(false);
        }
        loadBooks();
    }, [keyword, category, userPreference]);

    // Handle preference selection
    const handlePreferenceSelect = (genre) => {
        setUserPreference(genre);
        localStorage.setItem("bookPreference", genre);
    };

    // Handle preference change
    const handleChangePreference = () => {
        setShowPreferenceModal(true);
    };

    // ⭐ FILTERING LOGIC
    const filteredBooks = books.filter((book) => {
        // Category filter from dropdown
        // If there's a URL category, only apply dropdown filter if it's different
        // If no URL category (explore page), always apply dropdown filter
        if (filters.category) {
            // Skip filtering if dropdown matches URL category (already filtered by API)
            if (category && filters.category === category) {
                // Don't filter, books already match
            } else {
                const bookCategory = (book.category || "").toLowerCase();
                const filterCategory = filters.category.toLowerCase();
                // Check if book category matches or contains the filter
                if (!bookCategory.includes(filterCategory) && !filterCategory.includes(bookCategory)) {
                    return false;
                }
            }
        }

        // Price
        if (filters.minPrice && book.price < Number(filters.minPrice)) return false;
        if (filters.maxPrice && book.price > Number(filters.maxPrice)) return false;

        return true;
    }).sort((a, b) => {
        // Sort by user selection
        if (filters.sort === "priceLow") return a.price - b.price;
        if (filters.sort === "priceHigh") return b.price - a.price;
        if (filters.sort === "rating") return b.rating - a.rating;

        // Default: Keep API order
        return 0;
    });

    const categories = ["Fiction", "Thriller", "Romance", "Fantasy", "Self-help", "Biography", "Mystery", "Science Fiction"];

    return (
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen py-8 lg:py-12">
            <div className="container mx-auto px-4">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-2 tracking-tight">
                                {keyword ? `Results for "${keyword}"` : category ? `Explore ${category}` : userPreference ? `Curated ${userPreference} Books` : "Explore Our Library"}
                            </h1>
                            <p className="text-gray-600 text-lg">
                                Discover{" "}
                                <span className="font-bold text-primary">
                                    {filteredBooks.length}
                                </span>{" "}
                                {userPreference ? "handpicked" : ""} books {userPreference ? "just for you" : "curated for you"}.
                            </p>
                        </div>

                        {/* Change Preference Button */}
                        {userPreference && !keyword && !category && (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleChangePreference}
                                className="flex items-center gap-2 bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                            >
                                <FaHeart className="text-lg" />
                                Change Preference
                            </motion.button>
                        )}
                    </div>

                    {/* Top Filter Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <FaSliders className="text-primary text-xl" />
                            <h3 className="font-bold text-gray-900 text-lg">Filters</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            {/* Category Filter */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                                <select
                                    value={category || filters.category}
                                    onChange={(e) => {
                                        if (e.target.value) {
                                            // Navigate to category page instead of filtering
                                            navigate(`/products?category=${e.target.value}`);
                                        } else {
                                            // Navigate to explore page
                                            navigate('/products');
                                        }
                                    }}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors bg-gray-50 font-medium"
                                >
                                    <option value="">All Categories</option>
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Sort Filter */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
                                <select
                                    value={filters.sort}
                                    onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors bg-gray-50 font-medium"
                                >
                                    <option value="">Relevance</option>
                                    <option value="rating">Highest Rated</option>
                                    <option value="priceLow">Price: Low to High</option>
                                    <option value="priceHigh">Price: High to Low</option>
                                </select>
                            </div>

                            {/* Min Price */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Min Price (₹)</label>
                                <input
                                    type="number"
                                    value={filters.minPrice}
                                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                                    placeholder="0"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors bg-gray-50 font-medium"
                                />
                            </div>

                            {/* Max Price */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Max Price (₹)</label>
                                <input
                                    type="number"
                                    value={filters.maxPrice}
                                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                                    placeholder="999"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors bg-gray-50 font-medium"
                                />
                            </div>
                        </div>

                        {/* Clear Filters */}
                        {(filters.category || filters.sort || filters.minPrice || filters.maxPrice) && (
                            <div className="mt-4 flex justify-end">
                                <button
                                    onClick={() => setFilters({ sort: "", category: "", minPrice: "", maxPrice: "" })}
                                    className="text-primary hover:text-blue-700 font-semibold underline transition-colors"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </motion.div>
                </motion.div>

                {/* Books Grid */}
                <div className="w-full">
                    {loading ? (
                        <div className="flex justify-center items-center h-96">
                            <Loader />
                        </div>
                    ) : filteredBooks.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-24 bg-white rounded-3xl shadow-xl border border-gray-100"
                        >
                            <div className="text-7xl mb-6">🧐</div>
                            <h3 className="text-3xl font-bold text-gray-900 mb-4 font-serif">
                                No books found
                            </h3>
                            <p className="text-gray-500 mb-8 max-w-md mx-auto text-lg">
                                Try adjusting your filters or search term.
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            layout
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                        >
                            <AnimatePresence>
                                {filteredBooks.map((book, index) => (
                                    <motion.div
                                        key={book.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ delay: index * 0.03 }}
                                    >
                                        <BookCard book={book} />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </div>

            </div>

            {/* Preference Modal */}
            <PreferenceModal
                isOpen={showPreferenceModal}
                onClose={() => setShowPreferenceModal(false)}
                onSelect={handlePreferenceSelect}
            />
        </div>
    );
};

export default ProductList;
