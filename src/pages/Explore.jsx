import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

export default function Explore() {
    const navigate = useNavigate()

    // Pick some nice royalty-free images
    const images = [
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80',
        'https://images.unsplash.com/photo-1604079628043-9436eae63f31?auto=format&fit=crop&w=1400&q=80',
    ]

    const [index, setIndex] = useState(0)

    // Auto-rotate slider every 4s
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length)
        }, 4000)
        return () => clearInterval(timer)
    }, [images.length])

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            {/* Top Navbar */}
            <div className="flex justify-between items-center px-6 py-4 bg-black/30 backdrop-blur-md sticky top-0 z-50">
                <h1
                    className="text-2xl font-bold cursor-pointer"
                    onClick={() => navigate('/')}
                >
                    Xeno Insights
                </h1>
                <div className="space-x-3">
                    <button
                        onClick={() => navigate('/login')}
                        className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-700 transition"
                    >
                        Login
                    </button>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700 transition"
                    >
                        Dashboard
                    </button>
                </div>
            </div>

            {/* Hero Section */}
            <div className="max-w-6xl mx-auto px-6 py-16 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl font-bold mb-4"
                >
                    Explore Powerful Analytics
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-lg md:text-xl text-white/80 mb-8"
                >
                    Dive into data-driven insights, stunning visuals, and real-time Shopify
                    analytics with Xeno Insights.
                </motion.p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => navigate('/register')}
                    className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg"
                >
                    Get Started
                </motion.button>
            </div>

            {/* Image Slider */}
            <div className="relative max-w-6xl mx-auto px-6">
                <div className="h-96 overflow-hidden rounded-2xl shadow-lg relative">
                    <AnimatePresence>
                        <motion.img
                            key={images[index]}
                            src={images[index]}
                            alt="Showcase"
                            className="absolute inset-0 w-full h-full object-cover"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8 }}
                        />
                    </AnimatePresence>
                </div>
                <div className="flex justify-center mt-4 space-x-2">
                    {images.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`h-3 w-3 rounded-full ${i === index ? 'bg-white' : 'bg-white/30'
                                }`}
                        />
                    ))}
                </div>
            </div>

            {/* Features */}
            <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
                <motion.div
                    whileHover={{ y: -4 }}
                    className="p-6 rounded-xl bg-white/5 shadow-lg"
                >
                    <h3 className="text-xl font-semibold mb-2">Real-Time Ingestion</h3>
                    <p className="text-white/70">
                        Seamlessly ingest data from multiple Shopify tenants with just a few
                        clicks.
                    </p>
                </motion.div>
                <motion.div
                    whileHover={{ y: -4 }}
                    className="p-6 rounded-xl bg-white/5 shadow-lg"
                >
                    <h3 className="text-xl font-semibold mb-2">Powerful Analytics</h3>
                    <p className="text-white/70">
                        Monitor sales, revenue, and customers in a beautiful, interactive
                        dashboard.
                    </p>
                </motion.div>
                <motion.div
                    whileHover={{ y: -4 }}
                    className="p-6 rounded-xl bg-white/5 shadow-lg"
                >
                    <h3 className="text-xl font-semibold mb-2">Multi-Tenant Support</h3>
                    <p className="text-white/70">
                        Keep your data separated and secure across multiple Shopify stores.
                    </p>
                </motion.div>
            </div>

            {/* Call to Action */}
            <div className="text-center py-16">
                <h3 className="text-3xl font-bold mb-4">Ready to explore more?</h3>
                <button
                    onClick={() => navigate('/register')}
                    className="px-8 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg hover:scale-105 transition"
                >
                    Create Your Account
                </button>
            </div>
        </div>
    )
}
