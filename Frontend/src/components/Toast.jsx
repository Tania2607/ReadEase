import { useEffect, useState } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Toast = ({ type, message, onClose }) => {
    const [progress, setProgress] = useState(100);

    useEffect(() => {
        const duration = 3000;
        const interval = 30;
        const decrement = (interval / duration) * 100;

        const progressTimer = setInterval(() => {
            setProgress(prev => {
                if (prev <= 0) {
                    clearInterval(progressTimer);
                    return 0;
                }
                return prev - decrement;
            });
        }, interval);

        const closeTimer = setTimeout(() => {
            onClose();
        }, duration);

        return () => {
            clearInterval(progressTimer);
            clearTimeout(closeTimer);
        };
    }, [onClose]);

    const config = {
        success: {
            icon: FaCheckCircle,
            iconColor: 'text-green-500',
            bgGradient: 'from-green-50 to-emerald-50',
            borderColor: 'border-green-400',
            progressColor: 'bg-green-500',
        },
        error: {
            icon: FaExclamationCircle,
            iconColor: 'text-red-500',
            bgGradient: 'from-red-50 to-rose-50',
            borderColor: 'border-red-400',
            progressColor: 'bg-red-500',
        },
        warning: {
            icon: FaExclamationTriangle,
            iconColor: 'text-amber-500',
            bgGradient: 'from-amber-50 to-yellow-50',
            borderColor: 'border-amber-400',
            progressColor: 'bg-amber-500',
        },
        info: {
            icon: FaInfoCircle,
            iconColor: 'text-blue-500',
            bgGradient: 'from-blue-50 to-cyan-50',
            borderColor: 'border-blue-400',
            progressColor: 'bg-blue-500',
        }
    };

    const { icon: Icon, iconColor, bgGradient, borderColor, progressColor } = config[type];

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: -50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`fixed top-6 right-6 z-[9999] w-full max-w-sm`}
            >
                <div className={`relative bg-gradient-to-br ${bgGradient} backdrop-blur-xl rounded-2xl shadow-2xl border-2 ${borderColor} overflow-hidden`}>
                    {/* Progress bar */}
                    <div className="absolute bottom-0 left-0 h-1 bg-gray-200/30 w-full">
                        <motion.div
                            className={`h-full ${progressColor}`}
                            style={{ width: `${progress}%` }}
                            transition={{ duration: 0.03 }}
                        />
                    </div>

                    <div className="p-5 flex items-start gap-4">
                        {/* Animated Icon */}
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                            className={`flex-shrink-0`}
                        >
                            <div className={`w-12 h-12 rounded-full bg-white/80 flex items-center justify-center shadow-lg`}>
                                <Icon className={`${iconColor} text-2xl`} />
                            </div>
                        </motion.div>

                        {/* Message */}
                        <div className="flex-1 pt-1">
                            <p className="text-gray-800 font-semibold text-base leading-relaxed">
                                {message}
                            </p>
                        </div>

                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-white/50 rounded-lg"
                        >
                            <FaTimes className="text-lg" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default Toast;
