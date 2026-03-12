"use client";

import { motion, type Easing } from "framer-motion";
import { ReactNode } from "react";

const VIEWPORT = { once: true, margin: "-100px" } as const;
const INITIAL = { opacity: 0, y: 40 } as const;
const ANIMATE = { opacity: 1, y: 0 } as const;
const EASE: Easing = "easeOut";

export default function FadeInSection({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
    return (
        <motion.div
            initial={INITIAL}
            whileInView={ANIMATE}
            viewport={VIEWPORT}
            transition={{ duration: 1, delay, ease: EASE }}
            className="w-full h-full"
        >
            {children}
        </motion.div>
    );
}

