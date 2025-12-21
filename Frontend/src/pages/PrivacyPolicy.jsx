import { motion } from 'framer-motion';
import { FaShieldAlt, FaLock, FaCookie, FaEye } from 'react-icons/fa';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl font-serif font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
                        <FaShieldAlt className="text-primary" />
                        Privacy Policy
                    </h1>
                    <p className="text-gray-600">Last Updated: December 21, 2025</p>
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-lg p-8 space-y-8"
                >
                    {/* Introduction */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <FaEye className="text-primary" />
                            Introduction
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            ReadEase ("we", "our", or "us") operates the website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service and the choices you have associated with that data.
                        </p>
                    </section>

                    {/* Information Collection */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
                        <div className="space-y-4">
                            <div className="border-l-4 border-primary pl-6">
                                <h3 className="font-bold text-gray-900 mb-2">Personal Information</h3>
                                <p className="text-gray-700">
                                    When you create an account or make a purchase, we collect information such as your name, email address, postal address, and payment information. This information is necessary to process your orders and provide customer support.
                                </p>
                            </div>

                            <div className="border-l-4 border-blue-500 pl-6">
                                <h3 className="font-bold text-gray-900 mb-2">Device Information</h3>
                                <p className="text-gray-700">
                                    We automatically collect certain information about your device, including IP address, browser type, and pages visited. This helps us improve our website and prevent fraud.
                                </p>
                            </div>

                            <div className="border-l-4 border-green-500 pl-6">
                                <h3 className="font-bold text-gray-900 mb-2">Usage Information</h3>
                                <p className="text-gray-700">
                                    We track how you interact with our website to understand user preferences and improve the shopping experience.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* How We Use Information */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start gap-3">
                                <span className="text-primary font-bold">•</span>
                                <span>To process and fulfill your orders</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary font-bold">•</span>
                                <span>To send order confirmation and shipping updates</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary font-bold">•</span>
                                <span>To respond to customer inquiries and provide support</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary font-bold">•</span>
                                <span>To improve our website and services</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary font-bold">•</span>
                                <span>To send promotional emails (with your consent)</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary font-bold">•</span>
                                <span>To prevent fraudulent activities and protect security</span>
                            </li>
                        </ul>
                    </section>

                    {/* Data Security */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <FaLock className="text-primary" />
                            Data Security
                        </h2>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All payment information is encrypted using 256-bit SSL encryption and processed through secure payment gateways like Razorpay.
                        </p>
                        <p className="text-gray-700">
                            However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
                        </p>
                    </section>

                    {/* Cookies */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <FaCookie className="text-primary" />
                            Cookies
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            We use cookies to enhance your browsing experience. Cookies help us remember your preferences, keep you logged in, and analyze how you use our website. You can control cookie settings through your browser, but disabling cookies may limit some website functionality.
                        </p>
                    </section>

                    {/* Third-Party Services */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Third-Party Services</h2>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            We may share your information with trusted third parties for specific purposes:
                        </p>
                        <ul className="space-y-2 text-gray-700 ml-4">
                            <li>✓ Payment processors (Razorpay) for secure transaction processing</li>
                            <li>✓ Shipping partners for delivery of your orders</li>
                            <li>✓ Email service providers for communications</li>
                            <li>✓ Analytics services to understand user behavior</li>
                        </ul>
                    </section>

                    {/* User Rights */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
                        <p className="text-gray-700 mb-4">You have the right to:</p>
                        <ul className="space-y-2 text-gray-700 ml-4">
                            <li>✓ Access your personal information</li>
                            <li>✓ Correct inaccurate data</li>
                            <li>✓ Request deletion of your data</li>
                            <li>✓ Opt-out of marketing communications</li>
                            <li>✓ Request a copy of your data</li>
                        </ul>
                    </section>

                    {/* Contact */}
                    <section className="bg-blue-50 p-6 rounded-xl">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
                        <p className="text-gray-700 mb-2">
                            If you have questions about this Privacy Policy or our privacy practices, please contact us at:
                        </p>
                        <p className="text-gray-700">
                            <strong>Email:</strong> privacy@readease.com<br />
                            <strong>Support:</strong> support@readease.com
                        </p>
                    </section>

                    {/* Changes */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Policy</h2>
                        <p className="text-gray-700">
                            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
                        </p>
                    </section>
                </motion.div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
