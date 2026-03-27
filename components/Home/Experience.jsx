import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Timeline from "./Timeline";

export default function Experience({ data }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24">
      <div className="container">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="text-xs font-semibold uppercase tracking-widest text-amber-400 text-center mb-3"
        >
          Work History
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className=" text-4xl md:text-5xl font-bold text-white text-center mb-16"
        >
          Experience
        </motion.h2>
        <Timeline data={data} />
      </div>
    </section>
  );
}
