"use client";

import { useEffect, useRef } from 'react';

// Events to suppress so users can't zoom/pan the 3D scene,
// while still allowing hover (pointermove) to work normally.
const BLOCKED_EVENTS = ['wheel', 'mousedown', 'touchstart', 'pointerdown'] as const;

export default function InteractionBlocker({ children }: { children: React.ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const stopEvent = (e: Event) => e.stopPropagation();

        BLOCKED_EVENTS.forEach((name) =>
            el.addEventListener(name, stopEvent, { capture: true })
        );

        return () => {
            BLOCKED_EVENTS.forEach((name) =>
                el.removeEventListener(name, stopEvent, { capture: true })
            );
        };
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden">
            {/*
               A slight scale + translation pushes the bottom-right corner out of the
               viewport, natively cropping the WebGL watermark without black boxes.
            */}
            <div className="w-full h-full transform scale-[1.15] origin-center translate-y-2 translate-x-2">
                {children}
            </div>
        </div>
    );
}

