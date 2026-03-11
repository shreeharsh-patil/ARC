"use client";

import { useEffect, useRef } from 'react';

export default function InteractionBlocker({ children }: { children: React.ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        // We use native capture event listeners to intercept zoom and drag events 
        // before they reach the internal Spline canvas. This allows pointermove (hover)
        // to still work perfectly, while preventing scaling or panning the 3D scene.
        const stopEvent = (e: Event) => {
            e.stopPropagation();
        };

        el.addEventListener('wheel', stopEvent, { capture: true });
        el.addEventListener('mousedown', stopEvent, { capture: true });
        el.addEventListener('touchstart', stopEvent, { capture: true });
        el.addEventListener('pointerdown', stopEvent, { capture: true });

        return () => {
            el.removeEventListener('wheel', stopEvent, { capture: true });
            el.removeEventListener('mousedown', stopEvent, { capture: true });
            el.removeEventListener('touchstart', stopEvent, { capture: true });
            el.removeEventListener('pointerdown', stopEvent, { capture: true });
        };
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden">
            {/* 
               We apply a slight scale (zoom) and translation to push the 
               bottom right corner completely out of the browser's viewport.
               This natively crops out the WebGL watermark without needing black boxes.
            */}
            <div className="w-full h-full transform scale-[1.15] origin-center translate-y-2 translate-x-2">
                {children}
            </div>
        </div>
    );
}
