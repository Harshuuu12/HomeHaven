import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiXCircle, FiArrowLeft } from 'react-icons/fi';

export default function PaymentCancelPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-400 pt-16 px-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="card max-w-md w-full p-8 text-center"
            >
                <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FiXCircle className="w-10 h-10 text-red-500" />
                </div>
                <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">Payment Cancelled</h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Your payment was cancelled. No charges were made to your account.</p>
                <Link to="/properties" className="btn-primary flex items-center justify-center gap-2">
                    <FiArrowLeft /> Back to Properties
                </Link>
            </motion.div>
        </div>
    );
}
