import React from 'react';
import { Link } from 'react-router-dom';

const dummyPosts = [
    { id: 1, title: '10 Tips for First-Time Home Buyers in India', category: 'Buying Guide', readTime: '5 min', date: 'Feb 20, 2026', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=70', excerpt: 'Buying your first home is exciting but can be overwhelming. Here are 10 expert tips to make the process smoother.' },
    { id: 2, title: 'Top 5 Upcoming Real Estate Hotspots in Mumbai', category: 'Market Trends', readTime: '4 min', date: 'Feb 15, 2026', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=70', excerpt: 'Mumbai\'s real estate market is booming. Discover the neighborhoods with the highest growth potential.' },
    { id: 3, title: 'How to Stage Your Home for Maximum Value', category: 'Selling Tips', readTime: '6 min', date: 'Feb 10, 2026', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=70', excerpt: 'Professional staging can increase your home\'s sale price by up to 15%. Learn the secrets from top agents.' },
    { id: 4, title: 'Understanding Home Loan Interest Rates in 2026', category: 'Finance', readTime: '7 min', date: 'Feb 5, 2026', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=70', excerpt: 'With RBI policy changes, home loan rates are shifting. Here\'s what you need to know about securing the best rate.' },
    { id: 5, title: 'Renting vs. Buying: Which Is Right for You?', category: 'Analysis', readTime: '8 min', date: 'Jan 28, 2026', img: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=70', excerpt: 'We break down the financial and lifestyle factors to help you make the best decision for your situation.' },
    { id: 6, title: 'RERA Compliance: What Every Property Buyer Must Know', category: 'Legal', readTime: '5 min', date: 'Jan 20, 2026', img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=70', excerpt: 'India\'s RERA law protects home buyers. Here\'s a comprehensive guide to your rights and protections.' },
];

export default function BlogPage() {
    return (
        <div className="pt-16 min-h-screen bg-gray-50 dark:bg-dark-400">
            <div className="bg-gradient-to-br from-primary-700 to-primary-900 py-16 text-center">
                <h1 className="font-display text-4xl font-bold text-white mb-3">HomeHaven Blog</h1>
                <p className="text-primary-100">Real estate insights, market trends, and buying guides</p>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-16">
                {/* Featured Post */}
                <div className="card overflow-hidden mb-10">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="relative h-64 md:h-auto">
                            <img src={dummyPosts[0].img} className="absolute inset-0 w-full h-full object-cover" alt={dummyPosts[0].title} />
                        </div>
                        <div className="p-8 flex flex-col justify-center">
                            <span className="badge badge-blue mb-3">{dummyPosts[0].category}</span>
                            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-3">{dummyPosts[0].title}</h2>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{dummyPosts[0].excerpt}</p>
                            <div className="flex items-center justify-between text-xs text-gray-400">
                                <span>{dummyPosts[0].date}</span>
                                <span>{dummyPosts[0].readTime} read</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Rest */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {dummyPosts.slice(1).map(p => (
                        <div key={p.id} className="card overflow-hidden group cursor-pointer hover:shadow-card-hover transition-shadow">
                            <div className="relative h-44 overflow-hidden">
                                <img src={p.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={p.title} />
                                <div className="absolute top-3 left-3"><span className="badge badge-blue">{p.category}</span></div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-display font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{p.title}</h3>
                                <p className="text-xs text-gray-400 line-clamp-2 mb-3">{p.excerpt}</p>
                                <div className="flex items-center justify-between text-xs text-gray-400">
                                    <span>{p.date}</span><span>{p.readTime} read</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
