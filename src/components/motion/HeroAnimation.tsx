"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { EASE, MEDIA } from "@/lib/animation";

/**
 * Level 3 motion untuk ilustrasi hero (Technical Stack §12):
 * - initial load: ilustrasi muncul dari bawah (naik dari balik tepi bawah hero);
 * - pointer (desktop + mouse saja): geser 2–6px dan rotasi ±1°.
 * Reduced motion = posisi statis.
 */
export function HeroAnimation({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const [pointerEnabled, setPointerEnabled] = useState(false);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 20 });
  const sy = useSpring(py, { stiffness: 120, damping: 20 });
  const x = useTransform(sx, [-1, 1], [-6, 6]);
  const y = useTransform(sy, [-1, 1], [-4, 4]);
  const rotate = useTransform(sx, [-1, 1], [-1, 1]);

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

  return (
    // Dua lapis: luar untuk animasi masuk, dalam untuk gerak pointer (supaya nilai `y` tidak bentrok).
    // Render selalu sama di server & client; reduced motion ditangani CSS lewat `data-motion` (lihat Reveal).
    <motion.div
      data-motion
      className={className}
      // Muncul dari bawah: naik dari balik tepi bawah hero (terpotong overflow section). Tanpa fade.
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: EASE.fluid, delay: 0.15 }}
    >
      <motion.div style={{ x, y, rotate }}>{children}</motion.div>
    </motion.div>
  );
}
