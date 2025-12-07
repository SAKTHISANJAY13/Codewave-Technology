import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

export default function Section({ children, y = 24, delay = 0 }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.12,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      style={{ position: "relative", zIndex: 2 }}
    >
      {children}
    </motion.div>
  );
}

