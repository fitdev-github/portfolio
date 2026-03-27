import React, { useRef, useContext } from "react";
import { motion, useInView } from "framer-motion";
import { LayoutContext } from "../Layouts";

const educationData = [
  {
    id: 1,
    logo: "/psu.png",
    name:     { en: "Prince of Songkhla University",   th: "มหาวิทยาลัยสงขลานครินทร์"   },
    date:     { en: "2015 – 2019",                     th: "2558 – 2562"                 },
    location: { en: "Pattani, Thailand",                th: "วิทยาเขตปัตตานี"             },
    details:  { en: "B.Sc. in Information and Communication Technology", th: "ปริญญาตรี วท.บ. สาขาเทคโนโลยีสารสนเทศ" },
  },
  {
    id: 2,
    logo: "/alawiah.png",
    name:     { en: "Alawiah Wittaya School",           th: "โรงเรียนอาลาวียะห์วิทยา"    },
    date:     { en: "2013 – 2015",                     th: "2556 – 2558"                 },
    location: { en: "Yala, Thailand",                   th: "ยะลา"                        },
    details:  { en: "Science and Mathematics",          th: "สายวิทย์-คณิต"               },
  },
  {
    id: 3,
    logo: "/tanohputeh.png",
    name:     { en: "Tanohputeh School",                th: "โรงเรียนบ้านตาเนาะปูเต๊ะ"  },
    date:     { en: "to 2012",                          th: "ถึง 2555"                    },
    location: { en: "Yala, Thailand",                   th: "ยะลา"                        },
    details:  { en: "Primary to Grade 9",               th: "อนุบาล – มัธยมศึกษาปีที่ 3" },
  },
];

function EducationCard({ item, index, translate }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
      className="bg-zinc-900 border border-white/[0.06] rounded-2xl p-6 hover:border-amber-400/20 transition-colors duration-300 flex gap-5 items-start"
    >
      <div className="shrink-0 w-14 h-14 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
        <img
          src={item.logo}
          alt={translate(item.name.en, item.name.th)}
          className="w-8 h-8 object-contain"
        />
      </div>
      <div>
        <h3 className=" font-semibold text-white text-base">
          {translate(item.name.en, item.name.th)}
        </h3>
        <p className="text-amber-400 text-xs font-medium mt-1">
          {translate(item.date.en, item.date.th)} · {translate(item.location.en, item.location.th)}
        </p>
        <p className="text-zinc-400 text-sm mt-2">
          {translate(item.details.en, item.details.th)}
        </p>
      </div>
    </motion.div>
  );
}

export default function Education() {
  const { translate } = useContext(LayoutContext);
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
          Academic Background
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className=" text-4xl md:text-5xl font-bold text-white text-center mb-16"
        >
          Education
        </motion.h2>

        <div className="flex flex-col gap-5 max-w-2xl mx-auto">
          {educationData.map((item, index) => (
            <EducationCard
              key={item.id}
              item={item}
              index={index}
              translate={translate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
