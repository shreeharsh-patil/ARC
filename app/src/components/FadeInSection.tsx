"use client";

import { motion, useReducedMotion, type Easing } from "framer-motion";
import { ReactNode, useMemo } from "react";

const EASE: Easing = "easeOut";

export default function FadeInSection({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
    const shouldReduce = useReducedMotion();

    const viewport = useMemo(() => ({ once: true, margin: "-80px" as const }), []);

    const initial = shouldReduce ? {} : { opacity: 0, y: 30 };
    const transition = shouldReduce
        ? { duration: 0 }
        : { duration: 0.75, delay, ease: EASE };

    return (
        <motion.div
            initial={initial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={transition}
            className="w-full h-full"
        >
            {children}
        </motion.div>
    );
}
