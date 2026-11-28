import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = ""
}) {
  const shouldReduceMotion = useReducedMotion();

  const directions = {
    up: { y: 35, x: 0 },
    down: { y: -35, x: 0 },
    left: { x: 35, y: 0 },
    right: { x: -35, y: 0 }
  };

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, ...directions[direction] }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{
        once: false,
        amount: 0.2
      }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.div>
  );
}