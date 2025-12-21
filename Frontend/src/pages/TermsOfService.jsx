import { motion } from 'framer-motion';
import { FaFileContract, FaHandshake, FaExclamationTriangle, FaGavel } from 'react-icons/fa';

const TermsOfService = () => {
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
                        <FaFileContract className="text-primary" />
                        Terms of Service
                    </h1>
                    <p className="text-gray-600">Last Updated: December 21, 2025</p>
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-lg p-8 space-y-8"
                >
                    {/* Agreement */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Agreement to Terms</h2>
                        <p className="text-gray-700 leading-relaxed">
                            By accessing and using the ReadEase website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service. ReadEase reserves the right to make changes to these Terms of Service at any time and without notice.
                        </p>
                    </section>

                    {/* Use License */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Use License</h2>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            Permission is granted to temporarily download one copy of the materials (information or software) on ReadEase's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                        </p>
                        <ul className="space-y-2 text-gray-700 ml-4">
                            <li>❌ Modifying or copying the materials</li>
                            <li>❌ Using the materials for any commercial purpose or for any public display</li>
                            <li>❌ Attempting to decompile or reverse engineer any software contained on ReadEase</li>
                            <li>❌ Removing any copyright or other proprietary notations from the materials</li>
                            <li>❌ Transferring the materials to another person or "mirroring" the materials on any other server</li>
                        </ul>
                    </section>

                    {/* Disclaimer */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <FaExclamationTriangle className="text-primary" />
                            Disclaimer
                        </h2>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            The materials on ReadEase's website are provided 'as-is'. ReadEase makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                        </p>
                        <p className="text-gray-700">
                            Further, ReadEase does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its Internet web site or otherwise relating to such materials or on any sites linked to this site.
                        </p>
                    </section>

                    {/* Limitations of Liability */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitations of Liability</h2>
                        <p className="text-gray-700 leading-relaxed">
                            In no event shall ReadEase or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on ReadEase's website, even if ReadEase or a ReadEase authorized representative has been notified orally or in writing of the possibility of such damage.
                        </p>
                    </section>

                    {/* Accuracy of Materials */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Accuracy of Materials</h2>
                        <div className="border-l-4 border-primary pl-6 space-y-3">
                            <p className="text-gray-700">
                                The materials appearing on ReadEase's website could include technical, typographical, or photographic errors. ReadEase does not warrant that any of the materials on its website are accurate, complete, or current. ReadEase may make changes to the materials contained on its website at any time without notice.
                            </p>
                            <p className="text-gray-700">
                                ReadEase does not make any commitment to update the materials. Book availability, pricing, and descriptions are provided for informational purposes and may be subject to change without notice.
                            </p>
                        </div>
                    </section>

                    {/* Links */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Links</h2>
                        <p className="text-gray-700 leading-relaxed">
                            ReadEase has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by ReadEase of the site. Use of any such linked website is at the user's own risk.
                        </p>
                    </section>

                    {/* Modifications */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Modifications</h2>
                        <p className="text-gray-700 leading-relaxed">
                            ReadEase may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                        </p>
                    </section>

                    {/* Governing Law */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <FaGavel className="text-primary" />
                            Governing Law
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                        </p>
                    </section>

                    {/* User Conduct */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">User Conduct</h2>
                        <p className="text-gray-700 mb-4">You agree not to:</p>
                        <ul className="space-y-2 text-gray-700 ml-4">
                            <li>❌ Harass, threaten, or abuse other users</li>
                            <li>❌ Post false, misleading, or deceptive content</li>
                            <li>❌ Interfere with or disrupt the website or its servers</li>
                            <li>❌ Attempt to gain unauthorized access to the website</li>
                            <li>❌ Engage in any fraudulent or illegal activities</li>
                            <li>❌ Violate intellectual property rights</li>
                        </ul>
                    </section>

                    {/* Account Responsibility */}
                    <section className="bg-blue-50 p-6 rounded-xl">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Account Responsibility</h2>
                        <p className="text-gray-700 mb-4">
                            You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer. You agree to accept responsibility for all activities that occur under your account or password. ReadEase reserves the right to terminate accounts or refuse service to anyone who violates these Terms of Service.
                        </p>
                    </section>

                    {/* Contact */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
                        <p className="text-gray-700 mb-2">
                            If you have any questions about these Terms of Service, please contact us at:
                        </p>
                        <p className="text-gray-700">
                            <strong>Email:</strong> support@readease.com<br />
                            <strong>Support:</strong> www.readease.com/support
                        </p>
                    </section>
                </motion.div>
            </div>
        </div>
    );
};

export default TermsOfService;
