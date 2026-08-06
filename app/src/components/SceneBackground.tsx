"use client";

import { useEffect, useRef, useState } from "react";
import Spline from "@splinetool/react-spline";
import type { Application } from "@splinetool/runtime";
import InteractionBlocker from "./InteractionBlocker";

/**
 * Full-viewport 3D background (visible on all devices).
 *
 * The Spline WebGL scene only ever needs to animate while it is actually seen
 * — the hero (the first viewport). Once the user scrolls into the content
 * sections (which are ~95% opaque and cover the scene), we pause rendering so
 * low-powered phones aren't burning GPU on a hidden canvas. It resumes as soon
 * as the hero scrolls back into view.
 */
export default function SceneBackground() {
  const splineRef = useRef<Application | null>(null);
  const isVisibleRef = useRef(true);
  const [, setReady] = useState(false);

  const syncPlayback = (isVisible: boolean) => {
    isVisibleRef.current = isVisible;
    const app = splineRef.current;
    if (!app) return;
    if (isVisible) app.play();
    else app.stop();
  };

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => syncPlayback(entry.isIntersecting));
      },
      { threshold: 0.05 }
    );
    io.observe(hero);

    return () => io.disconnect();
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none" aria-hidden="true">
      {/* Static gradient - base layer while the scene loads or is paused */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0e1a2e_0%,#050505_60%)]" />

      {/* 3D scene */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto fixed-scene">
        <InteractionBlocker>
          <Spline
            scene="https://prod.spline.design/iGeoBXbagF2B1Smq/scene.splinecode"
            onLoad={(app) => {
              splineRef.current = app;
              setReady(true);
              const hero = document.getElementById("home");
              const heroVisible =
                !hero ||
                (hero.getBoundingClientRect().top < window.innerHeight &&
                  hero.getBoundingClientRect().bottom > 0);
              syncPlayback(heroVisible);
            }}
          />
        </InteractionBlocker>
      </div>
    </div>
  );
}