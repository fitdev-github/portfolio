import React, { useContext, useRef } from "react";
import { LayoutContext } from "../Layouts";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import dayjs from "dayjs";
import buddhistEra from "dayjs/plugin/buddhistEra";

dayjs.extend(buddhistEra);

function TimelineItem({ item, index, translate }) {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  const startStr = dayjs(item.startDate).format("MMM YYYY");
  const endStr = item.stillWorkingHere
    ? translate("Present", "ปัจจุบัน")
    : dayjs(item.endDate).format("MMM YYYY");

  return (
    <div
      ref={cardRef}
      className={`relative flex items-start gap-8 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
    >
      {/* Dot on the vertical line */}
      <div className="absolute left-6 md:left-1/2 top-6 w-3 h-3 bg-amber-400 rounded-full -translate-x-1/2 ring-4 ring-amber-400/20 z-10" />

      {/* Spacer for alternating layout */}
      <div className="hidden md:block md:w-5/12" />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="ml-16 md:ml-0 md:w-5/12 bg-zinc-900 border border-white/[0.06] rounded-2xl p-6 hover:border-amber-400/20 transition-colors duration-300 md:pt-[3rem]"
      >
        <span className="text-amber-400 text-xs font-semibold uppercase tracking-wide ">
          {startStr} — {endStr}
        </span>
        <h3 className=" text-lg font-semibold text-white mt-2">
          {item.role}
        </h3>
        <p className="text-zinc-400 text-sm mt-1">
          {item.company}{item.location ? ` · ${item.location}` : ""}
        </p>
        {item.details && (
          <p className="text-zinc-500 text-sm mt-3 leading-relaxed whitespace-pre-line">
            {item.details}
          </p>
        )}
      </motion.div>
    </div>
  );
}

export default function Timeline({ data }) {
  const { translate } = useContext(LayoutContext);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <div ref={sectionRef} className="relative py-8">
      {/* Vertical line */}
      <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-zinc-800">
        <motion.div
          className="absolute top-0 left-0 right-0 bg-gradient-to-b from-amber-400 via-amber-500/60 to-transparent"
          style={{ height: lineHeight }}
        />
      </div>

      <div className="flex flex-col gap-12 ">
        {data.map((item, index) => (
          <TimelineItem
            key={item.id || index}
            item={item}
            index={index}
            translate={translate}
          />
        ))}
      </div>
    </div>
  );
}
