import React, { useContext, useState, useEffect } from "react";
import { LayoutContext } from "../Layouts";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";

const menu = [
  { id: 1, name: "Home",       element: "home"       },
  { id: 2, name: "About",      element: "about"      },
  { id: 3, name: "Tech",       element: "stack"      },
  { id: 4, name: "Experience", element: "experience" },
  { id: 5, name: "Education",  element: "education"  },
  { id: 6, name: "Showcase",   element: "showcase"   },
];

export default function Header() {
  const { Mode, setMode, locale, changeLanguage, scroll } = useContext(LayoutContext);
  const [scrolled, setScrolled]     = useState(false);
  const [collapse, setCollapse]     = useState(false);
  const [activeSection, setActive]  = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observers = [];
    menu.forEach(({ element }) => {
      const el = document.getElementById(element);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(element); },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Lock body scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = collapse ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [collapse]);

  const handleScroll = (elm) => {
    setCollapse(false);
    scroll.scrollTo(elm);
  };

  const Lang = () => (
    <div className="flex items-center gap-1 text-xs font-semibold">
      <button
        onClick={() => changeLanguage("en")}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          locale === "en" ? "bg-amber-400 text-black" : "text-zinc-400 hover:text-white"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => changeLanguage("th")}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          locale === "th" ? "bg-amber-400 text-black" : "text-zinc-400 hover:text-white"
        }`}
      >
        TH
      </button>
    </div>
  );

  const ModeToggle = () => (
    <button
      onClick={() => setMode(Mode === "dark" ? "light" : "dark")}
      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
        Mode === "dark" ? "text-amber-400 hover:bg-amber-400/10" : "text-zinc-400 hover:bg-white/10"
      }`}
      aria-label="Toggle dark mode"
    >
      {Mode === "dark" ? <HiOutlineMoon size={18} /> : <HiOutlineSun size={18} />}
    </button>
  );

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/80 backdrop-blur-md border-b border-white/[0.06] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleScroll("home")}
            className=" text-xl font-bold text-white tracking-tight"
          >
            FIT<span className="text-amber-400">.</span>DEV
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {menu.map((item) => {
              const isActive = activeSection === item.element;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleScroll(item.element)}
                    className={`relative text-sm transition-colors duration-200 group ${
                      isActive ? "text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.name}
                    <span className={`absolute -bottom-1 left-0 h-[2px] bg-amber-400 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`} />
                  </button>
                </li>
              );
            })}
            <li><Lang /></li>
            <li><ModeToggle /></li>
          </ul>

          {/* Mobile: lang + mode + hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <Lang />
            <ModeToggle />
            <button
              onClick={() => setCollapse((prev) => !prev)}
              className="relative w-6 h-5 flex flex-col justify-between"
              aria-label="Toggle menu"
            >
              <span
                className="block h-0.5 w-full bg-white rounded-full origin-center transition-all duration-300"
                style={{ transform: collapse ? "translateY(9px) rotate(45deg)" : "none" }}
              />
              <span
                className="block h-0.5 w-full bg-white rounded-full transition-all duration-300"
                style={{ opacity: collapse ? 0 : 1 }}
              />
              <span
                className="block h-0.5 w-full bg-white rounded-full origin-center transition-all duration-300"
                style={{ transform: collapse ? "translateY(-9px) rotate(-45deg)" : "none" }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {collapse && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setCollapse(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-zinc-950 border-l border-white/[0.06] md:hidden flex flex-col"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
                <span className=" text-lg font-bold text-white">
                  FIT<span className="text-amber-400">.</span>DEV
                </span>
                <button
                  onClick={() => setCollapse(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>

              {/* Menu items */}
              <ul className="flex flex-col gap-1 px-3 py-4 flex-1 overflow-y-auto">
                {menu.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <button
                      onClick={() => handleScroll(item.element)}
                      className={`w-full text-left flex items-center justify-between px-4 py-3.5 rounded-xl transition-colors group ${
                        activeSection === item.element
                          ? "bg-amber-400/10 text-amber-400"
                          : "text-zinc-300 hover:text-white hover:bg-white/[0.05]"
                      }`}
                    >
                      <span className="text-sm font-medium">{item.name}</span>
                      <span className={`transition-colors text-xs ${
                        activeSection === item.element ? "text-amber-400" : "text-zinc-600 group-hover:text-amber-400"
                      }`}>→</span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
