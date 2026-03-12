"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import Navbar from "./Navbar";

const stats = [
    { value: "7+", label: "Projects" },
    { value: "10", label: "Members"  },
    { value: "3",  label: "Awards"   },
];

export default function HeroOverlay() {
    const shouldReduce = useReducedMotion();

    const fade = useMemo(
        () =>
            (delay = 0) => ({
                initial: shouldReduce ? {} : { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: shouldReduce
                    ? { duration: 0 }
                    : { duration: 0.9, delay, ease: "easeOut" as const },
            }),
        [shouldReduce]
    );

    const statsAnim = useMemo(
        () => ({
            initial: shouldReduce ? {} : { opacity: 0, x: 30 },
            animate: { opacity: 1, x: 0 },
            transition: shouldReduce
                ? { duration: 0 }
                : { duration: 0.9, delay: 0.9, ease: "easeOut" as const },
        }),
        [shouldReduce]
    );

    return (
        <>
            <Navbar />

            {/* ── Mobile layout: stacked at bottom-center ── */}
            <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-3 px-4 pb-6 pointer-events-none select-none sm:hidden">

                {/* Eyebrow */}
                <motion.p
                    {...fade(0.3)}
                    className="text-[9px] font-bold tracking-[0.25em] text-black uppercase"
                >
                    Student-Led · Aerospace &amp; Robotics
                </motion.p>

                {/* Headline */}
                <motion.h1
                    {...fade(0.45)}
                    className="text-3xl font-black tracking-tight leading-none text-white drop-shadow-2xl text-center"
                >
                    ADVANCED<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500">
                        ROTORCRAFT
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    {...fade(0.6)}
                    className="text-slate-300/80 text-xs font-light leading-relaxed text-center max-w-[260px]"
                >
                    Pushing the boundaries of drone systems, autonomy &amp; aerospace innovation.
                </motion.p>

                {/* Trophy badge */}
                <motion.div {...fade(0.65)} className="flex items-center justify-center">
                    <span className="text-xs font-extrabold tracking-widest text-yellow-300 uppercase drop-shadow-[0_0_8px_rgba(253,224,71,0.6)]">
                        🏆 CONVERGE 3.0 — 1st Place
                    </span>
                </motion.div>

                {/* Stats row */}
                <motion.div {...statsAnim} className="flex gap-2 w-full justify-center">
                    {stats.map((s) => (
                        <div
                            key={s.label}
                            className="flex flex-col items-center px-4 py-2.5 rounded-xl border border-white/20 bg-white/[0.08] backdrop-blur-md flex-1 max-w-[90px]"
                        >
                            <span className="text-xl font-black text-white leading-none">{s.value}</span>
                            <span className="text-[10px] text-sky-300 tracking-widest uppercase mt-0.5 font-medium">{s.label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* CTAs */}
                <motion.div {...fade(0.8)} className="flex gap-2 pt-1 pointer-events-auto">
                    <a
                        href="#projects"
                        className="px-4 py-2 rounded-full bg-white text-black text-[10px] font-bold tracking-widest active:scale-95 transition-all duration-200"
                    >
                        VIEW PROJECTS
                    </a>
                    <a
                        href="#members"
                        className="px-4 py-2 rounded-full border border-white/20 text-white text-[10px] font-bold tracking-widest active:scale-95 transition-all duration-200"
                    >
                        THE TEAM
                    </a>
                </motion.div>
            </div>

            {/* ── Desktop layout: bottom-left + bottom-right ── */}

            {/* Bottom-left: brand headline */}
            <div className="hidden sm:flex absolute bottom-10 left-8 md:left-14 flex-col gap-4 pointer-events-none select-none">

                <motion.p
                    {...fade(0.4)}
                    className="text-[10px] sm:text-xs font-bold tracking-[0.3em] text-black uppercase"
                >
                    Student-Led · Aerospace &amp; Robotics
                </motion.p>

                <motion.h1
                    {...fade(0.55)}
                    className="text-5xl md:text-7xl font-black tracking-tight leading-none text-white drop-shadow-2xl"
                >
                    ADVANCED<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500">
                        ROTORCRAFT
                    </span>
                </motion.h1>

                <motion.p
                    {...fade(0.7)}
                    className="text-slate-300/80 text-sm sm:text-base font-light max-w-xs leading-relaxed"
                >
                    Pushing the boundaries of drone systems,<br />
                    autonomy &amp; aerospace innovation.
                </motion.p>

                <motion.div {...fade(0.85)} className="flex gap-3 pt-1 pointer-events-auto">
                    <a
                        href="#projects"
                        className="px-5 py-2.5 rounded-full bg-white text-black text-xs font-bold tracking-widest hover:shadow-[0_0_24px_rgba(255,255,255,0.35)] hover:scale-105 transition-all duration-300"
                    >
                        VIEW PROJECTS
                    </a>
                    <a
                        href="#members"
                        className="px-5 py-2.5 rounded-full border border-white/20 text-white text-xs font-bold tracking-widest hover:border-white/50 hover:bg-white/5 transition-all duration-300"
                    >
                        THE TEAM
                    </a>
                </motion.div>
            </div>

            {/* Bottom-right: stats panel */}
            <div className="hidden sm:flex absolute bottom-10 right-8 md:right-14 pointer-events-none select-none">
                <motion.div {...statsAnim} className="flex flex-col gap-3">

                    {/* Award badge */}
                    <div className="flex items-center gap-2.5 justify-end mb-1">
                        <span className="text-sm sm:text-base md:text-lg font-extrabold tracking-widest text-yellow-300 uppercase drop-shadow-[0_0_8px_rgba(253,224,71,0.6)]">
                            🏆 CONVERGE 3.0 — 1st Place
                        </span>
                    </div>

                    {/* Stats row */}
                    <div className="flex gap-3">
                        {stats.map((s) => (
                            <div
                                key={s.label}
                                className="flex flex-col items-center px-6 py-4 rounded-xl border border-white/20 bg-white/[0.08] backdrop-blur-md"
                            >
                                <span className="text-2xl sm:text-3xl font-black text-white leading-none">{s.value}</span>
                                <span className="text-[11px] text-sky-300 tracking-widest uppercase mt-1 font-medium">{s.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Scroll cue */}
                    {!shouldReduce && (
                        <motion.div
                            animate={{ y: [0, 6, 0] }}
                            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                            className="flex items-center justify-end gap-2 mt-2 opacity-70"
                        >
                            <span className="text-[10px] tracking-widest text-white uppercase">Scroll</span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                                <path d="M12 5v14M5 12l7 7 7-7" />
                            </svg>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </>
    );
}
