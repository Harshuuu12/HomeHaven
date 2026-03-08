import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCalendar, FiClock } from 'react-icons/fi';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-hot-toast';
import { bookingsAPI, paymentsAPI } from '../../services/api';
import useAuthStore from '../../store/authStore';
import { useNavigate } from 'react-router-dom';

const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

export default function BookVisitModal({ property, onClose }) {
    const [visitDate, setVisitDate] = useState(null);
    const [visitTime, setVisitTime] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const { isAuthenticated } = useAuthStore();
    const navigate = useNavigate();

    if (!isAuthenticated) {
        toast.error('Please login to book a visit');
        navigate('/auth/login');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!visitDate || !visitTime) { toast.error('Please select date and time'); return; }
        setLoading(true);
        try {
            // Create booking
            const { data: bookingData } = await bookingsAPI.create({
                propertyId: property._id,
                visitDate: visitDate.toISOString(),
                visitTime,
                message,
            });

            // Create Stripe checkout for booking fee
            const { data: paymentData } = await paymentsAPI.createCheckout({
                type: 'booking',
                propertyId: property._id,
                bookingId: bookingData.booking._id,
            });

            toast.success('Redirecting to payment...');
            window.location.href = paymentData.url;
        } catch (err) {
            console.error('Payment Error:', err);
            toast.error(err.response?.data?.message || 'Booking failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    onClick={onClose}
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative card w-full max-w-md p-6 z-10"
                >
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white">Book a Visit</h2>
                        <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-300 transition-colors">
                            <FiX className="w-5 h-5 text-gray-500" />
                        </button>
                    </div>

                    {/* Property Preview */}
                    <div className="flex gap-3 bg-gray-50 dark:bg-dark-300 rounded-xl p-3 mb-5">
                        <img
                            src={property.images?.[0]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=200&q=60'}
                            className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                            alt={property.title}
                        />
                        <div className="min-w-0">
                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm truncate">{property.title}</h4>
                            <p className="text-xs text-gray-400 truncate">{property.location?.city}</p>
                            <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold mt-0.5">
                                Booking Fee: ₹{(500).toLocaleString('en-IN')}
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">
                                <FiCalendar className="inline mr-1.5 text-primary-500" />Visit Date
                            </label>
                            <DatePicker
                                selected={visitDate}
                                onChange={setVisitDate}
                                minDate={new Date()}
                                placeholderText="Select a date"
                                className="input-field"
                                wrapperClassName="w-full"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">
                                <FiClock className="inline mr-1.5 text-primary-500" />Preferred Time
                            </label>
                            <div className="grid grid-cols-4 gap-2">
                                {timeSlots.map(slot => (
                                    <button
                                        key={slot}
                                        type="button"
                                        onClick={() => setVisitTime(slot)}
                                        className={`text-xs py-2 px-1 rounded-lg border transition-colors ${visitTime === slot
                                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium'
                                            : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-primary-300'
                                            }`}
                                    >
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Message (optional)</label>
                            <textarea
                                className="input-field resize-none text-sm"
                                rows={2}
                                placeholder="Any notes for the agent?"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                            {loading ? 'Processing...' : 'Confirm & Pay ₹500'}
                        </button>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
