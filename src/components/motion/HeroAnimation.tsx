"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { DURATION, EASE, MEDIA, STAGGER } from "@/lib/animation";

/**
 * Level 3 motion untuk visual hero (Technical Stack §12):
 * - initial load: dua layar masuk dengan stagger kecil;
 * - pointer (desktop + mouse saja): geser 2–6px dan rotasi ±1°.
 * Tidak ada tilt 3D kuat. Reduced motion = posisi statis.
 */
export function HeroAnimation({ back, front }: { back: React.ReactNode; front: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [pointerEnabled, setPointerEnabled] = useState(false);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 20 });
  const sy = useSpring(py, { stiffness: 120, damping: 20 });

  const backX = useTransform(sx, [-1, 1], [-3, 3]);
  const backY = useTransform(sy, [-1, 1], [-3, 3]);
  const frontX = useTransform(sx, [-1, 1], [6, -6]);
  const frontY = useTransform(sy, [-1, 1], [6, -6]);
  const frontRotate = useTransform(sx, [-1, 1], [-1, 1]);

  useEffect(() => {
    const mq = window.matchMedia(`${MEDIA.desktop} and ${MEDIA.finePointer}`);
    const update = () => setPointerEnabled(mq.matches && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  useEffect(() => {
    if (!pointerEnabled) {
      px.set(0);
      py.set(0);
      return;
    }
    const onMove = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerEnabled, px, py]);

  const enter = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: DURATION.story, ease: EASE.fluid, delay: 0.2 + i * STAGGER * 2 },
        };

  return (
    <div className="relative mx-auto grid w-full max-w-[560px] grid-cols-12 items-start">
      <motion.div {...enter(0)} style={{ x: backX, y: backY }} className="col-span-7 col-start-1 row-start-1">
        {back}
      </motion.div>
      <motion.div
        {...enter(1)}
        style={{ x: frontX, y: frontY, rotate: frontRotate }}
        className="col-span-7 col-start-6 row-start-1 mt-16"
      >
        {front}
      </motion.div>
    </div>
  );
}
