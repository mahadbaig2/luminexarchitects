"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_STAGGER,
  MOTION_TRAVEL,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function RevealBlock({
  children,
  delay = 0,
  className = "",
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced ? false : { opacity: 0, y: MOTION_TRAVEL.editorial }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: MOTION_DURATION.editorial,
        delay,
        ease: MOTION_EASE.enter,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageMaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Architectural editorial mask reveal: clips the frame from bottom-to-top
 * while settling the inner media from 1.06 -> 1.0.
 */
export function ImageMaskReveal({
  children,
  className = "",
  delay = 0.05,
}: ImageMaskRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(12% 0% 0% 0%)", opacity: 0.2 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.72,
        delay,
        ease: MOTION_EASE.enter,
      }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: 0.9,
          delay,
          ease: MOTION_EASE.enter,
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface ParallaxMediaFrameProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Bounded scroll-linked vertical parallax (+/- 4.5%) inside a clipped frame.
 */
export function ParallaxMediaFrame({
  children,
  className = "",
}: ParallaxMediaFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-4.5%", "4.5%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="h-[109%] w-full -translate-y-[4.5%]"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerGroup({ children, className = "" }: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: MOTION_STAGGER.editorial,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={
        prefersReduced
          ? undefined
          : {
              hidden: { opacity: 0, y: MOTION_TRAVEL.subtle + 4 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: MOTION_DURATION.editorial,
                  ease: MOTION_EASE.enter,
                },
              },
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
