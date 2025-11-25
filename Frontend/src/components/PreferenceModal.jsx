import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

const PreferenceModal = ({ isOpen, onClose, onSelect }) => {
    const genres = [
        { name: 'Fiction', emoji: '📚', color: 'from-blue-400 to-blue-600' },
        { name: 'Thriller', emoji: '🔪', color: 'from-red-400 to-red-600' },
        { name: 'Romance', emoji: '💖', color: 'from-pink-400 to-pink-600' },
        { name: 'Fantasy', emoji: '🐉', color: 'from-purple-400 to-purple-600' },
        { name: 'Self-help', emoji: '🌱', color: 'from-green-400 to-green-600' },
        { name: 'Biography', emoji: '✍️', color: 'from-yellow-400 to-yellow-600' },
        { name: 'Mystery', emoji: '🔍', color: 'from-indigo-400 to-indigo-600' },
        { name: 'Science Fiction', emoji: '🚀', color: 'from-cyan-400 to-cyan-600' },
    ];

    const handleSelect = (genre) => {
        onSelect(genre);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998] flex items-center justify-center p-4"
                    >
                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative"
                        >
                            {/* Close button */}
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
                            >
                                <FaTimes className="text-gray-500 text-xl" />
                            </button>

                            {/* Header */}
                            <div className="p-8 pb-6 text-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                                    className="text-6xl mb-4"
                                >
                                    📖
                                </motion.div>
                                <h2 className="text-4xl font-serif font-bold text-gray-900 mb-3">
                                    What type of books do you like?
                                </h2>
                                <p className="text-gray-600 text-lg">
                                    Select your favorite genre and we'll curate 20 amazing books just for you!
                                </p>
                            </div>

                            {/* Genre Grid */}
                            <div className="px-8 pb-8">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {genres.map((genre, index) => (
                                        <motion.button
                                            key={genre.name}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.1 * index }}
                                            whileHover={{ scale: 1.05, y: -5 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => handleSelect(genre.name)}
                                            className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ${genre.color} text-white shadow-lg hover:shadow-2xl transition-all group`}
                                        >
                                            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                                            <div className="relative z-10">
                                                <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">
                                                    {genre.emoji}
                                                </div>
                                                <div className="font-bold text-lg">
                                                    {genre.name}
                                                </div>
                                            </div>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="px-8 pb-8 text-center">
                                <p className="text-sm text-gray-500">
                                    Don't worry, you can change this anytime!
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default PreferenceModal;
