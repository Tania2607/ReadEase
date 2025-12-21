import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ShopProvider } from "./context/ShopContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Orders from "./pages/Orders";
import OrderSummary from "./pages/OrderSummary";
import Payment from "./pages/Payment";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import HelpCenter from "./pages/HelpCenter";
import ShippingReturns from "./pages/ShippingReturns";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
    return (
        <Router>
            <AuthProvider>
                <ShopProvider>
                    <div className="flex flex-col min-h-screen">
                        <Navbar />

                        <main className="flex-grow">
                            <Routes>
                                {/* MAIN ROUTES */}
                                <Route path="/" element={<Home />} />

                                {/* PRODUCTS */}
                                <Route path="/products" element={<ProductList />} />
                                <Route path="/product/:id" element={<ProductDetails />} />

                                {/* USER FEATURES */}
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/wishlist" element={<Wishlist />} />
                                <Route path="/orders" element={<Orders />} />
                                <Route path="/profile" element={<Profile />} />
                                <Route path="/shipping" element={<OrderSummary />} />
                                <Route path="/payment" element={<Payment />} />

                                {/* AUTH */}
                                <Route path="/login" element={<Login />} />
                                <Route path="/signup" element={<Signup />} />

                                {/* FOOTER PAGES */}
                                <Route path="/help-center" element={<HelpCenter />} />
                                <Route path="/shipping-returns" element={<ShippingReturns />} />
                                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                                <Route path="/terms-of-service" element={<TermsOfService />} />
                            </Routes>
                        </main>

                        <Footer />
                        <ToastContainer position="bottom-right" />
                    </div>
                </ShopProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;
