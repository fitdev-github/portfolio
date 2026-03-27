import React, { useContext, useState } from "react";
import { LayoutContext } from "../Layouts";

import { slide as Menu } from "react-burger-menu";
import {
  HiOutlineViewGrid,
  HiCode,
  HiOutlineXCircle,
  HiOutlineHome,
  HiOutlineUser,
  HiOutlineShare,
  HiOutlineMoon,
  HiOutlineSun,
  HiOutlineLightBulb,
  HiLightBulb,
} from "react-icons/hi";

export default function Header() {
  const { Mode, setMode, locale, changeLanguage, scroll } =
    useContext(LayoutContext);
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (elm) => {
    setIsOpen(false);
    scroll.scroller.scrollTo(elm, {
      duration: 800,
      delay: 0,
      smooth: "easeInOutQuart",
    });
  };

  return (
    <div className="fixed h-28 w-full flex justify-between px-36 ">
      <div className="text-rose-500 text-3xl flex items-center space-x-1">
        <div className="bg-rose-500 rounded-full p-1">
          <HiCode color="#fff" className="text-xl" />
        </div>
        <span>FIT.DEV</span>
      </div>
      <div className="flex items-center text-rose-500">
        <div className="ml-1">
          {Mode === "dark" ? (
            <HiOutlineLightBulb
              size={25}
              onClick={() => setMode("light")}
              className=" cursor-pointer"
            />
          ) : (
            <HiLightBulb
              size={25}
              onClick={() => setMode("dark")}
              className=" cursor-pointer text-yellow-400"
            />
          )}
        </div>
        <div className="mx-3 font-medium flex space-x-1">
          <div
            onClick={() => changeLanguage("en")}
            className={`cursor-pointer ${
              locale === "en" ? `underline decoration-2 font-bold` : ``
            }`}
          >
            EN
          </div>
          <div>/</div>
          <div
            onClick={() => changeLanguage("th")}
            className={`cursor-pointer ${
              locale === "th" ? `underline decoration-2 font-bold` : ``
            }`}
          >
            TH
          </div>
        </div>
        <Menu
          right
          customBurgerIcon={
            <HiOutlineViewGrid
              className=" cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          }
          customCrossIcon={<HiOutlineXCircle color="#FFF" />}
          isOpen={isOpen}
          onOpen={() => setIsOpen(true)}
          onClose={() => setIsOpen(false)}
        >
          <div onClick={(e) => handleScroll("home")} className="menu-item">
            <HiOutlineHome /> <span className="ml-2">Home</span>
          </div>
          <span onClick={(e) => handleScroll("about")} className="menu-item">
            <HiOutlineUser /> <span className="ml-2">About Me</span>
          </span>
          <span onClick={(e) => handleScroll("stack")} className="menu-item">
            <HiOutlineShare /> <span className="ml-2">Tech Stacks</span>
          </span>
        </Menu>
      </div>
    </div>
  );
}
