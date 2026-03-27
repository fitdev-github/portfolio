import { useRef, useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";

export default function MouseGlow() {
  const divRef = useRef(null);
  const rawX = useMotionValue(-1000);
  const rawY = useMotionValue(-1000);
  const x = useSpring(rawX, { stiffness: 80, damping: 30, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 80, damping: 30, mass: 0.5 });

  useEffect(() => {
    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  useEffect(() => {
    const update = () => {
      if (divRef.current) {
        divRef.current.style.background = `radial-gradient(600px circle at ${x.get()}px ${y.get()}px, rgba(245,158,11,0.04), transparent 40%)`;
      }
    };
    const unsubX = x.onChange(update);
    const unsubY = y.onChange(update);
    return () => {
      unsubX();
      unsubY();
    };
  }, [x, y]);

  return (
    <div
      ref={divRef}
      className="mouse-glow pointer-events-none fixed inset-0 z-0 hidden md:block"
    />
  );
}
