"use client";

import React from "react";
import { motion } from "framer-motion";

export const Reveal = ({
  children,
  y = 20,
  delay = 0,
  duration = 0.5,
  className = "",
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const TiltUp = ({
  children,
  delay = 0,
  duration = 0.6,
  className = "",
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const ScrollSlide = ({
  children,
  direction = "left",
  delay = 0,
  duration = 0.6,
  className = "",
  ...props
}) => {
  const x = direction === "right" ? 40 : direction === "left" ? -40 : 0;
  return (
    <motion.div
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const ScrollExit = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
