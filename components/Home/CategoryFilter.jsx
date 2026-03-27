import React from "react";

const category = [
  { label: "All",     value: "all"     },
  { label: "Website", value: "website" },
  { label: "CMS",     value: "cms"     },
];

export default function CategoryFilter({ onChange, value }) {
  return (
    <div className="flex items-center gap-3 pb-8">
      {category.map((item) => (
        <button
          key={item.value}
          onClick={() => onChange(item.value)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
            value === item.value
              ? "bg-amber-400/10 text-amber-400 border border-amber-400/40"
              : "text-zinc-500 border border-transparent hover:text-white"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
