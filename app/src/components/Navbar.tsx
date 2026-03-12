"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const NAV_INITIAL = { y: -50, opacity: 0 } as const;
const NAV_ANIMATE = { y: 0, opacity: 1 } as const;
const NAV_TRANSITION = { duration: 1, ease: "easeOut" } as const;

export default function Navbar() {
    return (
        <motion.nav
            initial={NAV_INITIAL}
            animate={NAV_ANIMATE}
            transition={NAV_TRANSITION}
            className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 pointer-events-auto"
        >
            {/* Logo */}
            <Link href="/" className="cursor-pointer ml-10">
                <img
                    src="/logo-v2.png"
                    alt="ARC Logo"
                    className="h-24 md:h-32 w-auto object-contain drop-shadow-xl"
                />
            </Link>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-12 text-xs font-semibold tracking-[0.2em] text-black">
                <Link href="#home" className="hover:text-gray-600 transition-colors duration-300">HOME</Link>
                <Link href="#experience" className="hover:text-gray-600 transition-colors duration-300">EXPERIENCE</Link>
                <Link href="#vision" className="hover:text-gray-600 transition-colors duration-300">VISION</Link>
            </div>

            {/* Action Button */}
            <button className="px-8 py-3 rounded-full bg-white text-black font-bold tracking-widest text-xs hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300 transform hover:scale-105">
                EXPLORE
            </button>
        </motion.nav>
    );
}

