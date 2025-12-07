import { useEffect, useState } from "react";
import { useMotionValue, animate } from "framer-motion";

export default function Counter({ from = 0, to = 100, duration = 1.4, suffix = "" }) {
  const value = useMotionValue(from);
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    // Check if final value is already saved
    const saved = localStorage.getItem(`counter-${to}`);
    if (saved) {
      setDisplay(Number(saved));  // show final value immediately
      return;
    }

    // Run animation only ONCE
    const controls = animate(value, to, {
      duration,
      ease: "easeOut",
      onUpdate(latest) {
        setDisplay(Math.round(latest));
      },
      onComplete() {
        localStorage.setItem(`counter-${to}`, to); // save final result
      }
    });

    return () => controls.stop();
  }, [to, duration]);

  return <span>{display}{suffix}</span>;
}
