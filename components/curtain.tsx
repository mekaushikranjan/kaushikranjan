"use client";

import { animate, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "./logo";

const ease = [0.76, 0, 0.2, 1] as const;

export function Curtain({ onOpen }: { onOpen: () => void }) {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controls = animate(0, 100, {
      duration: reduce ? 0.2 : 1.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setOpen(true);
        window.setTimeout(onOpen, reduce ? 0 : 900);
      },
    });
    return () => controls.stop();
  }, [onOpen]);

  if (gone) return null;

  const panel = (side: "l" | "r") => {
    const left = side === "l";
    return (
      <motion.div
        initial={false}
        animate={open ? { rotateY: left ? 86 : -86, x: left ? "-4%" : "4%", filter: "brightness(0.4)" } : { rotateY: 0, x: "0%", filter: "brightness(1)" }}
        transition={{ duration: 1.9, ease }}
        onAnimationComplete={() => open && left && setGone(true)}
        style={{ transformOrigin: left ? "0% 50%" : "100% 50%" }}
        className={`pleats absolute inset-y-0 w-[50.4%] shadow-[0_0_90px_#000] ${left ? "left-0" : "right-0"}`}
      >
        <div className="absolute inset-0 bg-linear-to-b from-brand/20 via-transparent to-black/60" />
      </motion.div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden [perspective:1400px]">
      {panel("l")}
      {panel("r")}
      <motion.div
        animate={open ? { opacity: 0, scale: 1.3 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="absolute inset-0 flex flex-col items-center justify-center gap-5"
      >
        <Logo className="size-16 drop-shadow-[0_0_22px_var(--color-brand)]" />
        <b className="text-[clamp(70px,13vw,170px)] font-light leading-none tracking-tighter tabular-nums">{count}</b>
        <div className="h-px w-[min(280px,60vw)] bg-line">
          <div className="h-full bg-brand shadow-[0_0_12px_var(--color-brand)]" style={{ width: `${count}%` }} />
        </div>
      </motion.div>
    </div>
  );
}
