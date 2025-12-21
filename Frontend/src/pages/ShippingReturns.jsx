import { motion } from 'framer-motion';
import { FaBox, FaUndo, FaTruck, FaCalendar, FaShieldAlt } from 'react-icons/fa';

const ShippingReturns = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl font-serif font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
                        <FaTruck className="text-primary" />
                        Shipping & Returns
                    </h1>
                    <p className="text-xl text-gray-600">Learn about our shipping policies and return process</p>
                </motion.div>

                {/* Shipping Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-lg p-8 mb-8"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                        <FaTruck className="text-primary" />
                        Shipping Information
                    </h2>

                    <div className="space-y-6">
                        <div className="border-l-4 border-primary pl-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Standard Shipping</h3>
                            <p className="text-gray-600 mb-2">📦 5-7 business days delivery</p>
                            <p className="text-gray-600">₹100 for orders below ₹1000 | FREE for orders above ₹1000</p>
                        </div>

                        <div className="border-l-4 border-blue-500 pl-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Express Shipping</h3>
                            <p className="text-gray-600 mb-2">⚡ 2-3 business days delivery</p>
                            <p className="text-gray-600">₹300 for all orders (available on select locations)</p>
                        </div>

                        <div className="border-l-4 border-green-500 pl-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Same Day Delivery</h3>
                            <p className="text-gray-600 mb-2">🚀 Delivery on the same day</p>
                            <p className="text-gray-600">₹500 (available in metro cities only)</p>
                        </div>
                    </div>

                    <div className="mt-8 p-6 bg-blue-50 rounded-xl">
                        <p className="text-gray-700">
                            <strong>📍 Tracking:</strong> You'll receive a tracking number via email once your order ships. You can track your package in real-time.
                        </p>
                    </div>
                </motion.div>

                {/* Returns Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-3xl shadow-lg p-8 mb-8"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                        <FaUndo className="text-primary" />
                        Return Policy
                    </h2>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="border-l-4 border-red-500 pl-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Return Window</h3>
                                <p className="text-gray-600">📅 30 days from delivery</p>
                                <p className="text-sm text-gray-500 mt-2">Books must be in original condition with all pages intact</p>
                            </div>

                            <div className="border-l-4 border-orange-500 pl-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Return Process</h3>
                                <p className="text-gray-600">1. Contact support with order ID</p>
                                <p className="text-gray-600 text-sm">2. Get return shipping label</p>
                                <p className="text-gray-600 text-sm">3. Ship back the item</p>
                            </div>

                            <div className="border-l-4 border-yellow-500 pl-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Return Shipping</h3>
                                <p className="text-gray-600">Free for defective items</p>
                                <p className="text-sm text-gray-500 mt-2">₹100 for customer-initiated returns</p>
                            </div>

                            <div className="border-l-4 border-green-500 pl-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Refund Timeline</h3>
                                <p className="text-gray-600">5-7 business days after inspection</p>
                                <p className="text-sm text-gray-500 mt-2">Original payment method will be credited</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 p-6 bg-red-50 rounded-xl">
                        <h4 className="font-bold text-gray-900 mb-3">Non-Returnable Items:</h4>
                        <ul className="text-gray-700 space-y-1">
                            <li>❌ Books with damaged pages or covers</li>
                            <li>❌ Books returned after 30 days</li>
                            <li>❌ Used or heavily marked books</li>
                            <li>❌ Books missing original packaging</li>
                        </ul>
                    </div>
                </motion.div>

                {/* FAQs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-3xl shadow-lg p-8"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Common Questions</h2>

                    <div className="space-y-6">
                        <div className="border-b pb-4 last:border-0">
                            <h4 className="font-bold text-gray-900 mb-2">Can I change my shipping address after placing an order?</h4>
                            <p className="text-gray-600">You can modify the address within 2 hours of order placement. Contact support immediately with the new address.</p>
                        </div>

                        <div className="border-b pb-4 last:border-0">
                            <h4 className="font-bold text-gray-900 mb-2">What if my package is lost?</h4>
                            <p className="text-gray-600">We take responsibility for lost packages. Contact support with your tracking number, and we'll either reship or refund your order.</p>
                        </div>

                        <div className="border-b pb-4 last:border-0">
                            <h4 className="font-bold text-gray-900 mb-2">Do you ship internationally?</h4>
                            <p className="text-gray-600">Currently, we only ship within India. International shipping will be available soon.</p>
                        </div>

                        <div>
                            <h4 className="font-bold text-gray-900 mb-2">Can I return a gift?</h4>
                            <p className="text-gray-600">Yes, gifts can be returned within 30 days with the original receipt or order number.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ShippingReturns;
