import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiHome, FiCalendar } from 'react-icons/fi';
import { paymentsAPI } from '../../services/api';

export default function PaymentSuccessPage() {
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get('session_id');
    const [payment, setPayment] = useState(null);

    useEffect(() => {
        if (sessionId) {
            paymentsAPI.verify(sessionId).then(r => setPayment(r.data.payment)).catch(() => { });
        }
    }, [sessionId]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-400 pt-16 px-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="card max-w-md w-full p-8 text-center"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                    <FiCheckCircle className="w-10 h-10 text-green-500" />
                </motion.div>

                <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">Payment Successful!</h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                    {payment?.type === 'booking'
                        ? 'Your visit has been booked successfully. The agent will contact you shortly.'
                        : payment?.type === 'featured'
                            ? 'Your listing is now featured and visible to more buyers.'
                            : 'Your payment has been processed successfully.'}
                </p>

                {payment && (
                    <div className="bg-gray-50 dark:bg-dark-300 rounded-xl p-4 mb-6 text-left space-y-2 text-sm">
                        <div className="flex justify-between"><span className="text-gray-400">Amount Paid</span><span className="font-semibold text-gray-900 dark:text-white">₹{payment.amount?.toLocaleString('en-IN')}</span></div>
                        <div className="flex justify-between"><span className="text-gray-400">Type</span><span className="capitalize text-gray-700 dark:text-gray-300">{payment.type}</span></div>
                        {payment.property?.title && <div className="flex justify-between"><span className="text-gray-400">Property</span><span className="text-gray-700 dark:text-gray-300 truncate max-w-[180px]">{payment.property.title}</span></div>}
                    </div>
                )}

                <div className="flex gap-3">
                    <Link to="/dashboard/bookings" className="flex-1 btn-secondary flex items-center justify-center gap-2 text-sm py-2.5">
                        <FiCalendar /> My Bookings
                    </Link>
                    <Link to="/properties" className="flex-1 btn-primary flex items-center justify-center gap-2 text-sm py-2.5">
                        <FiHome /> Browse More
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
