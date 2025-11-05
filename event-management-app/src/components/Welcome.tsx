"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import React from 'react'
import { Button } from './ui/button'
import { LogIn, Sparkles } from 'lucide-react'

const Welcome = () => {
    return (
        <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-linear-to-br from-[#6A0DAD] via-[#8B5CF6] to-[#FFD700] text-white">
            {/* ✨ Background Glow Effects */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/3 left-1/4 w-2/3 h-72 bg-purple-500/40 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-yellow-400/30 rounded-full blur-3xl animate-pulse"></div>
            </div>

            {/* ✨ App Title */}
            <motion.h1
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-5xl md:text-6xl font-bold text-center drop-shadow-lg"
            >
                Welcome to <span className="text-yellow-400">Twilight Luxe</span>
            </motion.h1>

            {/* ✨ Subtitle */}
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="mt-4 text-lg md:text-xl text-center text-white/90 max-w-2xl"
            >
                Manage events, connect providers, and craft unforgettable experiences — all in one elegant dashboard.
            </motion.p>

            {/* ✨ Animated Buttons */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-10 flex gap-4"
            >
                {/* Dashboard Button */}
                <Link href="/dashboard">
                    <Button
                        size="lg"
                        className="bg-yellow-400 text-black hover:bg-yellow-500 font-semibold px-8 py-3 rounded-xl flex items-center gap-2"
                    >
                        <Sparkles className="w-5 h-5" />
                        Enter Dashboard
                    </Button>
                </Link>

                {/* Login Button */}
                <Link href="/sign-in">
                    <Button
                        size="lg"
                        variant="outline"
                        className="border-yellow-400 text-yellow-600 hover:bg-yellow-400 hover:text-black font-semibold px-8 py-3 rounded-xl flex items-center gap-2 transition-colors"
                    >
                        <LogIn className="w-5 h-5" />
                        Login
                    </Button>
                </Link>
            </motion.div>


            {/* ✨ Footer Text */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="absolute bottom-8 text-sm text-white/70"
            >
                © {new Date().getFullYear()} Twilight Luxe Creations — Open the Future ✨
            </motion.p>
        </main>
    )
}

export default Welcome
