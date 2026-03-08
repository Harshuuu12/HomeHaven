import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';

export default function LoadingPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-dark-400 flex flex-col items-center justify-center">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full mb-6"
            />
            <div className="flex items-center gap-2">
                <HiOutlineBuildingOffice2 className="text-primary-600 w-6 h-6" />
                <span className="font-display font-bold text-xl text-gray-800 dark:text-white">
                    Home<span className="text-primary-600">Haven</span>
                </span>
            </div>
        </div>
    );
}
