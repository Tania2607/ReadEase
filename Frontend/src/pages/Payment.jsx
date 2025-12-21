import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ShopContext from '../context/ShopContext';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FaLock, FaCreditCard, FaShieldAlt, FaCheckCircle, FaArrowLeft } from 'react-icons/fa';
import { SiRazorpay } from 'react-icons/si';

const Payment = () => {
    const { cart, clearCart } = useContext(ShopContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('razorpay');
    const [processing, setProcessing] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    // Calculate totals
    const itemsPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shippingPrice = itemsPrice > 1000 ? 0 : 100;
    const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
    const totalPrice = (itemsPrice + shippingPrice + taxPrice).toFixed(2);

    const handlePayment = async () => {
        setProcessing(true);

        try {
            // Simulate payment processing
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Map cart items to order items format
            const orderItems = cart.map(item => ({
                title: item.title,
                qty: item.qty,
                image: item.image,
                price: item.price,
                productId: item.productId
            }));

            // Create order after successful payment
            const orderData = {
                orderItems: orderItems,
                shippingAddress: {
                    address: 'Shipping Address',
                    city: 'City',
                    postalCode: '000000',
                    country: 'India'
                },
                paymentMethod: paymentMethod,
                itemsPrice: Number(cart.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2)),
                taxPrice: taxPrice,
                shippingPrice: shippingPrice,
                totalPrice: Number(totalPrice)
            };

            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.post(
                'http://localhost:5000/api/orders',
                orderData,
                config
            );

            console.log('✅ Order created:', data._id);

            // Mark order as paid
            await axios.put(
                `http://localhost:5000/api/orders/${data._id}/pay`,
                {
                    id: 'SIM_' + Date.now(),
                    status: 'COMPLETED',
                    update_time: new Date().toISOString(),
                    email_address: user.email
                },
                config
            );

            console.log('💳 Order marked as paid');

            // Clear cart after successful payment
            await clearCart();

            setProcessing(false);
            setPaymentSuccess(true);

            // Redirect to profile page after 2 seconds (to show updated orders)
            setTimeout(() => {
                navigate('/profile');
            }, 2000);
        } catch (error) {
            console.error('Payment Error:', error.response?.data || error.message);
            setProcessing(false);
            alert('Payment failed: ' + (error.response?.data?.message || error.message));
        }
    };

    if (paymentSuccess) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center px-4">
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                        <FaCheckCircle className="text-green-500 text-5xl" />
                    </motion.div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Payment Successful!</h2>
                    <p className="text-gray-600 mb-6">
                        Your order has been placed successfully. You will receive a confirmation email shortly.
                    </p>
                    <p className="text-sm text-gray-500">Redirecting to home page...</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Back Button */}
                <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => navigate('/cart')}
                    className="inline-flex items-center gap-2 text-gray-600 hover:text-primary font-semibold mb-8 transition-colors group"
                >
                    <FaArrowLeft className="transform group-hover:-translate-x-1 transition-transform" />
                    Back to Cart
                </motion.button>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-3">
                        Secure Checkout
                    </h1>
                    <p className="text-gray-600 flex items-center justify-center gap-2">
                        <FaLock className="text-green-500" />
                        Your payment information is safe and secure
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Payment Method Section */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Payment Method Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-3xl shadow-lg p-8"
                        >
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                                <FaCreditCard className="text-primary" />
                                Payment Method
                            </h2>

                            {/* Razorpay Option */}
                            <div
                                onClick={() => setPaymentMethod('razorpay')}
                                className={`border-2 rounded-2xl p-6 cursor-pointer transition-all ${paymentMethod === 'razorpay'
                                        ? 'border-primary bg-blue-50'
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'razorpay' ? 'border-primary' : 'border-gray-300'
                                            }`}>
                                            {paymentMethod === 'razorpay' && (
                                                <div className="w-3 h-3 bg-primary rounded-full"></div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 text-lg">Razorpay</p>
                                            <p className="text-sm text-gray-500">Credit/Debit Card, UPI, Net Banking & More</p>
                                        </div>
                                    </div>
                                    <SiRazorpay className="text-4xl text-blue-600" />
                                </div>
                            </div>

                            {/* Security Features */}
                            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                                    <FaShieldAlt className="text-green-500 text-2xl" />
                                    <div>
                                        <p className="font-semibold text-sm text-gray-900">Secure Payment</p>
                                        <p className="text-xs text-gray-500">256-bit SSL</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                                    <FaLock className="text-blue-500 text-2xl" />
                                    <div>
                                        <p className="font-semibold text-sm text-gray-900">Data Protection</p>
                                        <p className="text-xs text-gray-500">PCI Compliant</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                                    <FaCheckCircle className="text-purple-500 text-2xl" />
                                    <div>
                                        <p className="font-semibold text-sm text-gray-900">Verified</p>
                                        <p className="text-xs text-gray-500">Trusted Gateway</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Billing Information */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-3xl shadow-lg p-8"
                        >
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Billing Information</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        defaultValue={user?.name || ''}
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                                    <input
                                        type="email"
                                        defaultValue={user?.email || ''}
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Order Summary Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="lg:col-span-1"
                    >
                        <div className="bg-white rounded-3xl shadow-lg p-8 sticky top-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

                            {/* Items */}
                            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                                {cart.map((item) => (
                                    <div key={item.productId} className="flex gap-3 pb-3 border-b border-gray-100 last:border-0">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-16 h-20 object-cover rounded-lg"
                                        />
                                        <div className="flex-1">
                                            <p className="font-semibold text-sm text-gray-900 line-clamp-2">{item.title}</p>
                                            <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                                            <p className="text-sm font-bold text-primary">₹{item.price}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pricing */}
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span className="font-bold text-gray-900">₹{itemsPrice.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className="font-bold text-gray-900">
                                        {shippingPrice === 0 ? 'Free' : `₹${shippingPrice.toFixed(2)}`}
                                    </span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Tax (15%)</span>
                                    <span className="font-bold text-gray-900">₹{taxPrice.toFixed(2)}</span>
                                </div>
                                <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between items-center">
                                    <span className="text-lg font-bold text-gray-900">Total</span>
                                    <span className="text-3xl font-bold text-primary">₹{totalPrice}</span>
                                </div>
                            </div>

                            {/* Pay Button */}
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handlePayment}
                                disabled={processing}
                                className="w-full bg-gradient-to-r from-primary to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {processing ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <FaLock />
                                        Pay ₹{totalPrice}
                                    </>
                                )}
                            </motion.button>

                            <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                                <FaShieldAlt className="text-green-500" />
                                Secured by Razorpay
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
