import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const LEVEL_MAP = [
  { min: 70, label: "Advance", className: "bg-amber-400/15 text-amber-400" },
  { min: 40, label: "Medium",  className: "bg-blue-400/10 text-blue-300"   },
  { min: 0,  label: "Basic",   className: "bg-zinc-700/60 text-zinc-400"   },
];

function scoreToLevel(score) {
  return LEVEL_MAP.find((l) => score >= l.min) ?? LEVEL_MAP[2];
}

export default function StackItem({ name, icon, description, score }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const level = score != null ? scoreToLevel(score) : null;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className="flex items-center gap-4 p-4 rounded-2xl h-full
        bg-zinc-900 border border-white/[0.06]
        hover:border-amber-400/30
        hover:shadow-[0_0_24px_rgba(245,158,11,0.07)]
        transition-all duration-300 cursor-default"
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center shrink-0">
        <img className="w-7 h-7 object-contain" src={icon} alt={name} />
      </div>

      {/* Text */}
      <div className="flex flex-col gap-1 min-w-0">
        <span className=" font-semibold text-sm text-white leading-tight">
          {name}
        </span>
        {description && (
          <span className="text-xs text-zinc-500 truncate leading-tight">
            {description}
          </span>
        )}
        {level && (
          <span className={`text-[10px] font-semibold uppercase tracking-wider w-fit px-2 py-0.5 rounded-full mt-0.5 ${level.className}`}>
            {level.label}
          </span>
        )}
      </div>
    </motion.div>
  );
}
