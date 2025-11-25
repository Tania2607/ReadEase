import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import BookCard from '../components/BookCard';
import Loader from '../components/Loader';
import { motion } from 'framer-motion';
import { FaArrowRight, FaSearch } from 'react-icons/fa';
import { useBooksSearch } from '../hooks/useBooksSearch';
import Search from '../components/Search';

const Home = () => {
    const { books, loading, error, searchBooks } = useBooksSearch();
    const [isSubscribed, setIsSubscribed] = useState(() => {
        // Initialize from localStorage
        return localStorage.getItem('newsletterSubscribed') === 'true';
    });

    useEffect(() => {
        searchBooks('subject:thriller'); // Load thrillers on initial mount
    }, []);

    const handleSubscribe = (e) => {
        e.preventDefault();
        setIsSubscribed(true);
        localStorage.setItem('newsletterSubscribed', 'true');
    };

    const handleUnsubscribe = () => {
        setIsSubscribed(false);
        localStorage.setItem('newsletterSubscribed', 'false');
    };

    const categories = [
        { name: 'Fiction', color: 'bg-blue-100 text-blue-600', icon: '📚' },
        { name: 'Thriller', color: 'bg-red-100 text-red-600', icon: '🔪' },
        { name: 'Romance', color: 'bg-pink-100 text-pink-600', icon: '💖' },
        { name: 'Fantasy', color: 'bg-purple-100 text-purple-600', icon: '🐉' },
        { name: 'Self-help', color: 'bg-green-100 text-green-600', icon: '🌱' },
        { name: 'Biography', color: 'bg-yellow-100 text-yellow-600', icon: '✍️' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section - Split Layout */}
            <section className="relative bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center min-h-[600px]">
                        {/* Left Content */}
                        <div className="w-full lg:w-1/2 py-12 lg:py-0 z-10">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <span className="text-primary font-bold tracking-wider uppercase mb-4 block">Welcome to ReadEase</span>
                                <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                                    Your Next Great <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Adventure Awaits</span>
                                </h1>
                                <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                                    Discover a world of stories, knowledge, and inspiration. From bestsellers to hidden gems, find the perfect book for every mood.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link to="/products" className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30 flex items-center justify-center gap-2">
                                        Start Reading <FaArrowRight />
                                    </Link>
                                    <Link to="/products?sort=latest" className="bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                                        New Arrivals
                                    </Link>
                                </div>

                                <div className="mt-12 flex items-center gap-8 text-gray-500">
                                    <div>
                                        <p className="text-3xl font-bold text-gray-900">Sign Up Now</p>
                                        <p className="text-sm"> Be Part of the Conversation</p>
                                    </div>
                                    <div className="w-px h-12 bg-gray-200"></div>
                                    <div>
                                        <p className="text-3xl font-bold text-gray-900">10k+</p>
                                        <p className="text-sm">Books Available</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Image */}
                        <div className="w-full lg:w-1/2 relative h-[500px] lg:h-[700px]">
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="absolute inset-0"
                            >
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-blue-50 to-purple-50 rounded-full blur-3xl opacity-60"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3&auto=format&fit=crop&w=987&q=80"
                                    alt="Books Collection"
                                    className="relative z-10 w-full h-full object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-700"
                                />

                                {/* Floating Cards */}
                                <motion.div
                                    animate={{ y: [0, -20, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-20 right-10 bg-white p-4 rounded-2xl shadow-xl z-20 max-w-xs hidden md:block"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                            <FaSearch />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm">Easy Search</p>
                                            <p className="text-xs text-gray-500">Find books instantly</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Explore Genres</h2>
                        <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {categories.map((cat, index) => (
                            <motion.div
                                key={cat.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link to={`/products?category=${cat.name}`} className="group block">
                                    <div className={`h-40 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-xl ${cat.color} bg-opacity-20 border border-transparent group-hover:border-gray-100`}>
                                        <span className="text-4xl filter drop-shadow-md transform group-hover:scale-110 transition-transform">{cat.icon}</span>
                                        <span className="font-bold text-lg text-gray-800">{cat.name}</span>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Books Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-2">Trending Thrillers</h2>
                            <p className="text-gray-500">Most popular books everyone is talking about.</p>
                        </div>
                        <Link to="/products?category=Thriller" className="text-primary font-bold hover:text-blue-700 flex items-center gap-2 transition-colors">
                            View All <FaArrowRight />
                        </Link>
                    </div>

                    {loading && <Loader />}
                    {error && <div className="text-red-500 mb-4">{error}</div>}
                    {!loading && books.length === 0 && <div className="text-gray-500">No books found.</div>}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {books.map((book) => (
                            <BookCard key={book.id} book={book} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-24 bg-secondary relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full filter blur-3xl"></div>
                    <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Stay in the Loop</h2>
                    <p className="text-gray-300 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
                        Join our community of book lovers. Get the latest updates, exclusive offers, and reading recommendations delivered to your inbox.
                    </p>

                    {!isSubscribed ? (
                        <form onSubmit={handleSubscribe} className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Your email address"
                                required
                                className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary backdrop-blur-sm transition-all"
                            />
                            <button type="submit" className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-blue-600 transition-colors shadow-lg hover:shadow-blue-500/30">
                                Subscribe
                            </button>
                        </form>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white/10 backdrop-blur-md p-8 rounded-3xl max-w-lg mx-auto border border-white/20"
                        >
                            <div className="text-green-400 text-5xl mb-4">✓</div>
                            <h3 className="text-2xl font-bold text-white mb-2">You are subscribed!</h3>
                            <p className="text-gray-300 mb-6">We'll keep you in the loop with the latest book news.</p>
                            <button
                                onClick={handleUnsubscribe}
                                className="text-white/70 hover:text-white underline text-sm transition-colors"
                            >
                                Click to unsubscribe
                            </button>
                        </motion.div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;
