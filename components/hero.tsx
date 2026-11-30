"use client";

import { motion, useMotionTemplate, useSpring, useTransform } from "motion/react";

type Word = { t: string; serif?: boolean };
const lines: Word[][] = [
  [{ t: "Kaushik" }, { t: "Ranjan" }],
];

export function Hero({ ready = true }: { ready?: boolean }) {
  // pointer position, -0.5 … 0.5, smoothed with springs
  const mx = useSpring(0, { stiffness: 90, damping: 18 });
  const my = useSpring(0, { stiffness: 90, damping: 18 });

  const rotateY = useTransform(mx, [-0.5, 0.5], [-11, 11]);
  const rotateX = useTransform(my, [-0.5, 0.5], [9, -9]);
  const shiftA = useTransform(mx, [-0.5, 0.5], [-18, 18]);
  const shiftB = useTransform(mx, [-0.5, 0.5], [26, -26]);
  const gx = useTransform(mx, [-0.5, 0.5], [0, 100]);
  const gy = useTransform(my, [-0.5, 0.5], [0, 100]);
  const glow = useMotionTemplate`radial-gradient(460px circle at ${gx}% ${gy}%, rgb(63 169 245 / 0.07), transparent 70%)`;

  let n = 0;

  return (
    <section
      className="relative z-10 flex h-dvh max-h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 text-center [perspective:1000px] sm:px-6 md:px-8"
      onPointerMove={(e) => {
        // Only apply 3D cursor tilt on desktop mouse/trackpad, not touch screens
        if (e.pointerType === "touch") return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <motion.div aria-hidden style={{ background: glow }} className="pointer-events-none fixed inset-0 -z-10" />

      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="w-full max-w-7xl">
        <h1
          aria-label="Kaushik Ranjan"
          className="font-[family-name:var(--font-space)] text-[clamp(32px,8vw,112px)] font-semibold leading-tight tracking-tight sm:tracking-tighter [transform-style:preserve-3d]"
        >
          {lines.map((line, li) => (
            <motion.div
              key={li}
              aria-hidden
              style={{ x: li ? shiftB : shiftA, z: li ? 90 : 30 }}
              className="[transform-style:preserve-3d]"
            >
              {line.map((w) => {
                const i = n++;
                return (
                  <span key={w.t} className="inline-block overflow-hidden px-[0.03em] pb-[0.08em] align-top [perspective:600px]">
                    <motion.span
                      initial={{ y: "115%", rotateX: -70 }}
                      animate={ready ? { y: "0%", rotateX: 0 } : undefined}
                      transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
                      style={{ transformOrigin: "0% 100%" }}
                      className={`inline-block ${w.serif ? "pr-[0.08em] font-serif font-normal italic tracking-tight" : ""}`}
                    >
                      {w.t}
                    </motion.span>{" "}
                  </span>
                );
              })}
            </motion.div>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-4 font-[family-name:var(--font-space)] text-xs font-medium uppercase tracking-[0.25em] text-[#bed2eb]/80 sm:mt-6 sm:text-sm sm:tracking-[0.3em] md:text-base"
        >
          Developer &amp; Creative Technologist
        </motion.p>
      </motion.div>
    </section>
  );
}
