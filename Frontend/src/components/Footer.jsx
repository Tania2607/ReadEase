import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    const [isSubscribed, setIsSubscribed] = useState(() => {
        // Initialize from localStorage
        return localStorage.getItem('newsletterSubscribed') === 'true';
    });

    const handleSubscribe = (e) => {
        e.preventDefault();
        setIsSubscribed(true);
        localStorage.setItem('newsletterSubscribed', 'true');
    };

    const handleUnsubscribe = () => {
        setIsSubscribed(false);
        localStorage.setItem('newsletterSubscribed', 'false');
    };

    return (
        <footer className="bg-gray-900 text-white pt-20 pb-10 mt-auto">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="col-span-1">
                        <Link to="/" className="text-3xl font-serif font-bold mb-6 block text-white hover:text-primary transition-colors">ReadEase</Link>
                        <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                            Your premier destination for literary adventures. Discover, collect, and enjoy the world's best stories.
                        </p>
                        <div className="flex space-x-4">
                            {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, index) => (
                                <a key={index} href="#" className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-white">Explore</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link to="/products" className="hover:text-primary transition-colors hover:pl-2 inline-block duration-300">All Books</Link></li>
                            <li><Link to="/products?category=Fiction" className="hover:text-primary transition-colors hover:pl-2 inline-block duration-300">Fiction</Link></li>
                            <li><Link to="/products?category=Thriller" className="hover:text-primary transition-colors hover:pl-2 inline-block duration-300">Thriller</Link></li>
                            <li><Link to="/products?sort=newest" className="hover:text-primary transition-colors hover:pl-2 inline-block duration-300">New Arrivals</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-white">Support</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link to="/help-center" className="hover:text-primary transition-colors hover:pl-2 inline-block duration-300">Help Center</Link></li>
                            <li><Link to="/shipping-returns" className="hover:text-primary transition-colors hover:pl-2 inline-block duration-300">Shipping & Returns</Link></li>
                            <li><Link to="/privacy-policy" className="hover:text-primary transition-colors hover:pl-2 inline-block duration-300">Privacy Policy</Link></li>
                            <li><Link to="/terms-of-service" className="hover:text-primary transition-colors hover:pl-2 inline-block duration-300">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-white">Stay Updated</h4>
                        <p className="text-gray-400 mb-6">Subscribe to our newsletter for the latest book releases and exclusive offers.</p>

                        {!isSubscribed ? (
                            <form onSubmit={handleSubscribe} className="flex flex-col space-y-4">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                    className="bg-gray-800 border border-gray-700 rounded-xl px-6 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white transition-all"
                                />
                                <button type="submit" className="bg-primary text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-colors shadow-lg hover:shadow-blue-500/30">
                                    Subscribe Now
                                </button>
                            </form>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700"
                            >
                                <div className="text-green-400 text-3xl mb-3">✓</div>
                                <h5 className="text-lg font-bold text-white mb-2">You're subscribed!</h5>
                                <p className="text-gray-400 text-sm mb-4">We'll keep you in the loop.</p>
                                <button
                                    onClick={handleUnsubscribe}
                                    className="text-gray-400 hover:text-white underline text-sm transition-colors"
                                >
                                    Click to unsubscribe
                                </button>
                            </motion.div>
                        )}
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p className="flex items-center justify-center gap-2">
                        &copy; {new Date().getFullYear()} ReadEase. Designed with <FaHeart className="text-red-500 animate-pulse" /> for book lovers.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
