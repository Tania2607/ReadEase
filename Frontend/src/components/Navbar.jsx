import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import ShopContext from '../context/ShopContext';
import { FaShoppingCart, FaHeart, FaUser, FaSearch, FaBars, FaTimes, FaBookOpen, FaHome } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cart, wishlist } = useContext(ShopContext);
    const [keyword, setKeyword] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close profile dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileOpen && !e.target.closest('.profile-dropdown')) {
                setProfileOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [profileOpen]);

    const submitHandler = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
            navigate(`/products?keyword=${keyword}`);
            setKeyword('');
        } else {
            navigate('/products');
        }
    };

    return (
        <nav className="relative w-full z-50 bg-white shadow-md transition-all duration-300">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-primary font-serif group">
                    <FaBookOpen className="text-3xl transform group-hover:rotate-12 transition-transform duration-300" />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-600 to-purple-600">ReadEase</span>
                </Link>

                <div className="hidden md:flex flex-1 mx-10 max-w-xl">
                    <form onSubmit={submitHandler} className="w-full relative group">
                        <input
                            type="text"
                            placeholder="Search for books, authors..."
                            className="w-full bg-gradient-to-r from-gray-100 to-blue-50 border-2 border-transparent focus:bg-white focus:border-primary/50 rounded-full py-3 px-6 pl-12 focus:ring-4 focus:ring-primary/20 transition-all shadow-md focus:shadow-lg"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                        <FaSearch className="absolute left-4 top-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                    </form>
                </div>

                <div className="hidden md:flex items-center space-x-8">
                    <Link to="/" className="text-gray-600 hover:text-primary font-semibold transition-colors flex items-center gap-1 relative group">
                        <FaHome size={18} />
                        <span>Home</span>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link to="/products" className="text-gray-600 hover:text-primary font-semibold transition-colors relative group">
                        <span>Browse</span>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    <Link to="/wishlist" className="relative text-gray-600 hover:text-red-500 transition-all transform hover:scale-110">
                        <FaHeart size={22} />
                        {wishlist.length > 0 && (
                            <motion.span
                                initial={{ scale: 0 }} animate={{ scale: 1 }}
                                className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg"
                            >
                                {wishlist.length}
                            </motion.span>
                        )}
                    </Link>

                    <Link to="/cart" className="relative text-gray-600 hover:text-primary transition-all transform hover:scale-110">
                        <FaShoppingCart size={22} />
                        {cart.length > 0 && (
                            <motion.span
                                initial={{ scale: 0 }} animate={{ scale: 1 }}
                                className="absolute -top-2 -right-2 bg-gradient-to-r from-primary to-purple-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg"
                            >
                                {cart.length}
                            </motion.span>
                        )}
                    </Link>

                    {user ? (
                        <div className="relative profile-dropdown">
                            <button
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="flex items-center space-x-2 text-gray-700 hover:text-primary font-medium transition-all"
                            >
                                <div className="w-10 h-10 bg-gradient-to-br from-primary via-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-shadow">
                                    <FaUser size={16} />
                                </div>
                                <span className="font-semibold">{user.name.split(' ')[0]}</span>
                            </button>
                            {profileOpen && (
                                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden z-50">
                                    <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-100">
                                        <p className="text-sm text-gray-500">Signed in as</p>
                                        <p className="text-sm font-bold text-gray-900 truncate">{user.email}</p>
                                    </div>
                                    <Link to="/profile" onClick={() => setProfileOpen(false)} className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-colors hover:text-primary font-medium">My Profile</Link>
                                    <Link to="/orders" onClick={() => setProfileOpen(false)} className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-colors hover:text-primary">My Orders</Link>
                                    <button onClick={() => { logout(); setProfileOpen(false); }} className="block w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors font-medium">Logout</button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link to="/login" className="bg-gradient-to-r from-primary to-blue-600 text-white px-7 py-2.5 rounded-full font-bold hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                            Login
                        </Link>
                    )}
                </div>

                <button className="md:hidden text-gray-600 p-2" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
                    >
                        <div className="p-6 space-y-6">
                            <form onSubmit={submitHandler} className="relative">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="w-full bg-gray-100 rounded-full py-3 px-5 pl-12 focus:ring-2 focus:ring-primary/50 outline-none"
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                />
                                <FaSearch className="absolute left-4 top-3.5 text-gray-400" />
                            </form>
                            <div className="space-y-4">
                                <Link to="/" className="flex items-center gap-3 text-gray-700 font-medium text-lg" onClick={() => setIsOpen(false)}>
                                    <FaHome className="text-primary" /> Home
                                </Link>
                                <Link to="/products" className="flex items-center gap-3 text-gray-700 font-medium text-lg" onClick={() => setIsOpen(false)}>
                                    <FaBookOpen className="text-primary" /> Browse Books
                                </Link>
                                <Link to="/wishlist" className="flex justify-between items-center text-gray-700 font-medium text-lg" onClick={() => setIsOpen(false)}>
                                    <span className="flex items-center gap-3"><FaHeart className="text-red-500" /> Wishlist</span>
                                    <span className="bg-red-100 text-red-500 px-3 py-1 rounded-full text-sm font-bold">{wishlist.length}</span>
                                </Link>
                                <Link to="/cart" className="flex justify-between items-center text-gray-700 font-medium text-lg" onClick={() => setIsOpen(false)}>
                                    <span className="flex items-center gap-3"><FaShoppingCart className="text-primary" /> Cart</span>
                                    <span className="bg-blue-100 text-blue-500 px-3 py-1 rounded-full text-sm font-bold">{cart.length}</span>
                                </Link>
                            </div>
                            <div className="pt-6 border-t border-gray-100">
                                {user ? (
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{user.name}</p>
                                                <p className="text-sm text-gray-500">{user.email}</p>
                                            </div>
                                        </div>
                                        <Link to="/profile" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>My Profile</Link>
                                        <Link to="/orders" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>My Orders</Link>
                                        <button onClick={() => { logout(); setIsOpen(false); }} className="block w-full text-left text-red-500 font-medium">Logout</button>
                                    </div>
                                ) : (
                                    <Link to="/login" className="block text-center bg-gradient-to-r from-primary to-blue-600 text-white py-3 rounded-xl font-bold shadow-lg" onClick={() => setIsOpen(false)}>Login / Sign Up</Link>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
