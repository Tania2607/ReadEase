import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { useContext } from "react";
import ShopContext from "../context/ShopContext";
import { motion } from "framer-motion";

const BookCard = ({ book }) => {
    const { addToCart, addToWishlist } = useContext(ShopContext);

    // Use price from book data (generated in fetchBooks)
    const price = book.price;

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100"
        >
            <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">

                {/* FIXED: Correct route */}
                <Link to={`/product/${book.id}`}>
                    <img
                        src={book.thumbnail}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                </Link>

                {/* Actions */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center space-x-3 bg-gradient-to-t from-black/60 to-transparent pt-10">

                    <button
                        onClick={() => addToWishlist({ ...book, price })}
                        className="bg-white text-gray-800 p-3 rounded-full shadow-lg hover:bg-red-50 hover:text-red-500 hover:scale-110 transition"
                        title="Add to Wishlist"
                    >
                        <FaHeart />
                    </button>

                    <button
                        onClick={() => addToCart({ ...book, price })}
                        className="bg-primary text-white p-3 rounded-full shadow-lg hover:bg-blue-600 hover:scale-110 transition"
                        title="Add to Cart"
                    >
                        <FaShoppingCart />
                    </button>

                </div>
            </div>

            {/* Book Info */}
            <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900 line-clamp-2">{book.title}</h3>
                <p className="text-sm text-gray-600 mt-1">
                    {book.authors?.join(", ") || "Unknown Author"}
                </p>

                <p className="text-primary font-semibold mt-2 text-lg">
                    ₹{price}
                </p>
            </div>
        </motion.div>
    );
};

export default BookCard;
