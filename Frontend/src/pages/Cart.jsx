import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ShopContext from '../context/ShopContext';
import { FaTrash, FaArrowRight, FaShoppingBag, FaMinus, FaPlus } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
    const { cart, removeFromCart, addToCart } = useContext(ShopContext);
    const navigate = useNavigate();

    const itemsPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shippingPrice = itemsPrice > 1000 ? 0 : 100;
    const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
    const totalPrice = (itemsPrice + shippingPrice + taxPrice).toFixed(2);

    const checkoutHandler = () => {
        navigate('/payment');
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
                    <FaShoppingBag className="text-primary" /> Your Cart
                </h1>

                {cart.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-24 bg-white rounded-3xl shadow-sm border border-gray-100"
                    >
                        <div className="text-8xl mb-6 text-gray-200">🛒</div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                        <p className="text-gray-500 mb-8 text-lg">Looks like you haven't added any books yet.</p>
                        <Link to="/products" className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30 inline-flex items-center gap-2">
                            Start Shopping <FaArrowRight />
                        </Link>
                    </motion.div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Cart Items */}
                        <div className="w-full lg:w-2/3">
                            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                                    <h2 className="font-bold text-gray-700">Cart Items ({cart.length})</h2>
                                </div>
                                <div className="p-6 space-y-6">
                                    <AnimatePresence>
                                        {cart.map((item) => (
                                            <motion.div
                                                key={item.productId}
                                                layout
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 100 }}
                                                className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-gray-100 last:border-0 last:pb-0"
                                            >
                                                <div className="w-24 h-36 flex-shrink-0 rounded-lg overflow-hidden shadow-md">
                                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                                </div>

                                                <div className="flex-1 text-center sm:text-left">
                                                    <Link to={`/product/${item.productId}`} className="text-xl font-serif font-bold text-gray-900 hover:text-primary transition-colors block mb-1">
                                                        {item.title}
                                                    </Link>
                                                    <p className="text-gray-500 mb-3">by {item.author}</p>
                                                    <p className="text-primary font-bold text-xl">₹{item.price}</p>
                                                </div>

                                                <div className="flex items-center gap-4 bg-gray-50 rounded-full px-4 py-2">
                                                    <button
                                                        onClick={() => {
                                                            console.log('Cart decrement clicked', { productId: item.productId, newQty: item.qty - 1 });
                                                            addToCart({
                                                                id: item.productId,
                                                                title: item.title,
                                                                authors: [item.author],
                                                                thumbnail: item.image,
                                                                price: item.price,
                                                                description: item.description
                                                            }, item.qty - 1);
                                                        }}
                                                        disabled={item.qty <= 1}
                                                        className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-gray-600 shadow-sm hover:text-primary disabled:opacity-50 transition-colors"
                                                    >
                                                        <FaMinus size={10} />
                                                    </button>
                                                    <span className="font-bold w-4 text-center">{item.qty}</span>
                                                    <button
                                                        onClick={() => {
                                                            console.log('Cart increment clicked', { productId: item.productId, newQty: item.qty + 1 });
                                                            addToCart({
                                                                id: item.productId,
                                                                title: item.title,
                                                                authors: [item.author],
                                                                thumbnail: item.image,
                                                                price: item.price,
                                                                description: item.description
                                                            }, item.qty + 1);
                                                        }}
                                                        disabled={item.qty >= (item.countInStock || 99)}
                                                        className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-gray-600 shadow-sm hover:text-primary disabled:opacity-50 transition-colors"
                                                    >
                                                        <FaPlus size={10} />
                                                    </button>
                                                </div>

                                                <button
                                                    onClick={() => removeFromCart(item.productId)}
                                                    className="w-10 h-10 flex items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                                                    title="Remove"
                                                >
                                                    <FaTrash />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="w-full lg:w-1/3">
                            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 sticky top-24">
                                <h2 className="text-2xl font-serif font-bold mb-6 text-gray-900">Order Summary</h2>
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span className="font-bold text-gray-900">₹{itemsPrice.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Shipping</span>
                                        <span className="font-bold text-gray-900">{shippingPrice === 0 ? 'Free' : `₹${shippingPrice.toFixed(2)}`}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Tax (15%)</span>
                                        <span className="font-bold text-gray-900">₹{taxPrice.toFixed(2)}</span>
                                    </div>
                                    <div className="border-t border-dashed border-gray-200 pt-4 flex justify-between items-center">
                                        <span className="text-lg font-bold text-gray-900">Total</span>
                                        <span className="text-3xl font-bold text-primary">₹{totalPrice}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={checkoutHandler}
                                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-1 flex justify-center items-center gap-2"
                                >
                                    Proceed to Checkout <FaArrowRight />
                                </button>
                                <p className="text-center text-xs text-gray-400 mt-4">Secure Checkout powered by Razorpay</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
