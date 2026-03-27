import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import StackItem from "./StackItem";

export default function Skill({ data, translate }) {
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
          {translate("Technology Stack", "เทคโนโลยีที่ใช้")}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className=" text-4xl md:text-5xl font-bold text-white text-center mb-16"
        >
          {translate("What I Build With", "สิ่งที่ผมใช้สร้าง")}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.sort((a, b) => b?.description?.localeCompare(a?.description)).map((item, index) => (
            <motion.div
              key={item.id || item.stack}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <StackItem
                icon={item.icon.url}
                name={item.stack}
                description={item.description}
                score={item.score}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
