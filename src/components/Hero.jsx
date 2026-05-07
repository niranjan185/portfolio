import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from "./SocialIcons";
import { personalInfo } from "../data/portfolio";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const socials = [
  { href: personalInfo.github, label: "GitHub", Icon: GithubIcon },
  { href: personalInfo.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: personalInfo.leetcode, label: "LeetCode", Icon: LeetCodeIcon },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 400], [0, 80]);
  const bgOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden px-6 md:px-16 lg:px-24"
    >
      {/* Background glows */}
      <motion.div
        style={{ y: bgY, opacity: bgOpacity }}
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-[100px]" />
      </motion.div>

      <div className="w-full max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center py-24">
        {/* LEFT: Text */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start text-left"
        >
          <motion.h1
            variants={item}
            className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-3"
          >
            Hi, I&apos;m{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #e2e8f0, #ffffff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {personalInfo.name}
            </span>
          </motion.h1>

          {/* Role — letter-by-letter animation, distinct gradient from name */}
          <div className="flex flex-wrap text-4xl md:text-5xl font-bold tracking-tight mb-5 overflow-hidden">
            {"Full Stack Developer".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.04,
                  delay: 0.6 + i * 0.045,
                  ease: "easeOut",
                }}
                style={{
                  background:
                    "linear-gradient(90deg, #60a5fa, #a78bfa, #ec4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                  whiteSpace: char === " " ? "pre" : "normal",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </div>

          <motion.p
            variants={item}
            className="text-lg text-white/70 leading-relaxed mb-8 max-w-[520px]"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 mb-8">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn-outline">
              Get in Touch
            </a>
            <motion.a
              href={personalInfo.resume}
              download="Vennapusa_Niranjan_Reddy_Resume.pdf"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 text-sm font-medium text-white/55 hover:text-white hover:border-white/20 transition-colors"
            >
              <Download size={13} />
              Resume
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="flex gap-5 text-white/30">
            {socials.map(({ href, label, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, color: "#fff" }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="hover:text-white transition-colors"
              >
                <Icon size={19} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT: Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-2xl scale-110" />
            <div
              className="relative"
              style={{
                width: "320px",
                height: "320px",
                borderRadius: "50%",
                padding: "2px",
                background:
                  "linear-gradient(135deg, rgba(96,165,250,0.5), rgba(168,85,247,0.5))",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  overflow: "hidden",
                  background: "#0f0f0f",
                }}
              >
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    display: "block",
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/15 animate-bounce"
      >
        <ArrowDown size={18} />
      </motion.div>
    </section>
  );
}
