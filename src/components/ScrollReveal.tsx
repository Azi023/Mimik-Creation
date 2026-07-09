import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "left" | "right";
  /** Travel distance in px before settling. */
  distance?: number;
  className?: string;
}

/**
 * Shared whileInView reveal — opacity + translate, fires once when the element
 * clears the bottom 15% of the viewport (Zyner appear-effect spec).
 */
const ScrollReveal = ({
  children,
  delay = 0,
  duration = 0.5,
  direction = "up",
  distance = 32,
  className,
}: ScrollRevealProps) => {
  const reduceMotion = useReducedMotion();

  const directionOffset = {
    up: { y: distance, x: 0 },
    left: { y: 0, x: -distance },
    right: { y: 0, x: distance },
  };
  const offset = reduceMotion ? { x: 0, y: 0 } : directionOffset[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
