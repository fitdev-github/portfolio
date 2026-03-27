import React, { useState, useRef } from "react";
import { TbExternalLink, TbExternalLinkOff } from "react-icons/tb";
import ShowCaseDetails from "./ShowCaseDetails";
import Image from "next/image";
import CategoryFilter from "./CategoryFilter";
import {
  motion, AnimatePresence,
  useMotionValue, useTransform, useSpring, useInView,
} from "framer-motion";

// 3D tilt wrapper component
function TiltCard({ children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [6, -6]);
  const rotateY = useTransform(x, [-100, 100], [-6, 6]);
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
    >
      {children}
    </motion.div>
  );
}

const localShowcases = [
  {
    id: 1,
    name: "Hygiene Excellence",
    thumbnail: "/showcase/kcp/kcp.jpg",
    content: {
      en: "Website for Kimberly-Clark Professional Thailand — Hygiene Excellence project. Static content with a login system for online course access.",
      th: "เว็บไซต์ของ Kimberly-Clark Professional ประเทศไทย สำหรับโปรเจค Hygience Excellence",
    },
    images: ["/showcase/kcp/01.jpg", "/showcase/kcp/02.jpg", "/showcase/kcp/03.jpg", "/showcase/kcp/04.jpg"],
    url: "http://kcp-hygiene-excellence.com/",
    stacks: "Next JS, Tailwind CSS",
    category: "website",
  },
  {
    id: 11,
    name: "Jump Thailand 2021",
    thumbnail: "/showcase/jump.jpg",
    content: { en: "", th: "" },
    url: "http://jump.serverdelight.com/",
    stacks: "Next JS, Bootstrap",
    category: "website",
  },
  {
    id: 2,
    name: "Wisdom Valley",
    thumbnail: "/showcase/wisdomvalley.jpg",
    content: { en: "", th: "" },
    images: [],
    url: "http://www.thewisdomvalley.com/",
    stacks: "Next JS, Tailwind CSS",
    category: "website",
  },
  {
    id: 3,
    name: "Golden Place",
    thumbnail: "/showcase/goldenplace.jpg",
    content: { en: "", th: "" },
    images: [],
    url: "https://www.goldenplace.co.th/",
    stacks: "HTML, PHP, CSS, JavaScript",
    category: "website",
  },
  {
    id: 4,
    name: "Redone Thailand",
    thumbnail: "/showcase/redone.jpg",
    content: { en: "", th: "" },
    images: [],
    url: "https://www.redone.co.th/",
    stacks: "Gatsby JS, Tailwind CSS, React, Leaf PHP, Ant Design",
    category: "website",
  },
  {
    id: 5,
    name: "Likemadive CMS",
    thumbnail: "/showcase/likemaldive.jpg",
    content: { en: "", th: "" },
    images: [],
    stacks: "React JS, Restful API",
    category: "cms",
  },
  {
    id: 6,
    name: "Emission CMS",
    thumbnail: "/showcase/emission.jpg",
    content: { en: "", th: "" },
    images: [],
    stacks: "React JS, Restful API",
    category: "cms",
  },
  {
    id: 7,
    name: "Lee Cooper Denim Guru",
    thumbnail: "/showcase/lee-cooper.jpg",
    content: { en: "", th: "" },
    images: [],
    url: "http://denimgurubyleecooper.com/",
    stacks: "Next JS, Tailwind CSS",
    category: "website",
  },
  {
    id: 8,
    name: "KPD",
    thumbnail: "/showcase/kpd/web.jpg",
    content: { en: "", th: "" },
    images: [],
    url: "http://kpd.serverdelight.com/",
    stacks: "Next JS, Tailwind CSS",
    category: "website",
  },
  {
    id: 9,
    name: "KPD CMS",
    thumbnail: "/showcase/kpd/login.jpg",
    content: { en: "", th: "" },
    images: ["/showcase/kpd/list.jpg", "/showcase/kpd/create.jpg"],
    stacks: "Refine, PHP Leaf, MySQL",
  },
  {
    id: 10,
    name: "Pattani Smart Tour",
    thumbnail: "/showcase/pst/login.jpg",
    content: { en: "", th: "" },
    images: ["/showcase/pst/01.jpg", "/showcase/pst/02.jpg", "/showcase/pst/03.jpg"],
    stacks: "Refine, PHP Leaf, MySQL",
    category: "cms",
  },
];

export default function ShowCase({ data }) {
  const [selectData, setSelectData] = useState(false);
  const [ModalOpen, setModalOpen] = useState(false);
  const [Category, setCategory] = useState("all");

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const allShowCase = data?.concat(localShowcases).filter((item) =>
    Category === "all" ? true : item.category === Category
  );

  return (
    <section className="py-24">
      <div ref={ref} className="container">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="text-xs font-semibold uppercase tracking-widest text-amber-400 text-center mb-3"
        >
          Portfolio
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className=" text-4xl md:text-5xl font-bold text-white text-center mb-12"
        >
          Showcase
        </motion.h2>

        <CategoryFilter value={Category} onChange={setCategory} />

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          style={{ perspective: "1000px" }}
        >
          <AnimatePresence>
            {allShowCase.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                layout
              >
                <TiltCard>
                  <div
                    className="bg-zinc-900 border border-white/[0.06] rounded-2xl overflow-hidden hover:border-amber-400/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-300"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Thumbnail */}
                    <div className="w-full aspect-video relative overflow-hidden">
                      {item.thumbnail && (
                        <Image
                          src={item.thumbnail}
                          alt={item.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      )}
                      {/* Hover overlay */}
                      <a
                        href={item.url || "#"}
                        onClick={!item.url ? (e) => e.preventDefault() : undefined}
                        target={item.url ? "_blank" : "_self"}
                        rel={item.url ? "noopener noreferrer" : undefined}
                        className="absolute inset-0 bg-black/0 hover:bg-black/50 transition-colors duration-300 flex items-center justify-center group"
                      >
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white bg-amber-400/20 backdrop-blur-sm rounded-full p-3">
                          {item.url ? <TbExternalLink size={24} /> : <TbExternalLinkOff size={24} />}
                        </span>
                      </a>
                    </div>

                    {/* Card info */}
                    <div className="p-5">
                      <h2 className=" font-semibold text-white text-base">
                        {item.name}
                      </h2>
                      <p className="text-zinc-500 text-xs mt-1">{item.stacks}</p>
                      <button
                        onClick={() => { setModalOpen(true); setSelectData(item); }}
                        className="mt-3 text-amber-400 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all duration-200"
                      >
                        Details <span>→</span>
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {selectData && (
        <ShowCaseDetails
          data={selectData}
          open={ModalOpen}
          close={() => { setModalOpen(false); setSelectData(false); }}
        />
      )}
    </section>
  );
}
