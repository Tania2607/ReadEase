import { motion } from 'framer-motion';
import { FaQuestionCircle, FaBook, FaShoppingCart, FaUser, FaCreditCard, FaShip } from 'react-icons/fa';

const HelpCenter = () => {
    const faqs = [
        {
            icon: <FaBook className="text-2xl" />,
            title: 'Browsing Books',
            questions: [
                { q: 'How do I search for a specific book?', a: 'Use the search bar at the top of the page to find books by title, author, or genre.' },
                { q: 'Can I filter books by price or rating?', a: 'Yes, use the filter sidebar on the products page to narrow down your search by price range and ratings.' },
                { q: 'How do I add a book to my wishlist?', a: 'Click the heart icon on any book to add it to your wishlist. You can manage your wishlist from your profile.' },
            ]
        },
        {
            icon: <FaShoppingCart className="text-2xl" />,
            title: 'Shopping & Cart',
            questions: [
                { q: 'How do I add items to my cart?', a: 'Click the "Add to Cart" button on any book page. You can adjust the quantity before checkout.' },
                { q: 'Can I save my cart for later?', a: 'Your cart is automatically saved when you\'re logged in. Add items and they\'ll be there when you return.' },
                { q: 'What if a book is out of stock?', a: 'We update inventory regularly. Check back soon or add it to your wishlist to get notified.' },
            ]
        },
        {
            icon: <FaCreditCard className="text-2xl" />,
            title: 'Payment & Orders',
            questions: [
                { q: 'What payment methods do you accept?', a: 'We accept credit/debit cards, UPI, net banking, and digital wallets through Razorpay.' },
                { q: 'Is my payment information secure?', a: 'Yes, we use 256-bit SSL encryption and PCI compliance to protect your payment details.' },
                { q: 'Can I cancel or modify an order?', a: 'Orders can be cancelled within 2 hours of placement. Contact support for modifications.' },
            ]
        },
        {
            icon: <FaShip className="text-2xl" />,
            title: 'Shipping',
            questions: [
                { q: 'How long does shipping take?', a: 'Standard shipping takes 5-7 business days. Express shipping available for 2-3 days.' },
                { q: 'Is shipping free?', a: 'Free shipping on orders above ₹1000. Below ₹1000, shipping is ₹100.' },
                { q: 'Can I track my order?', a: 'Yes, you\'ll receive a tracking number via email once your order ships.' },
            ]
        },
        {
            icon: <FaUser className="text-2xl" />,
            title: 'Account',
            questions: [
                { q: 'How do I create an account?', a: 'Click "Sign Up" and fill in your details. You\'ll receive a confirmation email.' },
                { q: 'How do I reset my password?', a: 'Click "Forgot Password" on the login page and follow the instructions sent to your email.' },
                { q: 'Can I update my profile information?', a: 'Yes, visit your profile page to update your name, email, and other details.' },
            ]
        },
    ];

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
                        <FaQuestionCircle className="text-primary" />
                        Help Center
                    </h1>
                    <p className="text-xl text-gray-600">Find answers to common questions about ReadEase</p>
                </motion.div>

                {/* FAQs */}
                <div className="space-y-8">
                    {faqs.map((section, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-3xl shadow-lg p-8"
                        >
                            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                                <span className="text-primary">{section.icon}</span>
                                {section.title}
                            </h2>

                            <div className="space-y-6">
                                {section.questions.map((faq, qIdx) => (
                                    <div key={qIdx} className="border-l-4 border-primary pl-6">
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.q}</h3>
                                        <p className="text-gray-600">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Contact Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-gradient-to-r from-primary to-blue-600 rounded-3xl shadow-xl p-12 text-white mt-12 text-center"
                >
                    <h2 className="text-3xl font-bold mb-4">Still need help?</h2>
                    <p className="text-blue-100 mb-6 text-lg">Contact our support team for personalized assistance</p>
                    <button className="bg-white text-primary px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-all">
                        Contact Support
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default HelpCenter;
