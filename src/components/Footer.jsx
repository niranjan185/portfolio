import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from "./SocialIcons";
import { personalInfo } from "../data/portfolio";

const socials = [
  { Icon: GithubIcon, label: "GitHub", href: personalInfo.github },
  { Icon: LinkedinIcon, label: "LinkedIn", href: personalInfo.linkedin },
  { Icon: LeetCodeIcon, label: "LeetCode", href: personalInfo.leetcode },
];

const techBadges = [
  {
    label: "React",
    color: "text-cyan-400    border-cyan-400/25    bg-cyan-400/8",
  },
  {
    label: "Node.js",
    color: "text-green-400   border-green-400/25   bg-green-400/8",
  },
  {
    label: "Spring Boot",
    color: "text-lime-400    border-lime-400/25    bg-lime-400/8",
  },
  {
    label: "PHP",
    color: "text-violet-400  border-violet-400/25  bg-violet-400/8",
  },
  {
    label: "MySQL",
    color: "text-blue-400    border-blue-400/25    bg-blue-400/8",
  },
  {
    label: "MongoDB",
    color: "text-emerald-400 border-emerald-400/25 bg-emerald-400/8",
  },
  {
    label: "Java",
    color: "text-orange-400  border-orange-400/25  bg-orange-400/8",
  },
  {
    label: "Python",
    color: "text-yellow-400  border-yellow-400/25  bg-yellow-400/8",
  },
  {
    label: "JavaScript",
    color: "text-amber-300   border-amber-300/25   bg-amber-300/8",
  },
  {
    label: "Bootstrap",
    color: "text-purple-400  border-purple-400/25  bg-purple-400/8",
  },
  {
    label: "Git",
    color: "text-red-400     border-red-400/25     bg-red-400/8",
  },
  {
    label: "GitHub",
    color: "text-white/70    border-white/20       bg-white/5",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 pt-12 pb-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-8">
        {/* Tech badges — centered, no icons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 max-w-2xl"
        >
          {techBadges.map((b, i) => (
            <motion.span
              key={b.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.3, ease: "easeOut" }}
              whileHover={{ scale: 1.12, y: -3 }}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full border cursor-default select-none ${b.color}`}
            >
              {b.label}
            </motion.span>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

        {/* Bottom row — name left, socials right */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold gradient-text mb-0.5">
              Vennapusa Niranjan Reddy
            </p>
            <p className="text-xs text-white/25">
              © {new Date().getFullYear()} · Built with ❤️ by Niranjan
            </p>
          </div>

          {/* Social icons — right side only */}
          <div className="flex gap-5 text-white/35">
            {socials.map(({ Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.2, color: "#fff" }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="hover:text-white transition-colors"
              >
                <Icon size={17} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
