import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

function useCountUp(target, inView, duration = 1500) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const steps = 40;
    const increment = target / steps;
    const interval = duration / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

function StatCard({ value, suffix, label, inView }) {
  const count = useCountUp(value, inView);
  return (
    <div className="text-center">
      <div className=" text-3xl font-bold text-amber-400">
        {count}{suffix}
      </div>
      <div className="text-zinc-400 text-xs mt-1">{label}</div>
    </div>
  );
}

export default function About({ data, translate }) {
  const {
    profile: { url },
    description,
    name,
    sex,
    age,
    phone,
    email,
    address,
  } = data;

  const stats = [
    { value: 6,  suffix: "+", label: translate("Years of Experience", "ปีประสบการณ์")  },
    { value: 14, suffix: "+", label: translate("Projects Completed",  "โปรเจกต์ที่เสร็จ") },
    { value: 10, suffix: "+", label: translate("Client Projects",     "งานลูกค้า")       },
  ];

  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" });

  const infoRows = [
    { key: translate("Name",    "ชื่อ"),       value: name    },
    { key: translate("Sex",     "เพศ"),        value: sex     },
    { key: translate("Age",     "อายุ"),       value: age     },
    { key: translate("Phone",   "เบอร์โทร"),   value: phone,  link: `tel:${phone}`      },
    { key: translate("Email",   "อีเมล์"),     value: email,  link: `mailto:${email}`   },
    { key: translate("Address", "ที่อยู่"),     value: address },
  ];

  return (
    <section ref={sectionRef} className="py-24 container">
      {/* Section label */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4 }}
        className="text-xs font-semibold uppercase tracking-widest text-amber-400 text-center mb-3"
      >
        {translate("About Me", "เกี่ยวกับผม")}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className=" text-4xl md:text-5xl font-bold text-white text-center mb-16"
      >
        {translate("Who I Am", "ผมคือใคร")}
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: photo */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-3xl bg-gradient-to-br from-amber-400/40 to-amber-600/20 p-[2px]">
              <img
                src={url}
                alt={name}
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl border border-amber-400/20 -z-10" />
          </div>
        </motion.div>

        {/* Right: content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          className="space-y-8"
        >
          <p className="text-zinc-300 leading-relaxed text-base whitespace-pre-line">
            <span dangerouslySetInnerHTML={{ __html: description }} />
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8">
            {infoRows.map(({ key, value, link }) => (
              <div key={key} className="flex items-start gap-3">
                <span className="text-amber-400 font-semibold text-sm min-w-[70px] shrink-0">
                  {key}:
                </span>
                {link ? (
                  <a
                    href={link}
                    className="text-zinc-300 text-sm hover:text-amber-400 transition-colors underline underline-offset-2"
                  >
                    {value}
                  </a>
                ) : (
                  <span className="text-zinc-300 text-sm">{value}</span>
                )}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div
            ref={statsRef}
            className="grid grid-cols-3 gap-4 pt-4 border-t border-white/[0.06]"
          >
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} inView={statsInView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
