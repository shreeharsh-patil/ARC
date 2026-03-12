"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_INITIAL = { y: -50, opacity: 0 } as const;
const NAV_ANIMATE = { y: 0, opacity: 1 } as const;
const NAV_TRANSITION = { duration: 1, ease: "easeOut" } as const;

const MENU_VARIANTS = {
    hidden: { opacity: 0, y: "-100%" },
    visible: { opacity: 1, y: "0%", transition: { duration: 0.4, ease: "easeOut" } },
    exit:    { opacity: 0, y: "-100%", transition: { duration: 0.3, ease: "easeIn" } },
} as const;

const NAV_LINKS = [
    { href: "#home",       label: "HOME"       },
    { href: "#experience", label: "EXPERIENCE" },
    { href: "#vision",     label: "VISION"     },
    { href: "#projects",   label: "PROJECTS"   },
    { href: "#members",    label: "TEAM"        },
] as const;

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const close = () => setMenuOpen(false);

    return (
        <>
            <motion.nav
                initial={NAV_INITIAL}
                animate={NAV_ANIMATE}
                transition={NAV_TRANSITION}
                className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 sm:px-6 md:px-8 py-3 md:py-6 pointer-events-auto"
            >
                {/* Logo */}
                <Link href="/" onClick={close} className="cursor-pointer ml-1 sm:ml-4 md:ml-10">
                    <img
                        src="/logo-v2.png"
                        alt="ARC Logo"
                        className="h-14 sm:h-16 md:h-24 lg:h-32 w-auto object-contain drop-shadow-xl"
                    />
                </Link>

                {/* Desktop Nav Links */}
                <div className="hidden md:flex items-center gap-12 text-xs font-semibold tracking-[0.2em] text-black">
                    {NAV_LINKS.map(({ href, label }) => (
                        <Link key={href} href={href} className="hover:text-gray-600 transition-colors duration-300">
                            {label}
                        </Link>
                    ))}
                </div>

                {/* Desktop Action Button */}
                <button className="hidden md:block px-8 py-3 rounded-full bg-white text-black font-bold tracking-widest text-xs hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300 transform hover:scale-105">
                    EXPLORE
                </button>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden p-2 rounded-full bg-[#050505]/80 backdrop-blur-sm text-white pointer-events-auto"
                    onClick={() => setMenuOpen((o) => !o)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                >
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </motion.nav>

            {/* Mobile Full-Screen Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        key="mobile-menu"
                        variants={MENU_VARIANTS}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#050505]/95 backdrop-blur-xl md:hidden pointer-events-auto"
                    >
                        <nav className="flex flex-col items-center gap-10">
                            {NAV_LINKS.map(({ href, label }, i) => (
                                <motion.div
                                    key={href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.08, duration: 0.35 }}
                                >
                                    <Link
                                        href={href}
                                        onClick={close}
                                        className="text-2xl font-black tracking-[0.3em] text-white hover:text-gray-400 transition-colors duration-300"
                                    >
                                        {label}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.38, duration: 0.35 }}
                                className="mt-4 px-10 py-4 rounded-full bg-white text-black font-bold tracking-widest text-sm hover:bg-gray-200 active:scale-95 transition-all duration-300"
                                onClick={close}
                            >
                                EXPLORE
                            </motion.button>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

