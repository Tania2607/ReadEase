import { useContext } from 'react';
import { Link } from 'react-router-dom';
import ShopContext from '../context/ShopContext';
import { FaTrash, FaShoppingCart, FaHeart, FaArrowRight } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Wishlist = () => {
    const { wishlist, removeFromWishlist, addToCart } = useContext(ShopContext);

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
                    <FaHeart className="text-red-500" /> My Wishlist
                </h1>

                {wishlist.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-24 bg-white rounded-3xl shadow-sm border border-gray-100"
                    >
                        <div className="text-8xl mb-6 text-gray-200">💔</div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
                        <p className="text-gray-500 mb-8 text-lg">Save items you love to buy later.</p>
                        <Link to="/products" className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30 inline-flex items-center gap-2">
                            Explore Books <FaArrowRight />
                        </Link>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        <AnimatePresence>
                            {wishlist.map((item, index) => (
                                <motion.div
                                    key={item.productId}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group"
                                >
                                    <div className="relative aspect-[2/3] overflow-hidden">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                            <button
                                                onClick={() => removeFromWishlist(item.productId)}
                                                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-lg transform hover:scale-110"
                                                title="Remove"
                                            >
                                                <FaTrash size={18} />
                                            </button>
                                            <button
                                                onClick={() => addToCart({
                                                    id: item.productId,
                                                    title: item.title,
                                                    authors: [item.author],
                                                    thumbnail: item.image,
                                                    price: item.price,
                                                    description: item.description
                                                }, 1)}
                                                disabled={item.countInStock === 0}
                                                className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-all shadow-lg transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
                                                title="Add to Cart"
                                            >
                                                <FaShoppingCart size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <Link to={`/product/${item.productId}`}>
                                            <h3 className="text-lg font-serif font-bold text-gray-900 truncate hover:text-primary transition-colors mb-1">{item.title}</h3>
                                        </Link>
                                        <p className="text-gray-500 text-sm mb-3">by {item.author}</p>
                                        <p className="text-primary font-bold text-xl">₹{item.price}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
