import { motion, useReducedMotion } from "framer-motion";

/**
 * Reveal — scroll-triggered fade + translate wrapper.
 * Uses once:true so each element animates in once and stays visible
 * (luxury-appropriate behaviour; no re-animation on scroll-back).
 * Respects prefers-reduced-motion for accessibility.
 */
export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = ""
}) {
  const shouldReduceMotion = useReducedMotion();

  const offsets = {
    up:    { y: 32, x: 0 },
    down:  { y: -32, x: 0 },
    left:  { x: 32, y: 0 },
    right: { x: -32, y: 0 }
  };

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, ...offsets[direction] }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.div>
  );
}
