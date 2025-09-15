import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Home() {
    const navigate = useNavigate()

    return (
        <div className="relative min-h-screen flex items-center justify-center text-white">
            {/* Direct .mp4 link (right-click video → “Copy video address”) */}
            <video
                className="absolute inset-0 w-full h-full object-cover"
                src="https://www.pexels.com/download/video/6994417/"
                autoPlay
                muted
                loop
                playsInline
            />

            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-black/40" />

            <div className="relative z-10 flex items-center justify-center text-center p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
                >
                    <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">Xeno Insights</h1>
                    <p className="mb-6 text-lg">
                        Multi-tenant Shopify ingestion &amp; analytics — demo
                    </p>
                    <div className="space-x-4">
                        <button
                            onClick={() => navigate('/login')}
                            className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg hover:scale-105 transform transition"
                        >
                            Get Started
                        </button>

                        <a
                            onClick={() => navigate('/explore')}
                            className="px-6 py-3 rounded-lg border border-white/30 hover:bg-white/10 cursor-pointer"
                        >
                            Explore
                        </a>

                    </div>
                </motion.div>
            </div>
        </div>
    )
}
