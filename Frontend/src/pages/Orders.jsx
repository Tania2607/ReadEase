import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import Loader from '../components/Loader';
import { FaBox, FaCheckCircle, FaTimesCircle, FaSync } from 'react-icons/fa';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const { user } = useContext(AuthContext);

    const fetchOrders = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/orders/myorders', config);
            setOrders(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleRefreshOrders = async () => {
        setRefreshing(true);
        await fetchOrders();
        setRefreshing(false);
    };

    useEffect(() => {
        fetchOrders().finally(() => setLoading(false));
    }, [user]);

    if (loading) return <Loader />;

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-4xl font-serif font-bold text-gray-900">My Orders</h1>
                    <button
                        onClick={handleRefreshOrders}
                        disabled={refreshing}
                        className="flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary/20 transition-all disabled:opacity-50"
                    >
                        <FaSync className={`${refreshing ? 'animate-spin' : ''}`} />
                        {refreshing ? 'Refreshing...' : 'Refresh Orders'}
                    </button>
                </div>

                {orders.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
                        <FaBox className="mx-auto text-gray-300 text-6xl mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900">No orders yet</h2>
                        <p className="text-gray-500">Start shopping to see your orders here.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Order ID</p>
                                        <p className="font-mono text-gray-900">{order._id}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Date</p>
                                        <p className="text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Total</p>
                                        <p className="font-bold text-primary">₹{order.totalPrice}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {order.isPaid ? (
                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                                <FaCheckCircle /> Paid
                                            </span>
                                        ) : (
                                            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                                <FaTimesCircle /> Not Paid
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="p-6">
                                    {order.orderItems.map((item, index) => (
                                        <div key={index} className="flex items-center gap-4 mb-4 last:mb-0">
                                            <img src={item.image} alt={item.title} className="w-16 h-24 object-cover rounded shadow-sm" />
                                            <div>
                                                <h4 className="font-bold text-gray-900">{item.title}</h4>
                                                <p className="text-gray-500 text-sm">Qty: {item.qty} x ₹{item.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
