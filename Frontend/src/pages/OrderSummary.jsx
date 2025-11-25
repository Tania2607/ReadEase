import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ShopContext from '../context/ShopContext';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaCreditCard, FaMapMarkerAlt } from 'react-icons/fa';

const OrderSummary = () => {
    const { cart, setCart } = useContext(ShopContext);
    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [country, setCountry] = useState('');

    const itemsPrice = cart.reduce((acc, item) => acc + item.qty * item.price, 0);
    const shippingPrice = itemsPrice > 1000 ? 0 : 100;
    const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
    const totalPrice = (itemsPrice + shippingPrice + taxPrice).toFixed(2);

    useEffect(() => {
        if (!user) navigate('/login');
        if (cart.length === 0) navigate('/cart');
    }, [user, cart, navigate]);

    const loadRazorpay = (src) => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const placeOrderHandler = async () => {
        if (!address || !city || !postalCode || !country) {
            toast.error('Please fill in all address fields');
            return;
        }

        const res = await loadRazorpay('https://checkout.razorpay.com/v1/checkout.js');
        if (!res) {
            toast.error('Razorpay SDK failed to load. Are you online?');
            return;
        }

        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };

            const orderData = {
                orderItems: cart,
                shippingAddress: { address, city, postalCode, country },
                paymentMethod: 'Razorpay',
                itemsPrice,
                shippingPrice,
                taxPrice,
                totalPrice
            };

            const { data: createdOrder } = await axios.post('http://localhost:5000/api/orders', orderData, config);
            const { data: keyId } = await axios.get('http://localhost:5000/api/config/razorpay');

            const options = {
                key: keyId,
                amount: createdOrder.totalPrice * 100,
                currency: 'INR',
                name: 'ReadEase',
                description: 'Book Purchase',
                image: '/logo.png',
                order_id: createdOrder.razorpayOrderId,
                handler: async function (response) {
                    const paymentResult = {
                        id: response.razorpay_payment_id,
                        status: 'completed',
                        update_time: Date.now(),
                        email_address: user.email
                    };

                    await axios.put(`http://localhost:5000/api/orders/${createdOrder._id}/pay`, paymentResult, config);

                    // Clear cart from backend
                    try {
                        await axios.delete('http://localhost:5000/api/users/cart/clear', config);

                        // Update user data in both localStorage and context
                        const updatedUser = { ...user, cart: [] };
                        localStorage.setItem('userInfo', JSON.stringify(updatedUser));
                        setUser(updatedUser);
                    } catch (err) {
                        console.error('Failed to clear cart:', err);
                    }

                    toast.success('Payment Successful! Your order has been placed.');
                    setCart([]);
                    navigate('/orders');
                },
                prefill: {
                    name: user.name,
                    email: user.email,
                    contact: '9999999999'
                },
                theme: {
                    color: '#2563eb'
                }
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();

        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || error.message);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-serif font-bold text-gray-900 mb-8">Checkout</h1>
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Shipping Form */}
                    <div className="w-full lg:w-2/3">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <FaMapMarkerAlt className="text-primary" /> Shipping Address
                            </h2>
                            <form className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Street Address"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="City"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none"
                                        value={city}
                                        onChange={(e) => setCity(e.target.value)}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Postal Code"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none"
                                        value={postalCode}
                                        onChange={(e) => setPostalCode(e.target.value)}
                                    />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Country"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none"
                                    value={country}
                                    onChange={(e) => setCountry(e.target.value)}
                                />
                            </form>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="w-full lg:w-1/3">
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sticky top-24">
                            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-600"><span>Items</span><span>₹{itemsPrice.toFixed(2)}</span></div>
                                <div className="flex justify-between text-gray-600"><span>Shipping</span><span>₹{shippingPrice.toFixed(2)}</span></div>
                                <div className="flex justify-between text-gray-600"><span>Tax</span><span>₹{taxPrice.toFixed(2)}</span></div>
                                <div className="border-t pt-4 flex justify-between items-center">
                                    <span className="text-lg font-bold text-gray-900">Total</span>
                                    <span className="text-2xl font-bold text-primary">₹{totalPrice}</span>
                                </div>
                            </div>
                            <button
                                onClick={placeOrderHandler}
                                className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30 flex justify-center items-center gap-2"
                            >
                                <FaCreditCard /> Pay with Razorpay
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSummary;
