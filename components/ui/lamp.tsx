"use client";
import React, { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

export default function LampDemo() {
  return (
    <LampContainer className="min-h-screen justify-center bg-gray-950">
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
      >
        Build lamps <br /> the right way
      </motion.h1>
    </LampContainer>
  );
}

const transition = {
  delay: 0.3,
  duration: 0.8,
  ease: "easeInOut",
} as const;

// Mouse position (-0.5 to 0.5) turned into a gentle, springy 3D tilt.
const useTilt = (disabled: boolean) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]));
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]));

  useEffect(() => {
    if (disabled) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX / window.innerWidth - 0.5);
      y.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [disabled, x, y]);

  return { rotateX, rotateY };
};

// Transparent version of the Aceternity lamp: edges are faded with masks instead
// of being painted over, so whatever is behind it stays visible.
export const LampContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const reduceMotion = !!useReducedMotion();
  const tilt = useTilt(reduceMotion);

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center [perspective:1000px]",
        className
      )}
    >
      <motion.div
        style={tilt}
        className="flex w-full flex-col items-center [transform-style:preserve-3d]"
      >
        <div className="relative w-full [transform-style:preserve-3d]">
          {/* Front layer: the lamp moves in and out, always nearer than the text (z 40) */}
          <motion.div
            aria-hidden="true"
            style={{ z: 100 }}
            animate={
              reduceMotion
                ? undefined
                : { z: [90, 160], opacity: [0.7, 1] }
            }
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-x-0 top-0 flex h-56 justify-center"
          >
            <motion.div
              initial={{ opacity: 0.5, width: "15rem" }}
              whileInView={{ opacity: 1, width: "30rem" }}
              transition={transition}
              className="absolute right-1/2 top-0 h-56 bg-[conic-gradient(from_70deg_at_center_top,var(--color-emerald-500),transparent,transparent)] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,white_4rem,transparent),linear-gradient(to_right,transparent,white_10rem)]"
            />
            <motion.div
              initial={{ opacity: 0.5, width: "15rem" }}
              whileInView={{ opacity: 1, width: "30rem" }}
              transition={transition}
              className="absolute left-1/2 top-0 h-56 bg-[conic-gradient(from_290deg_at_center_top,transparent,transparent,var(--color-emerald-500))] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,white_4rem,transparent),linear-gradient(to_left,transparent,white_10rem)]"
            />

            {/* Glow: clipped at the lamp line so it only shines downwards */}
            <div className="absolute inset-x-0 top-0 flex h-72 justify-center [clip-path:inset(0_-100%_-100%_-100%)]">
              <div className="absolute -top-8 h-36 w-[28rem] max-w-full rounded-full bg-emerald-500 opacity-30 blur-3xl" />
              <motion.div
                initial={{ width: "8rem" }}
                whileInView={{ width: "16rem" }}
                transition={transition}
                className="absolute -top-24 h-36 rounded-full bg-emerald-400 opacity-60 blur-2xl"
              />
            </div>

            <motion.div
              initial={{ width: "15rem" }}
              whileInView={{ width: "30rem" }}
              transition={transition}
              className="absolute top-0 h-0.5 max-w-[90%] bg-emerald-400 shadow-[0_0_16px_var(--color-emerald-400)]"
            />
          </motion.div>
        </div>

        {/* Middle layer: the content floats above the background */}
        <div className="relative z-10 flex w-full flex-col items-center pt-20 [transform:translateZ(40px)] sm:pt-24">
          {children}
        </div>
      </motion.div>
    </div>
  );
};
