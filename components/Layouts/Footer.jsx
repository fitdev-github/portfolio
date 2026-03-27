import React, { useContext } from "react";
import { LayoutContext } from "../Layouts";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebookSquare } from "react-icons/fa";
import { motion } from "framer-motion";

const socialLinks = [
  { icon: FaGithub,         href: "https://github.com/fitdev-github",            label: "GitHub"    },
  { icon: FaLinkedin,       href: "https://www.linkedin.com/in/fitri-raso",       label: "LinkedIn"  },
  { icon: FaInstagram,      href: "https://www.instagram.com/fitree_raso/",       label: "Instagram" },
  { icon: FaFacebookSquare, href: "https://web.facebook.com/u10372",              label: "Facebook"  },
];

const navLinks = [
  { name: "Home",       element: "home"       },
  { name: "About",      element: "about"      },
  { name: "Skills",     element: "stack"      },
  { name: "Experience", element: "experience" },
  { name: "Showcase",   element: "showcase"   },
];

export default function Footer() {
  const { scroll } = useContext(LayoutContext);

  const handleScroll = (elm) => {
    scroll.scroller.scrollTo(elm, {
      duration: 800,
      delay: 0,
      smooth: "easeInOutQuart",
      offset: -80,
    });
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-zinc-950 border-t-2 border-amber-400/20 mt-24"
    >
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/[0.06]">
          {/* Left: Logo + tagline */}
          <div>
            <span className=" text-2xl font-bold text-white">
              FIT<span className="text-amber-400">.</span>DEV
            </span>
            <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
              Building clean, fast, and delightful web experiences.
            </p>
          </div>

          {/* Center: Nav links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-4">
              Navigate
            </h4>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.element}>
                  <button
                    onClick={() => handleScroll(link.element)}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Social icons */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-4">
              Connect
            </h4>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/[0.08] text-zinc-400 hover:border-amber-400/40 hover:text-amber-400 transition-all duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="text-zinc-500 text-xs text-center pt-8">
          &copy; {new Date().getFullYear()} Fitri Raso. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
}
