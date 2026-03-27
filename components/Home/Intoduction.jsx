import React, { useContext, useEffect } from "react";
import {
  FaFacebookSquare, FaLine, FaInstagram,
  FaTwitter, FaGithub, FaLinkedin,
} from "react-icons/fa";
import { FiMail, FiDownload } from "react-icons/fi";
import { LayoutContext } from "../Layouts";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useTypewriter } from "../../hooks/useTypewriter";
import ParticleCanvas from "../effects/ParticleCanvas";

const ROLES = [
  "Frontend Developer",
  "React & Next.js Developer",
  "Web Application Developer"
];

const socialLinks = [
  { icon: FaGithub,         href: "https://github.com/fitdev-github",             label: "GitHub"   },
  { icon: FaLinkedin,       href: "https://www.linkedin.com/in/fitri-raso",        label: "LinkedIn" },
  { icon: FaFacebookSquare, href: "https://web.facebook.com/u10372",               label: "Facebook" },
  { icon: FaInstagram,      href: "https://www.instagram.com/fitree_raso/",        label: "Instagram"},
  { icon: FaTwitter,        href: "https://twitter.com/faris73313995",             label: "Twitter"  },
  { icon: FaLine,           href: "http://line.me/ti/p/~fitty123",                 label: "Line"     },
];

const heroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 60, damping: 20 },
  },
};

export default function Introduction({ data, translate, email }) {
  const { Mode } = useContext(LayoutContext);
  const { name, description, profile: { url }, resumeCv } = data;

  const { text: typewriterText } = useTypewriter(ROLES, 80, 40, 2500);

  // Mouse parallax for profile photo
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 25 });
  const photoX = useTransform(springX, [-1, 1], [-12, 12]);
  const photoY = useTransform(springY, [-1, 1], [-8, 8]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Particle background */}
      <ParticleCanvas />

      {/* Ambient glow blobs */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/[0.08] rounded-full blur-[140px] animate-pulse pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-amber-600/[0.05] rounded-full blur-[100px] pointer-events-none"
      />

      {/* Main content */}
      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center text-center px-4 py-24 gap-6"
      >
        {/* Profile photo with amber ring + parallax */}
        <motion.div variants={heroItem} style={{ x: photoX, y: photoY }}>
          <div className="relative">
            <div className="w-36 h-36 rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-[3px] shadow-[0_0_40px_rgba(245,158,11,0.3)]">
              <div
                className="w-full h-full rounded-full bg-cover bg-center bg-[#111111]"
                style={{ backgroundImage: `url(${url})` }}
              />
            </div>
            {/* Availability badge */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-zinc-900 border border-white/[0.08] rounded-full px-3 py-1 text-xs text-zinc-300 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for work
            </div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={heroItem}
          className=" text-5xl md:text-7xl font-bold text-white tracking-tight"
        >
          {name}
        </motion.h1>

        {/* Typewriter role */}
        <motion.p
          variants={heroItem}
          className="text-xl md:text-2xl font-medium h-8 flex items-center gap-1"
        >
          <span className="text-amber-400">{typewriterText}</span>
          <span className="animate-blink text-amber-400 font-thin">|</span>
        </motion.p>

        {/* Description */}
        <motion.p
          variants={heroItem}
          className="text-zinc-400 max-w-md text-base leading-relaxed"
          dangerouslySetInnerHTML={{ __html: description.replace(/\n/g, "<br/>") }}
        />

        {/* Social icons */}
        <motion.div variants={heroItem} className="flex gap-3">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-white/[0.08] text-zinc-400 hover:border-amber-400/50 hover:text-amber-400 transition-all duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={heroItem} className="flex flex-col sm:flex-row gap-3 mt-2">
          <a href={`mailto:${email}`}>
            <button className="flex items-center gap-2 bg-amber-400 text-black font-semibold rounded-full px-6 py-3 hover:bg-amber-300 transition-colors duration-200 text-sm">
              <FiMail size={15} />
              Contact Me
            </button>
          </a>
          <a href={resumeCv.url} target="_blank" rel="noopener noreferrer" download>
            <button className="flex items-center gap-2 border border-white/20 text-white rounded-full px-6 py-3 hover:border-amber-400/50 hover:text-amber-400 transition-all duration-200 text-sm">
              <FiDownload size={15} />
              {translate("Download CV", "ดาวน์โหลด CV")}
            </button>
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div variants={heroItem}>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="mt-8 text-zinc-500 text-xs flex flex-col items-center gap-2"
          >
            <span>Scroll</span>
            <span className="text-lg">↓</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
