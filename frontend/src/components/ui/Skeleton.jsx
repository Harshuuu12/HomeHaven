import React from 'react';

export function PropertyCardSkeleton() {
    return (
        <div className="card overflow-hidden animate-pulse">
            <div className="bg-gray-200 dark:bg-dark-300 aspect-[4/3]" />
            <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 dark:bg-dark-300 rounded-full w-3/4" />
                <div className="h-3 bg-gray-200 dark:bg-dark-300 rounded-full w-1/2" />
                <div className="flex gap-4">
                    <div className="h-3 bg-gray-200 dark:bg-dark-300 rounded-full w-16" />
                    <div className="h-3 bg-gray-200 dark:bg-dark-300 rounded-full w-16" />
                    <div className="h-3 bg-gray-200 dark:bg-dark-300 rounded-full w-16" />
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-100 dark:border-gray-700">
                    <div className="h-5 bg-gray-200 dark:bg-dark-300 rounded-full w-24" />
                    <div className="h-5 bg-gray-200 dark:bg-dark-300 rounded-full w-14" />
                </div>
            </div>
        </div>
    );
}

export function TextSkeleton({ lines = 3, className = '' }) {
    return (
        <div className={`space-y-2 animate-pulse ${className}`}>
            {Array.from({ length: lines }).map((_, i) => (
                <div
                    key={i}
                    className="h-4 bg-gray-200 dark:bg-dark-300 rounded-full"
                    style={{ width: i === lines - 1 ? '60%' : '100%' }}
                />
            ))}
        </div>
    );
}

export function StatCardSkeleton() {
    return (
        <div className="card p-6 animate-pulse">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 dark:bg-dark-300 rounded-xl" />
                <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gray-200 dark:bg-dark-300 rounded-full w-20" />
                    <div className="h-6 bg-gray-200 dark:bg-dark-300 rounded-full w-28" />
                </div>
            </div>
        </div>
    );
}
