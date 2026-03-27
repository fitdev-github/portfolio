import React, { useState, useEffect, createContext } from "react";

import en from "../../lang/en";
import th from "../../lang/th";

import { useRouter } from "next/router";

import Header from "./Header";
import Footer from "./Footer";
import MouseGlow from "../effects/MouseGlow";

import { Element } from "react-scroll";

function scrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const nav = document.querySelector("nav");
  const headerHeight = nav ? nav.offsetHeight : 80;
  const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

const LayoutContext = createContext();

export default function Layouts({ children }) {
  const [Mode, setMode] = useState("dark");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { locale } = router;

  useEffect(() => {
    setMounted(true);
  }, []);

  const changeLanguage = (e) => {
    const locale = e;
    router.push("/", "/", { locale });
  };

  const translate = (en, th) => {
    return locale === "en" ? en : th;
  };

  return (
    <LayoutContext.Provider
      value={{
        Mode,
        setMode,
        changeLanguage,
        locale,
        translate,
        data: locale === "en" ? en : th,
        scroll: { scrollTo, Element },
      }}
    >
      <div className={`${Mode}`}>
        <div className="bg-dark-900 text-dark-900 dark:text-white min-h-screen relative">
          {mounted && <MouseGlow />}
          <Header />
          {children}
          <Footer />
        </div>
      </div>
    </LayoutContext.Provider>
  );
}

export { LayoutContext };
