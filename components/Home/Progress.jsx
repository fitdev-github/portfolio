import React from "react";
import { motion } from "framer-motion";

export default function Progress({ name, value, color = "#f59e0b" }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-white">{name}</span>
        <span className="text-sm font-medium text-amber-400">{value}%</span>
      </div>
      <div className="w-full bg-zinc-800 rounded-full h-1.5">
        <motion.div
          className="h-1.5 rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
