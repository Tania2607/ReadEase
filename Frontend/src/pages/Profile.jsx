import { useContext, useState, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import ShopContext from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaCalendar, FaShoppingBag, FaHeart, FaShoppingCart, FaEdit, FaSave, FaTimes, FaSync } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Profile = () => {
    const { user, logout, setUser } = useContext(AuthContext);
    const { cart, wishlist } = useContext(ShopContext);
    const navigate = useNavigate();

    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchOrders = async () => {
        if (!user) return;
        try {
            setLoading(true);
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/orders/myorders', config);
            setOrders(data);
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRefreshOrders = async () => {
        setRefreshing(true);
        await fetchOrders();
        setRefreshing(false);
        toast.success('Orders updated!');
    };

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        setName(user.name);
        setEmail(user.email);

        // Fetch user orders
        fetchOrders();
    }, [user, navigate]);

    const handleSaveProfile = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.put(
                'http://localhost:5000/api/users/profile',
                { name, email },
                config
            );

            setUser({ ...user, name: data.name, email: data.email });
            toast.success('Profile updated successfully!');
            setIsEditing(false);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        }
    };

    if (!user) return null;

    const joinDate = new Date(user.createdAt || Date.now()).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
    });

    const totalSpent = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-12">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header Card */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8"
                >
                    <div className="bg-gradient-to-r from-primary via-blue-600 to-purple-600 h-32 relative">
                        <div className="absolute -bottom-16 left-8">
                            <div className="w-32 h-32 bg-gradient-to-br from-white to-gray-100 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
                                <FaUser className="text-5xl text-primary" />
                            </div>
                        </div>
                    </div>

                    <div className="pt-20 pb-8 px-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div className="flex-1">
                                {isEditing ? (
                                    <div className="space-y-4">
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="text-3xl font-bold text-gray-900 bg-gray-50 border-2 border-primary/30 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary"
                                        />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="text-lg text-gray-600 bg-gray-50 border-2 border-primary/30 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary"
                                        />
                                    </div>
                                ) : (
                                    <>
                                        <h1 className="text-4xl font-bold text-gray-900 mb-2">{user.name}</h1>
                                        <div className="flex items-center gap-2 text-gray-600 mb-3">
                                            <FaEnvelope className="text-primary" />
                                            <span className="text-lg">{user.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-500">
                                            <FaCalendar className="text-primary" />
                                            <span>Member since {joinDate}</span>
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="flex gap-3">
                                {isEditing ? (
                                    <>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={handleSaveProfile}
                                            className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-green-600 transition-all"
                                        >
                                            <FaSave /> Save
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => {
                                                setIsEditing(false);
                                                setName(user.name);
                                                setEmail(user.email);
                                            }}
                                            className="flex items-center gap-2 bg-gray-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-gray-600 transition-all"
                                        >
                                            <FaTimes /> Cancel
                                        </motion.button>
                                    </>
                                ) : (
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setIsEditing(true)}
                                        className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-blue-600 transition-all"
                                    >
                                        <FaEdit /> Edit Profile
                                    </motion.button>
                                )}
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={logout}
                                    className="bg-red-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-red-600 transition-all"
                                >
                                    Logout
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm font-semibold mb-1">Total Orders</p>
                                <p className="text-3xl font-bold text-gray-900">{orders.length}</p>
                            </div>
                            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                                <FaShoppingBag className="text-2xl text-blue-500" />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-500"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm font-semibold mb-1">Total Spent</p>
                                <p className="text-3xl font-bold text-gray-900">₹{totalSpent.toFixed(0)}</p>
                            </div>
                            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                                <span className="text-2xl font-bold text-green-500">₹</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-red-500 cursor-pointer hover:shadow-xl transition-shadow"
                        onClick={() => navigate('/wishlist')}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm font-semibold mb-1">Wishlist</p>
                                <p className="text-3xl font-bold text-gray-900">{wishlist.length}</p>
                            </div>
                            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center">
                                <FaHeart className="text-2xl text-red-500" />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500 cursor-pointer hover:shadow-xl transition-shadow"
                        onClick={() => navigate('/cart')}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm font-semibold mb-1">Cart Items</p>
                                <p className="text-3xl font-bold text-gray-900">{cart.length}</p>
                            </div>
                            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
                                <FaShoppingCart className="text-2xl text-purple-500" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Recent Orders */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white rounded-3xl shadow-xl p-8"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                            <FaShoppingBag className="text-primary" />
                            Recent Orders
                        </h2>
                        <button
                            onClick={handleRefreshOrders}
                            disabled={refreshing}
                            className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-lg font-semibold hover:bg-primary/20 transition-all disabled:opacity-50"
                        >
                            <FaSync className={`${refreshing ? 'animate-spin' : ''}`} />
                            {refreshing ? 'Refreshing...' : 'Refresh'}
                        </button>
                    </div>

                    {loading ? (
                        <div className="text-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                        </div>
                    ) : orders.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">📦</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h3>
                            <p className="text-gray-500 mb-6">Start shopping to see your orders here!</p>
                            <button
                                onClick={() => navigate('/products')}
                                className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg"
                            >
                                Browse Books
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.slice(0, 5).map((order) => (
                                <div
                                    key={order._id}
                                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                                    onClick={() => navigate('/orders')}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                            <FaShoppingBag className="text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">Order #{order._id.slice(-8)}</p>
                                            <p className="text-sm text-gray-500">
                                                {new Date(order.createdAt).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-primary text-lg">₹{order.totalPrice.toFixed(2)}</p>
                                        <span className={`text-xs px-3 py-1 rounded-full ${order.isPaid
                                                ? 'bg-green-100 text-green-600'
                                                : 'bg-yellow-100 text-yellow-600'
                                            }`}>
                                            {order.isPaid ? 'Paid' : 'Pending'}
                                        </span>
                                    </div>
                                </div>
                            ))}

                            {orders.length > 5 && (
                                <button
                                    onClick={() => navigate('/orders')}
                                    className="w-full text-center text-primary font-bold py-3 hover:bg-blue-50 rounded-xl transition-colors"
                                >
                                    View All Orders →
                                </button>
                            )}
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;
